use mdns_sd::{IfKind, ServiceDaemon, ServiceEvent, ServiceInfo};
use serde::Serialize;
use std::{
    collections::HashMap,
    net::{IpAddr, SocketAddr},
    sync::{Arc, Mutex},
    time::Instant,
};

const SERVICE_TYPE: &str = "_sendspan._tcp.local.";

#[derive(Clone, Serialize)]
pub struct NearbyDevice {
    pub id: String,
    pub name: String,
    pub address: String,
    pub fingerprint: String,
}

#[derive(Default)]
struct ScanStats {
    started: Option<Instant>,
    search_started: bool,
    found: u32,
    resolved: u32,
    own: u32,
    incompatible: u32,
    invalid_metadata: u32,
    no_private_address: u32,
}

#[derive(Serialize)]
pub struct ScanSnapshot {
    pub devices: Vec<NearbyDevice>,
    pub advertised_address: Option<String>,
    pub available_addresses: Vec<String>,
    pub browsing_seconds: u64,
    pub search_started: bool,
    pub found: u32,
    pub resolved: u32,
    pub own: u32,
    pub incompatible: u32,
    pub invalid_metadata: u32,
    pub no_private_address: u32,
}

struct Seen {
    device: NearbyDevice,
    last_seen: Instant,
}

struct Advertisement {
    fullname: String,
    address: SocketAddr,
    fingerprint: String,
}

pub struct Discovery {
    daemon: Option<ServiceDaemon>,
    error: Option<String>,
    id: String,
    advertised: Mutex<Option<Advertisement>>,
    name: Mutex<String>,
    browsing: Mutex<bool>,
    seen: Arc<Mutex<HashMap<String, Seen>>>,
    stats: Arc<Mutex<ScanStats>>,
}

impl Discovery {
    pub fn new() -> Self {
        let id = uuid::Uuid::new_v4().to_string();
        let seen = Arc::new(Mutex::new(HashMap::new()));
        let result = ServiceDaemon::new();
        let (daemon, error) = match result {
            Ok(daemon) => (Some(daemon), None),
            Err(error) => (None, Some(error.to_string())),
        };
        let computer = std::env::var("COMPUTERNAME").unwrap_or_else(|_| "Laptop".into());
        Self {
            daemon,
            error,
            id,
            advertised: Mutex::new(None),
            name: Mutex::new(computer),
            browsing: Mutex::new(false),
            seen,
            stats: Arc::new(Mutex::new(ScanStats::default())),
        }
    }

    fn begin_browsing(&self) -> Result<(), String> {
        let mut browsing = self.browsing.lock().unwrap();
        if *browsing {
            return Ok(());
        }
        let daemon = self.daemon.as_ref().ok_or_else(|| {
            self.error
                .clone()
                .unwrap_or_else(|| "Local discovery unavailable".into())
        })?;
        let events = daemon
            .browse(SERVICE_TYPE)
            .map_err(|error| error.to_string())?;
        let entries = Arc::clone(&self.seen);
        let stats = Arc::clone(&self.stats);
        let own_id = self.id.clone();
        *stats.lock().unwrap() = ScanStats {
            started: Some(Instant::now()),
            ..ScanStats::default()
        };
        std::thread::spawn(move || {
            while let Ok(event) = events.recv() {
                match event {
                    ServiceEvent::SearchStarted(_) => stats.lock().unwrap().search_started = true,
                    ServiceEvent::ServiceFound(_, _) => {
                        let mut scan = stats.lock().unwrap();
                        scan.found = scan.found.saturating_add(1);
                    }
                    ServiceEvent::ServiceResolved(info) => {
                        let mut scan = stats.lock().unwrap();
                        scan.resolved = scan.resolved.saturating_add(1);
                        if info.get_property_val_str("proto") != Some("1") {
                            scan.incompatible = scan.incompatible.saturating_add(1);
                            continue;
                        }
                        let Some(peer_id) = info.get_property_val_str("id") else {
                            scan.invalid_metadata = scan.invalid_metadata.saturating_add(1);
                            continue;
                        };
                        let Some(fingerprint) = info.get_property_val_str("fp") else {
                            scan.invalid_metadata = scan.invalid_metadata.saturating_add(1);
                            continue;
                        };
                        if fingerprint.len() != 64
                            || !fingerprint.bytes().all(|byte| byte.is_ascii_hexdigit())
                        {
                            scan.invalid_metadata = scan.invalid_metadata.saturating_add(1);
                            continue;
                        }
                        if peer_id == own_id || peer_id.len() > 64 {
                            if peer_id == own_id {
                                scan.own = scan.own.saturating_add(1);
                            } else {
                                scan.invalid_metadata = scan.invalid_metadata.saturating_add(1);
                            }
                            continue;
                        }
                        let Some(ip) = info
                            .get_addresses_v4()
                            .into_iter()
                            .filter(|ip| ip.is_private())
                            .min()
                        else {
                            scan.no_private_address = scan.no_private_address.saturating_add(1);
                            continue;
                        };
                        drop(scan);
                        let name: String = info
                            .get_fullname()
                            .strip_suffix(SERVICE_TYPE)
                            .unwrap_or(info.get_fullname())
                            .split(" · SendSpan-")
                            .next()
                            .unwrap_or("Laptop")
                            .chars()
                            .take(32)
                            .collect();
                        let device = NearbyDevice {
                            id: peer_id.to_owned(),
                            name,
                            address: format!("https://{ip}:{}", info.get_port()),
                            fingerprint: fingerprint.to_owned(),
                        };
                        let mut entries = entries.lock().unwrap();
                        // A missing ServiceRemoved event must not let stale names
                        // permanently occupy every discovery slot. Do not expire
                        // solely by age: some mDNS daemons resolve live peers once.
                        if entries.len() >= 100 && !entries.contains_key(info.get_fullname()) {
                            if let Some(oldest) = entries.iter()
                                .min_by_key(|(_, seen)| seen.last_seen)
                                .map(|(name, _)| name.clone()) {
                                entries.remove(&oldest);
                            }
                        }
                        entries.insert(info.get_fullname().to_owned(), Seen { device, last_seen: Instant::now() });
                    }
                    ServiceEvent::ServiceRemoved(_, fullname) => {
                        entries.lock().unwrap().remove(&fullname);
                    }
                    ServiceEvent::SearchStopped(_) => break,
                    _ => {}
                }
            }
        });
        *browsing = true;
        Ok(())
    }

    pub fn name(&self) -> String {
        self.name.lock().unwrap().clone()
    }

    pub fn is_advertised(&self) -> bool {
        self.advertised.lock().unwrap().is_some()
    }

    pub fn set_name(&self, value: &str) -> Result<(), String> {
        let value = value.trim();
        if value.is_empty()
            || value.chars().count() > 32
            || !value
                .chars()
                .all(|ch| ch.is_ascii_alphanumeric() || ch == ' ' || ch == '-')
        {
            return Err("Use 1–32 letters, numbers, spaces, or hyphens".into());
        }
        if self.name() == value {
            return Ok(());
        }
        let previous = self
            .advertised
            .lock()
            .unwrap()
            .as_ref()
            .map(|current| (current.address, current.fingerprint.clone()));
        let old_name = self.name();
        *self.name.lock().unwrap() = value.to_owned();
        if let Some((address, fingerprint)) = previous {
            self.stop_advertising();
            if let Err(error) = self.advertise(address, &fingerprint) {
                *self.name.lock().unwrap() = old_name;
                let _ = self.advertise(address, &fingerprint);
                return Err(error);
            }
        }
        Ok(())
    }

    pub fn advertise(&self, address: SocketAddr, fingerprint: &str) -> Result<(), String> {
        let daemon = self.daemon.as_ref().ok_or_else(|| {
            self.error
                .clone()
                .unwrap_or_else(|| "Local discovery unavailable".into())
        })?;
        let IpAddr::V4(ip) = address.ip() else {
            return Err("Local discovery requires a private IPv4 address".into());
        };
        if !ip.is_private() {
            return Err("Local discovery requires a private IPv4 address".into());
        }
        let suffix = &self.id[..8];
        let computer: String = self
            .name()
            .chars()
            .filter(|ch| ch.is_ascii_alphanumeric() || *ch == '-' || *ch == ' ')
            .take(32)
            .collect();
        let instance = format!(
            "{} · SendSpan-{suffix}",
            if computer.is_empty() {
                "Laptop"
            } else {
                &computer
            }
        );
        let hostname = format!("sendspan-{suffix}.local.");
        let properties = [
            ("proto", "1"),
            ("id", self.id.as_str()),
            ("fp", fingerprint),
        ];
        let mut info = ServiceInfo::new(
            SERVICE_TYPE,
            &instance,
            &hostname,
            IpAddr::V4(ip),
            address.port(),
            &properties[..],
        )
        .map_err(|error| error.to_string())?;
        info.set_interfaces(vec![IfKind::Addr(IpAddr::V4(ip))]);
        let fullname = info.get_fullname().to_owned();
        daemon.register(info).map_err(|error| error.to_string())?;
        *self.advertised.lock().unwrap() = Some(Advertisement {
            fullname,
            address,
            fingerprint: fingerprint.to_owned(),
        });
        Ok(())
    }

    pub fn stop_advertising(&self) {
        if let (Some(daemon), Some(advertisement)) =
            (&self.daemon, self.advertised.lock().unwrap().take())
        {
            let _ = daemon.unregister(&advertisement.fullname);
        }
    }

    pub fn stop_browsing(&self) {
        let mut browsing = self.browsing.lock().unwrap();
        if !*browsing {
            return;
        }
        if let Some(daemon) = &self.daemon {
            let _ = daemon.stop_browse(SERVICE_TYPE);
        }
        self.seen.lock().unwrap().clear();
        *self.stats.lock().unwrap() = ScanStats::default();
        *browsing = false;
    }

    pub fn nearby(&self) -> Result<Vec<NearbyDevice>, String> {
        self.begin_browsing()?;
        let seen = self.seen.lock().unwrap();
        // mDNS may deliver ServiceResolved only once while a service stays up.
        // ServiceRemoved, not a local 180-second timer, removes live peers.
        let mut devices: Vec<_> = seen.values().map(|item| item.device.clone()).collect();
        devices.sort_by(|a, b| a.name.cmp(&b.name));
        Ok(devices)
    }

    pub fn refresh(&self) -> Result<(), String> {
        self.stop_browsing();
        self.begin_browsing()
    }

    pub fn snapshot(&self) -> Result<ScanSnapshot, String> {
        let devices = self.nearby()?;
        let scan = self.stats.lock().unwrap();
        Ok(ScanSnapshot {
            devices,
            advertised_address: self
                .advertised
                .lock()
                .unwrap()
                .as_ref()
                .map(|item| item.address.to_string()),
            available_addresses: lanshare_core::network_addresses(),
            browsing_seconds: scan
                .started
                .map(|started| started.elapsed().as_secs())
                .unwrap_or(0),
            search_started: scan.search_started,
            found: scan.found,
            resolved: scan.resolved,
            own: scan.own,
            incompatible: scan.incompatible,
            invalid_metadata: scan.invalid_metadata,
            no_private_address: scan.no_private_address,
        })
    }
}

impl Drop for Discovery {
    fn drop(&mut self) {
        self.stop_advertising();
        if let Some(daemon) = &self.daemon {
            let _ = daemon.shutdown();
        }
    }
}
