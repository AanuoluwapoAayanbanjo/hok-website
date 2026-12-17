// Contact details and words used across the site. Change them here.

export const WHATSAPP = '2349169373203';
export const EMAIL = 'houseofkingscreations@gmail.com';
export const INSTAGRAM = 'https://www.instagram.com/hok_kings/';
export const ADDRESS = '11 Olorunlogbon Street, Anthony, Lagos (visits by appointment)';

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export const BESPOKE_CATEGORIES = [
  { slug: 'wedding', title: 'Weddings', blurb: 'Groom, groomsmen, traditional and reception looks.' },
  { slug: 'tuxedos', title: 'Suits and Tuxedos', blurb: 'Two and three-piece suits, shawl and peak lapels.' },
  { slug: 'traditional', title: 'Traditional', blurb: 'Agbada, aso oke three-pieces and embroidered natives.' },
  { slug: 'women', title: 'Women', blurb: 'Gowns, blazers and occasion wear.' },
  { slug: 'corporate', title: 'Corporate', blurb: 'Suits and blazers for work and beyond.' },
];

export const REVIEW_QUOTES = [
  'Gets your clothes right in one fitting, even without seeing you!',
  'Ships to Canada! Exact fit as I received my outfit!',
];

export const PROOF = [
  '4.9 stars from 110 Google reviews',
  'Dressing clients since 2017',
  'Delivered to the UK, USA, Canada, Ireland, South Africa, Ghana and Germany',
];

// Client and stage moments from Instagram. Photos will be added in the admin later.
export const STORIES = [
  { title: 'EmmaOMG at Faaji Friday', where: 'Lagos, December 2025', text: 'HOK dressed EmmaOMG for OhEmGee Faaji Friday in Lagos and for his maiden London show, a two-day event that sold out.', link: 'https://www.instagram.com/p/DSh4PSIiLGR/' },
  { title: 'Tiwaladeoluwa and Boluwatife', where: 'Pre-wedding, June 2026', text: 'Coordinated looks for the couple’s pre-wedding shoot.', link: 'https://www.instagram.com/p/DZiRVAqjkp7/' },
  { title: 'Regal in green', where: 'USA to Nigeria, July 2025', text: 'Mr Ajiboye’s custom wedding look, made in Lagos for a client living in the USA.', link: 'https://www.instagram.com/p/DL60N9YM7-0/' },
  { title: 'The Architect and the Lawyer', where: 'Wedding, July 2025', text: 'Ghiiio and Omowunmi said “I do” in matching House of Kings pieces.', link: 'https://www.instagram.com/p/DMcPw9Os8E2/' },
  { title: 'Draped in tradition', where: 'February 2026', text: 'Elegance fit for a king: a traditional look made by HOK.', link: 'https://www.instagram.com/p/DU0g4rtiNjF/' },
  { title: 'Dr Oro Ezike', where: 'May 2025', text: 'Crafted with elegance, designed with love, for a client who came to House of Kings for something special.', link: 'https://www.instagram.com/p/DJc6N3KMWMy/' },
];
