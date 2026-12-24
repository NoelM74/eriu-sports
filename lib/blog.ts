/**
 * Blog posts. Facts are checked against published records; each post links
 * to the shirts it covers. Read time is worked out from the word count.
 */

/** An openly licensed photo shown inside a section, with the credit its licence requires. */
export interface BlogImage {
  src: string;
  alt: string;
  caption: string;
  credit: {
    author: string;
    license: string;
    licenseUrl: string;
    /** Page the photo came from (e.g. its Wikimedia Commons file page). */
    sourceUrl: string;
  };
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  image?: BlogImage;
}

export interface BlogPost {
  slug: string;
  title: string;
  /** Search result title (the site template adds "| Ériu Sports"). */
  seoTitle: string;
  description: string;
  category: string;
  datePublished: string;
  dateModified?: string;
  heroImage: string;
  heroAlt: string;
  /** "cover" for photos, "contain" for product shots on a plain background. */
  heroFit: "cover" | "contain";
  /** Licence credit when the hero is an openly licensed photo (shown under the header). */
  heroCredit?: BlogImage["credit"];
  intro: string;
  sections: BlogSection[];
  /** Product slugs featured at the end of the post. */
  products: string[];
  cta: { label: string; href: string };
  /** Short question-and-answer pairs, shown as "Quick answers" and marked up as FAQPage. */
  faqs?: { q: string; a: string }[];
}

export const POSTS: BlogPost[] = [
  {
    slug: "paul-mcgrath-aston-villa-shirt",
    title: "Paul McGrath at Aston Villa: The Years They Called Him God",
    seoTitle: "Paul McGrath at Aston Villa: Shirts, Cups and 'God'",
    description:
      "From St Patrick's Athletic to Villa Park. Paul McGrath's Aston Villa years: bad knees, the 1993 Players' Player award, two League Cups and the Irish shirts he wore.",
    category: "Retro Ireland Jerseys",
    datePublished: "2026-12-24",
    heroImage: "/images/blog/cover-paul-mcgrath-aston-villa-shirt.webp",
    heroAlt: "Aston Villa 1990-92 claret and sky blue home shirt with the years 1989 to 1996",
    heroFit: "cover",
    intro:
      "Wembley, March 1994. Aston Villa beat Manchester United 3-1 in the League Cup final, and at the back was a 34-year-old Irishman United had let go five years before. His knees were in bits. Villa fans already had a name for him. God.",
    sections: [
      {
        heading: "Inchicore first",
        paragraphs: [
          "Paul McGrath grew up in care in Dublin. He played for Pearse Rovers and Dalkey United, then signed for St Patrick's Athletic in 1981.",
          "One season was enough. The other players in the League of Ireland voted him their player of the year, and Manchester United took him in April 1982.",
        ],
      },
      {
        heading: "Seven years at United",
        paragraphs: [
          "He won the 1985 FA Cup with United, beating Everton 1-0, and was man of the match.",
          "Injuries followed, and his relationship with Alex Ferguson broke down. In August 1989 he was sold to Aston Villa for £400,000. He was 29.",
        ],
      },
      {
        heading: "Villa Park",
        paragraphs: [
          "Villa had only just avoided relegation the season before. In McGrath's first year they finished second to Liverpool.",
          "He had eight knee operations over his career. He kept playing anyway, and was known for how well he read a game.",
        ],
      },
      {
        heading: "1992-93",
        paragraphs: [
          "In the first Premier League season Villa led with six games left. Manchester United passed them and won the title by ten points.",
          "McGrath played all 42 league games. His fellow professionals voted him PFA Players' Player of the Year, an award very few defenders have won.",
        ],
      },
      {
        heading: "Two League Cups",
        paragraphs: [
          "The 1994 final was his first trophy with Villa. Dean Saunders scored twice and Dalian Atkinson once, and it stopped United winning all three domestic trophies.",
          "He won it again in 1996, when Villa beat Leeds 3-0. He left for Derby that October, after 323 games for the club.",
        ],
      },
      {
        heading: "In green",
        paragraphs: [
          "For Ireland he won 83 caps and became the team's first black captain. He played at Euro 88, Italia 90 and USA 94.",
          "Against Italy at USA 94 he had a shoulder injury. He played on, and at one point blocked a Roberto Baggio shot with his face. Ireland won 1-0.",
          "He has written openly about the harder side of his life in his book, Back from the Brink.",
        ],
      },
      {
        heading: "The shirts",
        paragraphs: [
          "We have Villa's 1990-92 home with McGrath 5 on the back, €35. It's a fan-style print, as names weren't printed on league shirts then.",
          "The 1993-95 home is here too, also €35. He wore 5 in both of those seasons, and the 1994 League Cup win came in the first.",
          "His Italia 90 jerseys are here too, home and away, with the 7 he wore that summer. So are his USA 94 jerseys, home and away, with the 5, and the 1992-94 home. They're €35 each.",
          "United's 1985-86 home and away come with his 5 on the back, €35, or plain at €27.95. Sizes run S to 2XL.",
        ],
      },
    ],
    faqs: [
      { q: "When did Paul McGrath play for Aston Villa?", a: "From August 1989 to October 1996. He played 323 games for the club." },
      { q: "Why did Villa fans call Paul McGrath God?", a: "It was their nickname for him as a defender, and they sang 'Paul McGrath, my Lord' to the tune of Kumbaya." },
      { q: "What did Paul McGrath win with Aston Villa?", a: "The League Cup in 1994 and 1996. He was also PFA Players' Player of the Year for 1992-93." },
      { q: "Who did Paul McGrath play for in Ireland?", a: "St Patrick's Athletic, in 1981-82, before he joined Manchester United." },
    ],
    products: [
      "aston-villa-1990-92-home-shirt-mcgrath-5",
      "aston-villa-1993-95-home-shirt-mcgrath-5",
      "ireland-italia-90-home-jersey-mcgrath-7",
      "ireland-italia-90-away-jersey-mcgrath-7",
      "ireland-euro-88-home-jersey",
      "ireland-1990-italia-90-world",
      "ireland-1994-world-cup-home-mcgrath-5",
      "ireland-1994-world-cup-away-mcgrath-5",
      "ireland-1992-94-home-jersey-mcgrath-5",
      "manchester-united-1985-86-home-shirt-mcgrath-5",
      "manchester-united-1985-86-away-shirt-mcgrath-5",
      "manchester-united-1985-86-home-shirt",
    ],
    cta: { label: "Shop the Villa McGrath shirt", href: "/products/aston-villa-1990-92-home-shirt-mcgrath-5" },
  },
  {
    slug: "beer-sponsors-football-shirts",
    title: "Beer on the Front: The Lager and Cider Shirts of the 90s",
    seoTitle: "Beer Sponsor Football Shirts: Carlsberg, Holsten, Brown Ale",
    description:
      "Carlsberg at Liverpool, Holsten at Spurs, Coors at Chelsea and the Newcastle Brown Ale star. The beer and cider sponsors on 90s football shirts, with the dates behind each one.",
    category: "Premier League Classics",
    datePublished: "2026-12-06",
    heroImage: "/images/blog/cover-beer-sponsors-football-shirts.webp",
    heroAlt: "Chelsea Coors, Liverpool Carlsberg and Spurs Holsten shirts from the mid-90s",
    heroFit: "cover",
    intro:
      "For a good stretch of the 90s, the name across a British football shirt was often a pint. Fans still search for these shirts by the sponsor as much as by the club. Here are the beer and cider fronts we stock, and how long each one lasted.",
    sections: [
      {
        heading: "Carlsberg, Liverpool (1992 to 2010)",
        paragraphs: [
          "Carlsberg went on the front of Liverpool's shirt in 1992 and stayed until 2010. The club calls it the longest shirt deal of the Premier League era.",
          "That run covers the Fowler and McManaman years and Istanbul in 2005. We stock shirts from most of those seasons.",
          "In France the logo had to come off. The Loi Évin bans alcohol advertising in French sport, so Liverpool couldn't wear Carlsberg for their 2009 Champions League game in Lyon.",
        ],
      },
      {
        heading: "Holsten, Spurs (1983 to 1995, then 1999 to 2002)",
        paragraphs: [
          "Holsten, the Hamburg brewery, first went on the Spurs shirt in 1983. It stayed until 1995, then came back for a second spell from 1999 to 2002.",
          "Our white 1991-93 home has Holsten in navy, from Gary Lineker's last season at the club. The navy 1994-95 away has a purple pattern sweeping across one side, from the season Jürgen Klinsmann was Footballer of the Year.",
        ],
      },
      {
        heading: "Coors, Chelsea (until 1997)",
        paragraphs: [
          "Coors was on Chelsea's shirt in the mid-90s, the years Ruud Gullit arrived as a player and became player-manager. Sources differ on whether it started in 1994 or 1995.",
          "The deal ended in 1997 after a row over money, and Autoglass took over. The Coors shirts are from the season that finished with the 1997 FA Cup win, when Roberto Di Matteo scored inside the first minute against Middlesbrough.",
          "We have the royal blue 1995-97 home, plain or printed Gullit 4 or Vialli 9, and the yellow 1996-97 away.",
        ],
      },
      {
        heading: "Newcastle Brown Ale (until 2000)",
        paragraphs: [
          "Newcastle wore brewery names on the front right up to 2000, when the telecoms company NTL took over. The one fans remember is the blue star of Newcastle Brown Ale.",
          "Our 1999-00 away is one of the last shirts to carry it: white, with teal raglan sleeves and black trim. Bobby Robson took over that September, and in his first home game Newcastle beat Sheffield Wednesday 8-0, with Alan Shearer scoring five.",
        ],
      },
      {
        heading: "Strongbow, Leeds (from 2000)",
        paragraphs: [
          "Leeds swapped Packard Bell for Strongbow in 2000. Cider rather than lager, but it belongs here.",
          "That first Strongbow season, David O'Leary's side reached the Champions League semi-finals, with the Irish pair Gary Kelly and Ian Harte at full-back.",
        ],
      },
      {
        heading: "Guinness, Cork City (1988-89)",
        paragraphs: [
          "Closer to home, Cork City wore Guinness in 1988-89: white, with green and red chevrons across the chest. That season they reached their first FAI Cup final and took Derry City to a replay.",
          "We've told that story in full in our Cork City post.",
        ],
      },
      {
        heading: "Where the beer went",
        paragraphs: [
          "Carlsberg is still Liverpool's official beer, with a deal running to 2034, but it hasn't been on the front of the shirt since 2010.",
          "Every shirt here has the sponsor on the front, as in the photos. Plain shirts are €27.95, or any 2 for €50, and named ones are €35, in sizes S to 2XL.",
        ],
      },
    ],
    faqs: [
      { q: "When did Carlsberg sponsor Liverpool's shirt?", a: "From 1992 to 2010. Standard Chartered replaced it, and Carlsberg stayed on as the club's official beer." },
      { q: "When was Holsten on the Spurs shirt?", a: "From 1983 to 1995, and again from 1999 to 2002." },
      { q: "Why did Liverpool play without Carlsberg in France?", a: "France's Loi Évin bans alcohol advertising in sport, so the logo couldn't be shown there." },
      { q: "Which Newcastle shirt has the Brown Ale star?", a: "Newcastle had brewery sponsors until 2000, when NTL took over. Our 1999-00 away shirt has the Brown Ale star on the chest." },
    ],
    products: [
      "liverpool-1995-96-home-shirt",
      "tottenham-hotspur-1991-93-home-shirt",
      "chelsea-1995-97-home-shirt",
      "newcastle-united-1999-00-away-shirt",
      "leeds-united-2000-01-home-shirt",
      "liverpool-away-1995-96-carlsberg",
      "tottenham-hotspur-1994-95-away-shirt",
      "cork-city-1988-89-retro-jersey",
    ],
    cta: { label: "Shop Premier League classics", href: "/collections/premier-league-classics" },
  },
  {
    slug: "retro-football-shirt-size-guide",
    title: "Retro Football Shirt Sizes: How 90s Shirts Fit",
    seoTitle: "Retro Football Shirt Size Guide: S to 2XL in cm and Inches",
    description:
      "How retro football shirts fit, with chest and length for S to 2XL in cm and inches. Why 90s shirts feel boxier, how to measure a shirt you own, and when to size up.",
    category: "Guides",
    datePublished: "2026-12-06",
    heroImage: "/images/blog/cover-retro-football-shirt-size-guide.webp",
    heroAlt: "Manchester City 1997-98 away shirt with arrows across the chest and down the length",
    heroFit: "cover",
    intro:
      "Ordering a retro shirt online, the size is the part people worry about. Most of that comes down to the cut. A shirt from 1995 isn't shaped like one from last season, and the label alone won't tell you that.",
    sections: [
      {
        heading: "How retro shirts fit",
        paragraphs: [
          "Every listing on our site tells you the cut. Most say one of these:",
        ],
        bullets: [
          "Classic 90s cut, a little boxier than a modern shirt",
          "Relaxed early-2000s cut",
          "Regular fit, true to size",
        ],
      },
      {
        heading: "Boxier doesn't mean smaller",
        paragraphs: [
          "A 90s cut hangs straight from the shoulders instead of following your shape. It feels roomier, not tighter.",
          "Take your usual size unless the chest figures below say otherwise.",
        ],
      },
      {
        heading: "Chest and length, S to 2XL",
        paragraphs: [
          "These are the shirt's own measurements, all the way round the chest. Halve the chest figure to compare with a shirt laid flat.",
        ],
        bullets: [
          "Small: chest 100 cm (39.4 in), length 72 cm (28.3 in)",
          "Medium: chest 106 cm (41.7 in), length 74 cm (29.1 in)",
          "Large: chest 112 cm (44.1 in), length 76 cm (29.9 in)",
          "XL: chest 118 cm (46.5 in), length 78 cm (30.7 in)",
          "2XL: chest 124 cm (48.8 in), length 80 cm (31.5 in)",
        ],
      },
      {
        heading: "Measure a shirt you already own",
        paragraphs: [
          "Pick a football shirt or t-shirt that fits the way you like. Lay it flat, measure straight across the chest just under the arms, and double it.",
          "Compare that with the chest figures above. A difference of 2 or 3 cm is normal. Our size guide page also has the waist, the shoulder, and a height and weight guide.",
        ],
      },
      {
        heading: "Between two sizes",
        paragraphs: [
          "Go up one if you want room to wear it over a t-shirt or a hoodie. Stay with the smaller one if you like it closer to the body.",
        ],
      },
      {
        heading: "Women's and kids' sizes",
        paragraphs: [
          "Our football shirts come in men's sizes, S to 2XL. Go by the chest measurement of a top you own rather than the size on its label.",
          "Kids kits come in ages 2 to 13. Go by your child's height rather than age. The kids chart is on the size guide page.",
        ],
      },
      {
        heading: "If it doesn't fit",
        paragraphs: [
          "You have 30 days to send a shirt back unworn with the tags on. Return postage is yours to pay unless the shirt is faulty or not as described, and we refund within 14 days of it arriving back.",
          "Easier still, email noel@eriusports.com before you order with your height and weight, or your chest measurement, and the shirt you like. We'll tell you which size to go for.",
        ],
      },
    ],
    faqs: [
      { q: "Do retro football shirts run small?", a: "Ours don't. Most are a regular fit, and the 90s shirts are a little boxier than a modern shirt. The chest measurement is the best guide." },
      { q: "How big is a 2XL retro football shirt?", a: "124 cm (48.8 in) round the chest, or 62 cm laid flat, and 80 cm long." },
      { q: "Should I size up in a retro football shirt?", a: "Only if you're between sizes or want a looser fit, for example to wear it over a hoodie." },
      { q: "Do you sell women's retro football shirts?", a: "Our football shirts come in men's sizes. Compare the chest measurement with a top you own to pick yours." },
    ],
    products: [
      "ireland-1990-italia-90-world",
      "manchester-united-98-99-treble-season",
      "ireland-1992-94-home-retro-jersey",
      "manchester-city-1997-98-away-shirt",
    ],
    cta: { label: "See the full size guide", href: "/size-guide" },
  },
  {
    slug: "retro-replica-football-shirts-explained",
    title: "Retro Replica Football Shirts: What You're Buying",
    seoTitle: "What Is a Retro Replica Football Shirt? Original vs Remake",
    description:
      "Original vintage, licensed remake or fan replica: what each kind of retro football shirt is, how to tell them apart, and exactly what we sell at Ériu Sports.",
    category: "Guides",
    datePublished: "2026-12-06",
    heroImage: "/images/blog/cover-retro-replica-football-shirts-explained.webp",
    heroAlt: "Ireland 1990 home replica jersey in green with white stripes on the sleeves",
    heroFit: "cover",
    intro:
      "Search for a retro football shirt and the prices range a long way for what looks like the same shirt. Usually they aren't the same thing. Here's how the different kinds compare, and where ours fit.",
    sections: [
      {
        heading: "Original vintage",
        paragraphs: [
          "An original was made at the time by the club's kit maker and sold that season. Today it's second-hand.",
          "Condition and rarity set the price, and you're limited to the sizes that have survived.",
        ],
      },
      {
        heading: "Licensed remakes",
        paragraphs: [
          "Some clubs and federations license new versions of their old shirts. They're made now and sold with the club's approval, through club shops and sports retailers.",
          "Details can differ from the original, so check the photos if the sponsor or the collar matters to you.",
        ],
      },
      {
        heading: "Fan replicas",
        paragraphs: [
          "A fan replica is a new shirt made to the original design by an independent maker. It isn't made or licensed by anyone behind the original shirt, and it doesn't claim to be.",
          "That's what we sell. Every shirt on Ériu Sports is a new fan replica. We have no link to any club, county board, federation or brand, and our Terms say so.",
        ],
      },
      {
        heading: "Why people buy fan replicas",
        paragraphs: [
          "Price, mostly. Our retro shirts are €27.95 plain and €35 with a name and number, while an original of a famous shirt can cost several times that.",
          "They're new, so you get a clean shirt in the size you want, S to 2XL. You can wash it and wear it to a match without worrying about a 30-year-old shirt.",
        ],
      },
      {
        heading: "What to check on any listing",
        paragraphs: ["Wherever you buy, a few questions tell you what you're getting."],
        bullets: [
          "Does the listing say whether the shirt is original, licensed or a fan replica? It should.",
          "Is a \"vintage\" shirt on sale new, in every size, at a new-shirt price? Then it's a remake, whatever the title says.",
          "Buying an original? Ask to see the tags inside the collar and the care label.",
        ],
      },
      {
        heading: "How we describe our shirts",
        paragraphs: [
          "We write each listing from the photos. If a detail isn't visible, we leave it out.",
          "Competition sleeve badges vary from batch to batch, so we don't list them. If a name and number is a fan-style print, meaning the player never wore that number on that shirt, the listing says so.",
          "Delivery is tracked and sent duties paid, so there's nothing to pay when it arrives. You have 30 days to return a shirt unworn with the tags on.",
        ],
      },
    ],
    faqs: [
      { q: "Are Ériu Sports shirts official?", a: "No. They're fan replicas, with no link to any club, federation or brand." },
      { q: "Are your retro shirts original vintage?", a: "No. Every shirt is new, made to the original design." },
      { q: "What's the difference between a replica and an original retro shirt?", a: "An original was made at the time by the club's kit maker and is now second-hand. A replica is a new shirt made to the same design." },
      { q: "How do I wash a replica football shirt?", a: "Machine wash warm, inside out, with no fabric softener or bleach. Take it out of the machine straight away and line dry; don't tumble dry. Touch up inside out with a cool iron, and don't dry clean." },
    ],
    products: [
      "ireland-1990-italia-90-world",
      "manchester-united-98-99-treble-season",
      "ireland-1992-94-home-retro-jersey",
      "liverpool-1995-96-home-shirt",
    ],
    cta: { label: "Shop all retro shirts", href: "/catalog?category=football" },
  },
  {
    slug: "ireland-usa-94-world-cup-shirts",
    title: "Ireland 1992–94 and USA 94: The Shirts That Beat Italy",
    seoTitle: "Ireland USA 94 Jersey & 1992-94 Shirts: Houghton v Italy",
    description:
      "Houghton's goal against Italy at Giants Stadium, McLoughlin's equaliser at Windsor Park and a last-16 exit. The story behind Ireland's 1992-94 and USA 94 jerseys.",
    category: "Retro Ireland Jerseys",
    datePublished: "2026-10-08",
    dateModified: "2026-10-22",
    heroImage: "/images/blog/cover-ireland-usa-94-world-cup-shirts.webp",
    heroAlt: "Ireland USA 94 World Cup home jersey in emerald green with a black geometric pattern",
    heroFit: "cover",
    intro:
      "Ireland qualified for USA 94 with a draw in Belfast, then beat Italy 1-0 in New Jersey with a goal from Ray Houghton. Two jerseys cover that run: the 1992-94 shirts from the qualifying campaign, and the USA 94 shirts from the tournament itself.",
    sections: [
      {
        heading: "Windsor Park, November 1993",
        paragraphs: [
          "Ireland needed a result in Belfast. Northern Ireland went ahead on 71 minutes through a Jimmy Quinn volley, and five minutes later Alan McLoughlin hit a shot from the edge of the box into the corner. It finished 1-1.",
          "With Denmark losing to Spain in the other game, the draw was enough. Ireland went to the World Cup as runners-up in the group.",
        ],
      },
      {
        heading: "The 1992–94 shirts",
        paragraphs: [
          "The 1992-94 home is the green jersey with Opel across the chest, worn through that qualifying campaign. The away is white with green detailing.",
          "These are the shirts from the road to America. We stock both.",
        ],
      },
      {
        heading: "Giants Stadium, 18 June 1994",
        paragraphs: [
          "Ireland's first game was against Italy at Giants Stadium. After 11 minutes Ray Houghton took a ball on the edge of the box and chipped it over Gianluca Pagliuca. It stayed 1-0.",
          "It was Ireland's first win in a World Cup finals match.",
        ],
      },
      {
        heading: "Orlando and the last 16",
        paragraphs: [
          "Mexico won the next game 2-1 in Orlando, after leading 2-0 with 65 minutes gone. Ireland then drew 0-0 with Norway at Giants Stadium, and that point was enough to reach the last 16.",
          "The Netherlands knocked them out 2-0 in Orlando.",
        ],
      },
      {
        heading: "The USA 94 shirts",
        paragraphs: [
          "The home is emerald green with a bold black geometric pattern and tricolour trim at the collar. The away is white with three broad green stripes, the FAI crest and the Opel sponsor.",
          "Sizes run S to 2XL, and the size guide has measurements.",
        ],
      },
    ],
    faqs: [
      { q: "Who scored for Ireland against Italy at USA 94?", a: "Ray Houghton, after 11 minutes at Giants Stadium on 18 June 1994. It finished 1-0." },
      {
        q: "How did Ireland qualify for USA 94?",
        a: "A 1-1 draw with Northern Ireland at Windsor Park in November 1993. Alan McLoughlin scored the equaliser, and Ireland went through as group runners-up.",
      },
      { q: "Who knocked Ireland out of USA 94?", a: "The Netherlands, 2-0 in Orlando in the last 16." },
      { q: "Was Ireland's USA 94 away shirt sponsored?", a: "The version we sell has the Opel sponsor, with the FAI crest and three green stripes." },
    ],
    products: [
      "ireland-1994-world-cup-home",
      "ireland-1994-world-cup-home-houghton-8",
      "ireland-1994-world-cup-away-houghton-8",
      "ireland-1994-world-cup-home-keane-6",
      "ireland-1994-world-cup-home-mcgrath-5",
      "ireland-1994-world-cup-away-mcgrath-5",
      "ireland-1994-world-cup-away-aldridge-9",
      "ireland-1994-world-cup-away-keane-6",
      "ireland-1992-94-home-jersey-mcgrath-5",
      "ireland-1994-world-cup-away",
      "ireland-1992-94-home-retro-jersey",
      "ireland-1992-94-away-retro-jersey",
    ],
    cta: { label: "Shop retro Irish shirts", href: "/collections/ireland-classics" },
  },
  {
    slug: "ireland-euro-88-shirt",
    title: "Ireland at Euro 88: The Shirt From Stuttgart",
    seoTitle: "Ireland Euro 88 Jersey: Houghton's Header v England",
    description:
      "Houghton's header against England in Stuttgart, Whelan's volley against the USSR and a late Dutch goal. The story behind Ireland's Euro 88 jersey.",
    category: "Retro Ireland Jerseys",
    datePublished: "2026-10-08",
    dateModified: "2026-10-22",
    heroImage: "/images/blog/cover-ireland-euro-88-shirt.webp",
    heroAlt: "Ireland Euro 88 home jersey in emerald green with white and orange trim",
    heroFit: "cover",
    intro:
      "Ireland's first major tournament was Euro 88 in West Germany. They beat England 1-0 in the opening game, drew with the USSR and lost to the Netherlands to a goal nine minutes from the end. The green jersey from that summer is where it all started.",
    sections: [
      {
        heading: "Stuttgart, 12 June 1988",
        paragraphs: [
          "Ireland opened against England. After six minutes a cross wasn't cleared and Ray Houghton looped a header over Peter Shilton. It finished 1-0.",
          "England were one of the favourites. Ireland had never played at a major finals before.",
        ],
      },
      {
        heading: "Hanover and Gelsenkirchen",
        paragraphs: [
          "Against the USSR in Hanover, Ronnie Whelan volleyed Ireland ahead, and Oleh Protasov equalised for a 1-1 draw.",
          "The last game was against the Netherlands in Gelsenkirchen. Paul McGrath hit a Dutch post at one end. At the other, Wim Kieft headed in after 82 minutes.",
        ],
      },
      {
        heading: "The shirt",
        paragraphs: [
          "Emerald green with white and orange trim. It was Jack Charlton's first major tournament as manager, and it set up everything that followed, from Italia 90 to USA 94.",
          "We stock the home, in sizes S to 2XL.",
        ],
      },
    ],
    faqs: [
      { q: "Who scored Ireland's winner against England at Euro 88?", a: "Ray Houghton, with a header after six minutes in Stuttgart on 12 June 1988." },
      { q: "Who scored for Ireland against the USSR at Euro 88?", a: "Ronnie Whelan. The game finished 1-1." },
      { q: "Who knocked Ireland out of Euro 88?", a: "The Netherlands, 1-0 in Gelsenkirchen, with Wim Kieft scoring after 82 minutes." },
    ],
    products: [
      "ireland-euro-88-home-jersey",
      "ireland-1990-italia-90-world",
      "ireland-1994-world-cup-home",
      "ireland-1992-94-home-retro-jersey",
    ],
    cta: { label: "Shop retro Irish shirts", href: "/collections/ireland-classics" },
  },
  {
    slug: "ronaldinho-shirts-psg-barcelona-milan",
    title: "Ronaldinho's Shirts: PSG, Barcelona and AC Milan",
    seoTitle: "Ronaldinho Shirts: PSG, Barcelona & AC Milan Jerseys",
    description:
      "The numbers Ronaldinho wore at PSG, Barcelona and AC Milan, and the story behind each shirt: 21 and 10 in Paris, 10 in Catalonia, and why he took 80 at Milan.",
    category: "Players",
    datePublished: "2026-10-08",
    heroImage: "/images/blog/ronaldinho-barcelona-goal-celebration-2006.webp",
    heroAlt: "Ronaldinho in the red and blue Barcelona shirt, number 10, celebrating a goal with two team-mates",
    heroFit: "cover",
    heroCredit: {
      author: "Darz Mol",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Ronaldinho_Belletti_and_Giuly_9dec2006.jpg",
    },
    intro:
      "Ronaldinho wore three numbers at three clubs. He was 21 and then 10 at Paris Saint-Germain, 10 at Barcelona and 80 at AC Milan. Most people remember the Barcelona years, from 2003 to 2008, but every one of those shirts has a story.",
    sections: [
      {
        heading: "PSG, 2001–03: 21, then 10",
        paragraphs: [
          "Ronaldinho joined Paris Saint-Germain from Grêmio in 2001 on a five-year deal, for about €5 million. He wore 21 in his first season, in the navy home shirt with the red stripe and Opel across the chest.",
          "In 2002 he won the World Cup with Brazil. He came back to Paris as the 10 for 2002-03, with Thomson on the front. It was his last season at the club.",
        ],
      },
      {
        heading: "Barcelona, 2003–08: the 10",
        paragraphs: [
          "Barcelona signed him in 2003 for €30 million, ahead of Manchester United, and gave him the 10. Two seasons later he was collecting awards. He was FIFA World Player of the Year in 2004 and 2005, and he won the Ballon d'Or in 2005.",
          "Barcelona won La Liga in 2004-05 and 2005-06. The 2005-06 season gave us the bright yellow away shirt and the home shirt from the Champions League final.",
        ],
        image: {
          src: "/images/blog/ronaldinho-barcelona-goal-celebration-2006.webp",
          alt: "Ronaldinho in the red and blue Barcelona shirt, number 10, celebrating a goal with two team-mates",
          caption: "Ronaldinho celebrates a goal against Real Sociedad with Belletti and Giuly, 9 December 2006.",
          credit: {
            author: "Darz Mol",
            license: "CC BY-SA 3.0",
            licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
            sourceUrl: "https://commons.wikimedia.org/wiki/File:Ronaldinho_Belletti_and_Giuly_9dec2006.jpg",
          },
        },
      },
      {
        heading: "Two nights in a Barcelona shirt",
        paragraphs: [
          "On 19 November 2005, Barcelona won 3-0 at Real Madrid. Ronaldinho scored twice, and the Bernabéu stood to applaud him.",
          "On 17 May 2006, Barcelona beat Arsenal 2-1 in the Champions League final in Paris. We stock the home shirt from that season with the final's details embroidered on the front.",
        ],
      },
      {
        heading: "AC Milan, 2008–11: number 80",
        paragraphs: [
          "Ronaldinho joined Milan in July 2008 on a three-year deal. Clarence Seedorf already had the 10, so he chose 80, for the year he was born, 1980.",
          "He left for Flamengo in January 2011. Our 2009-10 shirt is the white away, with red and black trim on the sleeves and bwin across the chest, printed RONALDINHO 80.",
        ],
        image: {
          src: "/images/blog/ronaldinho-ac-milan-penalty-2010.webp",
          alt: "Ronaldinho in a red and black striped AC Milan shirt, number 80, about to take a penalty",
          caption: "Ronaldinho takes a penalty for AC Milan in a friendly against Montreal Impact, 2 June 2010.",
          credit: {
            author: "abdallahh",
            license: "CC BY 2.0",
            licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
            sourceUrl: "https://commons.wikimedia.org/wiki/File:Penalty_Ronaldinho_Montreal_Impact-AC_Milan.jpg",
          },
        },
      },
      {
        heading: "Which Ronaldinho shirt?",
        paragraphs: [
          "Every name and number we stock for him matches what he wore that season. Our football shirts run from S to 2XL, and the size guide has measurements.",
        ],
        bullets: [
          "PSG 2001-02, number 21: his first season in Europe.",
          "PSG 2002-03, number 10: the year after the World Cup.",
          "Barcelona 2003-04, number 10: his first season in Catalonia.",
          "Barcelona 2005-06, number 10: the Ballon d'Or year, in yellow away or the Champions League final home.",
          "AC Milan 2009-10, number 80: the Milan shirt.",
        ],
      },
    ],
    faqs: [
      { q: "What number did Ronaldinho wear at Barcelona?", a: "10, from 2003 to 2008." },
      { q: "What number did Ronaldinho wear at PSG?", a: "21 in 2001-02, then 10 in 2002-03." },
      {
        q: "Why did Ronaldinho wear 80 at AC Milan?",
        a: "Clarence Seedorf had the 10, so Ronaldinho chose 80 for the year he was born, 1980.",
      },
      { q: "When did Ronaldinho win the Ballon d'Or?", a: "In 2005. It is his only one." },
      {
        q: "How much did Barcelona pay for Ronaldinho?",
        a: "€30 million in 2003. Paris Saint-Germain had signed him from Grêmio for €5 million in 2001.",
      },
    ],
    products: [
      "psg-2001-02-home-shirt-ronaldinho-21",
      "psg-2002-03-home-shirt-ronaldinho-10",
      "barcelona-2003-04-home-shirt-ronaldinho-10",
      "barcelona-2005-06-away-shirt-ronaldinho-10",
      "barcelona-2006-champions-league-final-shirt-ronaldinho-10",
      "barcelona-2007-08-camp-nou-50th-anniversary-home-shirt-ronaldinho-10",
      "psg-2001-02-away-shirt-ronaldinho-21",
      "ac-milan-2009-10-away-shirt-ronaldinho-80",
    ],
    cta: { label: "Shop all Ronaldinho shirts", href: "/players/ronaldinho" },
  },
  {
    slug: "inter-milan-2009-10-treble-shirt",
    title: "Inter Milan 2009/10: The Treble Shirt",
    seoTitle: "Inter Milan 2010 Champions League Final Shirt",
    description:
      "Inter's 2009/10 black and blue stripes with Pirelli: the shirt worn to win Serie A, the Coppa Italia and the Champions League, with Milito's two goals in Madrid.",
    category: "European & World Classics",
    datePublished: "2026-10-08",
    heroImage: "/images/blog/inter-milan-2009-10-squad-photo.webp",
    heroAlt: "Inter Milan players posing for a team photo in black and blue striped shirts with Pirelli on the front",
    heroFit: "cover",
    heroCredit: {
      author: "Steindy",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Inter_Mailand_(2009-08-16).jpg",
    },
    intro:
      "In 2009/10 Inter won Serie A, the Coppa Italia and the Champions League. No Italian club had won the treble before. The black and blue stripes with Pirelli across the chest are the shirt they wore in Madrid on 22 May 2010.",
    sections: [
      {
        heading: "The shirt",
        paragraphs: [
          "Black and blue stripes, with Pirelli in white across the chest. It's the home shirt Inter wore all season, and the final version has the match's details stitched on the front.",
        ],
      },
      {
        heading: "The side Mourinho built",
        paragraphs: [
          "José Mourinho's second season came after a busy summer. Diego Milito and Thiago Motta arrived from Genoa, Wesley Sneijder from Real Madrid and Lúcio from Bayern Munich. Samuel Eto'o came in a swap that sent Zlatan Ibrahimović to Barcelona.",
          "Javier Zanetti stayed on as the captain and the heart of the side.",
        ],
        image: {
          src: "/images/blog/inter-milan-2009-10-squad-photo.webp",
          alt: "Inter Milan players posing for a team photo in black and blue striped shirts with Pirelli on the front",
          caption: "Inter in their 2009-10 home shirts before a pre-season friendly in Kapfenberg, Austria, 16 August 2009.",
          credit: {
            author: "Steindy",
            license: "CC BY-SA 3.0",
            licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
            sourceUrl: "https://commons.wikimedia.org/wiki/File:Inter_Mailand_(2009-08-16).jpg",
          },
        },
      },
      {
        heading: "Three trophies",
        paragraphs: [
          "Inter won Serie A on the final matchday, ahead of Roma. A few weeks earlier Milito scored the only goal of the Coppa Italia final against Roma at the Stadio Olimpico.",
          "In Europe they beat Barcelona in the semi-final, 3-1 at the San Siro and then losing 1-0 at the Camp Nou with Thiago Motta sent off. They went through 3-2 on aggregate.",
        ],
      },
      {
        heading: "Madrid, 22 May 2010",
        paragraphs: [
          "Inter beat Bayern Munich 2-0 at the Santiago Bernabéu. Milito scored both, in the 35th and 70th minutes. It was their first European Cup since 1965.",
          "It was also Zanetti's 700th appearance for the club. Esteban Cambiasso lifted the trophy wearing Giacinto Facchetti's number 3 shirt. Mourinho left for Real Madrid within the week.",
        ],
      },
      {
        heading: "Which Inter shirt?",
        paragraphs: [
          "The Champions League final shirt is the one to get if you want the night itself. The standard 2009-10 home is the same shirt without the match details, and we have the away too.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who scored in the 2010 Champions League final?",
        a: "Diego Milito, twice, in the 35th and 70th minutes, as Inter beat Bayern Munich 2-0 at the Santiago Bernabéu.",
      },
      {
        q: "Was Inter's 2009/10 side the first Italian club to win the treble?",
        a: "Yes. They won Serie A, the Coppa Italia and the Champions League, and no Italian club had done that before.",
      },
      { q: "When did Inter last win the European Cup before 2010?", a: "In 1965." },
      { q: "Who sponsored Inter in 2009/10?", a: "Pirelli." },
    ],
    products: [
      "inter-milan-2010-champions-league-final-home-shirt",
      "inter-milan-2009-10-home-shirt",
      "inter-milan-2009-10-away-shirt",
      "inter-milan-2005-06-away-shirt",
    ],
    cta: { label: "Shop European and world classics", href: "/collections/european-world-classics" },
  },
  {
    slug: "bohemians-music-shirts-fontaines-dc-oasis-kneecap",
    title: "Bohemians' Music Shirts: Fontaines D.C., Oasis and Kneecap",
    seoTitle: "Bohemians Jerseys: Fontaines D.C., Oasis & Kneecap",
    description:
      "How a Phibsborough club ended up with Fontaines D.C., Oasis and Kneecap on its shirts. The story behind each Bohemians jersey, from Bob Marley to Guinness.",
    category: "Retro Ireland Jerseys",
    datePublished: "2026-09-24",
    heroImage: "/images/blog/dalymount-park-bohemians-entrance.webp",
    heroAlt: "The Bohemian Football Club entrance at Dalymount Park, Dublin",
    heroFit: "cover",
    heroCredit: {
      author: "Bjørn Christian Tørrissen",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Bohemians-Football-Club-Dalymount-Park-Entrance-2012.JPG",
    },
    intro:
      "Bohemians call themselves Dublin's Originals. The club was founded in 1890, it's owned by its members, and in the last few years it has put more bands on its shirts than any club we know of. The shirts turn up at gigs as well as at Dalymount.",
    sections: [
      {
        heading: "It started with Bob Marley",
        paragraphs: [
          "In July 1980, Bob Marley played Dalymount Park. More than forty years later, in 2022, Bohs put his face on their away shirt, made with the Marley family's blessing and with a copy of the concert ticket stitched on the hem.",
          "That shirt sold well beyond Dublin, and the club kept going. Most releases since have paired Bohs with an artist, a brand or a cause.",
        ],
      },
      {
        heading: "Fontaines D.C., 2025 third",
        paragraphs: [
          "Fontaines D.C. formed in Dublin, and guitarist Carlos O'Connell worked on this one with the club's designers. The colours come from their 2024 album Romance: sky blue fading into pink, with neon yellow and pink stripes on the shoulders.",
          "A line from the record, 'I thought it was love', runs across the upper back, and 'Romance' repeats inside the collar. On the hem you'll find a Palestinian flag patch with 'Saoirse don Phalaistín'. Of the five, it's the loudest and the easiest to wear with jeans.",
        ],
      },
      {
        heading: "Oasis, 2025 FAI Cup",
        paragraphs: [
          "Oasis played two nights at Croke Park in August 2025, less than a mile from Dalymount. Bohs marked it with a cup shirt: the Oasis logo in its black box across the chest, a 90s chevron pattern in the blues of Dublin City, and a striped collar that could have come out of 1995.",
          "Noel and Liam grew up in Manchester, but their parents, Peggy and Tommy, came from Ireland. Noel has said the Irish influence runs heavy through what the band did, because they were all of Irish descent.",
        ],
      },
      {
        heading: "Guinness, 2025 away",
        paragraphs: [
          "The Guinness shirt looks back to the 1980s. It has a cream body with thin red pinstripes, the old Guinness lettering and an O'Neills logo from the same era. The hem tag shows the Ha'penny Bridge with its name in Irish and English.",
          "The club sold it at the Guinness Storehouse at St James's Gate as well as its own shop, which tells you who it had in mind.",
        ],
      },
      {
        heading: "Kneecap, 2026 away and black",
        paragraphs: [
          "Kneecap, the Belfast trio who rap in Irish, designed the 2026 away shirt with the club. The white body carries a keffiyeh pattern woven with the colours of the Irish and Palestinian flags. The crest is in Irish, and the collar tape spells out CEARTA, 'rights', from one of the band's tracks.",
          "The black version swaps the chest band for Kneecap's balaclava face in red, with thin red pinstripes and a 'Dlúthpháirtíocht / Solidarity' patch on the hem.",
        ],
      },
      {
        heading: "Sizing",
        paragraphs: [
          "All five are a regular fit, in S to 2XL. Each shirt page has a chart with the chest, length and a height and weight guide. Between sizes? Email us your height and weight and we'll tell you which to order.",
        ],
      },
    ],
    faqs: [
      { q: "Where do Bohemians play?", a: "Dalymount Park in Phibsborough, north Dublin, less than a mile from Croke Park." },
      { q: "Is Bohemian FC fan-owned?", a: "Yes. The club is owned by its members." },
      { q: "Who designed the Fontaines D.C. shirt?", a: "Guitarist Carlos O'Connell, working with the club's own designers." },
      { q: "What sizes do the Bohemians shirts come in?", a: "S to 2XL, in a regular fit. Delivery to Ireland and the UK usually takes 10 to 16 days." },
    ],
    products: [
      "bohemians-oasis-2025-fai-cup-jersey",
      "bohemians-fontaines-dc-2025-third-jersey",
      "bohemians-2026-kneecap-away-jersey",
      "bohemians-2025-guinness-away-jersey",
      "bohemians-2026-kneecap-black-jersey",
    ],
    cta: { label: "Shop all Bohemians shirts", href: "/clubs/bohemians" },
  },
  {
    slug: "gaa-county-jerseys-2026",
    title: "GAA County Jerseys 2026: Dublin, Tyrone, Down, Antrim and Louth",
    seoTitle: "GAA Jerseys 2026: Dublin, Tyrone, Down, Antrim & Louth",
    description:
      "The 2026 county jerseys from Dublin, Tyrone, Down, Antrim and Louth: what's on each one, the history behind the details, and how player fit sizing works.",
    category: "GAA",
    datePublished: "2026-09-24",
    heroImage: "/images/blog/all-ireland-football-final-2026-parade.webp",
    heroAlt: "The pre-match parade at Croke Park before the 2026 All-Ireland football final",
    heroFit: "cover",
    heroCredit: {
      author: "Seankivlehan",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:2026_All_Ireland_Football_Final.png",
    },
    intro:
      "The new county jersey turns up around the start of the League, and for a lot of us it's the first sign the season is on its way. These are the five 2026 jerseys in our range, and the stories stitched into them.",
    sections: [
      {
        heading: "Dublin: the sky blue",
        paragraphs: [
          "Dublin kept it familiar: a sky blue body with a navy pinstripe, and a navy yoke and sleeves. Staycity is the sponsor.",
          "It's the look that won six All-Irelands in a row between 2015 and 2020, and the county hasn't strayed far from it since.",
        ],
      },
      {
        heading: "Tyrone: four stars on the sleeve",
        paragraphs: [
          "Tyrone went back to their older kits for 2026. The jersey is white with red side panels and red stripes sewn over the shoulders, with McAleer & Rushe on the front and back.",
          "Look at the right sleeve. Four red stars sit above 'Tír Eoghain', one for each All-Ireland: 2003, 2005, 2008 and 2021, when they beat Mayo in the final.",
        ],
      },
      {
        heading: "Down: navy and mint",
        paragraphs: [
          "Down's alternative jersey is navy with mint and light blue chevron stripes, and 'An Dún' under the crest. EOS IT Solutions sponsors it, with Murdock Builders Merchants on the sleeves.",
          "In 1960, Down became the first team to take Sam Maguire across the border into the North. They won it again in 1961, 1968, 1991 and 1994.",
        ],
      },
      {
        heading: "Antrim: the Saffron County",
        paragraphs: [
          "Antrim's alternative jersey swaps the saffron body for a dark base covered in a bold green pattern. The amber stays, on the collar, cuffs and hem stripes, so nobody mistakes whose it is. Fibrus Broadband is on the front and Northern Property on the back.",
        ],
      },
      {
        heading: "Louth: red, with 'Lú Abú'",
        paragraphs: [
          "Louth's home jersey is red with a tonal pattern, black and white trim, and StatSports across the chest. 'Lú Abú' is stitched inside the collar.",
          "It arrives after the best year the Wee County has had in generations. In May 2025, Louth beat Meath 3-14 to 1-18 at Croke Park to win Leinster for the first time since 1957, with captain Sam Mulroy scoring 1-7.",
        ],
      },
      {
        heading: "Getting the size right",
        paragraphs: [
          "County jerseys are cut as a player fit. They sit close to the body, the way the players wear them. If you like a bit of room through the chest and stomach, go up a size.",
          "Measured flat across the chest, just under the arms:",
        ],
        bullets: ["Small: 52 cm", "Medium: 54 cm", "Large: 56 cm", "XL: 58 cm"],
      },
    ],
    faqs: [
      { q: "Do GAA jerseys run small?", a: "They're a player fit, so they sit close to the body. Many people go up one size for a looser fit." },
      { q: "How many All-Irelands have Tyrone won?", a: "Four senior football titles: 2003, 2005, 2008 and 2021." },
      { q: "When did Louth last win Leinster?", a: "2025, beating Meath 3-14 to 1-18. Before that, their last Leinster title came in 1957." },
      { q: "How long does delivery take?", a: "Usually 10 to 16 days to Ireland and the UK, a little longer at busy times like Christmas. Delivery is free on orders over €49." },
    ],
    products: [
      "dublin-gaa-2026-home-jersey",
      "tyrone-gaa-2026-home-jersey",
      "down-gaa-2026-alternative-jersey",
      "antrim-gaa-2026-alternative-jersey",
      "louth-gaa-2026-home-jersey",
    ],
    cta: { label: "Shop GAA jerseys", href: "/collections/gaa-jerseys" },
  },
  {
    slug: "serie-a-90s-shirts",
    title: "Serie A in the 90s: The Shirts of Calcio's Golden Era",
    seoTitle: "90s Serie A Shirts: Milan, Inter, Lazio, Parma & Napoli",
    description:
      "Football Italia, Gazzetta on a Saturday morning, and the Serie A shirts we grew up watching: Maradona's Napoli, Capello's Milan, Parma, Inter and Lazio.",
    category: "European & World Classics",
    datePublished: "2026-09-24",
    dateModified: "2026-11-13",
    heroImage: "/images/blog/cover-serie-a-90s-shirts.webp",
    heroAlt: "AC Milan 1991-92 home shirt in red and black stripes with the Mediolanum sponsor",
    heroFit: "cover",
    intro:
      "If you grew up in Ireland or Britain in the 90s, Serie A came into your house every weekend. For ten years, the best players in the world played in Italy, and Channel 4 showed us all of it. These are the shirts from that era in our range.",
    sections: [
      {
        heading: "Sunday afternoons with Football Italia",
        paragraphs: [
          "Channel 4 showed its first live Serie A match on 6 September 1992. Three million people watched Sampdoria and Lazio draw 3-3, with Signori scoring twice, and a lot of them never went back to thinking Italian football was dull.",
          "Paul Gascoigne had joined Lazio that summer, which helped. So did Gazzetta Football Italia on a Saturday morning, with James Richardson at a café table working through the pink papers. It ran until 2002, and it's the reason so many of us can still name Parma's back three.",
        ],
      },
      {
        heading: "Napoli: Maradona's shirts",
        paragraphs: [
          "Napoli had never won the league before Diego Maradona arrived. He led them to the title in 1987 and again in 1990, with the UEFA Cup in between in 1989.",
          "The sky blue 1986-87 shirt carries Buitoni across the chest. By 1990-91 the sponsor was Mars, and the champions' shield sat on the chest. We'd call the 86-87 one of the best-looking shirts of the whole decade.",
        ],
      },
      {
        heading: "Milan: unbeaten",
        paragraphs: [
          "Fabio Capello's Milan went through the 1991-92 league season without losing a game. Baresi and Maldini kept it tight at the back, and Van Basten scored the goals.",
          "Two years later, Milan beat Cruyff's Barcelona 4-0 in the Champions League final in Athens. They wore white that night, with Motta across the front.",
        ],
      },
      {
        heading: "Parma: the club that came from nowhere",
        paragraphs: [
          "Parma only reached Serie A in 1990. With money from Parmalat, they won the Cup Winners' Cup at Wembley in 1993, the UEFA Cup in 1995 and again in 1999.",
          "Their white home shirt with blue and yellow trim is from that first run, when Tomas Brolin and Gianfranco Zola wore it.",
        ],
      },
      {
        heading: "Inter and Lazio",
        paragraphs: [
          "Inter paid a world-record fee for Ronaldo in 1997, and in his first season they won the UEFA Cup, beating Lazio 3-0 in Paris.",
          "Lazio had the last word on the decade. They won the Cup Winners' Cup in 1999 and Serie A in 2000, the club's hundredth year, with Nedvěd, Nesta and Mancini in the team.",
        ],
      },
    ],
    faqs: [
      { q: "When was Football Italia on Channel 4?", a: "From September 1992 to 2002. The first live game was Sampdoria 3-3 Lazio." },
      {
        q: "Who won Serie A in the 90s?",
        a: "Between 1990 and 2000, Milan won it five times and Juventus three times, with Napoli, Sampdoria and Lazio winning it once each.",
      },
      { q: "Do 90s shirts fit differently?", a: "They're cut a little boxier than modern shirts. Each shirt page lists the fit and has a size chart." },
    ],
    products: [
      "napoli-1986-87-home-shirt",
      "ac-milan-1991-92-home-shirt",
      "ac-milan-1993-94-away-shirt",
      "ac-milan-1993-94-away-kids-kit",
      "parma-1993-95-home-shirt",
      "inter-milan-1997-98-home-shirt",
      "lazio-1998-2000-home-shirt",
      "napoli-1990-91-home-shirt",
      "lazio-1998-2000-away-shirt",
    ],
    cta: { label: "Shop European & World classics", href: "/collections/european-world-classics" },
  },
  {
    slug: "juventus-1997-98-pink-shirt-del-piero-zidane",
    title: "Juventus 1997/98: Del Piero, Zidane and the Pink Away Shirt",
    seoTitle: "Juventus 1997/98 Shirts: Del Piero, Zidane & the Pink Away",
    description:
      "Why Juventus wear pink, and the 1997/98 season behind the shirt: Del Piero's 21 goals, Zidane in the number 21, the Iuliano game and a third Champions League final in a row.",
    category: "European & World Classics",
    datePublished: "2026-09-23",
    dateModified: "2026-09-24",
    heroImage: "/images/blog/cover-juventus-1997-98-pink-shirt-del-piero-zidane.webp",
    heroAlt: "Juventus 1997-98 pink away shirt with Sony MiniDisc sponsor",
    heroFit: "cover",
    intro:
      "Lippi's Juventus of 1997/98 had Zidane pulling the strings, Del Piero scoring for fun and Inzaghi fresh from Atalanta. They won the league and reached a third Champions League final in a row. They also had the best away shirt in Italy, and it was pink.",
    sections: [
      {
        heading: "Why Juventus wear pink",
        paragraphs: [
          "Pink was Juventus's first colour. The students who founded the club in Turin in 1897 played in pink shirts with black ties.",
          "In 1903, an English member called John Savage asked a friend in Nottingham to send replacements. The friend supported Notts County and sent black and white stripes. Juve kept them, and pink has come back as an away colour ever since.",
        ],
      },
      {
        heading: "The 1997/98 season",
        paragraphs: [
          "Del Piero scored 21 league goals, wearing the 10 he'd taken over from Roberto Baggio. Zidane, in his second season after arriving from Bordeaux, wore 21 and ran the midfield.",
          "The title came down to Juventus and Ronaldo's Inter. They met in Turin in April, and Juve won 1-0 after the referee waved away Inter's penalty claim when Mark Iuliano ran into Ronaldo. Italians still argue about it.",
        ],
      },
      {
        heading: "Amsterdam",
        paragraphs: [
          "Juventus had won the Champions League in 1996 and lost the 1997 final to Dortmund. In May 1998 they lost again, 1-0 to Real Madrid in Amsterdam, with Predrag Mijatović scoring.",
          "Zidane got his revenge that summer. He headed twice in the World Cup final for France and won the Ballon d'Or in December.",
        ],
      },
      {
        heading: "The shirts",
        paragraphs: [
          "Kappa made both, with Sony MiniDisc across the front. The home shirt is black and white stripes with a buttoned collar. The away is pink with a black collar and cuffs, and it looks better now than it did then.",
          "We have both plain, or printed with DEL PIERO 10 or ZIDANE 21.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why are Juventus away shirts pink?",
        a: "Juventus wore pink when the club was founded in 1897, before switching to black and white stripes in 1903. Pink has come back as an away colour many times, including in 1997/98.",
      },
      { q: "Why do Juventus wear black and white?", a: "In 1903 a friend in Nottingham sent the club a set of Notts County shirts, and Juve kept the stripes." },
      { q: "What number did Zidane wear at Juventus?", a: "21, from 1996 to 2001." },
    ],
    products: [
      "juventus-1997-98-away-shirt-del-piero-10",
      "juventus-1997-98-away-shirt-zidane-21",
      "juventus-1997-98-home-shirt-del-piero-10",
      "juventus-1997-98-home-shirt-zidane-21",
      "juventus-1997-98-away-shirt",
      "juventus-1997-98-home-shirt",
    ],
    cta: { label: "Shop Juventus shirts", href: "/clubs/juventus" },
  },
  {
    slug: "ronaldo-r9-career-in-shirts",
    title: "Ronaldo R9: A Career in Shirts",
    seoTitle: "Ronaldo R9 Shirts: PSV, Inter, Brazil, Real Madrid & Milan",
    description:
      "From PSV to AC Milan, the shirts Ronaldo Nazário wore, the numbers on his back and the moments that went with them, including the night Old Trafford stood for him.",
    category: "Players",
    datePublished: "2026-09-23",
    dateModified: "2026-09-24",
    heroImage: "/images/blog/cover-ronaldo-r9-career-in-shirts.webp",
    heroAlt: "Brazil 2002 World Cup home shirt printed RONALDO 9",
    heroFit: "cover",
    intro:
      "Ask anyone who watched football in the late 90s who the best player in the world was, and most will say Ronaldo. The Brazilian one. He played for five clubs in Europe, changed his number more than once and wrecked both knees, and he still won two World Cups.",
    sections: [
      {
        heading: "PSV, 1994–96",
        paragraphs: [
          "Ronaldo was 17 when he joined PSV from Cruzeiro, straight after the 1994 World Cup. He'd been in Brazil's squad in America but never got on the pitch.",
          "He wore 9 in Eindhoven and scored 30 league goals in his first season.",
        ],
      },
      {
        heading: "Barcelona, 1996–97",
        paragraphs: [
          "He spent one season at the Camp Nou and scored 47 goals. The one people remember came against Compostela, when he ran from his own half through most of their team.",
          "Barcelona won the Cup Winners' Cup and the Copa del Rey, and at 20 he was named FIFA World Player of the Year.",
        ],
      },
      {
        heading: "Inter, 1997–2002",
        paragraphs: [
          "Inter paid a world-record fee for him in 1997. He wore 10 in his first season, scored in the UEFA Cup final win over Lazio and won the Ballon d'Or. When Roberto Baggio arrived in 1998 and took the 10, Ronaldo moved to 9.",
          "Then his knee went, in November 1999. He came back in the Coppa Italia final the following April, lasted six minutes and the tendon went. He barely played for two years.",
        ],
      },
      {
        heading: "Brazil, 2002",
        paragraphs: [
          "He came back for the 2002 World Cup with that haircut and scored eight goals, including both in the 2-0 final against Germany. He won the Golden Boot and, that December, his second Ballon d'Or.",
        ],
      },
      {
        heading: "Real Madrid, 2002–07",
        paragraphs: [
          "Real signed him that summer. He wore 11 in his first season because Morientes had the 9, and Real won La Liga.",
          "In April 2003 he scored a hat-trick against Manchester United at Old Trafford in the Champions League. When he went off, the United fans stood and applauded him. He moved to 9 the next season and finished as the league's top scorer.",
        ],
      },
      {
        heading: "AC Milan, 2007–08",
        paragraphs: [
          "He joined Milan in January 2007. Filippo Inzaghi had the 9, so he took 99. He'd played in the Champions League for Real earlier that season, so he watched from the stands when Milan won the final in May.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why is Ronaldo Nazário called R9?",
        a: "To tell him apart from other players called Ronaldo, especially Cristiano Ronaldo (CR7). The 9 is the number he wore for Brazil and most of his clubs.",
      },
      { q: "What number did Ronaldo wear at Inter?", a: "10 in 1997/98, then 9 from 1998 onwards." },
      { q: "Why did Ronaldo wear 11 at Real Madrid?", a: "Fernando Morientes had the 9 in 2002/03. Ronaldo took it the following season." },
      { q: "Why did Ronaldo wear 99 at AC Milan?", a: "Filippo Inzaghi already wore 9, so Ronaldo took 99." },
    ],
    products: [
      "psv-eindhoven-1994-95-home-shirt-number-9",
      "inter-milan-1997-98-uefa-cup-away-shirt-ronaldo-10",
      "inter-milan-1998-99-home-shirt-ronaldo-9",
      "brazil-2002-world-cup-home-shirt-ronaldo-9",
      "real-madrid-2001-02-centenary-home-shirt-ronaldo-11",
      "real-madrid-2003-04-home-shirt-ronaldo-9",
      "ac-milan-2006-07-home-shirt-ronaldo-99",
      "brazil-1998-world-cup-home-shirt-ronaldo-9",
    ],
    cta: { label: "Shop all Ronaldo R9 shirts", href: "/players/ronaldo-nazario" },
  },
  {
    slug: "arsenal-invincibles-2003-04-shirts",
    title: "Arsenal 2003/04: The Invincibles and Their Shirts",
    seoTitle: "Arsenal Invincibles Shirt 2003/04: Home & Away Kits",
    description:
      "38 games, 26 wins, 12 draws, no defeats. The home and away shirts Arsenal wore in the 2003/04 Invincibles season, the games that nearly broke the run, and the names on the back.",
    category: "Premier League Classics",
    datePublished: "2026-09-23",
    dateModified: "2026-09-24",
    heroImage: "/images/blog/arsenal-highbury-trophy-2004.webp",
    heroAlt: "The Premier League trophy presentation at Highbury after Arsenal finished the 2003-04 season unbeaten",
    heroFit: "cover",
    heroCredit: {
      author: "Alexander Ottesen",
      license: "CC BY-SA 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Trophy_presentation_Highbury_2004.JPG",
    },
    intro:
      "Arsenal went through the 2003/04 Premier League season without losing. They won 26, drew 12 and finished on 90 points. Twenty-odd years on, nobody else has done it in the Premier League, and you can still start an argument in any pub by asking whether they were the best side the league has seen.",
    sections: [
      {
        heading: "The one that nearly ended it",
        paragraphs: [
          "The run almost stopped in September, at Old Trafford. In the last minute, Ruud van Nistelrooy stepped up for a United penalty and hit the bar. It finished 0-0, and the scenes at the final whistle earned a pile of fines.",
          "After that, Arsenal kept finding ways. They clinched the title at White Hart Lane in April with a 2-2 draw, which Spurs fans have never enjoyed hearing about.",
        ],
      },
      {
        heading: "The team",
        paragraphs: [
          "Thierry Henry scored 30 league goals and was the division's top scorer. Patrick Vieira captained a side with Bergkamp, Pires, Ljungberg, Campbell, Ashley Cole, Lauren, Kolo Touré and Jens Lehmann in goal. José Antonio Reyes arrived from Sevilla in January.",
          "On the last day they beat Leicester 2-1 at Highbury, with Henry scoring a penalty and Vieira the winner. The Premier League gave them a specially made gold trophy.",
        ],
      },
      {
        heading: "The shirts",
        paragraphs: [
          "Nike made both, with O2 across the front. The home shirt has the red body and white sleeves Arsenal have worn since Herbert Chapman's day. They first wore this version in 2002/03 and kept it for the unbeaten season.",
          "The away shirt is yellow with a blue collar. We have both plain, or printed with HENRY 14, VIEIRA 4, BERGKAMP 10, LJUNGBERG 8 or REYES 9.",
        ],
      },
      {
        heading: "Forty-nine",
        paragraphs: [
          "The run carried on into the next season and reached 49 league games. It ended where it nearly ended the year before, at Old Trafford, in October 2004. United won 2-0, and afterwards somebody threw a slice of pizza at Alex Ferguson in the tunnel.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many games were Arsenal's Invincibles unbeaten?",
        a: "All 38 league games in 2003/04 (26 wins, 12 draws), and 49 league games in a row in total, from May 2003 to October 2004.",
      },
      { q: "Who sponsored Arsenal in 2003/04?", a: "O2. The kit was made by Nike." },
      { q: "What number did Thierry Henry wear for Arsenal?", a: "14." },
    ],
    products: [
      "arsenal-2002-04-home-shirt-henry-14",
      "arsenal-2003-04-away-shirt-henry-14",
      "arsenal-2002-04-home-shirt-vieira-4",
      "arsenal-2003-04-away-shirt-bergkamp-10",
      "arsenal-2002-04-home-shirt",
      "arsenal-2003-04-away-shirt",
      "arsenal-2003-04-away-shirt-reyes-9",
      "arsenal-2002-04-home-shirt-ljungberg-8",
    ],
    cta: { label: "Shop Arsenal shirts", href: "/clubs/arsenal" },
  },
  {
    slug: "manchester-united-1998-99-treble-shirts",
    title: "Manchester United 1998/99: The Shirts of the Treble",
    seoTitle: "Man United 1998/99 Treble Shirts: Home, Away & Third",
    description:
      "League, FA Cup and Champions League in eleven days. The home, away and black third shirts from Manchester United's 1998/99 Treble season, and the two Cork men at the heart of it.",
    category: "Premier League Classics",
    datePublished: "2026-09-23",
    dateModified: "2026-12-24",
    heroImage: "/images/blog/manchester-united-1999-champions-league-winners.webp",
    heroAlt: "Manchester United players celebrate behind a Champions League winners banner at the Camp Nou, 26 May 1999",
    heroFit: "cover",
    heroCredit: {
      author: "Seán Murray, cropped by Danyele",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:1999_UEFA_Champions_League_celebration_(edited).jpg",
    },
    intro:
      "Between 16 and 26 May 1999, Manchester United won the Premier League, the FA Cup and the Champions League. No English club had done it before. For Irish United fans the season had an extra pull, because two Cork men played a big part in it.",
    sections: [
      {
        heading: "Eleven days in May",
        paragraphs: [
          "United beat Tottenham 2-1 at Old Trafford on the last day to win the league. Six days later they beat Newcastle 2-0 in the FA Cup final, with goals from Teddy Sheringham and Paul Scholes.",
          "Then came Barcelona. Bayern Munich led through Mario Basler's early free kick, and the game was into stoppage time when Sheringham equalised. Ole Gunnar Solskjær won it two minutes later. Alex Ferguson summed it up on television afterwards: 'Football. Bloody hell.'",
        ],
      },
      {
        heading: "The Cork connection",
        paragraphs: [
          "Roy Keane dragged United through the semi-final in Turin. They were 2-0 down to Juventus inside eleven minutes, and Keane started the comeback with a header from Beckham's corner. Nine minutes later he was booked, which ruled him out of the final, and he played the rest of the game as if it didn't matter. United won 3-2.",
          "With Keane and Scholes both suspended, Peter Schmeichel captained the side in Barcelona in his last game for the club. Denis Irwin, from Togher, started at left-back.",
        ],
      },
      {
        heading: "The shirts",
        paragraphs: [
          "Umbro made all three, with SHARP across the front. The home is classic United red with a quarter-zip collar. The away was white with a black collar, SHARP VIEWCAM on the chest and stripes across the middle. The third was black with lime and white trim.",
          "Our red shirt is a replica of the home. Our white and black shirts are fan versions of it, with the same zip collar and shoulder tape. The black one has red and white trim, and it's our favourite of the three.",
        ],
      },
    ],
    faqs: [
      { q: "When did Manchester United win the Treble?", a: "In May 1999: the Premier League on 16 May, the FA Cup on 22 May and the Champions League on 26 May." },
      { q: "Who scored in the 1999 Champions League final?", a: "Mario Basler for Bayern Munich, then Teddy Sheringham and Ole Gunnar Solskjær in stoppage time for United." },
      { q: "Who sponsored Manchester United in 1998/99?", a: "SHARP. The kit was made by Umbro." },
    ],
    products: [
      "manchester-united-98-99-treble-season",
      "man-utd-98-99-away",
      "manchester-united-1998-99-third-shirt",
      "manchester-united-1998-99-goalkeeper-shirt-schmeichel-1",
      "bayern-munich-1997-99-away-shirt",
    ],
    cta: { label: "Shop Premier League classics", href: "/collections/premier-league-classics" },
  },
  {
    slug: "retro-european-football-shirts",
    title: "Beyond the Premier League: Five Classic European and World Shirts",
    seoTitle: "Retro European Football Shirts: Juventus, Roma & More",
    description:
      "Juventus, Roma, Bayern, Betis and Club América: five retro shirts from beyond England, and the stories behind each one.",
    category: "European & World Classics",
    datePublished: "2026-09-23",
    dateModified: "2026-09-24",
    heroImage: "/images/blog/cover-retro-european-football-shirts.webp",
    heroAlt: "Juventus 1995-96 away shirt in blue with gold star panels",
    heroFit: "cover",
    intro:
      "The Premier League gets most of the attention, but some of the best shirts of the 90s came from Italy, Germany, Spain and Mexico. These five are our favourites from outside England, and each one comes with a season worth remembering.",
    sections: [
      {
        heading: "Juventus 1995/96 away",
        paragraphs: [
          "Juventus won the Champions League in 1996, beating Ajax on penalties in Rome after Fabrizio Ravanelli scored in a 1-1 draw. Gianluca Vialli lifted the cup in his last game for the club before he moved to Chelsea.",
          "Their away shirt that season is blue, with gold star panels on the shoulders and Sony across the chest.",
        ],
      },
      {
        heading: "Roma 1999/00 away",
        paragraphs: [
          "This was Fabio Capello's first season in charge, with a young Francesco Totti wearing the armband. Roma finished sixth, and won the league the following year.",
          "The grey and black away shirt has an orange wolf print across the shoulders and the INA Assitalia sponsor. It looks better now than it did in 1999.",
        ],
      },
      {
        heading: "Bayern Munich 1997/99 away",
        paragraphs: [
          "In March 1998, Giovanni Trapattoni gave a press conference in broken German, thumping the desk and shouting 'Was erlauben Strunz?' about one of his own players. Bayern fans still quote it.",
          "A year later Bayern won the Bundesliga and were a minute away from the Champions League, until United scored twice in stoppage time in Barcelona. The navy and red away shirt carries the Opel sponsor.",
        ],
      },
      {
        heading: "Real Betis 1995/97 home",
        paragraphs: [
          "Green and white stripes and the KELIA sponsor. Betis had Alfonso and Finidi George in attack, and in 1997 they reached the Copa del Rey final, losing 3-2 to Barcelona after extra time at the Bernabéu.",
        ],
      },
      {
        heading: "Club América 1994 away",
        paragraphs: [
          "Royal blue with a jagged flame pattern in black, red and yellow, plus the Coca-Cola sponsor. It came out the year the World Cup went to the USA, and it's still one of the most wanted Mexican shirts of the decade.",
        ],
      },
    ],
    faqs: [
      { q: "When did Juventus last win the Champions League?", a: "1996, beating Ajax on penalties in Rome." },
      { q: "Who sponsored Bayern Munich in the late 90s?", a: "Opel. The kit was made by adidas." },
    ],
    products: [
      "juventus-1995-96-away-shirt",
      "as-roma-1999-00-away-shirt",
      "bayern-munich-1997-99-away-shirt",
      "real-betis-1995-97-home-shirt",
      "club-america-1994-away-shirt",
    ],
    cta: { label: "Shop European & World classics", href: "/collections/european-world-classics" },
  },
  {
    slug: "gaa-jersey-size-guide",
    title: "GAA Jersey Sizes: How Player Fit Works",
    seoTitle: "GAA Jersey Size Guide: Player Fit Explained",
    description:
      "Do GAA jerseys run small? What player fit means, chest measurements for S to 2XL, and when to size up for a GAA jersey or training vest.",
    category: "GAA",
    datePublished: "2026-09-23",
    dateModified: "2026-10-22",
    heroImage: "/images/blog/gaelic-football-croke-park-club-final-2011.webp",
    heroAlt: "Crossmaglen Rangers and St Brigid's in the All-Ireland club football final at Croke Park, 2011",
    heroFit: "cover",
    heroCredit: {
      author: "Sheila1988",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Gaelic_football_game.jpg",
    },
    intro:
      "Buying a county jersey online, the size is the thing people get wrong. GAA jerseys fit tighter than a football shirt, and plenty of us have ordered our usual size and ended up with something closer to a base layer. A couple of minutes with a tape measure fixes that.",
    sections: [
      {
        heading: "What player fit means",
        paragraphs: [
          "County jerseys and training vests are cut as a player fit. They sit close to the body, the way the players wear them in Croke Park.",
          "If you want to wear it to a match over a t-shirt, or you like a bit of room through the chest and stomach, go up a size.",
        ],
      },
      {
        heading: "Chest sizes",
        paragraphs: [
          "Measured flat across the chest, just under the arms. Double it for the full chest. Jerseys vary a little from county to county.",
        ],
        bullets: [
          "Small: 52 cm flat (104 cm, 41 in all round)",
          "Medium: 54 cm flat (108 cm, 42.5 in all round)",
          "Large: 56 cm flat (112 cm, 44 in all round)",
          "XL: 58 cm flat (116 cm, 45.5 in all round)",
          "2XL: 60 cm flat (120 cm, 47 in all round)",
        ],
      },
      {
        heading: "How to check your size",
        paragraphs: [
          "Take a jersey or t-shirt that fits you the way you like, and lay it flat. Measure straight across the chest, just under the arms.",
          "Compare that with the sizes above, or the full chart on our size guide page, which also gives length, waist and shoulder.",
        ],
      },
      {
        heading: "Vests and AFL jerseys",
        paragraphs: [
          "Training vests use the same player fit as the jerseys.",
          "AFL jerseys work differently. They're sleeveless and a regular fit, so most people take their usual size.",
        ],
      },
      {
        heading: "Still not sure?",
        paragraphs: [
          "Email noel@eriusports.com with your chest measurement, or your height and weight, and the jersey you want. We'll tell you which size to go for, and if it's still wrong when it arrives, we'll swap it.",
        ],
      },
    ],
    faqs: [
      { q: "Do GAA jerseys run small?", a: "They're a player fit, so they sit close to the body. Go up one size for a looser fit." },
      { q: "Is a GAA training vest the same size as a jersey?", a: "Yes. Vests use the same player fit." },
    ],
    products: [
      "dublin-gaa-2026-home-jersey",
      "kerry-gaa-jersey",
      "mayo-gaa-training-vest",
      "galway-gaa-goalkeeper-jersey-white-and-maroon",
    ],
    cta: { label: "Shop GAA jerseys", href: "/collections/gaa-jerseys" },
  },
  {
    slug: "cork-city-1988-89",
    title: "Cork City 1988/89: Guinness, Derry and a First FAI Cup Final",
    seoTitle: "Cork City 1988/89 Jersey and the 1989 FAI Cup Final",
    description:
      "Cork City reached their first FAI Cup final in 1989 and took Derry City to a replay. The story of the white, green and red Guinness jersey.",
    category: "Retro Ireland Jerseys",
    datePublished: "2026-04-15",
    dateModified: "2026-12-13",
    heroImage: "/images/blog/cork-fai-cup-finalists-1989.webp",
    heroAlt: "Cork City, 1989 FAI Cup finalists",
    heroFit: "cover",
    intro:
      "Cork City were only five years old in 1989. The club had been founded in 1984, gone straight into the League of Ireland, and spent most of those years finding its feet. Then came a cup run nobody on Leeside expected, and a jersey that still turns heads.",
    sections: [
      {
        heading: "The cup run",
        paragraphs: [
          "City finished eighth in the league, but the FAI Cup was a different story. Noel O'Mahony's side beat Cobh Ramblers in a Cork derby to reach the last eight, then drew 2-2 with Dundalk at Oriel Park.",
          "The weather put the replay back once, and the Turner's Cross pitch still needed a 7am inspection on the day. Patsy Freyne's goal in first-half injury time put City through.",
          "The semi-final against Bray Wanderers finished 1-1 over two legs, so it went to a replay at the Cross. City won 4-0, and Dave Barry scored twice, the second from 30 yards.",
        ],
      },
      {
        heading: "The final",
        paragraphs: [
          "Derry City were waiting, chasing a treble. The first game finished 0-0, and Barry hit the post.",
          "In the replay, Felix Healy scored the only goal, and Derry had their league, cup and League Cup treble. Cork went home with a place in the following season's Cup Winners' Cup, and the start of something.",
        ],
      },
      {
        heading: "The squad",
        paragraphs: [
          "The side included Phil Harrington in goal, Brian Carey, Liam Murphy, Patsy Freyne, John Caulfield and Dave Barry.",
          "Barry had played in Cork City's first ever league game in 1984. In 1991 he scored against Bayern Munich at Musgrave Park in the UEFA Cup, a 1-1 draw people in Cork still bring up.",
        ],
      },
      {
        heading: "What came next",
        paragraphs: [
          "That first European tie was against Torpedo Moscow, who won 6-0 on aggregate. The Turner's Cross leg is remembered for something else. When the Torpedo officials came out onto the pitch carrying shopping bags from Michael Guineys, the Shed End started chanting the shop's name.",
          "Four years after that final, Cork City won the league in 1993. Their first FAI Cup followed in 1998. The 1989 side got there first, though, and anyone who followed City then will tell you about that run before either of those.",
        ],
      },
      {
        heading: "The jersey",
        paragraphs: [
          "White, with a band of green and red chevrons across the chest, a green collar and Guinness across the front. It's a simple design, and it sums up the League of Ireland in the late 80s better than most.",
        ],
      },
    ],
    faqs: [
      { q: "When was Cork City founded?", a: "1984. They joined the League of Ireland that season." },
      { q: "Who won the 1989 FAI Cup final?", a: "Derry City, 1-0 in a replay against Cork City, with Felix Healy scoring. The first game ended 0-0." },
      { q: "Who managed Cork City in 1989?", a: "Noel O'Mahony." },
      { q: "How did Cork City reach the 1989 FAI Cup final?", a: "They beat Cobh Ramblers, then Dundalk after a replay, then Bray Wanderers 4-0 in a semi-final replay at Turner's Cross." },
    ],
    products: ["cork-city-1988-89-retro-jersey", "ireland-euro-88-home-jersey", "ireland-1990-italia-90-world"],
    cta: { label: "Shop retro Irish shirts", href: "/collections/ireland-classics" },
  },
  {
    slug: "ireland-1990-italia-90",
    title: "Ireland at Italia 90: The Green Jersey That Stopped a Nation",
    seoTitle: "Ireland Italia 90 Jersey: The Story of the Green Shirt",
    description:
      "Sheedy's equaliser against England, Bonner's save and O'Leary's penalty against Romania, a meeting with the Pope and a quarter-final in Rome. The story of Ireland's Italia 90 jersey.",
    category: "Retro Ireland Jerseys",
    datePublished: "2026-04-14",
    dateModified: "2026-09-24",
    heroImage: "/images/blog/ireland-england-italia-90-goal.webp",
    heroAlt: "Ireland against England at Italia 90",
    heroFit: "cover",
    intro:
      "Ask anyone in Ireland over forty where they watched the Romania penalties and they'll tell you. In the summer of 1990, Jack Charlton's side reached a World Cup quarter-final at the country's first attempt, and the green jersey from that tournament has meant something ever since.",
    sections: [
      {
        heading: "The group",
        paragraphs: [
          "Ireland opened against England in Cagliari on 11 June 1990. Gary Lineker put England ahead, and Kevin Sheedy equalised in the 73rd minute to make it 1-1. Pubs from Donegal to Kerry lost the run of themselves.",
          "Draws with Egypt and the Netherlands followed, both scrappy, and Ireland went through without winning a game. Nobody at home cared.",
        ],
      },
      {
        heading: "Romania, Genoa",
        paragraphs: [
          "The last-16 game against Romania finished 0-0 after extra time. In the shoot-out, Packie Bonner saved from Daniel Timofte.",
          "David O'Leary, who'd barely featured under Charlton, walked up to take the last penalty. He scored, and George Hamilton's 'The nation holds its breath' is still one of the best-known lines in Irish commentary.",
        ],
      },
      {
        heading: "Rome",
        paragraphs: [
          "Before the quarter-final, the squad met Pope John Paul II in Rome. Italy were next, in front of their own crowd, and Salvatore Schillaci scored the only goal.",
          "The team flew home to a welcome that filled the streets from the airport into the city centre. 'Put 'Em Under Pressure' was number one in the charts, and half the country could sing it.",
        ],
      },
      {
        heading: "The jersey",
        paragraphs: [
          "Deep green with a tonal pattern, three white stripes on the sleeves and a white and orange V-neck, with the FAI crest on the chest. FIFA doesn't allow sponsors on World Cup match shirts, so the version with Opel across the front is the one fans bought and wore.",
          "The squad that wore it included Paul McGrath, Ray Houghton, John Aldridge, Niall Quinn and Packie Bonner. We have the home and the white away.",
        ],
      },
    ],
    faqs: [
      { q: "Who scored Ireland's goal against England at Italia 90?", a: "Kevin Sheedy, in the 73rd minute. It finished 1-1." },
      { q: "Who scored the winning penalty against Romania?", a: "David O'Leary, after Packie Bonner saved from Daniel Timofte." },
      { q: "Who knocked Ireland out of Italia 90?", a: "Italy, 1-0 in the quarter-final in Rome, with Salvatore Schillaci scoring." },
    ],
    products: [
      "ireland-1990-italia-90-world",
      "ireland-1990-world-cup-away",
      "ireland-euro-88-home-jersey",
      "ireland-1994-world-cup-home",
      "ireland-italia-90-home-jersey-mcgrath-7",
      "ireland-italia-90-away-jersey-mcgrath-7",
    ],
    cta: { label: "Shop retro Irish shirts", href: "/collections/ireland-classics" },
  },
  {
    slug: "liverpool-95-96-carlsberg",
    title: "Liverpool 1995/96: The Green and White Quartered Away Shirt",
    seoTitle: "Liverpool 1995/96 Away Shirt: Green & White Quarters",
    description:
      "Liverpool's 1995/96 away shirt: green and white quarters with Carlsberg across the chest. Fowler, McManaman, the 4-3 against Newcastle and the cream suits at Wembley, told in one shirt.",
    category: "Premier League Classics",
    datePublished: "2026-04-13",
    dateModified: "2026-12-13",
    heroImage: "/images/blog/liverpool-95-96-carlsberg-away-kit.webp",
    heroAlt: "Liverpool 1995-96 green and white quartered away shirt",
    heroFit: "cover",
    intro:
      "Mid-90s Liverpool were the most entertaining side in the country, with only the 1995 League Cup to show for it. The away shirt from 1995/96 sums them up: bold, a bit mad, and better looking than the grey kit Manchester United ditched at half-time at Southampton that April.",
    sections: [
      {
        heading: "The shirt",
        paragraphs: [
          "Green and white quarters, black stripes over the shoulders and a buttoned grandad collar, with Carlsberg in a white panel across the middle. Adidas made it.",
          "Plenty of mid-90s kits went wrong. This one took a risk and got it right.",
        ],
      },
      {
        heading: "The season",
        paragraphs: [
          "Roy Evans' side finished third. Stan Collymore arrived from Nottingham Forest for a British record £8.5 million, and Steve McManaman ran games from wide.",
          "In April 1996 they beat Newcastle 4-3 at Anfield. Fowler scored inside two minutes, and Les Ferdinand and David Ginola had Newcastle in front by the quarter-hour. Fowler equalised, Faustino Asprilla put Newcastle ahead again, and Collymore scored twice, the winner in stoppage time.",
          "Kevin Keegan slumped over the advertising boards, and people still call it the best game the Premier League has had.",
        ],
      },
      {
        heading: "Fowler's year",
        paragraphs: [
          "Robbie Fowler was 20 when the season started. He scored four in a 5-2 win over Bolton in September, then both Liverpool goals in the 2-2 at Old Trafford on 1 October, the day Eric Cantona came back from his ban.",
          "In December he scored both again as Liverpool beat United 2-0 at Anfield. He finished with 28 league goals, second only to Alan Shearer, and 36 in all competitions.",
        ],
      },
      {
        heading: "Wembley and the suits",
        paragraphs: [
          "They beat Aston Villa 3-0 in the semi-final, reached the FA Cup final against Manchester United and walked out at Wembley in cream Armani suits, picked by David James. Eric Cantona scored late and United won 1-0.",
          "The suits stuck. Liverpool's away shirt the following season was cream, and we stock that one too.",
        ],
      },
    ],
    faqs: [
      { q: "Who made Liverpool's kit in 1995/96?", a: "Adidas, with Carlsberg as the sponsor." },
      { q: "Who won the 1996 FA Cup final?", a: "Manchester United, 1-0 against Liverpool, with Eric Cantona scoring." },
      { q: "How many goals did Robbie Fowler score in 1995/96?", a: "28 in the Premier League, second only to Alan Shearer, and 36 in all competitions." },
    ],
    products: [
      "liverpool-away-1995-96-carlsberg",
      "liverpool-1995-96-away-kids-kit",
      "liverpool-1995-96-home-kids-kit",
      "liverpool-1995-96-home-shirt",
      "liverpool-96-97-away-shirt",
      "liverpool-1996-97-third-shirt",
    ],
    cta: { label: "Shop Premier League classics", href: "/collections/premier-league-classics" },
  },
  {
    slug: "fiorentina-batistuta-rui-costa-shirts",
    title: "Fiorentina's Purple Shirts: Batistuta, Rui Costa and the Late 90s",
    seoTitle: "Retro Fiorentina Shirts: Batistuta & Rui Costa Jerseys",
    description:
      "Batistuta stayed when Fiorentina went down, Rui Costa arrived from Benfica, and for a few seasons Florence had a side to fear. The story behind the Nintendo and Toyota shirts.",
    category: "European & World Classics",
    datePublished: "2026-10-22",
    heroImage: "/images/blog/batistuta-fiorentina-9-shirt.webp",
    heroAlt: "Gabriel Batistuta holding up a purple and white Fiorentina shirt printed BATISTUTA 9",
    heroFit: "cover",
    heroCredit: {
      author: "Roberto Vicario",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Omar_Batistuta.jpg",
    },
    intro:
      "Fiorentina fans put up a bronze statue of Gabriel Batistuta in 1996, while he was still playing for them. That tells you most of what you need to know about Florence in the 90s, and about the purple shirt he wore.",
    sections: [
      {
        heading: "Batigol stays",
        paragraphs: [
          "Fiorentina signed Batistuta from Boca Juniors in 1991, after a club vice-president watched him at that summer's Copa América. Two years later Fiorentina went down to Serie B.",
          "He stayed. He scored 16 league goals, and Fiorentina won Serie B at the first attempt. In 1994-95 he was Serie A's top scorer with 26, and in 1996 he scored in both legs of the Coppa Italia final against Atalanta.",
        ],
      },
      {
        heading: "Rui Costa and the 10",
        paragraphs: [
          "Rui Costa came from Benfica in 1994 and played behind Batistuta for seven seasons, wearing 10. He won the Coppa Italia twice with the club, in 1996 and 2001, and left for AC Milan in 2001.",
        ],
      },
      {
        heading: "1998-99: top at Christmas",
        paragraphs: [
          "Under Giovanni Trapattoni, Fiorentina led Serie A for much of the first half of 1998-99 and were top at the winter break. The challenge faded. They finished third and lost the Coppa Italia final to Parma on away goals.",
          "That season's home shirt is the one with Nintendo across the chest, a button collar and white blocks across the shoulders.",
        ],
      },
      {
        heading: "1999-2000: Wembley",
        paragraphs: [
          "Third place meant the Champions League. On 27 October 1999 Fiorentina played Arsenal at Wembley, and Batistuta scored the only goal from a tight angle with 15 minutes left. In the second group stage they beat Manchester United 2-0 in Florence, with goals from Batistuta and Abel Balbo.",
          "A 3-3 draw at home to Bordeaux in the last game meant they still went out. Batistuta joined Roma that summer and won the league there in 2001. The shirt from his last Fiorentina season has Toyota across the front.",
        ],
        image: {
          src: "/images/blog/batistuta-fiorentina-9-shirt.webp",
          alt: "Gabriel Batistuta holding up a purple and white Fiorentina shirt printed BATISTUTA 9",
          caption: "Gabriel Batistuta holds up one of his old Fiorentina shirts, printed BATISTUTA 9.",
          credit: {
            author: "Roberto Vicario",
            license: "CC BY-SA 3.0",
            licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
            sourceUrl: "https://commons.wikimedia.org/wiki/File:Omar_Batistuta.jpg",
          },
        },
      },
      {
        heading: "Which shirt?",
        paragraphs: [
          "We stock the 1998-99 Nintendo home and the 1999-2000 Toyota home, plain for €27.95 or printed BATISTUTA 9 or RUI COSTA 10 for €35. Both wore those numbers in those seasons.",
          "There's also the 1992-93 home with 7UP, and two Sammontana shirts from the mid-90s. Sizes run S to 2XL.",
        ],
      },
    ],
    faqs: [
      { q: "Did Batistuta play for Fiorentina in Serie B?", a: "Yes. He stayed after relegation in 1993, scored 16 league goals in 1993-94, and Fiorentina won Serie B." },
      { q: "Who scored when Fiorentina beat Arsenal at Wembley?", a: "Gabriel Batistuta, on 27 October 1999. Fiorentina won 1-0 in the Champions League group stage." },
      { q: "What number did Rui Costa wear at Fiorentina?", a: "10, behind Batistuta's 9." },
    ],
    products: [
      "fiorentina-1998-99-home-shirt",
      "fiorentina-1999-00-home-shirt-batistuta-9",
      "fiorentina-1998-99-home-shirt-rui-costa-10",
      "fiorentina-1999-00-home-shirt",
    ],
    cta: { label: "Shop retro Fiorentina shirts", href: "/clubs/fiorentina" },
  },
  {
    slug: "manchester-united-1993-95-black-away-shirt",
    title: "Manchester United's Black Away Shirt, 1993-95",
    seoTitle: "Man United 1993-95 Black Away Shirt: Cantona & Keane",
    description:
      "Roy Keane's first season, a Double, and Cantona at his best. The story of United's all-black away shirt from 1993-95, with Sharp Viewcam across the chest in gold.",
    category: "Premier League Classics",
    datePublished: "2026-10-22",
    dateModified: "2026-11-13",
    heroImage: "/images/blog/cover-manchester-united-1993-95-black-away-shirt.webp",
    heroAlt: "Manchester United 1993-95 black away shirt with gold Sharp Viewcam lettering",
    heroFit: "cover",
    intro:
      "In the summer of 1993 United had just won their first league title in 26 years. They signed a 21-year-old from Cork, and they brought out a black away shirt. Both worked out.",
    sections: [
      {
        heading: "The shirt",
        paragraphs: [
          "All black, with gold trim on the collar and sleeves, blue patterned cuffs and SHARP VIEWCAM across the chest in gold. The crest sits in a shield-shaped patch.",
          "Black wasn't a usual colour for an English club then, and this one stood out. It stayed as the away shirt for two seasons, 1993-94 and 1994-95.",
        ],
      },
      {
        heading: "Keane arrives",
        paragraphs: [
          "Roy Keane signed from Nottingham Forest on 19 July 1993 for £3.75 million, a British record at the time. Denis Irwin was already at left-back, so the side had two Cork men in it.",
        ],
      },
      {
        heading: "The Double",
        paragraphs: [
          "United won the league by eight points from Blackburn, with 92 points. Eric Cantona scored 25 goals in all competitions and was named PFA Player of the Year.",
          "In the FA Cup final at Wembley on 14 May 1994, Cantona scored two penalties in a 4-0 win over Chelsea, and Mark Hughes and Brian McClair got the others. It was the club's first Double.",
        ],
      },
      {
        heading: "Plain or Cantona 7",
        paragraphs: [
          "We stock the shirt plain for €27.95, or printed CANTONA 7, his number at United, for €35. Sizes run S to 2XL. If you want the Treble shirt from five years later, that's on the site too.",
          "There's a kids kit too, shirt and shorts in sizes for ages 2 to 13, for €30.",
        ],
      },
    ],
    faqs: [
      { q: "Who sponsored United's black away shirt?", a: "Sharp. The shirt carries SHARP VIEWCAM in gold across the chest." },
      { q: "When did Roy Keane join Manchester United?", a: "On 19 July 1993, from Nottingham Forest, for £3.75 million." },
      { q: "Who did United beat in the 1994 FA Cup final?", a: "Chelsea, 4-0 at Wembley. Cantona scored two penalties." },
    ],
    products: [
      "manchester-united-away-1993-95",
      "manchester-united-1993-95-away-shirt-cantona-7",
      "manchester-united-1993-95-away-kids-kit",
      "manchester-united-98-99-treble-season",
    ],
    cta: { label: "Shop retro Man United shirts", href: "/clubs/manchester-united" },
  },
  {
    slug: "arsenal-bruised-banana-shirt-1991-93",
    title: "Arsenal's Bruised Banana Shirt, 1991-93",
    seoTitle: "Arsenal Bruised Banana Shirt 1991-93: The Story",
    description:
      "Yellow with black zigzags, JVC in red, and a nickname that stuck. How Arsenal's 1991-93 away shirt went from a joke to a shirt fans hunt for.",
    category: "Premier League Classics",
    datePublished: "2026-10-22",
    heroImage: "/images/blog/cover-arsenal-bruised-banana-shirt-1991-93.webp",
    heroAlt: "Arsenal 1991-93 yellow and black zigzag away shirt with the JVC sponsor",
    heroFit: "cover",
    intro:
      "Arsenal fans called it the bruised banana almost as soon as they saw it. More than thirty years on, people still search for it by its nickname, and the club has brought the pattern back.",
    sections: [
      {
        heading: "The shirt",
        paragraphs: [
          "Yellow, covered in bands of black zigzags, with red trim on the V-neck and sleeves, the old cannon crest and JVC in red across the chest. Arsenal wore it as their away shirt from 1991 to 1993.",
          "The nickname explains itself. Yellow with dark marks all over it, like fruit left too long in the bowl.",
        ],
      },
      {
        heading: "Ian Wright",
        paragraphs: [
          "Ian Wright joined from Crystal Palace in September 1991 for £2.5 million, a club record, and scored a hat-trick on his league debut at Southampton.",
          "He finished 1991-92 with 29 league goals, 24 of them for Arsenal, and won the First Division Golden Boot.",
        ],
      },
      {
        heading: "1992-93: two cups",
        paragraphs: [
          "In the first Premier League season Arsenal finished tenth, but they won both domestic cups. They beat Sheffield Wednesday in the League Cup final, then beat them again in the FA Cup final after a replay. Wright scored in the final and in the replay.",
        ],
      },
      {
        heading: "From joke to classic",
        paragraphs: [
          "For years it was the shirt people laughed about. Then fans started wearing it again, and in 2019 Arsenal brought the pattern back on a new away shirt. That tells you how much opinion had changed.",
        ],
      },
      {
        heading: "Sizes",
        paragraphs: [
          "The adult shirt is €27.95, in sizes S to 2XL. There's a kids kit too, shirt and shorts for €30, and the red and white 1992-94 home from the cup double season.",
        ],
      },
    ],
    faqs: [
      { q: "Why is it called the bruised banana?", a: "It's yellow with dark zigzag marks all over, like a bruised banana. Fans gave it the name when it came out." },
      { q: "When did Arsenal wear the bruised banana?", a: "It was their away shirt from 1991 to 1993." },
      { q: "Did Arsenal bring the bruised banana back?", a: "Yes. The 2019-20 away shirt brought back the zigzag pattern." },
    ],
    products: ["arsenal-1991-93-bruised-banana", "arsenal-1991-93-bruised-banana-away-kids-kit", "arsenal-1992-94-home-jersey"],
    cta: { label: "Shop retro Arsenal shirts", href: "/clubs/arsenal" },
  },
  {
    slug: "ireland-jerseys-1990-1994-2002",
    title: "Ireland's World Cup Jerseys: 1990, 1994 and 2002 Compared",
    seoTitle: "Retro Ireland Jerseys: Italia 90 vs USA 94 vs 2002",
    description:
      "Three World Cups, three green jerseys. What each one looks like, what happened in it, and how to choose between Italia 90, USA 94 and Japan and Korea 2002.",
    category: "Retro Ireland Jerseys",
    datePublished: "2026-10-22",
    heroImage: "/images/blog/cover-ireland-jerseys-1990-1994-2002.webp",
    heroAlt: "Ireland USA 94 World Cup home jersey in emerald green with a black geometric pattern",
    heroFit: "cover",
    intro:
      "Ireland have been to three World Cups, and each one has its own green jersey. If you can only have one, here's how they compare.",
    sections: [
      {
        heading: "Where it started: Euro 88",
        paragraphs: [
          "Before the World Cups came Euro 88, Jack Charlton's first tournament. Ray Houghton's header beat England in Stuttgart, and the Netherlands only got past Ireland with Wim Kieft's header eight minutes from the end.",
        ],
        image: {
          src: "/images/blog/ireland-netherlands-euro-88-kieft-goal.webp",
          alt: "Black and white photo of Wim Kieft's goal for the Netherlands against Ireland at Euro 88, with a packed stand behind the goal",
          caption: "Wim Kieft's header goes in for the Netherlands against Ireland in Gelsenkirchen, 18 June 1988. Ireland are in the darker shirts.",
          credit: {
            author: "Rob Bogaerts / Anefo, Nationaal Archief",
            license: "CC0 1.0",
            licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
            sourceUrl:
              "https://commons.wikimedia.org/wiki/File:EK_voetbal_in_West_Duitsland_Nederland_tegen_Ierland_1_Kieft_scoort_(van_overk,_Bestanddeelnr_934-2696.jpg",
          },
        },
      },
      {
        heading: "Italia 90",
        paragraphs: [
          "Deep green with a tonal chevron pattern, white stripes on the shoulders and a white V-neck with orange trim, with Opel across the front.",
          "Ireland drew all three group games, beat Romania on penalties in Genoa after Packie Bonner's save and David O'Leary's kick, and went out 1-0 to Italy in the quarter-final in Rome. Pick this one if you want the jersey from the summer everyone remembers.",
        ],
      },
      {
        heading: "USA 94",
        paragraphs: [
          "Two jerseys cover this one. The 1992-94 home, with the big white bars over one shoulder, took Ireland through qualifying, which came down to Alan McLoughlin's equaliser at Windsor Park. The USA 94 home is emerald green with a bold black geometric pattern and tricolour trim on the collar.",
          "At Giants Stadium, Houghton chipped Gianluca Pagliuca and Ireland beat Italy 1-0, their first win at a World Cup finals. The Netherlands knocked them out in Orlando. Pick this one if you want the boldest design of the three.",
        ],
      },
      {
        heading: "Japan and Korea 2002",
        paragraphs: [
          "Bright green with white contrast stitching down the seams, a green and white ribbed collar and eircom across the chest.",
          "Mick McCarthy's side drew 1-1 with Cameroon, Matt Holland scoring. Against Germany in Ibaraki, Robbie Keane equalised in the second minute of stoppage time. Keane, Gary Breen and Damien Duff scored in a 3-0 win over Saudi Arabia.",
          "In the last 16 in Suwon, Ian Harte missed a penalty and Keane scored one in the 90th minute to make it 1-1. Spain won the shoot-out 3-2. Pick this one if you grew up with Keane and Duff.",
        ],
      },
      {
        heading: "Side by side",
        paragraphs: ["They're €27.95 each or any 2 for €50, in sizes S to 2XL."],
        bullets: [
          "Italia 90 home: deep green, white V-neck, Opel.",
          "1992-94 home: white shoulder bars, Opel, the road to America.",
          "USA 94 home: emerald green with a black geometric pattern.",
          "2002 home: bright green with white stitching, eircom.",
        ],
      },
    ],
    faqs: [
      { q: "How many World Cups have Ireland played in?", a: "Three: Italia 90, USA 94 and Japan and Korea 2002." },
      { q: "Who scored Ireland's late equaliser against Germany in 2002?", a: "Robbie Keane, in the second minute of stoppage time in Ibaraki. It finished 1-1." },
      { q: "Which Ireland jersey has the eircom sponsor?", a: "The 2002 World Cup era home jersey. The Italia 90 and 1992-94 jerseys carry Opel." },
    ],
    products: [
      "ireland-1990-italia-90-world",
      "ireland-1994-world-cup-home",
      "ireland-2002-world-cup-home-jersey",
      "ireland-1992-94-home-retro-jersey",
    ],
    cta: { label: "Shop retro Ireland jerseys", href: "/collections/ireland-classics" },
  },
  {
    slug: "lazio-1998-2000-shirts-nedved-salas-nesta",
    title: "Lazio 1998-2000: Cirio, Eriksson and a Centenary Title",
    seoTitle: "Retro Lazio Shirts 1998-2000: Nedved, Salas & Nesta",
    description:
      "A Cup Winners' Cup at Villa Park, a Super Cup win over the Treble winners, and the title on the last day of the club's 100th season. The story behind Lazio's sky blue Cirio shirts.",
    category: "European & World Classics",
    datePublished: "2026-10-22",
    heroImage: "/images/blog/cover-lazio-1998-2000-shirts-nedved-salas-nesta.webp",
    heroAlt: "Lazio 1998-2000 sky blue home shirt with a black chest band and the Cirio sponsor",
    heroFit: "cover",
    intro:
      "Lazio were founded in 1900, and in their 100th season they won Serie A on the last afternoon. The shirts from those two years, sky blue with Cirio across the chest, carry one of the best spells in the club's history.",
    sections: [
      {
        heading: "Villa Park, May 1999",
        paragraphs: [
          "Sven-Göran Eriksson's side reached the last ever Cup Winners' Cup final, against Mallorca at Villa Park on 19 May 1999. Christian Vieri scored early, Mallorca equalised four minutes later, and Pavel Nedvěd won it nine minutes from time.",
          "It was Lazio's first European trophy.",
        ],
      },
      {
        heading: "Monaco, August 1999",
        paragraphs: [
          "Manchester United had just won the Treble. Three months later Lazio beat them 1-0 in the Super Cup in Monaco, and Marcelo Salas scored the goal.",
        ],
      },
      {
        heading: "The last afternoon",
        paragraphs: [
          "In March 2000 Juventus led Lazio by nine points with eight games left. On the last day, 14 May 2000, Lazio beat Reggina 3-0 at the Olimpico, while Juventus lost 1-0 at Perugia on an almost flooded pitch.",
          "Lazio finished a point clear, and added the Coppa Italia for a double in the club's centenary season.",
        ],
      },
      {
        heading: "The shirts",
        paragraphs: [
          "The home is sky blue with a black band across the chest, edged in white, a black and white collar and Cirio in black, with the club eagle on the band. The away is black with sky blue panels.",
          "Alessandro Nesta was at the back, Nedvěd in midfield, Roberto Mancini in the 10 and Salas up front. We stock the home plain for €27.95, or printed NESTA 13, NEDVED 18, MANCINI 10 or SALAS 9 for €35. Sizes run S to 2XL.",
        ],
      },
    ],
    faqs: [
      { q: "Who scored in the 1999 Cup Winners' Cup final?", a: "Christian Vieri and Pavel Nedvěd for Lazio, and Dani for Mallorca. Lazio won 2-1 at Villa Park." },
      { q: "When did Lazio win Serie A in 2000?", a: "On the last day, 14 May 2000. Lazio beat Reggina 3-0 and Juventus lost 1-0 at Perugia." },
      { q: "Who scored when Lazio beat Manchester United in the 1999 Super Cup?", a: "Marcelo Salas, in a 1-0 win in Monaco on 27 August 1999." },
    ],
    products: [
      "lazio-1998-2000-home-shirt",
      "lazio-1998-2000-home-shirt-nedved-18",
      "lazio-1998-2000-home-shirt-salas-9",
      "lazio-1998-2000-home-shirt-nesta-13",
    ],
    cta: { label: "Shop retro Lazio shirts", href: "/clubs/lazio" },
  },
  {
    slug: "liverpool-istanbul-2005-shirt",
    title: "Liverpool in Istanbul, 2005: The Shirt From the Comeback",
    seoTitle: "Liverpool 2005 Istanbul Shirt: The Champions League Final",
    description:
      "Three down at half-time against Milan, level within six minutes, and Dudek in the shoot-out. The story of Liverpool's 2005 Champions League final shirt, and the Limerick man who started that night.",
    category: "Premier League Classics",
    datePublished: "2026-10-22",
    heroImage: "/images/blog/liverpool-champions-league-parade-2005.webp",
    heroAlt: "Liverpool players on an open-top bus with a Champions of Europe banner, surrounded by fans in the city centre",
    heroFit: "cover",
    heroCredit: {
      author: "Jprw",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:CL_parade_Lpool.jpg",
    },
    intro:
      "At half-time in Istanbul on 25 May 2005, Liverpool were 3-0 down to AC Milan. By the end of the night they were champions of Europe, and fans still want the red shirt they wore.",
    sections: [
      {
        heading: "First half",
        paragraphs: [
          "Paolo Maldini scored in the first minute. Hernán Crespo added two before the break, and it looked over.",
          "Steve Finnan, from Limerick, started at right-back, but a thigh injury forced him off at half-time and Dietmar Hamann came on.",
        ],
      },
      {
        heading: "Six minutes",
        paragraphs: [
          "Steven Gerrard headed in on 54 minutes. Two minutes later Vladimír Šmicer scored from distance. On the hour Xabi Alonso's penalty was saved, and he put the rebound in. 3-3.",
        ],
      },
      {
        heading: "Dudek",
        paragraphs: [
          "In the 117th minute Jerzy Dudek saved twice from Andriy Shevchenko at close range. In the shoot-out Serginho shot over, Dudek saved from Andrea Pirlo, and then from Shevchenko to win it.",
          "Rafa Benítez had won the Champions League in his first season at the club.",
        ],
        image: {
          src: "/images/blog/liverpool-champions-league-parade-2005.webp",
          alt: "Liverpool players on an open-top bus with a Champions of Europe banner, surrounded by fans in the city centre",
          caption: "The Liverpool team on their open-top bus in the city centre the day after the final, 26 May 2005.",
          credit: {
            author: "Jprw",
            license: "CC BY-SA 3.0",
            licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
            sourceUrl: "https://commons.wikimedia.org/wiki/File:CL_parade_Lpool.jpg",
          },
        },
      },
      {
        heading: "The shirt",
        paragraphs: [
          "Red with white side panels, Carlsberg across the chest and gold 'Istanbul 2005' final embroidery. We have it plain for €27.95 or printed GERRARD 8 for €35, in sizes S to 2XL.",
          "From the same season there's the yellow away, and there's the 2005-06 home, Liverpool's first shirt as European champions.",
        ],
      },
    ],
    faqs: [
      { q: "What was the score at half-time in Istanbul?", a: "AC Milan 3-0 Liverpool. It finished 3-3 and Liverpool won 3-2 on penalties." },
      { q: "Who scored Liverpool's goals in the 2005 final?", a: "Steven Gerrard, Vladimír Šmicer and Xabi Alonso, all within six minutes of the second half." },
      { q: "Which Irish player started the 2005 Champions League final?", a: "Steve Finnan, from Limerick, at right-back. He went off injured at half-time." },
    ],
    products: [
      "liverpool-2005-istanbul-champions",
      "liverpool-2005-istanbul-champions-league-final-shirt-gerrard-8",
      "liverpool-2005-istanbul-final-home-kids-kit",
      "liverpool-2004-05-away-shirt",
      "liverpool-2005-06-home-shirt",
    ],
    cta: { label: "Shop retro Liverpool shirts", href: "/clubs/liverpool" },
  },
  {
    slug: "ac-milan-2003-2007-champions-league-final-shirts",
    title: "AC Milan 2003 and 2007: The Champions League Final Shirts",
    seoTitle: "AC Milan 2003 & 2007 Champions League Final Shirts",
    description:
      "Old Trafford in 2003 and Athens in 2007. The white away shirts AC Milan wore to beat Juventus on penalties and Liverpool 2-1, and the Kaká and Inzaghi prints.",
    category: "European & World Classics",
    datePublished: "2026-11-10",
    dateModified: "2026-11-13",
    heroImage: "/images/blog/old-trafford-2003-champions-league-final.webp",
    heroAlt: "Old Trafford lit up at night after the 2003 Champions League final, with giant star balls hanging over the pitch",
    heroFit: "cover",
    heroCredit: {
      author: "manc72 (Matthew Wilkinson)",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Old_Trafford_(2003_UEFA_Champions_League_Final).jpg",
    },
    intro:
      "AC Milan reached three Champions League finals in five seasons. They won at Old Trafford in 2003, lost to Liverpool in Istanbul in 2005, and beat Liverpool in Athens two years later. Both wins came in white away shirts, and we stock both.",
    sections: [
      {
        heading: "Old Trafford, 28 May 2003",
        paragraphs: [
          "It was the first Champions League final between two Italian clubs. Milan and Juventus drew 0-0 after extra time in Manchester, and it went to penalties.",
          "Dida saved from David Trezeguet, Marcelo Zalayeta and Paolo Montero. Andriy Shevchenko scored the last kick, and Milan won the shoot-out 3-2.",
          "Paolo Maldini lifted the cup. His father Cesare had done the same for Milan at Wembley in 1963, forty years earlier.",
        ],
      },
      {
        heading: "Istanbul in between",
        paragraphs: [
          "In 2005 Milan led Liverpool 3-0 at half-time and lost on penalties. Liverpool fans still bring it up, and we tell that side of it in our Istanbul story.",
        ],
      },
      {
        heading: "The road to Athens",
        paragraphs: [
          "Milan started the 2006-07 Champions League in the qualifying rounds, a penalty from the Italian football scandal of 2006.",
          "In the semi-final they lost 3-2 at Old Trafford, then beat Manchester United 3-0 at San Siro. Kaká and Clarence Seedorf scored before half-time, and Alberto Gilardino added the third.",
        ],
      },
      {
        heading: "Athens, 23 May 2007",
        paragraphs: [
          "Liverpool again. Just before half-time, Andrea Pirlo's free kick hit Filippo Inzaghi and went past Pepe Reina. On 82 minutes Kaká put Inzaghi through and he rolled in the second. Dirk Kuyt scored late for Liverpool, and it finished 2-1.",
          "It was Milan's seventh European Cup. Maldini, at 38, lifted it as captain. Kaká finished as the competition's top scorer with 10 goals, and won the Ballon d'Or that year.",
        ],
      },
      {
        heading: "The shirts",
        paragraphs: [
          "The 2003 final shirt is white with a red V-neck, red and black stripes on the shoulders and Opel across the chest. The final's details, Old Trafford, Manchester, 28 May 2003, are stitched in gold under the crest.",
          "The 2007 final shirt is white with curved red and black panels and bwin across the chest, with 'The Final Athens 2007' stitched on the front. From the same season there's the red and black striped home, printed KAKÁ 22, INZAGHI 9, PIRLO 21 or MALDINI 3. Sizes run S to 2XL.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who scored the winning penalty in the 2003 Champions League final?",
        a: "Andriy Shevchenko. Milan and Juventus drew 0-0 at Old Trafford on 28 May 2003, and Milan won the shoot-out 3-2.",
      },
      {
        q: "Who scored in the 2007 Champions League final?",
        a: "Filippo Inzaghi scored both of Milan's goals and Dirk Kuyt scored for Liverpool. Milan won 2-1 in Athens on 23 May 2007.",
      },
      { q: "What did AC Milan wear in the 2003 and 2007 finals?", a: "Their white away shirts, both times." },
      { q: "What number did Kaká wear for AC Milan?", a: "22. He was the top scorer in the 2006-07 Champions League with 10 goals." },
    ],
    products: [
      "ac-milan-2007-champions-league-final-away-shirt",
      "ac-milan-2003-champions-league-final-away-shirt-shevchenko-7",
      "ac-milan-2006-07-home-shirt-kaka-22",
      "ac-milan-2006-07-champions-league-home-shirt-inzaghi-9",
      "ac-milan-2003-champions-league-final-away-shirt",
      "ac-milan-2003-champions-league-final-away-shirt-maldini-3",
      "ac-milan-2003-champions-league-final-away-shirt-nesta-13",
      "ac-milan-2006-07-champions-league-home-shirt-pirlo-21",
      "ac-milan-2006-07-champions-league-home-shirt-maldini-3",
      "ac-milan-2006-07-home-kids-kit",
    ],
    cta: { label: "Shop AC Milan shirts", href: "/clubs/ac-milan" },
  },
  {
    slug: "chelsea-1997-98-zola-vialli-shirts",
    title: "Chelsea 1997 and 1998: Zola, Vialli and Three Cups in a Year",
    seoTitle: "Chelsea 1997-98 Shirts: Zola, Vialli and Three Cups",
    description:
      "Di Matteo after 43 seconds at Wembley, Vialli as player-manager and Zola's winner in Stockholm. Chelsea's three cups in a year, and the shirts they wore.",
    category: "Premier League Classics",
    datePublished: "2026-11-10",
    heroImage: "/images/blog/cover-chelsea-1997-98-zola-vialli-shirts.webp",
    heroAlt: "Chelsea 1997-99 home shirt in blue with white sleeve panels, a yellow and navy trimmed collar and Autoglass on the front",
    heroFit: "cover",
    intro:
      "Chelsea went 26 years without a major trophy. Then they won three in twelve months: the FA Cup in May 1997, the League Cup in March 1998 and the Cup Winners' Cup in May 1998. Gianfranco Zola was at the heart of it, in the 25 shirt.",
    sections: [
      {
        heading: "Wembley, 43 seconds",
        paragraphs: [
          "Ruud Gullit was player-manager when Chelsea met Middlesbrough in the FA Cup final on 17 May 1997. Roberto Di Matteo scored after 43 seconds, at the time the fastest goal in a Wembley FA Cup final.",
          "Late on, Zola flicked the ball on for Eddie Newton to make it 2-0. It was Chelsea's first major trophy since 1971.",
        ],
      },
      {
        heading: "Zola",
        paragraphs: [
          "Zola joined from Parma in November 1996 and was given the number 25. By the end of that first season the football writers had voted him Footballer of the Year.",
        ],
        image: {
          src: "/images/blog/zola-25-chelsea-legends-2018.webp",
          alt: "Gianfranco Zola in a blue Chelsea shirt with ZOLA 25 on the back",
          caption: "Zola back in the 25 shirt for a Chelsea Legends match against Inter Forever, 18 May 2018.",
          credit: {
            author: "Chelsea Debs",
            license: "CC BY-SA 2.0",
            licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
            sourceUrl: "https://commons.wikimedia.org/wiki/File:Chelsea_Legends_1_Inter_Forever_4_(28453498678).jpg",
          },
        },
      },
      {
        heading: "Vialli takes over",
        paragraphs: [
          "Gullit was sacked on 12 February 1998, and Gianluca Vialli, then 33, became player-manager.",
          "Six weeks later Chelsea were back at Wembley against Middlesbrough, this time in the League Cup final. It was goalless after 90 minutes. Frank Sinclair and Di Matteo scored in extra time.",
        ],
      },
      {
        heading: "Stockholm, 13 May 1998",
        paragraphs: [
          "Zola started the Cup Winners' Cup final against Stuttgart on the bench at the Råsunda Stadium. He came on for Tore André Flo after about 70 minutes and, within seconds, ran onto a pass from Dennis Wise and scored with a half-volley.",
          "Dan Petrescu was sent off late, and Chelsea held on to win 1-0.",
        ],
      },
      {
        heading: "The shirts",
        paragraphs: [
          "The 1995-97 home is royal blue with a yellow-trimmed collar and Coors on the front. We have it plain or printed GULLIT 4. The yellow away from 1996-97 has sky blue stripes.",
          "The 1997-99 home brought in Autoglass, white panels under the arms and yellow and navy piping on the shoulders. It comes plain or printed ZOLA 25 or VIALLI 9, and there's a kids kit too.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who scored in the 1997 FA Cup final?",
        a: "Roberto Di Matteo after 43 seconds and Eddie Newton late on. Chelsea beat Middlesbrough 2-0 at Wembley on 17 May 1997.",
      },
      {
        q: "Who scored the winner in the 1998 Cup Winners' Cup final?",
        a: "Gianfranco Zola, within seconds of coming off the bench. Chelsea beat Stuttgart 1-0 in Stockholm on 13 May 1998.",
      },
      { q: "What number did Zola wear for Chelsea?", a: "25." },
      { q: "When did Vialli become Chelsea manager?", a: "In February 1998, as player-manager, after Ruud Gullit was sacked." },
    ],
    products: [
      "chelsea-1997-99-home-shirt-zola-25",
      "chelsea-1995-97-home-shirt-gullit-4",
      "chelsea-1997-99-home-shirt-vialli-9",
      "chelsea-1996-97-away-shirt",
      "chelsea-1997-99-home-shirt",
      "chelsea-1995-97-home-shirt",
      "chelsea-1995-97-home-shirt-vialli-9",
      "chelsea-1997-99-home-kids-kit",
    ],
    cta: { label: "Shop Chelsea shirts", href: "/clubs/chelsea" },
  },
  {
    slug: "real-madrid-centenary-shirt-zidane-hampden-2002",
    title: "Real Madrid 2001/02: The Centenary Shirt and Zidane's Volley at Hampden",
    seoTitle: "Real Madrid Centenary Shirt 2002: Zidane at Hampden",
    description:
      "A cup final lost on their 100th birthday, then Zidane's volley at Hampden Park for a ninth European Cup. The story of Real Madrid's 2001/02 centenary shirts.",
    category: "European & World Classics",
    datePublished: "2026-11-10",
    heroImage: "/images/blog/hampden-park-glasgow-2004.webp",
    heroAlt: "Hampden Park in Glasgow in 2004, seen from the road with the stadium sign in front",
    heroFit: "cover",
    heroCredit: {
      author: "T-Rence",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Hampden_Stadium.jpg",
    },
    intro:
      "Real Madrid turned 100 in the 2001/02 season, and the white centenary shirt they finished it in had no sponsor on the front. They lost a cup final on the birthday itself. Ten weeks later, in Glasgow, Zinedine Zidane scored one of the great Champions League goals in it.",
    sections: [
      {
        heading: "A birthday to forget",
        paragraphs: [
          "The club was founded on 6 March 1902. On 6 March 2002 Real played Deportivo La Coruña in the Copa del Rey final at the Bernabéu.",
          "Sergio and Diego Tristán put Deportivo 2-0 up, and Raúl's goal wasn't enough. The Spanish press called it the Centenariazo.",
        ],
      },
      {
        heading: "Glasgow, 15 May 2002",
        paragraphs: [
          "Zidane had joined from Juventus the summer before for a world-record fee. In the Champions League final against Bayer Leverkusen at Hampden Park, Raúl scored after eight minutes and Lúcio equalised six minutes later.",
          "Just before half-time Roberto Carlos sent a looping cross towards the edge of the box. Zidane met it on the volley with his left foot and it flew into the top corner.",
          "In the second half César went off injured, and 20-year-old Iker Casillas came on. He made a run of saves near the end, and Real held on to win 2-1. It was their ninth European Cup, La Novena.",
        ],
      },
      {
        heading: "Hampden had seen it before",
        paragraphs: [
          "Real had won a European Cup final at Hampden once already. In 1960 they beat Eintracht Frankfurt 7-3 in front of 127,621, with four goals from Ferenc Puskás and three from Alfredo Di Stéfano.",
        ],
      },
      {
        heading: "The centenary shirts",
        paragraphs: [
          "The home is all white with a polo collar and no sponsor on the front. The crest sits on the chest, with the centenary logo on the sleeve. Real wore it at Hampden.",
          "There's a black away with a polo collar and a purple third with a V-neck, both from the same 100th season. Sizes run S to 2XL.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who scored in the 2002 Champions League final?",
        a: "Raúl and Zinedine Zidane for Real Madrid, and Lúcio for Bayer Leverkusen. Real won 2-1 at Hampden Park on 15 May 2002.",
      },
      {
        q: "Who crossed the ball for Zidane's volley?",
        a: "Roberto Carlos, from the left. Zidane volleyed it in with his left foot just before half-time.",
      },
      { q: "When was Real Madrid's centenary?", a: "6 March 2002. The club was founded on 6 March 1902." },
      { q: "Did Real Madrid's centenary shirt have a sponsor?", a: "No. The white home shirt they wore at Hampden had no sponsor on the front." },
    ],
    products: [
      "real-madrid-2001-02-centenary-home-shirt",
      "real-madrid-2001-02-centenary-away-shirt",
      "real-madrid-2001-02-centenary-third-shirt",
      "real-madrid-2000-01-home-shirt",
      "real-madrid-2003-04-home-shirt",
    ],
    cta: { label: "Shop Real Madrid shirts", href: "/clubs/real-madrid" },
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}

/** Newest first. */
export function getPosts(): BlogPost[] {
  return [...POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

export function readingMinutes(post: BlogPost): number {
  const text = [post.intro, ...post.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])])].join(" ");
  return Math.max(2, Math.round(text.split(/\s+/).length / 200));
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-IE", { day: "numeric", month: "long", year: "numeric" });
}
