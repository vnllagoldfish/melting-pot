// Each cuisine earns a passport stamp and a themed hat the first time you cook it.
export const CUISINES = {
  Vietnamese: { code: 'Vn', color: 'Violet', country: 'Vietnam', region: 'Southeast Asia', dish: 'Pho', hat: 'Bamboo', item: 'Nón Lá', why: 'For your first Vietnamese dish. Shade for a six hour broth.' },
  Nigerian: { code: 'Ng', color: 'Lime', country: 'Nigeria', region: 'West Africa', dish: 'Jollof rice', hat: 'Beaded', item: 'Coral Bead Cap', why: 'For your first Nigerian dish. Grandma would approve.' },
  Italian: { code: 'It', color: 'Pink', country: 'Italy', region: 'Europe', dish: 'Cacio e pepe', hat: 'Coppola', item: 'Coppola', why: 'For your first Italian dish.' },
  French: { code: 'Fr', color: 'Pink', country: 'France', region: 'Europe', dish: 'Ratatouille', hat: 'Rat', item: 'Le Petit Rat', why: 'For your first French dish. He has notes on your seasoning.' },
  Mexican: { code: 'Mx', color: 'Lime', country: 'Mexico', region: 'Latin America', dish: 'Tacos al pastor', hat: 'Chili', item: 'Chili Cap', why: 'For your first Mexican dish.' },
  Korean: { code: 'Kr', color: 'Amber', country: 'Korea', region: 'East Asia', dish: 'Kimchi jjigae', hat: 'Bandana', item: 'Bandana', why: 'For your first Korean dish.' },
  Japanese: { code: 'Jp', color: 'Violet', country: 'Japan', region: 'East Asia', dish: 'Onigiri', hat: 'Hachimaki', item: 'Hachimaki', why: 'For your first Japanese dish.' },
  Chinese: { code: 'Cn', color: 'Amber', country: 'China', region: 'East Asia', dish: 'Dumplings', hat: 'Bao', item: 'Bao Bun', why: 'For your first Chinese dish.' },
  Greek: { code: 'Gr', color: 'Violet', country: 'Greece', region: 'Europe', dish: 'Horiatiki salad', hat: 'Sun hat', item: 'Island Sun Hat', why: 'For your first Greek dish.' },
};

export const cuisineNameByCode = (code) => Object.keys(CUISINES).find((n) => CUISINES[n].code === code);

export const STAMP_FILL = { Violet: '#4D3CE3', Amber: '#F8AB30', Pink: '#F97BAD', Lime: '#E0FF45' };

export const cuisineByCode = (code) => Object.values(CUISINES).find((c) => c.code === code);
