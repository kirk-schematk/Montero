/* Trouble codes the engine and transmission computer can set, from the factory code chart (Group 13A, 23A).
   Titles are plain-language; "check first" lists are general practice grouped by circuit family. */
(function () {
  const FAM = {
    maf: { sys: 'Air and fuel metering', see: ['part-maf', 'air-filter', 'engine-management'], causes: ['Air leaking in between the [[part-maf]] and the throttle: loose duct clamp, split hose, unclipped air cleaner lid.', 'Contaminated sensor element. Clean only with airflow-sensor cleaner.', 'Connector or wiring at the sensor.'] },
    ect: { sys: 'Air and fuel metering', see: ['part-ect', 'cooling-system', 'engine-management'], causes: ['Sensor resistance against the table value: [[spec-ect-res]].', 'Corroded connector at the [[part-ect]].', 'Low coolant leaving the sensor in an air pocket.'] },
    stat: { sys: 'Air and fuel metering', see: ['part-thermostat', 'cooling-system', 'sym-overheating'], causes: ['[[part-thermostat]] stuck open: slow warm-up, weak heater.', 'Low coolant level.', 'A coolant temperature sensor that reads low.'] },
    tps: { sys: 'Throttle control', see: ['part-throttle-body', 'part-tps', 'engine-management'], causes: ['Connector at the [[part-throttle-body]]: bent pins, moisture.', 'Wiring between the throttle body and the computer.', 'Carbon build-up stopping the throttle plate reaching its commanded position.'], note: 'When the computer distrusts the throttle or pedal signals it limits engine power. The fault must be fixed and the code cleared before full power returns.' },
    aps: { sys: 'Throttle control', see: ['part-aps', 'part-throttle-body', 'engine-management'], causes: ['Connector at the [[part-aps]] on the pedal.', 'Wiring chafed where it passes the steering column.', 'Worn sensor: the two tracks no longer agree.'], note: 'When the computer distrusts the throttle or pedal signals it limits engine power. The fault must be fixed and the code cleared before full power returns.' },
    o2: { sys: 'Oxygen sensors', see: ['part-o2', 'reading-codes', 'engine-management'], causes: ['Identify the sensor first: bank 1 is the right bank, sensor 1 is ahead of the converter.', 'Exhaust leak ahead of the sensor drawing in air.', 'Connector and wiring: harnesses near the exhaust melt and chafe.', 'Aged sensor. Front sensors that have gone slow are a wear item.'] },
    o2h: { sys: 'Oxygen sensors', see: ['part-o2', 'fuses', 'engine-management'], causes: ['Heater resistance: 4.5–8.0 Ω front, 11–18 Ω rear.', 'Fuse and power feed to the heaters.', 'Wiring damage near the exhaust.'] },
    lean: { sys: 'Air and fuel metering', see: ['fuel-pressure-test', 'part-maf', 'plenum-removal', 'sym-misfire'], causes: ['Unmetered air: plenum gasket, vacuum hoses, PCV hose, intake duct after the airflow sensor.', 'Dirty [[part-maf]] under-reading airflow.', 'Low fuel pressure: [[spec-fuel-pressure]].', 'Exhaust leak ahead of the front oxygen sensor.'], note: 'Both banks lean together points at something shared, such as the airflow sensor, fuel pressure or a plenum leak. One bank only points at that bank’s injectors, manifold gasket or sensor.' },
    rich: { sys: 'Air and fuel metering', see: ['fuel-pressure-test', 'part-injector', 'part-ect', 'air-filter'], causes: ['Leaking injector or fuel pressure regulator (fuel in its vacuum hose).', 'High fuel pressure.', 'Coolant temperature sensor reading cold.', 'Blocked air cleaner element.'] },
    tank: { sys: 'Emission controls', see: ['engine-management'], causes: ['Connector and wiring at the fuel tank.', 'Sensor fault inside the tank unit.'] },
    inj: { sys: 'Misfire and ignition', see: ['part-injector', 'sym-misfire', 'plenum-removal'], causes: ['Injector coil resistance: [[spec-injector-res]].', 'Connector at the injector. Right-bank injectors sit under the plenum.', 'Wiring between injector and computer.'] },
    mis: { sys: 'Misfire and ignition', see: ['sym-misfire', 'spark-plugs', 'part-coil', 'compression-test'], causes: ['Worn spark plug or cracked insulator.', '[[part-coil]] or, on cylinders 1, 3 and 5, the [[part-plug-cable]].', 'Injector for that cylinder.', 'Intake air leak or low compression.'] },
    knock: { sys: 'Misfire and ignition', see: ['part-knock', 'plenum-removal'], causes: ['Connector and wiring to the [[part-knock]], which sits under the intake manifold.', 'Sensor loose or overtightened on the block.'] },
    ckp: { sys: 'Misfire and ignition', see: ['part-ckp', 'sym-no-start', 'timing-belt'], causes: ['Connector at the [[part-ckp]], often disturbed during timing belt work.', 'Sensor damaged or its air gap fouled with debris.', 'Wiring chafed near the belts.'] },
    cmp: { sys: 'Misfire and ignition', see: ['part-cmp', 'timing-belt', 'engine-management'], causes: ['Connector and wiring at the [[part-cmp]].', 'Timing belt a tooth out after recent work: recheck the marks.'] },
    egr: { sys: 'Emission controls', see: ['part-egr', 'part-mdp', 'plenum-removal'], causes: ['EGR passages or pipe blocked with carbon.', '[[part-egr]] stepper motor or its connector.', '[[part-mdp]] or its hose, which the computer uses to confirm flow.'] },
    cat: { sys: 'Emission controls', see: ['part-o2', 'sym-misfire'], causes: ['Fix any misfire, fuel trim or exhaust leak codes first; they cause false converter codes.', 'Rear oxygen sensor for that bank.', 'Converter worn out, often after prolonged misfiring.'] },
    evap: { sys: 'Emission controls', see: ['part-purge', 'engine-management'], causes: ['Fuel filler cap: seal cracked, cap not clicked tight, or the wrong cap.', 'Split or disconnected vapour hoses at the canister and filler neck.', '[[part-purge]] or the canister vent solenoid stuck.'], note: 'After a repair the computer needs several cold-start drive cycles to rerun the leak test and clear its readiness monitor.' },
    evapc: { sys: 'Emission controls', see: ['part-purge', 'engine-management'], causes: ['Solenoid coil resistance: purge 30–34 Ω, vent 17–21 Ω.', 'Connector and wiring to the solenoid.'] },
    misc: { sys: 'Engine computer and power', see: ['reading-codes', 'engine-management'], causes: ['Connector and wiring for the named circuit.', 'Battery voltage and grounds: a weak battery sets odd codes.'] },
    pwr: { sys: 'Engine computer and power', see: ['battery-service', 'fuses', 'part-relay-box'], causes: ['Battery condition and terminal tightness.', 'Fuses and relays in the [[part-relay-box]].', 'Engine and body ground connections.'] },
    imt: { sys: 'Air and fuel metering', see: ['part-imt', 'plenum-removal'], causes: ['Connector and wiring at the tuning solenoid.', 'Vacuum hose to the [[part-imt]] actuator split or off.'] },
    etc: { sys: 'Throttle control', see: ['part-throttle-body', 'part-relay-box', 'engine-management'], causes: ['Throttle actuator relay and its fuse in the [[part-relay-box]].', 'Connector at the [[part-throttle-body]].', 'Throttle plate sticking on carbon deposits.', 'Throttle motor failed.'], note: 'When the computer distrusts the throttle or pedal signals it limits engine power. The fault must be fixed and the code cleared before full power returns.' },
    at: { sys: 'Automatic transmission', see: ['atf-service', 'part-transmission'], causes: ['ATF level and condition, checked hot in N: [[atf-service]].', 'Connector at the transmission case.', 'For ratio codes: slipping clutches. Burnt fluid confirms it.'] },
    ats: { sys: 'Automatic transmission', see: ['atf-service', 'part-transmission'], causes: ['Solenoid coil resistance at the transmission connector: [[spec-shift-sol-res]].', 'Connector and harness at the transmission case.', 'A/T control relay and its fuse.'] }
  };
  const o2pos = [['1', '1', 'right bank, front'], ['1', '2', 'right bank, rear'], ['2', '1', 'left bank, front'], ['2', '2', 'left bank, rear']];
  const L = [
    ['P0101', 'Airflow sensor signal out of range', 'maf'], ['P0102', 'Airflow sensor signal low', 'maf'],
    ['P0106', 'Barometric pressure sensor out of range', 'maf'], ['P0107', 'Barometric pressure sensor signal low', 'maf'], ['P0108', 'Barometric pressure sensor signal high', 'maf'],
    ['P0111', 'Intake air temperature sensor out of range', 'maf'], ['P0112', 'Intake air temperature sensor signal low', 'maf'], ['P0113', 'Intake air temperature sensor signal high', 'maf'],
    ['P0116', 'Coolant temperature sensor out of range', 'ect'], ['P0117', 'Coolant temperature sensor signal low', 'ect'], ['P0118', 'Coolant temperature sensor signal high', 'ect'],
    ['P0122', 'Throttle position sensor (main) signal low', 'tps'], ['P0123', 'Throttle position sensor (main) signal high', 'tps'],
    ['P0125', 'Engine too slow to reach closed-loop temperature', 'stat'], ['P0128', 'Coolant temperature below thermostat regulating temperature', 'stat'],
    ['P0171', 'Fuel system too lean, bank 1 (right)', 'lean'], ['P0172', 'Fuel system too rich, bank 1 (right)', 'rich'], ['P0174', 'Fuel system too lean, bank 2 (left)', 'lean'], ['P0175', 'Fuel system too rich, bank 2 (left)', 'rich'],
    ['P0181', 'Fuel tank temperature sensor out of range', 'tank'], ['P0182', 'Fuel tank temperature sensor signal low', 'tank'], ['P0183', 'Fuel tank temperature sensor signal high', 'tank'],
    ['P0222', 'Throttle position sensor (sub) signal low', 'tps'], ['P0223', 'Throttle position sensor (sub) signal high', 'tps'],
    ['P0300', 'Random or multiple cylinder misfire', 'mis'],
    ['P0325', 'Knock sensor circuit', 'knock'], ['P0335', 'Crankshaft position sensor circuit', 'ckp'], ['P0340', 'Camshaft position sensor circuit', 'cmp'],
    ['P0401', 'Exhaust gas recirculation flow insufficient', 'egr'], ['P0403', 'EGR valve circuit', 'egr'],
    ['P0421', 'Catalytic converter efficiency low, bank 1 (right)', 'cat'], ['P0431', 'Catalytic converter efficiency low, bank 2 (left)', 'cat'],
    ['P0441', 'Evaporative system purge flow incorrect', 'evap'], ['P0442', 'Evaporative system small leak', 'evap'], ['P0443', 'Purge solenoid circuit', 'evapc'], ['P0446', 'Canister vent solenoid circuit', 'evapc'],
    ['P0451', 'Fuel tank pressure sensor out of range', 'evap'], ['P0452', 'Fuel tank pressure sensor signal low', 'tank'], ['P0453', 'Fuel tank pressure sensor signal high', 'tank'],
    ['P0455', 'Evaporative system large leak', 'evap'], ['P0456', 'Evaporative system very small leak', 'evap'], ['P0461', 'Fuel level sensor out of range', 'tank'],
    ['P0500', 'Vehicle speed sensor', 'misc'], ['P0513', 'Immobilizer: key not recognised', 'misc'],
    ['P0551', 'Power steering pressure switch out of range', 'misc'], ['P0554', 'Power steering pressure switch intermittent', 'misc'],
    ['P0606', 'Engine computer internal fault', 'pwr'], ['P0638', 'Throttle actuator not reaching commanded position', 'etc'], ['P0642', 'Sensor reference voltage low', 'tps'],
    ['P0657', 'Throttle actuator supply (relay) circuit', 'etc'], ['P0660', 'Intake manifold tuning valve circuit', 'imt'],
    ['P0705', 'Transmission range switch circuit', 'at'], ['P0712', 'ATF temperature sensor signal low', 'at'], ['P0713', 'ATF temperature sensor signal high', 'at'],
    ['P0715', 'Input shaft speed sensor', 'at'], ['P0720', 'Output shaft speed sensor', 'at'],
    ['P0731', 'First gear ratio incorrect', 'at'], ['P0732', 'Second gear ratio incorrect', 'at'], ['P0733', 'Third gear ratio incorrect', 'at'], ['P0734', 'Fourth gear ratio incorrect', 'at'], ['P0735', 'Fifth gear ratio incorrect', 'at'], ['P0736', 'Reverse gear ratio incorrect', 'at'],
    ['P0741', 'Torque converter clutch stuck off', 'at'], ['P0742', 'Torque converter clutch stuck on', 'at'], ['P0743', 'Torque converter clutch solenoid circuit', 'ats'],
    ['P0753', 'Low-reverse solenoid circuit', 'ats'], ['P0758', 'Underdrive solenoid circuit', 'ats'], ['P0763', 'Second solenoid circuit', 'ats'], ['P0768', 'Overdrive solenoid circuit', 'ats'], ['P0773', 'Reduction solenoid circuit', 'ats'],
    ['P1400', 'Manifold differential pressure sensor circuit', 'egr'], ['P1601', 'Communication fault between engine computer and throttle controller', 'etc'],
    ['P1603', 'Battery backup supply to the engine computer', 'pwr'], ['P1751', 'A/T control relay', 'ats'],
    ['P2100', 'Throttle motor circuit open', 'etc'], ['P2101', 'Throttle motor performance', 'etc'], ['P2102', 'Throttle motor circuit low', 'etc'], ['P2103', 'Throttle motor circuit high', 'etc'], ['P2108', 'Throttle controller internal fault', 'etc'],
    ['P2121', 'Accelerator pedal sensor (main) out of range', 'aps'], ['P2122', 'Accelerator pedal sensor (main) signal low', 'aps'], ['P2123', 'Accelerator pedal sensor (main) signal high', 'aps'],
    ['P2126', 'Accelerator pedal sensor (sub) out of range', 'aps'], ['P2127', 'Accelerator pedal sensor (sub) signal low', 'aps'], ['P2128', 'Accelerator pedal sensor (sub) signal high', 'aps'],
    ['P2135', 'Throttle position sensors disagree', 'tps'], ['P2138', 'Accelerator pedal sensors disagree', 'aps']
  ];
  // Oxygen sensor codes follow a fixed pattern per sensor position.
  [[130, 150], [136, 156]].forEach((pair, rear) => pair.forEach((base, bank) => {
    const where = o2pos[bank * 2 + rear][2];
    [['circuit fault', 0, 'o2'], ['signal low', 1, 'o2'], ['signal high', 2, 'o2'], ['slow response', 3, 'o2']].forEach(([t, off, fam]) => L.push(['P0' + (base + off), 'Oxygen sensor ' + t + ' (' + where + ')', fam]));
    if (!rear) L.push(['P0' + (base + 4), 'Oxygen sensor no activity (' + where + ')', 'o2']);
    L.push(['P0' + (base + 5), 'Oxygen sensor heater circuit (' + where + ')', 'o2h']);
  }));
  for (let c = 1; c <= 6; c++) {
    L.push(['P020' + c, 'Injector circuit, cylinder ' + c, 'inj']);
    L.push(['P030' + c, 'Misfire, cylinder ' + c + (c % 2 ? ' (right bank)' : ' (left bank)'), 'mis']);
  }
  L.sort((a, b) => a[0].localeCompare(b[0]));
  L.forEach(([code, title, fam]) => {
    const f = FAM[fam];
    M.dtcs.push({ id: 'dtc-' + code.toLowerCase(), code, title, sys: f.sys, causes: f.causes, see: f.see, note: f.note, kw: 'code dtc ' + code });
  });
})();
