/* Core registry: vehicle, manual groups, tools, home page, schedule, about.
   Group numbers follow the Mitsubishi factory service manual so pages here map onto it. */
window.M = { chapters: [], docs: [], figs: [], parts: [], specs: [], tools: [], dtcs: [] };

M.vehicle = {
  year: '2003', model: 'V77W', engine: '3.8 L V6', engineCode: '6G75 SOHC 24V', trans: 'V5A51 5-speed auto', fourwd: 'ActiveTrac 4WD II',
  blurb: 'A workshop companion for the full-size Montero (third generation, sold elsewhere as the Pajero or Shogun). Follow a job step by step while the diagram stays in view; tap any numbered balloon, part name or value to cross-reference it.'
};

M.chapters = [
  { id: 'ch-00', no: '00', title: 'General', intro: 'Lifting, fluids, the under-hood tour and the maintenance schedule. Start here before any job. See also the [[schedule|maintenance schedule]].' },
  { id: 'ch-11', no: '11', title: 'Engine mechanical', intro: 'The 6G75 is a 3.8 litre, 60° V6 with one belt-driven camshaft per bank and hydraulic lash adjusters, so there is no valve clearance to set. The timing belt also drives the water pump.' },
  { id: 'ch-12', no: '12', title: 'Engine lubrication', intro: 'Oil, filter and the oil pressure switch.' },
  { id: 'ch-13', no: '13', title: 'Fuel and engine management', intro: 'Multiport fuel injection with an electronic throttle. The powertrain control module (PCM) runs the engine and the transmission.' },
  { id: 'ch-14', no: '14', title: 'Engine cooling', intro: 'A belt-driven fan on a viscous clutch, a thermostat on the inlet side and a water pump turned by the timing belt.' },
  { id: 'ch-15', no: '15', title: 'Intake and exhaust', intro: 'Air cleaner, intake plenum and exhaust. The plenum has to come off to reach the right-bank spark plugs.' },
  { id: 'ch-16', no: '16', title: 'Engine electrical', intro: 'Ignition, charging and starting.' },
  { id: 'ch-23', no: '23', title: 'Transmission and transfer', intro: 'The V5A51 five-speed automatic and the ActiveTrac 4WD II transfer with its lockable centre differential and low range.' },
  { id: 'ch-25', no: '25', title: 'Propeller shafts', intro: 'Front and rear shafts between the transfer and the differentials.' },
  { id: 'ch-26', no: '26', title: 'Front axle', intro: 'Front differential, drive shafts, hub units and the vacuum-operated freewheel clutch that disconnects the front axle in 2H.' },
  { id: 'ch-27', no: '27', title: 'Rear axle', intro: 'Rear differential, drive shafts and hub units. All four wheels are independently sprung, so the rear differential is bolted to the body.' },
  { id: 'ch-31', no: '31', title: 'Wheels and tires', intro: 'Wheel nuts, rotation and tire limits.' },
  { id: 'ch-33', no: '33', title: 'Front suspension', intro: 'Double wishbones with a coil-over shock absorber on each side.' },
  { id: 'ch-34', no: '34', title: 'Rear suspension', intro: 'Multi-link independent suspension: upper arm, lower arm, toe control arm and trailing arm.' },
  { id: 'ch-35', no: '35', title: 'Service brakes', intro: 'Four ventilated discs with a hydraulic brake booster (HBB) and ABS. The booster stores pressure in an accumulator, which changes how the system is bled.' },
  { id: 'ch-36', no: '36', title: 'Parking brake', intro: 'A small drum brake inside each rear disc, worked by cable.' },
  { id: 'ch-37', no: '37', title: 'Power steering', intro: 'Rack-and-pinion steering with a belt-driven vane pump.' },
  { id: 'ch-54', no: '54', title: 'Chassis electrical', intro: 'Battery, fuses and the diagnostic connector.' },
  { id: 'ch-55', no: '55', title: 'Heater and air conditioning', intro: 'R-134a air conditioning, with or without the rear unit.' }
];

M.tools = [
  { id: 'tool-torque-wrench', name: 'Torque wrench', desc: 'A 3/8 in drive wrench covers most fasteners here (10–110 N·m). The crankshaft pulley bolt and axle nuts need a 1/2 in drive wrench that reaches 255 N·m (188 ft·lb).' },
  { id: 'tool-inlb-wrench', name: 'Low-range torque wrench', desc: 'For small fasteners under about 15 N·m (130 in·lb): rocker cover, bleeder screws, timing covers. A large wrench is not accurate this low.' },
  { id: 'tool-breaker-bar', name: '1/2 in breaker bar', desc: 'Fits the square hole in the drive belt auto-tensioner. Also for the crankshaft pulley bolt and axle nuts.' },
  { id: 'tool-allen-5', name: '5 mm Allen key', desc: 'Locks the drive belt auto-tensioner in its released position through holes A and B.' },
  { id: 'tool-floor-jack', name: 'Floor jack', desc: 'Use only under the front crossmember or the rear frame. See [[lifting]].' },
  { id: 'tool-jack-stands', name: 'Jack stands', desc: 'Rated for the vehicle (about 2.2 t at the kerb). Never work under a vehicle held only by a jack.' },
  { id: 'tool-drain-pan', name: 'Drain pan', desc: 'At least 10 L for coolant or ATF work; 6 L is enough for engine oil.' },
  { id: 'tool-filter-wrench', name: 'Oil filter wrench', desc: 'Cap or strap type for the spin-on filter.' },
  { id: 'tool-fluid-pump', name: 'Fluid transfer pump', desc: 'Hand pump or squeeze bottle with a hose, for filling the transfer and differentials through their side plugs.' },
  { id: 'tool-funnel', name: 'Long-neck funnel', desc: 'For ATF through the dipstick tube and for coolant.' },
  { id: 'tool-scan-tool', name: 'Scan tool', no: 'MB991502 (MUT-II)', desc: 'The factory tool reads engine, A/T, ABS and SRS codes, shows ATF temperature and runs the ABS air-bleed routine.', alt: 'A generic OBD-II reader reads and clears the P-codes. ATF temperature and the ABS bleed routine need a tool with Mitsubishi-specific functions.' },
  { id: 'tool-multimeter', name: 'Digital multimeter', desc: 'For battery voltage, sensor and solenoid resistance and continuity checks.' },
  { id: 'tool-vacuum-pump', name: 'Hand vacuum pump', desc: 'With gauge. Used to test the freewheel clutch solenoid valves and actuator.' },
  { id: 'tool-pulley-holder', name: 'Crankshaft pulley holder', no: 'MB991800 with pins MB991802', desc: 'Holds the crankshaft pulley while its bolt is loosened or tightened to [[tq-crank-pulley]].', alt: 'A universal pin-type pulley holder or a strap wrench on the pulley. Do not jam the flywheel or rely on the starter.' },
  { id: 'tool-tensioner-socket', name: 'Tension pulley socket wrench', no: 'MD998767', desc: 'Engages the two pin holes in the timing belt tension pulley so a torque wrench can apply [[spec-tb-tension]] to the belt.', alt: 'A two-pin adjustable spanner that accepts a torque wrench.' },
  { id: 'tool-crank-spacer', name: 'Crankshaft pulley spacer', no: 'MD998769', desc: 'Lets you turn the crankshaft with the pulley removed.', alt: 'Refit the pulley bolt with a stack of washers and turn the crank with a socket.' },
  { id: 'tool-compression-gauge', name: 'Compression gauge', desc: 'Screw-in type with a 14 mm adapter and a long reach hose.' },
  { id: 'tool-fuel-gauge', name: 'Fuel pressure gauge set', no: 'MB991637 with MD998709 / MD998742', desc: 'Tees into the high-pressure fuel hose at the fuel rail.' },
  { id: 'tool-plug-socket', name: 'Spark plug socket and extensions', desc: 'Thin-wall 16 mm (5/8 in) plug socket with a rubber insert, plus 150 mm of extension for the deep plug wells.' },
  { id: 'tool-bleed-kit', name: 'Bleed hose and bottle', desc: 'Clear hose that fits the bleeder screw, into a bottle. The clear hose lets you see air leave.' },
  { id: 'tool-piston-press', name: 'Caliper piston press', desc: 'Or a C-clamp and an old pad, to push caliper pistons back squarely.' },
  { id: 'tool-caliper-gauge', name: 'Vernier caliper or micrometer', desc: 'To measure pad lining and disc thickness against the limits.' },
  { id: 'tool-balljoint-sep', name: 'Ball joint separator', desc: 'Puller type. A fork damages the boot if the joint is being reused.' },
  { id: 'tool-coolant-tester', name: 'Coolant hydrometer', desc: 'Checks antifreeze concentration (30–60%).' },
  { id: 'tool-grease-gun', name: 'Grease gun', desc: 'Loaded with NLGI No. 2 multipurpose grease for the propeller shaft joints.' }
];

M.pages = [
  { id: 'schedule', title: 'Maintenance schedule', sub: 'Reference · intervals by mileage' },
  { id: 'specs', title: 'Specifications', sub: 'All values in one list' },
  { id: 'diagrams', title: 'Diagrams', sub: 'Every drawing' },
  { id: 'diagnose', title: 'Diagnose', sub: 'Trouble codes and symptoms' },
  { id: 'contents', title: 'Manual contents', sub: 'All pages by group' },
  { id: 'about', title: 'About this manual', sub: 'Sources and limits' }
];

M.specGroups = {
  fluids: 'Fluids and capacities', engine: 'Engine service data', tqengine: 'Torque: engine', tqdrive: 'Torque: driveline',
  tqchassis: 'Torque: wheels, suspension, steering', brakes: 'Brakes', chassis: 'Wheels and alignment', electrical: 'Electrical', general: 'Vehicle data'
};

M.home = {
  heroFig: 'fig-4wd-flow',
  tiles: ['spec-oil-capacity', 'tq-wheel-nut', 'spec-plug-gap', 'tq-oil-drain', 'spec-atf-type', 'spec-coolant-capacity', 'spec-pad-min', 'spec-tire-size'],
  jobs: ['oil-change', 'spark-plugs', 'timing-belt', 'front-pads', 'brake-bleeding', 'atf-service', 'coolant-change', 'sym-4wd-flashing']
};

/* mi = repeating interval in miles; once = single replacement point. */
M.schedule = [
  { item: 'Engine oil', act: 'Change', mi: 7500, mo: 12, severe: 'every 3,000 mi (4,800 km) or 3 months', doc: 'oil-change' },
  { item: 'Engine oil filter', act: 'Replace', mi: 15000, mo: 12, severe: 'every 6,000 mi (9,600 km) or 6 months', doc: 'oil-change' },
  { item: 'Tires', act: 'Rotate', mi: 7500, mo: 12, severe: 'every 6,000 mi', doc: 'wheels' },
  { item: 'ATF level', act: 'Check', mi: 15000, mo: 12, doc: 'atf-service' },
  { item: 'Disc brake pads', act: 'Inspect', mi: 15000, mo: 12, severe: 'every 6,000 mi or 6 months', doc: 'front-pads' },
  { item: 'Brake hoses', act: 'Inspect', mi: 15000, mo: 12, doc: 'brake-system' },
  { item: 'Drive shaft boots', act: 'Inspect', mi: 15000, mo: 12, doc: 'front-suspension' },
  { item: 'Air cleaner element', act: 'Replace', mi: 30000, severe: 'every 15,000 mi in dust or sand', doc: 'air-filter' },
  { item: 'Drive belt', act: 'Inspect', mi: 30000, doc: 'drive-belt' },
  { item: 'Transfer oil level', act: 'Check', mi: 30000, severe: 'change every 30,000 mi', doc: 'transfer-oil' },
  { item: 'Front and rear differential oil level', act: 'Check', mi: 30000, doc: 'diff-oil' },
  { item: 'ATF', act: 'Change', mi: 30000, when: 'Every 30,000 mi (48,000 km) under severe use only', doc: 'atf-service' },
  { item: 'Propeller shaft joints', act: 'Grease', mi: 30000, mo: 24, doc: 'propshaft' },
  { item: 'Ball joint and steering linkage seals', act: 'Inspect', mi: 30000, mo: 24, doc: 'front-suspension' },
  { item: 'Fuel hoses', act: 'Inspect', mi: 30000, mo: 24 },
  { item: 'Exhaust system', act: 'Inspect', mi: 30000, mo: 24 },
  { item: 'Engine coolant', act: 'Change', mi: 30000, mo: 24, when: 'First at 60,000 mi (96,000 km) or 4 years, then every 30,000 mi or 2 years', doc: 'coolant-change' },
  { item: 'Timing belt', act: 'Replace', mi: 60000, when: 'At 60,000 mi (96,000 km); see the note on the timing belt page for the 100,000 mi entry', doc: 'timing-belt' },
  { item: 'Ignition cables', act: 'Replace', mi: 60000, mo: 60, doc: 'spark-plugs' },
  { item: 'Fuel system and EVAP', act: 'Inspect', mi: 60000, mo: 60 },
  { item: 'Spark plugs (iridium)', act: 'Replace', mi: 105000, severe: 'every 15,000 mi when towing or on short trips in freezing weather', doc: 'spark-plugs' },
  { item: 'SRS air bag system', act: 'Inspect', when: 'At 10 years' }
];
M.scheduleNote = 'Use the shorter intervals if the truck sees dust, sand or salt, tows a trailer, idles or crawls in traffic a lot, makes short trips in freezing weather, or goes off-road. The factory schedule lists no interval for brake fluid or differential oil changes; most owners renew brake fluid every two years and differential oil with the transfer oil. That is common practice, not a factory figure.';

M.about = [
  { p: 'This is an independent companion for owners working on a 2003 Mitsubishi Montero (model V77W, 3.8 L 6G75 V6, V5A51 automatic). It is not published or endorsed by Mitsubishi and it does not replace the factory service manual. All text and drawings are original; the drawings are schematic and not to scale.' },
  { h: 'How the numbers were checked' },
  { p: 'Torque values, capacities and service limits marked with a solid green dot were read from the 2003 Montero factory service manual, and each one names its group so you can find the source page. Where two sections of that manual disagree, the page says so and tells you which figure is used.' },
  { p: 'Values marked with a dashed amber outline could not be confirmed against the factory manual. Treat them as a starting point and check the placard on the vehicle or the owner’s manual.' },
  { h: 'What is not covered' },
  { ul: ['Internal overhaul of the engine, transmission, transfer and differentials.', 'SRS air bag service. The system can deploy with the battery connected; leave it to a qualified shop.', 'Wiring diagrams and connector pinouts beyond the diagnostic connector.', 'Bulb types and wiper sizes: the factory service manual does not list them, so read the number on the old part.', 'The fuse tables come from export-market listings for the same body, not from the US fuse lid. Always confirm against the diagram inside the fuse box cover.'] },
  { h: 'Recalls' },
  { p: 'Check your VIN for open safety recalls on the NHTSA website or with a Mitsubishi dealer. One campaign covering 2002–2004 Monteros (NHTSA 04V319000) concerns a fuel tank valve; recall work is free regardless of the truck’s age.' },
  { h: 'Working safely' },
  { ul: ['Support the vehicle on stands at the points shown in [[lifting]] before going underneath.', 'Disconnect the battery negative terminal before electrical work, and wait before touching anything near the air bags.', 'Brake fluid strips paint and the booster holds pressure with the ignition off. Read [[brake-system]] before opening a brake line.', 'Let a hot engine cool before opening the radiator cap or draining oil.', 'If a fastener does not appear in a torque table here, look it up in the factory manual. Do not guess on brakes, steering or suspension.'] },
  { h: 'How cross-references work' },
  { ul: ['A dotted-underlined part name is a component. Tap it to light up its balloon on the diagram; tap “Details” for its specifications and every page that mentions it.', 'A boxed value is a specification. Tap it for its tolerance, its source and where else it is used.', 'Every page ends with “Referenced by”, the list of pages that point to it.'] }
];
