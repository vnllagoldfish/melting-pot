import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_CHARACTER } from '../data/character.js';
import { CUISINES } from '../data/cuisines.js';
import { asset } from '../data/assets.js';
import { MEAL_LOG, TODAY } from '../data/content.js';

const KEY = 'melting-pot.v2';

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

function initialState() {
  const saved = load();
  return {
    ch: { ...DEFAULT_CHARACTER, ...(saved.ch || {}) },
    username: saved.username || 'snowwhite23',
    answers: { frequency: null, experience: null, goal: null, budget: null, time: null },
    diet: [],
    // Earned from the meals in MEAL_LOG: Italian, Vietnamese, Mexican, Greek.
    unlocked: saved.unlocked || ['Chef', 'Coppola', 'Bamboo', 'Chili', 'Sun hat'],
    stamps: saved.stamps || ['It', 'Vn', 'Mx', 'Gr'],
    meals: saved.meals || 27,
    share: { Roommates: true, Family: true, 'Lab friends': false },
    extraGroups: [],
    feedFilter: 'All groups',
    yum: {},
    recipeAsked: {},
    challenge: false,
    draft: null,
    posted: null,
  };
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(initialState);

  useEffect(() => {
    try {
      const { ch, username, unlocked, stamps, meals } = state;
      localStorage.setItem(KEY, JSON.stringify({ ch, username, unlocked, stamps, meals }));
    } catch {
      /* storage can be blocked; the app still works for this session */
    }
  }, [state.ch, state.username, state.unlocked, state.stamps, state.meals]);

  const actions = useMemo(() => {
    const set = (patch) => setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
    return {
      set,
      setCharacter: (key, value) => set((s) => ({ ch: { ...s.ch, [key]: value } })),
      answer: (key, value) => set((s) => ({ answers: { ...s.answers, [key]: value } })),
      toggleDiet: (d) => set((s) => ({ diet: s.diet.includes(d) ? s.diet.filter((x) => x !== d) : [...s.diet, d] })),
      toggleShare: (g) => set((s) => ({ share: { ...s.share, [g]: !s.share[g] } })),
      toggleYum: (id) => set((s) => ({ yum: { ...s.yum, [id]: !s.yum[id] } })),
      toggleRecipe: (id) => set((s) => ({ recipeAsked: { ...s.recipeAsked, [id]: !s.recipeAsked[id] } })),
      addGroup: (name) => set((s) => ({ extraGroups: [...s.extraGroups, { name, size: '1 cook', latest: 'Invite friends with a link', faces: ['ex3', 'ex1', 'ex6'], members: [] }], share: { ...s.share, [name]: false } })),
      // The dual-camera capture is simulated with a sample photo pair.
      startDraft: () =>
        set((s) => {
          const cuisine = s.challenge ? 'Nigerian' : 'Vietnamese';
          return {
            draft: {
              photo: asset(s.challenge ? 'photos/jollof.jpg' : 'photos/pho.jpg'),
              selfie: asset(s.challenge ? 'photos/jollof-selfie.jpg' : 'photos/pho-selfie.jpg'),
              cuisine,
              dish: CUISINES[cuisine].dish,
              caption: s.challenge ? 'Took on Mom’s jollof challenge' : 'First pho from scratch',
              kind: 'New dish',
              with: [],
              for: '',
              recipe: '',
              burnt: false,
            },
          };
        }),
      updateDraft: (patch) => set((s) => ({ draft: { ...s.draft, ...patch } })),
      post: () =>
        set((s) => {
          const d = s.draft;
          const c = CUISINES[d.cuisine];
          const groups = Object.keys(s.share).filter((g) => s.share[g]);
          const newStamp = !s.stamps.includes(c.code);
          const unlocked = new Set(s.unlocked);
          if (newStamp) unlocked.add(c.hat);
          if (d.burnt) unlocked.add('Burnt');
          return {
            meals: s.meals + 1,
            stamps: newStamp ? [...s.stamps, c.code] : s.stamps,
            unlocked: [...unlocked],
            posted: { ...d, groups, newStamp },
          };
        }),
    };
  }, []);

  return <AppContext.Provider value={{ state, ...actions }}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
export const streakDays = (state) => (state.posted ? 2 : 1);

// This month's meals, oldest first, including today's post once it's shared.
export function mealLog(state) {
  const log = MEAL_LOG.map((m) => ({ ...m, photo: asset(`journey/${m.photo}.jpg`) }));
  if (state.posted) {
    const p = state.posted;
    log.push({ day: TODAY, dish: p.dish, cuisine: p.cuisine, kind: p.kind, photo: p.photo, today: true });
  }
  return log;
}
