/* Beyond Brisbane 2027 — Interactive Master Itinerary & Cost Breakdown */
(() => {
  'use strict';

  const IMG = {
    brisbane: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Brisbane_River_and_skyline_from_South_Bank_Brisbane_IMGP6207.jpg/1280px-Brisbane_River_and_skyline_from_South_Bank_Brisbane_IMGP6207.jpg',
    koala: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Australia_Cairns_Koala.jpg',
    sydneyHero: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1400&q=82',
    opera: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Sydney_%28AU%29%2C_Opera_House_--_2019_--_3054.jpg/1280px-Sydney_%28AU%29%2C_Opera_House_--_2019_--_3054.jpg',
    bridgeNight: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Sydney_Harbour_Bridge_night.jpg/1280px-Sydney_Harbour_Bridge_night.jpg',
    bondi: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Sydney_%28AU%29%2C_Bondi_Beach_--_2019_--_2349.jpg/1280px-Sydney_%28AU%29%2C_Bondi_Beach_--_2019_--_2349.jpg',
    blueMtns: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Blue_Mountains_National_Park_%28AU%29%2C_Three_Sisters_--_2019_--_1987-9.jpg/1280px-Blue_Mountains_National_Park_%28AU%29%2C_Three_Sisters_--_2019_--_1987-9.jpg',
    yasur: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Lava_trails_at_Mount_Yasur_Volcano%2C_Tanna%2C_Vanuatu_%2849181693888%29.jpg/1280px-Lava_trails_at_Mount_Yasur_Volcano%2C_Tanna%2C_Vanuatu_%2849181693888%29.jpg',
    vanuatuFalls: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Siri_Falls_Gaua_Vanuatu.jpg/1280px-Siri_Falls_Gaua_Vanuatu.jpg',
    hideaway: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Hideaway_Island%2C_Vanuatu%2C_31_May_2006_-_Flickr_-_PhillipC.jpg/1280px-Hideaway_Island%2C_Vanuatu%2C_31_May_2006_-_Flickr_-_PhillipC.jpg',
    beachcomber: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Beachcomber_Island%2C_Fiji_%282719625702%29.jpg/1280px-Beachcomber_Island%2C_Fiji_%282719625702%29.jpg',
    castaway: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Monuriki_06.JPG/1280px-Monuriki_06.JPG',
    yasawa: 'https://upload.wikimedia.org/wikipedia/commons/3/39/Fiji%2C_Yasawa_Islands.jpg',
    fijiLagoon: 'https://images.unsplash.com/photo-1730946450247-a09fa58fee94?auto=format&fit=crop&w=1200&q=82'
  };

  const VIDEOS_BY_MODE = {
    vf: [
      {
        id: '4d9NGrRYL7M',
        badge: 'VANUATU · DAY 18 SIGNATURE',
        title: 'Mount Yasur Volcano Erupting at Night',
        desc: 'Stand on the rim of one of Earth’s most accessible active volcanoes on Tanna Island as glowing lava bombs explode into the night sky.'
      },
      {
        id: '1CcMc0A_7rY',
        badge: 'FIJI · DAYS 21–23',
        title: 'Fiji Islands: Turquoise Lagoons & Coral Reefs',
        desc: 'Beachcomber/Bounty Island overnight, Cast Away Island (Modriki) sailing, Yanuya Village kava ceremony, and Sabeto volcanic mud pools.'
      }
    ],
    vf_yasawa: [
      {
        id: '1CcMc0A_7rY',
        badge: 'FIJI YASAWAS · PEAK JULY MANTA SEASON',
        title: 'Snorkeling with Wild Manta Rays — Yasawa Islands, Fiji',
        desc: 'Ride the Yasawa Flyer to Barefoot Kuata (reef shark snorkel) and Barefoot Manta (Drawaqa channel manta ray swim) in peak July season!'
      },
      {
        id: '4d9NGrRYL7M',
        badge: 'VANUATU · DAY 18 SIGNATURE',
        title: 'Mount Yasur Volcano Erupting at Night',
        desc: 'Stand on the crater rim on Tanna Island watching Strombolian lava eruptions light up the dark sky.'
      }
    ],
    vu: [
      {
        id: '4d9NGrRYL7M',
        badge: 'TANNA · DAY 18 SIGNATURE',
        title: 'Mount Yasur Volcano Erupting at Night',
        desc: 'Stand on the rim of Mount Yasur on Tanna Island as glowing lava bombs explode overhead with chest-thumping shockwaves.'
      },
      {
        id: 'B8wsmZ4NOjE',
        badge: 'VANUATU · RING OF FIRE',
        title: 'Yasur Volcano Strombolian Eruptions & Tanna Island',
        desc: 'Two unhurried nights on Tanna give you time for Yakel Kastom Village, Mount Yasur, AND swimming into Tanna’s hidden Blue Cave!'
      }
    ]
  };

  // Days 1–16 are shared across all options (Leg 1: Australia)
  const DAYS_AUSTRALIA = [
    {
      day: 1, date: 'Fri, Jun 25', leg: 'brisbane', legLabel: 'LEG 1 · TRANSIT',
      title: 'Depart New York for Australia',
      summary: 'Evening departure from Newark (EWR) on AA/Qantas (1st checked bag 32 kg free) or Air Canada via Vancouver for Vanuatu-Only.',
      tags: ['EWR → DFW → SYD → BNE', '1st Bag Free'],
      hours: [
        ['2:30 PM', 'Arrive Newark (EWR). Check in for <strong>AA 1878 / QF 8 / QF 514</strong> (keep carry-on ≤ 7 kg for Qantas segments!). <em>(Option 2 Vanuatu-Only: Air Canada AC 549 departs 6:20 PM via YVR.)</em>'],
        ['3:30 PM', 'Security & early airport dinner (~$20/pp). Download offline maps & install Australia Airalo eSIM.'],
        ['5:25 PM', 'Depart EWR on <strong>AA 1878</strong> to Dallas/Fort Worth (DFW).'],
        ['8:29 PM CDT', 'Land DFW (2h 21m connection). Stretch, grab snacks (~$10/pp), change into flight clothes.'],
        ['10:50 PM CDT', 'Board <strong>QF 8 (Qantas A380)</strong> DFW → Sydney (17h 05m). Dinner served; shift sleep to Australian time.']
      ]
    },
    {
      day: 2, date: 'Sat, Jun 26', leg: 'brisbane', legLabel: 'LEG 1 · TRANSIT',
      title: 'Crossing the International Date Line',
      summary: 'Full day in the air over the Pacific Ocean crossing the Date Line — Saturday disappears as we jump to Sunday morning in Australia.',
      tags: ['In-Flight Meals Included', 'UTC+10 Shift'],
      hours: [
        ['All Day', 'Cruising over the South Pacific on <strong>QF 8</strong>. Hydrate heavily, walk the cabin, and sleep on Brisbane time (AEST).']
      ]
    },
    {
      day: 3, date: 'Sun, Jun 27', leg: 'brisbane', legLabel: 'LEG 1 · BRISBANE (NT 1/9)',
      title: 'Arrive Brisbane & South Bank Sunset',
      badge: 'WELCOME TO AUSTRALIA',
      summary: 'Touch down in Brisbane, check into your pre-booked convention hotel, and shake off jet lag along South Bank Parklands & Streets Beach.',
      tags: ['Booked Hotel A$10,700', 'Maxi Taxi $11/pp', 'Free South Bank'],
      hours: [
        ['6:55 AM', 'Land Sydney (SYD). Clear eGates with pre-approved Australia ETA (A$20), collect bags, clear strict biosecurity, transfer to Qantas Domestic.'],
        ['11:05 AM', 'Depart SYD on <strong>QF 514</strong> → land Brisbane (BNE) at <strong>12:40 PM</strong>.'],
        ['1:00 PM', 'Take a <strong>Maxi Taxi / 2x UberX</strong> (~A$100 grp / $11 pp) to your already-booked Brisbane convention hotel.'],
        ['2:30 PM', 'Shower, refresh, and grab casual late lunch near South Bank (~A$18 / $12 pp).'],
        ['4:00 PM', 'Jet-lag-buster walk along <strong>South Bank Parklands</strong>, Arbour walkway & <strong>Streets Beach</strong> (free). Sunset at ~5:10 PM!'],
        ['6:30 PM', 'Light dinner (~A$22 / $15 pp) + Coles/Woolworths grocery run for breakfast/snack staples; early sleep.']
      ]
    },
    {
      day: 4, date: 'Mon, Jun 28', leg: 'brisbane', legLabel: 'LEG 1 · BRISBANE (NT 2/9)',
      title: 'Lone Pine Koala Sanctuary & Mt. Coot-tha',
      badge: 'WILDLIFE DAY',
      summary: 'Hand-feed kangaroos and meet koalas at the world’s oldest koala sanctuary, then catch golden hour from Mt. Coot-tha — all on 50¢ buses!',
      tags: ['Lone Pine $42/pp', '50¢ QLD Transit', 'Mt. Coot-tha Free'],
      hours: [
        ['8:00 AM', 'Cafe breakfast & flat whites in CBD (~A$15 / $10 pp).'],
        ['9:00 AM', 'Tap contactless card on <strong>TransLink Bus #430/#445</strong> (<strong>A$0.50 flat fare!</strong>) to Lone Pine (40 min).'],
        ['9:45 AM', '<strong>Lone Pine Koala Sanctuary</strong> (A$63 / $42 pp) — koalas, open-field kangaroo feeding, platypus, wombats, Tasmanian devils & raptor show.'],
        ['1:15 PM', 'Casual lunch (~A$18 / $12 pp), then 50¢ bus to <strong>Mt. Coot-tha Botanic Gardens & Summit Lookout</strong> (free).'],
        ['4:45 PM', '360° sunset views over Brisbane and Moreton Bay (~5:12 PM).'],
        ['6:30 PM', 'Group dinner at Howard Smith Wharves under the lit-up Story Bridge (~A$25 / $17 pp).']
      ]
    },
    {
      day: 5, date: 'Tue, Jun 29', leg: 'brisbane', legLabel: 'LEG 1 · BRISBANE (NT 3/9)',
      title: 'North Stradbroke Island ("Straddie") DIY Day Trip',
      badge: 'WHALE SEASON',
      summary: 'Cross Moreton Bay by water taxi to hike the dramatic North Gorge cliff walk — prime July humpback whale, dolphin, and wild kangaroo spotting!',
      tags: ['SeaLink Ferry $22/pp', '50¢ Train & Bus', 'North Gorge Free'],
      hours: [
        ['7:30 AM', 'Quick breakfast (~A$10 / $7 pp). Pack swimsuits, jackets, water & snacks.'],
        ['8:00 AM', 'Cleveland Line train from Central → Cleveland (<strong>A$0.50</strong>, 55 min) + shuttle to Toondah Harbour.'],
        ['9:30 AM', '<strong>SeaLink / Stradbroke Flyer</strong> across Moreton Bay to Dunwich (A$33 / $22 pp RT) + 50¢ island bus to Point Lookout.'],
        ['10:30 AM', 'Hike the breathtaking <strong>North Gorge Walk</strong> (free) — watch migrating humpback whales, sea turtles, manta rays & wild kangaroos!'],
        ['1:00 PM', 'Fish & chips overlooking Cylinder Beach (~A$18 / $12 pp), then beach time at Cylinder & Frenchman’s Beach.'],
        ['4:00 PM', 'Island bus (50¢) → 4:55 PM ferry → train back to CBD (50¢). Dinner in West End / Fortitude Valley (~A$22 / $15 pp).']
      ]
    },
    {
      day: 6, date: 'Wed, Jun 30', leg: 'brisbane', legLabel: 'LEG 1 · BRISBANE (NT 4/9)',
      title: 'Delegate Activities, GOMA & 50¢ Sunset River Cruise',
      summary: 'Morning convention delegate activities/ministry, afternoon at Australia’s top modern art gallery (free), and a golden-hour CityCat river cruise.',
      tags: ['Delegate Program', 'GOMA Free', '50¢ CityCat Cruise'],
      hours: [
        ['8:30 AM', 'Leisurely breakfast (~A$12 / $8 pp).'],
        ['9:30 AM', '<strong>JW International Convention Delegate Activities / Ministry</strong>.'],
        ['1:00 PM', 'Lunch at South Bank (~A$16 / $11 pp).'],
        ['2:00 PM', 'Explore <strong>GOMA (Gallery of Modern Art)</strong> and <strong>Queensland Museum</strong> (both free!).'],
        ['4:15 PM', 'DIY <strong>50-Cent Sunset River Cruise</strong> — ride the CityCat Ferry past Kangaroo Point Cliffs, Story Bridge & New Farm Park!'],
        ['6:30 PM', 'Group dinner at South Bank or Chinatown (~A$22 / $15 pp).']
      ]
    },
    {
      day: 7, date: 'Thu, Jul 1', leg: 'brisbane', legLabel: 'LEG 1 · BRISBANE (NT 5/9)',
      title: 'Pre-Convention Hospitality & Rest Afternoon',
      summary: 'Delegate welcome activities, Kangaroo Point Cliffs walk, and a protected rest afternoon before the three-day convention.',
      tags: ['Protected Rest', 'Convention Prep'],
      hours: [
        ['8:30 AM', 'Relaxed breakfast (~A$12 / $8 pp).'],
        ['10:00 AM', 'Delegate hospitality / optional Kangaroo Point Cliffs & City Botanic Gardens stroll (free).'],
        ['2:00 PM', 'Lunch (~A$16 / $11 pp), then grocery run (~A$20/pp) for Fri–Sun packed convention lunches & snacks.'],
        ['3:30 PM', 'Protected downtime — rest, recharge, prep outfits. Early casual dinner (~A$20 / $13 pp).']
      ]
    },
    {
      day: 8, date: 'Fri, Jul 2', leg: 'brisbane', legLabel: 'LEG 1 · BRISBANE (NT 6/9)',
      title: '2027 JW International Convention — Day 1 + Eat Street!',
      badge: 'MAIN EVENT',
      summary: 'Opening day of the 2027 International Convention at Suncorp Stadium, capped off by a 50¢ CityCat ride to Eat Street Northshore night market!',
      tags: ['Suncorp Stadium Free', 'Eat Street $4 Entry', '50¢ CityCat'],
      hours: [
        ['7:30 AM', 'Quick breakfast (~A$10 / $7 pp).'],
        ['8:15 AM', '50¢ TransLink train/bus to <strong>Suncorp Stadium</strong>.'],
        ['9:20 AM – 4:50 PM', '<strong>2027 JW International Convention — Day 1</strong> (packed lunch during midday break).'],
        ['6:15 PM', 'Ride the 50¢ CityCat to Northshore Hamilton for <strong>Eat Street Northshore</strong> (A$6 / $4 pp entry) — 70+ container street-food stalls & live music! Dinner (~A$25 / $17 pp).']
      ]
    },
    {
      day: 9, date: 'Sat, Jul 3', leg: 'brisbane', legLabel: 'LEG 1 · BRISBANE (NT 7/9)',
      title: '2027 JW International Convention — Day 2',
      summary: 'Full Day 2 program at Suncorp Stadium with baptism talk and video features, followed by group dinner with international delegates.',
      tags: ['Suncorp Stadium Free', '50¢ Transit'],
      hours: [
        ['7:30 AM', 'Breakfast (~A$10 / $7 pp), then 50¢ transit to Suncorp Stadium.'],
        ['9:20 AM – 4:50 PM', '<strong>2027 JW International Convention — Day 2</strong> (packed lunch).'],
        ['6:30 PM', 'Group dinner with fellow delegates in CBD or Paddington (~A$25 / $17 pp).']
      ]
    },
    {
      day: 10, date: 'Sun, Jul 4', leg: 'brisbane', legLabel: 'LEG 1 · BRISBANE (NT 8/9)',
      title: '2027 JW International Convention — Day 3 Finale',
      summary: 'Final day of the convention, emotional farewells & photos along South Bank, and a celebratory final Brisbane group dinner.',
      tags: ['Convention Finale', 'South Bank Photos'],
      hours: [
        ['7:30 AM', 'Breakfast (~A$10 / $7 pp) & 50¢ transit to Suncorp Stadium.'],
        ['9:20 AM – 3:30 PM', '<strong>2027 JW International Convention — Day 3</strong>.'],
        ['4:00 PM', 'Afternoon coffee/gelato at South Bank (~A$10 / $7 pp) & photos with international friends.'],
        ['6:30 PM', 'Celebratory Brisbane farewell dinner (~A$28 / $18 pp).']
      ]
    },
    {
      day: 11, date: 'Mon, Jul 5', leg: 'brisbane', legLabel: 'LEG 1 · BRISBANE (NT 9/9)',
      title: 'Bonus Queensland Day: $1 Gold Coast or Chill',
      summary: 'Sleep in after the convention, then either ride the 50¢ train + tram all the way to Burleigh Heads / Surfers Paradise (A$1 RT!) or relax in Brisbane.',
      tags: ['A$1 RT Gold Coast!', 'Optional Moreton Island +$69'],
      hours: [
        ['8:30 AM', 'Sleep in! Leisurely brunch (~A$18 / $12 pp).'],
        ['10:00 AM – 4:00 PM', '<strong>Budget Win:</strong> 50¢ train + 50¢ G:link tram to <strong>Burleigh Heads / Surfers Paradise</strong> (A$1 AUD round-trip!) for coastal headland walks. <em>(Optional splurge: Tangalooma Wrecks Moreton Island Day Cruise +$69 pp.)</em>'],
        ['6:00 PM', 'Return to Brisbane, casual dinner (~A$20 / $13 pp), and pack for Sydney!']
      ]
    },
    {
      day: 12, date: 'Tue, Jul 6', leg: 'sydney', legLabel: 'LEG 1 · SYDNEY (NT 1/5)',
      title: 'Fly Brisbane → Sydney & Iconic Harbour Sunset',
      badge: 'SYDNEY ARRIVAL',
      summary: 'Nonstop Virgin Australia Choice to Sydney, A$80 flat Maxi Taxi to your Meriton 3-BR CBD suite (full kitchen + laundry!), and sunset at Mrs Macquarie’s Chair.',
      tags: ['VA Choice $93 (Bag Free)', 'Meriton 3BR $50/pp/nt', 'Maxi Taxi A$80 Flat'],
      hours: [
        ['8:15 AM', 'Check out of Brisbane hotel; Maxi Taxi to BNE Airport (~A$100 grp / $11 pp).'],
        ['11:05 AM', 'Fly <strong>Virgin Australia Choice (VA 934)</strong> BNE → SYD (arr 12:40 PM; 23 kg bag free, $93/pp).'],
        ['1:00 PM', 'Skip the A$135 airport train — take an official <strong>Maxi Taxi (A$80 flat fixed fare = $9/pp!)</strong> to <strong>Meriton Suites CBD</strong>.'],
        ['2:00 PM', 'Check into your <strong>3-Bedroom Suite</strong> (full kitchen + washer/dryer!). Quick Woolworths run (~A$15/pp covers 5 Sydney breakfasts!).'],
        ['3:30 PM', 'Walk Circular Quay → <strong>Royal Botanic Garden</strong> → <strong>Mrs Macquarie’s Chair</strong> (free) for sunset (~5:00 PM) with both Opera House & Bridge in frame!'],
        ['6:30 PM', 'Dinner at <strong>Spice Alley</strong> or Haymarket Chinatown (~A$22 / $15 pp). Run a mid-trip load of laundry in your suite!']
      ]
    },
    {
      day: 13, date: 'Wed, Jul 7', leg: 'sydney', legLabel: 'LEG 1 · SYDNEY (NT 2/5)',
      title: 'Sydney Opera House, Bridge Pylon & Taronga Zoo',
      badge: 'HARBOUR ICONS',
      summary: 'Step inside the Opera House, climb the Harbour Bridge Pylon Lookout (saves A$300 vs BridgeClimb!), and ferry across the harbor to Taronga Zoo.',
      tags: ['Opera House $33', 'Pylon Lookout $26', 'Taronga Zoo $35'],
      hours: [
        ['8:00 AM', 'Breakfast in your Meriton kitchen (~$3/pp).'],
        ['9:30 AM', '<strong>Sydney Opera House 1-Hr Guided Tour</strong> (A$50 / $33 pp pre-booked).'],
        ['11:00 AM', 'Walk the <strong>Sydney Harbour Bridge</strong> pedestrian path (free) + climb the <strong>Pylon Lookout / BridgeMuseum</strong> (A$39.95 / $26 pp).'],
        ['12:30 PM', 'Lunch near Circular Quay (~A$18 / $12 pp), then board the <strong>F2 Ferry</strong> to Taronga Zoo (~A$7 Opal).'],
        ['1:45 PM – 4:45 PM', '<strong>Taronga Zoo</strong> (A$53 / $35 pp online) — giraffes overlooking the Opera House, koalas, seal show.'],
        ['5:00 PM', 'Twilight ferry back to Circular Quay; dinner at Darling Harbour or Barangaroo (~A$26 / $17 pp).']
      ]
    },
    {
      day: 14, date: 'Thu, Jul 8', leg: 'sydney', legLabel: 'LEG 1 · SYDNEY (NT 3/5)',
      title: 'Bondi to Coogee Coastal Walk & Manly Sunset Ferry',
      badge: 'COASTAL SYDNEY',
      summary: 'Hike Sydney’s legendary 6 km sandstone cliff walk from Bondi Icebergs to Coogee, then cross Sydney Harbour on the iconic Manly Ferry to Shelly Beach.',
      tags: ['Bondi–Coogee Free', 'Manly Ferry (Opal)', 'Shelly Beach Free'],
      hours: [
        ['8:00 AM', 'Breakfast in Meriton kitchen (~$3/pp), then train + Bus 333 to Bondi Beach.'],
        ['9:45 AM – 12:30 PM', '<strong>Bondi to Coogee Coastal Walk</strong> (6 km, free) — Bondi Icebergs, Tamarama, Bronte & Clovelly sea cliffs.'],
        ['12:30 PM', 'Beachfront lunch in Coogee (~A$20 / $13 pp), then bus back to Circular Quay.'],
        ['2:30 PM', 'Board the iconic <strong>F1 Manly Ferry</strong> past the Sydney Heads! Stroll Manly Corso → Manly Beach → <strong>Shelly Beach</strong> (free).'],
        ['5:30 PM', 'Sunset Manly Ferry back under the city lights; casual dinner or fun group pasta night in the Meriton kitchen (~A$18 / $12 pp).']
      ]
    },
    {
      day: 15, date: 'Fri, Jul 9', leg: 'sydney', legLabel: 'LEG 1 · SYDNEY (NT 4/5)',
      title: 'JW Australasia Branch (Bethel) & Sydney Fish Market',
      badge: 'FRIDAY A$9.65 OPAL CAP',
      summary: 'Visit the JW Australasia Branch Office at Denham Court on Friday (half-price Opal day!), then feast on fresh seafood at Sydney Fish Market.',
      tags: ['Bethel Tour Free', 'A$9.65 Fri Opal Cap', 'UberXL $10/pp RT'],
      hours: [
        ['7:45 AM', 'Breakfast in Meriton kitchen (~$3/pp); dress smart-casual for Bethel.'],
        ['8:30 AM', 'T8 Train Central → <strong>Ingleburn Station</strong> (~50 min, covered by <strong>A$9.65 Friday Opal cap!</strong>).'],
        ['9:25 AM', 'UberXL / 2x UberX from Ingleburn → 12–14 Zouch Rd, Denham Court (~A$45 grp / $5 pp).'],
        ['10:00 AM – 12:30 PM', '<strong>JW Australasia Branch Office Guided Tour</strong> (free; <strong>pre-book on jw.org!</strong>) — branch facilities, historical Bible exhibit & video production set.'],
        ['12:45 PM', 'UberXL back to Ingleburn ($5 pp) → T8 train back to CBD + light rail to <strong>Sydney Fish Market</strong> (all inside A$9.65 cap!).'],
        ['2:00 PM', 'Fresh sashimi, grilled prawns & seafood platters (~A$22 / $15 pp). Free afternoon at QVB / Darling Harbour; dinner in Newtown (~A$22 / $15 pp).']
      ],
      tip: 'Book your Bethel tour on jw.org as soon as July 2027 dates open — post-convention delegate groups fill weekday slots quickly!'
    },
    {
      day: 16, date: 'Sat, Jul 10', leg: 'sydney', legLabel: 'LEG 1 · SYDNEY (NT 5/5 · EXTENDED!)',
      title: 'Extended Sydney Bonus Day: Blue Mountains & The Rocks Markets!',
      badge: 'EXTENDED SATURDAY',
      summary: 'Your extra Saturday in Sydney! Ride the scenic Blue Mountains train to the Three Sisters & Giant Stairway on the A$9.65 cap, then hit The Rocks Markets!',
      tags: ['A$9.65 Sat Opal Cap', 'Three Sisters Free', 'Rocks Markets Free'],
      hours: [
        ['7:15 AM', 'Breakfast in Meriton kitchen (~$3/pp) + pack trail sandwiches/snacks.'],
        ['7:50 AM', 'Blue Mountains Line train Central → <strong>Katoomba</strong> (2 hrs, covered by <strong>A$9.65 Saturday cap!</strong>) + Bus 686 to Echo Point.'],
        ['10:05 AM – 2:30 PM', 'View the <strong>Three Sisters</strong> & Jamison Valley, then hike the <strong>Giant Stairway</strong> (800+ cliff steps) & Federal Pass rainforest loop (free!). <em>(Optional: Scenic World Unlimited Pass +$42 pp.)</em>'],
        ['3:05 PM', 'Train back to Sydney Central (arr 5:05 PM). Stroll <strong>The Rocks Markets</strong> & historic sandstone laneways.'],
        ['6:45 PM', 'Farewell Australia pub dinner in The Rocks (~A$28 / $18 pp). Do final laundry in Meriton suite & pack for Vanuatu!']
      ]
    }
  ];

  // Option 1: Vanuatu + Fiji (3 Islands) — Days 17–24
  const DAYS_VF = [
    {
      day: 17, date: 'Sun, Jul 11', leg: 'vanuatu', legLabel: 'LEG 2 · VANUATU (PORT VILA NT 1)',
      title: 'Fly Sydney → Port Vila, Vanuatu!',
      badge: 'SOUTH PACIFIC ARRIVAL',
      summary: 'Fly Virgin Australia Choice to Port Vila, withdraw VUV cash for Tanna, grab a local SIM, and store big suitcases at your resort.',
      tags: ['VA Choice $356 (Bag Free)', 'Visa-Free $0', 'Coconut Palms $30/pp'],
      hours: [
        ['7:15 AM', 'Check out of Meriton Suites; Maxi Taxi to Sydney International Airport (~A$80 grp / $9 pp).'],
        ['10:00 AM', 'Depart SYD on <strong>Virgin Australia Choice (VA 931 + VA 57)</strong> via BNE → land Port Vila (VLI) at <strong>6:05 PM</strong> (23 kg bag free, $356/pp).'],
        ['6:35 PM', '<strong>CRITICAL AIRPORT STOP:</strong> Withdraw <strong>~28,000–30,000 VUV cash/pp</strong> (ZERO ATMs on Tanna!) + grab Digicel/Vodafone SIM (~$12 pp).'],
        ['7:00 PM', 'Airport van ($7 pp) to <strong>Coconut Palms Resort</strong> ($60/rm = $30/pp). Dinner (~$15 pp) + optional 150 VUV kava shell!'],
        ['9:30 PM', 'Pack a <strong>light ≤ 10 kg overnight bag</strong> for Tanna; leave big suitcases in free resort luggage storage.']
      ],
      tip: 'There are virtually no ATMs on Tanna Island. Withdraw all VUV cash for Tanna lodging, Mt. Yasur, Yakel, 4WDs, meals, and 200 VUV domestic taxes right at Port Vila airport!'
    },
    {
      day: 18, date: 'Mon, Jul 12', leg: 'vanuatu', legLabel: 'LEG 2 · TANNA ISLAND (NT 1)',
      title: 'Fly to Tanna, Yakel Kastom Village & MOUNT YASUR VOLCANO!',
      photo: IMG.yasur, badge: 'BUCKET-LIST SIGNATURE', signature: true,
      summary: 'The single most thrilling day of the trip: fly to Tanna, visit Yakel tribal village, and stand on Mount Yasur’s rim watching glowing lava erupt into the night sky!',
      tags: ['Air Vanuatu $151 RT', 'Mt. Yasur $94/pp', 'Yakel Village $58/pp'],
      hours: [
        ['8:30 AM', 'Breakfast in Port Vila ($7 pp), store big bags at reception, taxi to VLI Domestic ($7 pp). Pay <strong>200 VUV</strong> cash tax.'],
        ['11:00 AM', 'Fly <strong>Air Vanuatu (NF 312)</strong> VLI → Whitegrass Airport, Tanna (TAH, 45 min scenic flight!).'],
        ['12:00 PM', 'Epic 4WD ride ($29 pp) across highland jungle & black volcanic ash plain to <strong>Yasur View / Lava View Bungalows</strong> ($30/pp incl. breakfast). Quick lunch ($10 pp).'],
        ['1:45 PM – 3:30 PM', '<strong>Yakel Kastom Village Tour</strong> (~7,000 VUV / $58 pp) — traditional fire-making, weaving & ceremonial kastom dancing.'],
        ['3:45 PM – 7:30 PM', '<strong>MOUNT YASUR VOLCANO SUNSET TOUR</strong> (9,750 VUV entry + 1,500 VUV 4WD = $94 pp) — safety briefing, 4WD climb, 10-min rim walk, then watch glowing red lava explosions light up the dark sky!'],
        ['8:00 PM', 'Hearty island dinner at your bungalow ($15 pp) under a blanket of Southern Hemisphere stars as the volcano rumbles nearby.']
      ],
      tip: 'Bring a light windbreaker/jacket and closed-toe shoes for the volcano rim — July trade winds drop rim temps to ~17°C (62°F) after sunset!'
    },
    {
      day: 19, date: 'Tue, Jul 13', leg: 'vanuatu', legLabel: 'LEG 2 · PORT VILA (NT 2)',
      title: 'Tanna Morning, Fly Back to Port Vila & Mama’s Market',
      summary: 'Wake up to volcano views, stroll Port Resolution, fly safely back to Port Vila (weather buffer before Fiji!), and feast at Mama’s Market.',
      tags: ['Weather Buffer Built In', 'Mama’s Market $7/pp', 'Vanuatu Beef Dinner'],
      hours: [
        ['7:30 AM', 'Tropical island breakfast (included!) overlooking the steaming ash plain.'],
        ['8:30 AM', 'Morning stroll toward Port Resolution bay / black-sand volcanic beach.'],
        ['10:45 AM', '4WD back to Whitegrass Airport ($29 pp), pay 200 VUV tax, fly <strong>Air Vanuatu</strong> TAH → VLI (~12:30 PM).'],
        ['1:30 PM', 'Reclaim big suitcases at Coconut Palms ($30/pp). Ride a local 200 VUV "B" minibus to <strong>Mama’s Market</strong> for grilled reef fish & lap-lap ($7 pp)!'],
        ['4:00 PM', 'Waterfront stroll, handicrafts & pool time.'],
        ['7:00 PM', 'Waterfront dinner featuring organic Vanuatu grass-fed beef or mahi-mahi (~$18 pp).']
      ]
    },
    {
      day: 20, date: 'Wed, Jul 14', leg: 'vanuatu', legLabel: 'LEG 2 · EFATE → FIJI (NADI NT 1)',
      title: 'Mele Cascades, Underwater Post Office & Blue Lagoon → Fly to FIJI!',
      photo: IMG.hideaway, badge: '2 COUNTRIES IN 1 DAY',
      summary: 'Private van across Efate’s greatest hits — waterfalls, coral reef underwater post office, electric-blue lagoon — then catch the $101 nonstop flight to Fiji!',
      tags: ['Mele $17 + Hideaway $20 + Lagoon $13', 'FJ 262 $101 Base', 'Free Nadi Shuttle'],
      hours: [
        ['7:30 AM', 'Check out, load bags into pre-booked <strong>private 7-seater van + driver</strong> ($30 pp all day incl. airport drop!). Quick breakfast ($6 pp).'],
        ['8:15 AM – 10:00 AM', '<strong>Mele Cascades Waterfalls</strong> (2,000 VUV / $17 pp) — hike tiered emerald pools to a 35 m jungle waterfall!'],
        ['10:15 AM – 12:15 PM', '<strong>Hideaway Island & World’s Only Underwater Post Office</strong> ($20 pp incl. ferry & waterproof postcard) — snorkel coral gardens & mail a postcard underwater!'],
        ['1:15 PM – 2:45 PM', '<strong>Blue Lagoon</strong> (1,500 VUV / $13 pp, no-sunscreen rule) — rope-swing into glowing turquoise spring water!'],
        ['3:20 PM', 'Airport drop-off at VLI. Check in for <strong>Fiji Airways FJ 262</strong> (3 shared 30 kg bags = $65/pp; keep carry-on ≤ 7 kg for ATR 72!).'],
        ['4:50 PM → 8:05 PM', 'Nonstop flight <strong>VLI → Nadi, Fiji (NAN)</strong>! Visa-free entry, grab Digicel Traveler 25 SIM ($11 pp, 75 GB) & free shuttle to <strong>Nadi Bay / Club Fiji</strong> ($33/pp).']
      ]
    },
    {
      day: 21, date: 'Thu, Jul 15', leg: 'fiji', legLabel: 'LEG 2 · FIJI ISLAND #1 (NT 1)',
      title: 'FIJI ISLAND #1: Beachcomber / Bounty Island Paradise!',
      photo: IMG.beachcomber, badge: 'ISLAND #1 OF 3',
      summary: 'Store big bags in Nadi and catamaran across turquoise waters to a barefoot coral-sand Mamanuca island for snorkeling, kayaks, and beachfront bures.',
      tags: ['Return Catamaran $110', 'Beachfront Bure $59/pp', 'Meals Incl. $42/pp'],
      hours: [
        ['7:15 AM', 'Cafe breakfast ($8 pp). Leave big suitcases in free Nadi hotel storage; pack light beach bag.'],
        ['8:00 AM', '<strong>Free coach pickup</strong> to Port Denarau Marina → 9:00 AM catamaran (FJD 250 / $110 pp RT) to <strong>Bounty or Beachcomber Island</strong>.'],
        ['9:45 AM', '<em>Bula!</em> Check into 3 beachfront bures ($59/pp; mandatory FJD 95 / $42 pp meal plan covers L/D/B).'],
        ['10:30 AM – 5:30 PM', 'Snorkel house coral reef right off the beach, kayak, SUP, hammock time, and buffet lunch (included!).'],
        ['5:45 PM', 'Sunset (~5:55 PM) on the sand, island buffet dinner (included!), traditional <em>Meke</em> cultural/fire show & stargazing.']
      ]
    },
    {
      day: 22, date: 'Fri, Jul 16', leg: 'fiji', legLabel: 'LEG 2 · FIJI (WAILOALOA NT 2)',
      title: 'Morning Reef Snorkel → Wailoaloa Beach & Fire Show',
      photo: IMG.fijiLagoon, badge: 'ISLAND RECOVERY',
      summary: 'Unhurried morning swimming on the coral reef before cruising back to Wailoaloa Beach for sunset curry and beachfront fire dancing.',
      tags: ['Free Morning Snorkel', 'Wailoaloa Sunset', 'Smugglers Cove'],
      hours: [
        ['8:00 AM', 'Beachfront buffet breakfast (included!).'],
        ['9:00 AM – 1:00 PM', 'Final morning swimming, snorkeling & kayaking over the coral gardens before check-out. Light lunch (~$10 pp).'],
        ['3:00 PM', 'Return catamaran to Port Denarau + free coach back to <strong>Wailoaloa Beach</strong> ($33/pp); reclaim big suitcases.'],
        ['7:00 PM', 'Dinner right on the sand at <strong>Smugglers Cove</strong> (nightly fire show!) or authentic Fijian-Indian curry & roti (~$15 pp).']
      ]
    },
    {
      day: 23, date: 'Sat, Jul 17', leg: 'fiji', legLabel: 'LEG 2 · FIJI ISLANDS #2 & #3 (NT 3)',
      title: 'FIJI ISLANDS #2 & #3: Seaspray Cast Away Island & Yanuya Village!',
      photo: IMG.castaway, badge: 'ISLANDS #2 & #3', signature: true,
      summary: 'Sail an 83-foot schooner to uninhabited Modriki (Tom Hanks’ Cast Away Island!) and Yanuya Village for a traditional kava ceremony — BBQ lunch & drinks included!',
      tags: ['Seaspray All-Incl. $105', 'Cast Away Island', 'Kava Ceremony'],
      hours: [
        ['7:30 AM', 'Breakfast ($8 pp), then 8:00 AM free coach pickup to Port Denarau Marina.'],
        ['9:00 AM – 5:45 PM', '<strong>Seaspray Day Sailing Adventure</strong> (FJD 239 / $105 pp ALL-INCLUSIVE):'],
        ['10:45 AM', '<strong>Island #2 — Modriki (<em>Cast Away</em> Island!):</strong> Swim ashore to the turquoise cove where <em>Cast Away</em> was filmed & snorkel pristine reefs!'],
        ['12:30 PM', 'Sizzling onboard <strong>BBQ buffet lunch</strong> + unlimited local beer, wine & soft drinks (all included!).'],
        ['2:00 PM', '<strong>Island #3 — Yanuya Village:</strong> Authentic Fijian <em>Sevusevu</em> kava ceremony with village chiefs & village walk.'],
        ['7:30 PM', 'Return to Wailoaloa ($33/pp) for a celebratory South Pacific farewell feast — Fijian <em>kokoda</em> & curry (~$20 pp). Pack suitcases!']
      ]
    },
    {
      day: 24, date: 'Sun, Jul 18 – Mon, Jul 19', leg: 'fiji', legLabel: 'LEG 2 · FIJI FINALE → NYC',
      title: 'Sabeto Volcanic Mud Pools, Sleeping Giant & Fly Home!',
      badge: 'GRAND FINALE',
      summary: 'Cover yourself in geothermal volcanic mud, wander rainforest orchids, then fly home via Auckland & LAX — crossing the Date Line to land in California the same Sunday!',
      tags: ['Sabeto + Garden + Temple $28', 'NZ 953/6 + AS 361', 'Arr EWR 6:35 AM Mon'],
      hours: [
        ['7:30 AM', 'Breakfast ($8 pp), check out, load bags into pre-booked <strong>private minivan</strong> (FJD 180 grp / $13 pp incl. airport drop).'],
        ['8:15 AM', '<strong>Sri Siva Subramaniya Temple</strong> ($2 pp) → 9:00 AM <strong>Garden of the Sleeping Giant</strong> orchids ($15 pp).'],
        ['10:30 AM – 12:00 PM', '<strong>Sabeto Hot Springs & Mud Pool</strong> ($11 pp) — slather in warm geothermal mud, soak clean in hot pools & rinse off!'],
        ['12:15 PM', 'Final Fijian curry lunch ($11 pp) → 10-min drive to Nadi Airport (NAN).'],
        ['3:10 PM FJT', 'Depart NAN on <strong>Air New Zealand NZ 953 + NZ 6</strong> (1h 55m airside AKL transit — $10 NZeTA, exempt from IVL!) → land <strong>LAX 1:20 PM Sun Jul 18</strong>!'],
        ['10:00 PM PDT', 'Unhurried LAX dinner during 8h 40m safe buffer, then <strong>Alaska AS 361</strong> nonstop → <strong>Touch down EWR 6:35 AM Mon Jul 19!</strong>']
      ],
      tip: 'Prefer zero self-transfer? Swap the return to protected single-ticket Air New Zealand NZ 955 + NZ 2 (dep NAN 9:40 PM Sun, arr JFK 7:35 PM Mon) for only +$15/pp!'
    }
  ];

  // Optional Yasawa Upgrade replaces Days 21–23 inside Option 1
  const DAYS_VF_YASAWA_SWAP = {
    21: {
      day: 21, date: 'Thu, Jul 15', leg: 'fiji', legLabel: 'LEG 2 · YASAWA ISLAND #1 (NT 1)',
      title: 'YASAWA UPGRADE #1: Barefoot Kuata Reef Shark Snorkel!',
      photo: IMG.yasawa, badge: 'REEF SHARK SNORKEL', signature: true,
      summary: 'Ride the Yasawa Flyer north to dramatic volcanic Kuata Island and snorkel face-to-face with harmless whitetip & blacktip reef sharks!',
      tags: ['5-Day Bula Pass $260', 'Reef Sharks $35', 'Kuata Bure + Meals'],
      hours: [
        ['7:15 AM', 'Breakfast ($8 pp), store main bags in Nadi, 8:00 AM free coach to Port Denarau.'],
        ['8:45 AM', 'Board <strong>Yasawa Flyer</strong> (5-Day Bula Pass + fuel = $260 pp) → arrive <strong>Barefoot Kuata Island</strong> at 10:30 AM!'],
        ['1:30 PM', 'Guided <strong>Reef Shark Snorkel</strong> (~$35 pp) over dramatic coral pinnacles!'],
        ['6:00 PM', 'Sunset hike up Kuata’s volcanic ridge + 3-course island dinner (mandatory meal plan included).']
      ]
    },
    22: {
      day: 22, date: 'Fri, Jul 16', leg: 'fiji', legLabel: 'LEG 2 · YASAWA ISLAND #2 (NT 2)',
      title: 'YASAWA UPGRADE #2: Barefoot Manta — Peak July Manta Ray Swim!',
      photo: IMG.fijiLagoon, badge: 'PEAK MANTA SEASON', signature: true,
      summary: 'Hop 1 hour north to Drawaqa Island in peak July manta ray season — jump in the channel to glide alongside giant wild oceanic manta rays!',
      tags: ['1-Hr Island Hop', 'Manta Snorkel $48', '3 Beaches on 1 Island'],
      hours: [
        ['8:00 AM', 'Island breakfast (included), then 10:30 AM <strong>Yasawa Flyer</strong> 1-hour hop to <strong>Barefoot Manta Island</strong> (arr 11:30 AM).'],
        ['1:30 PM', 'When the manta drum beats, boat into the channel for a <strong>Guided Manta Ray Snorkel</strong> (FJD 109 / $48 pp)!'],
        ['4:30 PM', 'Marine biology coral reef garden snorkel & sunset dinner on Sunrise/Sunset Beach (included).']
      ]
    },
    23: {
      day: 23, date: 'Sat, Jul 17', leg: 'fiji', legLabel: 'LEG 2 · YASAWA → WAILOALOA (NT 3)',
      title: 'Morning Coral Reef → Yasawa Flyer Cruise Back to Nadi',
      photo: IMG.beachcomber, badge: 'SCENIC CRUISE',
      summary: 'One last morning swimming the house reef (and a second chance at manta rays!) before cruising back down the Yasawa chain to Wailoaloa.',
      tags: ['2nd Manta Window', 'Yasawa Flyer Return', 'Farewell Feast'],
      hours: [
        ['8:00 AM', 'Breakfast (included) + final morning reef snorkel / second manta window.'],
        ['2:15 PM – 6:00 PM', 'Board southbound <strong>Yasawa Flyer</strong> back to Port Denarau + free coach to Wailoaloa ($33/pp).'],
        ['7:30 PM', 'South Pacific farewell feast at Smugglers Cove / Nadi curry house (~$20 pp). Pack for home!']
      ]
    }
  };

  // Option 2: Vanuatu-Only — Days 17–24
  const DAYS_VU_ONLY = [
    DAYS_VF[0],
    DAYS_VF[1],
    {
      day: 19, date: 'Tue, Jul 13', leg: 'vanuatu', legLabel: 'LEG 2 · TANNA ISLAND (NT 2)',
      title: 'BONUS TANNA DAY: Blue Cave Snorkel Grotto & Port Resolution!',
      photo: IMG.vanuatuFalls, badge: 'HIDDEN SEA CAVE', signature: true,
      summary: 'With a relaxed 2nd night on Tanna, swim under a submerged rock arch into the glowing electric-blue cathedral of Tanna’s Blue Cave!',
      tags: ['Blue Cave $100/pp', 'Port Resolution', '2nd Night Tanna $30'],
      hours: [
        ['8:00 AM', 'Tropical island breakfast (included!) overlooking the volcano ash plain.'],
        ['9:00 AM – 1:00 PM', '<strong>Tanna Blue Cave Tour</strong> (12,000 VUV / $100 pp) — 4WD + boat to a secret sea cave illuminated by a natural ceiling skylight!'],
        ['1:30 PM – 4:30 PM', 'Relax at <strong>Port Resolution</strong> natural hot springs & black-sand beach or snorkel Shark Bay.'],
        ['7:00 PM', 'Second unhurried dinner ($15 pp) and stargazing on Tanna.']
      ]
    },
    {
      day: 20, date: 'Wed, Jul 14', leg: 'vanuatu', legLabel: 'LEG 2 · PORT VILA (NT 2)',
      title: 'Fly Tanna → Port Vila & Mama’s Market Feast',
      summary: 'Morning flight back to Efate, reclaim your big bags, and dive into Port Vila’s vibrant open-air market and waterfront.',
      tags: ['Air Vanuatu Return', 'Mama’s Market $7/pp'],
      hours: [
        ['8:00 AM', 'Breakfast (included), 10:45 AM 4WD to Whitegrass Airport ($29 pp), fly Air Vanuatu TAH → VLI (12:30 PM).'],
        ['2:00 PM', 'Check into Port Vila resort ($33/pp), local 200 VUV bus to <strong>Mama’s Market</strong> for grilled reef fish & lap-lap ($7 pp).'],
        ['6:30 PM', 'Sunset waterfront dinner (~$18 pp).']
      ]
    },
    {
      day: 21, date: 'Thu, Jul 15', leg: 'vanuatu', legLabel: 'LEG 2 · EFATE ISLAND (NT 3)',
      title: 'Full Efate Round-Island Road Trip: Blue Lagoon, Eton Beach & Ekasup!',
      photo: IMG.hideaway, badge: 'ROUND-ISLAND TOUR',
      summary: 'Hire a private van & local driver to loop the entire island of Efate — rope swings at Blue Lagoon, powdery Eton Beach, and Ekasup Cultural Village!',
      tags: ['Private Van $45/pp', 'Blue Lagoon $13', 'Ekasup $25 + Eton $4'],
      hours: [
        ['8:30 AM', 'Board your private 7-seater van + driver ($45 pp full day) for the scenic Efate Ring Road!'],
        ['9:30 AM – 11:30 AM', '<strong>Blue Lagoon</strong> ($13 pp) — crystal-clear turquoise spring swimming & Tarzan rope swings!'],
        ['12:00 PM – 2:00 PM', '<strong>Eton Beach</strong> ($4 pp) — powdery white sand cove & picnic lunch (~$10 pp).'],
        ['2:30 PM – 4:30 PM', '<strong>Ekasup Cultural Village</strong> ($25 pp) — jungle kastom walk, bush medicine & traditional warriors.']
      ]
    },
    {
      day: 22, date: 'Fri, Jul 16', leg: 'vanuatu', legLabel: 'LEG 2 · EFATE ISLAND (NT 4)',
      title: 'Mele Cascades Waterfalls & Hideaway Underwater Post Office',
      photo: IMG.vanuatuFalls, badge: 'WATERFALLS & REEF',
      summary: 'Climb the jungle travertine pools of Mele Cascades, snorkel Hideaway Island’s marine sanctuary, and mail a waterproof postcard underwater!',
      tags: ['Mele Cascades $17', 'Hideaway Island $20', 'Optional Zipline +$95'],
      hours: [
        ['9:00 AM – 11:30 AM', '<strong>Mele Cascades Waterfalls</strong> ($17 pp) — hike up tiered limestone pools to the 35 m waterfall.'],
        ['12:00 PM – 3:30 PM', '<strong>Hideaway Island & Underwater Post Office</strong> ($20 pp) — coral reef snorkeling & underwater postcard! <em>(Optional: Vanuatu Jungle Zipline +$95 pp right next door!)</em>'],
        ['7:00 PM', 'Farewell Vanuatu organic beef & mahi-mahi feast (~$20 pp).']
      ]
    },
    {
      day: 23, date: 'Sat, Jul 17', leg: 'vanuatu', legLabel: 'LEG 2 · VLI → BRISBANE AIRPORT (NT 1)',
      title: 'Port Vila Souvenirs → Nonstop Qantas to Brisbane',
      summary: 'Relaxed final morning at the handicraft markets, then a smooth 3-hour nonstop Qantas flight to Brisbane (1st bag free!) ahead of Sunday’s 1-stop flight home.',
      tags: ['QF 354 $268 (Bag Free)', 'Airport Hotel $60/pp'],
      hours: [
        ['9:00 AM', 'Leisurely breakfast & final handicraft shopping in Port Vila.'],
        ['3:10 PM', 'Depart VLI nonstop on <strong>Qantas QF 354</strong> (arr Brisbane 5:15 PM; 1st checked bag free, $268/pp, 6-adult confirmed!).'],
        ['6:00 PM', 'Shuttle to <strong>ibis Brisbane Airport</strong> ($60/pp), casual dinner ($20/pp), and full night’s sleep!']
      ]
    },
    {
      day: 24, date: 'Sun, Jul 18', leg: 'vanuatu', legLabel: 'LEG 2 · HOME SUNDAY AFTERNOON!',
      title: '1-Stop Air Canada Home — Land in New York Sunday at 4:23 PM!',
      badge: 'SAME-DAY SUNDAY ARRIVAL',
      summary: 'No Monday arrival, no self-transfer, no NZeTA, and $0 Canada eTA for US citizens — fly BNE → Vancouver → Newark and sleep in your own bed Sunday night!',
      tags: ['AC 36 + AC 548', '1st Bag Free', 'Arr EWR 4:23 PM Sun!'],
      hours: [
        ['7:30 AM', 'Quick hotel breakfast & shuttle to Brisbane International Terminal.'],
        ['10:00 AM AEST', 'Depart BNE nonstop on <strong>Air Canada AC 36</strong> → land Vancouver (YVR) at <strong>6:30 AM Sun Jul 18</strong> (1h 50m transit; US citizens EXEMPT from Canada eTA!).'],
        ['8:20 AM PDT', 'Connect onto <strong>AC 548</strong> YVR → <strong>Touch down Newark (EWR) at 4:23 PM Sun Jul 18!</strong> Home in time for Sunday dinner!']
      ]
    }
  ];

  // Separated Budget Data
  const BUDGET_LEG1_ROWS = [
    ['Flights', 'NYC → BNE (Jun 25, AA/QF 1st bag 32kg FREE)', '—', 796, 'Google Flights (6-ad)', 'https://www.google.com/travel/flights'],
    ['Flights', 'BNE → SYD (Jul 6, Virgin Australia Choice, 23kg FREE)', 'A$140', 93, 'Google Flights (6-ad)', 'https://www.google.com/travel/flights'],
    ['Lodging', 'Brisbane Convention Hotel (9 nts — ALREADY BOOKED)', 'A$10,700 grp', 1177, 'beyond-brisbane repo', 'index.html#fareHub'],
    ['Lodging', 'Sydney 5 nts (Jul 6–11): Meriton Suites 3-BR CBD (kitchen + laundry)', 'A$450/nt × 5', 248, 'meritonsuites.com.au', 'https://www.meritonsuites.com.au'],
    ['Food', 'Brisbane meals (9d × A$45) + Sydney w/ kitchen (5d × A$50) + travel meals', 'A$655 + $30', 462, 'Numbeo AU', 'https://www.numbeo.com'],
    ['Activities', 'Lone Pine ($42), Stradbroke ($22), Eat St ($4), Opera House ($33), Bridge Pylon ($26), Taronga ($35)', 'A$245', 162, 'Official venues', 'https://www.sydneyoperahouse.com'],
    ['Transport', 'BNE & SYD Maxi Taxis RT ($40), 50¢ QLD ($12), Opal ($28), Bethel UberXL ($10)', 'A$136', 90, 'TransLink / TfNSW', 'https://transportnsw.info'],
    ['Essentials', 'Australia ETA ($13), Airalo eSIM ($15), Type I adapter ($10), Insurance 60% ($120)', '—', 158, 'immi.homeaffairs.gov.au', 'https://immi.homeaffairs.gov.au']
  ];

  const BUDGET_LEG2_VF = [
    ['Flights', 'SYD → VLI (Sun Jul 11, Virgin Australia Choice, 23kg FREE)', '—', 356, 'Google Flights (6-ad)', 'https://www.google.com/travel/flights'],
    ['Flights', 'VLI ↔ TAH Tanna (Air Vanuatu domestic RT + 2×200 VUV tax)', '18,100 VUV', 151, 'Air Vanuatu / Booking', 'https://www.booking.com'],
    ['Flights', 'VLI → NAN (Wed Jul 14, FJ 262 $101 + $65 shared 30kg bag/couple)', '—', 166, 'Google Flights / FJ', 'https://www.fijiairways.com'],
    ['Flights', 'NAN → LAX (NZ 953/6 $543+$70 bag) + LAX → EWR (AS 361 $239+$45 bag)', '—', 897, 'Google Flights (6-ad)', 'https://www.google.com/travel/flights'],
    ['Lodging', 'Port Vila 2 nts ($60), Tanna 1 nt ($30), Nadi 3 nts ($98), Fiji Island #1 Bure ($59)', '—', 247, 'Kayak / Beachcomber', 'https://www.beachcomberfiji.com'],
    ['Food', 'Vanuatu 3d ($88), Fiji island meal plan ($42), Fiji mainland ($80), travel meals ($30)', '—', 240, 'Numbeo / Smugglers', 'https://www.smugglerscove.com.fj'],
    ['Activities', 'Mt. Yasur ($94), Yakel ($58), Efate Trio ($50), Seaspray Cast Away ($105), Sabeto Trio ($28)', '—', 335, 'Official operators', 'https://www.bookme.co.nz'],
    ['Transport', 'Port Vila + Efate van ($55), Tanna 4WD RT ($58), Fiji island boat ($110), Nadi van ($13)', '—', 236, 'Beachcomber / Local', 'https://www.beachcomberfiji.com'],
    ['Essentials', 'Visas ($0), NZeTA transit ($10), VU + FJ local SIMs ($23), Insurance 40% ($80)', '—', 113, 'immigration.govt.nz', 'https://www.immigration.govt.nz']
  ];

  const BUDGET_LEG2_YASAWA = BUDGET_LEG2_VF.map(r => [...r]);
  BUDGET_LEG2_YASAWA[4] = ['Lodging', 'Port Vila 2 nts ($60), Tanna 1 nt ($30), Nadi 2 nts ($65), Kuata + Manta 2 nts ($167)', '—', 322, 'Barefoot Resorts', 'https://www.barefootmantafiji.com'];
  BUDGET_LEG2_YASAWA[5] = ['Food', 'Vanuatu 3d ($88), Yasawa 2-nt meal plans ($136), Fiji mainland ($55), travel meals ($30)', '—', 309, 'Barefoot Resorts', 'https://www.barefootmantafiji.com'];
  BUDGET_LEG2_YASAWA[6] = ['Activities', 'Mt. Yasur ($94), Yakel ($58), Efate Trio ($50), Kuata Sharks ($35), Manta Swim ($48), Sabeto ($28)', '—', 313, 'Barefoot Kuata/Manta', 'https://www.barefootkuatafiji.com'];
  BUDGET_LEG2_YASAWA[7] = ['Transport', 'Port Vila + Efate van ($55), Tanna 4WD RT ($58), 5-Day Bula Pass + fuel ($260), Nadi van ($13)', '—', 386, 'Awesome Adventures', 'https://www.yasawafiji.com'];

  const BUDGET_LEG2_VU = [
    ['Flights', 'Air Canada RT return half (AC 36/548 BNE→YVR→EWR, arr Sun 4:23p, bag FREE)', '—', 677, 'Google Flights (6-ad)', 'https://www.google.com/travel/flights'],
    ['Flights', 'SYD → VLI (Sun Jul 11, Virgin Australia Choice, 23kg FREE)', '—', 356, 'Google Flights (6-ad)', 'https://www.google.com/travel/flights'],
    ['Flights', 'VLI ↔ TAH Tanna (Air Vanuatu domestic RT + 2×200 VUV tax)', '18,100 VUV', 151, 'Air Vanuatu / Booking', 'https://www.booking.com'],
    ['Flights', 'VLI → BNE (Sat Jul 17, Qantas QF 354 nonstop, 1st bag FREE)', '—', 268, 'Google Flights (6-ad)', 'https://www.google.com/travel/flights'],
    ['Lodging', 'Port Vila 4 nts ($130), Tanna 2 nts ($60), Brisbane Airport Hotel Sat Jul 17 ($60)', '—', 250, 'Kayak / Agoda', 'https://www.kayak.com'],
    ['Food', 'Vanuatu 6 days ($165), Brisbane airport dinner/breakfast ($35), travel meals ($25)', '—', 225, 'Numbeo Vanuatu', 'https://www.numbeo.com'],
    ['Activities', 'Mt. Yasur ($94), Yakel ($58), Blue Cave ($100), Mele ($17), Hideaway ($20), Blue Lagoon ($13), Eton ($4), Ekasup ($25)', '—', 331, 'Local operators', 'https://www.vanuatu.travel'],
    ['Transport', 'Port Vila transfers ($30), Efate full-day van ($45), Tanna 4WD RT ($58), BNE shuttle ($10)', '—', 143, 'Vanuatu Tourism', 'https://www.vanuatu.travel'],
    ['Essentials', 'Visas ($0; Canada eTA exempt!), Vanuatu SIM ($12), Insurance 40% ($80)', '—', 92, 'canada.ca / Vodafone', 'https://www.canada.ca']
  ];

  const CHOSEN_FLIGHTS = {
    vf: {
      note: 'Want zero self-transfer risk on the return? Swap NAN → EWR to Air New Zealand single-ticket NZ 955 + NZ 2 (NAN 9:40 PM → AKL → JFK 7:35 PM Mon, 1st bag free) for only +$15/pp.',
      rows: [
        ['Leg 1 · AU', 'Fri, Jun 25', 'NYC (EWR) → Brisbane (BNE)', 'American / Qantas · AA 1878, QF 8, QF 514', '5:25 PM → 12:40 PM (+2) · via DFW, SYD', '1st bag 32 kg FREE', 796],
        ['Leg 1 · AU', 'Tue, Jul 6', 'Brisbane (BNE) → Sydney (SYD)', 'Virgin Australia Choice · VA 934', '11:05 AM → 12:40 PM · Nonstop', '1st bag 23 kg FREE', 93],
        ['Leg 2 · Post-AU', 'Sun, Jul 11', 'Sydney (SYD) → Port Vila (VLI)', 'Virgin Australia Choice · VA 931, VA 57', '10:00 AM → 6:05 PM · via BNE', '1st bag 23 kg FREE', 356],
        ['Leg 2 · Post-AU', 'Mon–Tue, Jul 12–13', 'Port Vila (VLI) ↔ Tanna (TAH)', 'Air Vanuatu Domestic · NF 312 (RT)', '11:00 AM out / 12:30 PM back · Nonstop', '10 kg incl. + 2×200 VUV tax', 151],
        ['Leg 2 · Post-AU', 'Wed, Jul 14', 'Port Vila (VLI) → Nadi (NAN)', 'Fiji Airways / Fiji Link · FJ 262', '4:50 PM → 8:05 PM · Nonstop', '3×30 kg shared bags ($65/pp)', 166],
        ['Leg 2 · Post-AU', 'Sun, Jul 18', 'Nadi (NAN) → LAX → NYC (EWR)', 'Air NZ (NZ 953/6) + Alaska (AS 361)', '3:10 PM → 1:20 PM LAX / 10:00 PM → 6:35 AM Mon', 'Checked bags incl. in total', 897]
      ]
    },
    vu: {
      note: 'All 5 flights include 1 checked bag (10 kg on Tanna domestic) with zero self-transfers, zero NZeTA, and $0 Canada transit eTA for US citizens.',
      rows: [
        ['Leg 1 · AU', 'Fri, Jun 25', 'NYC (EWR) → Brisbane (BNE)', 'Air Canada Standard · AC 549, AC 35 (RT Out)', '6:20 PM → 7:05 AM (+2) · 1 stop YVR', '1st bag 23 kg FREE', 677],
        ['Leg 1 · AU', 'Tue, Jul 6', 'Brisbane (BNE) → Sydney (SYD)', 'Virgin Australia Choice · VA 934', '11:05 AM → 12:40 PM · Nonstop', '1st bag 23 kg FREE', 93],
        ['Leg 2 · Post-AU', 'Sun, Jul 11', 'Sydney (SYD) → Port Vila (VLI)', 'Virgin Australia Choice · VA 931, VA 57', '10:00 AM → 6:05 PM · via BNE', '1st bag 23 kg FREE', 356],
        ['Leg 2 · Post-AU', 'Mon–Wed, Jul 12–14', 'Port Vila (VLI) ↔ Tanna (TAH)', 'Air Vanuatu Domestic · NF 312 (RT)', '11:00 AM out / 12:30 PM back · Nonstop', '10 kg incl. + 2×200 VUV tax', 151],
        ['Leg 2 · Post-AU', 'Sat, Jul 17', 'Port Vila (VLI) → Brisbane (BNE)', 'Qantas · QF 354', '3:10 PM → 5:15 PM · Nonstop', '1st bag 23 kg FREE', 268],
        ['Leg 2 · Post-AU', 'Sun, Jul 18', 'Brisbane (BNE) → NYC (EWR)', 'Air Canada Standard · AC 36, AC 548 (RT Back)', '10:00 AM → 4:23 PM SUN · 1 stop YVR', '1st bag 23 kg FREE', 677]
      ]
    }
  };

  const CHECKLIST_COMMON = [
    'Lock in trans-Pacific flights + Virgin Australia Choice legs (BNE→SYD, SYD→VLI) while 6-seat buckets are open',
    'Book Meriton Suites 3-Bedroom Sydney CBD (Jul 6–11, 5 nights, refundable rate)',
    'Book Coconut Palms Port Vila & East Tanna bungalows + Mt. Yasur 4WD',
    'Book Air Vanuatu domestic VLI↔TAH directly (reservation@airvanuatu.vu)',
    'Reserve JW Australasia Branch Office (Denham Court) tour on jw.org for Friday, Jul 9',
    'Pre-book Sydney Opera House guided tour (A$50) & Taronga Zoo online ticket',
    'Purchase comprehensive 24-day travel insurance (confirm ≥ $250k medical evacuation for Tanna)',
    'Apply for Australia ETA (A$20 via official Australian ETA mobile app)',
    'Pack 1 Type I plug adapter per person (fits AU, VU & FJ), ≤ 7 kg carry-on & a 10 kg soft duffel for Tanna!'
  ];

  const CHECKLIST_FIJI_EXTRA = [
    'Book Fiji island bures & pre-book Seaspray / Yasawa Flyer + free Nadi hotel coach pickup',
    'Apply for NZeTA (NZD 17 via app) for Auckland airside transit & complete free Fiji Digital Arrival Card 48h before VLI→NAN'
  ];

  const CHECKLIST_VU_EXTRA = [
    'Book ibis Brisbane Airport (1 night, Sat Jul 17) & Qantas QF 354 nonstop VLI→BNE (1st bag free)',
    'Confirm US passports valid 6+ months (both Vanuatu entry & Canada YVR transit are $0 / visa-exempt for US citizens!)'
  ];

  const initialMode = document.body?.dataset?.variant || 'vf';
  const state = { mode: initialMode, legFilter: 'all', flightTab: 'outbound' };

  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }

  const asiaPlan = () => window.BB_ASIA_PLANS?.[state.mode];
  function asiaAustraliaDays(p) {
    const days = DAYS_AUSTRALIA.slice(0,p.sydneyNights === 4 ? 15 : 16).map(d => ({
      ...d, legLabel:d.legLabel.replace(/NT (\d+)\/5(?: · EXTENDED!)?/g,'NT $1/'+p.sydneyNights),
      hours:d.hours.map(([t,h])=>[t,h.replace('pack for Vanuatu!','pack for the next destination!').replace('5 Sydney breakfasts',p.sydneyNights+' Sydney breakfasts')])
    }));
    const [outbound, domestic] = BB_ASIA_AU_FLIGHTS;
    Object.assign(days[0], {
      summary: 'Depart JFK with American and Jetstar via Los Angeles and Sydney.',
      tags: ['JFK → LAX → SYD → BNE', 'Check baggage allowance'],
      hours: [['5:30 PM', outbound[2]]]
    });
    days[1].tags = ['International Date Line', 'UTC+10 in Brisbane'];
    days[1].hours = [['In flight', 'Cross the Pacific and the International Date Line.']];
    days[2].hours.splice(0, 2, ['11:00 AM', 'Land in Brisbane. The listed itinerary connects through Sydney for entry to Australia.']);
    Object.assign(days[11], {
      title: 'Fly Brisbane → Sydney',
      summary: 'Take the afternoon Jetstar flight, then check into the Sydney suite and head out for dinner.',
      tags: ['Jetstar nonstop', 'Meriton 3BR $50/pp/nt', 'Maxi Taxi A$80 Flat'],
      hours: [
        ['Morning', 'Check out of the Brisbane hotel and transfer to BNE Airport.'],
        ['2:10–3:45 PM', domestic[2]],
        ['After arrival', 'Take a Maxi Taxi to Meriton Suites CBD. Walk the harbour if daylight allows.'],
        days[11].hours.at(-1)
      ]
    });
    if(p.sydneyNights===6)days.push({day:17,date:'Sun, Jul 11',leg:'sydney',legLabel:'LEG 1 · SYDNEY (NT 6/6)',title:'Extra Sydney Day',summary:'The Singapore proposal reserves one additional day in Sydney. Keep it flexible for rest or missed sightseeing.',tags:['Flexible day','Extra Sydney night'],hours:[['Morning','Choose a relaxed Sydney activity or revisit a favorite area.'],['Afternoon','Rest, pack and prepare for the Singapore flight.']]});
    return days;
  }
  function getDaysForMode() {
    const p=asiaPlan();
    if(p)return asiaAustraliaDays(p).concat(p.days);
    if (state.mode === 'vu') return DAYS_AUSTRALIA.concat(DAYS_VU_ONLY);
    if (state.mode === 'vf_yasawa') {
      const post = DAYS_VF.map(d => DAYS_VF_YASAWA_SWAP[d.day] || d);
      return DAYS_AUSTRALIA.concat(post);
    }
    return DAYS_AUSTRALIA.concat(DAYS_VF);
  }

  function getBudgetForMode() {
    const leg1Rows = BUDGET_LEG1_ROWS.map(r => [...r]);
    if (state.mode === 'vu') {
      leg1Rows[0] = ['Flights', 'Air Canada RT outbound half (AC 549/35 EWR→YVR→BNE, 1st bag FREE)', '—', 677, 'Google Flights (6-ad)', 'https://www.google.com/travel/flights'];
    }
    const leg2Rows = state.mode === 'vu' ? BUDGET_LEG2_VU : (state.mode === 'vf_yasawa' ? BUDGET_LEG2_YASAWA : BUDGET_LEG2_VF);
    const leg1 = leg1Rows.reduce((s, r) => s + r[3], 0);
    const leg2 = leg2Rows.reduce((s, r) => s + r[3], 0);
    return { leg1Rows, leg2Rows, leg1, leg2, grand: leg1 + leg2 };
  }

  function renderVideos() {
    const root = document.getElementById('videoGrid');
    if (!root) return;
    if(asiaPlan())return;
    const vids = VIDEOS_BY_MODE[state.mode] || VIDEOS_BY_MODE.vf;
    root.innerHTML = vids.map(v => `
      <article class="video-card">
        <div class="video-stage" data-yt="${v.id}" role="button" tabindex="0" aria-label="Play video: ${v.title}">
          <span class="video-badge">${v.badge}</span>
          <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${v.title}" loading="lazy" />
          <span class="play-btn" aria-hidden="true">▶</span>
        </div>
        <div class="video-meta">
          <h3>${v.title}</h3>
          <p>${v.desc}</p>
        </div>
      </article>
    `).join('');
  }

  function renderDays() {
    const root = document.getElementById('dayList');
    if (!root) return;
    const allDays = getDaysForMode();
    const filtered = state.legFilter === 'all' ? allDays : allDays.filter(d => d.leg === state.legFilter);

    let html = '';
    let lastChapter = '';
    filtered.forEach(d => {
      const p=asiaPlan();
      const chap = p ? d.leg : (d.day <= 11 ? 'brisbane' : (d.day <= 16 ? 'sydney' : (d.leg === 'vanuatu' ? 'vanuatu' : 'fiji')));
      if (state.legFilter === 'all' && chap !== lastChapter) {
        lastChapter = chap;
        const meta = p ? ({brisbane:['LEG 1 · AUSTRALIA','New York → Brisbane (9 booked nights · 2027 International Convention)',false],sydney:['LEG 1 · AUSTRALIA','Sydney ('+p.sydneyNights+' nights)',false],[p.leg]:['LEG 2 · POST-AUSTRALIA',p.name,true]}[chap]) : {
          brisbane: ['LEG 1 · AUSTRALIA · DAYS 1–11', 'New York → Brisbane (9 Booked Nights · 2027 International Convention)', false],
          sydney: ['LEG 1 · AUSTRALIA · DAYS 12–16 (EXTENDED THROUGH SATURDAY!)', 'Sydney (5 Nights · Harbour, Bethel & Blue Mountains)', false],
          vanuatu: ['LEG 2 · POST-AUSTRALIA · VANUATU', state.mode === 'vu' ? 'Vanuatu Deep Dive (Port Vila, 2 Nights Tanna/Mt. Yasur & Efate)' : 'Vanuatu Adventure (Port Vila, Mount Yasur Volcano & Efate Trio)', true],
          fiji: ['LEG 2 · POST-AUSTRALIA · FIJI', state.mode === 'vf_yasawa' ? 'Fiji Yasawa Upgrade (Barefoot Kuata Sharks + Barefoot Manta Rays!)' : 'Fiji 3-Island Finale (Beachcomber/Bounty + Cast Away Island + Sabeto)', true]
        }[chap];
        html += `<div class="chapter-banner ${meta[2] ? 'is-post' : ''}"><div><span>${meta[0]}</span><h3>${meta[1]}</h3></div></div>`;
      }

      const openDefault = d.signature ? true : false;
      html += `
        <article class="day-card ${d.photo ? '' : 'no-photo'} ${d.signature ? 'is-signature' : ''}">
          <div class="day-top">
            ${d.photo ? `<div class="day-media"><img src="${d.photo}" alt="${d.title}" loading="lazy" />${d.badge ? `<span class="day-badge ${d.signature ? 'is-fire' : ''}">${d.badge}</span>` : ''}</div>` : ''}
            <div class="day-summary">
              <div>
                <div class="day-kicker"><span>DAY ${String(d.day).padStart(2, '0')} · ${d.date.toUpperCase()}</span><span class="day-leg-pill">${d.legLabel}</span></div>
                <h4>${d.title}</h4>
                <p>${d.summary}</p>
              </div>
              <div class="day-footer">
                <div class="day-tags">${d.tags.map(t => `<span class="day-tag">${t}</span>`).join('')}</div>
                <button type="button" class="day-toggle" data-day-toggle="${d.day}" aria-expanded="${openDefault}">${openDefault ? 'HIDE HOUR-BY-HOUR ▲' : 'HOUR-BY-HOUR SCHEDULE ▼'}</button>
              </div>
            </div>
          </div>
          <div class="day-hours" id="hours-${d.day}" ${openDefault ? '' : 'hidden'}>
            <div class="hour-list">
              ${d.hours.map(([time, text]) => `<div class="hour-row"><span class="hour-time">${time}</span><div class="hour-text">${text}</div></div>`).join('')}
            </div>
            ${d.tip ? `<div class="day-tip"><strong>Pro Tip:</strong> ${d.tip}</div>` : ''}
          </div>
        </article>`;
    });
    root.innerHTML = html;
  }

  function renderAsiaBudget(p) {
    const rows=BUDGET_LEG1_ROWS.map(r=>[...r]);
    rows[3]=['Lodging','Sydney '+p.sydneyNights+' nights: shared 3-bedroom suite; scaled from existing plan','A$450/nt × '+p.sydneyNights,248+(p.sydneyNights-5)*50,'Existing plan baseline','https://www.meritonsuites.com.au'];
    rows[4]=['Food','Brisbane and Sydney meals; adjusted from existing plan for '+p.sydneyNights+' Sydney nights','Planning baseline',462+(p.sydneyNights-5)*33,'Existing plan baseline','https://www.numbeo.com'];
    const toBudgetRow = ([date, route, schedule, fare, link]) => [
      'Flights', date + ' ' + route + ' · ' + schedule, money(fare) + ' for six',
      fare / 6, 'Google Flights', link
    ];
    rows.splice(0, 2, ...BB_ASIA_AU_FLIGHTS.map(toBudgetRow));
    rows.push(['Baggage', 'Checked baggage reserve for the two Australia flights', 'Planning allowance', 75, 'Recheck fare rules', '#flights']);
    const postRows = [...p.flights.filter(flight => flight[3] !== null).map(toBudgetRow), ...p.budget];
    const au=rows.reduce((n,r)=>n+r[3],0),post=postRows.reduce((n,r)=>n+r[3],0),total=au+post;
    const status=total<=6000?money(6000-total)+'/pp below $6,000':money(total-6000)+'/pp above $6,000';
    document.getElementById('heroTotal').textContent=money(total)+'/pp';
    document.getElementById('heroSub').textContent=status+' · provisional';
    document.getElementById('heroAu').textContent=money(au)+'/pp';
    document.getElementById('heroPost').textContent=money(post)+'/pp';
    const card=(title,value,note,grand=false)=>'<div class="budget-card'+(grand?' is-grand':'')+'"><small>'+title+'</small><p class="budget-big">'+money(value)+'<span style="font-size:16px"> / pp</span></p><p class="budget-sub">Group of 6: <strong>'+money(value*6)+'</strong></p><div class="budget-bar"><div class="budget-fill" style="width:'+Math.min(100,Math.round(value/(grand?6000:total)*100))+'%"></div></div><p class="budget-meta">'+note+'</p></div>';
    document.getElementById('budgetSplit').innerHTML=card('LEG 1 · AUSTRALIA',au,'Includes the booked Brisbane hotel, a Sydney stay estimate and date-specific airfare.')+card('LEG 2 · POST-AUSTRALIA',post,'Date-specific airfare, published rates and planning allowances.')+card('COMBINED FULL-TRIP ESTIMATE',total,status+' · airfare checked Dec 3, 2026.',true);
    const table=(rs,label,sum)=>'<table class="cost-table"><thead><tr><th>Category</th><th>Item &amp; Details</th><th>Local rate / basis</th><th class="num">Per person</th><th class="num">Group (6)</th><th>Source</th></tr></thead><tbody>'+rs.map(r=>'<tr><td><strong>'+r[0]+'</strong></td><td>'+r[1]+'</td><td>'+r[2]+'</td><td class="num"><strong>'+money(r[3])+'</strong></td><td class="num">'+money(r[3]*6)+'</td><td><a href="'+r[5]+'">'+r[4]+'</a></td></tr>').join('')+'<tr class="total-row"><td colspan="3">'+label+'</td><td class="num">'+money(sum)+'</td><td class="num">'+money(sum*6)+'</td><td>USD estimate</td></tr></tbody></table>';
    document.getElementById('leg1Table').innerHTML=table(rows,'SUBTOTAL — AUSTRALIA',au);
    document.getElementById('leg2Table').innerHTML=table(postRows,'SUBTOTAL — POST-AUSTRALIA',post);
  }
  function renderBudget() {
    const p=asiaPlan();if(p){renderAsiaBudget(p);return;}
    const b = getBudgetForMode();
    const pct = Math.min(100, Math.round((b.grand / 6000) * 100));
    const diff = 6000 - b.grand;
    const statusText = diff >= 0 ? `${money(diff)}/pp UNDER your $6,000 budget!` : `${money(-diff)}/pp over $6,000 (Yasawa upgrade)`;

    document.getElementById('heroTotal').textContent = money(b.grand) + '/pp';
    document.getElementById('heroSub').textContent = statusText;
    document.getElementById('heroAu').textContent = money(b.leg1) + '/pp';
    document.getElementById('heroPost').textContent = money(b.leg2) + '/pp';

    document.getElementById('budgetSplit').innerHTML = `
      <div class="budget-card">
        <small>LEG 1 · AUSTRALIA (14 NIGHTS)</small>
        <p class="budget-big">${money(b.leg1)}<span style="font-size:16px"> / pp</span></p>
        <p class="budget-sub">Group of 6: <strong>${money(b.leg1 * 6)}</strong></p>
        <div class="budget-bar"><div class="budget-fill" style="width:${Math.round((b.leg1 / b.grand) * 100)}%"></div></div>
        <p class="budget-meta">Includes <strong>$1,177/pp already-booked Brisbane hotel</strong> (A$10,700 ÷ 6). Remaining out-of-pocket for Australia: <strong>${money(b.leg1 - 1177)}/pp</strong>.</p>
      </div>
      <div class="budget-card">
        <small>LEG 2 · POST-AUSTRALIA (7 NIGHTS)</small>
        <p class="budget-big">${money(b.leg2)}<span style="font-size:16px"> / pp</span></p>
        <p class="budget-sub">Group of 6: <strong>${money(b.leg2 * 6)}</strong></p>
        <div class="budget-bar"><div class="budget-fill" style="width:${Math.round((b.leg2 / b.grand) * 100)}%;background:var(--teal)"></div></div>
        <p class="budget-meta">${state.mode === 'vu' ? 'Vanuatu-Only: 6 nts Vanuatu (2 nts Tanna) + 1 nt BNE airport + 1-stop Sunday Air Canada flight home.' : (state.mode === 'vf_yasawa' ? 'Vanuatu + Fiji Yasawa Upgrade: Mt. Yasur + Barefoot Kuata Sharks + Barefoot Manta Rays.' : 'Vanuatu + Fiji 3 Islands: Mt. Yasur + Efate Trio + Beachcomber/Bounty + Cast Away Island sailing.')}</p>
      </div>
      <div class="budget-card is-grand">
        <small>COMBINED GRAND TOTAL (ALL-IN)</small>
        <p class="budget-big">${money(b.grand)}<span style="font-size:16px"> / pp</span></p>
        <p class="budget-sub">Group of 6: <strong>${money(b.grand * 6)}</strong></p>
        <div class="budget-bar"><div class="budget-fill" style="width:${pct}%"></div></div>
        <p class="budget-meta"><strong>${statusText}</strong><br/>Includes all flights, checked bags, rooms, meals, activities, ferries, SIMs, ETAs & insurance.</p>
      </div>`;

    const buildTable = (rows, totalLabel, totalVal) => `
      <table class="cost-table">
        <thead><tr><th>Category</th><th>Item & Details</th><th>Local Rate</th><th class="num">Per Person</th><th class="num">Group (6)</th><th>Source</th></tr></thead>
        <tbody>
          ${rows.map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td class="num"><strong>${money(r[3])}</strong></td><td class="num">${money(r[3] * 6)}</td><td><a href="${r[5]}" target="_blank" rel="noopener noreferrer">${r[4]} ↗</a></td></tr>`).join('')}
          <tr class="total-row"><td colspan="3">${totalLabel}</td><td class="num">${money(totalVal)}</td><td class="num">${money(totalVal * 6)}</td><td>All-in USD</td></tr>
        </tbody>
      </table>`;

    document.getElementById('leg1Table').innerHTML = buildTable(b.leg1Rows, 'SUBTOTAL — LEG 1: AUSTRALIA (14 NIGHTS)', b.leg1);
    document.getElementById('leg2Table').innerHTML = buildTable(b.leg2Rows, 'SUBTOTAL — LEG 2: POST-AUSTRALIA (7 NIGHTS)', b.leg2);
  }

  function renderFlights() {
    const asia = asiaPlan();
    if (asia) {
      const flights = [...BB_ASIA_AU_FLIGHTS, ...asia.flights];
      const total = flights.reduce((sum, [, , , fare]) => sum + (fare ?? 0), 0);
      document.getElementById('flightTable').innerHTML = `
        <table class="cost-table">
          <thead><tr><th>Date</th><th>Route</th><th>Airline &amp; timing (local)</th><th class="num">Per person</th><th class="num">Group (6)</th><th>Source</th></tr></thead>
          <tbody>
            ${flights.map(([date, route, schedule, fare, link]) => `
              <tr><td>${date}</td><td><strong>${route}</strong></td><td>${schedule}</td>
                <td class="num">${fare === null ? '—' : money(fare / 6)}</td>
                <td class="num">${fare === null ? '—' : money(fare)}</td>
                <td><a href="${link}" target="_blank" rel="noopener noreferrer">${fare === null ? '12Go' : 'Google Flights'} ↗</a></td></tr>`).join('')}
            <tr class="total-row"><td colspan="3">TOTAL AIRFARE · BEFORE BAGGAGE</td><td class="num">${money(total / 6)}</td><td class="num">${money(total)}</td><td>USD</td></tr>
          </tbody>
        </table>`;
      return;
    }
    const plan = state.mode === 'vu' ? CHOSEN_FLIGHTS.vu : CHOSEN_FLIGHTS.vf;
    const total = plan.rows.reduce((s, r) => s + r[6], 0);
    const auTotal = plan.rows.filter(r => r[0].startsWith('Leg 1')).reduce((s, r) => s + r[6], 0);
    const postTotal = total - auTotal;
    document.getElementById('flightTable').innerHTML = `
      <table class="cost-table">
        <thead><tr><th>Leg</th><th>Date</th><th>Route</th><th>Airline &amp; Flight(s)</th><th>Schedule</th><th>Checked Bag</th><th class="num">Per Person</th><th class="num">Group (6)</th></tr></thead>
        <tbody>
          ${plan.rows.map(r => `<tr><td><span class="day-leg-pill">${r[0]}</span></td><td><strong>${r[1]}</strong></td><td><strong>${r[2]}</strong></td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td class="num"><strong>${money(r[6])}</strong></td><td class="num">${money(r[6] * 6)}</td></tr>`).join('')}
          <tr class="total-row"><td colspan="6">TOTAL ALL FLIGHTS &amp; BAGS (Leg 1 AU: ${money(auTotal)}/pp · Leg 2 Post-AU: ${money(postTotal)}/pp)</td><td class="num">${money(total)}</td><td class="num">${money(total * 6)}</td></tr>
        </tbody>
      </table>
      <p style="margin:12px 16px 14px;font-size:12px;color:var(--ink2);line-height:1.55"><strong>Tip:</strong> ${plan.note}</p>`;
  }

  function renderChecklist() {
    const key = 'bb_2027_prep_' + state.mode;
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    const root = document.getElementById('prepChecklist');
    if (!root) return;
    const p=asiaPlan();
    const items = p ? ['Confirm Australia flights and checked baggage for all six travelers','Confirm Sydney lodging for '+p.sydneyNights+' nights','Reserve Australasia Branch Office tour if desired','Apply for Australia ETA and arrange travel insurance'].concat(p.checklist) : CHECKLIST_COMMON.concat(state.mode === 'vu' ? CHECKLIST_VU_EXTRA : CHECKLIST_FIJI_EXTRA);
    root.innerHTML = items.map((text, idx) => {
      const done = !!saved[idx];
      return `<label class="check-item ${done ? 'is-done' : ''}"><input type="checkbox" data-check="${idx}" ${done ? 'checked' : ''}/><span>${text}</span></label>`;
    }).join('');
  }

  function updateCountdown() {
    const target = new Date('2027-06-25T17:25:00-04:00').getTime();
    const days = Math.max(0, Math.ceil((target - Date.now()) / 86400000));
    const el = document.getElementById('heroCountdown');
    if (el) el.textContent = days + ' days';
  }

  function renderAll() {
    renderDays();
    renderBudget();
    renderFlights();
    const fijiTab = document.querySelector('[data-leg="fiji"]');
    if (fijiTab) fijiTab.hidden = state.mode === 'vu';
    if (state.mode === 'vu' && state.legFilter === 'fiji') {
      state.legFilter = 'all';
      document.querySelectorAll('.leg-tab').forEach(b => b.classList.toggle('is-active', b.dataset.leg === 'all'));
      renderDays();
    }
  }

  document.addEventListener('click', e => {
    const yt = e.target.closest('[data-yt]');
    if (yt && !yt.querySelector('iframe')) {
      const id = yt.dataset.yt;
      yt.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Destination preview video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      return;
    }
    const modeBtn = e.target.closest('[data-mode]');
    if (modeBtn) {
      state.mode = modeBtn.dataset.mode;
      document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('is-active', b === modeBtn));
      renderAll();
      return;
    }
    const legBtn = e.target.closest('[data-leg]');
    if (legBtn) {
      state.legFilter = legBtn.dataset.leg;
      document.querySelectorAll('[data-leg]').forEach(b => b.classList.toggle('is-active', b === legBtn));
      renderDays();
      return;
    }
    const toggle = e.target.closest('[data-day-toggle]');
    if (toggle) {
      const box = document.getElementById('hours-' + toggle.dataset.dayToggle);
      const opening = box.hidden;
      box.hidden = !opening;
      toggle.setAttribute('aria-expanded', String(opening));
      toggle.textContent = opening ? 'HIDE HOUR-BY-HOUR ▲' : 'HOUR-BY-HOUR SCHEDULE ▼';
      return;
    }
    if (e.target.id === 'expandAllDays' || e.target.id === 'collapseAllDays') {
      const open = e.target.id === 'expandAllDays';
      document.querySelectorAll('.day-hours').forEach(el => el.hidden = !open);
      document.querySelectorAll('[data-day-toggle]').forEach(btn => {
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? 'HIDE HOUR-BY-HOUR ▲' : 'HOUR-BY-HOUR SCHEDULE ▼';
      });
      return;
    }
    const fTab = e.target.closest('[data-flight-tab]');
    if (fTab) {
      state.flightTab = fTab.dataset.flightTab;
      document.querySelectorAll('[data-flight-tab]').forEach(b => b.classList.toggle('is-active', b === fTab));
      renderFlights();
      return;
    }
    if (e.target.closest('#navToggle')) {
      const nav = document.getElementById('mainNav');
      nav.classList.toggle('is-open');
    }
  });

  document.addEventListener('change', e => {
    if (e.target.matches('[data-check]')) {
      const key = 'bb_2027_prep_' + state.mode;
      const saved = JSON.parse(localStorage.getItem(key) || '{}');
      saved[e.target.dataset.check] = e.target.checked;
      localStorage.setItem(key, JSON.stringify(saved));
      e.target.closest('.check-item').classList.toggle('is-done', e.target.checked);
    }
  });

  renderVideos();
  renderChecklist();
  updateCountdown();
  renderAll();
})();
