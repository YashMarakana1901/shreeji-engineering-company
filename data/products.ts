export type Product = {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  icon: string;
};

export type Category = {
  id: string;
  label: string;
  icon: string;
  color: string;
};

export const categories: Category[] = [
  { id: "all", label: "All Products", icon: "🛡️", color: "#e8b820" },
  { id: "ppe", label: "PPE", icon: "⛑️", color: "#f59e0b" },
  { id: "fall-protection", label: "Fall Protection", icon: "🪝", color: "#ef4444" },
  { id: "lifeline", label: "Lifeline & Rescue", icon: "🧗", color: "#8b5cf6" },
  { id: "road-safety", label: "Road Safety", icon: "🚦", color: "#3b82f6" },
  { id: "fire-safety", label: "Fire Safety", icon: "🧯", color: "#f97316" },
  { id: "lifting", label: "Lifting Material", icon: "⛓️", color: "#10b981" },
];

export const products: Product[] = [
  // ── PPE: Safety Helmets ──────────────────────────────────
  { id: "h1", name: "UI1211 Nape Helmet", category: "ppe", subcategory: "Safety Helmet", icon: "⛑️" },
  { id: "h2", name: "Ultra Pro 3000", category: "ppe", subcategory: "Safety Helmet", icon: "⛑️" },
  { id: "h3", name: "Proton 4000", category: "ppe", subcategory: "Safety Helmet", icon: "⛑️" },
  { id: "h4", name: "Ultra 5000", category: "ppe", subcategory: "Safety Helmet", icon: "⛑️" },
  { id: "h5", name: "Fusion 6000", category: "ppe", subcategory: "Safety Helmet", icon: "⛑️" },
  { id: "h6", name: "Ultra Vent 7000", category: "ppe", subcategory: "Safety Helmet", icon: "⛑️" },
  { id: "h7", name: "Vista 8000", category: "ppe", subcategory: "Safety Helmet", icon: "⛑️" },
  { id: "h8", name: "UI 1411 Loader", category: "ppe", subcategory: "Safety Helmet", icon: "⛑️" },
  { id: "h9", name: "Thermo Guard 9000", category: "ppe", subcategory: "Safety Helmet", icon: "⛑️" },
  { id: "h10", name: "Bump Cap", category: "ppe", subcategory: "Safety Helmet", icon: "⛑️" },

  // ── PPE: Face Shield ─────────────────────────────────────
  { id: "fs1", name: "FC 58 With Carrier", category: "ppe", subcategory: "Face Shield", icon: "🥽" },
  { id: "fs2", name: "FC 60", category: "ppe", subcategory: "Face Shield", icon: "🥽" },
  { id: "fs3", name: "A3 Face Shield Carrier", category: "ppe", subcategory: "Face Shield", icon: "🥽" },
  { id: "fs4", name: "A4 Aluminium Carrier", category: "ppe", subcategory: "Face Shield", icon: "🥽" },
  { id: "fs5", name: "FC 48 Welding", category: "ppe", subcategory: "Face Shield", icon: "🥽" },
  { id: "fs6", name: "6PAU Welding", category: "ppe", subcategory: "Face Shield", icon: "🥽" },
  { id: "fs7", name: "6PAV Welding", category: "ppe", subcategory: "Face Shield", icon: "🥽" },
  { id: "fs8", name: "6PA3 Welding", category: "ppe", subcategory: "Face Shield", icon: "🥽" },
  { id: "fs9", name: "B10 Rachet Type", category: "ppe", subcategory: "Face Shield", icon: "🥽" },
  { id: "fs10", name: "Clear Strechable Long", category: "ppe", subcategory: "Face Shield", icon: "🥽" },

  // ── PPE: Eye Protection ──────────────────────────────────
  { id: "ep1", name: "Evo Light Goggles", category: "ppe", subcategory: "Eye Protection", icon: "👓" },
  { id: "ep2", name: "RX I Goggles", category: "ppe", subcategory: "Eye Protection", icon: "👓" },
  { id: "ep3", name: "G Mesh Goggles", category: "ppe", subcategory: "Eye Protection", icon: "👓" },
  { id: "ep4", name: "Twister Goggles", category: "ppe", subcategory: "Eye Protection", icon: "👓" },
  { id: "ep5", name: "G 250 Goggles", category: "ppe", subcategory: "Eye Protection", icon: "👓" },
  { id: "ep6", name: "Edge Light", category: "ppe", subcategory: "Eye Protection", icon: "👓" },
  { id: "ep7", name: "Edge Over", category: "ppe", subcategory: "Eye Protection", icon: "👓" },
  { id: "ep8", name: "UD 39 / UD 31 / UD 71", category: "ppe", subcategory: "Eye Protection", icon: "👓" },
  { id: "ep9", name: "Ultra View", category: "ppe", subcategory: "Eye Protection", icon: "👓" },
  { id: "ep10", name: "Galaxy Duo", category: "ppe", subcategory: "Eye Protection", icon: "👓" },
  { id: "ep11", name: "Punk Type", category: "ppe", subcategory: "Eye Protection", icon: "👓" },
  { id: "ep12", name: "Leather Type", category: "ppe", subcategory: "Eye Protection", icon: "👓" },

  // ── PPE: Ear Protection & Masks ──────────────────────────
  { id: "ear1", name: "EP 01 Reusable Ear Plug", category: "ppe", subcategory: "Ear Protection", icon: "🎧" },
  { id: "ear2", name: "Ear Plug Dispenser", category: "ppe", subcategory: "Ear Protection", icon: "🎧" },
  { id: "ear3", name: "ET 20 / ET 40 / ET 50", category: "ppe", subcategory: "Ear Protection", icon: "🎧" },
  { id: "ear4", name: "EY2 1 / EY22 1 / EY66 1", category: "ppe", subcategory: "Ear Protection", icon: "🎧" },
  { id: "ear5", name: "3M Ear Muff", category: "ppe", subcategory: "Ear Protection", icon: "🎧" },
  { id: "mask1", name: "Cotton / Disposable Mask", category: "ppe", subcategory: "Face Mask", icon: "😷" },
  { id: "mask2", name: "Venus V44 / V500 / V800", category: "ppe", subcategory: "Face Mask", icon: "😷" },
  { id: "mask3", name: "Respiratory Mask", category: "ppe", subcategory: "Face Mask", icon: "😷" },
  { id: "mask4", name: "Full Face Mask", category: "ppe", subcategory: "Face Mask", icon: "😷" },
  { id: "mask5", name: "3M N95 / 3M 9004", category: "ppe", subcategory: "Face Mask", icon: "😷" },
  { id: "mask6", name: "Venus SCBA", category: "ppe", subcategory: "Face Mask", icon: "😷" },
  { id: "mask7", name: "Venus V420 V / V666", category: "ppe", subcategory: "Face Mask", icon: "😷" },

  // ── PPE: Hand Gloves ─────────────────────────────────────
  { id: "g1", name: "Jeans / Dotted / Knitted Gloves", category: "ppe", subcategory: "Hand Gloves", icon: "🧤" },
  { id: "g2", name: "Asbestos Cotton Gloves", category: "ppe", subcategory: "Hand Gloves", icon: "🧤" },
  { id: "g3", name: "Grey / Red Leather Gloves", category: "ppe", subcategory: "Hand Gloves", icon: "🧤" },
  { id: "g4", name: "Canadian / Leather Cotton", category: "ppe", subcategory: "Hand Gloves", icon: "🧤" },
  { id: "g5", name: "Nitrile Coated / NRC 1310", category: "ppe", subcategory: "Hand Gloves", icon: "🧤" },
  { id: "g6", name: "DRC 1010A Cut Resistance", category: "ppe", subcategory: "Hand Gloves", icon: "🧤" },
  { id: "g7", name: "Full Dipped Nitrile / NDJ S2", category: "ppe", subcategory: "Hand Gloves", icon: "🧤" },
  { id: "g8", name: "Steel Mesh Cut Resistance", category: "ppe", subcategory: "Hand Gloves", icon: "🧤" },
  { id: "g9", name: "Chemical Gloves (PVC / Nitrile)", category: "ppe", subcategory: "Hand Gloves", icon: "🧤" },
  { id: "g10", name: "DPL Unsuported Nova / Capitol II", category: "ppe", subcategory: "Hand Gloves", icon: "🧤" },
  { id: "g11", name: "ATG Mexiflex / Maxicut Series", category: "ppe", subcategory: "Hand Gloves", icon: "🧤" },
  { id: "g12", name: "Powder Free Latex / Nitrile", category: "ppe", subcategory: "Hand Gloves", icon: "🧤" },

  // ── PPE: Safety Shoes ────────────────────────────────────
  { id: "ss1", name: "Edge Red / Light / Dd / Steel", category: "ppe", subcategory: "Safety Shoes", icon: "👢" },
  { id: "ss2", name: "Tango Ex / Ak / Hr 300 Ex", category: "ppe", subcategory: "Safety Shoes", icon: "👢" },
  { id: "ss3", name: "Euro Force / Galaxy / Rider", category: "ppe", subcategory: "Safety Shoes", icon: "👢" },
  { id: "ss4", name: "Rock Master Gumboot", category: "ppe", subcategory: "Safety Shoes", icon: "👢" },
  { id: "ss5", name: "Blackburn Double / Single Density", category: "ppe", subcategory: "Safety Shoes", icon: "👢" },
  { id: "ss6", name: "Meddo Info / Xenon / Aura", category: "ppe", subcategory: "Safety Shoes", icon: "👢" },

  // ── PPE: Work Wear ───────────────────────────────────────
  { id: "ww1", name: "Reflective Vest / Multi Color Vest", category: "ppe", subcategory: "Work Wear", icon: "🦺" },
  { id: "ww2", name: "HI-VIS Winter Jacket", category: "ppe", subcategory: "Work Wear", icon: "🦺" },
  { id: "ww3", name: "Hi Viz Raincoat", category: "ppe", subcategory: "Work Wear", icon: "🦺" },
  { id: "ww4", name: "Boiler Suit / Denim Work Wear", category: "ppe", subcategory: "Work Wear", icon: "🦺" },
  { id: "ww5", name: "Proban Flame Redrant", category: "ppe", subcategory: "Work Wear", icon: "🦺" },
  { id: "ww6", name: "Nomex III A / 3 Layer Fire Entry", category: "ppe", subcategory: "Work Wear", icon: "🦺" },
  { id: "ww7", name: "Aluminised Apron / Coat / Suit", category: "ppe", subcategory: "Work Wear", icon: "🦺" },
  { id: "ww8", name: "Kevlar Suit / Apron / Leg Guard", category: "ppe", subcategory: "Work Wear", icon: "🦺" },
  { id: "ww9", name: "Chemical Suit (Tychem / Tyvek)", category: "ppe", subcategory: "Work Wear", icon: "🦺" },
  { id: "ww10", name: "Lab Coat / Cotton Apron", category: "ppe", subcategory: "Work Wear", icon: "🦺" },

  // ── PPE: Safety Shower ───────────────────────────────────
  { id: "shw1", name: "Eye Washer GI 6220 / SS 6220", category: "ppe", subcategory: "Safety Shower", icon: "🚿" },
  { id: "shw2", name: "GI 6250 / GI 6810 Shower", category: "ppe", subcategory: "Safety Shower", icon: "🚿" },
  { id: "shw3", name: "HAWS EYEPOD 7620 / 7501", category: "ppe", subcategory: "Safety Shower", icon: "🚿" },
  { id: "shw4", name: "HAWS 7260B / 8905", category: "ppe", subcategory: "Safety Shower", icon: "🚿" },
  { id: "shw5", name: "Axion MSR Full / 99S Pedestal", category: "ppe", subcategory: "Safety Shower", icon: "🚿" },

  // ── FALL PROTECTION: Body Harness ────────────────────────
  { id: "fp1", name: "ECO 01 / EDGE 01 / ECO 04", category: "fall-protection", subcategory: "Body Harness", icon: "🪢" },
  { id: "fp2", name: "Tango 2 / Ultra Tec Harness", category: "fall-protection", subcategory: "Body Harness", icon: "🪢" },
  { id: "fp3", name: "UB 102 / UB 102 Plus", category: "fall-protection", subcategory: "Body Harness", icon: "🪢" },
  { id: "fp4", name: "WP 01 / WP 02 Waist Belt", category: "fall-protection", subcategory: "Body Harness", icon: "🪢" },
  { id: "fp5", name: "Denim Jacket Harness", category: "fall-protection", subcategory: "Body Harness", icon: "🪢" },

  // ── FALL PROTECTION: Lanyards ────────────────────────────
  { id: "lan1", name: "RL 02 / RL 05 Rope Lanyard", category: "fall-protection", subcategory: "Lanyards", icon: "⛓️" },
  { id: "lan2", name: "BL 04 / BL 03 Belt Lanyard", category: "fall-protection", subcategory: "Lanyards", icon: "⛓️" },
  { id: "lan3", name: "Absorb WL 01 / Absorb 01", category: "fall-protection", subcategory: "Lanyards", icon: "⛓️" },
  { id: "lan4", name: "Easy Absorb RL 22", category: "fall-protection", subcategory: "Lanyards", icon: "⛓️" },
  { id: "lan5", name: "Easy 308 / SH 18 / SH 60 / SH 90", category: "fall-protection", subcategory: "Connectors", icon: "⛓️" },

  // ── FALL PROTECTION: Retractable Fall Arrester ───────────
  { id: "rfa1", name: "Edge Mini / Compact / Light Duty", category: "fall-protection", subcategory: "Retractable Fall Arrester", icon: "🔄" },
  { id: "rfa2", name: "Ikar Twin Block / Edge Heavy Duty", category: "fall-protection", subcategory: "Retractable Fall Arrester", icon: "🔄" },
  { id: "rfa3", name: "IKAR Flexible / HWDB 2 / ACB 1.8", category: "fall-protection", subcategory: "Retractable Fall Arrester", icon: "🔄" },
  { id: "rfa4", name: "IKAR Robusto / HRA / HAS", category: "fall-protection", subcategory: "Retractable Fall Arrester", icon: "🔄" },
  { id: "rfa5", name: "BISON ABS 4W / 4WH", category: "fall-protection", subcategory: "Retractable Fall Arrester", icon: "🔄" },

  // ── FALL PROTECTION: Anchors & Safety Net ────────────────
  { id: "anc1", name: "Paraphet / Monopod / Tripod Anchor", category: "fall-protection", subcategory: "Anchors", icon: "⚓" },
  { id: "anc2", name: "Fixed / Roller Beam Anchor", category: "fall-protection", subcategory: "Anchors", icon: "⚓" },
  { id: "anc3", name: "Universal Anchor / SS Wire Sling", category: "fall-protection", subcategory: "Anchors", icon: "⚓" },
  { id: "net1", name: "Safety Net SN 001 / 002 / 003", category: "fall-protection", subcategory: "Safety Net", icon: "🕸️" },
  { id: "net2", name: "Rescue Stretcher / Safety Fan Slab", category: "fall-protection", subcategory: "Safety Net", icon: "🕸️" },

  // ── FALL PROTECTION: Descent & Rescue ───────────────────
  { id: "des1", name: "Gotcha Shark Kit / CRD Auto", category: "fall-protection", subcategory: "Rescue Device", icon: "🚁" },
  { id: "des2", name: "Edge Auto Decender / Ascender", category: "fall-protection", subcategory: "Rescue Device", icon: "🚁" },
  { id: "des3", name: "UB 2009 / 2005 SS / 2015 / 2010", category: "fall-protection", subcategory: "Fall Arrester", icon: "🚁" },

  // ── LIFELINE ─────────────────────────────────────────────
  { id: "ll1", name: "Painting & Maintenance Kit", category: "lifeline", subcategory: "Work Kit", icon: "🎒" },
  { id: "ll2", name: "Rescue Kit", category: "lifeline", subcategory: "Work Kit", icon: "🎒" },
  { id: "ll3", name: "Tower Kit", category: "lifeline", subcategory: "Work Kit", icon: "🎒" },
  { id: "ll4", name: "Tripod Kit", category: "lifeline", subcategory: "Work Kit", icon: "🎒" },
  { id: "ll5", name: "Horizontal Rope / Overhead System", category: "lifeline", subcategory: "Height Safety", icon: "🪝" },
  { id: "ll6", name: "Securail Vertical / Horizontal", category: "lifeline", subcategory: "Height Safety", icon: "🪝" },
  { id: "ll7", name: "Safe Ladder / Rope Climber", category: "lifeline", subcategory: "Height Safety", icon: "🪝" },
  { id: "ll8", name: "Sky Walk / Crane Walk Way", category: "lifeline", subcategory: "Height Safety", icon: "🪝" },
  { id: "ll9", name: "Polyester / Polyamide / Kernmantel Rope", category: "lifeline", subcategory: "Ropes", icon: "🪢" },
  { id: "ll10", name: "Multipurpose Harness", category: "lifeline", subcategory: "Harness", icon: "🪢" },

  // ── ROAD SAFETY ──────────────────────────────────────────
  { id: "rs1", name: "Speed Breaker SBP1 / SBR1 / SBP2", category: "road-safety", subcategory: "Speed Breaker Bumper", icon: "🚧" },
  { id: "rs2", name: "Rubber Column / Wall / Pillar Guard", category: "road-safety", subcategory: "Column Guard", icon: "🚧" },
  { id: "rs3", name: "Spring Post / PU Spring Post", category: "road-safety", subcategory: "Bolards", icon: "🚦" },
  { id: "rs4", name: "Warning Post Bollard / Parking Stud", category: "road-safety", subcategory: "Bolards", icon: "🚦" },
  { id: "rs5", name: "Convex / Full Dome / Quarter Dome Mirror", category: "road-safety", subcategory: "Mirror", icon: "🪞" },
  { id: "rs6", name: "3M Road Stud / Solar Stud", category: "road-safety", subcategory: "RPM", icon: "🔆" },
  { id: "rs7", name: "Median Marker / Reflector Stud", category: "road-safety", subcategory: "RPM", icon: "🔆" },
  { id: "rs8", name: "Cable Protector 2 / 3 Channel", category: "road-safety", subcategory: "Cable Protectors", icon: "🔌" },
  { id: "rs9", name: "Safety Cone (Collapsible / Rubber / PVC)", category: "road-safety", subcategory: "Safety Cone", icon: "🔺" },
  { id: "rs10", name: "Barricade Tape / Auto Glow Tape", category: "road-safety", subcategory: "Tapes", icon: "⚠️" },
  { id: "rs11", name: "Floor Marking / Anti Skid Tape", category: "road-safety", subcategory: "Tapes", icon: "⚠️" },
  { id: "rs12", name: "SS Queue Manager / Rope Barrier", category: "road-safety", subcategory: "Crowd Safety", icon: "🚏" },
  { id: "rs13", name: "Traffic Sign Boards / Tree Reflector", category: "road-safety", subcategory: "Crowd Safety", icon: "🚏" },
  { id: "rs14", name: "Metal / Plastic Expandable Barrier", category: "road-safety", subcategory: "Barricades", icon: "🚧" },
  { id: "rs15", name: "Metal Detector / Door Frame Detector", category: "road-safety", subcategory: "Security", icon: "🔍" },
  { id: "rs16", name: "FRP Traffic Booth / LED Slim Light", category: "road-safety", subcategory: "Security", icon: "🔍" },
  { id: "rs17", name: "Solar Delineator / Flasher", category: "road-safety", subcategory: "Solar", icon: "☀️" },
  { id: "rs18", name: "Police Baton / LED Baton / Stop Baton", category: "road-safety", subcategory: "Solar", icon: "☀️" },
  { id: "rs19", name: "Life Jacket / Life Buoy Ring", category: "road-safety", subcategory: "General Safety", icon: "🛟" },
  { id: "rs20", name: "Safety Sign / Safety Poster", category: "road-safety", subcategory: "General Safety", icon: "🛟" },

  // ── FIRE SAFETY ──────────────────────────────────────────
  { id: "fire1", name: "Fire Extinguisher ABC/DCP", category: "fire-safety", subcategory: "Fire Extinguisher", icon: "🧯" },
  { id: "fire2", name: "Fire Extinguisher Co2", category: "fire-safety", subcategory: "Fire Extinguisher", icon: "🧯" },
  { id: "fire3", name: "Fire Extinguisher AFFF", category: "fire-safety", subcategory: "Fire Extinguisher", icon: "🧯" },
  { id: "fire4", name: "Hose Reel", category: "fire-safety", subcategory: "Fire Extinguisher", icon: "🧯" },
  { id: "fire5", name: "Fire Bucket", category: "fire-safety", subcategory: "Fire Equipment", icon: "🪣" },
  { id: "fire6", name: "Fire Blanket FB 01", category: "fire-safety", subcategory: "Fire Blanket", icon: "🔥" },
  { id: "fire7", name: "Welding Blanket Fb 30", category: "fire-safety", subcategory: "Fire Blanket", icon: "🔥" },
  { id: "fire8", name: "Fiber Glass Fabric Fb 08 / 04", category: "fire-safety", subcategory: "Fire Blanket", icon: "🔥" },
  { id: "fire9", name: "Welding Helmet / Auto Darkening", category: "fire-safety", subcategory: "Welding Safety", icon: "⚙️" },
  { id: "fire10", name: "Welding Goggles / Face Shield", category: "fire-safety", subcategory: "Welding Safety", icon: "⚙️" },
  { id: "fire11", name: "Welding Curtain / Black Glass", category: "fire-safety", subcategory: "Welding Safety", icon: "⚙️" },

  // ── LIFTING MATERIAL ─────────────────────────────────────
  { id: "lm1", name: "Chain Pulley Block", category: "lifting", subcategory: "Lifting Equipment", icon: "⛓️" },
  { id: "lm2", name: "Electric Chain Hoist / Wire Rope Hoist", category: "lifting", subcategory: "Lifting Equipment", icon: "⛓️" },
  { id: "lm3", name: "Electric Trolly / Ratchet Lever Hoist", category: "lifting", subcategory: "Lifting Equipment", icon: "⛓️" },
  { id: "lm4", name: "Hook Chook / Lifting Clamp", category: "lifting", subcategory: "Lifting Equipment", icon: "🪝" },
  { id: "lm5", name: "Wire Rope Pulley / D-Bow Shackle", category: "lifting", subcategory: "Lifting Equipment", icon: "🪝" },
  { id: "lm6", name: "Webbing Sling / Ratchet Lashing", category: "lifting", subcategory: "Slings", icon: "🔗" },
  { id: "lm7", name: "Wire Rope Sling / Chains", category: "lifting", subcategory: "Slings", icon: "🔗" },
  { id: "lm8", name: "Magnet Lifter / Turn Buckle", category: "lifting", subcategory: "Slings", icon: "🔗" },
  { id: "lm9", name: "PP Rope / LED Head Light", category: "lifting", subcategory: "Safety Products", icon: "💡" },
  { id: "lm10", name: "Streamlight Torch / Search Light", category: "lifting", subcategory: "Safety Products", icon: "💡" },
  { id: "lm11", name: "First Aid Box / First Aid Kit", category: "lifting", subcategory: "General Safety", icon: "🏥" },
  { id: "lm12", name: "Oxygo / Zoll AED Plus", category: "lifting", subcategory: "General Safety", icon: "🏥" },
  { id: "lm13", name: "Finger Pinch Guard", category: "lifting", subcategory: "General Safety", icon: "🏥" },
];
