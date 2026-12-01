import { Button, Chip, HomeIndicator, Stagger, StatusBar } from '../components/ui.jsx';
import Icon from '../components/Icon.jsx';
import Picker from '../components/Picker.jsx';
import { Character } from '../components/Character.jsx';
import { useApp } from '../state/AppState.jsx';
import { useNav } from '../state/Navigator.jsx';
import { BUDGETS, DIETS, INGREDIENTS, QUESTIONS, SCATTER, TIMES } from '../data/content.js';
import { asset, charSrc } from '../data/assets.js';

function StepHeader({ step }) {
  const nav = useNav();
  return (
    <div className="step-header">
      <button className="icon-btn" onClick={() => nav.back()} aria-label="Back">
        <Icon name="back" />
      </button>
      <span className="t-label sec">Ingredient {step} of 5</span>
    </div>
  );
}

// Onboarding progress: each finished step drops an ingredient into the pot.
function PotProgress({ step }) {
  const potX = 101, potY = 580, size = 200;
  const rimY = potY + 0.5 * size, x0 = potX + 0.34 * size, x1 = potX + 0.64 * size, inPot = step - 1;
  return (
    <>
      <img src={asset('pot.gif')} alt="" style={{ position: 'absolute', left: potX, top: potY, width: size, height: size, zIndex: 1 }} />
      {INGREDIENTS.map((n, i) => {
        if (i < inPot) {
          const w = 44, t = inPot > 1 ? i / (inPot - 1) : 0.5, cx = x0 + (x1 - x0) * t;
          return <img key={n} className="drop-in" src={charSrc(n)} alt="" style={{ position: 'absolute', width: w, left: cx - w / 2, top: rimY - w * 0.72 - (i % 2) * 6, transform: `rotate(${i % 2 ? 8 : -8}deg)`, zIndex: 2 }} />;
        }
        const [x, y, r] = SCATTER[i];
        return <img key={n} className="float" src={charSrc(n)} alt="" style={{ position: 'absolute', width: 64, left: x, top: y, '--r': `${r}deg`, zIndex: 2 }} />;
      })}
    </>
  );
}

export function Question({ qkey, step, next }) {
  const nav = useNav();
  const { state, answer } = useApp();
  const q = QUESTIONS[qkey];
  return (
    <>
      <StatusBar />
      <StepHeader step={step} />
      <div className="abs col" style={{ left: 24, top: 124, width: 354, gap: 24 }}>
        <div className="col" style={{ gap: 8 }}>
          <h1 className="t-title">{q.title}</h1>
          <p className="t-body sec">{q.sub}</p>
        </div>
        <div className="col" role="radiogroup" aria-label={q.title} style={{ gap: 12 }}>
          {q.options.map(([title, desc], i) => {
            const sel = state.answers[qkey] === title;
            return (
              <Stagger as="button" i={i} key={title} className={`opt${sel ? ' sel' : ''}`} role="radio" aria-checked={sel} onClick={() => answer(qkey, title)}>
                <span className="txt">
                  <span className="t-strong" style={{ display: 'block' }}>{title}</span>
                  <span className="t-small sec">{desc}</span>
                </span>
                <span className="radio" />
              </Stagger>
            );
          })}
        </div>
      </div>
      <PotProgress step={step} />
      <div className="cta">
        <Button onClick={() => nav.go(next)}>Next</Button>
      </div>
      <HomeIndicator />
    </>
  );
}

export const Frequency = () => <Question qkey="frequency" step={1} next="q2" />;
export const Experience = () => <Question qkey="experience" step={2} next="q3" />;
export const Goal = () => <Question qkey="goal" step={4} next="shape" />;

export function Diet() {
  const nav = useNav();
  const { state, answer, toggleDiet } = useApp();
  const single = (key, list) => (
    <div className="chips" role="radiogroup">
      {list.map((l) => (
        <Chip key={l} selected={state.answers[key] === l} role="radio" aria-checked={state.answers[key] === l} onClick={() => answer(key, l)}>{l}</Chip>
      ))}
    </div>
  );
  return (
    <>
      <StatusBar />
      <StepHeader step={3} />
      <div className="abs col" style={{ left: 24, top: 124, width: 354, gap: 16 }}>
        <div className="col" style={{ gap: 8 }}>
          <h1 className="t-title">What Should We Cook Around?</h1>
          <p className="t-body sec">Pick any that apply. You can change these later.</p>
        </div>
        <div>
          <p className="section-label">Diet</p>
          <div className="chips">
            {DIETS.map((d) => (
              <Chip key={d} selected={state.diet.includes(d)} aria-pressed={state.diet.includes(d)} onClick={() => toggleDiet(d)}>{d}</Chip>
            ))}
          </div>
        </div>
        <div><p className="section-label">Budget per meal</p>{single('budget', BUDGETS)}</div>
        <div><p className="section-label">Time on a weeknight</p>{single('time', TIMES)}</div>
      </div>
      <PotProgress step={3} />
      <div className="cta">
        <Button onClick={() => nav.go('q4')}>Next</Button>
      </div>
      <HomeIndicator />
    </>
  );
}

export function ShapeYourCook() {
  const nav = useNav();
  return (
    <>
      <div className="sticky-top">
        <div style={{ position: 'relative', height: 150 }}>
          <StatusBar />
          <StepHeader step={5} />
          <h1 className="t-title" style={{ position: 'absolute', left: 24, top: 110 }}>Shape Your Cook</h1>
        </div>
        <div className="stage" style={{ height: 250 }}>
          <Character width={180} />
        </div>
      </div>
      <div className="col" style={{ padding: '16px 24px 140px', gap: 20 }}>
        <Picker kind="shape" label="Shape" />
        <Picker kind="color" label="Color" />
        <Picker kind="eyes" label="Eyes" />
        <Picker kind="mouth" label="Mouth" />
      </div>
      <div className="cta fill sticky-bottom">
        <Button onClick={() => nav.go('ready', 'reveal')}>That's me</Button>
      </div>
    </>
  );
}

export function Ready() {
  const nav = useNav();
  return (
    <>
      <StatusBar />
      <img src={asset('pot.gif')} alt="" style={{ position: 'absolute', left: 51, top: 150, width: 300 }} />
      {INGREDIENTS.map((n, i) => (
        <img key={n} src={charSrc(n)} alt="" style={{ position: 'absolute', width: 64, left: 110 + i * 30, top: 232 - (i % 2) * 10, transform: `rotate(${i % 2 ? 8 : -8}deg)` }} />
      ))}
      <div style={{ position: 'absolute', left: 236, top: 330 }}>
        <Character width={150} />
      </div>
      <div className="abs col" style={{ left: 24, top: 510, width: 354, gap: 12 }}>
        <Stagger as="h1" className="t-display" i={0}>Your Pot Is On</Stagger>
        <Stagger as="p" className="t-body sec" i={1}>Every meal you cook moves you along. Repeats and meal prep count too, and if you miss a day we keep the fire warm.</Stagger>
      </div>
      <div className="cta">
        <Button onClick={() => nav.go('gotime', 'sheet', { challenge: false })}>Cook my first meal</Button>
        <Button variant="ghost" onClick={() => nav.reset('feed', 'fade')}>Look around first</Button>
      </div>
      <HomeIndicator />
    </>
  );
}
