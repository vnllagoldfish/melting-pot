import { Button, Chip, Fire, HomeIndicator, IconCircle, NavBar, Stagger, StatusBar, Stamp, TabBar } from '../components/ui.jsx';
import Icon from '../components/Icon.jsx';
import Picker from '../components/Picker.jsx';
import { Character } from '../components/Character.jsx';
import { mealLog, streakDays, useApp } from '../state/AppState.jsx';
import { useNav } from '../state/Navigator.jsx';
import { CUISINES, cuisineNameByCode } from '../data/cuisines.js';
import { CALENDAR_PHOTOS, MONTH_OFFSET, PREP_DAYS, TODAY, novemberDate } from '../data/content.js';
import { asset } from '../data/assets.js';

function DaySheet({ day, photo }) {
  const nav = useNav();
  return (
    <>
      <h2 className="t-heading" style={{ marginBottom: 12 }}>November {day}</h2>
      <div style={{ borderRadius: 20, overflow: 'hidden', height: 420, marginBottom: 16 }}>
        <img src={photo} alt={`Meal from November ${day}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <Button variant="sunken" onClick={nav.closeSheet}>Close</Button>
    </>
  );
}

export function Journey() {
  const nav = useNav();
  const { state } = useApp();
  const posted = !!state.posted;
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const cells = [];
  for (let d = 1; d <= 30; d++) {
    const col = (d + MONTH_OFFSET) % 7, row = Math.floor((d + MONTH_OFFSET) / 7);
    const x = col * 52, top = 58 + row * 56;
    const photo = d === TODAY && posted ? state.posted.photo : CALENDAR_PHOTOS[d] && asset(`journey/${CALENDAR_PHOTOS[d]}.jpg`);
    if (photo) {
      cells.push(
        <button key={d} className="cal-photo" style={{ left: x + 3, top }} aria-label={`November ${d}, meal logged`} onClick={() => nav.openSheet(() => <DaySheet day={d} photo={photo} />)}>
          <img src={photo} alt="" />
          <span>{d}</span>
        </button>,
      );
    } else if (d === TODAY) {
      cells.push(
        <div key={d} className="cal-today" style={{ left: x, top: top + 4 }} aria-label="Today, nothing logged yet">
          <span className="t-label">{d}</span>
        </div>,
      );
    } else {
      cells.push(
        <div key={d} className="cal-cell t-small muted" style={{ left: x, top: top + 16 }}>
          {d}
          {PREP_DAYS.includes(d) && <span className="prep-dot" title="Meal prep" />}
        </div>,
      );
    }
  }
  return (
    <>
      <img src={asset('journey/mntn.png')} alt="" style={{ position: 'absolute', left: 0, top: 80, width: 402, height: 714 }} />
      <div style={{ position: 'absolute', left: -19, top: 700, width: 463, height: 204, background: '#8cb0b3' }} />
      <img src={asset('journey/path.png')} alt="A path winding up into the mountains, with a pink flag at the next checkpoint" style={{ position: 'absolute', left: 0, top: 80, width: 402, height: 714 }} />
      <div className="journey-fade" />
      <StatusBar />
      <h1 className="t-title" style={{ position: 'absolute', left: 24, top: 64 }}>Melting Pot</h1>
      <div style={{ position: 'absolute', left: 238, top: 62, display: 'flex', gap: 8, alignItems: 'center' }}>
        <Chip tone="lime" onClick={() => nav.go('campfire')}><Fire />{streakDays(state)} day roll</Chip>
        <button onClick={() => nav.toast('Badges are on their way')} aria-label="Badges" style={{ width: 35, height: 35 }}>
          <img src={asset('journey/badge.svg')} alt="" width="35" height="35" />
        </button>
      </div>
      <div className="week-strip">
        {days.map((d, i) => {
          const done = i === 0 || (i === 1 && posted);
          return (
            <div key={d} className={`day-pill${done ? ' done' : ''}${i === 1 && !posted ? ' today' : ''}`}>
              <span className="dot">{done && <Fire size={15} />}</span>
              <span>{d}</span>
            </div>
          );
        })}
      </div>
      <div className="calendar">
        <h2 className="t-heading">November</h2>
        <button className="month-btn" style={{ left: 304 }} aria-label="Previous month" onClick={() => nav.toast('October is in the archive')}><Icon name="back" size={20} /></button>
        <button className="month-btn" style={{ left: 332 }} aria-label="Next month" onClick={() => nav.toast('December has not happened yet')}><Icon name="chevron" size={20} /></button>
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i} className="t-label muted weekday" style={{ left: i * 52 }}>{d}</span>
        ))}
        {cells}
      </div>
      <TabBar active="journey" />
      <HomeIndicator />
    </>
  );
}

export function Campfire() {
  const nav = useNav();
  const { state } = useApp();
  const ways = [['plus', 'Cook anything, even toast'], ['recipe', 'Prep for the week'], ['gallery', 'Log a grocery run'], ['heart', 'Taste a friend’s dish']];
  return (
    <>
      <StatusBar />
      <NavBar />
      <div style={{ position: 'absolute', left: 81, top: 96, width: 240, height: 240, borderRadius: '50%', background: 'var(--mp-warm-soft)' }} />
      <div className="campfire"><Fire size={46} /></div>
      <div style={{ position: 'absolute', left: 236, top: 150 }}><Character width={130} /></div>
      <div className="abs col" style={{ left: 24, top: 360, width: 354, gap: 12 }}>
        <Chip tone="lime" style={{ alignSelf: 'flex-start' }}>{streakDays(state)} day roll saved</Chip>
        <h1 className="t-title">Campfire Checkpoint</h1>
        <p className="t-body sec">Miss a day and we set up camp. Your roll waits right here whenever you are ready.</p>
        <p className="section-label" style={{ margin: '8px 0 0' }}>Any of these keeps it going</p>
        {ways.map(([icon, label], i) => (
          <Stagger i={i} key={label} className="row" style={{ padding: '8px 16px' }}>
            <IconCircle name={icon} size={32} iconSize={20} />
            <span className="t-strong">{label}</span>
          </Stagger>
        ))}
      </div>
      <div className="cta"><Button onClick={() => nav.go('gotime', 'sheet', { challenge: false })}>Back to the pot</Button></div>
      <HomeIndicator />
    </>
  );
}

function CountryMealsSheet({ cuisine }) {
  const nav = useNav();
  const { state } = useApp();
  const c = CUISINES[cuisine];
  const meals = mealLog(state).filter((m) => m.cuisine === cuisine).reverse();
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <Stamp cuisine={cuisine} size={52} />
        <div>
          <h2 className="t-heading">{c.country}</h2>
          <p className="t-small sec">{meals.length} {cuisine} meal{meals.length === 1 ? '' : 's'} this month</p>
        </div>
      </div>
      <div className="col" style={{ gap: 8, marginBottom: 16 }}>
        {meals.map((m, i) => (
          <Stagger i={i} key={`${m.day}-${i}`} className="meal-row">
            <img src={m.photo} alt="" />
            <span className="grow">
              <span className="t-strong" style={{ display: 'block' }}>{m.dish}</span>
              <span className="t-small sec">{m.today ? 'Today' : novemberDate(m.day)}</span>
            </span>
            {m.kind !== 'New dish' && <Chip>{m.kind === 'Repeat favorite' ? 'Repeat' : m.kind}</Chip>}
          </Stagger>
        ))}
      </div>
      <Button variant="sunken" onClick={nav.closeSheet}>Close</Button>
    </>
  );
}

export function Profile() {
  const nav = useNav();
  const { state } = useApp();
  const recent = mealLog(state).slice(-3).reverse().map((m) => m.photo);
  return (
    <>
      <StatusBar />
      <img src={asset('journey/pattern.png')} alt="" style={{ position: 'absolute', left: 7, top: -180, width: 335 }} />
      <div className="col" style={{ position: 'relative', paddingTop: 40, alignItems: 'center' }}>
        <button onClick={() => nav.go('wardrobe')} aria-label="Customize your cook"><Character width={170} /></button>
        <h1 className="t-title" style={{ marginTop: 4 }}>{state.username}</h1>
        <div className="chips" style={{ marginTop: 8, justifyContent: 'center' }}>
          <Chip tone="brand">Line cook · Lv 4</Chip>
          <Chip onClick={() => nav.go('wardrobe')}>Customize</Chip>
        </div>
      </div>
      <div className="col" style={{ padding: '16px 24px 120px', gap: 16 }}>
        <div className="card stats">
          {[[state.meals, 'Meals cooked'], [state.stamps.length, 'Cuisines'], [10, 'Challenges']].map(([n, l]) => (
            <div key={l} className="col" style={{ alignItems: 'center', gap: 4 }}>
              <span className="t-stat">{n}</span>
              <span className="t-small sec">{l}</span>
            </div>
          ))}
        </div>
        <div className="card col" style={{ padding: 16, gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="t-sub">Stamps</span><span className="t-small sec">{state.stamps.length} of 40</span></div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {state.stamps.map((code) => {
              const name = cuisineNameByCode(code);
              return (
                <button key={code} className="stamp-btn" aria-label={`${CUISINES[name].country}: see your ${name} meals`} onClick={() => nav.openSheet(() => <CountryMealsSheet cuisine={name} />)}>
                  <Stamp cuisine={name} />
                </button>
              );
            })}
            <span className="next-stamp muted"><Icon name="lock" size={18} /></span>
          </div>
        </div>
        <div>
          <p className="section-label">Recent meals</p>
          <div style={{ display: 'flex', gap: 8 }}>
            {recent.map((p, i) => <div key={i} className="recent"><img src={p} alt="" /></div>)}
          </div>
        </div>
      </div>
      <TabBar active="profile" />
      <HomeIndicator />
    </>
  );
}

export function Wardrobe() {
  const nav = useNav();
  return (
    <>
      <div className="sticky-top">
        <div style={{ position: 'relative', height: 118 }}>
          <StatusBar />
          <NavBar title="Wardrobe" />
        </div>
        <div className="stage" style={{ height: 204 }}><Character width={150} /></div>
      </div>
      <div className="col" style={{ padding: '16px 24px 140px', gap: 20 }}>
        <Picker kind="hat" label="Hat" />
        <Picker kind="clothes" label="Clothes" />
        <Picker kind="shoes" label="Shoes" />
        <Picker kind="holding" label="Holding" />
        <Picker kind="shape" label="Shape" />
        <Picker kind="color" label="Color" />
        <Picker kind="eyes" label="Eyes" />
        <Picker kind="mouth" label="Mouth" />
      </div>
      <div className="cta fill sticky-bottom">
        <Button onClick={() => { nav.toast('Look saved'); nav.back('profile'); }}>Save look</Button>
      </div>
    </>
  );
}
