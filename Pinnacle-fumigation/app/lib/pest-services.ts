// Content for the pest-specific service pages (/bed-bug-treatment, /rodent-control, ...).
// Each page is rendered by app/components/PestServicePage.tsx.

export interface PestServiceItem {
  title: string;
  description: string;
}

export interface PestType {
  name: string;
  latin: string;
  description: string;
  image?: string;
}

export interface PestServiceFaq {
  question: string;
  answer: string;
}

export interface PestService {
  slug: string;
  /** Short name used in footers and cross-links. */
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  h1: string;
  eyebrow: string;
  intro: string;
  /** Optional: pages without a photo get a single-column hero. */
  heroImage?: { src: string; alt: string };
  /** Optional overrides for the small section labels. */
  labels?: { signs?: string; why?: string; premises?: string; types?: string };
  /** Set false for services the 3-month guarantee doesn't apply to. */
  showGuarantee?: boolean;
  signsHeading: string;
  signsIntro: string;
  signs: PestServiceItem[];
  whyHeading: string;
  why: string[];
  premises: string[];
  typesHeading: string;
  typesIntro: string;
  types: PestType[];
  processHeading: string;
  process: PestServiceItem[];
  prepHeading: string;
  prep: string[];
  preventionHeading: string;
  prevention: string[];
  related: { label: string; href: string }[];
  areasHeading: string;
  faqHeading: string;
  faqs: PestServiceFaq[];
  quoteHeading: string;
  quoteText: string;
}

export const PEST_SERVICES: PestService[] = [
  // ───────────────────────── BED BUGS ─────────────────────────
  {
    slug: "bed-bug-treatment",
    shortName: "Bed Bug Treatment",
    metaTitle: "Bed Bug Treatment & Fumigation",
    metaDescription:
      "Professional bed bug treatment in Gauteng, KwaZulu-Natal and the Western Cape. Certified technicians treat mattresses, beds, furniture and rooms to kill bed bugs and their eggs. Free quotes, 24/7.",
    serviceType: "Bed Bug Treatment",
    h1: "Bed Bug Treatment & Fumigation",
    eyebrow: "// Bed Bug Specialists",
    intro:
      "Itchy bites in a line, blood spots on your sheets, a sweet musty smell in the bedroom — bed bugs are one of the hardest pests to get rid of on your own. Our certified technicians find and treat bed bugs where they hide: mattress seams, bed frames, headboards, skirting boards and furniture, so you can sleep through the night again.",
    heroImage: { src: "/bedbug-2.jpeg", alt: "Bed bug on fabric — professional bed bug treatment" },
    signsHeading: "Signs You Have Bed Bugs",
    signsIntro:
      "Bed bugs hide during the day and feed at night, so most people notice the evidence before they see a bug. Look out for:",
    signs: [
      {
        title: "Bites in Lines or Clusters",
        description: "Itchy red welts, often in a row of three or four, on the arms, neck, shoulders and legs after sleeping.",
      },
      {
        title: "Blood Spots on Bedding",
        description: "Small rust-red stains on sheets and pillowcases from bugs that were crushed after feeding.",
      },
      {
        title: "Dark Faecal Spots",
        description: "Black, ink-like dots along mattress seams, the bed base, behind the headboard and on curtains.",
      },
      {
        title: "Shed Skins & Eggs",
        description: "Pale, empty skins and tiny white eggs (about 1 mm) in seams, cracks and furniture joints.",
      },
      {
        title: "Live Bugs",
        description: "Flat, reddish-brown insects about the size of an apple seed (4–5 mm) that swell and darken after feeding.",
      },
      {
        title: "A Musty, Sweet Odour",
        description: "Heavy infestations give off a distinctive smell from the bugs' scent glands, often noticeable in bedrooms.",
      },
    ],
    whyHeading: "Why Shop-Bought Sprays Don't Get Rid of Bed Bugs",
    why: [
      "Bed bugs spend most of their lives hidden in cracks no thicker than a bank card, and their eggs are protected by a shell that many shop-bought sprays can't get through. Spraying only the bugs you can see usually scatters the rest into other rooms, and the eggs hatch a week or two later to start the cycle again.",
      "Effective treatment means finding every hiding place, and using professional-grade products that keep working after application — so the young bugs that hatch from surviving eggs are killed too. That's exactly what our bed bug treatment is designed to do.",
      "Bed bugs are not a sign of a dirty home. They travel in luggage, second-hand furniture, public transport and on visitors' belongings, which is why hotels, lodges, student residences and rental flats are especially at risk.",
    ],
    premises: [
      "Homes & Flats",
      "Hotels & Lodges",
      "B&Bs & Guest Houses",
      "Student Residences",
      "Hostels",
      "Rental Properties",
      "Care Homes",
      "Offices",
    ],
    typesHeading: "The Bed Bug Life Cycle",
    typesIntro:
      "Understanding how bed bugs breed explains why shop-bought sprays rarely work — and why the eggs have to be dealt with too.",
    types: [
      {
        name: "Eggs",
        latin: "About 1 mm, pearly white",
        description:
          "Laid in batches in cracks and seams and glued in place. They hatch in roughly 6–10 days, which is why surviving eggs can restart an infestation after a single treatment.",
      },
      {
        name: "Nymphs",
        latin: "Five growth stages",
        description:
          "Young bed bugs are pale and almost see-through until they feed. Each one needs a blood meal before it can moult to the next stage.",
      },
      {
        name: "Adults",
        latin: "Cimex lectularius",
        description:
          "Reddish-brown, flat and about the size of an apple seed. A female can lay hundreds of eggs in her lifetime, and adults can survive for months without feeding.",
        image: "/bedbug.jpeg",
      },
    ],
    processHeading: "How Our Bed Bug Treatment Works",
    process: [
      {
        title: "Detailed Inspection",
        description:
          "We check beds, furniture, skirting boards, plug points and curtains to confirm it's bed bugs and map how far they've spread.",
      },
      {
        title: "Targeted Treatment",
        description:
          "Mattresses, bed bases, headboards, couches and cracks are treated with professional-grade products that keep working after application.",
      },
      {
        title: "Room-Wide Coverage",
        description:
          "Where needed, we treat the wider room — including fogging — to reach bugs hiding in walls, carpets and furniture voids.",
      },
      {
        title: "3-Month Guarantee",
        description:
          "Your treatment is covered by our 3-month guarantee. If bed bugs come back within 3 months, we'll return and re-treat at no extra cost.",
      },
    ],
    prepHeading: "How to Prepare for Bed Bug Treatment",
    prep: [
      "Strip all bedding, curtains and washable fabrics and wash them on the hottest setting the fabric allows, then tumble dry",
      "Bag clothes, soft toys and shoes from affected rooms in sealed plastic bags",
      "Vacuum mattresses, carpets and skirting boards, then seal and throw away the vacuum bag outside",
      "Pull beds and furniture away from the walls and clear the floor under the beds",
      "Don't move furniture or belongings to other rooms or homes — it spreads the infestation",
      "Keep children and pets out of treated rooms until your technician confirms it's safe",
    ],
    preventionHeading: "How to Stop Bed Bugs Coming Back",
    prevention: [
      "Check hotel beds and headboards before unpacking, and keep luggage on a rack — not on the bed",
      "Wash and tumble-dry clothes on hot after travelling",
      "Inspect second-hand beds, mattresses and couches carefully before bringing them home",
      "Use zip-up mattress covers so bugs can't hide in the seams",
      "Reduce clutter around beds to remove hiding spots",
      "Book an inspection at the first sign of bites — small infestations are quicker and cheaper to clear",
    ],
    related: [
      { label: "Bed Bugs: Signs, Causes and How to Get Rid of Them", href: "/blog/bed-bugs" },
      { label: "Fog Fumigation (ULV Fogging)", href: "/fog-fumigation" },
    ],
    areasHeading: "Bed Bug Treatment Near You",
    faqHeading: "Bed Bug Treatment FAQs",
    faqs: [
      {
        question: "How do I know if I have bed bugs?",
        answer:
          "The most common signs are itchy bites in lines or clusters after sleeping, small blood spots on your sheets, black dots along mattress seams and the bed frame, and pale shed skins. If you're not sure, send us a photo on WhatsApp or book an inspection and we'll confirm it.",
      },
      {
        question: "How long does bed bug treatment take?",
        answer:
          "The treatment itself usually takes one to three hours, depending on how many rooms are affected.",
      },
      {
        question: "Do I need to throw away my mattress?",
        answer:
          "Usually not. Mattresses and bed bases can be treated. We'll only suggest replacing one if it's badly torn or damaged, and we recommend a zip-up mattress cover afterwards.",
      },
      {
        question: "Can I sleep in my bed after treatment?",
        answer:
          "Yes — once your technician confirms the re-entry time and the room has been aired out. Sleeping in your own bed actually helps, because it draws any surviving bugs out across the treated surfaces.",
      },
      {
        question: "Why do I still get bites after the first treatment?",
        answer:
          "It's normal to notice some activity for a week or two while young bugs hatch from eggs and cross treated surfaces. If bites continue, let us know — your treatment is covered by our 3-month guarantee.",
      },
      {
        question: "Do you treat hotels, lodges and B&Bs?",
        answer:
          "Yes. We treat guest rooms quickly and discreetly, and can work around your bookings so rooms are back in use as soon as possible.",
      },
      {
        question: "Do you offer a guarantee?",
        answer:
          "Yes. All our services come with a 3-month guarantee. If the pests come back within 3 months of your treatment, contact us and we'll return and re-treat at no extra cost.",
      },
      {
        question: "How much does bed bug treatment cost?",
        answer:
          "The price depends on the number of rooms, the amount of furniture and how severe the infestation is. Contact us for a free, no-obligation quote.",
      },
    ],
    quoteHeading: "Book Bed Bug Treatment",
    quoteText:
      "Tell us where you've seen bites or bugs and one of our specialists will get back to you with a free, no-obligation quote. Discreet service for homes, rentals, hotels and lodges.",
  },

  // ───────────────────────── RODENTS ─────────────────────────
  {
    slug: "rodent-control",
    shortName: "Rodent & Rat Control",
    metaTitle: "Rodent & Rat Control",
    metaDescription:
      "Professional rodent and rat control for homes and businesses in Gauteng, KwaZulu-Natal and the Western Cape. Rats and mice removed with secure baiting, trapping and entry-point proofing. Free quotes, 24/7.",
    serviceType: "Rodent Control",
    h1: "Rodent & Rat Control",
    eyebrow: "// Rodent Specialists",
    intro:
      "Scratching in the ceiling at night, droppings in the kitchen cupboard, chewed wires in the roof — rats and mice breed fast and spread disease wherever they go. We remove rodents from homes, restaurants, warehouses and farms with secure baiting, trapping and proofing that stops them getting back in.",
    heroImage: { src: "/rats-2.jpeg", alt: "Rats in a building — professional rodent control" },
    signsHeading: "Signs of Rats & Mice",
    signsIntro:
      "Rodents are mostly active at night and avoid people, so you'll often find these signs long before you see one:",
    signs: [
      {
        title: "Droppings",
        description:
          "Dark, pellet-shaped droppings along walls, in cupboards and in roof spaces. Rat droppings are roughly 12–20 mm long; mouse droppings 3–6 mm.",
      },
      {
        title: "Noises at Night",
        description: "Scratching, scurrying or gnawing in ceilings, walls and under floors, usually after dark.",
      },
      {
        title: "Gnaw Marks",
        description: "Chewed food packaging, skirting boards, doors, electrical cables and plastic pipes.",
      },
      {
        title: "Grease Marks & Runways",
        description: "Dark smudges along walls, pipes and beams where rodents repeatedly brush past on the same route.",
      },
      {
        title: "Nests",
        description: "Shredded paper, fabric and insulation balled up in roof voids, behind appliances or in storerooms.",
      },
      {
        title: "Strong Ammonia Smell",
        description: "A sharp urine odour in enclosed spaces like ceilings, cupboards and pantries.",
      },
    ],
    whyHeading: "Why Rodents Need Professional Control",
    why: [
      "A single pair of mice can produce dozens of offspring in a few months, and rats are naturally wary of anything new — they quickly learn to avoid badly placed traps and baits. By the time you see a rat during the day, there are usually many more out of sight.",
      "Rats and mice contaminate food and surfaces with urine and droppings and can carry diseases such as leptospirosis and salmonella. Their constant gnawing damages electrical wiring — a common cause of electrical faults and fires — as well as pipes, insulation and stock.",
      "For restaurants, food factories and warehouses, a rodent problem can also mean failed health inspections and spoiled stock. Our technicians place bait and traps where rodents actually travel, and show you how to close the gaps they use to get inside.",
    ],
    premises: [
      "Homes & Complexes",
      "Restaurants & Kitchens",
      "Warehouses",
      "Food Factories",
      "Retail Stores",
      "Offices",
      "Schools",
      "Farms & Smallholdings",
    ],
    typesHeading: "Common Rodents in South Africa",
    typesIntro:
      "Identifying the species tells us where they nest, how they get in and where to place treatment for the fastest result.",
    types: [
      {
        name: "Brown (Norway) Rat",
        latin: "Rattus norvegicus",
        description:
          "A large, heavy-bodied burrower. Nests in drains, sewers, gardens and under buildings, and usually gets in through gaps at ground level.",
        image: "/rats.jpeg",
      },
      {
        name: "Roof (Black) Rat",
        latin: "Rattus rattus",
        description:
          "An agile climber that nests in ceilings, roof spaces and trees, travelling along cables, pipes and walls to get inside.",
        image: "/rat.jpeg",
      },
      {
        name: "House Mouse",
        latin: "Mus musculus",
        description:
          "Small enough to squeeze through a gap the width of a pen. Nests inside walls, cupboards and appliances close to food.",
      },
    ],
    processHeading: "How Our Rodent Control Works",
    process: [
      {
        title: "Inspection",
        description:
          "We find droppings, runways, nests and entry points to identify the species and understand how big the problem is.",
      },
      {
        title: "Secure Baiting & Trapping",
        description:
          "Tamper-resistant bait stations and traps are placed along active runways, out of reach of children and pets.",
      },
      {
        title: "Proofing",
        description:
          "We find the entry points — gaps under doors, around pipes, vents and roof eaves — and advise on sealing them so rodents can't get back in.",
      },
      {
        title: "3-Month Guarantee",
        description: "Your treatment is covered by our 3-month guarantee. If rodents come back within 3 months, we'll return and re-treat at no extra cost.",
      },
    ],
    prepHeading: "How to Prepare for Rodent Control",
    prep: [
      "Store food in sealed glass, metal or thick plastic containers",
      "Clear clutter from storerooms, garages and around roof hatches so we can get access",
      "Note where you've seen droppings, heard noises or found damage so we can target those areas",
      "Keep pets indoors or away from treated areas on the day of treatment",
      "Don't move or open bait stations once they've been placed",
      "Don't use your own poisons alongside ours — it can make rodents avoid the bait",
    ],
    preventionHeading: "How to Keep Rats & Mice Out",
    prevention: [
      "Seal gaps around pipes, cables and under doors — a mouse can get through a gap of about 6 mm",
      "Keep bins closed and remove rubbish regularly",
      "Don't leave pet food or bird seed out overnight",
      "Cut back trees and creepers that touch the roof",
      "Fit fine mesh over air vents and drain openings",
      "Keep compost heaps and wood piles away from the house",
    ],
    related: [
      { label: "How to Get Rid of Rats and Mice: Signs, Risks and Removal", href: "/blog/how-to-get-rid-of-rodents" },
    ],
    areasHeading: "Rodent & Rat Control Near You",
    faqHeading: "Rodent & Rat Control FAQs",
    faqs: [
      {
        question: "How do I know if I have rats or mice?",
        answer:
          "Droppings are the easiest clue: rat droppings are roughly 12–20 mm long, while mouse droppings are only 3–6 mm. Noises in the roof at night usually point to roof rats, while burrows in the garden and activity at ground level suggest brown rats. Our technician will confirm the species during the inspection.",
      },
      {
        question: "Is rodent control safe for my children and pets?",
        answer:
          "Yes. We use locked, tamper-resistant bait stations placed where rodents travel and where children and pets can't get to the bait. Your technician will explain where everything has been placed.",
      },
      {
        question: "How long does it take to get rid of rats?",
        answer:
          "Most homes see a big drop in activity within one to three weeks, but large or long-standing infestations can take longer. Sealing entry points is what stops new rodents moving in afterwards.",
      },
      {
        question: "What if a rat dies in my ceiling?",
        answer:
          "It can happen, especially with roof rats. Contact us and we'll advise on removing it and dealing with any smell. Proper bait placement and proofing help reduce the chances.",
      },
      {
        question: "Do you do rodent control for restaurants and warehouses?",
        answer:
          "Yes. We treat restaurants, food factories, warehouses, shops and offices, and can schedule visits after hours to avoid disrupting your business.",
      },
      {
        question: "Will the rats come back after treatment?",
        answer:
          "Not if the entry points are closed and food sources are removed. We'll show you where rodents are getting in and what to seal, and your treatment is covered by our 3-month guarantee.",
      },
      {
        question: "Do you offer a guarantee?",
        answer:
          "Yes. All our services come with a 3-month guarantee. If the pests come back within 3 months of your treatment, contact us and we'll return and re-treat at no extra cost.",
      },
      {
        question: "How much does rodent control cost?",
        answer:
          "The price depends on the size of the property, the species and how severe the infestation is. Contact us for a free, no-obligation quote.",
      },
    ],
    quoteHeading: "Book Rodent & Rat Control",
    quoteText:
      "Tell us what you've seen or heard and one of our specialists will get back to you with a free, no-obligation quote for your home or business.",
  },

  // ───────────────────────── COCKROACHES ─────────────────────────
  {
    slug: "cockroach-control",
    shortName: "Cockroach Control",
    metaTitle: "Cockroach Control & Fumigation",
    metaDescription:
      "Professional cockroach control in Gauteng, KwaZulu-Natal and the Western Cape. German and American cockroaches eliminated with gel baiting, residual treatments and fogging for homes, flats and restaurants. Free quotes, 24/7.",
    serviceType: "Cockroach Control",
    h1: "Cockroach Control & Fumigation",
    eyebrow: "// Cockroach Specialists",
    intro:
      "Cockroaches are one of South Africa's most common household pests — and one of the hardest to get rid of with a can of spray. We target them where they breed: behind fridges and stoves, inside cupboard hinges, under sinks and in drains, using gel baits, residual treatments and fogging that wipe out the colony, not just the roaches you can see.",
    heroImage: { src: "/cockroaches.jpeg", alt: "Cockroaches in a kitchen — professional cockroach control" },
    signsHeading: "Signs of a Cockroach Infestation",
    signsIntro: "For every cockroach you see, there are usually many more hiding nearby. Watch for:",
    signs: [
      {
        title: "Roaches at Night",
        description: "Cockroaches scattering when you switch on the kitchen light is a sign of a much larger hidden population.",
      },
      {
        title: "Droppings",
        description: "Pepper-like specks or small dark smears in cupboards, drawers and around appliances.",
      },
      {
        title: "Egg Cases",
        description: "Brown, purse-shaped capsules behind furniture, in cupboard corners and under appliances.",
      },
      {
        title: "Shed Skins",
        description: "Light-brown moulted skins near hiding places as young roaches grow.",
      },
      {
        title: "Musty Odour",
        description: "An oily, unpleasant smell in kitchens and storerooms with heavy infestations.",
      },
      {
        title: "Smear Marks",
        description: "Dark, irregular marks along walls, cupboards and surfaces where roaches travel.",
      },
    ],
    whyHeading: "Why Cockroaches Keep Coming Back",
    why: [
      "German cockroaches breed faster than almost any other household pest. A single egg case holds around 30–40 eggs, so a few roaches can become thousands within months. Spraying the ones you see kills a fraction of the population, while the rest — and their eggs — survive in cracks you can't reach.",
      "Cockroaches carry bacteria such as salmonella and E. coli onto food and surfaces, and their droppings and shed skins can trigger asthma and allergies, especially in children.",
      "Professional treatment combines gel baits that roaches carry back to the nest with residual products that keep working in the cracks and voids they hide in — reaching the whole colony, not just the roaches you see.",
    ],
    premises: [
      "Homes & Flats",
      "Complexes & Estates",
      "Restaurants & Takeaways",
      "Commercial Kitchens",
      "Hotels & Lodges",
      "Hospitals & Clinics",
      "Schools & Hostels",
      "Food Factories",
    ],
    typesHeading: "Cockroach Species We Treat",
    typesIntro:
      "Different species live in different places and need different treatment — identifying them is the first step.",
    types: [
      {
        name: "German Cockroach",
        latin: "Blattella germanica",
        description:
          "Small (12–15 mm) and light brown with two dark stripes behind the head. The main kitchen pest in homes, flats and restaurants.",
        image: "/single-cockroach.jpeg",
      },
      {
        name: "American Cockroach",
        latin: "Periplaneta americana",
        description:
          "Large (35–40 mm) and reddish-brown. Lives in drains, sewers and basements, and is especially common in warm coastal areas like Durban.",
      },
      {
        name: "Oriental Cockroach",
        latin: "Blatta orientalis",
        description:
          "Dark, almost black and slow-moving. Prefers cool, damp places such as drains, under floors and around leaking pipes.",
      },
      {
        name: "Brown-Banded Cockroach",
        latin: "Supella longipalpa",
        description:
          "Small, with light bands across its body. Unlike German roaches, it hides in warm, dry spots such as appliances, ceilings and furniture.",
      },
    ],
    processHeading: "How Our Cockroach Treatment Works",
    process: [
      {
        title: "Inspection",
        description: "We find where the roaches are hiding and breeding and identify the species.",
      },
      {
        title: "Gel Baiting",
        description:
          "Professional gel bait is placed in cracks, hinges and behind appliances. Roaches carry it back to the colony, killing others that feed on it.",
      },
      {
        title: "Residual Treatment & Fogging",
        description:
          "Residual products are applied to runways and voids, and fogging is used for heavy infestations to reach ceilings and hidden spaces.",
      },
      {
        title: "3-Month Guarantee",
        description: "Your treatment is covered by our 3-month guarantee. If cockroaches come back within 3 months, we'll return and re-treat at no extra cost.",
      },
    ],
    prepHeading: "How to Prepare for Cockroach Treatment",
    prep: [
      "Empty kitchen cupboards and drawers and store food in sealed containers",
      "Clean surfaces and remove grease, crumbs and food spills",
      "Pull the fridge and stove away from the wall if you can",
      "Remove pets, and cover or remove fish tanks",
      "Don't spray your own insecticides before or after treatment — it can stop roaches eating the gel bait",
      "Avoid washing the treated cracks and gel placements for a few weeks",
    ],
    preventionHeading: "How to Keep Cockroaches Away",
    prevention: [
      "Don't leave dirty dishes or food out overnight",
      "Keep bins sealed and empty them every day",
      "Fix leaking taps and pipes — cockroaches need water to survive",
      "Seal cracks around skirting boards, pipes and cupboards",
      "Check deliveries, cardboard boxes and second-hand appliances before bringing them inside",
      "Restaurants and food businesses should book regular preventive treatments",
    ],
    related: [
      { label: "How to Get Rid of Cockroaches: A Complete Guide", href: "/blog/how-to-get-rid-of-cockroaches" },
      { label: "Cockroach Species Guide: Common Types in South Africa", href: "/blog/cockroach-species" },
      { label: "Fog Fumigation (ULV Fogging)", href: "/fog-fumigation" },
    ],
    areasHeading: "Cockroach Control Near You",
    faqHeading: "Cockroach Control FAQs",
    faqs: [
      {
        question: "Why do I see more cockroaches after treatment?",
        answer:
          "It's normal to see more roaches for a few days as the treatment drives them out of hiding. Activity should drop sharply within about two weeks. If it doesn't, let us know — your treatment is covered by our 3-month guarantee.",
      },
      {
        question: "Is cockroach treatment safe for children and pets?",
        answer:
          "Yes. Gel baits are placed inside cracks, hinges and behind appliances where children and pets can't reach them. For spraying or fogging, everyone leaves for a few hours and returns once your technician confirms it's safe.",
      },
      {
        question: "Do I need to leave my home during treatment?",
        answer:
          "For gel baiting alone, usually not. If we're also spraying or fogging, you'll need to leave for a few hours — your technician will give you the exact re-entry time.",
      },
      {
        question: "How long does cockroach treatment take?",
        answer:
          "Most homes and flats take one to two hours. Larger properties, restaurants and heavy infestations can take longer.",
      },
      {
        question: "Can you treat my restaurant without closing?",
        answer:
          "Yes. We can schedule treatments after hours or on quiet days so there's minimal disruption to your business.",
      },
      {
        question: "Do you offer a guarantee?",
        answer:
          "Yes. All our services come with a 3-month guarantee. If the pests come back within 3 months of your treatment, contact us and we'll return and re-treat at no extra cost.",
      },
      {
        question: "How much does cockroach control cost?",
        answer:
          "The price depends on the size of the property and how severe the infestation is. Contact us for a free, no-obligation quote.",
      },
    ],
    quoteHeading: "Book Cockroach Control",
    quoteText:
      "Tell us where you're seeing cockroaches and one of our specialists will get back to you with a free, no-obligation quote for your home, flat or business.",
  },

  // ───────────────────────── TERMITES & OTHER PESTS ─────────────────────────
  {
    slug: "termite-and-pest-control",
    shortName: "Termite & General Pest Control",
    metaTitle: "Termite, Fishmoth & General Pest Control",
    metaDescription:
      "Termite treatment, fishmoth (silverfish) control and treatment for ants, fleas, ticks, spiders, flies and beetles across Gauteng, KwaZulu-Natal and the Western Cape. Certified technicians, free quotes, 24/7.",
    serviceType: "Termite and General Pest Control",
    h1: "Termite, Fishmoth & General Pest Control",
    eyebrow: "// Every Pest Covered",
    intro:
      "Not every pest problem is cockroaches or rats. Termites quietly eat through timber and lawns, fishmoths chew through books and clothes, and ants, fleas, ticks and spiders can make any home or workplace uncomfortable. We identify the pest, find the source and treat it with the right method for the job.",
    heroImage: { src: "/termites.jpeg", alt: "Termites damaging timber — professional termite treatment" },
    signsHeading: "Signs You Need Pest Control",
    signsIntro: "Each pest leaves its own clues. These are the ones we're called out for most often:",
    signs: [
      {
        title: "Mud Tubes or Bare Lawn Patches",
        description:
          "Pencil-width mud tunnels on walls and foundations, or dry, bare patches in the lawn, usually point to termites.",
      },
      {
        title: "Hollow-Sounding Timber",
        description: "Skirting boards, door frames or roof timbers that sound hollow or crumble when you press them.",
      },
      {
        title: "Holes in Paper & Fabric",
        description: "Irregular holes and yellowish marks on books, wallpaper, clothes and boxes — a classic fishmoth sign.",
      },
      {
        title: "Ant Trails",
        description: "Lines of ants in the kitchen, along walls, or coming up through cracks in paving.",
      },
      {
        title: "Bites on People or Pets",
        description: "Itchy bites around the ankles, or pets scratching constantly, can mean fleas or ticks.",
      },
      {
        title: "Webs & Swarms",
        description: "Webs in corners and eaves, or swarms of winged insects appearing after rain.",
      },
    ],
    whyHeading: "The Right Treatment for Every Pest",
    why: [
      "Different pests need different treatments. Termites call for soil and timber treatments that reach the colony, fishmoths need treatment in dark, damp voids, and fleas need your home and your pets treated at the same time. Using the wrong product wastes money and lets the problem spread.",
      "Termites are among the most costly pests in South Africa because they work out of sight — by the time damage is visible, they may have been feeding for months. Harvester termites can strip a lawn in a season, while subterranean termites attack timber in roofs, floors and door frames.",
      "Our technicians identify the pest first, then treat the source — not just the insects you can see.",
    ],
    premises: [
      "Homes & Gardens",
      "Complexes & Estates",
      "Offices",
      "Schools & Churches",
      "Libraries & Archives",
      "Warehouses",
      "Hotels & Lodges",
      "Farms",
    ],
    typesHeading: "Pests We Treat",
    typesIntro: "From the garden to the roof, these are the pests we treat most often:",
    types: [
      {
        name: "Termites",
        latin: "Infraorder Isoptera",
        description:
          "Subterranean and harvester termites damage timber, roofs and lawns. We treat the soil, timber and nests to protect your property.",
        image: "/termites.jpeg",
      },
      {
        name: "Fishmoths (Silverfish)",
        latin: "Lepisma saccharinum",
        description:
          "Silver, carrot-shaped insects that feed on paper, glue, starch and fabric in damp, dark spaces like cupboards and bookshelves.",
        image: "/silverfish.jpeg",
      },
      {
        name: "Ants",
        latin: "Family Formicidae",
        description:
          "Trail into kitchens and pantries and nest in walls and paving. We treat the colony, not just the trail.",
        image: "/ants.jpeg",
      },
      {
        name: "Ticks",
        latin: "Order Ixodida",
        description:
          "Attach to pets and people and can carry tick bite fever. We treat gardens, kennels and pet resting areas.",
        image: "/ticks.jpeg",
      },
      {
        name: "Spiders",
        latin: "Order Araneae",
        description: "Build webs in corners, eaves, garages and outbuildings. We treat the places they hide and breed.",
        image: "/spider.jpeg",
      },
      {
        name: "Fleas",
        latin: "Order Siphonaptera",
        description:
          "Breed in carpets, bedding and pet areas. Best treated at the same time as your pets get a vet-recommended treatment.",
      },
      {
        name: "Flies",
        latin: "Order Diptera",
        description:
          "Breed in rubbish and spread bacteria onto food. Fogging combined with removing breeding sources brings them under control.",
      },
      {
        name: "Beetles & Pantry Pests",
        latin: "Carpet beetles, weevils & moths",
        description: "Damage carpets, clothes and stored food such as flour, rice and cereal.",
      },
    ],
    processHeading: "How Our Pest Control Works",
    process: [
      {
        title: "Identification",
        description: "We identify the exact pest and find where it is nesting or breeding.",
      },
      {
        title: "Tailored Treatment Plan",
        description:
          "We choose the right method — soil or timber treatment, residual spray, dusting, baiting or fogging.",
      },
      {
        title: "Treatment",
        description: "Certified technicians apply registered products safely, focusing on nests and hiding places.",
      },
      {
        title: "3-Month Guarantee",
        description: "Your treatment is covered by our 3-month guarantee. If the pest comes back within 3 months, we'll return and re-treat at no extra cost.",
      },
    ],
    prepHeading: "How to Prepare for Treatment",
    prep: [
      "Tell us what you've seen, where and when — photos sent on WhatsApp help a lot",
      "Clear access to affected areas, including roof hatches, cupboards and garden edges",
      "Remove pets and cover fish tanks before treatment",
      "For fleas, wash pet bedding, vacuum thoroughly and treat your pets with a vet-recommended product on the same day",
      "Store food and utensils away from areas being treated",
      "Keep children and pets off treated surfaces until they're dry",
    ],
    preventionHeading: "How to Prevent Pests",
    prevention: [
      "Fix leaks and reduce damp — fishmoths and termites thrive in moisture",
      "Keep wood, cardboard and building rubble away from your foundations",
      "Store books, papers and clothes in dry, sealed containers",
      "Keep the kitchen clean and food sealed to avoid ants and pantry pests",
      "Treat pets regularly for fleas and ticks",
      "Book a termite inspection every year, especially for older homes with lots of timber",
    ],
    related: [
      { label: "Signs of Termites and How to Protect Your Property", href: "/blog/signs-of-termites" },
      { label: "How to Get Rid of Ants: Causes, Prevention and Treatment", href: "/blog/how-to-get-rid-of-ants" },
      { label: "How to Get Rid of Flies in Your Home or Business", href: "/blog/how-to-get-rid-of-flies" },
      { label: "Fog Fumigation (ULV Fogging)", href: "/fog-fumigation" },
    ],
    areasHeading: "Termite & Pest Control Near You",
    faqHeading: "Termite & Pest Control FAQs",
    faqs: [
      {
        question: "What are fishmoths?",
        answer:
          "Fishmoth is the South African name for silverfish — small, silver, wingless insects that live in damp, dark places and feed on paper, glue, starch and fabric. They're harmless to people but damage books, documents, wallpaper and clothes.",
      },
      {
        question: "How do I know if I have termites?",
        answer:
          "Look for pencil-width mud tubes on walls or foundations, timber that sounds hollow or crumbles, small holes in skirting boards, swarms of winged insects after rain, and bare patches in the lawn. If you spot any of these, book an inspection — termite damage gets more expensive the longer it's left.",
      },
      {
        question: "Do you treat termites in lawns?",
        answer:
          "Yes. Harvester termites are a common cause of bare patches in lawns, especially in Gauteng. We treat the affected areas and nests to protect your garden.",
      },
      {
        question: "How do I get rid of fleas in my house?",
        answer:
          "Fleas have to be treated in your home and on your pets at the same time, otherwise they simply reinfest. We treat carpets, furniture and pet areas, and recommend your pets get a vet-approved flea treatment on the same day.",
      },
      {
        question: "Are your treatments safe for children and pets?",
        answer:
          "Yes, when the preparation and re-entry instructions are followed. Children and pets stay away from treated areas until they're dry or until your technician confirms it's safe.",
      },
      {
        question: "Can you treat several pests in one visit?",
        answer:
          "Often, yes. Tell us everything you've noticed when you book, and we'll plan a treatment that covers all of it.",
      },
      {
        question: "Do you offer a guarantee?",
        answer:
          "Yes. All our services come with a 3-month guarantee. If the pests come back within 3 months of your treatment, contact us and we'll return and re-treat at no extra cost.",
      },
      {
        question: "How much does pest control cost?",
        answer:
          "The price depends on the pest, the size of the property and how severe the problem is. Contact us for a free, no-obligation quote.",
      },
    ],
    quoteHeading: "Book Pest Control",
    quoteText:
      "Tell us which pest you're dealing with — termites, fishmoths, ants, fleas, ticks or anything else — and one of our specialists will get back to you with a free, no-obligation quote.",
  },
  // ───────────────────────── SANITISING & DISINFECTION ─────────────────────────
  {
    slug: "sanitising-and-disinfection",
    shortName: "Sanitising & Disinfection",
    metaTitle: "Sanitising & Disinfection Services",
    metaDescription:
      "Professional sanitising and disinfection for warehouses, offices, buses, taxis, schools, clinics and homes across Gauteng, KwaZulu-Natal and the Western Cape. Fogging and surface disinfection that reaches every corner. Free quotes, 24/7.",
    serviceType: "Sanitising and Disinfection",
    h1: "Sanitising & Disinfection Services",
    eyebrow: "// Hygiene Specialists",
    intro:
      "Germs build up fast wherever people work, travel and gather. We sanitise and disinfect warehouses, offices, buses, taxis, schools, clinics, gyms and homes using fogging and targeted surface treatment — reaching every corner, ceiling and high-touch surface so your staff, passengers and customers stay healthy.",
    // Stock photo: Pexels photo 4176412 (Pexels licence, free commercial use, no attribution required)
    heroImage: {
      src: "/sanitising-fogging.jpg",
      alt: "Technician in protective suit fogging a room with disinfectant",
    },
    labels: {
      signs: "// When to Sanitise",
      why: "// Why Professional Sanitising",
      premises: "We sanitise —",
      types: "// Spaces We Cover",
    },
    showGuarantee: false,
    signsHeading: "When You Need Professional Sanitising",
    signsIntro:
      "Regular cleaning removes dirt, but it doesn't always kill the germs left behind. Book a professional sanitise when:",
    signs: [
      {
        title: "After an Illness Outbreak",
        description:
          "Flu, stomach bugs or other infections spreading through your office, school or household.",
      },
      {
        title: "Before Reopening or Moving In",
        description:
          "Before staff return to a closed building, or before you move into a new home, office or warehouse.",
      },
      {
        title: "High-Traffic Spaces",
        description:
          "Reception areas, bathrooms, canteens and shared workstations used by many people every day.",
      },
      {
        title: "Passenger Vehicles",
        description:
          "Buses, taxis, shuttles and company vehicles where passengers share seats, rails and handles.",
      },
      {
        title: "Food & Health Settings",
        description:
          "Kitchens, food storage, clinics and care homes where hygiene standards are critical.",
      },
      {
        title: "After Pest Activity or Flooding",
        description:
          "Areas contaminated by rodent droppings, cockroaches, sewage or water damage.",
      },
    ],
    whyHeading: "Why Choose Professional Sanitising",
    why: [
      "Wiping down desks and counters with household products misses most of the places germs collect — door handles, light switches, railings, keyboards, air vents and the undersides of furniture. Our fogging equipment turns disinfectant into a fine mist that settles on every exposed surface, including the ones nobody thinks to clean.",
      "For large spaces like warehouses, factories and halls, fogging treats the whole area quickly and evenly, so there's minimal downtime for your business. For buses and taxis, we can sanitise between shifts so vehicles are back on the road fast.",
      "Our technicians use professional-grade disinfectants and the right protective equipment, apply them at the correct strength, and tell you exactly when the space is safe to use again.",
    ],
    premises: [
      "Warehouses",
      "Factories",
      "Offices",
      "Buses & Taxis",
      "Cars & Fleets",
      "Schools & Crèches",
      "Clinics & Care Homes",
      "Gyms",
      "Restaurants",
      "Churches & Halls",
      "Hotels & Lodges",
      "Homes",
    ],
    typesHeading: "Spaces We Sanitise",
    typesIntro:
      "Every space is different. We adapt the method and products to the size of the area and how it's used.",
    // Card photos are free-licence stock (Unsplash licence; no attribution required):
    // warehouse hnMqVv0EkRc, office -9gPKrsbGmc, bus XDNFaJ2Azls, car MGpK46hHkas,
    // classroom PDRFeeDniCk, clinic TpNA_02AzXY, gym fqMu99l8sqo, home RRet2T_Ct90
    types: [
      {
        name: "Warehouses & Factories",
        latin: "Large-area fogging",
        description:
          "Fogging treats racking, loading bays, floors and ceilings across large spaces quickly, with minimal disruption to operations.",
        image: "/sanitising/warehouse.jpg",
      },
      {
        name: "Offices",
        latin: "Fogging & high-touch surfaces",
        description:
          "Desks, keyboards, phones, boardrooms, kitchens and bathrooms — done after hours or over weekends so work isn't interrupted.",
        image: "/sanitising/office.jpg",
      },
      {
        name: "Buses & Taxis",
        latin: "Passenger vehicles",
        description:
          "Seats, rails, handles, windows and floors in buses, minibus taxis and shuttles, sanitised between shifts or at your depot.",
        image: "/sanitising/bus.jpg",
      },
      {
        name: "Cars & Company Vehicles",
        latin: "Vehicle interiors",
        description:
          "Steering wheels, door handles, seats, dashboards and air vents in private cars, rentals and company fleets.",
        image: "/sanitising/car.jpg",
      },
      {
        name: "Schools & Crèches",
        latin: "Classrooms & shared areas",
        description:
          "Classrooms, toilets, dining halls and play areas sanitised during holidays, weekends or after an outbreak.",
        image: "/sanitising/classroom.jpg",
      },
      {
        name: "Clinics & Care Homes",
        latin: "Health-care settings",
        description:
          "Waiting rooms, consulting rooms and resident areas where vulnerable people need extra protection.",
        image: "/sanitising/clinic.jpg",
      },
      {
        name: "Gyms & Sports Facilities",
        latin: "Equipment & change rooms",
        description:
          "Equipment, mats, change rooms and showers where sweat and shared surfaces spread germs quickly.",
        image: "/sanitising/gym.jpg",
      },
      {
        name: "Homes",
        latin: "Whole-home sanitising",
        description:
          "After illness in the household, before a new baby arrives, or before moving into a new home.",
        image: "/sanitising/home.jpg",
      },
    ],
    processHeading: "How Our Sanitising Service Works",
    process: [
      {
        title: "Site Assessment",
        description:
          "We look at the size and layout of the space, how it's used and any sensitive areas or equipment.",
      },
      {
        title: "Preparation",
        description:
          "Food, documents and sensitive electronics are covered or put away, and the area is cleared of people.",
      },
      {
        title: "Disinfection",
        description:
          "We fog the whole area and treat high-touch surfaces such as handles, switches, rails and counters directly.",
      },
      {
        title: "Safe Re-Entry",
        description:
          "We tell you when the space is safe to use again, and can book regular sanitising visits if you need them.",
      },
    ],
    prepHeading: "How to Prepare for Sanitising",
    prep: [
      "Do a normal clean first — disinfectant works best on surfaces that are free of dust and dirt",
      "Put away or cover food, drinks and dishes",
      "Cover or switch off sensitive electronics, and put away loose paperwork",
      "Switch off fans and air-conditioning during the treatment",
      "Make sure staff, passengers or residents have left the area",
      "For vehicles, remove personal items and rubbish before we arrive",
    ],
    preventionHeading: "Keeping Your Space Hygienic",
    prevention: [
      "Wipe down high-touch surfaces like handles, switches and rails every day",
      "Provide hand sanitiser at entrances, lifts and reception areas",
      "Keep bathrooms stocked with soap and paper towels",
      "Open windows and keep air moving where you can",
      "Ask staff to stay home when they're sick",
      "Book regular professional sanitising for busy workplaces and vehicles",
    ],
    related: [
      { label: "Fog Fumigation (ULV Fogging)", href: "/fog-fumigation" },
      { label: "Cockroach Control & Fumigation", href: "/cockroach-control" },
      { label: "Rodent & Rat Control", href: "/rodent-control" },
    ],
    areasHeading: "Sanitising Services Near You",
    faqHeading: "Sanitising & Disinfection FAQs",
    faqs: [
      {
        question: "What's the difference between cleaning, sanitising and disinfecting?",
        answer:
          "Cleaning removes dirt and dust. Sanitising reduces the number of germs on surfaces to a safer level, and disinfecting uses stronger products to kill most germs on the surfaces it reaches. Our service combines fogging with direct treatment of high-touch surfaces.",
      },
      {
        question: "Is sanitising safe for staff, passengers and pets?",
        answer:
          "Yes, when the instructions are followed. People and pets stay out of the area during treatment, and we tell you when it's safe to return.",
      },
      {
        question: "How long does it take?",
        answer:
          "A taxi or small office can take under an hour, while a large warehouse or school can take several hours. We'll give you a time estimate with your quote.",
      },
      {
        question: "Can you sanitise buses and taxis?",
        answer:
          "Yes. We sanitise buses, minibus taxis, shuttles and company vehicles, and can work between shifts or at your depot so vehicles are back in service quickly.",
      },
      {
        question: "Will sanitising damage electronics or documents?",
        answer:
          "We ask you to cover or put away sensitive electronics and paperwork before treatment, and our technicians take care around equipment.",
      },
      {
        question: "Can you sanitise after hours?",
        answer:
          "Yes. We're available 24/7 and can schedule sanitising at night, on weekends or during holidays to avoid disrupting your business.",
      },
      {
        question: "How much does sanitising cost?",
        answer:
          "The price depends on the size of the space or the number of vehicles, and how often you need it. Contact us for a free, no-obligation quote.",
      },
    ],
    quoteHeading: "Book Sanitising & Disinfection",
    quoteText:
      "Tell us what you need sanitised — a warehouse, office, school, fleet of vehicles or your home — and one of our specialists will get back to you with a free, no-obligation quote.",
  },
];

export function getPestService(slug: string): PestService {
  const service = PEST_SERVICES.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown pest service "${slug}"`);
  return service;
}

/** Every service page, for footers and cross-links. */
export const SERVICE_PAGE_LINKS = [
  ...PEST_SERVICES.map((s) => ({ label: s.shortName, href: `/${s.slug}` })),
  { label: "Fog Fumigation", href: "/fog-fumigation" },
];
