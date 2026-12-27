/* Symptom pages. Diagnostic order here is general workshop practice built around this truck's
   layout and factory test values; it is not copied from the factory trouble charts. */
(function () {
  const D = (o) => M.docs.push(o);

  D({
    id: 'sym-4wd-flashing', ch: 'ch-23', kind: 'symptom', title: 'Four-wheel-drive indicator keeps flashing', fsm: 'Group 23A, 26',
    summary: 'A flash during a shift is normal. A flash that never settles means the system did not get confirmation that the shift finished.',
    figs: ['fig-freewheel', 'fig-4wd-flow'], tools: ['tool-vacuum-pump', 'tool-multimeter'],
    blocks: [
      { h: 'First, rule out normal behaviour' },
      { ul: [
        'Slow flashing for a few seconds while the lever is moved: normal, the shift is in progress.',
        'Rapid flashing after moving to 4HLc or 4LLc: the shift was refused because the truck was moving or the transmission was not in N. Stop, select N, and repeat.',
        'Shift incomplete after about five seconds: return the lever, roll straight ahead a few metres, stop, select N and try again. Gear teeth sometimes need to line up.'
      ] },
      { h: 'If it still flashes' },
      { steps: [
        { t: 'Open the hood and trace the small vacuum hoses from the [[part-plenum]] through the [[part-check-valve]] and [[part-vacuum-tank]] to the two solenoid valves, and on down to the front axle. A hose that has split, hardened or popped off is the most common find.', fig: 'fig-freewheel' },
        { t: 'Measure [[part-solenoid-a]] and [[part-solenoid-b]]: [[spec-solenoid-res]]. Check that each one clicks when given 12 V.', fig: 'fig-freewheel' },
        'With a hand vacuum pump, check that the [[part-fw-actuator]] moves fully both ways and holds vacuum.',
        { t: 'Check the [[part-fw-switch]] and its connector at the front axle. It lives low down in the mud and water, and corroded terminals are common on an older truck.', fig: 'fig-freewheel' },
        'If the front axle side is sound, the transfer position switches on the transfer case and their wiring are next. Their continuity tables are in Group 23A.',
        'A scan tool with Mitsubishi functions reads the fault stored by the [[part-4wd-ecu]] and saves most of the guesswork.'
      ] },
      { note: 'The full test procedure for each part is in [[freewheel-clutch]].' },
      { caution: 'Until it is fixed, treat the truck as being in whatever mode the lamps last showed steadily, and avoid 4HLc and 4LLc on hard surfaces.' }
    ],
    related: ['freewheel-clutch', 'four-wd-system']
  });

  D({
    id: 'sym-misfire', ch: 'ch-16', kind: 'symptom', title: 'Misfire, rough running, flashing check engine lamp', fsm: 'Group 13A, 16',
    summary: 'Use the cylinder number in the code and the way the coils are paired to narrow it down before spending money.',
    figs: ['fig-cylinders', 'fig-sensors'], tools: ['tool-scan-tool', 'tool-multimeter', 'tool-plug-socket'],
    blocks: [
      { warn: 'A **flashing** [[part-mil]] means raw fuel is reaching the catalytic converters. Ease off, avoid load, and fix it before driving far.' },
      { steps: [
        'Read the codes: [[reading-codes]]. [[dtc-p0301]] to [[dtc-p0306]] name the cylinder; [[dtc-p0300]] means several are affected.',
        { t: 'Look at the pattern. Each [[part-coil]] fires two cylinders: 1 with 4, 2 with 5, 3 with 6. Misfires on **both** cylinders of a pair point at that coil or its connector.', fig: 'fig-cylinders' },
        { t: 'A misfire on one **right-bank** cylinder only (1, 3 or 5) points at its [[part-plug-cable]] or plug. Measure the cable: [[spec-cable-resistance]].', fig: 'fig-cylinders' },
        'A misfire on one **left-bank** cylinder only (2, 4 or 6) points at its plug or the coil boot.',
        'Swap test: move the suspect coil to another position on the left bank, clear the codes and drive. If the misfire follows the coil, replace the coil.',
        'Pull the plug from the misfiring cylinder. Wet with fuel: no spark. Dry and white: lean, suspect the [[part-injector]] ([[spec-injector-res]]) or a vacuum leak. Oily or wet with coolant: mechanical trouble.',
        'Several cylinders, worse when cold or at idle, with [[dtc-p0171]] or [[dtc-p0174]]: look for an intake air leak, a dirty [[part-maf]] or low fuel pressure. See [[fuel-pressure-test]].',
        'If ignition and fuel check out, run a [[compression-test]].'
      ] },
      { note: 'Plugs past their interval are the commonest cause on a high-mileage truck, and the right bank is often skipped because of the plenum. Ask when all six were last changed: [[spark-plugs]].' }
    ],
    related: ['spark-plugs', 'engine-management', 'compression-test']
  });

  D({
    id: 'sym-overheating', ch: 'ch-14', kind: 'symptom', title: 'Engine running hot', fsm: 'Group 14',
    summary: 'Stop before the needle reaches the red. Work from the cheap, common causes toward the expensive ones.',
    figs: ['fig-cooling'], tools: ['tool-coolant-tester'],
    blocks: [
      { warn: 'If the gauge climbs fast, pull over and switch off. Do not open the [[part-rad-cap]] until the engine has cooled. An aluminium engine driven while overheated warps its cylinder heads.' },
      { steps: [
        { t: 'Cold engine: check the level in the radiator itself, not just the [[part-reserve-tank]]. A full tank with a low radiator means the cap is not drawing coolant back.', fig: 'fig-cooling' },
        'Look for leaks: hose joints, the radiator seams, the [[part-water-pump]] area behind the timing covers, and the heater hoses at the firewall. Dried coolant leaves a crusty white or green trail.',
        { t: 'Test or replace the [[part-rad-cap]]: it should hold [[spec-rad-cap]].', fig: 'fig-cooling' },
        'Hot at idle and in traffic, fine at speed: the [[part-fan]] clutch is not locking up, or the radiator fins are blocked.',
        'Hot at speed and under load, fine at idle: restricted radiator core or a [[part-thermostat]] that is not opening fully. Test it: [[cooling-system]].',
        'Heater blowing cold while the gauge reads hot: low coolant or an air lock. Refill and bleed through the [[part-air-bleed]]: [[coolant-change]].',
        'Coolant loss with no visible leak, white exhaust, bubbles in the radiator with the engine running, or milky oil: suspect a head gasket. Confirm with a combustion-gas test before going further.'
      ] },
      { note: 'The water pump is driven by the timing belt. Coolant weeping from behind the lower timing cover means the pump seal is going, and the coolant will attack the belt: plan a [[timing-belt]] job.' },
      { p: 'A gauge that reads low and a heater that never gets properly hot is the opposite fault, a thermostat stuck open, and usually sets [[dtc-p0128]].' }
    ],
    related: ['cooling-system', 'coolant-change']
  });

  D({
    id: 'sym-no-start', ch: 'ch-16', kind: 'symptom', title: 'Engine will not start', fsm: 'Group 13A, 16, 54A',
    summary: 'First decide which kind of no-start it is: no crank, slow crank, or cranks normally but does not fire.',
    figs: ['fig-engine-bay', 'fig-sensors'], tools: ['tool-multimeter', 'tool-scan-tool'],
    blocks: [
      { h: 'Nothing happens, or one click' },
      { steps: [
        { t: 'Measure the [[part-battery]]: [[spec-battery-ocv]]. Check both terminals are clean and tight.', fig: 'fig-engine-bay' },
        'Try starting in N instead of P. If it cranks in one but not the other, the transmission range switch is out of adjustment or failing ([[dtc-p0705]]).',
        'Dash lights dim sharply when the key is turned: weak battery or a poor connection. Lights stay bright and nothing happens: starter circuit, ignition switch or the range switch.'
      ] },
      { h: 'Cranks slowly' },
      { p: 'Almost always the battery or its cables. Charge and test it: [[battery-service]].' },
      { h: 'Cranks normally but will not fire' },
      { steps: [
        'Watch the security or key indicator while cranking. An immobilizer that does not recognise the key cuts fuel and spark ([[dtc-p0513]]). Try the other key.',
        'Switch the ignition on and listen at the fuel filler for the pump: a two-second hum. Silence: check the fuel pump and engine control fuses and the relay in the [[part-relay-box]]. See [[fuses]].',
        'Read the codes: [[reading-codes]]. [[dtc-p0335]] points at the [[part-ckp]]; without its signal there is no spark and no injection.',
        { t: 'Check for spark at a left-bank coil and for injector pulse.', fig: 'fig-sensors' },
        'Remove the oil filler cap and watch the valve gear while a helper cranks. If nothing moves, the timing belt has broken: stop cranking. See [[timing-belt]].',
        'Fuel pressure: [[fuel-pressure-test]].'
      ] },
      { note: 'After a battery change or a flat battery, the idle may be unsteady for a while as the computer relearns. That is normal.' }
    ],
    related: ['battery-service', 'fuses', 'fuel-pressure-test']
  });

  D({
    id: 'sym-brake-warning', ch: 'ch-35', kind: 'symptom', title: 'Brake warning lamp, buzzer, or pump always running', fsm: 'Group 35A',
    summary: 'The hydraulic booster is telling you its pressure reserve is low or its fluid is.',
    figs: ['fig-hbb'], tools: ['tool-multimeter'],
    blocks: [
      { warn: 'A continuous buzzer with the brake lamp means assist pressure is low. The brakes still work without assist but need far more pedal force and distance. Stop somewhere safe.' },
      { steps: [
        'Parking brake fully released? The same lamp serves the parking brake switch.',
        { t: 'Discharge the [[part-accumulator]] (ignition off, pump the pedal until it goes hard) and read the [[part-brake-reservoir]]. Low fluid means worn pads or a leak: find out which before topping up.', fig: 'fig-hbb' },
        'Inspect all four calipers, the hoses and the pipe joints at the [[part-hbb]] for wet patches.',
        'Switch the ignition on from discharged and time the [[part-hbb-pump]]. It should run and stop within [[spec-hbb-pump]].',
        'Pump never runs: check its fuse and relay, then the motor connector for battery voltage.',
        'Pump runs far too long, or restarts every few seconds with your foot off the pedal: air in the booster circuit, an internal leak, or an accumulator that has lost its gas charge. Bleed first: [[brake-bleeding]].',
        'Count assisted pedal strokes with the ignition off after a full charge. Only one or two before the pedal goes hard means the accumulator is no longer storing pressure.'
      ] },
      { note: 'The ABS lamp alone, with a normal pedal, is a different fault: a wheel speed sensor ([[spec-abs-sensor]]) or its wiring is the usual cause, and it needs an ABS-capable scan tool to read.' }
    ],
    related: ['brake-system', 'brake-bleeding']
  });
})();
