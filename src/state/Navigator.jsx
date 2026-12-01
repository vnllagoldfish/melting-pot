import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

// Durations from the Melting Pot motion spec: everything at or under 300ms.
export const DURATION = { push: 280, back: 260, sheet: 300, sheetOut: 260, tab: 220, reveal: 300, fade: 300 };
const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

const NavContext = createContext(null);

export function Navigator({ screens, initial }) {
  const idRef = useRef(0);
  const busy = useRef(false);
  const stack = useRef([{ name: initial, params: {}, how: 'fade' }]);
  const [layers, setLayers] = useState([{ id: 0, name: initial, params: {}, phase: 'idle', how: 'fade' }]);
  const [sheet, setSheet] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);
  const toastTimer = useRef();

  const transition = useCallback((name, params, how) => {
    if (busy.current || !screens[name]) return;
    busy.current = true;
    setSheet(null);
    const id = ++idRef.current;
    const entering = { id, name, params, phase: 'enter', how };
    setLayers((ls) => {
      const top = { ...ls[ls.length - 1], phase: 'exit', how };
      // Going back or dismissing a sheet: the old screen leaves on top of the new one.
      return how === 'back' || how === 'sheetOut' ? [entering, top] : [top, entering];
    });
    const ms = reduced() ? 0 : DURATION[how] || 300;
    setTimeout(() => {
      setLayers([{ ...entering, phase: 'idle' }]);
      busy.current = false;
    }, ms + 30);
  }, [screens]);

  const nav = useMemo(() => ({
    go(name, how = 'push', params = {}) {
      if (busy.current) return;
      stack.current.push({ name, params, how });
      transition(name, params, how);
    },
    replace(name, how = 'fade', params = {}) {
      if (busy.current) return;
      stack.current[stack.current.length - 1] = { name, params, how };
      transition(name, params, how);
    },
    reset(name, how = 'tab', params = {}) {
      if (busy.current) return;
      stack.current = [{ name, params, how }];
      transition(name, params, how);
    },
    back(fallback = 'feed') {
      if (busy.current) return;
      if (stack.current.length < 2) {
        stack.current = [{ name: fallback, params: {}, how: 'fade' }];
        transition(fallback, {}, 'fade');
        return;
      }
      const leaving = stack.current.pop();
      const prev = stack.current[stack.current.length - 1];
      transition(prev.name, prev.params, leaving.how === 'sheet' ? 'sheetOut' : 'back');
    },
    openSheet(render) {
      setSheet({ render, closing: false });
    },
    closeSheet() {
      setSheet((s) => (s ? { ...s, closing: true } : s));
      setTimeout(() => setSheet(null), reduced() ? 0 : DURATION.sheetOut);
    },
    toast(msg) {
      clearTimeout(toastTimer.current);
      setToastMsg({ msg, key: Date.now() });
      toastTimer.current = setTimeout(() => setToastMsg(null), 2400);
    },
    current: () => stack.current[stack.current.length - 1].name,
  }), [transition]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (sheet) nav.closeSheet();
      else if (stack.current.length > 1) nav.back();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sheet, nav]);

  return (
    <NavContext.Provider value={nav}>
      {layers.map((l) => {
        const def = screens[l.name];
        const Screen = def.component;
        return (
          <section
            key={l.id}
            className={`screen${def.scroll ? ' scroll' : ''} anim-${l.how}-${l.phase}`}
            aria-label={def.label}
            aria-hidden={l.phase === 'exit' || undefined}
            style={{ pointerEvents: l.phase === 'exit' ? 'none' : undefined }}
          >
            <Screen {...l.params} />
          </section>
        );
      })}
      {sheet && (
        <>
          <div className={`scrim${sheet.closing ? ' out' : ''}`} onClick={nav.closeSheet} />
          <div className={`sheet${sheet.closing ? ' out' : ''}`} role="dialog" aria-modal="true">
            <div className="grab" />
            {sheet.render()}
          </div>
        </>
      )}
      {toastMsg && (
        <div className="toast" role="status" key={toastMsg.key}>
          {toastMsg.msg}
        </div>
      )}
    </NavContext.Provider>
  );
}

export const useNav = () => useContext(NavContext);
