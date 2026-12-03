/* Source-derived itineraries with Google Flights prices checked 2026-12-03. */
const BB_ASIA_AU_FLIGHTS = [
  [
    "Jun 25",
    "NYC → BNE",
    "American + Jetstar · JFK 5:30 PM → BNE 11:00 AM Jun 27 · via LAX and SYD",
    4781,
    "https://www.google.com/travel/flights/search?tfs=CBwQAhokEgoyMDI3LTA2LTI1ag0IAhIJL20vMDJfMjg2cgcIARIDQk5FQAFAAUABQAFAAUABSAFwAYIBCwj___________8BmAEC&hl=en&curr=USD"
  ],
  [
    "Jul 6",
    "BNE → SYD",
    "Jetstar · 2:10 PM → 3:45 PM · nonstop",
    434,
    "https://www.google.com/travel/flights/search?tfs=CBwQAhoeEgoyMDI3LTA3LTA2agcIARIDQk5FcgcIARIDU1lEQAFAAUABQAFAAUABSAFwAYIBCwj___________8BmAEC&hl=en&curr=USD"
  ]
];

window.BB_ASIA_PLANS = {
  "dalat": {
    "file": "da-lat.html",
    "name": "Đà Lạt + Ho Chi Minh City",
    "subtitle": "Highland adventures & Vietnam",
    "headline": "Đà Lạt: <br/><em>Highlands, Gardens &amp; Waterfalls.</em>",
    "lead": "A seven-day Vietnam extension with vintage rail, flower gardens, Mongo Land, flexible adventure days and one final night in Ho Chi Minh City.",
    "leg": "vietnam",
    "departure": "Jul 10",
    "end": "Jul 16 departure; Jul 17 NYC arrival on listed flight",
    "sydneyNights": 4,
    "postNights": "6 planned nights (overnight bus may replace first hotel night)",
    "photos": [
      {
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Da%20Lat%20-%20Viet%20Nam.jpg?width=1280",
        "source": "https://commons.wikimedia.org/wiki/File:Da_Lat_-_Viet_Nam.jpg",
        "credit": "Tuong Lam Photos",
        "license": "BY-SA 4.0",
        "caption": "Đà Lạt"
      },
      {
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Da%20Lat%20-%20Train%20Station.jpg?width=1280",
        "source": "https://commons.wikimedia.org/wiki/File:Da_Lat_-_Train_Station.jpg",
        "credit": "P. Hughes",
        "license": "BY 4.0",
        "caption": "Vintage railway station"
      },
      {
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Pongour%20Waterfall%2C%20Dalat.jpg?width=1280",
        "source": "https://commons.wikimedia.org/wiki/File:Pongour_Waterfall%2C_Dalat.jpg",
        "credit": "Rick McCharles",
        "license": "BY 4.0",
        "caption": "Pongour Waterfall"
      },
      {
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Ho%20Chi%20Minh%20City%2C%20City%20Hall%2C%202020-01%20CN-01.jpg?width=1280",
        "source": "https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_City%2C_City_Hall%2C_2020-01_CN-01.jpg",
        "credit": "Steffen Schmitz (Carschten)",
        "license": "BY-SA 4.0",
        "caption": "Ho Chi Minh City"
      }
    ],
    "route": [
      "NYC · Jun 25",
      "Brisbane · 9 nts",
      "Sydney · 4 nts",
      "Đà Lạt · Jul 10–15",
      "Ho Chi Minh City · Jul 15–16",
      "NYC · Jul 17"
    ],
    "videos": [
      [
        "https://www.tiktok.com/t/ZPN4CwHFd/",
        "De Light Park",
        "Submitted video preview"
      ],
      [
        "https://www.tiktok.com/t/ZPN499e1r/",
        "Optional countryside activity",
        "Submitted video preview"
      ],
      [
        "https://www.tiktok.com/t/ZPN4p4Gov/",
        "De Light Park at night",
        "Submitted video preview"
      ]
    ],
    "days": [
      {
        "day": 16,
        "date": "Sat, Jul 10",
        "leg": "vietnam",
        "legLabel": "LEG 2 · VIETNAM",
        "title": "Fly Sydney → Ho Chi Minh City → Đà Lạt",
        "summary": "Nonstop to SGN, then take an overnight sleeper bus or connect to Liên Khương Airport (DLI).",
        "tags": [
          "8h 35–55m flight",
          "~$238/pp displayed fare",
          "$18 sleeper bus allowance"
        ],
        "hours": [
          [
            "10:15 AM–4:05 PM",
            "Vietjet nonstop to Ho Chi Minh City. Allow time to clear immigration and reach the overnight bus."
          ],
          [
            "After arrival",
            "Preferred: sleeper bus to Đà Lạt (6–8 hours; reclining berths, private cabins on some services). Alternative: flight SGN → DLI (about one hour; source cites $70 round-trip, not a one-way quote)."
          ],
          [
            "On arrival",
            "Transfer to hotel; DLI airport taxi takes roughly 40–50 minutes. A Ho Chi Minh City stopover is optional, but would shift the following schedule."
          ]
        ],
        "photo": "https://commons.wikimedia.org/wiki/Special:FilePath/Da%20Lat%20-%20Viet%20Nam.jpg?width=1280",
        "tip": "If the overnight bus arrives the next morning, adjust the railway day rather than rushing."
      },
      {
        "day": 17,
        "date": "Sun, Jul 11",
        "leg": "vietnam",
        "legLabel": "LEG 2 · VIETNAM",
        "title": "Vintage Train, Hydrangeas & Crazy House",
        "summary": "Ride the scenic train to Trại Mát, explore flower fields and unusual architecture.",
        "tags": [
          "$23–39/pp source estimate",
          "Optional pagoda stop"
        ],
        "hours": [
          [
            "8:15–9:30 AM",
            "Explore Đà Lạt Railway Station."
          ],
          [
            "9:55–10:25 AM",
            "Scenic train to Trại Mát."
          ],
          [
            "10:25–11:30 AM",
            "Optional Glass Bottle Pagoda (Linh Phước); skip if anyone prefers."
          ],
          [
            "11:30–11:45 AM",
            "Grab to hydrangea fields."
          ],
          [
            "11:45 AM–12:30 PM",
            "Flowers and photos."
          ],
          [
            "12:30–1:15 PM",
            "Grab toward Crazy House."
          ],
          [
            "1:15–2:30 PM",
            "Explore Crazy House architecture, if time and energy allow."
          ],
          [
            "2:30–3:45 PM",
            "Return to hotel and lunch."
          ],
          [
            "Evening",
            "Optional De Light Park."
          ]
        ],
        "photo": "https://commons.wikimedia.org/wiki/Special:FilePath/Da%20Lat%20-%20Train%20Station.jpg?width=1280"
      },
      {
        "day": 18,
        "date": "Mon, Jul 12",
        "leg": "vietnam",
        "legLabel": "LEG 2 · VIETNAM",
        "title": "Lumiere, Fresh Garden & Maze Bar",
        "summary": "Art, gardens, rest and optional evening maze café/bar.",
        "tags": [
          "$17–24/pp source estimate"
        ],
        "hours": [
          [
            "9:00–10:30 AM",
            "Lumiere."
          ],
          [
            "10:30–11:00 AM",
            "Grab to Fresh Garden."
          ],
          [
            "11:00 AM–1:00 PM",
            "Fresh Garden."
          ],
          [
            "1:00–2:00 PM",
            "Lunch."
          ],
          [
            "2:00–5:30 PM",
            "Hotel/rest."
          ],
          [
            "6:30–8:00 PM",
            "Optional Maze Bar."
          ]
        ]
      },
      {
        "day": 19,
        "date": "Tue, Jul 13",
        "leg": "vietnam",
        "legLabel": "LEG 2 · VIETNAM",
        "title": "Mongo Land & Go-Karts",
        "summary": "Priority adventure day with giant rainbow slides, animals and optional nearby farm or coffee stops.",
        "tags": [
          "$20–30/pp activities",
          "30–45 min drive each way"
        ],
        "hours": [
          [
            "8:15–9:00 AM",
            "Grab to Mongo Land (source: $6–10 per car one way)."
          ],
          [
            "9:00–9:15 AM",
            "Tickets and explore."
          ],
          [
            "9:15–9:50 AM",
            "Rainbow tubing and grass slides."
          ],
          [
            "9:50–10:15 AM",
            "Go-karts or archery."
          ],
          [
            "10:15–10:45 AM",
            "Animal area; capybaras if available."
          ],
          [
            "10:45–11:30 AM",
            "Mongolian-style tents, photo areas and drinks."
          ],
          [
            "11:30 AM–12:15 PM",
            "Return to hotel."
          ],
          [
            "Afternoon",
            "Lunch, rest or nearby farm/coffee stop; separate Mario Kart-style ride if desired."
          ]
        ]
      },
      {
        "day": 20,
        "date": "Wed, Jul 14",
        "leg": "vietnam",
        "legLabel": "LEG 2 · VIETNAM",
        "title": "Flexible Adventure & Waterfalls",
        "summary": "Choose a waterfall, countryside, spa or adventure based on weather and energy.",
        "tags": [
          "Waterfall tour ~$23",
          "Optional canyoning ~$60–80"
        ],
        "hours": [
          [
            "Morning",
            "Pongour Waterfall and countryside hikes, or guided canyoning only if conditions and safety are appropriate."
          ],
          [
            "Alternative",
            "The proposal includes ostrich riding; verify availability, operator weight restrictions and animal welfare before considering it."
          ],
          [
            "Afternoon",
            "Lakes, gardens, cafés and terraces (including Trạm Kí Ức), markets, spas, onsen or hot springs."
          ],
          [
            "Evening",
            "Optional De Light Park."
          ]
        ],
        "photo": "https://commons.wikimedia.org/wiki/Special:FilePath/Pongour%20Waterfall%2C%20Dalat.jpg?width=1280"
      },
      {
        "day": 21,
        "date": "Thu, Jul 15",
        "leg": "vietnam",
        "legLabel": "LEG 2 · VIETNAM",
        "title": "Fly to Ho Chi Minh City",
        "summary": "One final night in the city; choose a cultural show, museum or excursion.",
        "tags": [
          "DLI → SGN",
          "~$46/pp displayed fare"
        ],
        "hours": [
          [
            "7:50–8:45 AM",
            "Vietjet nonstop to Ho Chi Minh City. Allow time for the road transfer to DLI."
          ],
          [
            "Afternoon",
            "Explore the city, Fine Arts Museum, optional Jade Emperor Pagoda or Vietnam War-era Củ Chi tunnels if timing permits."
          ],
          [
            "Evening",
            "Optional water puppet show or À Ố Show featuring Vietnamese acrobatics, music and bamboo props."
          ]
        ],
        "photo": "https://commons.wikimedia.org/wiki/Special:FilePath/Ho%20Chi%20Minh%20City%2C%20City%20Hall%2C%202020-01%20CN-01.jpg?width=1280"
      },
      {
        "day": 22,
        "date": "Fri, Jul 16",
        "leg": "vietnam",
        "legLabel": "LEG 2 · VIETNAM",
        "title": "Fly Home",
        "summary": "Depart Ho Chi Minh City in the afternoon and arrive in New York the following morning on the listed Emirates flight.",
        "tags": [
          "SGN → NYC",
          "~$730/pp displayed fare"
        ],
        "hours": [
          [
            "5:10 PM",
            "Emirates via Dubai, arriving at JFK at 8:50 AM on Saturday, Jul 17."
          ]
        ]
      }
    ],
    "budget": [
      [
        "Lodging",
        "Đà Lạt: up to 5 shared-room nights × $36/room ÷ 2 ($90); HCMC 1 night × $60/room ÷ 2 ($30). Overnight bus may reduce lodging by one night.",
        "$36–60/room/night",
        120,
        "Budget Your Trip · Đà Lạt",
        "https://www.budgetyourtrip.com/vietnam/da-lat"
      ],
      [
        "Food",
        "Six days in Vietnam including HCMC; $14/day Đà Lạt traveler average plus city/travel allowance.",
        "~$19/day",
        115,
        "Budget Your Trip · Đà Lạt",
        "https://www.budgetyourtrip.com/vietnam/da-lat"
      ],
      [
        "Transport",
        "Grab rides, airport transfers and local transport; shared across six where practical.",
        "Estimated",
        45,
        "Local transport benchmark",
        "https://www.budgetyourtrip.com/vietnam/da-lat"
      ],
      [
        "Transport",
        "SGN → Đà Lạt sleeper bus; current 12Go example $12.96.",
        "$11–19 source range",
        18,
        "12Go",
        "https://12go.asia/en/bus/ho-chi-minh-city/da-lat"
      ],
      [
        "Activities",
        "Railway/gardens/Crazy House $31, Lumiere/Fresh Garden $21, Mongo Land $25, waterfall tour $23, HCMC show/city $30, misc. $15. Canyoning is optional upgrade (roughly $60–80 rather than $23 waterfall tour).",
        "Mixed source & planning allowances",
        145,
        "Tour comparison + submitted PDF",
        "https://tourchecker.com/da-lat/tours/"
      ],
      [
        "Essentials",
        "Single-entry Vietnam e-visa",
        "US$25",
        25,
        "Vietnam Immigration",
        "https://evisa.gov.vn/"
      ],
      [
        "Baggage",
        "Checked baggage reserve across extension flights; verify fare bundles",
        "Estimated",
        100,
        "Planning allowance",
        "#flights"
      ],
      [
        "Essentials",
        "Remaining 40% travel insurance ($80) and eSIM ($15), consistent with Australia baseline",
        "Estimated",
        95,
        "Existing plan / allowance",
        "#prep"
      ],
      [
        "Contingency",
        "Unpriced transfers, minor admission changes and currency variation",
        "Estimated",
        50,
        "Planning reserve",
        "#prep"
      ]
    ],
    "budgetNote": "USD per person. Airfare uses exact-date Google Flights results for six adults checked Dec 3, 2026. The budget includes separate baggage reserves. Sydney costs reflect four nights. Vietnam lodging assumes three shared rooms, including one night in Ho Chi Minh City. The sleeper bus may replace the first Đà Lạt hotel night. Canyoning and other optional upgrades are outside this budget.",
    "flights": [
      [
        "Jul 10",
        "SYD → SGN",
        "Vietjet · 10:15 AM → 4:05 PM · nonstop",
        1426,
        "https://www.google.com/travel/flights/search?tfs=CBwQAhoeEgoyMDI3LTA3LTEwagcIARIDU1lEcgcIARIDU0dOQAFAAUABQAFAAUABSAFwAYIBCwj___________8BmAEC&tfu=EgoIABAAGAAgAigB&hl=en&curr=USD"
      ],
      [
        "Jul 10/11",
        "SGN → Đà Lạt",
        "Sleeper bus · 6–8 h · $18/person planning allowance",
        null,
        "https://12go.asia/en/bus/ho-chi-minh-city/da-lat"
      ],
      [
        "Jul 15",
        "DLI → SGN",
        "Vietjet · 7:50 AM → 8:45 AM · nonstop",
        277,
        "https://www.google.com/travel/flights/search?tfs=CBwQAhoeEgoyMDI3LTA3LTE1agcIARIDRExJcgcIARIDU0dOQAFAAUABQAFAAUABSAFwAYIBCwj___________8BmAEC&hl=en&curr=USD"
      ],
      [
        "Jul 16",
        "SGN → NYC",
        "Emirates · 5:10 PM → JFK 8:50 AM Jul 17 · via Dubai",
        4378,
        "https://www.google.com/travel/flights/search?tfs=CBwQAhokEgoyMDI3LTA3LTE2agcIARIDU0dOcg0IAhIJL20vMDJfMjg2QAFAAUABQAFAAUABSAFwAYIBCwj___________8BmAEC&tfu=EgoIABAAGAAgAigB&hl=en&curr=USD"
      ]
    ],
    "checklist": [
      "Apply for Vietnam e-visa; proposal allows 2–4 weeks before departure; confirm current rules and passport validity.",
      "Confirm six seats, baggage, connections and actual return date before booking.",
      "Reserve sleeper bus or flight and verify check-in after overnight arrival.",
      "Book shared rooms in Đà Lạt and one night in Ho Chi Minh City.",
      "Confirm railway times, optional shows and adventure operator safety; allow for rainy weather.",
      "Confirm optional religious-site visits are comfortable for everyone."
    ],
    "gotchas": [
      [
        "Overnight transfer",
        "Sleeper bus may replace the first hotel night; do not assume the following morning is fully available."
      ],
      [
        "Cost scope",
        "The weekly ground estimate and alternate airfare have unclear inclusions. Check hotel, baggage and visa costs before committing."
      ],
      [
        "Optional adventures",
        "Canyoning is weather and operator dependent; assess animal welfare and restrictions for any animal activity."
      ]
    ]
  },
  "singapore": {
    "file": "singapore.html",
    "name": "Singapore",
    "subtitle": "Gardens, wildlife & island beaches",
    "headline": "Singapore:<br/><em>Gardens, Wildlife &amp; Island Beaches.</em>",
    "lead": "Six days in Singapore after an extra day in Sydney: Universal Studios, Gardens by the Bay, pandas, beach options, a flexible day and Jewel Changi.",
    "leg": "singapore",
    "departure": "Jul 12",
    "end": "Jul 17 departure; Jul 18 NYC arrival on listed flight",
    "sydneyNights": 6,
    "postNights": "5 nights",
    "photos": [
      {
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Singapore%20-%20Supertree%20Grove%2C%20Gardens%20by%20the%20Bay.jpg?width=1280",
        "source": "https://commons.wikimedia.org/wiki/File:Singapore_-_Supertree_Grove%2C_Gardens_by_the_Bay.jpg",
        "credit": "DINS-COM",
        "license": "BY-SA 4.0",
        "caption": "Supertree Grove"
      },
      {
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Supertree%20Grove%2C%20Gardens%20by%20the%20Bay%2C%20Singapore.jpg?width=1280",
        "source": "https://commons.wikimedia.org/wiki/File:Supertree_Grove%2C_Gardens_by_the_Bay%2C_Singapore.jpg",
        "credit": "Ralff Nestor Nacor",
        "license": "BY 4.0",
        "caption": "Gardens by the Bay"
      },
      {
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Palawan%20Beach%2C%20Singapore.jpg?width=1280",
        "source": "https://commons.wikimedia.org/wiki/File:Palawan_Beach%2C_Singapore.jpg",
        "credit": "Keneckert",
        "license": "BY-SA 4.0",
        "caption": "Sentosa beach"
      },
      {
        "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Jewel%20Changi%20Airport%20Rain%20Vortex%20at%20night.jpg?width=1280",
        "source": "https://commons.wikimedia.org/wiki/File:Jewel_Changi_Airport_Rain_Vortex_at_night.jpg",
        "credit": "Bennv3771",
        "license": "BY-SA 4.0",
        "caption": "Jewel Changi"
      }
    ],
    "route": [
      "NYC · Jun 25",
      "Brisbane · 9 nts",
      "Sydney · 6 nts",
      "Singapore · Jul 12–17",
      "NYC · Jul 18"
    ],
    "videos": [
      [
        "https://www.tiktok.com/t/ZPN4QRHDM/",
        "Night Safari",
        "Submitted video preview"
      ]
    ],
    "days": [
      {
        "day": 18,
        "date": "Mon, Jul 12",
        "leg": "singapore",
        "legLabel": "LEG 2 · SINGAPORE",
        "title": "Fly Sydney → Singapore & Light Shows",
        "summary": "Nonstop flight, hotel check-in and optional evening shows if the group has energy.",
        "tags": [
          "8–9h flight",
          "~$268/pp displayed fare",
          "Free light shows"
        ],
        "hours": [
          [
            "1:00–7:30 PM",
            "Scoot nonstop to Changi, followed by hotel check-in."
          ],
          [
            "Evening",
            "Optional Garden Rhapsody at Supertree Grove (proposal lists 7:45 and 8:45 PM; recheck 2027 times) or Spectra at Marina Bay Sands."
          ],
          [
            "Dinner",
            "Hawker centre or food court. Source estimates S$10–30 food and S$3–15 transport."
          ]
        ],
        "photo": "https://commons.wikimedia.org/wiki/Special:FilePath/Singapore%20-%20Supertree%20Grove%2C%20Gardens%20by%20the%20Bay.jpg?width=1280"
      },
      {
        "day": 19,
        "date": "Tue, Jul 13",
        "leg": "singapore",
        "legLabel": "LEG 2 · SINGAPORE",
        "title": "Universal Studios Singapore",
        "summary": "Full theme-park day with air-conditioned breaks between outdoor rides.",
        "tags": [
          "S$76 adult published reference (~$60)"
        ],
        "hours": [
          [
            "Morning",
            "Head to Universal Studios; arrive near opening, subject to published hours."
          ],
          [
            "Afternoon",
            "Rides, shows and indoor cooling breaks."
          ],
          [
            "Evening",
            "Dinner and return to hotel."
          ]
        ]
      },
      {
        "day": 20,
        "date": "Wed, Jul 14",
        "leg": "singapore",
        "legLabel": "LEG 2 · SINGAPORE",
        "title": "Gardens by the Bay & Arab Street",
        "summary": "Visit the Cloud Forest and Flower Dome, wander Arab Street/Bugis and catch a missed light show.",
        "tags": [
          "S$46 adult (~$36)",
          "Free street strolls"
        ],
        "hours": [
          [
            "Morning",
            "Cloud Forest and Flower Dome."
          ],
          [
            "Afternoon",
            "Arab Street and Bugis; lunch and rest."
          ],
          [
            "Evening",
            "Free Garden Rhapsody or Spectra if missed; optional illuminated Mario Kart-style ride (operator and price TBD)."
          ]
        ],
        "photo": "https://commons.wikimedia.org/wiki/Special:FilePath/Supertree%20Grove%2C%20Gardens%20by%20the%20Bay%2C%20Singapore.jpg?width=1280"
      },
      {
        "day": 21,
        "date": "Thu, Jul 15",
        "leg": "singapore",
        "legLabel": "LEG 2 · SINGAPORE",
        "title": "Mandai Wildlife / Beach Alternative",
        "summary": "Prioritize pandas with indoor/shaded breaks; the source also assigns the beach to this date.",
        "tags": [
          "River Wonders S$45 (~$35)",
          "Beach or aquarium alternative"
        ],
        "hours": [
          [
            "Morning",
            "Mandai wildlife day; verify the correct panda ticket/park (River Wonders) and avoid overpacking the day."
          ],
          [
            "Afternoon",
            "Rest or continue wildlife visit; alternative: Sentosa or Lazarus Island beach or aquarium."
          ],
          [
            "Evening",
            "Optional Night Safari if daytime heat is a concern, or beach light show ($10–20 source estimate)."
          ]
        ],
        "photo": "https://commons.wikimedia.org/wiki/Special:FilePath/Palawan%20Beach%2C%20Singapore.jpg?width=1280",
        "tip": "The source labels both zoo and beach July 15. Beach can replace wildlife today or move to the flexible July 16; keep rest time."
      },
      {
        "day": 22,
        "date": "Fri, Jul 16",
        "leg": "singapore",
        "legLabel": "LEG 2 · SINGAPORE",
        "title": "Protected Free Day & Optional Beach",
        "summary": "Recover, visit a beach or pick one optional excursion rather than stacking activities.",
        "tags": [
          "Flexible day",
          "Optional cross-border excursions"
        ],
        "hours": [
          [
            "Morning",
            "Rest, or Sentosa/Lazarus beach (aquarium alternative). Optional scenic McDonald’s stop; exact location to confirm."
          ],
          [
            "Day-trip alternatives",
            "LEGOLAND Malaysia (~2h bus per proposal) or Bintan, Indonesia (~1h ferry; $100 round-trip estimate). Verify border entry, ferry schedules and return buffer."
          ],
          [
            "Local alternatives",
            "Cable car, hot spring/Japanese onsen, Joo Chiat Road, sensory gardens, Jurong Lake Gardens, ArtScience Museum/teamLab."
          ],
          [
            "Evening",
            "Optional Sentosa beach light show or early night."
          ]
        ]
      },
      {
        "day": 23,
        "date": "Sat, Jul 17",
        "leg": "singapore",
        "legLabel": "LEG 2 · SINGAPORE",
        "title": "Jewel Changi & Fly Home",
        "summary": "Arrive early to see the Rain Vortex and airport attractions before departing.",
        "tags": [
          "Jewel free viewing",
          "~$768/pp displayed fare"
        ],
        "hours": [
          [
            "Before flight",
            "Check out and reach Changi with extra time for Jewel and the Rain Vortex."
          ],
          [
            "10:50 PM",
            "Korean Air via Seoul, arriving at JFK at 10:00 AM on Sunday, Jul 18."
          ]
        ],
        "photo": "https://commons.wikimedia.org/wiki/Special:FilePath/Jewel%20Changi%20Airport%20Rain%20Vortex%20at%20night.jpg?width=1280"
      }
    ],
    "budget": [
      [
        "Lodging",
        "Five nights, three shared rooms. July 2027 ibis budget Clarke Quay sample $144/room/night; allow $160 gross per room for fees and date variation.",
        "$160/room × 5 ÷ 2",
        400,
        "TravelDeals July benchmark",
        "https://traveldeals.com/stays/singapore/ibis-budget-singapore-clarke-quay"
      ],
      [
        "Food",
        "Six days of mostly hawker meals, plus theme park and airport allowance.",
        "~$25/day",
        150,
        "Singapore hawker food price guide",
        "https://tdmcglobal.com/blog/singapore-street-food-prices-guide"
      ],
      [
        "Transport",
        "MRT/bus: 5-day tourist pass S$45, plus airport/day-six transit and shared rides.",
        "S$45 + extras",
        60,
        "Singapore Tourist Pass",
        "https://thesingaporetouristpass.com.sg/faq/singapore-tourist-pass/"
      ],
      [
        "Activities",
        "Universal Studios adult: operator published usual price S$76 (promotion reference; date price may vary).",
        "S$76",
        60,
        "Resorts World Sentosa",
        "https://www.rwsentosa.com/en/promotions/upi-exclusive"
      ],
      [
        "Activities",
        "Flower Dome + Cloud Forest nonresident adult admission.",
        "S$46",
        36,
        "Gardens by the Bay",
        "https://www.gardensbythebay.com.sg/en/frequently-asked-questions/general.html"
      ],
      [
        "Activities",
        "River Wonders nonresident adult admission; pandas; separate from Singapore Zoo/Night Safari.",
        "S$45",
        35,
        "Mandai Wildlife Reserve",
        "https://www.mandai.com/en/tickets-and-passes/single-attractions/river-wonders.html"
      ],
      [
        "Activities",
        "Sentosa beach light show allowance; beach/free light shows otherwise free.",
        "Estimated",
        16,
        "Mount Faber Leisure",
        "https://mountfaberleisure.com/attraction/wings-of-time-fireworks-symphony"
      ],
      [
        "Activities",
        "Flexible-day local activity allowance; not a Bintan/Malaysia excursion.",
        "Estimated",
        33,
        "Planning allowance",
        "#schedule"
      ],
      [
        "Baggage",
        "Checked baggage reserve across extension flights; verify fare bundles",
        "Estimated",
        100,
        "Planning allowance",
        "#flights"
      ],
      [
        "Essentials",
        "Remaining 40% travel insurance ($80) and eSIM ($15), consistent with Australia baseline",
        "Estimated",
        95,
        "Existing plan / allowance",
        "#prep"
      ],
      [
        "Contingency",
        "Unpriced local transfers, ticket changes and currency variation",
        "Estimated",
        70,
        "Planning reserve",
        "#prep"
      ]
    ],
    "budgetNote": "USD per person. Airfare uses exact-date Google Flights results for six adults checked Dec 3, 2026. The budget includes separate baggage reserves. Sydney costs reflect six nights. Singapore lodging assumes five nights in three shared rooms. SGD conversions use a planning rate of US$0.78/S$1. Cross-border excursions, extra wildlife parks and premium activities are outside this budget.",
    "flights": [
      [
        "Jul 12",
        "SYD → SIN",
        "Scoot · 1:00 PM → 7:30 PM · nonstop",
        1610,
        "https://www.google.com/travel/flights/search?tfs=CBwQAhoeEgoyMDI3LTA3LTEyagcIARIDU1lEcgcIARIDU0lOQAFAAUABQAFAAUABSAFwAYIBCwj___________8BmAEC&tfu=EgoIABAAGAAgAigB&hl=en&curr=USD"
      ],
      [
        "Jul 17",
        "SIN → NYC",
        "Korean Air · 10:50 PM → JFK 10:00 AM Jul 18 · via Seoul",
        4606,
        "https://www.google.com/travel/flights/search?tfs=CBwQAhokEgoyMDI3LTA3LTE3agcIARIDU0lOcg0IAhIJL20vMDJfMjg2QAFAAUABQAFAAUABSAFwAYIBCwj___________8BmAEC&tfu=EgoIABAAGAAgAigB&hl=en&curr=USD"
      ]
    ],
    "checklist": [
      "Confirm six seats, baggage and actual return arrival date before booking.",
      "Confirm entry requirements for Singapore and any optional Malaysia or Indonesia trip.",
      "Reserve five nights in Singapore (three shared hotel rooms); verify quoted SGD rates and taxes.",
      "Book Universal Studios and Gardens by the Bay tickets; check panda access and park-specific admission.",
      "Check 2027 light show schedules; preserve indoor breaks and a recovery day.",
      "Leave ample airport time for Jewel and check-in."
    ],
    "gotchas": [
      [
        "Heat and humidity",
        "Build in indoor/shaded breaks; the beach and aquarium are alternatives rather than obligations."
      ],
      [
        "July 15 conflict",
        "The PDF lists zoo and beach on the same day. Choose one or move the beach to the free day."
      ],
      [
        "Border trips",
        "Optional Malaysia and Indonesia trips require separate entry checks and sufficient transport buffers."
      ]
    ]
  }
};
