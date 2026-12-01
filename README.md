# Melting Pot

A social cooking app for college students and young adults cooking for themselves for the first time. You cook, snap one dual-camera photo of you and your dish, and share it with the small groups you choose. Every meal moves your character along a journey through the world's cuisines, and new cuisines unlock themed items, like Le Petit Rat for your first ratatouille.

This repo is a clickable React prototype of the iOS app, built from the high-fidelity Figma frames.

**Try it:** https://vnllagoldfish.github.io/melting-pot/

![Melting Pot screens](docs/screens.png)

## What you can do in the prototype

- **Start:** the animated splash, then log in or create an account.
- **Onboarding:**
  - Single-choice questions about how often you cook, how comfy you are in a kitchen, and what you want out of it.
  - Diet, budget and weeknight time.
  - Each answered step drops an ingredient into the pot.
- **Shape your cook:** build your character from the hand-drawn library (shape, color, eyes, mouth). The same character shows up on every screen, and your look is remembered in the browser.
- **Cook and post:**
  1. It's Go Time, then Serve it up, a dual-camera capture. The prototype can't use the camera, so a sample photo pair stands in. There is no camera-roll upload: every post is taken live.
  2. A food check that guesses the dish and cuisine. You can change it, or mark it burnt.
  3. Optional details: cooked with, cooked for, recipe.
  4. Choose which groups get it.
- **Rewards:**
  - A new cuisine earns a passport stamp and a themed hat.
  - Repeats and meal prep still count.
  - A burnt dish unlocks a hidden reward.
- **Together:**
  - A group-only feed with Yum and "Want the recipe" reactions, and no comments or chat.
  - Your groups, and a challenge from Mom to cook her jollof rice.
- **Progress:**
  - **Journey:** a painted trail and a photo calendar of what you cooked.
  - **Campfire checkpoint:** what keeps a streak going.
  - **Profile:** stats and flag stamps for each country you've cooked. Tap a stamp to see every meal from that country.
  - **Wardrobe:** customize your cook, with locked items showing what to cook to earn them.

On a desktop the app sits in an iPhone frame. On a phone (600px wide or less) it runs full screen like a native app, without the mockup's clock, status icons or home bar. On iPhone, Share → Add to Home Screen opens it without browser bars.

Screens can be opened directly with a hash, for example `#journey`, `#feed`, `#profile` or `#wardrobe`.

## Run it

```bash
npm install
npm run dev
```

Build a static site into `dist/` (it uses relative paths, so it can be hosted from any folder or a GitHub Pages subpath):

```bash
npm run build
```

Every push to `main` builds and deploys the site to GitHub Pages through `.github/workflows/deploy.yml`, and to the team's Vercel project (build settings in `vercel.json`).

## How it's built

- React 18 and Vite, with no other runtime dependencies.
- `src/state/AppState.jsx`: app state, covering the character, onboarding answers, stamps, unlocked items, the post being drafted, and what has been posted.
- `src/state/Navigator.jsx`: a small stack navigator with the motion spec built in:

  | Transition | Timing |
  |---|---|
  | Push | 280ms |
  | Back | 260ms |
  | Sheet | 300ms in, 260ms out |
  | Tab fade | 220ms |
  | Pop reveal | 300ms |
  | Entrance stagger | 40ms apart |

  All of it respects reduced motion.
- `src/components/`: shared pieces that mirror the Figma design system components:
  - Button, Chip, Nav bar and Tab bar.
  - Toggle and Cuisine stamp.
  - Character, avatars and pickers.
- `src/screens/`: one file per flow (Start, Onboarding, Cook, Together, Progress).
- `src/data/`: cuisines and their unlocks, the character library, and the sample content.
- `public/assets/`: the illustration library, the splash video, the pot animation, the Journey paintings and the sample photos.

Colors, type and spacing follow the Melting Pot tokens from Figma:
- **Fonts:** Tilt Warp for display, Poppins for headings and Plus Jakarta Sans for body.
- **Colors:** violet `#4D3CE3` for primary actions, plus amber, pink and lime accents on an ivory page.

## Credits

The illustrations, character art, splash animation and Journey paintings are original work made for this project. The sample food photos and selfies are placeholders from the design file.
