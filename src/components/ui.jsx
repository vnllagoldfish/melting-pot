import Icon from './Icon.jsx';
import { useNav } from '../state/Navigator.jsx';
import { useMemo } from 'react';
import { CUISINES, STAMP_FILL } from '../data/cuisines.js';
import { asset } from '../data/assets.js';

export function StatusBar() {
  return (
    <div className="status">
      <span>9:41</span>
      <svg width="68" height="13" viewBox="0 0 68 13" fill="none" aria-hidden="true">
        <rect x="0" y="8" width="3" height="4" rx="1" fill="#16161A" />
        <rect x="5" y="6" width="3" height="6" rx="1" fill="#16161A" />
        <rect x="10" y="3.5" width="3" height="8.5" rx="1" fill="#16161A" />
        <rect x="15" y="1" width="3" height="11" rx="1" fill="#16161A" />
        <path d="M30 4.2a8.5 8.5 0 0 1 11 0M32.3 6.8a5 5 0 0 1 6.4 0M34.6 9.4a1.5 1.5 0 0 1 1.8 0" stroke="#16161A" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="45.5" y="1" width="20" height="11" rx="3.5" stroke="#16161A" strokeOpacity=".4" />
        <rect x="47.5" y="3" width="16" height="7" rx="2" fill="#16161A" />
      </svg>
    </div>
  );
}

export const HomeIndicator = () => <div className="home-ind" />;

export function Button({ variant = 'primary', children, className = '', ...rest }) {
  return (
    <button className={`btn btn-${variant} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function Chip({ tone, selected, children, className = '', ...rest }) {
  const cls = `chip${selected ? ' sel' : ''}${tone ? ' ' + tone : ''} ${className}`;
  if (!rest.onClick) return <span className={cls}>{children}</span>;
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}

const FLAGS = {
  Vietnamese: (<><rect width="16" height="16" fill="#DA251D" /><path d="M8 3.6l1 3h3.2l-2.6 1.9 1 3L8 9.6l-2.6 1.9 1-3L3.8 6.6H7z" fill="#FFCD00" /></>),
  Nigerian: (<><rect width="16" height="16" fill="#fff" /><rect width="5.3" height="16" fill="#008751" /><rect x="10.7" width="5.3" height="16" fill="#008751" /></>),
  Italian: (<><rect width="16" height="16" fill="#fff" /><rect width="5.3" height="16" fill="#009246" /><rect x="10.7" width="5.3" height="16" fill="#CE2B37" /></>),
  French: (<><rect width="16" height="16" fill="#fff" /><rect width="5.3" height="16" fill="#002395" /><rect x="10.7" width="5.3" height="16" fill="#ED2939" /></>),
  Mexican: (<><rect width="16" height="16" fill="#fff" /><rect width="5.3" height="16" fill="#006847" /><rect x="10.7" width="5.3" height="16" fill="#CE1126" /><circle cx="8" cy="8" r="1.6" fill="#8C5A2B" /></>),
  Korean: (<><rect width="16" height="16" fill="#fff" /><path d="M5 8a3 3 0 0 1 6 0z" fill="#CD2E3A" /><path d="M5 8a3 3 0 0 0 6 0z" fill="#0047A0" /></>),
  Japanese: (<><rect width="16" height="16" fill="#fff" /><circle cx="8" cy="8" r="3.4" fill="#BC002D" /></>),
  Chinese: (<><rect width="16" height="16" fill="#DE2910" /><path d="M4.5 3l.6 1.8H7L5.5 6l.6 1.8L4.5 6.7 2.9 7.8 3.5 6 2 4.8h1.9z" fill="#FFDE00" /></>),
  Greek: (<><rect width="16" height="16" fill="#0D5EAF" /><rect y="1.78" width="16" height="1.78" fill="#fff" /><rect y="5.33" width="16" height="1.78" fill="#fff" /><rect y="8.89" width="16" height="1.78" fill="#fff" /><rect y="12.44" width="16" height="1.78" fill="#fff" /><rect width="8.89" height="8.89" fill="#0D5EAF" /><rect x="3.55" width="1.78" height="8.89" fill="#fff" /><rect y="3.55" width="8.89" height="1.78" fill="#fff" /></>),
};
export const Flag = ({ cuisine }) => (FLAGS[cuisine] ? <svg className="flag" viewBox="0 0 16 16" aria-hidden="true">{FLAGS[cuisine]}</svg> : null);

export function CuisineChip({ cuisine, selected, onClick }) {
  return (
    <Chip tone={selected ? undefined : 'cuisine'} selected={selected} onClick={onClick} role={onClick ? 'radio' : undefined} aria-checked={onClick ? !!selected : undefined}>
      <Flag cuisine={cuisine} />
      {cuisine}
    </Chip>
  );
}

const STAMP_POINTS = (() => {
  const pts = [];
  const n = 14, R = 22, r = 22 * 0.84;
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2, rad = i % 2 ? r : R;
    pts.push(`${(22 + rad * Math.cos(a)).toFixed(2)},${(22 + rad * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(' ');
})();

// Passport stamp: the scalloped stamp shape filled with the country's flag.
let stampId = 0;
export function Stamp({ cuisine, size = 44 }) {
  const id = useMemo(() => `stamp-${++stampId}`, []);
  const c = CUISINES[cuisine];
  return (
    <span className="stamp" style={{ width: size, height: size }} role="img" aria-label={`${c ? c.country : cuisine} stamp`}>
      <svg viewBox="0 0 44 44" width={size} height={size} aria-hidden="true">
        <defs><clipPath id={id}><polygon points={STAMP_POINTS} /></clipPath></defs>
        <g clipPath={`url(#${id})`}>
          {FLAGS[cuisine] ? <g transform="scale(2.75)">{FLAGS[cuisine]}</g> : <rect width="44" height="44" fill={STAMP_FILL[c?.color] || '#F97BAD'} />}
        </g>
        <polygon points={STAMP_POINTS} fill="none" stroke="rgba(22,22,26,.18)" strokeWidth="1" />
      </svg>
    </span>
  );
}

export function NavBar({ title = '', close = false }) {
  const nav = useNav();
  return (
    <div className="nav">
      <button className="icon-btn" onClick={() => nav.back()} aria-label={close ? 'Close' : 'Back'}>
        <Icon name={close ? 'close' : 'back'} />
      </button>
      <span className="ttl">{title}</span>
      <span className="spacer" />
    </div>
  );
}

export function TabBar({ active }) {
  const nav = useNav();
  const tabs = [['feed', 'Feed'], ['journey', 'Journey'], ['profile', 'Profile']];
  return (
    <nav className="tabbar" aria-label="Main">
      {tabs.map(([key, label]) => (
        <button key={key} className={`tab${active === key ? ' on' : ''}`} aria-current={active === key ? 'page' : undefined} onClick={() => active !== key && nav.reset(key, 'tab')}>
          <Icon name={key} size={22} />
          <span>{label}</span>
        </button>
      ))}
      <CookButton />
    </nav>
  );
}

function CookButton() {
  const nav = useNav();
  return (
    <button className="cook-btn" aria-label="Cook something" onClick={() => nav.go('gotime', 'sheet', { challenge: false })}>
      <Icon name="plus" />
    </button>
  );
}

export function IconCircle({ name, size = 36, iconSize = 22, bg }) {
  return (
    <span className="circle" style={{ width: size, height: size, background: bg }}>
      <Icon name={name} size={iconSize} />
    </span>
  );
}

export function DualPhoto({ post, height }) {
  return (
    <div className="dual" style={{ height }}>
      {post?.photo && <img className="dish" src={post.photo} alt="The dish" />}
      <div className="selfie">{post?.selfie ? <img src={post.selfie} alt="The cook" /> : <span className="ph">You</span>}</div>
    </div>
  );
}

export function Toggle({ on, label, onChange }) {
  return <button className="toggle" role="switch" aria-checked={on} aria-label={label} onClick={onChange} />;
}

export const Fire = ({ size = 16 }) => <img src={asset('journey/fire.png')} alt="" style={{ width: size }} />;

export function Stagger({ i = 0, children, style, as: Tag = 'div', ...rest }) {
  return (
    <Tag data-stagger="" style={{ '--i': i, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
