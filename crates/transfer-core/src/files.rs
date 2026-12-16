use anyhow::{bail, ensure, Context};
use std::{
    fs::{File, OpenOptions},
    path::{Path, PathBuf},
};

pub fn safe_name(name: &str) -> bool {
    let stem = name
        .split('.')
        .next()
        .unwrap_or("")
        .trim_end_matches(' ')
        .to_uppercase();
    !name.is_empty()
        && name.len() <= 200
        && name != "."
        && name != ".."
        && !name.ends_with(['.', ' '])
        && !name
            .chars()
            .any(|c| c.is_control() || "<>:\"/\\|?*".contains(c))
        && !["CON", "PRN", "AUX", "NUL", "CLOCK$", "CONIN$", "CONOUT$"].contains(&stem.as_str())
        && !((stem.starts_with("COM") || stem.starts_with("LPT"))
            && matches!(
                &stem[3..],
                "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "¹" | "²" | "³"
            ))
}

pub fn checked_path(path: &Path) -> anyhow::Result<PathBuf> {
    let absolute = std::path::absolute(path)?;
    let mut current = PathBuf::new();
    for component in absolute.components() {
        current.push(component);
        // A Windows drive prefix is not yet an absolute directory.
        if matches!(component, std::path::Component::Prefix(_)) || !current.is_absolute() {
            continue;
        }
        let metadata = std::fs::symlink_metadata(&current)
            .with_context(|| format!("Inspecting {}", current.display()))?;
        ensure!(
            !metadata.file_type().is_symlink(),
            "Symbolic links are not supported: {}",
            current.display()
        );
        #[cfg(windows)]
        {
            use std::os::windows::fs::MetadataExt;
            ensure!(
                metadata.file_attributes() & 0x400 == 0,
                "Reparse points are not supported: {}",
                current.display()
            );
        }
    }
    std::fs::canonicalize(&absolute).with_context(|| format!("Resolving {}", absolute.display()))
}

// Hold every directory against rename/replacement for the lifetime of sharing
// on Windows. Local processes with this user's authority remain trusted.
pub fn pin_directories(path: &Path) -> anyhow::Result<Vec<File>> {
    let mut handles = Vec::new();
    #[cfg(windows)]
    {
        use std::os::windows::fs::OpenOptionsExt;
        for parent in path.ancestors() {
            if parent.is_dir() {
                handles.push(
                    OpenOptions::new()
                        .read(true)
                        .share_mode(3)
                        .custom_flags(0x02000000 | 0x00200000)
                        .open(parent)
                        .with_context(|| format!("Locking directory {}", parent.display()))?,
                );
            }
        }
        checked_path(path)?;
    }
    #[cfg(not(windows))]
    {
        let _ = path;
    }
    Ok(handles)
}

pub fn open_shared(path: &Path) -> anyhow::Result<File> {
    checked_path(path)?;
    let mut options = OpenOptions::new();
    options.read(true);
    #[cfg(windows)]
    {
        use std::os::windows::fs::OpenOptionsExt;
        options.share_mode(1).custom_flags(0x00200000);
    }
    let file = options
        .open(path)
        .with_context(|| format!("Opening shared file {}", path.display()))?;
    ensure!(
        file.metadata()?.is_file(),
        "Only regular files may be shared"
    );
    #[cfg(windows)]
    {
        use std::os::windows::fs::MetadataExt;
        ensure!(
            file.metadata()?.file_attributes() & 0x400 == 0,
            "Reparse point rejected"
        );
    }
    Ok(file)
}

pub fn collect(paths: &[PathBuf]) -> anyhow::Result<Vec<(String, PathBuf)>> {
    fn walk(
        path: &Path,
        label: &str,
        depth: usize,
        result: &mut Vec<(String, PathBuf)>,
    ) -> anyhow::Result<()> {
        ensure!(
            depth <= 32 && result.len() < 10_000,
            "Share exceeds 32 levels or 10,000 files"
        );
        let path = checked_path(path)?;
        if path.is_file() {
            result.push((label.to_owned(), path));
            return Ok(());
        }
        if !path.is_dir() {
            bail!("Only files and folders can be shared");
        }
        for entry in std::fs::read_dir(&path)? {
            let entry = entry?;
            let name = entry
                .file_name()
                .into_string()
                .map_err(|_| anyhow::anyhow!("Filename is not valid Unicode"))?;
            ensure!(safe_name(&name), "Unsupported filename: {name}");
            walk(&entry.path(), &format!("{label}/{name}"), depth + 1, result)?;
        }
        Ok(())
    }
    let mut result = Vec::new();
    let mut roots = std::collections::HashSet::new();
    for path in paths {
        let path = checked_path(path)?;
        let name = path
            .file_name()
            .context("Select a folder instead of a filesystem root")?
            .to_str()
            .context("Invalid filename")?;
        ensure!(safe_name(name), "Unsupported filename: {name}");
        ensure!(
            roots.insert(name.to_lowercase()),
            "Selected items have duplicate top-level names; share them separately"
        );
        walk(&path, name, 0, &mut result)?;
    }
    result.sort_by(|a, b| a.0.cmp(&b.0));
    Ok(result)
}
