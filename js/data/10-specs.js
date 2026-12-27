/* Specifications. conf 'v' = read from the 2003 factory service manual (src names the group);
   conf 't' = not confirmed against it. Values are stored in the manual's own metric units. */
(function () {
  const S = (id, label, grp, o) => M.specs.push(Object.assign({ id, label, grp, conf: 'v' }, o));
  const T = (id, label, grp, v, tol, o) => S(id, label, grp, Object.assign({ v, tol, u: 'Nm' }, o));

  /* ---- Fluids and capacities ---- */
  S('spec-oil-type', 'Engine oil grade', 'fluids', { text: 'SAE 5W-30, API SJ or later', short: 'Engine oil', ch: 'ch-12', note: 'Oil carrying the ILSAC “starburst” mark. 10W-30 is acceptable above −18 °C (0 °F).', src: 'Group 00 lubricants table' });
  S('spec-oil-capacity', 'Engine oil capacity, with filter', 'fluids', { v: 4.9, u: 'L', short: 'Oil fill with filter', ch: 'ch-12', note: 'Oil pan 4.3 L, filter 0.3 L, oil cooler 0.3 L. Fill by the dipstick, not by the number.', src: 'Group 12' });
  S('spec-oil-pan', 'Engine oil capacity, pan only', 'fluids', { v: 4.3, u: 'L', ch: 'ch-12', src: 'Group 12' });
  S('spec-coolant-capacity', 'Coolant capacity', 'fluids', { v: 9.0, u: 'L', short: 'Coolant', ch: 'ch-14', note: 'Includes the reserve tank.', src: 'Group 00 / 14' });
  S('spec-coolant-mix', 'Coolant mixture', 'fluids', { text: '30–60% ethylene glycol', ch: 'ch-14', note: 'Long-life ethylene glycol antifreeze. A 50/50 mix protects to −31 °C. Never use alcohol or methanol antifreeze: it corrodes the aluminium parts.', src: 'Group 00' });
  S('spec-atf-type', 'Automatic transmission fluid', 'fluids', { text: 'Diamond ATF SP-III', short: 'ATF', ch: 'ch-23', note: 'Use SP-III or a fluid that explicitly lists SP-III. Generic Dexron/Mercon is not a substitute.', src: 'Group 00 / 23A' });
  S('spec-atf-capacity', 'ATF capacity, total', 'fluids', { v: 9.3, u: 'L', ch: 'ch-23', note: 'Group 00 prints 9.3 L; the Group 23A lubricant table prints 9.7 L. Either way a drain-and-fill replaces only about 2 L, so set the level by the dipstick.', src: 'Group 00 (23A differs)' });
  S('spec-atf-drain', 'ATF drained at the plug', 'fluids', { v: 2.0, u: 'L', pre: 'about', ch: 'ch-23', note: 'Most of the fluid stays in the torque converter and cooler.', src: 'Group 00' });
  S('spec-atf-temp', 'ATF temperature for the hot level check', 'fluids', { v: [70, 80], u: 'C', ch: 'ch-23', src: 'Group 00' });
  S('spec-transfer-oil', 'Transfer oil', 'fluids', { text: 'GL-4, SAE 75W-90 or 75W-85W', ch: 'ch-23', note: 'Hypoid gear oil to API GL-4. Do not use GL-5 here.', src: 'Group 00' });
  S('spec-transfer-capacity', 'Transfer oil capacity', 'fluids', { v: 2.8, u: 'L', ch: 'ch-23', src: 'Group 00 / 23A' });
  S('spec-diff-oil', 'Differential oil, front and rear', 'fluids', { text: 'GL-5, SAE 80W-90', ch: 'ch-27', note: 'Hypoid gear oil to API GL-5. SAE 90, 85W-90 or 80W-90 above −23 °C (−10 °F); SAE 80W or 80W-90 below that.', src: 'Group 00' });
  S('spec-fdiff-capacity', 'Front differential oil capacity', 'fluids', { v: 1.2, u: 'L', ch: 'ch-26', src: 'Group 00 / 26' });
  S('spec-rdiff-capacity', 'Rear differential oil capacity', 'fluids', { v: 1.6, u: 'L', pre: 'about', ch: 'ch-27', src: 'Group 00 / 27' });
  S('spec-ps-fluid', 'Power steering fluid', 'fluids', { text: 'Genuine Mitsubishi PS fluid', ch: 'ch-37', note: 'Group 00 lists the system at 1.0 L; Group 37A lists about 0.6 L. Fill to the reservoir marks.', src: 'Group 00 / 37A' });
  S('spec-brake-fluid', 'Brake fluid', 'fluids', { text: 'DOT 3 or DOT 4', ch: 'ch-35', note: 'Use fluid from a sealed container. Never mix in DOT 5 silicone fluid.', src: 'Group 35A' });
  S('spec-fuel-tank', 'Fuel tank', 'fluids', { text: '90 L (23.8 US gal)', src: 'Group 00' });
  S('spec-fuel-grade', 'Fuel', 'fluids', { text: 'Premium unleaded recommended', note: 'Regular unleaded of at least 87 AKI can be used with some loss of performance.', src: 'Group 00' });
  S('spec-ac-charge', 'A/C refrigerant charge (R-134a)', 'fluids', { text: '530–570 g · 730–770 g with rear A/C', ch: 'ch-55', note: '19–20 oz without the rear unit, 26–27 oz with it. Recovery and charging need certified equipment.', src: 'Group 55' });
  S('spec-ac-oil', 'A/C compressor oil', 'fluids', { text: 'SUN PAG 56', ch: 'ch-55', src: 'Group 55' });
  S('spec-propshaft-grease', 'Propeller shaft joint grease', 'fluids', { text: 'NLGI No. 2 multipurpose', ch: 'ch-25', src: 'Group 00' });

  /* ---- Engine service data ---- */
  S('spec-firing-order', 'Firing order', 'engine', { text: '1-2-3-4-5-6', ch: 'ch-16', note: 'Right bank 1-3-5, left bank 2-4-6, numbered from the timing belt end.', src: 'Group 11A' });
  S('spec-plug-type', 'Spark plug', 'engine', { text: 'NGK IFR6S · Denso SK20PR-A8', ch: 'ch-16', note: 'Iridium plugs. One table in the manual prints the NGK number as FR6S, so match the number on the plugs you remove.', src: 'Group 16' });
  S('spec-plug-gap', 'Spark plug gap', 'engine', { v: [0.7, 0.8], u: 'mm', short: 'Plug gap', ch: 'ch-16', note: 'Check only. Do not adjust the gap of an iridium plug; replace it once the gap reaches the 1.0 mm limit.', src: 'Group 16' });
  S('spec-plug-gap-limit', 'Spark plug gap limit', 'engine', { v: 1.0, u: 'mm', ch: 'ch-16', src: 'Group 16' });
  S('spec-cable-resistance', 'Spark plug cable resistance', 'engine', { text: '19 kΩ maximum', ch: 'ch-16', src: 'Group 16' });
  S('spec-idle', 'Curb idle speed', 'engine', { text: '700 ±100 rpm', ch: 'ch-13', note: 'Computer controlled; not adjustable.', src: 'Group 11A' });
  S('spec-timing', 'Basic ignition timing', 'engine', { text: '5° BTDC ±3°', ch: 'ch-16', note: 'Actual timing at idle is about 10° BTDC and moves constantly. Not adjustable.', src: 'Group 11A' });
  S('spec-compression', 'Compression pressure, standard', 'engine', { v: 1177, u: 'kPa', ch: 'ch-11', note: 'Measured at cranking speed (250–400 rpm) with the engine warm and all plugs out.', src: 'Group 11A' });
  S('spec-compression-min', 'Compression pressure, minimum', 'engine', { v: 875, u: 'kPa', ch: 'ch-11', src: 'Group 11A' });
  S('spec-compression-diff', 'Compression difference between cylinders', 'engine', { v: 98, u: 'kPa', pre: 'max', ch: 'ch-11', src: 'Group 11A' });
  S('spec-vacuum', 'Intake manifold vacuum at idle', 'engine', { text: '60 kPa (18 inHg) minimum', ch: 'ch-11', src: 'Group 11A' });
  S('spec-tb-tension', 'Timing belt tension pulley setting torque', 'engine', { v: 4.4, u: 'Nm', ch: 'ch-11', note: 'Applied to the tension pulley with the pin wrench while its centre bolt is loose. This sets belt tension; it is not a fastener torque.', src: 'Group 11A' });
  S('spec-tb-rod', 'Auto-tensioner rod protrusion', 'engine', { v: [4.8, 5.5], u: 'mm', ch: 'ch-11', note: 'Measured between the tensioner body and the arm after two crank turns and a 5-minute wait.', src: 'Group 11A' });
  S('spec-thermostat-open', 'Thermostat opening temperature', 'engine', { v: 82, tol: 2, u: 'C', ch: 'ch-14', src: 'Group 14' });
  S('spec-thermostat-full', 'Thermostat fully open', 'engine', { v: 95, u: 'C', ch: 'ch-14', note: 'Valve lift 10 mm or more.', src: 'Group 14' });
  S('spec-rad-cap', 'Radiator cap opening pressure', 'engine', { v: [93, 123], u: 'kPa', ch: 'ch-14', note: 'Replace the cap if it opens below 83 kPa (12 psi).', src: 'Group 14' });
  S('spec-fuel-pressure', 'Fuel pressure, vacuum hose off', 'engine', { v: [330, 350], u: 'kPa', ch: 'ch-13', note: 'At curb idle with the regulator vacuum hose disconnected and plugged.', src: 'Group 13A' });
  S('spec-fuel-pressure-vac', 'Fuel pressure, vacuum hose on', 'engine', { v: 270, u: 'kPa', pre: 'about', ch: 'ch-13', src: 'Group 13A' });
  S('spec-injector-res', 'Injector resistance', 'engine', { text: '13–16 Ω at 20 °C', ch: 'ch-13', src: 'Group 13A' });
  S('spec-ect-res', 'Coolant temperature sensor resistance', 'engine', { text: '2.1–2.7 kΩ at 20 °C', ch: 'ch-13', note: '0.26–0.36 kΩ at 80 °C. Resistance falls as temperature rises.', src: 'Group 13A' });

  /* ---- Torque: engine ---- */
  T('tq-oil-drain', 'Engine oil drain plug', 'tqengine', 39, 5, { short: 'Oil drain plug', ch: 'ch-12', note: 'Always with a new gasket.', src: 'Group 12' });
  T('tq-plug', 'Spark plug', 'tqengine', 25, 5, { ch: 'ch-16', note: 'Dry threads, cold engine.', src: 'Group 16' });
  T('tq-coil', 'Ignition coil bolt', 'tqengine', 10, 2, { ch: 'ch-16', note: 'Group 16 figure. Group 11A lists 13 ±2 N·m for the same bolt.', src: 'Group 16' });
  T('tq-crank-pulley', 'Crankshaft pulley bolt', 'tqengine', 185, 5, { ch: 'ch-11', src: 'Group 11A' });
  T('tq-cam-sprocket', 'Camshaft sprocket bolt', 'tqengine', 88, 10, { ch: 'ch-11', src: 'Group 11A' });
  T('tq-tb-pulley', 'Timing belt tension pulley centre bolt', 'tqengine', 48, 6, { ch: 'ch-11', src: 'Group 11A' });
  T('tq-tb-idler', 'Timing belt idler pulley bolt', 'tqengine', 44, 5, { ch: 'ch-11', src: 'Group 11A' });
  T('tq-tb-arm', 'Timing belt tensioner arm bolt', 'tqengine', 44, 10, { ch: 'ch-11', src: 'Group 11A' });
  T('tq-tb-autotensioner', 'Timing belt auto-tensioner bolts', 'tqengine', 23, 3, { ch: 'ch-11', src: 'Group 11A' });
  T('tq-tb-cover', 'Timing belt cover bolts', 'tqengine', 11, 1, { ch: 'ch-11', note: 'Some upper cover bolts are 14 ±1 N·m.', src: 'Group 11A' });
  T('tq-fan-nut', 'Cooling fan nuts', 'tqengine', 11, 1, { ch: 'ch-14', src: 'Group 11A / 14' });
  T('tq-belt-tensioner', 'Drive belt auto-tensioner bolt', 'tqengine', 24, 4, { ch: 'ch-11', src: 'Group 11A' });
  T('tq-water-pump', 'Water pump bolts', 'tqengine', 24, 3, { ch: 'ch-14', src: 'Group 14' });
  T('tq-water-inlet', 'Water inlet fitting (thermostat housing) bolts', 'tqengine', 12, 1, { ch: 'ch-14', src: 'Group 14' });
  T('tq-air-bleed', 'Cooling system air bleed bolt', 'tqengine', 14, 1, { ch: 'ch-14', src: 'Group 00' });
  T('tq-block-drain', 'Cylinder block coolant drain plug', 'tqengine', 39, 5, { ch: 'ch-14', src: 'Group 14' });
  T('tq-plenum', 'Intake plenum bolts and nuts', 'tqengine', 18, 2, { ch: 'ch-15', src: 'Group 15' });
  T('tq-plenum-stay', 'Intake plenum stay bolts', 'tqengine', 18, 2, { ch: 'ch-15', note: 'M8 bolts. The M10 stay bolts are 36 ±6 N·m.', src: 'Group 15' });
  T('tq-intake-manifold', 'Intake manifold nuts', 'tqengine', 22, 1, { ch: 'ch-15', src: 'Group 15' });
  T('tq-o2-sensor', 'Heated oxygen sensor', 'tqengine', 44, 5, { ch: 'ch-13', src: 'Group 15' });
  T('tq-rocker-cover', 'Rocker cover bolts', 'tqengine', 3.5, 0.5, { ch: 'ch-11', src: 'Group 11A' });
  T('tq-starter', 'Starter motor bolts', 'tqengine', 30, 3, { ch: 'ch-16', src: 'Group 16' });

  /* ---- Torque: driveline ---- */
  T('tq-atf-drain', 'ATF drain plug', 'tqdrive', 32, 2, { ch: 'ch-23', note: 'Group 00 maintenance procedure. The Group 23A torque table lists 39 ±5 N·m; the lower figure is used here. New gasket every time.', src: 'Group 00 (23A differs)' });
  T('tq-atf-pan', 'Transmission oil pan bolts', 'tqdrive', 11, 1, { ch: 'ch-23', src: 'Group 23A' });
  T('tq-transfer-plug', 'Transfer drain and filler plugs', 'tqdrive', 32, 2, { ch: 'ch-23', src: 'Group 23A' });
  T('tq-fdiff-drain', 'Front differential drain plug', 'tqdrive', 65, 5, { ch: 'ch-26', src: 'Group 26' });
  T('tq-fdiff-fill', 'Front differential filler plug', 'tqdrive', 50, 10, { ch: 'ch-26', src: 'Group 26' });
  T('tq-rdiff-drain', 'Rear differential drain plug', 'tqdrive', 63, 4, { ch: 'ch-27', src: 'Group 27' });
  T('tq-rdiff-fill', 'Rear differential filler plug', 'tqdrive', 49, 9, { ch: 'ch-27', src: 'Group 27' });
  T('tq-propshaft', 'Propeller shaft flange nuts', 'tqdrive', 60, 10, { ch: 'ch-25', note: 'Front and rear shafts.', src: 'Group 25' });
  T('tq-axle-nut', 'Drive shaft (hub) nut, front and rear', 'tqdrive', 255, 29, { ch: 'ch-26', note: 'Castle nut with a new split pin. Tighten with the wheel off the ground only as far as the tool allows, then finish at full torque before driving.', src: 'Group 26 / 27' });

  /* ---- Torque: wheels, suspension, steering ---- */
  T('tq-wheel-nut', 'Wheel nuts', 'tqchassis', 108, 10, { short: 'Wheel nuts', ch: 'ch-31', note: 'Clean, dry threads. Tighten in a star pattern in two passes.', src: 'Group 31' });
  T('tq-f-upper-arm', 'Front upper arm to frame', 'tqchassis', 147, 10, { ch: 'ch-33', note: 'Final-tighten with the vehicle on its wheels, unladen.', src: 'Group 33A' });
  T('tq-f-upper-bj', 'Front upper ball joint to knuckle', 'tqchassis', 74, 14, { ch: 'ch-33', src: 'Group 26 / 33A' });
  T('tq-f-lower-bj', 'Front lower ball joint to knuckle', 'tqchassis', 147, 29, { ch: 'ch-33', src: 'Group 26 / 33A' });
  T('tq-f-lower-arm', 'Front lower arm to frame', 'tqchassis', 123, 14, { ch: 'ch-33', note: 'Final-tighten with the vehicle on its wheels, unladen.', src: 'Group 33A' });
  T('tq-f-shock-top', 'Front shock absorber upper nuts', 'tqchassis', 44, 5, { ch: 'ch-33', src: 'Group 33A' });
  T('tq-f-shock-bottom', 'Front shock absorber to lower arm', 'tqchassis', 162, 14, { ch: 'ch-33', src: 'Group 33A' });
  T('tq-f-stab-link', 'Front stabilizer link nuts', 'tqchassis', 108, 10, { ch: 'ch-33', src: 'Group 33A' });
  T('tq-tie-rod-end', 'Tie rod end to knuckle nut', 'tqchassis', 39, 4, { ch: 'ch-37', note: 'New split pin.', src: 'Group 26 / 37A' });
  T('tq-tie-rod-lock', 'Tie rod end lock nut', 'tqchassis', 71, 7, { ch: 'ch-37', src: 'Group 37A' });
  T('tq-hub-bolts', 'Front hub unit to knuckle bolts', 'tqchassis', 88, 10, { ch: 'ch-26', src: 'Group 26' });
  T('tq-r-upper-arm', 'Rear upper arm to frame', 'tqchassis', 167, 10, { ch: 'ch-34', src: 'Group 34' });
  T('tq-r-upper-bj', 'Rear upper ball joint to knuckle', 'tqchassis', 150, 30, { ch: 'ch-34', src: 'Group 34' });
  T('tq-r-lower-arm', 'Rear lower arm to frame', 'tqchassis', 123, 15, { ch: 'ch-34', src: 'Group 34' });
  T('tq-r-lower-knuckle', 'Rear lower arm to knuckle', 'tqchassis', 152, 25, { ch: 'ch-34', src: 'Group 34' });
  T('tq-r-shock-bottom', 'Rear shock absorber to lower arm', 'tqchassis', 152, 25, { ch: 'ch-34', src: 'Group 34' });
  T('tq-r-shock-top', 'Rear shock absorber upper nut', 'tqchassis', 44, 10, { ch: 'ch-34', src: 'Group 34' });
  T('tq-r-toe-arm', 'Rear toe control arm to frame', 'tqchassis', 123, 15, { ch: 'ch-34', src: 'Group 34' });
  T('tq-r-toe-knuckle', 'Rear toe control arm to knuckle', 'tqchassis', 67, 7, { ch: 'ch-34', src: 'Group 34' });
  T('tq-r-trailing', 'Rear trailing arm bolts', 'tqchassis', 213, 34, { ch: 'ch-34', note: 'Both ends. Group 27 prints 231 ±34 N·m for the knuckle end.', src: 'Group 34' });
  T('tq-r-stab-link', 'Rear stabilizer link nuts', 'tqchassis', 104, 14, { ch: 'ch-34', src: 'Group 34' });

  /* ---- Brakes ---- */
  T('tq-f-caliper', 'Front caliper assembly mounting bolts', 'brakes', 113, 9, { ch: 'ch-35', note: 'The two large bolts holding the caliper support to the knuckle.', src: 'Group 35A' });
  T('tq-f-guide-pin', 'Front caliper guide pin and lock pin bolts', 'brakes', 89, 4, { ch: 'ch-35', src: 'Group 35A' });
  T('tq-r-caliper', 'Rear caliper assembly mounting bolts', 'brakes', 100, 10, { ch: 'ch-35', note: 'Group 34 lists 88 ±10 N·m for the same joint.', src: 'Group 35A' });
  T('tq-r-guide-pin', 'Rear caliper guide pin and lock pin', 'brakes', 44, 5, { ch: 'ch-35', src: 'Group 35A' });
  T('tq-banjo', 'Brake hose banjo bolt', 'brakes', 30, 4, { ch: 'ch-35', note: 'New copper washers on both sides of the fitting.', src: 'Group 35A' });
  T('tq-bleeder-f', 'Front bleeder screw', 'brakes', 7.4, 1.4, { ch: 'ch-35', src: 'Group 35A' });
  T('tq-bleeder-r', 'Rear bleeder screw', 'brakes', 7.9, 0.9, { ch: 'ch-35', src: 'Group 35A' });
  S('spec-pad-new', 'Brake pad lining, new', 'brakes', { v: 10.0, u: 'mm', ch: 'ch-35', src: 'Group 35A' });
  S('spec-pad-min', 'Brake pad lining, minimum', 'brakes', { v: 2.0, u: 'mm', short: 'Pad wear limit', ch: 'ch-35', note: 'Front and rear. Replace pads as an axle set.', src: 'Group 35A' });
  S('spec-fdisc-new', 'Front disc thickness, new', 'brakes', { v: 26.0, u: 'mm', ch: 'ch-35', src: 'Group 35A' });
  S('spec-fdisc-min', 'Front disc thickness, minimum', 'brakes', { v: 24.4, u: 'mm', ch: 'ch-35', src: 'Group 35A' });
  S('spec-rdisc-new', 'Rear disc thickness, new', 'brakes', { v: 22.0, u: 'mm', ch: 'ch-35', src: 'Group 35A' });
  S('spec-rdisc-min', 'Rear disc thickness, minimum', 'brakes', { v: 20.4, u: 'mm', ch: 'ch-35', src: 'Group 35A' });
  S('spec-disc-runout', 'Disc runout limit', 'brakes', { v: 0.06, u: 'mm', ch: 'ch-35', src: 'Group 35A' });
  S('spec-bleed-volume', 'Fluid drawn per wheel in one go', 'brakes', { v: 0.1, u: 'L', pre: 'max', ch: 'ch-35', note: 'Top up the reservoir before continuing, so the pump never draws air.', src: 'Group 35A' });
  S('spec-hbb-pump', 'HBB pump run time from empty', 'brakes', { text: '20–80 seconds', ch: 'ch-35', note: 'With the accumulator discharged. In normal use the pump tops up for 2–11 seconds.', src: 'Group 35A' });
  S('spec-abs-sensor', 'Wheel speed sensor resistance', 'brakes', { text: '1.0–1.5 kΩ', ch: 'ch-35', src: 'Group 35B' });
  S('spec-pbrake-stroke', 'Parking brake lever stroke', 'brakes', { text: '5–7 notches', ch: 'ch-36', note: 'Pulled with about 200 N (45 lbf).', src: 'Group 36' });
  S('spec-pbrake-lining', 'Parking brake lining, minimum', 'brakes', { v: 1.0, u: 'mm', ch: 'ch-36', note: 'New lining is 3.0 mm.', src: 'Group 36' });
  S('spec-pbrake-drum', 'Parking brake drum inside diameter, limit', 'brakes', { v: 200.0, u: 'mm', ch: 'ch-36', note: 'New drum is 199.0 mm.', src: 'Group 36' });

  /* ---- Wheels and alignment ---- */
  S('spec-tire-size', 'Tire size', 'chassis', { text: '265/70R16 112S', short: 'Tires', ch: 'ch-31', note: 'Full-size spare of the same size.', src: 'Group 31' });
  S('spec-wheel', 'Wheel', 'chassis', { text: '16 × 7JJ, offset 46 mm', ch: 'ch-31', note: 'Six studs on a 139.7 mm (5.5 in) circle.', src: 'Group 31' });
  S('spec-tire-pressure', 'Tire pressure', 'chassis', { text: 'See the door-pillar placard', conf: 't', ch: 'ch-31', src: 'The service manual gives no figure and refers to the label on the driver-side centre pillar. Use that label.' });
  S('spec-tread-min', 'Tread depth, minimum', 'chassis', { v: 1.6, u: 'mm', ch: 'ch-31', src: 'Group 31' });
  S('spec-toe-front', 'Front toe-in', 'chassis', { text: '2.5 ±2.5 mm', ch: 'ch-33', src: 'Group 33A' });
  S('spec-camber-front', 'Front camber', 'chassis', { text: '0°00′ ±30′', ch: 'ch-33', src: 'Group 33A' });
  S('spec-caster', 'Front caster', 'chassis', { text: '3°50′ ±30′', ch: 'ch-33', src: 'Group 33A' });
  S('spec-toe-rear', 'Rear toe-in', 'chassis', { text: '3 ±3 mm', ch: 'ch-34', src: 'Group 34' });
  S('spec-camber-rear', 'Rear camber', 'chassis', { text: '0°00′ ±30′', ch: 'ch-34', src: 'Group 34' });
  S('spec-steering-play', 'Steering wheel free play', 'chassis', { v: 30, u: 'mm', pre: 'max', ch: 'ch-37', note: 'At the rim, engine running, wheels straight ahead.', src: 'Group 37A' });

  /* ---- Electrical ---- */
  S('spec-battery', 'Battery', 'electrical', { text: '80D26L-MF, 582 CCA', ch: 'ch-54', note: 'JIS size 80D26L, maintenance-free, reserve capacity 133 minutes. Cross-reference the BCI group at the parts counter.', src: 'Group 54A' });
  S('spec-battery-ocv', 'Battery open-circuit voltage', 'electrical', { text: '12.4 V or more', ch: 'ch-54', note: 'Rested, engine off. Charge the battery before testing if lower.', src: 'Group 54A' });
  S('spec-battery-load', 'Battery load test', 'electrical', { text: '9.6 V minimum', ch: 'ch-54', note: 'At 300 A for 15 seconds, battery at about 21 °C (70 °F).', src: 'Group 54A' });
  S('spec-charge-voltage', 'Charging voltage', 'electrical', { text: '13.9–14.9 V', ch: 'ch-16', note: 'Regulated voltage at 20 °C (68 °F). The generator is rated 12 V, 100 A.', src: 'Group 16' });
  S('spec-solenoid-res', 'Freewheel clutch solenoid valve resistance', 'electrical', { text: '36–46 Ω at 20 °C', ch: 'ch-26', src: 'Group 26' });
  S('spec-shift-sol-res', 'A/T shift solenoid resistance', 'electrical', { text: '2.7–3.4 Ω at 20 °C', ch: 'ch-23', src: 'Group 23A' });

  /* ---- Vehicle data ---- */
  S('spec-dimensions', 'Length × width × height', 'general', { text: '4,795 × 1,875 × 1,885 mm', note: '188.8 × 73.8 × 74.2 in.', src: 'Group 00' });
  S('spec-wheelbase', 'Wheelbase', 'general', { v: 2780, u: 'mm', src: 'Group 00' });
  S('spec-clearance', 'Ground clearance', 'general', { v: 235, u: 'mm', note: 'Approach angle 42°, departure angle 24°.', src: 'Group 00' });
  S('spec-curb-weight', 'Curb weight', 'general', { text: '2,140–2,170 kg (4,718–4,784 lb)', note: 'By trim level.', src: 'Group 00' });
  S('spec-gvwr', 'Gross vehicle weight rating', 'general', { v: 2760, u: 'kg', note: 'Axle ratings 1,200 kg front, 1,650 kg rear. The door-jamb label governs.', src: 'Group 00' });
  S('spec-gear-ratios', 'Transmission ratios', 'general', { text: '3.789 · 2.057 · 1.421 · 1.000 · 0.731', ch: 'ch-23', note: 'First to fifth. Reverse 3.865.', src: 'Group 23A' });
  S('spec-transfer-low', 'Transfer low range ratio', 'general', { text: '1.900 : 1', ch: 'ch-23', src: 'Group 23A' });
  S('spec-final-drive', 'Final drive ratio', 'general', { text: '4.300 : 1', ch: 'ch-27', note: 'Front and rear must match.', src: 'Group 26 / 27' });
  S('spec-power', 'Engine output', 'general', { text: '215 hp · 248 lb·ft', conf: 't', src: 'Published consumer figures (215 hp at 5,500 rpm, 248 lb·ft at 3,250 rpm), not from the service manual.' });
  S('spec-towing', 'Towing capacity', 'general', { text: '5,000 lb (2,268 kg)', conf: 't', src: 'Published consumer figure. Check the owner’s manual and hitch rating before towing.' });
})();
