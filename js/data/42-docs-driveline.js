/* Pages: transmission, transfer, propeller shafts, axles. */
(function () {
  const D = (o) => M.docs.push(o);

  D({
    id: 'four-wd-system', ch: 'ch-23', kind: 'article', title: 'How the four-wheel drive works', fsm: 'Group 23A, 26',
    summary: 'Four lever positions, one centre differential, one front axle disconnect. Use the mode buttons on the diagram to follow the drive.',
    figs: ['fig-4wd-flow', 'fig-freewheel'],
    blocks: [
      { p: 'Mitsubishi calls the system ActiveTrac 4WD II. The [[part-transfer]] behind the [[part-transmission]] holds a [[part-center-diff]], a low-range gear set and the output to the [[part-front-propshaft]]. At the front axle a vacuum-operated [[part-freewheel-clutch]] connects or releases one axle shaft.' },
      { table: { cols: ['Position', 'What it does', 'Use it for'], rows: [
        ['2H', 'Rear drive. Front axle released.', 'Dry roads, best economy'],
        ['4H', 'All four wheels through the open centre differential.', 'Rain, snow, mixed surfaces, any speed'],
        ['4HLc', 'Centre differential locked.', 'Deep snow, sand, mud, rough tracks'],
        ['4LLc', 'Locked and in low range ([[spec-transfer-low]]).', 'Steep climbs and descents, crawling, heavy pulling']
      ] } },
      { h: 'Shifting' },
      { ul: [
        'Use the [[part-transfer-lever]]: press it down and move it to the next position.',
        '2H and 4H can be exchanged on the move with the wheels pointing straight and your foot off the accelerator. Check the owner’s manual for the speed limit that applies.',
        '4HLc and 4LLc: stop, put the transmission in N, then move the lever. The service manual notes that a shift attempted while moving or out of N is refused and the indicator flashes rapidly.',
        'The drive-mode indicator flashes while a shift is in progress and goes steady when it completes.',
        'If it has not completed after about five seconds, move the lever back, drive straight ahead a short way, stop, select N and try again.'
      ] },
      { caution: 'Do not drive in 4HLc or 4LLc on dry, grippy pavement. With the centre differential locked, the front and rear axles cannot turn at different speeds in a bend, and the driveline winds up.' },
      { h: 'What tells the truck where it is' },
      { p: 'Position switches on the transfer case report the lever position to the [[part-4wd-ecu]]. The unit then drives [[part-solenoid-a]] and [[part-solenoid-b]] to move the [[part-fw-actuator]], and waits for the [[part-fw-switch]] to confirm. A missing confirmation is what makes the indicator keep flashing: see [[sym-4wd-flashing]].' },
      { h: 'Keep it healthy' },
      { ul: ['It is common practice to run a few miles in 4H every month so the front driveline and the freewheel clutch keep moving.', 'Keep all four tires the same size and similar in wear.', 'Change the transfer oil on the severe schedule if you tow or go off-road: [[transfer-oil]].'] }
    ],
    related: ['freewheel-clutch', 'transfer-oil', 'sym-4wd-flashing']
  });

  D({
    id: 'atf-service', ch: 'ch-23', kind: 'procedure', title: 'ATF level check and change', level: 2, time: '30 min check · 1.5 hours change', fsm: 'Group 00, items 11–12',
    summary: 'The level is only meaningful hot, idling, in N. A drain at the plug replaces about a fifth of the fluid.',
    figs: ['fig-underside'], tools: ['tool-drain-pan', 'tool-funnel', 'tool-torque-wrench', 'tool-scan-tool'],
    supplies: ['[[spec-atf-type]]: about 2 L for a single drain and fill, more for repeated drains', 'New drain plug gasket'],
    blocks: [
      { h: 'Level check' },
      { steps: [
        'Drive until the fluid is at normal temperature, [[spec-atf-temp]]. Around 15 km of mixed driving usually does it; a scan tool shows the actual figure.',
        'Park on level ground with the engine idling and the parking brake on.',
        'Hold the brake and move the selector slowly through every position, pausing in each, then leave it in **N**.',
        'Wipe around the [[part-atf-dipstick]], pull it, wipe it, reinsert it fully and pull it again.',
        'The level must be at the **HOT** mark. Add fluid a little at a time through the dipstick tube if it is low. Do not overfill: foaming fluid shifts badly.',
        'Look at the fluid. Clear red is healthy. Dark brown with a burnt smell means overheated fluid and worn friction material.'
      ] },
      { note: 'If the fluid has not reached full temperature, the factory manual gives a chart of level against temperature. Below 70 °C the correct level sits progressively lower than the HOT mark.' },
      { h: 'Drain and fill' },
      { steps: [
        { t: 'With the fluid warm and the engine off, remove the [[part-atf-drain-plug]] and drain. Expect [[spec-atf-drain]].', fig: 'fig-underside' },
        'Fit a new gasket and tighten the plug to [[tq-atf-drain]].',
        'Measure what came out and pour the same amount of fresh fluid in through the dipstick tube.',
        'Start the engine, idle for a minute or two, move the selector through all positions and back to N.',
        'Check that the level is at least at the COLD mark, then drive to warm the fluid and set the level at HOT as above.'
      ] },
      { p: 'One drain replaces only a fraction of the [[spec-atf-capacity]] in the system. Repeating the drain and fill three times, with a short drive between, renews most of it.' },
      { h: 'Factory full-exchange method' },
      { p: 'The service manual’s own procedure disconnects the cooler return hose at the radiator and lets the engine pump fluid out at idle in N, for **no more than one minute at a time**, stopping the moment the flow stops. It then drains at the plug, adds about 6 L, and repeats until the fluid runs clean. It works, but the transmission pump runs without supply if you misjudge it. If you use it, have a helper at the ignition key.' },
      { h: 'Interval' },
      { p: 'Check the level every 15,000 miles or 12 months. The normal schedule has no change interval; under severe use (towing, hot city driving, off-road) change every 30,000 miles (48,000 km).' }
    ],
    related: ['fluids', 'transfer-oil']
  });

  D({
    id: 'transfer-oil', ch: 'ch-23', kind: 'procedure', title: 'Transfer oil check and change', level: 2, time: '45 min', fsm: 'Group 00, item 13; Group 23A',
    summary: 'Gear oil, not ATF. Level to the bottom of the filler hole.',
    figs: ['fig-underside'], tools: ['tool-drain-pan', 'tool-fluid-pump', 'tool-torque-wrench', 'tool-jack-stands'],
    supplies: ['[[spec-transfer-capacity]] of [[spec-transfer-oil]]', 'Plug gaskets or thread sealant, as fitted'],
    blocks: [
      { caution: 'The vehicle must sit level for the level to read true. Support both ends, or use a hoist or pit.' },
      { steps: [
        { t: 'Clean around the [[part-transfer-plugs]] and loosen the **filler** plug first.', fig: 'fig-underside' },
        'To check only: remove the filler plug. The oil should be level with the bottom edge of the hole and reasonably clean. Top up if needed and refit.',
        'To change: remove the drain plug and let the oil drain fully. Look at the plug for metal: fine grey paste is normal wear, chips are not.',
        'Refit the drain plug and tighten to [[tq-transfer-plug]].',
        'Pump in fresh oil until it just starts to run out of the filler hole.',
        'Refit the filler plug: [[tq-transfer-plug]]. Wipe the case clean so a later leak is easy to see.'
      ] },
      { h: 'Interval' },
      { p: 'Check the level every 30,000 miles. Change every 30,000 miles (48,000 km) under severe use.' }
    ],
    related: ['diff-oil', 'four-wd-system', 'fluids']
  });

  D({
    id: 'diff-oil', ch: 'ch-27', kind: 'procedure', title: 'Differential oil, front and rear', level: 2, time: '1 hour for both', fsm: 'Group 00, item 19; Group 26, 27',
    summary: 'Same routine on both axles; different torques and quantities.',
    figs: ['fig-underside'], tools: ['tool-drain-pan', 'tool-fluid-pump', 'tool-torque-wrench', 'tool-jack-stands'],
    supplies: ['[[spec-diff-oil]]: [[spec-fdiff-capacity]] front, [[spec-rdiff-capacity]] rear', 'Plug gaskets'],
    blocks: [
      { table: { cols: ['', 'Front', 'Rear'], rows: [
        ['Capacity', '[[spec-fdiff-capacity]]', '[[spec-rdiff-capacity]]'],
        ['Drain plug', '[[tq-fdiff-drain]]', '[[tq-rdiff-drain]]'],
        ['Filler plug', '[[tq-fdiff-fill]]', '[[tq-rdiff-fill]]']
      ] } },
      { steps: [
        'Drive a few miles first so the oil is warm and carries its sediment out with it. Support the vehicle level.',
        { t: 'For the front, remove the [[part-skid-plate]] to reach the [[part-fdiff-plugs]].', fig: 'fig-underside' },
        { t: 'Loosen the filler plug first, then remove the drain plug and drain.', fig: 'fig-underside' },
        'Clean the drain plug and refit it with a new gasket to the torque in the table.',
        'Pump in oil until it reaches the bottom of the filler hole.',
        'Refit the filler plug to torque.',
        { t: 'Repeat at the [[part-rdiff-plugs]].', fig: 'fig-underside' }
      ] },
      { note: 'Both differentials are conventional open units, so plain GL-5 oil is correct: no limited-slip additive is needed. The schedule asks for a level check every 30,000 miles and gives no change interval; changing with the transfer oil is cheap insurance, especially after water crossings.' },
      { caution: 'Milky oil means water has got in. Change it at once and check the breather.' }
    ],
    related: ['transfer-oil', 'fluids']
  });

  D({
    id: 'propshaft', ch: 'ch-25', kind: 'procedure', title: 'Propeller shafts', level: 2, time: '30 min', fsm: 'Group 00, item 20; Group 25',
    summary: 'Grease the joints on schedule, and treat the composite rear shaft with care.',
    figs: ['fig-underside', 'fig-4wd-flow'], tools: ['tool-grease-gun', 'tool-torque-wrench', 'tool-jack-stands'],
    supplies: ['[[spec-propshaft-grease]] grease'],
    blocks: [
      { warn: 'The [[part-rear-propshaft]] tube is carbon-fibre composite. Never clamp it, strike it, pry on it, or rest the vehicle’s weight on it. A damaged tube can fail without warning at speed: replace the shaft if the tube is gouged or cracked.' },
      { h: 'Grease' },
      { steps: [
        { t: 'Find the grease fittings on the [[part-propshaft-joints]] of both shafts. Wipe each fitting clean.', fig: 'fig-underside' },
        'Pump grease in slowly until fresh grease just appears at the joint seals. Stop there: forcing more in bursts the seals.',
        'Wipe off the excess so it does not fling onto the exhaust.'
      ] },
      { h: 'Inspect' },
      { ul: ['Grip each shaft near a joint and try to twist and lift it. Any clunk or visible play in a universal joint means it is worn.', 'Look for rust-coloured dust around a joint cap: the sign of a dry bearing.', 'A vibration that comes and goes with road speed, not engine speed, is typical of a worn joint or a shaft refitted out of phase.'] },
      { h: 'Removal notes' },
      { ul: ['Paint a line across each flange joint before unbolting, and refit to the same marks to keep the balance.', 'Flange nuts: [[tq-propshaft]].', 'Plug the transfer output when the shaft is out so oil does not run out, and top up afterwards: [[transfer-oil]].'] },
      { h: 'Interval' },
      { p: 'Grease every 30,000 miles (48,000 km) or 2 years, and after deep water.' }
    ],
    related: ['transfer-oil', 'diff-oil']
  });

  D({
    id: 'freewheel-clutch', ch: 'ch-26', kind: 'procedure', title: 'Freewheel clutch checks', level: 3, time: '1 hour', fsm: 'Group 26, Freewheel clutch and solenoid valves',
    summary: 'Work along the vacuum circuit from the engine to the axle. Most faults are a split hose, a stuck solenoid or the switch.',
    figs: ['fig-freewheel', 'fig-4wd-flow'], tools: ['tool-vacuum-pump', 'tool-multimeter'],
    blocks: [
      { p: 'The clutch is engaged and released by vacuum, so anything that leaks vacuum stops it working. Follow the circuit in the diagram.' },
      { steps: [
        { t: 'Inspect every vacuum hose from the [[part-plenum]] to the [[part-check-valve]], [[part-vacuum-tank]], both solenoid valves and down to the [[part-fw-actuator]]. Look for splits at the ends, hardened rubber and hoses knocked off.', fig: 'fig-freewheel' },
        'Check valve: with the hand pump, air should pass one way and hold vacuum the other way. Replace it if it passes both ways or neither.',
        'Vacuum tank: apply vacuum to it with the other port plugged. It should hold.',
        { t: 'Unplug [[part-solenoid-a]] and [[part-solenoid-b]] and measure each coil: [[spec-solenoid-res]].', fig: 'fig-freewheel' },
        'Solenoid operation: apply vacuum to each valve with and without battery voltage across its terminals. One state should hold vacuum and the other pass it. The port-by-port table for each valve is in Group 26 of the factory manual.',
        'Actuator: apply vacuum directly to each port in turn. The rod should move fully each way and the vacuum should hold. A torn diaphragm leaks down.',
        { t: 'With the actuator pulled to the engaged side, check the [[part-fw-switch]] for continuity. No continuity when engaged means a failed switch or a clutch that is not sliding fully home.', fig: 'fig-freewheel' }
      ] },
      { note: 'If vacuum, solenoids, actuator and switch all test good, the fault lies in the wiring to the [[part-4wd-ecu]] or the transfer position switches. That diagnosis follows the charts in Group 23A.' }
    ],
    related: ['four-wd-system', 'sym-4wd-flashing']
  });
})();
