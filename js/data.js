/*
 * Single source of thesis data for the companion website.
 * Source: Thesis_Report_v5.docx (Chapters 1-7, Annexure E) and
 * Area_Program_10acres_Sequence_v2.pdf. Values are copied, not estimated.
 * Items marked null or "To be confirmed" are not yet in the thesis.
 */
window.PROJECT = {
  title: "Imaginary Archaeological Center in Narihalla Dam, Sandur",
  shortTitle: "Narihalla Archaeological Center",
  concept: "There is more to be found",
  abstract:
    "An Imaginary Archaeological Center is proposed at Narihalla Dam, Sandur: a District Archaeology Research Center on a 10-acre plot, serving archaeologists who work on the finds and visitors who experience the story of Sandur. The central idea, \"There is more to be found\", is expressed through deliberately empty and reserved spaces for discoveries not yet made. The visitor route is a six-stage sequence from Threshold to Return. The archaeologists' route runs separately, with controlled visual connections. The thesis argues that an archaeological building can be an unfinished instrument of research, open to the future and rooted in its landscape.",
  site: {
    acres: 10,
    sqm: 40469,
    location: "Narihalla Dam, Sandur taluk, Ballari district, Karnataka, India",
    coordinates: null
  },

  // Built-up area by sequence/zone (sqm). Each `spaces` list sums to `area`.
  areaProgram: [
    {
      id: "threshold", name: "Threshold", group: "visitor", stage: 1,
      feeling: "Compression and arrival. Low, narrow, compressed.",
      spaces: [
        ["Entry canopy / drop-off (semi-covered)", 200],
        ["Ticketing / reception (narrow, low ceiling)", 170],
        ["Lockers, security check", 80],
        ["Narrow entry passage / tunnel gallery", 250],
        ["Transition corridor (stone-walled)", 312]
      ]
    },
    {
      id: "release", name: "Release", group: "visitor", stage: 2,
      feeling: "Sudden height, light and openness. First view of the district.",
      spaces: [
        ["Orientation hall / atrium (double-height)", 750],
        ["Orientation theatre (district-wide intro film)", 330],
        ["District model / map installation space", 250],
        ["Viewing terrace (attached, semi-outdoor)", 440],
        ["Cafe-adjacent lounge (soft transition)", 253]
      ]
    },
    {
      id: "immersion", name: "Immersion", group: "visitor", stage: 3,
      feeling: "Dim, intimate, artefact-focused. Galleries sequenced as chapters.",
      spaces: [
        ["Gallery 1: deep time / geology of the district", 580],
        ["Gallery 2: Neolithic toolmakers (Sanganakallu-Kupgal)", 750],
        ["Gallery 3: ashmounds and pastoral life", 500],
        ["Gallery 4: Iron Age / hero stones", 580],
        ["Gallery 5: historic period (temples, Vijayanagara-era)", 660],
        ["Gallery 6: mining history and modern transformation", 500],
        ["Interactive / hands-on discovery zone", 400],
        ["Rotating / temporary exhibition gallery", 650],
        ["Rock art / petroglyph immersive room (digital scans)", 439],
        ["AR/VR immersive theatre, control room and briefing", 220]
      ]
    },
    {
      id: "pause", name: "Pause", group: "visitor", stage: 4,
      feeling: "Bench, view, silence. Lets information settle before the climax.",
      spaces: [
        ["Contemplation courtyard (open to sky)", 420],
        ["Reading / quiet lounge (adjacent to library)", 250],
        ["Children's rest / parent lounge", 170],
        ["Shaded outdoor seating pockets (covered)", 172]
      ]
    },
    {
      id: "climax", name: "Climax", group: "visitor", stage: 5,
      feeling: "The largest, most dramatic space. Overlooks the real landscape.",
      spaces: [
        ["Panoramic viewing hall / final gallery", 580],
        ["Open-air viewing deck (cantilevered or terraced)", 420],
        ["Telescope / interpretive signage points", 90],
        ["Sunset / golden-hour gathering terrace", 124]
      ]
    },
    {
      id: "return", name: "Return", group: "visitor", stage: 6,
      feeling: "Gradual brightening, decompression, practical re-engagement.",
      spaces: [
        ["Museum shop", 210],
        ["Cafe (indoor + covered outdoor)", 580],
        ["Exit lobby / feedback wall", 170],
        ["Amphitheatre (outdoor events, tied to return path)", 420],
        ["Restrooms (public, distributed)", 138]
      ]
    },
    {
      id: "backstage", name: "Backstage: research, education, admin", group: "backstage",
      feeling: "The unseen infrastructure behind the journey.",
      spaces: [
        ["Research and labs (conservation, archaeometry, osteology, archaeobotany, dating prep, imaging, GIS, wet lab)", 2200],
        ["Expanded research labs (aDNA, stable isotope, XRF/spectrometry)", 400],
        ["Collections storage and study collections", 1250],
        ["Library and archive", 1012],
        ["Education wing (classrooms, teaching lab, workshop rooms)", 1100],
        ["Administration (director, curators, staff, security)", 508]
      ]
    },
    {
      id: "support", name: "Support: back-of-house", group: "support",
      feeling: "Fully separated from the visitor journey.",
      spaces: [
        ["Loading dock / receiving", 170],
        ["Crate workshop / fabrication", 250],
        ["Field equipment storage and vehicle garage", 460],
        ["Housekeeping / maintenance", 125],
        ["Electrical / mechanical / HVAC plant", 420],
        ["Fire safety / pump room", 125],
        ["Server / AV control", 170],
        ["Staff changing / lockers", 125],
        ["General / waste storage", 110],
        ["Circulation buffer within support wing", 372]
      ]
    },
    {
      id: "residential", name: "Residential: staff and guest rooms", group: "residential",
      feeling: "Practical for a remote site with limited nearby lodging.",
      spaces: [
        ["Staff quarters (8 units at approx. 35 sqm)", 280],
        ["Staff common room / pantry", 80],
        ["Staff laundry / utility", 60],
        ["Guest rooms for visiting researchers (8 at approx. 28 sqm)", 224],
        ["Guest common lounge", 120],
        ["Guest kitchenette / pantry", 60],
        ["Guest reception", 56]
      ]
    }
  ],

  // Open / landscape area (sqm)
  openArea: [
    ["Vehicular parking (public, staff, buses)", 3055],
    ["Landscaped approach / entry plaza", 2315],
    ["Outdoor exhibit trail / geology-timeline walk", 3055],
    ["Amphitheatre and terrace viewing deck", 1852],
    ["Green buffer / native plantation", 4630],
    ["Service yard / DG / utility area", 1111],
    ["Water bodies and rainwater harvesting features", 1111],
    ["Circulation paths and seating pockets", 1605]
  ],

  // Stated totals in the thesis (used by the test)
  totals: { builtUp: 21735, open: 18734 },

  galleries: [
    { no: 1, name: "Deep Time and Geology", theme: "Deep time and the geology of the district", area: 580 },
    { no: 2, name: "Neolithic Toolmakers", theme: "Neolithic toolmakers, Sanganakallu-Kupgal", area: 750 },
    { no: 3, name: "Ashmounds and Pastoral Life", theme: "Ashmounds and pastoral life", area: 500 },
    { no: 4, name: "Iron Age and Hero Stones", theme: "Iron Age and hero stones", area: 580 },
    { no: 5, name: "Historic Period", theme: "Historic period: temples and the Vijayanagara era", area: 660 },
    { no: 6, name: "Mining History and Modern Transformation", theme: "Mining history and modern transformation", area: 500 }
  ],

  // Stage narrative (Chapter 5.5). Intensity is schematic, NOT measured.
  stages: [
    { name: "Threshold", intent: "Curiosity and anticipation", character: "Compression, controlled entry, low ceilings", text: "Separation from the everyday world. The visitor crosses into another time." },
    { name: "Release", intent: "Relief and openness", character: "Expansion, daylight, view to the landscape", text: "Tension built at the Threshold gives way. The first view of the district and the first artefact." },
    { name: "Immersion", intent: "Absorption and wonder", character: "Galleries sequenced as chapters, dim light", text: "Deep engagement with the story of Sandur, its formation, its people and the cave." },
    { name: "Pause", intent: "Calm and reflection", character: "Quiet, connected to landscape or sky", text: "A breathing point. Benches, views and silence let information settle before the Climax." },
    { name: "Climax", intent: "Awe: discovery is unfinished", character: "Largest and most dramatic volume", text: "The emotional peak. The visitor realises discovery is unfinished and takes part in it." },
    { name: "Return", intent: "Reflection and connection", character: "Decompression to the landscape", text: "The visit re-opens to the landscape, and the visitor returns to the everyday world, changed." }
  ],
  // Design move per stage (thesis design-move table)
  designMoves: {
    Threshold: { spatial: "Compression block with a 2.6 m ceiling; narrow tunnel that tightens; floor slopes gently down.", material: "Thick rough-cut local stone; one slit of light at the end.", empty: "Blank stone niche for the latest find." },
    Release: { spatial: "Burst into double-height atrium; district model at centre; terrace frames real hills.", material: "Large skylight; rammed-earth or stone wall washed by daylight.", empty: "Blank plinth under the skylight, \"next find\"." },
    Immersion: { spatial: "Six chapters as excavation pits at different floor levels, deepening in time; AR/VR as sealed black box.", material: "Narrow openings, directional spot light on objects, no daylight.", empty: "Each gallery ends in an unfilled bay with power and data ready." },
    Pause: { spatial: "Courtyard open to sky; lower ceilings around the edge so the sky feels bigger.", material: "Single tree, water element, stone seating.", empty: "Patch of bare ground left unplanted, a dig-in-waiting." },
    Climax: { spatial: "Tallest volume; one huge frame to the Sandur hills; terraced deck stepping down the slope.", material: "Open or glazed frame; telescope points aligned to real sites.", empty: "Unfinished terrace end pointing to sites not yet excavated." },
    Return: { spatial: "Gradual decompression; cafe and shop open to landscape; amphitheatre for community.", material: "Lighter materials: timber, lime plaster, more glass.", empty: "Feedback wall where visitors add their own stories." }
  },
  intensity: [2, 4, 5, 2, 5, 3], // schematic illustration only, not measured data

  // Checked against secondary sources (web search). No official IMD normals for Sandur were found,
  // so values are shown as reported ranges and remain unverified.
  climate: [
    { parameter: "Climate type", value: "Tropical savanna; hot dry spring, monsoon June to September", source: "Wikipedia (Sanduru); NearWeather; Oysterlist" },
    { parameter: "Recorded all-time high", value: "42.2°C", source: "Wikipedia (Sanduru)" },
    { parameter: "Average April high", value: "About 37.5 to 38°C", source: "Wikipedia (Sanduru); NearWeather" },
    { parameter: "Average annual temperature", value: "About 25.7 to 26.2°C", source: "NearWeather; Oysterlist" },
    { parameter: "Annual rainfall", value: "About 635 to 640 mm (recent station-based estimates); Wikipedia states about 750 mm, above 1,000 mm in some years", source: "NearWeather; Oysterlist; Wikipedia (Sanduru)" },
    { parameter: "Average relative humidity", value: "About 62% annual; about 74% in July, 52% in January", source: "Oysterlist; NearWeather" },
    { parameter: "Wettest months", value: "July to September", source: "NearWeather; Wikipedia (Sanduru)" }
  ],
  climateVerified: false,
  climateNote: "Official IMD district normals for Sandur (Climate of Karnataka report, IMD) are still to be checked. The sources above disagree on rainfall.",

  geology:
    "Sandur lies in the Sandur schist belt, a Neoarchean belt of volcanic and sedimentary rocks. Chadwick (n.d.) reports that the sediments of the Sandur Group were laid down largely in shallow seas, and that granites emplaced during deformation intruded the belt's margins.",

  cave:
    "A Stone Age cave site lies about 2.4 km from Narihalla Dam, at roughly 850 m above sea level. Local reports record microlithic stone tools, animal bones including domesticated cattle and goats, and a thick ash deposit. The Hindu reports the cave's age as at least 10,000 years (The Hindu, n.d.).",

  swot: {
    Strengths: ["Cave with research potential", "Dam and water body", "Ten-acre plot"],
    Weaknesses: ["Remote location; access to be confirmed", "Hot climate with strong seasonal contrast", "Services to be recorded"],
    Opportunities: ["Ongoing exploration of the region", "Visitor interest in the region's prehistory", "Tourism potential to be established"],
    Threats: ["Illegal quarrying reported in a neighbouring taluk", "Protection rules for archaeological sites", "Site constraints to be recorded"]
  },

  caseStudies: [
    {
      name: "Acropolis Museum, Athens",
      meta: "Bernard Tschumi Architects, opened 2009",
      points: [
        "Building raised over excavated remains; glass floors let visitors see the digs.",
        "Parthenon Gallery rotated to follow the temple's cardinal alignment; footprint 39 × 84 m.",
        "Glass envelope about 1,300 sqm. Published fact sheets give slightly different figures."
      ]
    },
    {
      name: "Hampi Archaeological Museum",
      meta: "Kamalapura, opened 1972",
      points: [
        "Sculptures and idols from the Hampi ruins, with two scaled topographic models.",
        "Four sections; the first holds a topography model, the second sculptures. Sections 3 and 4 are not recorded in the sources.",
        "Circulation, structure and climate response: not described in the sources reviewed."
      ]
    }
  ],

  references: [
    "Acropolis Museum. (n.d.). The museum building. https://www.theacropolismuseum.gr/en/museum-building",
    "Acropolis Museum. (n.d.). Architectural fact sheet. https://www.theacropolismuseum.gr/sites/default/files/2021-02/architectural_fact_sheet.pdf",
    "AIA Architect. (2009, May 15). Article on the New Acropolis Museum. https://info.aia.org/aiarchitect/thisweek09/0515/0515d_acropolis.htm",
    "Ancient Monuments and Archaeological Sites and Remains Act. (1958). Government of India.",
    "Bureau of Indian Standards. (2016). National Building Code of India 2016.",
    "Chadwick, B. (n.d.). Lithostratigraphy of the Sandur schist belt, Karnataka. Journal of the Geological Society of India.",
    "Deccan Herald. (n.d.). In Gangavathi, illegal quarrying imperils Neolithic treasures. https://www.deccanherald.com/india/karnataka/in-gangavathi-illegal-quarrying-imperils-neolithic-treasures-951343.html",
    "Givoni, B. (1976). Man, climate and architecture. Applied Science Publishers.",
    "Hocalwire. (n.d.). Unveiling the secrets of Sanduru archaeological discovery. https://federaldbsite.hocalwire.in/category/the-eighth-column/unveiling-the-secrets-of-sanduru-archaeological-discovery-reveals-ancient-human-habitation-139063",
    "Hospet Online. (n.d.). https://hospet.online/?p=15182",
    "Incredible India. (n.d.). Archaeological museum, Hampi. https://www.incredibleindia.gov.in/en/karnataka/hampi/archaeological-museum",
    "Incredible India. (n.d.). Sanganakallu archaeological site. https://www.incredibleindia.gov.in/en/karnataka/ballari/sanganakallu-archaeological-site",
    "India Meteorological Department. (n.d.). Climate of Karnataka. https://imdpune.gov.in/library/public/Climate%20of%20Karnataka.pdf",
    "Karnataka Tourism. (n.d.). Sanganakallu. https://karnatakatourism.org/destinations/sanganakallu",
    "Lonely Planet. (n.d.). Archaeological Museum, Hampi. https://www.lonelyplanet.com/india/karnataka/hampi/attractions/archaeological-museum/a/poi-sig/476344/356316",
    "Pine, B. J., and Gilmore, J. H. (1998). Welcome to the experience economy. Harvard Business Review.",
    "Rapoport, A. (1969). House form and culture. Prentice-Hall.",
    "The Hindu. (n.d.). Report on the Stone Age cave in Sandur taluk.",
    "Trawell. (n.d.). Archeological museum, Hampi. https://www.trawell.in/karnataka/hampi/archeological-museum",
    "Turner, V. (1969). The ritual process: Structure and anti-structure. Aldine.",
    "van Gennep, A. (1960). The rites of passage (M. B. Vizedom and G. L. Caffee, Trans.). University of Chicago Press.",
    "Villageinfo. (n.d.). Dharmapura, Sandur, Ballari. https://villageinfo.in/karnataka/ballari/sandur/dharmapura/",
    "Wikipedia contributors. (n.d.). Sanduru. https://en.wikipedia.org/wiki/Sanduru"
  ],

  openItems: [
    "Site survey: land use, access and traffic, topography, infrastructure, noise",
    "Alternate sites 1 (Sandur town) and 2 (near Dharmapura): details not yet described",
    "Climate charts and verified IMD district data",
    "Construction details and embodied energy of the materials (local stone, rammed earth, bamboo)",
    "Archaeologists' landscape contents",
    "Event types and capacity",
    "Structural approach (to be confirmed with an engineer)"
  ]
};
