/**
 * Every shop collection, with its page copy and search metadata.
 * Product JSON stores the collection `name`; URLs use `slug`.
 */

export type CategoryKey = "football" | "gaa" | "afl";

export interface CollectionDef {
  slug: string;
  name: string;
  category: CategoryKey;
  /** Visible page heading (keyword-led). */
  h1: string;
  /** One line under the heading, so the shirts start high up on a phone. */
  lead: string;
  /** Fuller intro, shown under the product grid. Plain English, no walls of text. */
  intro: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  priceFrom: number;
  /** Product slug whose photo is used on the homepage tile. Defaults to the first product. */
  featured?: string;
}

/** Delivery time to Ireland and the UK. Times to other countries vary, so we don't quote one. */
export const DELIVERY = "10–16 days";
/** Flat delivery fee in euro, anywhere in the world. */
export const SHIPPING_FEE = 5;
/** Orders at or over this total (in euro) ship free. */
export const FREE_DELIVERY_OVER = 49;
/**
 * Countries named in structured data for delivery and returns. We deliver to and
 * accept returns from anywhere; Google needs country codes, so these are the main markets.
 */
export const MARKET_COUNTRIES = [
  'IE', 'GB', 'US', 'CA', 'AU', 'NZ', 'FR', 'DE', 'ES', 'IT', 'NL', 'BE', 'PT', 'AT', 'DK', 'SE', 'NO', 'FI', 'PL',
];

export const COLLECTIONS: CollectionDef[] = [
  {
    slug: "ireland-classics",
    name: "Retro Ireland Jerseys",
    category: "football",
    h1: "Retro Ireland Jerseys",
    lead: "Euro 88, Italia 90, USA 94 and more. From €27.95.",
    intro:
      "The Ireland jerseys everyone remembers from Euro 88, Italia 90 and USA 94, Northern Ireland's 1986 World Cup away jersey, and League of Ireland jerseys from Bohemians and Cork City. Ireland's 2026 home jersey is here too, with McCabe 11 or Parrott 7. From €27.95, delivered worldwide.",
    seoTitle: "Retro Ireland Jerseys | Italia 90, USA 94 & Euro 88",
    seoDescription:
      "Retro Ireland jerseys from Euro 88, Italia 90 and USA 94, plus Northern Ireland 1986, Bohemians and Cork City. From €27.95. Free delivery over €49.",
    keywords: ["retro Ireland jersey", "Ireland retro jersey", "vintage Ireland jersey", "retro Irish jersey", "retro Irish shirts", "Italia 90 jersey", "USA 94 Ireland jersey", "Euro 88 Ireland shirt", "Republic of Ireland retro kit", "Ireland retro soccer jersey", "Italia 90 Ireland jersey", "League of Ireland jersey", "Bohemians jersey", "Ireland 2026 jersey", "Katie McCabe Ireland jersey", "McCabe 11 jersey", "Ireland women's World Cup jersey", "Troy Parrott Ireland jersey", "Parrott 7 jersey", "Cork City jersey", "retro Northern Ireland jersey", "Northern Ireland 1986 World Cup jersey", "Northern Ireland 1986 away shirt"],
    priceFrom: 27.95,
    featured: "ireland-1990-italia-90-world",
  },
  {
    slug: "premier-league-classics",
    name: "Premier League Classics",
    category: "football",
    h1: "Retro Premier League Shirts",
    lead: "Shirts from the 80s, 90s and 2000s. From €27.95.",
    intro:
      "Classic shirts from the 80s, 90s and 2000s: Arsenal, Liverpool, Manchester United, Chelsea, Spurs, Man City, Leeds, Newcastle, Everton, West Ham and Aston Villa. €27.95 or any 2 for €50, and €35 with a player name and number. Delivered worldwide.",
    seoTitle: "Retro Premier League Shirts | 90s Classics",
    seoDescription:
      "Retro football shirts from Arsenal, Liverpool, Man United, Chelsea, Spurs, Man City and more. From €27.95. Worldwide delivery, free over €49.",
    keywords: ["retro football shirts", "90s football shirts", "retro Liverpool shirt", "retro Man United shirt", "retro Arsenal shirt", "retro Chelsea shirt", "retro Spurs shirt", "retro Man City shirt", "retro Leeds shirt", "retro Aston Villa shirt", "retro Everton shirt", "Everton 1995 FA Cup final shirt", "Everton 1985 shirt", "Paul McGrath Villa shirt", "Klinsmann Spurs shirt", "Robbie Keane Spurs shirt"],
    priceFrom: 27.95,
    featured: "manchester-united-1994-96-third-shirt",
  },
  {
    slug: "european-world-classics",
    name: "European & World Classics",
    category: "football",
    h1: "Retro European & World Club Shirts",
    lead: "Barcelona, Milan, Celtic, Juventus and more. From €27.95.",
    intro:
      "Great shirts from beyond the Premier League: Barcelona, Real Madrid, Celtic, Juventus, the Milan clubs, Lazio, Roma, Parma, Bayern, Ajax, PSG, Marseille, Boca Juniors and more. €27.95 or any 2 for €50, and €35 with a player name and number. Delivered worldwide.",
    seoTitle: "Retro Barcelona, Real Madrid & Serie A Shirts",
    seoDescription:
      "Retro club shirts: Barcelona, Real Madrid, Inter, AC Milan, Juventus, Lazio, Parma, Bayern, PSG, Celtic and Boca Juniors. From €27.95. Free delivery over €49.",
    keywords: ["retro Celtic shirt", "Beckham Real Madrid shirt", "Beckham 23 shirt", "Celtic 1997-98 shirt", "Celtic 10 in a row shirt", "Celtic yellow away shirt", "Celtic CR Smith shirt", "Celtic 1989-91 home shirt", "Real Betis 2026-27 shirt", "Boca Juniors Maradona shirt", "Boca Juniors 1996-97 shirt", "retro Boca Juniors shirt", "Troy Parrott Betis shirt", "Parrott 19 Betis shirt", "retro Fiorentina shirt", "Batistuta shirt", "retro Barcelona shirt", "Ronaldinho Barcelona shirt", "Ronaldo R9 shirt", "Baggio shirt", "Zidane Real Madrid shirt", "retro Inter Milan shirt", "retro AC Milan shirt", "Ibrahimovic Milan shirt", "AC Milan 2010-11 shirt", "AC Milan 2011-12 away shirt", "Maldini shirt", "retro Napoli shirt", "Maradona Napoli shirt", "retro Serie A shirts", "retro Juventus shirt", "Del Piero shirt", "Zidane Juventus shirt", "retro Roma shirt", "retro Lazio shirt", "retro Parma shirt", "retro Bayern Munich shirt", "retro Dortmund shirt", "retro Ajax shirt", "retro PSG shirt", "Ronaldinho PSG shirt", "Ibrahimovic PSG shirt", "PSG 2013-14 home shirt", "retro Marseille shirt", "retro Chivas shirt", "retro European football shirts"],
    priceFrom: 27.95,
  },
  {
    slug: "retro-international-shirts",
    name: "Retro International Shirts",
    category: "football",
    h1: "Retro International Shirts",
    lead: "Holland, Brazil, Italy, England and more. From €27.95.",
    intro:
      "Country shirts from the World Cups and Euros, 1982 to 2006: Holland, Brazil, Italy, France, England, Scotland, Argentina, Portugal and West Germany. Plain shirts are €27.95 or any 2 for €50, and it's €35 with a player name and number. Delivered worldwide.",
    seoTitle: "Retro International Football Shirts",
    seoDescription:
      "Retro country football shirts: Holland Euro 88, Brazil 2002, Italy, France 98, England, Scotland, Argentina and West Germany. From €27.95. Free delivery over €49.",
    keywords: ["retro international football shirts", "retro international shirts", "retro World Cup shirts", "retro country football shirts", "retro Italy shirt", "Baggio Italy shirt", "Maldini Italy shirt", "retro Argentina shirt", "Argentina 1986 shirt", "Maradona Argentina shirt", "retro Brazil shirt", "Roberto Carlos Brazil shirt", "Brazil 2002 World Cup shirt", "retro England shirt", "England 2006 World Cup shirt", "Portugal 2006 World Cup shirt", "Ronaldo Portugal 17 shirt", "retro Portugal shirt", "Gerrard England shirt", "England 1998 World Cup shirt", "Shearer England shirt", "retro France shirt", "France 1998 World Cup shirt", "Zidane France shirt", "France 1998 away shirt", "retro Scotland shirt", "Scotland 1996-98 home shirt", "West Germany 1990 shirt", "Germany Italia 90 shirt", "retro Germany shirt", "Holland Euro 88 shirt", "Netherlands 1988 shirt", "retro Holland shirt", "Gullit Holland shirt", "Van Basten Holland shirt", "Koeman Holland shirt", "Rijkaard Holland shirt", "Cruyff 14 shirt", "Bergkamp Holland shirt", "Holland 1994 shirt", "Netherlands 1994 World Cup shirt", "Holland 1982 shirt", "Holland 1988 away shirt"],
    priceFrom: 27.95,
    featured: "holland-euro-88-home-shirt",
  },
  {
    slug: "kids-football-kits",
    name: "Kids Football Kits",
    category: "football",
    h1: "Kids Football Kits",
    lead: "Shirt and shorts, ages 2 to 13. From €30.",
    intro:
      "Shirt and shorts sets for kids aged 2 to 13: Ireland's 2026 kits, Arsenal, Chelsea, Liverpool, Man United, Man City, Newcastle, Argentina, Barcelona, Real Madrid, Real Betis, AC Milan, Juventus, France, Celtic, Inter Miami and Al-Nassr kits, and retro classics from Arsenal's Bruised Banana to Argentina's 1986 World Cup winners, West Germany's Italia 90 kit, Holland's Euro 88 kit plain or with Gullit 10 or Van Basten 12, Brazil's 2002 kit with Ronaldo 9 or Roberto Carlos 6, Portugal's 2006 and 2016 kits with Ronaldo's name and number, Spain's 2010 World Cup final kit plain or with Iniesta 6, David Villa 7 or Torres 9 and United's Treble kit, plus Katie McCabe's Ireland kit, Caoimhín Kelleher's Ireland goalkeeper kit and Troy Parrott's Ireland and Real Betis kits, with their names and numbers. €30 a kit, €35 named, delivered worldwide.",
    seoTitle: "Kids Football Kits | Ireland, Arsenal & More",
    seoDescription:
      "Kids football kits, shirt and shorts: Ireland, Arsenal, Liverpool, Real Madrid, Argentina and more, 2026-27 to retro. Ages 2–13, €30. Worldwide delivery.",
    keywords: ["kids football kit", "Ireland kids kit", "West Germany Italia 90 kids kit", "Germany 1990 kids kit", "retro Germany kids kit", "Holland Euro 88 kids kit", "Netherlands 1988 kids kit", "Gullit 10 kids kit", "Van Basten kids kit", "Portugal 2016 kids kit", "Portugal 2006 kids kit", "Ronaldo Portugal kids kit", "Katie McCabe kids kit", "McCabe 11 Ireland jersey", "Ireland women's team kids kit", "Ireland kids jersey", "kids Ireland football kit 2026", "Ireland goalkeeper kids kit", "Kelleher Ireland kids kit", "Kelleher 1 goalkeeper kit", "children's football kit Ireland", "Arsenal kids kit", "Arsenal kids kit 2026-27", "Bruised Banana kids kit", "retro Arsenal kids kit", "Liverpool kids kit", "Liverpool kids kit 2026-27", "retro Liverpool kids kit", "Liverpool Candy kids kit", "kids goalkeeper kit", "Man United kids goalkeeper kit", "Man United kids kit", "Ronaldo Man United kids kit", "Man United 2005-06 kids kit", "Beckham Man United kids kit", "Beckham Real Madrid kids kit", "Spain 2010 kids kit", "David Villa Spain kids kit", "Iniesta Spain kids kit", "Torres Spain kids kit", "Man United 2007-08 black kids kit", "Man United 2008 home kids kit", "Man United kids kit 2026-27", "Man City kids kit", "Man City kids kit 2026-27", "Man City away kids kit", "Man City goalkeeper kids kit", "Newcastle kids kit", "retro Newcastle kids kit", "Shearer kids kit", "Newcastle 1995 away kids kit", "Man United Treble kids kit", "Roy Keane kids kit", "Keane 16 kids kit", "Maldini kids kit", "Lamine Yamal kids kit", "Yamal 10 kids kit", "Barcelona Mamba kids kit", "AC Milan kids kit", "Ibrahimovic kids kit", "Juventus kids kit", "Zidane kids kit", "France kids kit", "France 2006 kids kit", "France 1998 kids kit", "retro Man United kids kit", "Man United 1990-92 away kids kit", "Man United 1997-99 away kids kit", "Sharp Viewcam kids kit", "Barcelona kids kit", "Barcelona kids kit 2026-27", "Barca kids kit", "Real Madrid kids kit", "Real Madrid kids kit 2026-27", "Real Betis kids kit", "Celtic kids kit", "Celtic kids kit 2026-27", "Celtic hoops kids kit", "Argentina kids kit", "Argentina kids kit 2026", "Argentina 1986 kids kit", "Maradona kids kit", "Brazil kids kit", "Brazil 2002 kids kit", "retro Brazil kids kit", "Ronaldo 9 kids kit", "Ronaldo Brazil kids kit", "Roberto Carlos kids kit", "Real Madrid 2004-05 kids kit", "retro Real Madrid kids kit", "Real Betis kids kit 2026-27", "Troy Parrott Betis kids kit", "Troy Parrott kids kit", "Parrott 19 Betis kids kit", "Parrott 7 Ireland kids kit", "Chelsea kids kit", "Chelsea kids kit 2026-27", "retro Chelsea kids kit", "Chelsea 1997 kids kit", "Inter Miami kids kit", "Inter Miami kids kit 2026", "Messi kids kit", "Al-Nassr kids kit", "Al Nassr kids kit 2026-27", "Ronaldo Al Nassr kids kit"],
    priceFrom: 30,
    featured: "ireland-2026-home-kids-kit",
  },
  {
    slug: "gaa-jerseys",
    name: "GAA Jerseys",
    category: "gaa",
    h1: "GAA County Jerseys",
    lead: "Home, away and goalkeeper. Player fit, €29.95 each.",
    intro:
      "Home, away and goalkeeper jerseys from across the counties. Player fit, so go up a size if you like it looser. €29.95 each, delivered worldwide.",
    seoTitle: "GAA Jerseys 2026 | Dublin, Tyrone, Louth & More",
    seoDescription:
      "County GAA jerseys for 2026: Dublin, Tyrone, Louth, Tipperary, Down, Wexford and more, plus goalkeeper jerseys. €29.95, player fit. Free delivery over €49.",
    keywords: ["GAA jerseys", "GAA jerseys 2026", "county jerseys 2026", "new GAA jerseys 2026", "county GAA jersey", "Louth GAA jersey", "Louth jersey 2026", "Tipperary jersey 2026", "Tyrone jersey 2026", "Down GAA jersey 2026", "Dublin jersey 2026", "Wicklow GAA jersey", "Galway GAA jersey", "Wexford jersey 2026", "Cavan jersey 2026", "Kildare jersey 2026", "Limerick goalkeeper jersey", "Mayo goalkeeper jersey", "Dublin GAA jersey", "Kerry GAA jersey", "Mayo GAA jersey", "GAA goalkeeper jersey"],
    priceFrom: 29.95,
  },
  {
    slug: "gaa-training-vests",
    name: "GAA Training Vests",
    category: "gaa",
    h1: "GAA Training Vests",
    lead: "County vests in a player fit. €27.95 each.",
    intro:
      "County training vests for the pitch, the gym or match day. Player fit. €27.95 each or any 2 for €50, delivered worldwide.",
    seoTitle: "GAA Training Vests | Dublin, Kerry & More",
    seoDescription:
      "County GAA training vests for Dublin, Kerry, Mayo, Tyrone, Galway, Cavan, Offaly, Derry and Tipperary. €27.95 each. Worldwide delivery, free over €49.",
    keywords: ["GAA training vest", "GAA vest", "Dublin GAA vest", "Kerry GAA vest", "county training vest"],
    priceFrom: 27.95,
  },
  {
    slug: "afl-jerseys",
    name: "AFL Jerseys",
    category: "afl",
    h1: "AFL Jerseys",
    lead: "Club, Indigenous and women's jerseys. €27.95 each.",
    intro:
      "Aussie Rules jerseys: home and away jerseys from Brisbane, Carlton, Collingwood, Geelong, Gold Coast, GWS Giants, St Kilda and Sydney, Indigenous designs from Adelaide, Brisbane, Carlton, Collingwood, Essendon, Fremantle, Gold Coast, GWS Giants, Hawthorn, Melbourne, North Melbourne, Port Adelaide, St Kilda and the Western Bulldogs, plus women's AFLW home, Indigenous and Pride jerseys from clubs including Sydney and Port Adelaide. Sleeveless, regular fit. €27.95 each or any 2 for €50, delivered worldwide.",
    seoTitle: "AFL Jerseys | Ireland, UK & Worldwide Delivery",
    seoDescription:
      "AFL jerseys from Adelaide, Carlton, Collingwood, Geelong, Gold Coast, GWS Giants, St Kilda and more, with Indigenous designs. €27.95 each, free delivery over €49.",
    keywords: ["AFL jersey", "AFL jerseys Ireland", "Aussie Rules jersey", "AFL Indigenous jersey", "Collingwood jersey", "Adelaide Crows jersey", "GWS Giants jersey", "St Kilda Indigenous jersey", "Carlton Indigenous jersey", "Gold Coast Suns jersey", "Brisbane Lions jersey", "Melbourne Demons jersey", "North Melbourne jersey", "Sydney Swans jersey", "Geelong Cats jersey", "Essendon jersey", "AFLW jersey", "AFLW Pride jersey", "women's AFL jersey"],
    priceFrom: 27.95,
  },
];

export const CATEGORIES: { key: CategoryKey; label: string; h1: string; description: string }[] = [
  {
    key: "football",
    label: "Football Shirts",
    h1: "Retro Football Shirts",
    description:
      "Retro football shirts and jerseys from Ireland, the Premier League and Europe, plus kids football kits. From €27.95. Worldwide delivery, free over €49.",
  },
  {
    key: "gaa",
    label: "GAA",
    h1: "GAA Jerseys & Training Vests",
    description:
      "County GAA jerseys and training vests from Dublin, Kerry, Mayo, Galway and more. Worldwide delivery, free over €49.",
  },
  {
    key: "afl",
    label: "AFL",
    h1: "AFL Jerseys",
    description: "Aussie Rules AFL jerseys, including Indigenous designs. Worldwide delivery, free over €49.",
  },
];

export function getCollectionBySlug(slug: string): CollectionDef | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function getCollectionByName(name: string): CollectionDef | undefined {
  return COLLECTIONS.find((c) => c.name === name);
}

export function getCategory(key: string) {
  return CATEGORIES.find((c) => c.key === key);
}
