import { useEffect, useState } from 'react';
import { AppProvider } from './state/AppState.jsx';
import { Navigator } from './state/Navigator.jsx';
import { CreateAccount, Login, Simmer, Splash, Welcome } from './screens/Start.jsx';
import { Diet, Experience, Frequency, Goal, Ready, ShapeYourCook } from './screens/Onboarding.jsx';
import { Camera, Details, GoTime, HiddenReward, LookingGood, Served, Share, Unlocked } from './screens/Cook.jsx';
import { Challenge, Feed, Groups } from './screens/Together.jsx';
import { Campfire, Journey, Profile, Wardrobe } from './screens/Progress.jsx';

const SCREENS = {
  splash: { component: Splash, label: 'Melting Pot' },
  welcome: { component: Welcome, label: 'Welcome' },
  login: { component: Login, label: 'Log in' },
  create: { component: CreateAccount, label: 'Create account' },
  simmer: { component: Simmer, label: 'Simmering' },
  q1: { component: Frequency, label: 'How often do you cook' },
  q2: { component: Experience, label: 'Kitchen comfort' },
  q3: { component: Diet, label: 'Diet and budget' },
  q4: { component: Goal, label: 'Goals' },
  shape: { component: ShapeYourCook, label: 'Shape your cook', scroll: true },
  ready: { component: Ready, label: 'Your pot is on' },
  gotime: { component: GoTime, label: 'It is go time' },
  camera: { component: Camera, label: 'Serve it up' },
  looking: { component: LookingGood, label: 'Looking good' },
  details: { component: Details, label: 'Add the details' },
  share: { component: Share, label: 'Who gets a taste' },
  served: { component: Served, label: 'Served' },
  unlocked: { component: Unlocked, label: 'Item unlocked' },
  burnt: { component: HiddenReward, label: 'Hidden reward' },
  feed: { component: Feed, label: 'Feed', scroll: true },
  groups: { component: Groups, label: 'Your groups' },
  challenge: { component: Challenge, label: 'Challenge from Mom', scroll: true },
  journey: { component: Journey, label: 'Journey' },
  campfire: { component: Campfire, label: 'Campfire checkpoint' },
  profile: { component: Profile, label: 'Profile', scroll: true },
  wardrobe: { component: Wardrobe, label: 'Wardrobe', scroll: true },
};

// Screens that can be opened directly with #name in the URL.
const DEEP_LINKS = ['feed', 'journey', 'profile', 'wardrobe', 'challenge', 'groups', 'campfire', 'welcome', 'q1', 'q3', 'shape', 'ready'];

function useDeviceScale() {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => {
      const narrow = window.innerWidth <= 480;
      const w = window.innerWidth - (narrow ? 0 : 32);
      const h = window.innerHeight - (narrow ? 0 : 48);
      setScale(Math.min(w / 402, h / 874, narrow ? 2 : 1));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return scale;
}

export default function App() {
  const scale = useDeviceScale();
  const hash = window.location.hash.slice(1);
  const initial = DEEP_LINKS.includes(hash) ? hash : 'splash';
  return (
    <AppProvider>
      <div className="stage-bg">
        <div className="scaler" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
          <div className="device">
            <Navigator screens={SCREENS} initial={initial} />
          </div>
        </div>
      </div>
    </AppProvider>
  );
}
