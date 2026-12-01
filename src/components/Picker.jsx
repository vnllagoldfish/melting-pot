import Icon from './Icon.jsx';
import { useApp } from '../state/AppState.jsx';
import { useNav } from '../state/Navigator.jsx';
import { BOUNDS, CLOTHES, COLORS, COLOR_SWATCH, EYES, HATS, HAT_HINT, HOLDING, MOUTHS, SHAPES, SHOES } from '../data/character.js';
import { charSrc } from '../data/assets.js';

const TILE = 64;

function Crop({ file, cx, cy, span }) {
  const s = Math.min(46 / span, 0.9);
  return <img src={charSrc(file)} alt="" style={{ width: 660 * s, height: 879 * s, left: TILE / 2 - cx * s, top: TILE / 2 - cy * s }} />;
}
const fromBounds = (file) => {
  const [cx, cy, span] = BOUNDS[file];
  return <Crop file={file} cx={cx} cy={cy} span={span} />;
};
const NoneTile = () => <span className="none">None</span>;

function itemsFor(kind, ch) {
  switch (kind) {
    case 'shape':
      return SHAPES.map((s) => [s, <Crop file={`shapes-${ch.color.toLowerCase()}${s}`} cx={328} cy={367} span={300} />]);
    case 'color':
      return COLORS.map((c) => [c, <span className="swatch" style={{ background: COLOR_SWATCH[c] }} />]);
    case 'eyes':
      return EYES.map((e) => [e, fromBounds(`eyes-${e.toLowerCase()}`)]);
    case 'mouth':
      return Object.entries(MOUTHS).map(([k, f]) => [k, fromBounds(`mouths-${f}`)]);
    case 'hat':
      return Object.entries(HATS).map(([k, f]) => [k, f ? fromBounds(`hats-${f}`) : <NoneTile />]);
    case 'clothes':
      return Object.entries(CLOTHES).map(([k, f]) => [k, f ? fromBounds(`clothes-${f}`) : <NoneTile />]);
    case 'shoes':
      return Object.entries(SHOES).map(([k, f]) => [k, f ? fromBounds(`shoes-${f}`) : <NoneTile />]);
    case 'holding':
      return Object.entries(HOLDING).map(([k, f]) => [k, f ? fromBounds(`holding-${f}`) : <NoneTile />]);
    default:
      return [];
  }
}

export default function Picker({ kind, label }) {
  const { state, setCharacter } = useApp();
  const nav = useNav();
  const value = state.ch[kind];
  return (
    <div>
      <p className="section-label">{label}</p>
      <div className="picker" role="radiogroup" aria-label={label}>
        {itemsFor(kind, state.ch).map(([key, inner]) => {
          const locked = kind === 'hat' && key !== 'None' && !state.unlocked.includes(key);
          const hint = HAT_HINT[key] || 'Keep cooking';
          return (
            <button
              key={key}
              className={`tile${value === key ? ' sel' : ''}${locked ? ' locked' : ''}`}
              role="radio"
              aria-checked={value === key}
              aria-disabled={locked || undefined}
              aria-label={locked ? `${key}, locked. ${hint} to unlock` : key}
              onClick={() => (locked ? nav.toast(`Locked. ${hint} to unlock`) : setCharacter(kind, key))}
            >
              {inner}
              {locked && (
                <span className="lock">
                  <Icon name="lock" size={18} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
