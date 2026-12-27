/* Pages: engine mechanical, lubrication, fuel, cooling, intake, ignition. */
(function () {
  const D = (o) => M.docs.push(o);

  D({
    id: 'oil-change', ch: 'ch-12', kind: 'procedure', title: 'Engine oil and filter change', level: 1, time: '45 min', fsm: 'Group 00, items 9–10; Group 12',
    summary: 'Drain warm, fit a new drain plug gasket, replace the filter, refill and check on the dipstick.',
    figs: ['fig-underside', 'fig-engine-bay'],
    tools: ['tool-drain-pan', 'tool-filter-wrench', 'tool-torque-wrench', 'tool-funnel', 'tool-jack-stands'],
    supplies: ['[[spec-oil-capacity]] of [[spec-oil-type]]', 'Oil filter MD352626 or equivalent', 'New drain plug gasket'],
    blocks: [
      { warn: 'Warm oil drains best, but it can scald. Wear gloves and keep your arm out of the stream.' },
      { steps: [
        'Run the engine until warm, then switch off. Remove the [[part-oil-filler-cap]] so the pan vents as it drains.',
        { t: 'Raise and support the front if you need the room, and remove the [[part-skid-plate]].', fig: 'fig-underside', note: 'See [[lifting]] for where the stands go.' },
        { t: 'Put the pan under the [[part-oil-drain-plug]] and remove the plug. Let the oil drain until it only drips.', fig: 'fig-underside', caution: 'The [[part-atf-drain-plug]] is the next plug back, on the transmission pan. Draining the wrong one is a classic mistake: the engine pan is the one directly under the engine.' },
        'Fit a **new gasket** to the plug, facing the way the old one came off, and tighten to [[tq-oil-drain]].',
        { t: 'Move the pan under the [[part-oil-filter]] and unscrew it with the filter wrench. Check that the old sealing ring came away with it.', fig: 'fig-underside' },
        'Wipe the filter seat on the engine clean. Smear clean oil on the new filter’s sealing ring, spin it on by hand until the ring touches, then tighten by the amount printed on the filter (usually three-quarters of a turn). Do not use the wrench to tighten.',
        'Refit the under cover. Pour in about 4.5 L of oil, refit the cap, and run the engine at idle for a few minutes. Look underneath for leaks at the plug and the filter.',
        'Stop the engine, wait a few minutes, then read the [[part-oil-dipstick]]. Top up to the upper mark. The full refill is [[spec-oil-capacity]].'
      ] },
      { note: 'Use a good filter. The factory manual warns that oil pressure can run high for a moment on a cold start and asks for a filter able to withstand 1,765 kPa (256 psi).' },
      { h: 'Interval' },
      { p: 'Oil every 7,500 miles (12,000 km) or 12 months; filter every second change, or every change if the truck covers less than that in a year. Under severe use: oil every 3,000 miles (4,800 km) or 3 months. See the [[schedule|maintenance schedule]].' }
    ],
    related: ['fluids', 'lifting']
  });

  D({
    id: 'drive-belt', ch: 'ch-11', kind: 'procedure', title: 'Drive belt check and replacement', level: 2, time: '30 min', fsm: 'Group 11A, On-vehicle service',
    summary: 'One belt, one spring tensioner, nothing to adjust.',
    figs: ['fig-drive-belt', 'fig-engine-bay'], tools: ['tool-breaker-bar', 'tool-allen-5'],
    supplies: ['Drive belt, if the indicator is out of range or the belt is cracked'],
    blocks: [
      { h: 'Check' },
      { steps: [
        'Turn the engine at least one full revolution in its normal direction (or run it briefly and stop) so the tensioner settles.',
        { t: 'Look at the [[part-tensioner-indicator]]. The mark on the arm must sit between the two marks of range “A” on the bracket. Outside the range, replace the [[part-drive-belt]].', fig: 'fig-drive-belt' },
        'Inspect the ribbed face for cracks, missing chunks, fraying edges or glazing, and check that the belt runs centred on the [[part-belt-tensioner]] pulley.'
      ] },
      { h: 'Replace' },
      { steps: [
        'Photograph or sketch the belt’s path around every pulley. If there is a routing label under the hood, check your sketch against it.',
        { t: 'Fit a 1/2 in breaker bar into the [[part-tensioner-square]] and turn it **clockwise** until the arm touches its stop.', fig: 'fig-drive-belt' },
        { t: 'Line up the [[part-tensioner-lock]] and push a 5 mm Allen key through both to hold the tensioner back.', fig: 'fig-drive-belt' },
        'Slip the belt off. Spin each pulley by hand: any roughness, wobble or noise means that bearing is on its way out.',
        'Route the new belt as recorded, ribs seated in every grooved pulley.',
        'Take the load on the breaker bar, pull the Allen key, and let the tensioner come back gently onto the belt.',
        'Run the engine for a minute, stop it, and confirm the belt is centred and the indicator sits within range “A”.'
      ] },
      { caution: 'Keep fingers out from between belt and pulleys when releasing the tensioner. The spring is strong.' }
    ],
    related: ['timing-belt', 'battery-service']
  });

  D({
    id: 'timing-belt', ch: 'ch-11', kind: 'procedure', title: 'Timing belt replacement', level: 4, time: '6–8 hours', fsm: 'Group 11A-33 to 11A-40',
    summary: 'The belt drives both camshafts and the water pump. The job is long but methodical: strip the front of the engine, set the marks, swap the belt, set tension with the pin wrench, verify.',
    figs: ['fig-timing-belt', 'fig-drive-belt'],
    tools: ['tool-pulley-holder', 'tool-tensioner-socket', 'tool-crank-spacer', 'tool-torque-wrench', 'tool-inlb-wrench', 'tool-breaker-bar', 'tool-drain-pan'],
    supplies: ['Timing belt', 'Tension pulley, idler pulley and auto-tensioner (recommended)', 'Water pump and gasket (recommended while the belt is off)', '[[spec-coolant-capacity]] of coolant'],
    blocks: [
      { warn: 'If the marks are a tooth out, the engine runs badly; if the camshafts and crankshaft are turned independently with the belt off, valves can meet pistons. Never turn either one alone beyond what the steps call for, and never turn the crankshaft counter-clockwise during removal.' },
      { p: 'Read the whole page before starting. This summary follows the factory sequence, but have Group 11A to hand for the bolt-by-bolt detail of the accessory brackets.' },
      { h: 'Strip the front of the engine' },
      { steps: [
        'Disconnect the battery negative terminal and remove the battery and its tray. Remove the [[part-skid-plate]], the air cleaner assembly and the radiator shroud cover.',
        'Drain the coolant: [[coolant-change]].',
        { t: 'Release and remove the [[part-drive-belt]].', fig: 'fig-drive-belt', note: 'Steps are in [[drive-belt]].' },
        'Remove the cooling fan and clutch, the fan pulley and the drive belt auto-tensioner.',
        'Unbolt the power steering pump and the A/C compressor and tie them aside **with their hoses connected**. Remove the accessory mount stay, the compressor bracket, the fan bracket and the accessory mount.',
        'Remove the upper timing belt covers.',
        { t: 'Hold the [[part-crank-pulley]] with the pulley holder and undo its centre bolt. Pull the pulley off.', note: 'The bolt is tightened to [[tq-crank-pulley]]; do not try to hold the engine through the transmission or starter.' },
        'Remove the timing indicator bracket and the lower timing belt cover.'
      ] },
      { h: 'Set the marks and remove the belt' },
      { steps: [
        { t: 'Turn the crankshaft **clockwise** until all three [[part-timing-marks]] line up: both camshaft sprockets and the crankshaft sprocket. Cylinder No. 1 is now at top dead centre on compression.', fig: 'fig-timing-belt' },
        'If the belt might be reused, chalk an arrow on its back showing the direction of rotation.',
        { t: 'Loosen the [[part-tb-tension-pulley]] centre bolt and remove the belt.', fig: 'fig-timing-belt', warn: 'Valve spring pressure makes the [[part-cam-sprocket-r]] snap round when the belt comes off. Keep fingers away from it.' },
        'Unbolt the [[part-tb-autotensioner]]. Check it: pressed against a hard surface with 98–196 N (22–44 lbf), the rod should move no more than 1.0 mm. Replace it if it leaks or collapses.',
        'Spin the tension pulley and the [[part-tb-idler]]. Replace either if it is rough, noisy, loose or leaking grease. If you are fitting a [[part-water-pump]], do it now and tighten its bolts to [[tq-water-pump]].'
      ] },
      { h: 'Fit the new belt' },
      { steps: [
        'Reset the auto-tensioner: compress the rod **slowly** in a vice with soft jaws until the hole in the rod lines up with the hole in the body, and slide in the setting pin (new tensioners come pinned; otherwise use a snug-fitting steel pin). Bolt it on to [[tq-tb-autotensioner]] with the pin still in.',
        { t: 'Confirm all three marks are still aligned. Nudge the right-bank camshaft sprocket if it has sprung away.', fig: 'fig-timing-belt' },
        { t: 'Fit the belt in this order, keeping the tight side taut as you go: [[part-crank-sprocket]], [[part-tb-idler]], [[part-cam-sprocket-l]], [[part-water-pump]], [[part-cam-sprocket-r]], [[part-tb-tension-pulley]].', fig: 'fig-timing-belt', note: 'Turning the right-bank sprocket slightly counter-clockwise takes up the slack between the camshafts. Clips or clothes pegs on the sprockets stop the belt jumping off while you work.' },
        'Push the tension pulley into the belt with the pin wrench and nip up its centre bolt just enough to hold.',
        'Turn the crankshaft a quarter turn counter-clockwise, then clockwise back to the marks. Check that all three still line up.',
        { t: 'Loosen the centre bolt. With the pin wrench and a low-range torque wrench, apply [[spec-tb-tension]] to the tension pulley in the tightening direction of the belt, hold it, and tighten the centre bolt to [[tq-tb-pulley]].', fig: 'fig-timing-belt' },
        'Pull the setting pin out of the auto-tensioner.',
        'Turn the crankshaft two full turns clockwise back to the marks and wait at least five minutes for the tensioner to settle.',
        { t: 'Measure how far the auto-tensioner rod sticks out: it must be [[spec-tb-rod]]. Confirm the three marks align one last time.', fig: 'fig-timing-belt', caution: 'If the protrusion is out of range, or any mark is off, release the tension and repeat from the tensioning step. Do not carry on and hope.' }
      ] },
      { h: 'Reassemble' },
      { steps: [
        'Refit the lower cover, the indicator bracket and the upper covers: [[tq-tb-cover]].',
        'Refit the crankshaft pulley and tighten its bolt to [[tq-crank-pulley]] while holding the pulley.',
        'Refit the accessory mount, brackets, compressor, power steering pump, drive belt auto-tensioner ([[tq-belt-tensioner]]), fan pulley and fan ([[tq-fan-nut]]). Torques for each bracket bolt are in Group 11A.',
        'Fit the drive belt, radiator shroud cover, air cleaner, battery tray and battery.',
        'Refill and bleed the cooling system: [[coolant-change]]. Run the engine and check for leaks and for any unusual noise from the covers.'
      ] },
      { h: 'Interval' },
      { p: 'The schedule calls for replacement at 60,000 miles (96,000 km). In California, Massachusetts, Vermont and Maine that entry is “recommended”, with replacement required at 100,000 miles (160,000 km) if it has not been done. On a truck this age, go by the earlier figure and by the belt’s age: rubber hardens whether or not the miles go on.' }
    ],
    related: ['drive-belt', 'coolant-change', 'cooling-system']
  });

  D({
    id: 'compression-test', ch: 'ch-11', kind: 'procedure', title: 'Compression test', level: 3, time: '2–3 hours with plug access', fsm: 'Group 11A-8',
    summary: 'A direct measure of ring and valve sealing, cylinder by cylinder.',
    figs: ['fig-cylinders'], tools: ['tool-compression-gauge', 'tool-plug-socket'],
    blocks: [
      { specs: ['spec-compression', 'spec-compression-min', 'spec-compression-diff'] },
      { p: 'All six plugs must be out, and the right-bank plugs are under the plenum, so combine this test with a plug change: [[spark-plugs]].' },
      { steps: [
        'Warm the engine to normal temperature (80–95 °C), then switch off. Battery fully charged, all accessories off, selector in P.',
        { t: 'Disconnect the [[part-plug-cable|plug cables]] and coils and remove all six spark plugs.', fig: 'fig-cylinders' },
        'Unplug the [[part-ckp]] connector. This stops the computer firing the coils and injectors while you crank.',
        { t: 'Lay a rag over the open plug holes and crank for a few seconds to blow out any debris.', warn: 'Stand clear of the plug holes while cranking. Oil or fuel can spray out.' },
        'Screw the gauge into one plug hole. Crank with the throttle fully open until the needle stops rising, and note the reading.',
        'Repeat on every cylinder and compare with the limits above.',
        'For a low cylinder, add a teaspoon of engine oil through the plug hole and retest. If the reading rises, the rings or bore are worn; if it does not, suspect a valve or the head gasket.',
        'Reconnect the crankshaft position sensor, refit the plugs and clear any codes the test stored.'
      ] }
    ],
    related: ['spark-plugs', 'sym-misfire']
  });

  D({
    id: 'spark-plugs', ch: 'ch-16', kind: 'procedure', title: 'Spark plugs and plug cables', level: 3, time: '3–4 hours', fsm: 'Group 16, Ignition system',
    summary: 'The left bank takes ten minutes. The right bank sits under the intake plenum, which has to come off.',
    figs: ['fig-cylinders', 'fig-engine-bay'], tools: ['tool-plug-socket', 'tool-torque-wrench', 'tool-inlb-wrench'],
    supplies: ['Six plugs: [[spec-plug-type]]', 'Plenum gasket (and EGR pipe gasket) for the right bank', 'Three plug cables if due'],
    blocks: [
      { specs: ['spec-plug-gap', 'tq-plug', 'tq-coil', 'spec-cable-resistance'] },
      { caution: 'Work on a cold engine. Plugs removed from hot aluminium heads can take the threads with them.' },
      { h: 'Left bank: cylinders 2, 4, 6' },
      { steps: [
        { t: 'Unplug the connector from each [[part-coil]], and pull the [[part-plug-cable]] off each coil tower. Label the cables A, B, C as you go.', fig: 'fig-cylinders' },
        'Remove the coil bolts and lift each coil straight up out of its plug well.',
        'Blow or vacuum any grit out of the wells before loosening a plug.',
        'Remove the three plugs with the plug socket and a long extension.',
        'Check each new plug’s gap against [[spec-plug-gap]] with a wire gauge. Do not bend the electrode of an iridium plug: if the gap is wrong, exchange the plug.',
        'Start each plug by hand for several full turns, then tighten to [[tq-plug]].',
        'Refit the coils and tighten the bolts to [[tq-coil]]. Reconnect connectors and cables.'
      ] },
      { h: 'Right bank: cylinders 1, 3, 5' },
      { steps: [
        { t: 'Remove the [[part-plenum]] as described in [[plenum-removal]].', fig: 'fig-cylinders' },
        'Stuff clean rags into the open intake ports. A dropped washer in a port means the manifold comes off.',
        'Pull each plug cable off its plug by the boot, twisting slightly.',
        'Clean the wells, remove the plugs, and fit new ones exactly as on the left bank.',
        { t: 'Press each cable boot on until it clicks: coil A to cylinder 1, coil B to cylinder 5, coil C to cylinder 3.', fig: 'fig-cylinders', note: 'Each coil fires the plug beneath it and its partner across the engine: 1 with 4, 2 with 5, 3 with 6.' },
        'Remove the rags, count them, and refit the plenum with a new gasket.'
      ] },
      { h: 'Plug cables' },
      { p: 'Measure each cable end to end: more than [[spec-cable-resistance]] means replacement. The schedule replaces the cables every 60,000 miles or 5 years, so it makes sense to renew them whenever the plenum is off.' },
      { h: 'Interval' },
      { p: 'Iridium plugs: 105,000 miles (168,000 km). Under severe use (towing, or short trips in freezing weather) the schedule shortens this sharply. Replace any plug whose gap has reached [[spec-plug-gap-limit]].' }
    ],
    related: ['plenum-removal', 'compression-test', 'sym-misfire']
  });

  D({
    id: 'plenum-removal', ch: 'ch-15', kind: 'procedure', title: 'Intake plenum removal', level: 3, time: '1.5–2 hours', fsm: 'Group 15, Intake manifold plenum',
    summary: 'The upper intake casting lifts off to reach the right-bank plugs, the injectors and the knock sensor.',
    figs: ['fig-engine-bay', 'fig-cylinders'], tools: ['tool-torque-wrench', 'tool-drain-pan'],
    supplies: ['Plenum gasket', 'EGR pipe gasket', 'Coolant to top up'],
    blocks: [
      { p: 'The factory procedure lists about thirty items. They fall into the groups below; take photographs as you go and bag the fasteners by group.' },
      { steps: [
        'Disconnect the battery negative terminal. Let the engine cool completely.',
        { t: 'Remove the [[part-air-cleaner]] assembly and the intake duct to the [[part-throttle-body]].', fig: 'fig-engine-bay' },
        'Drain a little coolant so the level is below the throttle body, then disconnect the two small coolant hoses from it.',
        'Unplug the electrical connectors on and around the plenum: throttle body, [[part-mdp]], [[part-imt|intake tuning solenoid]], EGR valve, purge solenoid, the right-bank oxygen sensor connector, the [[part-ckp]] and [[part-knock]] connectors, and the ground cable. Unclip the harness and its connector bracket and lay it aside.',
        'Disconnect the vacuum hoses and the PCV hose. Label any that could be swapped.',
        'Remove the EGR pipe and discard its gasket.',
        'Remove the plenum stays at the back and side.',
        'Undo the plenum bolts and nuts evenly, working from the ends toward the middle, and lift the plenum off.',
        'Cover the open ports at once.'
      ] },
      { h: 'Refitting' },
      { steps: [
        'Clean both gasket faces without gouging the aluminium. Fit a new plenum gasket.',
        'Lower the plenum on and tighten its bolts and nuts evenly from the middle outward to [[tq-plenum]].',
        'Refit the stays: [[tq-plenum-stay]].',
        'Refit the EGR pipe with a new gasket, then hoses, connectors, harness clips, intake duct and air cleaner.',
        'Top up the coolant and bleed it: [[coolant-change]]. Start the engine and listen for the hiss of a vacuum leak.'
      ] },
      { note: 'The idle may hunt for a few minutes after the battery has been disconnected while the computer relearns.' }
    ],
    related: ['spark-plugs', 'engine-management']
  });

  D({
    id: 'air-filter', ch: 'ch-15', kind: 'procedure', title: 'Air cleaner element', level: 1, time: '5 min', fsm: 'Group 00, Maintenance service',
    summary: 'Unclip, swap, clip. Replace every 30,000 miles, or every 15,000 in dust.',
    figs: ['fig-engine-bay'],
    supplies: ['Air cleaner element'],
    blocks: [
      { steps: [
        { t: 'Release the spring clips on the [[part-air-cleaner]] lid.', fig: 'fig-engine-bay' },
        'Lift the lid just enough to slide the element out. The [[part-maf]] is attached to the lid: do not strain its wiring or knock it.',
        'Wipe out the lower housing with a damp cloth. Do not blow dust toward the sensor.',
        'Fit the new element the same way round, with its seal seated in the groove all the way round.',
        'Close the lid and fasten every clip. An unclipped corner lets unfiltered air past the element.'
      ] },
      { caution: 'Never clean the airflow sensor with anything but a cleaner made for the purpose, and never touch its element.' }
    ],
    related: ['engine-management', 'schedule']
  });

  D({
    id: 'cooling-system', ch: 'ch-14', kind: 'article', title: 'Cooling system', fsm: 'Group 14',
    summary: 'How coolant moves, and quick tests for the thermostat, cap and fan clutch.',
    figs: ['fig-cooling'],
    blocks: [
      { p: 'The [[part-water-pump]], turned by the timing belt, pushes coolant through the block and heads. It leaves hot from the top of the engine for the [[part-radiator]] and the [[part-heater-core]], and returns cooled through the [[part-thermostat]] on the inlet side. A belt-driven [[part-fan]] pulls air through the radiator at low speed.' },
      { specs: ['spec-coolant-capacity', 'spec-coolant-mix', 'spec-thermostat-open', 'spec-thermostat-full', 'spec-rad-cap'] },
      { h: 'Thermostat test' },
      { p: 'Hang the thermostat in a pan of water with a thermometer, off the bottom, and heat it. It should start to open at [[spec-thermostat-open]] and be fully open, with the valve lifted 10 mm or more, by [[spec-thermostat-full]]. Fit a new gasket and tighten the housing to [[tq-water-inlet]].' },
      { h: 'Radiator cap' },
      { p: 'A weak [[part-rad-cap]] lets coolant boil over into the reserve tank and not return. A cap tester should show it opening at [[spec-rad-cap]]. Replace a cap with a hardened or cracked seal.' },
      { h: 'Fan clutch' },
      { p: 'Engine off and cold, the fan should turn by hand with light, even drag. No drag at all, a wobble, or oil streaks from the hub mean the clutch has failed. Fan nuts: [[tq-fan-nut]].' },
      { warn: 'Never open the radiator cap on a hot engine. Wait until the upper hose can be squeezed comfortably.' }
    ],
    related: ['coolant-change', 'sym-overheating', 'timing-belt']
  });

  D({
    id: 'coolant-change', ch: 'ch-14', kind: 'procedure', title: 'Coolant change', level: 2, time: '1.5 hours', fsm: 'Group 00, item 14',
    summary: 'Drain the radiator and the block, flush, refill through the open air bleed bolt.',
    figs: ['fig-cooling'], tools: ['tool-drain-pan', 'tool-funnel', 'tool-coolant-tester', 'tool-inlb-wrench'],
    supplies: ['[[spec-coolant-capacity]] of coolant mixed to [[spec-coolant-mix]] (about 4.5 L antifreeze plus 4.5 L distilled water for 50/50)'],
    blocks: [
      { warn: 'Engine cold. Coolant is poisonous and tastes sweet to animals and children: catch all of it and take it for disposal.' },
      { steps: [
        'Set the heater temperature control to HOT so the [[part-heater-core]] drains and refills with the rest of the system.',
        { t: 'Cover the [[part-rad-cap]] with a rag, turn it a little to release any pressure, then remove it.', fig: 'fig-cooling' },
        { t: 'Open the [[part-rad-drain]] and remove the [[part-block-drain]]. Catch the coolant.', fig: 'fig-cooling' },
        'Remove the [[part-reserve-tank]], empty it, rinse it and refit it.',
        'Refit the drain plugs and flush: fill with clean water (and radiator cleaner if the old coolant was rusty), run the engine to temperature with the heater on, cool, and drain again. Repeat until it runs clear.',
        'Close the radiator drain and tighten the block drain plug to [[tq-block-drain]].',
        { t: 'Loosen the [[part-air-bleed]].', fig: 'fig-cooling' },
        'Pour in the mixed coolant slowly until it runs out of the air bleed hole without bubbles, then tighten the bleed bolt to [[tq-air-bleed]].',
        'Fill the radiator to the neck and the reserve tank to FULL.',
        'Start the engine with the cap off and let it warm until the thermostat opens and the level drops. Top up, squeeze the upper hose a few times to move trapped air, then fit the cap.',
        'Drive, let the engine cool completely, and recheck the reserve tank. Top up to FULL.'
      ] },
      { caution: 'Use only ethylene glycol antifreeze. Alcohol or methanol based antifreeze corrodes the aluminium engine parts.' },
      { h: 'Interval' },
      { p: 'First at 60,000 miles (96,000 km) or 4 years, then every 30,000 miles (48,000 km) or 2 years.' }
    ],
    related: ['cooling-system', 'timing-belt', 'sym-overheating']
  });

  D({
    id: 'engine-management', ch: 'ch-13', kind: 'article', title: 'Engine management overview', fsm: 'Group 13A',
    summary: 'What each sensor tells the computer and what the computer does with it.',
    figs: ['fig-sensors', 'fig-engine-bay'],
    blocks: [
      { p: 'A single [[part-pcm]] controls fuel, spark, the throttle and the automatic transmission. There is no throttle cable: the [[part-aps]] reads your foot, and the computer drives the [[part-throttle-body]] motor.' },
      { h: 'Fuel' },
      { p: 'The [[part-maf]] measures incoming air. The computer fires each [[part-injector]] in sequence, then trims the mixture from the front [[part-o2]]. The rear sensors watch the catalytic converters.' },
      { h: 'Spark' },
      { p: 'The [[part-ckp]] and [[part-cmp]] give engine position. Three [[part-coil|coils]] fire six plugs in pairs. The [[part-knock]] lets the computer back the timing off under detonation. Timing is not adjustable: [[spec-timing]].' },
      { h: 'Emissions and breathing' },
      { ul: ['[[part-egr]]: a stepper valve meters exhaust gas into the intake; the [[part-mdp]] confirms the flow.', '[[part-purge]]: draws fuel vapour from the charcoal canister.', '[[part-imt]]: switches intake runner length for torque across the rev range.'] },
      { h: 'Electrical checks' },
      { table: { cols: ['Item', 'Value'], rows: [
        ['Fuel pressure at idle', '[[spec-fuel-pressure]]'], ['Injector', '[[spec-injector-res]]'], ['Coolant temperature sensor', '[[spec-ect-res]]'],
        ['Front oxygen sensor heater', '4.5–8.0 Ω'], ['Rear oxygen sensor heater', '11–18 Ω'], ['Purge solenoid', '30–34 Ω'], ['Curb idle', '[[spec-idle]]']
      ] } },
      { note: 'Measure resistances with the connector unplugged and the part at room temperature.' }
    ],
    related: ['reading-codes', 'fuel-pressure-test', 'sym-misfire']
  });

  D({
    id: 'fuel-pressure-test', ch: 'ch-13', kind: 'procedure', title: 'Fuel pressure test', level: 3, time: '1 hour', fsm: 'Group 13A, On-vehicle service',
    summary: 'Confirms the pump, filter and regulator before you chase a lean code elsewhere.',
    figs: ['fig-sensors'], tools: ['tool-fuel-gauge'],
    blocks: [
      { warn: 'Petrol under pressure. No sparks, flames or hot surfaces; have an extinguisher within reach; wrap fittings in rag as you open them.' },
      { specs: ['spec-fuel-pressure', 'spec-fuel-pressure-vac'] },
      { steps: [
        'Release the residual pressure first: disable the fuel pump (pull its relay in the [[part-relay-box]] or unplug the pump), start the engine and let it run until it stalls. Switch off and restore the relay.',
        'Disconnect the high-pressure fuel hose at the fuel rail and fit the gauge with its adaptor between hose and rail.',
        'Switch the ignition on and check the adaptor for leaks before starting.',
        'Start the engine and let it idle. Pull the vacuum hose off the fuel pressure regulator and plug the hose: read [[spec-fuel-pressure]].',
        'Reconnect the vacuum hose: the pressure should drop to [[spec-fuel-pressure-vac]].',
        'Blip the throttle. Pressure should rise and not sag.',
        'Switch off and watch the gauge. The pressure should hold for several minutes. A quick drop points to a leaking injector, regulator or pump check valve.',
        'Release the pressure again before removing the gauge. Refit the hose with a new O-ring and check for leaks with the engine running.'
      ] },
      { table: { cols: ['Reading', 'Likely cause'], rows: [
        ['Low, and sags when revved', 'Blocked filter or weak pump'],
        ['Low, same with or without vacuum', 'Regulator stuck open'],
        ['High', 'Regulator stuck closed or return line blocked'],
        ['Does not change when the vacuum hose is pulled', 'Split or blocked regulator vacuum hose']
      ] } }
    ],
    related: ['engine-management', 'sym-no-start']
  });
})();
