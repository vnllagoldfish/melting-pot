import { useApp } from '../state/AppState.jsx';
import { CANVAS, layersFor } from '../data/character.js';
import { charSrc } from '../data/assets.js';

// Your cook, built from the Character state. `over` swaps parts for one screen
// (for example the hidden reward shows the burnt toque without changing your look).
export function Character({ width, over, style }) {
  const { state } = useApp();
  const ch = { ...state.ch, ...(over || {}) };
  return (
    <div className="char" style={{ width, height: (width * CANVAS.h) / CANVAS.w, ...style }}>
      {layersFor(ch).map((l) => (
        <img key={l} src={charSrc(l)} alt="" />
      ))}
    </div>
  );
}

// Head crop of your cook for avatars.
export function YouAvatar({ size = 44 }) {
  const w = size * 1.9, h = (w * CANVAS.h) / CANVAS.w;
  return (
    <div className="ava" style={{ width: size, height: size }} aria-label="You">
      <Character width={w} style={{ position: 'absolute', left: size / 2 - (328 / CANVAS.w) * w, top: size * 0.6 - (367 / CANVAS.h) * h }} />
    </div>
  );
}

// Head crop of one of the example characters, used for friends.
export function FriendAvatar({ ex, size = 44 }) {
  const s = (0.12 * size) / 52;
  return (
    <div className="ava" style={{ width: size, height: size }}>
      <img src={charSrc(ex)} alt="" style={{ width: 660 * s, height: 879 * s, left: size / 2 - 328 * s, top: (size * 30) / 52 - 360 * s }} />
    </div>
  );
}

export function FaceStack({ faces, size = 36 }) {
  return (
    <span style={{ display: 'flex' }}>
      {faces.map((f, i) => (
        <span key={f + i} style={{ marginLeft: i ? -12 : 0, position: 'relative', zIndex: 3 - i, borderRadius: '50%', boxShadow: '0 0 0 2px var(--mp-surface)' }}>
          <FriendAvatar ex={f} size={size} />
        </span>
      ))}
    </span>
  );
}
