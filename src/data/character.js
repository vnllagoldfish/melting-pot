// The character is a stack of layers that all share one 660x879 canvas,
// drawn in this order: body, shoes, clothes, shape, eyes, mouth, hat, holding.
export const CANVAS = { w: 660, h: 879 };

export const SHAPES = ['Circle', 'Flower', 'Square', 'Triangle'];
export const COLORS = ['Purple', 'Orange', 'Pink', 'Lime'];
export const EYES = ['Base', 'Happy', 'Lashes', 'Shock', 'Stressed'];
export const MOUTHS = { Awkward: 'awkward', Cat: 'cat', Flat: 'flat', Lips: 'lips', 'Open smile': 'openSmile', Smile: 'smile', Sour: 'sour', Tongue: 'tongue', Worry: 'worry' };
export const HATS = { None: null, Chef: 'chef', Rat: 'rat', Coppola: 'coppola', Chili: 'chili', Bandana: 'bandana', Burnt: 'burnt', Bamboo: 'bamboo', Bao: 'bao', Baseball: 'baseball', Beaded: 'beaded', Cowboy: 'cowboy', Crown: 'crown', Flowers: 'flowers', Hachimaki: 'hachimaki', Meat: 'meat', 'Sun hat': 'sunHat', Tiled: 'tiled' };
export const CLOTHES = { None: null, Apron: 'apron', 'Candy tee': 'candyTee', Cardigan: 'cardigan', Jersey: 'jersey', Keffiyeh: 'keffiyeh', Overalls: 'overalls' };
export const SHOES = { None: null, Bunnies: 'bunnies', 'Cowboy boots': 'cowboyBoots', Docs: 'docs', 'Flip flops': 'flipFlops', Heels: 'heels', Loafers: 'loafers', Sandals: 'sandals', Slides: 'slides', Sneakers: 'sneakers' };
export const HOLDING = { None: null, Maracas: 'maracas', 'Rolling pin': 'rollingPin', Spatula: 'spatula', Turkey: 'turkey' };

export const COLOR_SWATCH = { Purple: 'var(--mp-brand)', Orange: 'var(--mp-warm)', Pink: 'var(--mp-pink)', Lime: 'var(--mp-lime)' };

export const DEFAULT_CHARACTER = { shape: 'Flower', color: 'Purple', eyes: 'Happy', mouth: 'Smile', hat: 'None', clothes: 'Apron', shoes: 'Sneakers', holding: 'None' };

// What to cook to unlock each hat that is not already earned.
export const HAT_HINT = { Bamboo: 'Cook Vietnamese', Beaded: 'Cook Nigerian', Rat: 'Cook French', Bao: 'Cook Chinese', Tiled: 'Cook Moroccan', Cowboy: 'Cook Tex-Mex', 'Sun hat': 'Cook Greek', Bandana: 'Cook Korean', Hachimaki: 'Cook Japanese', Burnt: 'Hidden', Baseball: 'Cook American', Crown: 'Keep a 7 day roll', Flowers: 'Cook Mexican twice', Meat: 'Cook Argentinian' };

// Centre x, centre y and size of the painted area of each part on the 660x879 canvas, for picker thumbnails.
export const BOUNDS = {"eyes-base":[334,347,70],"eyes-happy":[334,342,101],"eyes-lashes":[336,347,97],"eyes-shock":[334,342,148],"eyes-stressed":[333,327,216],"mouths-awkward":[337,403,140],"mouths-cat":[338,372,265],"mouths-flat":[336,428,53],"mouths-lips":[348,398,57],"mouths-openSmile":[337,408,98],"mouths-smile":[336,394,105],"mouths-sour":[333,405,48],"mouths-tongue":[336,410,112],"mouths-worry":[334,400,135],"hats-bamboo":[342,192,472],"hats-bandana":[314,280,371],"hats-bao":[335,298,410],"hats-baseball":[338,202,235],"hats-beaded":[323,260,358],"hats-burnt":[343,180,232],"hats-chef":[346,176,227],"hats-chili":[333,182,162],"hats-coppola":[338,222,189],"hats-cowboy":[326,194,241],"hats-crown":[325,195,166],"hats-flowers":[322,258,367],"hats-hachimaki":[357,286,436],"hats-meat":[325,232,154],"hats-rat":[324,190,165],"hats-sunHat":[328,201,375],"hats-tiled":[294,267,395],"clothes-apron":[332,550,183],"clothes-candyTee":[326,532,239],"clothes-cardigan":[331,532,278],"clothes-jersey":[336,536,263],"clothes-keffiyeh":[330,540,313],"clothes-overalls":[336,531,228],"shoes-bunnies":[340,682,267],"shoes-cowboyBoots":[337,680,276],"shoes-docs":[334,688,225],"shoes-flipFlops":[334,695,220],"shoes-heels":[332,705,263],"shoes-loafers":[336,696,266],"shoes-sandals":[336,706,229],"shoes-slides":[336,697,226],"shoes-sneakers":[336,682,240],"holding-maracas":[332,534,513],"holding-rollingPin":[508,498,195],"holding-spatula":[144,512,176],"holding-turkey":[506,538,164]};

export function layersFor(ch) {
  const out = ['body'];
  if (SHOES[ch.shoes]) out.push(`shoes-${SHOES[ch.shoes]}`);
  if (CLOTHES[ch.clothes]) out.push(`clothes-${CLOTHES[ch.clothes]}`);
  out.push(`shapes-${ch.color.toLowerCase()}${ch.shape}`, `eyes-${ch.eyes.toLowerCase()}`, `mouths-${MOUTHS[ch.mouth]}`);
  if (HATS[ch.hat]) out.push(`hats-${HATS[ch.hat]}`);
  if (HOLDING[ch.holding]) out.push(`holding-${HOLDING[ch.holding]}`);
  return out;
}
