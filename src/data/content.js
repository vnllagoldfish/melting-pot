import { asset } from './assets.js';

export const QUESTIONS = {
  frequency: {
    title: 'How Often Do You Cook?',
    sub: 'No wrong answers. Ordering in counts as research.',
    options: [['Rarely', 'Mostly takeout and dining hall'], ['Once or twice a week', 'When the craving hits'], ['A few times a week', 'Weeknight dinners, the odd brunch'], ['Almost every day', 'The kitchen is basically my room']],
  },
  experience: {
    title: 'How Comfy Are You in a Kitchen?',
    sub: 'We will pitch dishes at your level, then nudge.',
    options: [['Just starting', 'Boiling pasta is a win'], ['Recipe follower', 'Give me steps and I will nail it'], ['Improviser', 'I taste and adjust as I go'], ['Feeds a crowd', 'Holidays are my thing']],
  },
  goal: {
    title: 'What Brings You to the Pot?',
    sub: 'Pick the one that matters most right now.',
    options: [['Cook more often', 'Small streaks, no pressure'], ['Try new cuisines', 'Travel by stovetop'], ['Cook with friends', 'Roommates, family, the group chat'], ['Recreate food from home', 'Grandma’s recipes, my way']],
  },
};

export const DIETS = ['Vegetarian', 'Vegan', 'Halal', 'Kosher', 'Gluten free', 'Dairy free', 'Nut allergy', 'No pork'];
export const BUDGETS = ['Student budget', 'Some wiggle room', 'Treat yourself'];
export const TIMES = ['15 min', '30 min', 'An hour or more'];

// Onboarding progress: five ingredients that drop into the pot one step at a time.
export const INGREDIENTS = ['shapes-purpleFlower', 'shapes-orangeTriangle', 'shapes-limeCircle', 'shapes-pinkSquare', 'shapes-orangeFlower'];
export const SCATTER = [[318, 48, -12], [22, 628, 10], [322, 640, -8], [44, 716, 14], [312, 716, -18]];

export const GROUPS = [
  { name: 'Roommates', size: '3 cooks', latest: 'Mia made shakshuka', faces: ['ex7', 'ex2', 'ex4'], members: ['Mia', 'Steph', 'Jordan'] },
  { name: 'Family', size: '12 cooks', latest: 'Mom challenged you', faces: ['ex5', 'ex6', 'ex1'], members: ['Mom', 'Dad', 'Auntie Ngozi', 'Tolu', 'Kemi', 'Uncle Femi', 'Grandma', 'Ada', 'Chidi', 'Bisi', 'Tunde', 'Ife'] },
  { name: 'Lab friends', size: '5 cooks', latest: 'Quiet this week', faces: ['ex8', 'ex3', 'ex2'], members: ['Ana', 'Priya', 'Marcus', 'Wen', 'Diego'] },
];

export const FRIENDS = [['Mia', 'ex7'], ['Steph', 'ex2'], ['Jordan', 'ex4'], ['Ana', 'ex8']];

export const STEPH_POST = { id: 'steph', who: 'Steph', ava: 'ex7', meta: 'Roommates · 2h', groups: ['Roommates'], cuisine: 'Vietnamese', photo: asset('photos/pho.jpg'), selfie: asset('photos/pho-selfie.jpg'), caption: 'First pho from scratch. Broth took 6 hours and I would do it again', yum: 4 };
export const MOM_POST = { id: 'mom', who: 'Mom', ava: 'ex5', meta: 'Family · 1d', groups: ['Family'], cuisine: 'Nigerian', photo: asset('photos/jollof.jpg'), selfie: asset('photos/jollof-selfie.jpg'), caption: 'Jollof the way Grandma made it. Your turn', yum: 7 };

// November 2026 starts on a Sunday. "Today" in the prototype is Monday the 17th.
export const TODAY = 17;
export const MONTH_OFFSET = 5; // (day + 5) % 7 gives the Monday-first column
export const CALENDAR_PHOTOS = { 1: 'd1', 2: 'd2', 3: 'd3', 6: 'd6', 7: 'd7', 9: 'd9', 12: 'd12', 13: 'd13', 14: 'd14', 16: 'd9' };

// Everything you cooked this month before today. `cuisine` is null for meals without one (a snack, a prep salad).
export const MEAL_LOG = [
  { day: 1, dish: 'Sausage pizza and garlic bread', cuisine: 'Italian', kind: 'New dish', photo: 'd1' },
  { day: 2, dish: 'Margherita and cacio e pepe', cuisine: 'Italian', kind: 'New dish', photo: 'd2' },
  { day: 3, dish: 'Beef pho', cuisine: 'Vietnamese', kind: 'New dish', photo: 'd3' },
  { day: 6, dish: 'Street tacos for the floor', cuisine: 'Mexican', kind: 'New dish', photo: 'd6' },
  { day: 7, dish: 'Horiatiki salad', cuisine: 'Greek', kind: 'New dish', photo: 'd7' },
  { day: 9, dish: 'Burrito bowl', cuisine: 'Mexican', kind: 'New dish', photo: 'd9' },
  { day: 12, dish: 'Carrot and zucchini ribbons', cuisine: null, kind: 'Meal prep', photo: 'd12' },
  { day: 13, dish: 'Chocolate dipped bananas', cuisine: null, kind: 'New dish', photo: 'd13' },
  { day: 14, dish: 'Pesto rigatoni', cuisine: 'Italian', kind: 'New dish', photo: 'd14' },
  { day: 16, dish: 'Burrito bowl, again', cuisine: 'Mexican', kind: 'Repeat favorite', photo: 'd9' },
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const novemberDate = (day) => `${WEEKDAYS[(day - 1) % 7]}, Nov ${day}`;
export const PREP_DAYS = [4, 5, 10];
