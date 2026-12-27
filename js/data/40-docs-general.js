/* Pages: general, wheels, chassis electrical, A/C. */
(function () {
  const D = (o) => M.docs.push(o);

  D({
    id: 'engine-bay-tour', ch: 'ch-00', kind: 'article', title: 'Under the hood', fsm: 'Group 00, 13A',
    summary: 'Where the things you check and service live, and what a healthy reading looks like.',
    figs: ['fig-engine-bay'],
    blocks: [
      { p: 'The V6 sits lengthwise. Its **right bank** (cylinders 1, 3, 5) is on the passenger’s side under the [[part-plenum]]; its **left bank** (2, 4, 6) is on the driver’s side with the three [[part-coil|ignition coils]] on top. The belts are at the front, behind the [[part-radiator]] and fan.' },
      { h: 'Landmarks' },
      { ul: [
        '[[part-battery]] and the [[part-relay-box]]: front corner on the driver’s side.',
        '[[part-air-cleaner]] with the [[part-maf]] on its outlet: front corner on the passenger’s side.',
        '[[part-hbb]] with the [[part-brake-reservoir]] on top: on the firewall, driver’s side.',
        '[[part-drive-belt]]: across the front of the engine. See [[drive-belt]].'
      ] },
      { note: 'The diagram shows only positions confirmed against the factory manual. The dipsticks and filler caps below are easy to find by their labelled, brightly coloured handles and caps.' },
      { h: 'Routine checks' },
      { table: { cols: ['Check', 'How', 'Healthy'], rows: [
        ['Engine oil', '[[part-oil-dipstick]], level ground, engine stopped a few minutes', 'Between the two marks'],
        ['Coolant', '[[part-reserve-tank]], engine cold', 'Between FULL and LOW'],
        ['Brake fluid', '[[part-brake-reservoir]], after pumping the pedal with the ignition off until it goes hard', 'Between MIN and MAX'],
        ['Power steering fluid', '[[part-ps-reservoir]]', 'Between the marks; no foam'],
        ['ATF', '[[part-atf-dipstick]], engine idling in N, fluid hot', 'In the HOT range. See [[atf-service]]'],
        ['Drive belt', '[[part-tensioner-indicator]]', 'Mark inside range “A”; no cracks or fraying'],
        ['Battery', 'Terminals tight and clean', '[[spec-battery-ocv]] at rest']
      ] } },
      { caution: 'The brake fluid level reads low while the accumulator is charged. Always discharge it first, or you will overfill the reservoir. See [[brake-system]].' }
    ],
    related: ['fluids', 'schedule', 'lifting']
  });

  D({
    id: 'fluids', ch: 'ch-00', kind: 'reference', title: 'Fluids and capacities', fsm: 'Group 00 lubricants table',
    summary: 'Every fluid the truck takes, how much, and where it drains and fills.',
    figs: ['fig-underside'],
    blocks: [
      { table: { cols: ['System', 'Fluid', 'Capacity'], rows: [
        ['Engine', '[[spec-oil-type]]', '[[spec-oil-capacity]]'],
        ['Cooling', '[[spec-coolant-mix]]', '[[spec-coolant-capacity]]'],
        ['Automatic transmission', '[[spec-atf-type]]', '[[spec-atf-capacity]]'],
        ['Transfer', '[[spec-transfer-oil]]', '[[spec-transfer-capacity]]'],
        ['Front differential', '[[spec-diff-oil]]', '[[spec-fdiff-capacity]]'],
        ['Rear differential', '[[spec-diff-oil]]', '[[spec-rdiff-capacity]]'],
        ['Power steering', '[[spec-ps-fluid]]', 'To the reservoir marks'],
        ['Brakes', '[[spec-brake-fluid]]', 'To the reservoir marks'],
        ['Air conditioning', 'R-134a, oil [[spec-ac-oil]]', '[[spec-ac-charge]]'],
        ['Fuel', '[[spec-fuel-grade]]', '[[spec-fuel-tank]]']
      ] } },
      { caution: 'Three different gear oils are easy to mix up. The transfer takes **GL-4**; both differentials take **GL-5**; the transmission takes **ATF SP-III** only. Label your bottles before you go under.' },
      { h: 'Plugs, front to rear' },
      { ul: [
        '[[part-oil-drain-plug]] and [[part-oil-filter]]: [[oil-change]].',
        '[[part-atf-drain-plug]]: [[atf-service]].',
        '[[part-transfer-plugs]]: [[transfer-oil]].',
        '[[part-fdiff-plugs]] and [[part-rdiff-plugs]]: [[diff-oil]].',
        '[[part-propshaft-joints]]: [[propshaft]].'
      ] },
      { note: 'Loosen a filler plug before removing the matching drain plug. If the filler turns out to be seized, you still have a vehicle you can drive.' }
    ],
    related: ['engine-bay-tour', 'schedule']
  });

  D({
    id: 'lifting', ch: 'ch-00', kind: 'procedure', title: 'Lifting, supporting and towing', level: 1, time: '10 min', fsm: 'Group 00, Towing and hoisting',
    summary: 'Where a jack and stands may go, where they may not, and how the truck may be towed.',
    figs: ['fig-lift-points'], tools: ['tool-floor-jack', 'tool-jack-stands'],
    blocks: [
      { warn: 'Never get under a vehicle held up only by a jack. The truck weighs over two tonnes: use stands rated for it, on hard level ground.' },
      { steps: [
        'Park on level, solid ground. Selector in P, parking brake on, and chock the wheels that stay on the ground.',
        { t: 'To raise the front, centre a floor jack under the [[part-jack-front]].', caution: 'Do not jack under the engine oil pan, the differential housing, the body floor or the side sills. See [[part-no-lift]].' },
        'Raise only as far as needed and set jack stands under the front [[part-stand-points]], one each side.',
        'Lower the jack until the stands carry the weight, then push firmly on the body. Nothing should rock or shift.',
        'To raise the rear, jack under the [[part-jack-rear]] and set stands under the rear [[part-stand-points]].',
        'When finished, raise the jack to take the weight, remove the stands and lower slowly.'
      ] },
      { note: 'The [[part-emergency-jack]] are for the jack in the tool kit and a roadside wheel change only.' },
      { h: 'On a two-post hoist' },
      { p: 'Place the arms under the four [[part-stand-points]]. Removing a heavy rear component such as the spare wheel, fuel tank or rear suspension shifts the balance forward: the factory manual says to add weight at the rear or secure the vehicle first.' },
      { h: 'Towing' },
      { ul: [
        'Use a flatbed or wheel-lift truck. Sling-type equipment is not allowed; it bends the lower arms.',
        'Move the [[part-transfer-lever]] to **2H** and the transmission to N.',
        'Front wheels lifted, rear wheels on the road: allowed for extended distances with the parking brake released. This is the preferred way.',
        'Rear wheels lifted, front wheels on the road: no faster than 50 km/h (30 mph) and no further than 30 km (18 miles). Otherwise put the front wheels on a dolly.',
        'Do not rely on the steering lock to hold the front wheels straight.'
      ] }
    ],
    related: ['wheels', 'oil-change']
  });

  D({
    id: 'wheels', ch: 'ch-31', kind: 'procedure', title: 'Wheels and tires', level: 1, time: '15 min per wheel', fsm: 'Group 31',
    summary: 'Removing and refitting a wheel, the tightening order, and tire limits.',
    figs: ['fig-wheel-nuts', 'fig-lift-points'], tools: ['tool-torque-wrench', 'tool-floor-jack', 'tool-jack-stands'],
    blocks: [
      { specs: ['spec-tire-size', 'spec-wheel', 'tq-wheel-nut', 'spec-tread-min', 'spec-tire-pressure'] },
      { steps: [
        'With the wheel still on the ground, crack each [[part-wheel-nut]] loose half a turn.',
        { t: 'Raise and support the vehicle as shown in [[lifting]].', fig: 'fig-lift-points' },
        'Remove the nuts and pull the wheel straight off. If it is stuck to the hub, refit two nuts loosely and kick the tire sidewall top and bottom.',
        'Before refitting, wipe the mating faces of the wheel and the [[part-hub]] clean. Rust or grit here lets the nuts loosen later.',
        { t: 'Fit the wheel and run all six nuts down by hand, then snug them in the order shown.', fig: 'fig-wheel-nuts' },
        { t: 'Lower the vehicle until the tire grips, then tighten to [[tq-wheel-nut]] in the same order.', fig: 'fig-wheel-nuts' }
      ] },
      { note: 'Rechecking the nuts after the first 50–100 km on alloy wheels is common practice, not a factory requirement.' },
      { h: 'Tires' },
      { ul: [
        'Rotate every 7,500 miles (12,000 km), or every 6,000 miles under severe use. Follow the pattern in the owner’s manual.',
        'Replace at [[spec-tread-min]] of tread, when the wear bars are flush with the tread.',
        'Inflation pressures are on the placard on the driver’s door pillar. The service manual gives no figure of its own.',
        'All four tires must match in size and be close in wear. A full-time 4WD system works its centre differential constantly if the front and rear rolling diameters differ.'
      ] }
    ],
    related: ['lifting', 'front-pads']
  });

  D({
    id: 'fuses', ch: 'ch-54', kind: 'reference', title: 'Fuses', fsm: 'Not in the service manual set used here',
    summary: 'Where the two fuse boxes are and what the common fuses protect.',
    figs: ['fig-engine-bay'],
    blocks: [
      { caution: 'These tables come from listings for the same body in export markets, not from the North American fuse lid. Ratings and positions vary with trim and equipment. **Treat the diagram inside your own fuse box cover as the authority**, and always replace a fuse with one of the same rating.' },
      { h: 'Cabin fuse box' },
      { p: 'Under the dash on the driver’s side: the [[part-cabin-fuse-box]].' },
      { table: { cols: ['No.', 'Circuit', 'A'], rows: [
        ['1', 'Rear wiper', '15'], ['3', 'Radio', '10'], ['4', 'Cigarette lighter', '15'], ['5', 'Relays', '10'], ['6', 'Gauges', '10'],
        ['7', 'Engine control', '20'], ['8', 'Reversing lamps', '10'], ['10', 'Door locks', '20'], ['11', 'Rear window defogger', '30'],
        ['12', 'Heater blower', '30'], ['13', 'Sunroof', '20'], ['14', 'ABS', '10'], ['15', 'Heated seats', '20'], ['16', 'Heated mirrors', '10'], ['17–20', 'Spares', '10–30']
      ] } },
      { h: 'Engine-bay fuse and relay box' },
      { p: 'Beside the battery: the [[part-relay-box]]. It also holds the fuel injection relay, the A/C compressor clutch relay and the throttle actuator relay.' },
      { table: { cols: ['No.', 'Circuit', 'A'], rows: [
        ['1', 'Generator (fusible link)', '120'], ['2', 'Battery feed (fusible link)', '60'], ['3', 'Ignition switch', '40'], ['5', 'Engine control', '20'], ['6', 'Fuel pump', '20'],
        ['8', 'Accessory socket', '15'], ['10', 'Condenser fan', '25'], ['11', 'Rear A/C', '20'], ['14', 'Automatic transmission', '20'], ['15', 'Hazard lamps', '10'],
        ['16', 'Stop lamps', '15'], ['17', 'Radio', '10'], ['18', 'Room lamp', '10'], ['19', 'A/C', '10'], ['20', 'Front fog lamps', '20'], ['21', 'Horn', '10'],
        ['22', 'Wipers', '20'], ['23, 24', 'Tail lamps, right and left', '10'], ['25–28', 'Headlamps, low and high beam', '10 each']
      ] } },
      { h: 'When a fuse blows' },
      { ul: ['A fuse that blows again at once has a short on its circuit. Do not fit a larger one.', 'The engine control and fuel pump fuses are the first check for a crank-but-no-start. See [[sym-no-start]].', 'Disconnecting the battery, or pulling the memory fuse, erases stored trouble codes. Read them first: [[reading-codes]].'] }
    ],
    related: ['battery-service', 'reading-codes']
  });

  D({
    id: 'reading-codes', ch: 'ch-54', kind: 'procedure', title: 'Reading trouble codes', level: 1, time: '10 min', fsm: 'Group 13A, Diagnosis',
    summary: 'Plug in, read, write down, then diagnose. In that order.',
    figs: ['fig-dlc', 'fig-sensors'], tools: ['tool-scan-tool'],
    blocks: [
      { steps: [
        { t: 'Find the [[part-dlc]] under the dash on the driver’s side.', fig: 'fig-dlc' },
        'With the ignition off, plug in the reader. Then switch the ignition on without starting the engine.',
        'Read the stored codes and any pending codes. Write down every code and, if the tool shows it, the freeze-frame data: engine speed, load and temperature at the moment the fault was logged.',
        'Look each code up under [[diagnose|Diagnose]]. A code names the circuit that saw a problem, so start with that circuit’s wiring and connector before buying the part.',
        'Repair, then clear the codes with the tool.',
        'Drive the truck through a full warm-up and a mix of town and highway. If the code stays away over a few trips, the repair held.'
      ] },
      { note: 'A generic OBD-II reader covers every P0 and P2 engine and transmission code here. ABS, SRS and the ABS air-bleed routine need a tool with Mitsubishi functions: [[tool-scan-tool]].' },
      { caution: 'Do not clear codes by disconnecting the battery. It also wipes the computer’s learned idle and fuel values and resets the emission readiness monitors.' },
      { h: 'Which bank, which sensor' },
      { ul: ['**Bank 1** is the bank with cylinder 1: the right bank, on the passenger’s side.', '**Bank 2** is the left bank, on the driver’s side.', '**Sensor 1** is ahead of the catalytic converter, **sensor 2** behind it. See [[part-o2]].'] }
    ],
    related: ['engine-management', 'sym-misfire']
  });

  D({
    id: 'battery-service', ch: 'ch-54', kind: 'procedure', title: 'Battery and charging checks', level: 1, time: '15 min', fsm: 'Group 54A, 16',
    summary: 'Three voltmeter readings separate a weak battery from a charging fault.',
    figs: ['fig-engine-bay'], tools: ['tool-multimeter'],
    blocks: [
      { specs: ['spec-battery', 'spec-battery-ocv', 'spec-battery-load', 'spec-charge-voltage'] },
      { steps: [
        'Let the truck sit for an hour with everything off. Measure across the [[part-battery]] terminals. Below [[spec-battery-ocv]], charge the battery fully before judging it.',
        'Watch the voltmeter while a helper cranks the engine. A healthy battery stays above about 9.6 V while cranking.',
        'Start the engine and hold a fast idle with the headlamps and blower on. You should read [[spec-charge-voltage]].',
        'Low charging voltage: check the [[part-drive-belt]] and the generator connections before condemning the generator. High voltage means a regulator fault.',
        'Clean corroded terminals with a wire brush, refit and tighten. A loose terminal mimics a dead battery.'
      ] },
      { warn: 'Disconnect the **negative** terminal first and reconnect it last. A spanner bridging the positive terminal to the body with the negative still connected makes a dead short.' },
      { note: 'Read stored trouble codes before disconnecting the battery: [[reading-codes]].' }
    ],
    related: ['sym-no-start', 'fuses']
  });

  D({
    id: 'ac-system', ch: 'ch-55', kind: 'reference', title: 'Air conditioning data', fsm: 'Group 55',
    summary: 'Charge weights and oil type, and the checks you can make without gauges.',
    figs: [],
    blocks: [
      { specs: ['spec-ac-charge', 'spec-ac-oil'] },
      { warn: 'Refrigerant must be recovered and charged with proper equipment by weight. Do not vent it, and do not top up by guesswork: an overcharged system cools worse and strains the compressor.' },
      { h: 'Owner checks' },
      { ul: [
        'The charge weight depends on whether the truck has the rear A/C unit. Tell the shop which you have.',
        'No compressor engagement: check the A/C fuse and the compressor clutch relay in the [[part-relay-box]] first.',
        'Poor cooling at idle that improves on the move: look for a condenser blocked with mud or insects, and check the [[part-fan]].',
        'The factory manual lists no cabin air filter for this model.'
      ] }
    ],
    related: ['fuses', 'cooling-system']
  });

  D({
    id: 'vehicle-data', ch: 'ch-00', kind: 'reference', title: 'Vehicle data', fsm: 'Group 00, General data',
    summary: 'What this manual covers, and the basic dimensions and weights.',
    figs: [],
    blocks: [
      { p: 'This manual covers the 2003 full-size Montero, model code V77W: the third-generation body sold elsewhere as the Pajero or Shogun, with the 3.8 litre 6G75 V6 and the V5A51 five-speed automatic. It does **not** cover the Montero Sport, which is a different vehicle with different engines, axles and brakes.' },
      { note: 'The model code is on the vehicle information plate in the engine bay and forms part of the VIN. If yours does not read V77W, check each figure here against your own documentation.' },
      { specs: ['spec-dimensions', 'spec-wheelbase', 'spec-clearance', 'spec-curb-weight', 'spec-gvwr', 'spec-fuel-tank', 'spec-fuel-grade'] },
      { h: 'Powertrain' },
      { specs: ['spec-firing-order', 'spec-idle', 'spec-vacuum', 'spec-gear-ratios', 'spec-transfer-low', 'spec-final-drive'] },
      { h: 'Published figures not in the service manual' },
      { specs: ['spec-power', 'spec-towing'] }
    ],
    related: ['fluids', 'engine-bay-tour', 'about']
  });
})();
