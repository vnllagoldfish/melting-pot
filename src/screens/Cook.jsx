import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Button, Chip, CuisineChip, DualPhoto, Fire, HomeIndicator, IconCircle, NavBar, Stagger, StatusBar, Stamp, Toggle } from '../components/ui.jsx';
import Icon from '../components/Icon.jsx';
import { Character, FaceStack, FriendAvatar } from '../components/Character.jsx';
import { streakDays, useApp } from '../state/AppState.jsx';
import { useNav } from '../state/Navigator.jsx';
import { CUISINES } from '../data/cuisines.js';
import { FRIENDS, GROUPS } from '../data/content.js';
import { asset } from '../data/assets.js';

export function GoTime({ challenge = false }) {
  const nav = useNav();
  const { state, set } = useApp();
  useEffect(() => set({ challenge }), [challenge]);
  return (
    <>
      <StatusBar />
      <button className="icon-btn" onClick={() => nav.back()} aria-label="Close" style={{ position: 'absolute', left: 24, top: 62, zIndex: 5 }}>
        <Icon name="close" />
      </button>
      <div style={{ position: 'absolute', left: 51, top: 140, width: 300, height: 300, borderRadius: '50%', background: 'var(--mp-warm-soft)' }} />
      <img src={asset('pot.gif')} alt="A pot simmering" style={{ position: 'absolute', left: 36, top: 118, width: 330 }} />
      <div className="abs col center" style={{ left: 24, top: 474, width: 354, alignItems: 'center', gap: 12 }}>
        <Stagger i={0}>
          {challenge ? <Chip tone="brand">Mom’s challenge · Jollof rice</Chip> : <Chip tone="lime"><Fire size={14} />{streakDays(state)} day roll</Chip>}
        </Stagger>
        <Stagger as="h1" i={1} className="t-display">It's Go Time</Stagger>
        <Stagger as="p" i={2} className="t-body sec">Snap your plate first. Tags, recipe, and who you cooked for can come after.</Stagger>
      </div>
      <div className="cta">
        <Button onClick={() => nav.go('camera', 'fade')}>Serve it up</Button>
      </div>
      <HomeIndicator />
    </>
  );
}

export function Camera() {
  const nav = useNav();
  const { startDraft } = useApp();
  const [flipped, setFlipped] = useState(false);
  const [flash, setFlash] = useState(false);
  const shoot = () => {
    setFlash(true);
    startDraft();
    setTimeout(() => nav.go('looking', 'reveal'), 120);
  };
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, background: 'var(--mp-sunken-strong)' }} />
      <StatusBar />
      <button className="icon-btn dark" onClick={() => nav.back()} aria-label="Close camera" style={{ position: 'absolute', left: 24, top: 62, zIndex: 5 }}>
        <Icon name="close" />
      </button>
      <h1 className="t-heading" style={{ position: 'absolute', left: 0, right: 0, top: 68, textAlign: 'center' }}>Serve It Up</h1>
      <p className="t-small sec" style={{ position: 'absolute', left: 0, right: 0, top: 404, textAlign: 'center' }}>{flipped ? 'Front camera' : 'Back camera'}</p>
      <div key={flipped} className="cam-inset t-small">{flipped ? 'Dish' : 'You'}</div>
      <p className="t-body muted" style={{ position: 'absolute', left: 48, width: 306, top: 574, textAlign: 'center' }}>Center your dish on the plate. Both cameras fire at once.</p>
      <button className="shutter" onClick={shoot} aria-label="Take photo"><span /></button>
      <button className="flip-btn" onClick={() => setFlipped((f) => !f)} aria-label="Flip cameras"><Icon name="flip" /></button>
      {flash && <div className="flash" />}
      <HomeIndicator />
    </>
  );
}

export function CuisineSheet() {
  const nav = useNav();
  const { state, updateDraft } = useApp();
  const d = state.draft;
  const [dish, setDish] = useState(d.dish);
  return (
    <>
      <h2 className="t-heading" style={{ marginBottom: 4 }}>What did you cook?</h2>
      <p className="t-small sec" style={{ marginBottom: 16 }}>The food check guessed {d.dish}. Fix it if it is wrong.</p>
      <div className="chips" role="radiogroup" style={{ marginBottom: 16 }}>
        {Object.keys(CUISINES).map((c) => (
          <CuisineChip key={c} cuisine={c} selected={d.cuisine === c} onClick={() => { updateDraft({ cuisine: c, dish: CUISINES[c].dish }); setDish(CUISINES[c].dish); }} />
        ))}
      </div>
      <div className="field" style={{ marginBottom: 16 }}>
        <label htmlFor="dishName">Dish</label>
        <input id="dishName" value={dish} onChange={(e) => setDish(e.target.value)} />
      </div>
      <div className="row" style={{ marginBottom: 16, background: 'var(--mp-sunken)' }}>
        <IconCircle name="flame" bg="var(--mp-pink-soft)" iconSize={20} />
        <span className="grow">
          <span className="t-strong" style={{ display: 'block' }}>It got a little burnt</span>
          <span className="t-small sec">Still counts. Maybe there is something in it for you.</span>
        </span>
        <Toggle on={d.burnt} label="It got a little burnt" onChange={() => updateDraft({ burnt: !d.burnt })} />
      </div>
      <Button onClick={() => { updateDraft({ dish: dish.trim() || d.dish }); nav.closeSheet(); }}>Done</Button>
    </>
  );
}

export function LookingGood() {
  const nav = useNav();
  const { state } = useApp();
  const d = state.draft || {};
  return (
    <>
      <StatusBar />
      <h1 className="t-title" style={{ position: 'absolute', left: 0, right: 0, top: 72, textAlign: 'center' }}>Looking Good</h1>
      <Stagger i={0} className="card tilt" style={{ left: 58, top: 128, width: 270, height: 340, '--rot': '-3deg' }}>
        <DualPhoto post={d} height={320} />
      </Stagger>
      <div className="card abs col" style={{ left: 24, top: 490, width: 354, padding: 12, gap: 12 }}>
        <Stagger i={1} className="food-check">
          <span className="check-dot"><Icon name="check" size={20} /></span>
          <span className="t-strong">{d.burnt ? 'Food spotted, a little toasty' : 'Food spotted'}</span>
        </Stagger>
        <Stagger i={2} style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 8px 4px' }}>
          <div><p className="t-small sec">Looks like</p><p className="t-sub">{d.dish}</p></div>
          <CuisineChip cuisine={d.cuisine} />
        </Stagger>
      </div>
      <div className="cta">
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="lime" style={{ flex: 1 }} onClick={() => nav.go('details')}><Icon name="check" size={20} /> Confirm</Button>
          <Button variant="sunken" style={{ flex: 0.55 }} onClick={() => nav.openSheet(() => <CuisineSheet />)}><Icon name="pencil" size={20} /> Change</Button>
        </div>
        <Button variant="ghost" onClick={() => nav.back()}>Retake</Button>
      </div>
      <HomeIndicator />
    </>
  );
}

function WithSheet() {
  const nav = useNav();
  const { state, updateDraft } = useApp();
  const d = state.draft;
  const toggle = (n) => updateDraft({ with: d.with.includes(n) ? d.with.filter((x) => x !== n) : [...d.with, n] });
  return (
    <>
      <h2 className="t-heading" style={{ marginBottom: 16 }}>Who was in the kitchen?</h2>
      <div className="col" style={{ gap: 8, marginBottom: 16 }}>
        {FRIENDS.map(([n, ex]) => (
          <div key={n} className="row" style={{ background: 'var(--mp-sunken)' }}>
            <FriendAvatar ex={ex} size={36} />
            <span className="grow t-strong">{n}</span>
            <Toggle on={d.with.includes(n)} label={`Cooked with ${n}`} onChange={() => toggle(n)} />
          </div>
        ))}
      </div>
      <Button onClick={nav.closeSheet}>Done</Button>
    </>
  );
}

function ForSheet() {
  const nav = useNav();
  const { state, updateDraft } = useApp();
  return (
    <>
      <h2 className="t-heading" style={{ marginBottom: 16 }}>Who did you cook for?</h2>
      <div className="chips" role="radiogroup" style={{ marginBottom: 16 }}>
        {['Just me', 'Roommates', 'Family', 'A date', 'The whole floor'].map((x) => (
          <Chip key={x} selected={state.draft.for === x} role="radio" aria-checked={state.draft.for === x} onClick={() => updateDraft({ for: x })}>{x}</Chip>
        ))}
      </div>
      <Button onClick={nav.closeSheet}>Done</Button>
    </>
  );
}

function RecipeSheet() {
  const nav = useNav();
  const { state, updateDraft } = useApp();
  const [text, setText] = useState(state.draft.recipe);
  return (
    <>
      <h2 className="t-heading" style={{ marginBottom: 4 }}>Add the recipe</h2>
      <p className="t-small sec" style={{ marginBottom: 16 }}>Only your groups will see it. Heritage recipes can stay private.</p>
      <div className="field" style={{ marginBottom: 16 }}>
        <label htmlFor="recipeText">Steps or a link</label>
        <input id="recipeText" value={text} onChange={(e) => setText(e.target.value)} placeholder="Char the onions, toast the spices…" />
      </div>
      <Button onClick={() => { updateDraft({ recipe: text.trim() }); nav.closeSheet(); }}>Save recipe</Button>
    </>
  );
}

export function Details() {
  const nav = useNav();
  const { state, updateDraft } = useApp();
  const d = state.draft;
  const rows = [
    ['group', 'Cooked with', d.with.length ? d.with.join(', ') : 'Tag who was in the kitchen', WithSheet],
    ['heart', 'Cooked for', d.for || 'Roommates, family, a date', ForSheet],
    ['recipe', 'Add the recipe', d.recipe ? 'Recipe added' : 'Only if you want to share it', RecipeSheet],
  ];
  return (
    <>
      <StatusBar />
      <NavBar title="Add the Details" />
      <div className="abs col" style={{ left: 24, top: 126, width: 354, gap: 24 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
          <div className="thumb-photo">{d.photo && <img src={d.photo} alt="" />}</div>
          <div className="field" style={{ flex: 1 }}>
            <label htmlFor="caption">Caption</label>
            <input id="caption" value={d.caption} maxLength={90} onChange={(e) => updateDraft({ caption: e.target.value })} />
          </div>
        </div>
        <div>
          <p className="section-label">Cuisine</p>
          <div className="chips"><CuisineChip cuisine={d.cuisine} /><Chip onClick={() => nav.openSheet(() => <CuisineSheet />)}>Change</Chip></div>
        </div>
        <div>
          <p className="section-label">This meal is</p>
          <div className="chips" role="radiogroup">
            {['New dish', 'Repeat favorite', 'Meal prep'].map((k) => (
              <Chip key={k} selected={d.kind === k} role="radio" aria-checked={d.kind === k} onClick={() => updateDraft({ kind: k })}>{k}</Chip>
            ))}
          </div>
        </div>
        <div className="col" style={{ gap: 8 }}>
          <p className="section-label" style={{ margin: 0 }}>Optional, now or later</p>
          {rows.map(([icon, title, sub, Sheet]) => (
            <button key={title} className="row" onClick={() => nav.openSheet(() => <Sheet />)}>
              <IconCircle name={icon} />
              <span className="grow"><span className="t-strong" style={{ display: 'block' }}>{title}</span><span className="t-small sec">{sub}</span></span>
              <span className="muted"><Icon name="chevron" /></span>
            </button>
          ))}
        </div>
      </div>
      <div className="cta"><Button onClick={() => nav.go('share')}>Next</Button></div>
      <HomeIndicator />
    </>
  );
}

// "Mia, Steph, Jordan" or "Mom, Dad, Auntie Ngozi + 9 more". Shows up to three
// names, dropping names (and growing the "+ x more") until the line fits its row.
export function memberLine(names, fits) {
  if (!names.length) return 'Just you so far';
  for (let k = Math.min(3, names.length); k >= 1; k--) {
    const rest = names.length - k;
    const text = names.slice(0, k).join(', ') + (rest ? ` + ${rest} more` : '');
    if (k === 1 || fits(text)) return text;
  }
  return names[0];
}

let measureCtx;
function MemberLine({ names }) {
  const ref = useRef(null);
  const [text, setText] = useState(() => memberLine(names, () => true));
  const key = names.join('|');
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let alive = true;
    const measure = () => {
      if (!alive) return;
      measureCtx = measureCtx || document.createElement('canvas').getContext('2d');
      const cs = getComputedStyle(el);
      measureCtx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const width = el.clientWidth;
      setText(memberLine(names, (t) => measureCtx.measureText(t).width <= width));
    };
    measure();
    if (document.fonts) document.fonts.ready.then(measure);
    return () => { alive = false; };
  }, [key]);
  return (
    <span ref={ref} className="t-small sec ellipsis" title={names.join(', ')}>
      {text}
    </span>
  );
}

export function Share() {
  const nav = useNav();
  const { state, toggleShare, post } = useApp();
  const groups = [...GROUPS, ...state.extraGroups];
  const n = Object.values(state.share).filter(Boolean).length;
  return (
    <>
      <StatusBar />
      <NavBar title="Who Gets a Taste?" />
      <div className="abs col" style={{ left: 24, top: 126, width: 354, gap: 12 }}>
        {groups.map((g) => (
          <div key={g.name} className="row group-row" style={{ background: state.share[g.name] ? 'var(--mp-surface)' : 'var(--mp-sunken)' }}>
            <FaceStack faces={g.faces} size={36} />
            <span className="grow"><span className="t-sub" style={{ display: 'block' }}>{g.name}</span><MemberLine names={g.members || []} /></span>
            <Toggle on={!!state.share[g.name]} label={`Share with ${g.name}`} onChange={() => toggleShare(g.name)} />
          </div>
        ))}
        <p className="t-small sec row-inline" style={{ padding: 4 }}><Icon name="lock" size={18} /> Only these groups see it. There is no public feed.</p>
      </div>
      <div className="cta">
        <Button disabled={!n} onClick={() => { post(); nav.go('served', 'reveal'); }}>
          {n ? `Post to ${n} group${n > 1 ? 's' : ''}` : 'Pick at least one group'}
        </Button>
      </div>
      <HomeIndicator />
    </>
  );
}

const listJoin = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0]);

export function Served() {
  const nav = useNav();
  const { state } = useApp();
  const p = state.posted;
  const c = CUISINES[p.cuisine];
  const [progress, setProgress] = useState(24);
  useEffect(() => {
    const t = setTimeout(() => setProgress(40), 200);
    return () => clearTimeout(t);
  }, []);
  const reward = p.burnt || p.newStamp;
  return (
    <>
      <StatusBar />
      <h1 className="t-display" style={{ position: 'absolute', left: 0, right: 0, top: 72, textAlign: 'center' }}>Served</h1>
      <p className="t-body sec" style={{ position: 'absolute', left: 0, right: 0, top: 118, textAlign: 'center' }}>{listJoin(p.groups)} can dig in</p>
      <Stagger i={0} className="card tilt" style={{ left: 86, top: 160, width: 230, height: 290, '--rot': '4deg' }}>
        <DualPhoto post={p} height={270} />
      </Stagger>
      <Stagger i={1} className="card abs col" style={{ left: 24, top: 480, width: 354, padding: 16, gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {p.newStamp ? <Stamp color={c.color} code={c.code} /> : <IconCircle name="flame" size={44} bg="var(--mp-lime)" />}
          <div>
            <p className="t-strong">{p.newStamp ? `${c.country} stamp collected` : p.kind === 'New dish' ? 'Another stamp in the book' : `${p.kind} counts`}</p>
            <p className="t-small sec">{p.newStamp ? `Your first ${p.cuisine} dish` : `Meal ${state.meals} · your roll is now ${streakDays(state)} days`}</p>
          </div>
        </div>
        <div className="progress"><div style={{ width: `${progress}%` }} /></div>
        <p className="t-small sec">{c.region} · {p.newStamp ? 1 : 2} of 5 dishes to clear the fog</p>
      </Stagger>
      <div className="cta">
        {reward ? (
          <>
            <Button onClick={() => nav.go(p.burnt ? 'burnt' : 'unlocked', 'reveal')}>See what you unlocked</Button>
            <Button variant="ghost" onClick={() => nav.reset('feed', 'sheetOut')}>Back to feed</Button>
          </>
        ) : (
          <>
            <Button onClick={() => nav.reset('feed', 'sheetOut')}>Back to feed</Button>
            <Button variant="ghost" onClick={() => nav.reset('journey', 'tab')}>See your journey</Button>
          </>
        )}
      </div>
      <HomeIndicator />
    </>
  );
}

function RewardScreen({ chip, chipTone, title, halo, over, item, why, extra, wearHat, wearLabel, skipLabel }) {
  const nav = useNav();
  const { setCharacter } = useApp();
  return (
    <>
      <StatusBar />
      {chipTone === 'brand' && <img src={asset('journey/pattern.png')} alt="" style={{ position: 'absolute', left: 7, top: -180, width: 335 }} />}
      <div className="abs col" style={{ left: 24, top: 72, width: 354, alignItems: 'center', gap: 8 }}>
        <Chip tone={chipTone}>{chip}</Chip>
        <h1 className="t-title">{title}</h1>
      </div>
      <div style={{ position: 'absolute', left: 61, top: 194, width: 280, height: 280, borderRadius: '50%', background: halo }} />
      <Stagger i={0} style={{ position: 'absolute', left: 71, top: 146 }}><Character width={260} over={over} /></Stagger>
      <div className="abs col center" style={{ left: 24, top: 500, width: 354, alignItems: 'center', gap: 8 }}>
        <h2 className="t-heading">{item}</h2>
        <p className="t-body sec">{why}</p>
        {extra}
      </div>
      <div className="cta">
        <Button onClick={() => { setCharacter('hat', wearHat); nav.reset('profile', 'reveal'); }}>{wearLabel}</Button>
        <Button variant="ghost" onClick={() => nav.reset('feed', 'sheetOut')}>{skipLabel}</Button>
      </div>
      <HomeIndicator />
    </>
  );
}

export function Unlocked() {
  const { state } = useApp();
  const p = state.posted;
  const c = CUISINES[p.cuisine];
  return (
    <RewardScreen
      chip="New item" chipTone="brand" title="Item Unlocked" halo="var(--mp-brand-soft)" over={{ hat: c.hat }}
      item={c.item} why={c.why} wearHat={c.hat} wearLabel="Wear it" skipLabel="Save for later"
      extra={<div className="chips" style={{ justifyContent: 'center' }}><CuisineChip cuisine={p.cuisine} /><Chip>{p.dish}</Chip></div>}
    />
  );
}

export function HiddenReward() {
  return (
    <RewardScreen
      chip="Hidden reward" chipTone="pink" title="Extra Crispy" halo="var(--mp-pink-soft)" over={{ hat: 'Burnt', eyes: 'Stressed', mouth: 'Worry' }}
      item="Smoke Signal Toque" why="Burnt still counts. Your roll is safe, and every great cook has set off an alarm or two."
      wearHat="Burnt" wearLabel="Wear it proudly" skipLabel="Not today"
    />
  );
}

