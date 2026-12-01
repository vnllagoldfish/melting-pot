import { useEffect, useRef, useState } from 'react';
import { Button, HomeIndicator, NavBar, Stagger, StatusBar } from '../components/ui.jsx';
import Icon from '../components/Icon.jsx';
import { useApp } from '../state/AppState.jsx';
import { useNav } from '../state/Navigator.jsx';
import { asset, charSrc } from '../data/assets.js';

export function Splash() {
  const nav = useNav();
  const done = useRef(false);
  const next = () => {
    if (done.current) return;
    done.current = true;
    nav.replace('welcome', 'fade');
  };
  // The LOADSCRN clip runs about 15 seconds; this is a fallback if it cannot play.
  useEffect(() => {
    const t = setTimeout(next, 16000);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      <video
        className="splash-video"
        src={asset('loadscrn.mp4')}
        poster={asset('loadscrn-poster.jpg')}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={next}
        onError={() => setTimeout(next, 1600)}
        aria-label="Melting Pot: the sky pans down to a hill where a cook walks in"
      />
      <StatusBar />
      <button className="skip" onClick={next}>Tap to skip</button>
      <HomeIndicator />
    </>
  );
}

export function Welcome() {
  const nav = useNav();
  const cast = [['ex2', -6, 18, 150, 90], ['ex5', 4, 128, 128, 130], ['ex3', -3, 236, 150, 90], ['ex7', 5, -30, 150, 90], ['ex1', -4, 290, 130, 200]];
  return (
    <>
      <StatusBar />
      {cast.map(([n, r, x, w, y], i) => (
        <Stagger as="img" i={i} key={n} src={charSrc(n)} alt="" style={{ position: 'absolute', left: x, top: y, width: w, transform: `rotate(${r}deg)` }} />
      ))}
      <div className="abs col" style={{ left: 24, top: 440, width: 354, gap: 12 }}>
        <h1 className="t-display">Melting Pot</h1>
        <p className="t-body sec" style={{ maxWidth: 320 }}>Cook for yourself, share with your people, and watch your cooking travel the world.</p>
      </div>
      <div className="cta">
        <Button onClick={() => nav.go('create')}>Create account</Button>
        <Button variant="ghost" onClick={() => nav.go('login')}>I already have one</Button>
      </div>
      <HomeIndicator />
    </>
  );
}

export function Login() {
  const nav = useNav();
  const { state, set } = useApp();
  const [user, setUser] = useState(state.username);
  const submit = (e) => {
    e?.preventDefault();
    if (user.trim()) set({ username: user.trim() });
    nav.reset('feed', 'fade');
  };
  return (
    <>
      <StatusBar />
      <NavBar />
      <form onSubmit={submit} className="abs col" style={{ left: 24, top: 136, width: 354, gap: 24 }}>
        <div className="col" style={{ gap: 8 }}>
          <h1 className="t-title">Welcome Back</h1>
          <p className="t-body sec">Your pot kept warm while you were gone.</p>
        </div>
        <div className="field">
          <label htmlFor="li-user">Username</label>
          <input id="li-user" autoComplete="username" value={user} onChange={(e) => setUser(e.target.value)} autoFocus />
        </div>
        <div className="field">
          <label htmlFor="li-pass">Password</label>
          <input id="li-pass" type="password" autoComplete="current-password" defaultValue="pretend-password" />
        </div>
        <button type="button" className="btn btn-ghost" style={{ width: 'auto', alignSelf: 'flex-start', padding: 0 }} onClick={() => nav.toast('Password reset is not part of this prototype')}>
          Forgot password
        </button>
        <button type="submit" hidden />
      </form>
      <img src={charSrc('ex6')} alt="" style={{ position: 'absolute', left: 220, top: 560, width: 220, transform: 'rotate(8deg)' }} />
      <div className="cta">
        <Button onClick={submit}>Let's cook</Button>
      </div>
      <HomeIndicator />
    </>
  );
}

export function CreateAccount() {
  const nav = useNav();
  const { state, set } = useApp();
  const [user, setUser] = useState(state.username);
  const submit = (e) => {
    e?.preventDefault();
    if (!user.trim()) return nav.toast('Pick a username to start');
    set({ username: user.trim() });
    nav.go('simmer', 'fade');
  };
  return (
    <>
      <StatusBar />
      <NavBar />
      <form onSubmit={submit} className="abs col" style={{ left: 24, top: 136, width: 354, gap: 24 }}>
        <div className="col" style={{ gap: 8 }}>
          <h1 className="t-title">Pull Up a Chair</h1>
          <p className="t-body sec">Three things and you are in the kitchen.</p>
        </div>
        <div className="field">
          <label htmlFor="cr-user">Username</label>
          <input id="cr-user" autoComplete="username" value={user} onChange={(e) => setUser(e.target.value)} autoFocus />
        </div>
        <div className="field">
          <label htmlFor="cr-phone">Phone number</label>
          <input id="cr-phone" type="tel" autoComplete="tel" placeholder="(555) 201-4417" />
        </div>
        <div className="field">
          <label htmlFor="cr-pass">Password</label>
          <input id="cr-pass" type="password" autoComplete="new-password" />
        </div>
        <p className="t-small sec row-inline">
          <Icon name="lock" size={18} /> Your posts only go to groups you pick. There is no public feed.
        </p>
        <button type="submit" hidden />
      </form>
      <div className="cta">
        <Button onClick={submit}>Start</Button>
      </div>
      <HomeIndicator />
    </>
  );
}

export function Simmer() {
  const nav = useNav();
  useEffect(() => {
    const t = setTimeout(() => nav.replace('q1', 'fade'), 1400);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      <StatusBar />
      <img src={asset('journey/pattern.png')} alt="" style={{ position: 'absolute', left: 7, top: -180, width: 335, opacity: 0.9 }} />
      <img src={asset('pot.gif')} alt="A pot simmering with the cast of cooks" style={{ position: 'absolute', left: 41, top: 200, width: 320 }} />
      <div className="abs col" style={{ left: 24, top: 540, width: 354, alignItems: 'center', gap: 8 }}>
        <h1 className="t-display">Melting Pot</h1>
        <p className="t-body sec">Simmering…</p>
        <div style={{ display: 'flex', gap: 8 }}>
          {['var(--mp-warm)', 'var(--mp-pink)', 'var(--mp-brand)'].map((c, i) => (
            <span key={c} className="bubble" style={{ background: c, animationDelay: `${i * 120}ms` }} />
          ))}
        </div>
      </div>
      <HomeIndicator />
    </>
  );
}
