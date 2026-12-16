import React, {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {createRoot} from 'react-dom/client';
import {
  SoapBubbleButton,
  SoapBubbleMaterial,
  SoapBubbleSearch,
  SoapBubbleToggle,
} from './components/soap-bubble';

type NativeControl = HTMLButtonElement | HTMLAnchorElement;

const common = {
  glass: 0.95,
  filmScale: 4.85,
  oilOpacity: 1,
  oilEdge: 18,
  thickness: 480,
  drainage: 0.35,
  swirl: 0.5,
  reflectivity: 1.3,
  refraction: 0.15,
  dispersion: 1,
  bevel: 14,
  windowLength: 1.3,
  windowMargin: 0.85,
  windowBend: 0.75,
  windowSize: 0.75,
  windowWidth: 0.8,
  windowGradient: 0.96,
  windowHead: 0.7,
  windowTail: 0.6,
  glintSize: 1.65,
  glintIntensity: 0,
  glintDistance: -0.45,
  glintHeight: 0.65,
  windowIntensity: 0.85,
  windowTwin: false,
  bottomShadeColor: '#ffffff',
} as const;
const light = {iridescence: 0.5, oilCoverage: 0.73, oilEdgeFade: 2.33, clearCenter: 0.57};
const dark = {iridescence: 2, oilCoverage: 1, oilEdgeFade: 1, clearCenter: 0.73};

function useNative(target: HTMLElement) {
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const observer = new MutationObserver(() => setRevision(value => value + 1));
    observer.observe(target, {attributes: true, childList: true, characterData: true, subtree: true});
    return () => observer.disconnect();
  }, [target]);
  return revision;
}

function BubbleButtonProxy({target, host}: {target: NativeControl; host: HTMLElement}) {
  useNative(target);
  useEffect(() => {
    target.classList.add('bubble-native-hidden');
    return () => target.classList.remove('bubble-native-hidden');
  }, [target]);
  host.hidden = target.hidden;
  const disabled = target instanceof HTMLButtonElement && target.disabled;
  return createPortal(
    <SoapBubbleButton
      className="sendspan-bubble-action"
      disabled={disabled}
      aria-label={target.getAttribute('aria-label') ?? target.textContent?.trim() ?? 'Action'}
      onClick={() => target.click()}
    >{target.textContent?.trim()}</SoapBubbleButton>,
    host,
  );
}

function BubbleSearchProxy({target, host}: {target: HTMLInputElement; host: HTMLElement}) {
  const [value, setValue] = useState(target.value);
  useEffect(() => {
    target.classList.add('bubble-native-hidden');
    return () => target.classList.remove('bubble-native-hidden');
  }, [target]);
  return createPortal(
    <SoapBubbleSearch
      className="sendspan-bubble-search"
      placeholder={target.placeholder}
      aria-label={target.getAttribute('aria-label') ?? target.placeholder}
      value={value}
      onChange={event => {
        setValue(event.target.value);
        target.value = event.target.value;
        target.dispatchEvent(new Event('input', {bubbles: true}));
      }}
    />,
    host,
  );
}

function BubbleToggleProxy({target, host}: {target: HTMLInputElement; host: HTMLElement}) {
  useNative(target);
  useEffect(() => {
    target.closest('label')?.classList.add('bubble-native-hidden');
    return () => target.closest('label')?.classList.remove('bubble-native-hidden');
  }, [target]);
  return createPortal(
    <label className="sendspan-bubble-toggle"><span>Allow nearby requests</span>
      <SoapBubbleToggle
        aria-label="Allow nearby laptops to request access"
        checked={target.checked}
        disabled={target.disabled}
        scale={0.75}
        color="#72c9e8"
        onCheckedChange={checked => {
          target.checked = checked;
          target.dispatchEvent(new Event('change', {bubbles: true}));
        }}
      />
    </label>,
    host,
  );
}

function App({backdropElement, buttons, search, toggle}: {
  backdropElement: HTMLElement;
  buttons: Array<{target: NativeControl; host: HTMLElement}>;
  search?: {target: HTMLInputElement; host: HTMLElement};
  toggle?: {target: HTMLInputElement; host: HTMLElement};
}) {
  const backdrop = useRef<HTMLElement | null>(backdropElement);
  const isDark = document.documentElement.dataset.theme !== 'light';
  return <SoapBubbleMaterial backdrop={backdrop} {...common} {...(isDark ? dark : light)}>
    {buttons.map(({target, host}) => <BubbleButtonProxy key={target.id} target={target} host={host}/>)}
    {search && <BubbleSearchProxy target={search.target} host={search.host}/>}
    {toggle && <BubbleToggleProxy target={toggle.target} host={toggle.host}/>}
  </SoapBubbleMaterial>;
}

function insertHost(target: HTMLElement) {
  const host = document.createElement('span');
  host.className = 'sendspan-bubble-host';
  target.after(host);
  return host;
}

const root = document.querySelector<HTMLElement>('#app-shell, .phone-shell');
if (root) {
  // The live app changes every two seconds. Capturing that whole DOM on every
  // status update retained large canvas/GPU allocations in WebView2. Keep one
  // shared, static backdrop for the glass instead.
  const backdropElement = document.createElement('div');
  backdropElement.className = 'sendspan-bubble-backdrop';
  backdropElement.setAttribute('aria-hidden', 'true');
  root.prepend(backdropElement);
  const buttonIds = root.id === 'app-shell'
    ? ['share-connect', 'start', 'peer-request', 'copy-link', 'pair']
    : ['download-all', 'send'];
  const buttons = buttonIds.flatMap(id => {
    const target = document.getElementById(id);
    return target instanceof HTMLButtonElement || target instanceof HTMLAnchorElement
      ? [{target, host: insertHost(target)}] : [];
  });
  const searchTarget = document.querySelector<HTMLInputElement>('#nearby-search');
  const search = searchTarget ? {target: searchTarget, host: insertHost(searchTarget)} : undefined;
  const toggleTarget = document.querySelector<HTMLInputElement>('#allow-access');
  const toggle = toggleTarget?.closest('label')
    ? {target: toggleTarget, host: insertHost(toggleTarget.closest('label')!)} : undefined;
  const mount = document.createElement('div');
  mount.className = 'sendspan-bubble-root';
  root.append(mount);
  createRoot(mount).render(<App backdropElement={backdropElement} buttons={buttons} search={search} toggle={toggle}/>);
}
