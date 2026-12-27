/* Components. Each one can appear as a numbered balloon on any diagram and as a link in any page.
   specs lists the specifications shown on the component's card. */
(function () {
  const P = (id, name, ch, desc, o) => M.parts.push(Object.assign({ id, name, ch, desc }, o || {}));

  /* ---- Under the hood ---- */
  P('part-battery', 'Battery', 'ch-54', 'Maintenance-free 12 V battery. Disconnect the negative terminal first and reconnect it last.', { loc: 'Front of the engine bay, driver’s side.', specs: ['spec-battery', 'spec-battery-ocv', 'spec-battery-load'] });
  P('part-relay-box', 'Engine-bay fuse and relay box', 'ch-54', 'Holds the main fuses and the relays for fuel injection, the A/C compressor clutch and the throttle actuator. The lid carries the layout.', { loc: 'Beside the battery, toward the fender.', aka: 'main fuse box' });
  P('part-cabin-fuse-box', 'Cabin fuse box', 'ch-54', 'Fuses for interior circuits. Spare fuses and a puller are normally clipped inside.', { loc: 'Under the dash on the driver’s side.' });
  P('part-air-cleaner', 'Air cleaner', 'ch-15', 'Plastic housing holding the panel air filter element. The lid is held by spring clips.', { loc: 'Front of the engine bay, passenger’s side.', aka: 'air box, air filter housing' });
  P('part-maf', 'Volume airflow sensor', 'ch-13', 'Measures the air entering the engine. The same unit carries the intake air temperature and barometric pressure sensors. Handle it gently and never touch the sensing element.', { loc: 'On the outlet of the [[part-air-cleaner]].', aka: 'MAF, airflow meter, VAF' });
  P('part-plenum', 'Intake manifold plenum', 'ch-15', 'The large cast upper half of the intake manifold. It covers the right-bank spark plugs, so it has to come off for a full plug change. It is also the vacuum source for the freewheel clutch and the emission controls.', { loc: 'On top of the engine, over the right bank.', aka: 'upper intake, surge tank', specs: ['tq-plenum', 'tq-plenum-stay'] });
  P('part-coil', 'Ignition coil', 'ch-16', 'Three coils, each firing two cylinders at once (waste spark): A fires 1 and 4, B fires 2 and 5, C fires 3 and 6.', { loc: 'Bolted over the left-bank spark plugs (2, 4, 6).', aka: 'coil pack', specs: ['tq-coil'] });
  P('part-plug-cable', 'Spark plug cable', 'ch-16', 'Three high-tension leads carry spark from each coil across to its partner plug on the right bank. Pull on the boot, never on the cable.', { aka: 'HT lead, ignition wire', specs: ['spec-cable-resistance'] });
  P('part-spark-plug', 'Spark plug', 'ch-16', 'Long-life iridium plug, one per cylinder. The gap is checked, never adjusted.', { loc: 'Centre of each cylinder head, down a deep well.', specs: ['spec-plug-type', 'spec-plug-gap', 'spec-plug-gap-limit', 'tq-plug'] });
  P('part-hbb', 'Hydraulic brake booster', 'ch-35', 'Combines the master cylinder with a hydraulic booster fed by an electric pump and accumulator. There is no vacuum servo. It holds pressure with the ignition off.', { loc: 'On the firewall, driver’s side.', aka: 'HBB, hydro-booster, master cylinder' });
  P('part-brake-reservoir', 'Brake fluid reservoir', 'ch-35', 'Supplies the booster and the brake circuits. Check the level only after pumping the pedal with the ignition off until it goes hard; otherwise fluid stored in the accumulator makes the level read low.', { loc: 'On top of the [[part-hbb]].', specs: ['spec-brake-fluid'] });
  P('part-radiator', 'Radiator', 'ch-14', 'Aluminium core with the automatic transmission fluid cooler built into one tank.', { loc: 'Behind the grille.', specs: ['spec-coolant-capacity'] });
  P('part-oil-dipstick', 'Engine oil dipstick', 'ch-12', 'Read it on level ground a few minutes after stopping the engine. The level belongs between the two marks.');
  P('part-oil-filler-cap', 'Engine oil filler cap', 'ch-12', 'Twist-off cap on a rocker cover, marked with the oil symbol.');
  P('part-atf-dipstick', 'ATF dipstick', 'ch-23', 'Has separate COLD and HOT ranges. The filler tube it sits in is also where fluid is added.', { aka: 'transmission dipstick' });
  P('part-ps-reservoir', 'Power steering reservoir', 'ch-37', 'Translucent tank with MAX and MIN marks.', { specs: ['spec-ps-fluid'] });

  /* ---- Timing and accessory drive ---- */
  P('part-drive-belt', 'Drive belt', 'ch-11', 'A single ribbed serpentine belt turns the generator, power steering pump, A/C compressor and cooling fan.', { loc: 'Front of the engine.', aka: 'serpentine belt, accessory belt' });
  P('part-belt-tensioner', 'Drive belt auto-tensioner', 'ch-11', 'Spring-loaded arm and pulley that keeps the [[part-drive-belt]] tight. No adjustment.', { specs: ['tq-belt-tensioner'] });
  P('part-tensioner-square', 'Tensioner square hole', 'ch-11', 'Takes a 1/2 in drive breaker bar. Turn clockwise until the arm meets its stop to slacken the belt.');
  P('part-tensioner-lock', 'Tensioner lock holes A and B', 'ch-11', 'With the arm rotated to its stop, hole B in the arm lines up with hole A in the bracket. A 5 mm Allen key through both holds the tensioner released.');
  P('part-tensioner-indicator', 'Belt wear indicator', 'ch-11', 'A mark on the tensioner arm that must sit inside range “A” on the bracket. Outside the range, the belt has stretched and is replaced.');
  P('part-crank-pulley', 'Crankshaft pulley', 'ch-11', 'Drives the [[part-drive-belt]]. Its centre bolt is very tight and needs the pulley held still.', { aka: 'harmonic balancer, damper pulley', specs: ['tq-crank-pulley'] });
  P('part-timing-belt', 'Timing belt', 'ch-11', 'Toothed belt that drives both camshafts and the water pump from the crankshaft. Do not kink it, turn it inside out, or get oil or coolant on it.', { aka: 'cam belt' });
  P('part-timing-marks', 'Timing marks', 'ch-11', 'A notch on each camshaft sprocket and on the crankshaft sprocket lines up with a fixed mark on the engine when cylinder No. 1 is at top dead centre on compression. All three must line up together.');
  P('part-cam-sprocket-r', 'Right-bank camshaft sprocket', 'ch-11', 'Valve spring pressure makes this sprocket want to snap round when the belt comes off. Keep fingers clear.', { specs: ['tq-cam-sprocket'] });
  P('part-cam-sprocket-l', 'Left-bank camshaft sprocket', 'ch-11', 'Belt is fitted here third, after the crankshaft sprocket and idler.', { specs: ['tq-cam-sprocket'] });
  P('part-crank-sprocket', 'Crankshaft sprocket', 'ch-11', 'Half the diameter of the camshaft sprockets, so the camshafts turn once for every two crankshaft turns.');
  P('part-tb-idler', 'Timing belt idler pulley', 'ch-11', 'Plain pulley on the tight side of the belt. Replace it with the belt.', { specs: ['tq-tb-idler'] });
  P('part-tb-tension-pulley', 'Timing belt tension pulley', 'ch-11', 'Rides on the slack side of the belt on a pivoting arm. Two pin holes in its face take the pin wrench used to set belt tension.', { aka: 'tensioner pulley', specs: ['tq-tb-pulley', 'tq-tb-arm', 'spec-tb-tension'] });
  P('part-tb-autotensioner', 'Timing belt auto-tensioner', 'ch-11', 'Small hydraulic cylinder that pushes the tensioner arm. Before refitting, it is compressed slowly in a vice and held with a setting pin through its body.', { aka: 'hydraulic tensioner', specs: ['tq-tb-autotensioner', 'spec-tb-rod'] });
  P('part-water-pump', 'Water pump', 'ch-14', 'Driven by the timing belt, so it is reached only with the belt off. Most owners replace it with every timing belt.', { loc: 'Front of the engine block, between the camshaft sprockets.', specs: ['tq-water-pump'] });

  /* ---- Cooling ---- */
  P('part-rad-cap', 'Radiator cap', 'ch-14', 'Holds system pressure and lets coolant move to and from the reserve tank. Never open it hot.', { specs: ['spec-rad-cap'] });
  P('part-reserve-tank', 'Coolant reserve tank', 'ch-14', 'Translucent overflow bottle with FULL and LOW marks. Check the level here with the engine cold.', { aka: 'overflow tank, expansion bottle' });
  P('part-thermostat', 'Thermostat', 'ch-14', 'Wax-pellet valve in the water inlet fitting, where the lower radiator hose meets the engine.', { specs: ['spec-thermostat-open', 'spec-thermostat-full', 'tq-water-inlet'] });
  P('part-heater-core', 'Heater core', 'ch-14', 'Small radiator inside the dash. Set the temperature control to HOT when draining and refilling so the core is flushed and bled with the rest of the system.');
  P('part-air-bleed', 'Air bleed bolt', 'ch-14', 'Loosened while refilling so trapped air can escape. Tighten it when coolant, not air, flows out.', { loc: 'On the coolant outlet pipework at the top of the engine.', specs: ['tq-air-bleed'] });
  P('part-fan', 'Cooling fan and clutch', 'ch-14', 'Belt-driven fan on a viscous clutch that stiffens as the air through the radiator gets hotter.', { specs: ['tq-fan-nut'] });
  P('part-rad-drain', 'Radiator drain plug', 'ch-14', 'Plastic plug at the bottom of the radiator. Hand tight only.');
  P('part-block-drain', 'Cylinder block drain plug', 'ch-14', 'Drains the coolant trapped in the block, which the radiator plug cannot reach.', { specs: ['tq-block-drain'] });

  /* ---- Engine management ---- */
  P('part-pcm', 'Powertrain control module', 'ch-13', 'One computer runs fuel, spark, the electronic throttle and the automatic transmission, and stores trouble codes.', { loc: 'Inside the cabin, behind the dash on the passenger’s side.', aka: 'PCM, ECU, engine computer' });
  P('part-mdp', 'Manifold differential pressure sensor', 'ch-13', 'Reads intake manifold pressure. The PCM uses it mainly to confirm that exhaust gas recirculation is flowing.', { loc: 'On the [[part-plenum]].', aka: 'MDP, MAP sensor' });
  P('part-ect', 'Engine coolant temperature sensor', 'ch-13', 'Tells the PCM how warm the engine is. A sensor that reads cold makes the engine run rich.', { aka: 'ECT', specs: ['spec-ect-res'] });
  P('part-ckp', 'Crankshaft position sensor', 'ch-13', 'Reports crankshaft speed and position. Without its signal there is no spark and no injection.', { loc: 'Low on the front of the engine, behind the timing belt covers.', aka: 'CKP, crank angle sensor' });
  P('part-cmp', 'Camshaft position sensor', 'ch-13', 'Identifies which cylinder is on its compression stroke.', { aka: 'CMP' });
  P('part-tps', 'Throttle position sensor', 'ch-13', 'Two-track sensor on the throttle body that confirms the throttle went where the PCM told it to.', { aka: 'TPS' });
  P('part-aps', 'Accelerator pedal position sensor', 'ch-13', 'There is no throttle cable to the engine. This sensor reads your foot and the PCM moves the throttle.', { loc: 'At the accelerator pedal.', aka: 'APS, APP' });
  P('part-knock', 'Knock sensor', 'ch-13', 'Listens for detonation so the PCM can pull ignition timing back.', { loc: 'In the valley between the cylinder banks, under the intake manifold.' });
  P('part-o2', 'Heated oxygen sensors', 'ch-13', 'Four sensors: one ahead of and one behind the catalytic converter on each bank. The front pair trims fuelling; the rear pair watches converter efficiency.', { aka: 'O2 sensor, HO2S, lambda sensor', specs: ['tq-o2-sensor'] });
  P('part-injector', 'Fuel injector', 'ch-13', 'One per cylinder, fed from a fuel rail on each bank.', { specs: ['spec-injector-res', 'spec-fuel-pressure'] });
  P('part-throttle-body', 'Electronic throttle body', 'ch-13', 'An electric motor opens the throttle plate. Do not force the plate by hand with the ignition on.', { loc: 'On the inlet of the [[part-plenum]].', aka: 'drive-by-wire throttle, throttle actuator' });
  P('part-egr', 'EGR valve', 'ch-13', 'Stepper-motor valve that feeds a measured amount of exhaust gas back into the intake to lower combustion temperature.');
  P('part-purge', 'Evaporative purge solenoid', 'ch-13', 'Lets fuel vapour stored in the charcoal canister be drawn into the engine and burned.');
  P('part-imt', 'Intake manifold tuning valve', 'ch-13', 'Vacuum-operated flap inside the plenum that changes the effective intake length for low- or high-speed torque. A solenoid controls it.', { aka: 'variable induction, tuning solenoid' });
  P('part-mil', 'Check engine lamp', 'ch-13', 'Lit steadily: a fault code is stored. Flashing while driving: a misfire severe enough to damage the catalytic converter, so ease off and investigate.', { aka: 'MIL, SERVICE ENGINE SOON lamp' });
  P('part-dlc', 'Diagnostic connector', 'ch-54', 'Standard 16-pin OBD-II socket for a scan tool or code reader.', { loc: 'Under the dash, driver’s side.', aka: 'DLC, OBD port, data link connector' });

  /* ---- Driveline ---- */
  P('part-transmission', 'Automatic transmission', 'ch-23', 'V5A51 five-speed automatic with a lock-up torque converter, controlled by the PCM.', { specs: ['spec-atf-type', 'spec-atf-capacity', 'spec-gear-ratios'] });
  P('part-transfer', 'Transfer case', 'ch-23', 'Bolted to the back of the transmission. Splits drive front and rear and provides low range. It has its own oil, separate from the ATF.', { aka: 'transfer box', specs: ['spec-transfer-oil', 'spec-transfer-capacity', 'spec-transfer-low'] });
  P('part-center-diff', 'Centre differential', 'ch-23', 'Inside the transfer case. Lets front and rear propeller shafts turn at different speeds in 4H, with a viscous coupling to limit slip. Locked solid in 4HLc and 4LLc.', { aka: 'center differential, VCU' });
  P('part-transfer-lever', 'Transfer shift lever', 'ch-23', 'The second lever on the console. Positions are 2H, 4H, 4HLc and 4LLc.', { loc: 'Centre console, beside the transmission selector.' });
  P('part-front-propshaft', 'Front propeller shaft', 'ch-25', 'Carries drive forward from the transfer case to the front differential.', { aka: 'front driveshaft', specs: ['tq-propshaft'] });
  P('part-rear-propshaft', 'Rear propeller shaft', 'ch-25', 'Carries drive back to the rear differential. The tube is carbon-fibre composite: do not clamp, hammer or pry against it.', { aka: 'rear driveshaft', specs: ['tq-propshaft'] });
  P('part-propshaft-joints', 'Propeller shaft joints', 'ch-25', 'Universal joints and the sliding sleeve yoke. Joints with a grease fitting are greased on schedule.', { specs: ['spec-propshaft-grease'] });
  P('part-front-diff', 'Front differential', 'ch-26', 'Bolted to the frame, with a drive shaft out to each front wheel.', { specs: ['spec-diff-oil', 'spec-fdiff-capacity', 'spec-final-drive'] });
  P('part-rear-diff', 'Rear differential', 'ch-27', 'Conventional open differential bolted to the body, with a drive shaft out to each rear wheel.', { specs: ['spec-diff-oil', 'spec-rdiff-capacity', 'spec-final-drive'] });
  P('part-freewheel-clutch', 'Freewheel clutch', 'ch-26', 'A sliding sleeve on the front axle housing that joins or separates the two halves of one front axle shaft. Released in 2H so the front differential and propeller shaft stop turning.', { loc: 'On the front axle housing, beside the differential.', aka: 'front axle disconnect, free-wheel hub actuator' });
  P('part-fw-actuator', 'Freewheel clutch actuator', 'ch-26', 'Double-acting vacuum diaphragm. Vacuum on one side engages the clutch, on the other side releases it.');
  P('part-solenoid-a', 'Solenoid valve A', 'ch-26', 'One of two valves that route tank vacuum to the actuator. Tested with a hand vacuum pump and 12 V.', { loc: 'In the engine bay, with its twin.', specs: ['spec-solenoid-res'] });
  P('part-solenoid-b', 'Solenoid valve B', 'ch-26', 'Works with [[part-solenoid-a]]: the pair decides which side of the actuator sees vacuum.', { specs: ['spec-solenoid-res'] });
  P('part-vacuum-tank', 'Vacuum tank', 'ch-26', 'Reservoir that keeps enough vacuum on hand to shift the clutch when manifold vacuum is low.');
  P('part-check-valve', 'Vacuum check valve', 'ch-26', 'One-way valve between the intake manifold and the tank. Air should pass in one direction only.');
  P('part-fw-switch', 'Freewheel engage switch', 'ch-26', 'Closes when the clutch sleeve has fully engaged, confirming the shift to the control unit.');
  P('part-4wd-ecu', '4WD control unit', 'ch-23', 'Reads the transfer position switches and the freewheel engage switch, drives the solenoid valves and lights the drive-mode indicator.', { aka: '4WD ECU' });
  P('part-skid-plate', 'Under cover and skid plate', 'ch-00', 'Bolted panels under the engine. They come off for an oil change and for front differential work.');
  P('part-oil-drain-plug', 'Engine oil drain plug', 'ch-12', 'At the lowest point of the oil pan.', { specs: ['tq-oil-drain'] });
  P('part-oil-filter', 'Engine oil filter', 'ch-12', 'Spin-on canister, Mitsubishi part MD352626 or equivalent.', { loc: 'On the engine block; look for the canister from underneath.', specs: ['spec-oil-capacity'] });
  P('part-atf-drain-plug', 'ATF drain plug', 'ch-23', 'In the bottom of the transmission oil pan. Not to be confused with the engine oil drain plug just ahead of it.', { specs: ['tq-atf-drain', 'spec-atf-drain'] });
  P('part-transfer-plugs', 'Transfer filler and drain plugs', 'ch-23', 'Filler part-way up the case, drain at the bottom. The oil level is correct when it reaches the bottom edge of the filler hole.', { specs: ['tq-transfer-plug', 'spec-transfer-capacity'] });
  P('part-fdiff-plugs', 'Front differential plugs', 'ch-26', 'Filler on the side of the housing, drain underneath.', { specs: ['tq-fdiff-drain', 'tq-fdiff-fill', 'spec-fdiff-capacity'] });
  P('part-rdiff-plugs', 'Rear differential plugs', 'ch-27', 'Filler part-way up the housing, drain at the bottom.', { specs: ['tq-rdiff-drain', 'tq-rdiff-fill', 'spec-rdiff-capacity'] });
  P('part-drive-shaft', 'Front drive shaft', 'ch-26', 'Half shaft with a constant-velocity joint and rubber boot at each end. A split boot throws grease and soon ruins the joint.', { aka: 'CV axle, half shaft', specs: ['tq-axle-nut'] });
  P('part-rear-drive-shaft', 'Rear drive shaft', 'ch-27', 'Half shaft from the rear differential to the rear hub.', { aka: 'rear CV axle', specs: ['tq-axle-nut'] });

  /* ---- Suspension and steering ---- */
  P('part-f-upper-arm', 'Front upper arm', 'ch-33', 'Short upper wishbone carrying the upper ball joint.', { aka: 'upper control arm', specs: ['tq-f-upper-arm'] });
  P('part-f-upper-bj', 'Front upper ball joint', 'ch-33', 'Check its boot for splits and the joint for play.', { specs: ['tq-f-upper-bj'] });
  P('part-f-lower-arm', 'Front lower arm', 'ch-33', 'Long lower wishbone. Carries the shock absorber and the stabilizer link.', { aka: 'lower control arm', specs: ['tq-f-lower-arm'] });
  P('part-f-lower-bj', 'Front lower ball joint', 'ch-33', 'Carries the vehicle’s weight on this corner.', { specs: ['tq-f-lower-bj'] });
  P('part-knuckle', 'Front knuckle', 'ch-33', 'Carries the hub unit, the brake caliper and the steering arm.', { aka: 'steering knuckle, upright' });
  P('part-hub', 'Hub unit', 'ch-26', 'Sealed wheel bearing and flange carrying the six wheel studs. Not adjustable or serviceable; replaced as a unit.', { aka: 'wheel bearing', specs: ['tq-hub-bolts', 'tq-axle-nut'] });
  P('part-f-shock', 'Front shock absorber and coil spring', 'ch-33', 'Coil-over unit between the lower arm and the body. The spring must be compressed with a proper tool before the top nut is touched.', { aka: 'strut, coil-over', specs: ['tq-f-shock-top', 'tq-f-shock-bottom'] });
  P('part-f-stab-link', 'Front stabilizer link', 'ch-33', 'Short link joining the anti-roll bar to the lower arm. Worn links knock over small bumps.', { aka: 'sway bar link, drop link', specs: ['tq-f-stab-link'] });
  P('part-tie-rod-end', 'Tie rod end', 'ch-37', 'Outer steering joint. Count the turns when unscrewing it so the toe setting stays close, then have the alignment checked.', { specs: ['tq-tie-rod-end', 'tq-tie-rod-lock'] });
  P('part-r-upper-arm', 'Rear upper arm', 'ch-34', 'Upper lateral link with a ball joint at the knuckle.', { specs: ['tq-r-upper-arm', 'tq-r-upper-bj'] });
  P('part-r-lower-arm', 'Rear lower arm', 'ch-34', 'Main lateral link. The coil spring and shock absorber sit on it.', { specs: ['tq-r-lower-arm', 'tq-r-lower-knuckle'] });
  P('part-r-toe-arm', 'Rear toe control arm', 'ch-34', 'Slim link that controls rear toe.', { specs: ['tq-r-toe-arm', 'tq-r-toe-knuckle'] });
  P('part-r-trailing-arm', 'Rear trailing arm', 'ch-34', 'Runs forward from the knuckle to the frame and takes braking and driving forces.', { specs: ['tq-r-trailing'] });
  P('part-r-knuckle', 'Rear knuckle', 'ch-34', 'Carries the rear hub unit, the caliper and the parking brake backing plate.');
  P('part-r-shock', 'Rear shock absorber', 'ch-34', 'Mounted between the lower arm and the body.', { specs: ['tq-r-shock-bottom', 'tq-r-shock-top'] });
  P('part-r-spring', 'Rear coil spring', 'ch-34', 'Seated on the lower arm. Support the arm with a jack before undoing anything that holds it up.');
  P('part-r-stab-link', 'Rear stabilizer link', 'ch-34', 'Joins the rear anti-roll bar to the suspension.', { specs: ['tq-r-stab-link'] });

  /* ---- Brakes and wheels ---- */
  P('part-brake-disc', 'Brake disc', 'ch-35', 'Ventilated disc at all four wheels. Measure thickness at several points and replace below the minimum.', { aka: 'rotor', specs: ['spec-fdisc-new', 'spec-fdisc-min', 'spec-rdisc-min', 'spec-disc-runout'] });
  P('part-caliper', 'Brake caliper', 'ch-35', 'Floating caliper: two pistons at the front, one at the rear. It slides on its pins so both pads clamp evenly.', { specs: ['tq-f-guide-pin', 'tq-r-guide-pin'] });
  P('part-caliper-support', 'Caliper support', 'ch-35', 'The bracket bolted to the knuckle that the pads sit in. It stays on the vehicle for a pad change and comes off to remove the disc.', { aka: 'caliper bracket, carrier' });
  P('part-guide-pin', 'Guide pin and lock pin', 'ch-35', 'The caliper pivots on the upper guide pin once the lower lock pin bolt is removed. Both must slide freely in clean, greased boots.', { aka: 'slider pins', specs: ['tq-f-guide-pin', 'tq-r-guide-pin'] });
  P('part-caliper-bolts', 'Caliper assembly mounting bolts', 'ch-35', 'The two large bolts fixing the caliper support to the knuckle.', { specs: ['tq-f-caliper', 'tq-r-caliper'] });
  P('part-bleeder', 'Bleeder screw', 'ch-35', 'One on each caliper, at the top. Keep its rubber cap on, and open it a quarter turn at most.', { aka: 'bleed nipple', specs: ['tq-bleeder-f', 'tq-bleeder-r'] });
  P('part-brake-hose', 'Brake hose', 'ch-35', 'Flexible hose from the body line to the caliper. Never let a caliper hang from it. Replace if cracked, swollen or chafed.', { specs: ['tq-banjo'] });
  P('part-brake-pad', 'Brake pad', 'ch-35', 'Two per caliper, with anti-squeal shims on the backing plates. Replace both wheels on an axle together.', { specs: ['spec-pad-new', 'spec-pad-min'] });
  P('part-hbb-pump', 'HBB pump motor', 'ch-35', 'Electric pump that charges the accumulator. You hear it run for a few seconds after switching on and now and then while braking.', { specs: ['spec-hbb-pump'] });
  P('part-accumulator', 'Accumulator', 'ch-35', 'Gas-charged sphere that stores brake fluid under high pressure. Discharge it before opening any line: ignition off, then pump the pedal until it goes hard.');
  P('part-abs-unit', 'ABS hydraulic unit', 'ch-35', 'Valve block that modulates pressure to each wheel. Air trapped here is purged with a scan tool routine.', { specs: ['spec-abs-sensor'] });
  P('part-parking-brake', 'Parking brake', 'ch-36', 'A small cable-operated drum brake inside the hat of each rear disc.', { aka: 'handbrake, drum-in-hat', specs: ['spec-pbrake-stroke', 'spec-pbrake-lining', 'spec-pbrake-drum'] });
  P('part-wheel-nut', 'Wheel nut', 'ch-31', 'Six per wheel. Clean, dry threads; no oil or anti-seize on the seats.', { aka: 'lug nut', specs: ['tq-wheel-nut'] });

  /* ---- Lifting ---- */
  P('part-jack-front', 'Front floor jack point', 'ch-00', 'The front suspension crossmember. Centre the jack saddle on it.');
  P('part-jack-rear', 'Rear floor jack point', 'ch-00', 'The frame at the rear of the vehicle, on the centreline.');
  P('part-stand-points', 'Stand and hoist points', 'ch-00', 'On the side frame rails behind the front wheels and ahead of the rear wheels. These take jack stands or the arms of a two-post hoist.');
  P('part-emergency-jack', 'Roadside jack points', 'ch-00', 'For the jack supplied with the vehicle when changing a wheel: beneath the suspension, just inboard of each wheel. For wheel changes only, never for working underneath.');
  P('part-no-lift', 'Do not lift here', 'ch-00', 'The body floor and the middle of each side are not lifting points. A jack here bends the sills and can slip.');
})();
