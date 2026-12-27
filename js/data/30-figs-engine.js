/* Engine diagrams. Original schematic drawings, not to scale.
   Callout: n = balloon number, part = component id, at = point on the drawing, b = balloon centre. */
(function () {
  const F = (o) => M.figs.push(o);
  const ar = (x, y, deg, cls) => `<path class="${cls || 'fk'}" d="M-1-4.5L8 0L-1 4.5z" transform="translate(${x} ${y}) rotate(${deg})"/>`;
  M.svgArrow = ar;

  F({
    id: 'fig-engine-bay', ch: 'ch-00', title: 'Engine bay map', short: 'Engine bay', view: 'From the front bumper, hood open', w: 420, h: 330,
    caption: 'Drawn as you see it standing at the bumper of a left-hand-drive truck. Only items whose position was confirmed against the service manual are drawn; dipsticks and filler caps are listed in [[engine-bay-tour]] and are found by their labelled caps.',
    svg: `
<path class="f0" d="M40 30h340q14 0 15 14l9 232q0 20-20 20H36q-20 0-20-20l9-232q1-14 15-14z"/>
<text class="ts dim mid" x="210" y="20">FIREWALL</text>
<text class="ts dim mid" x="210" y="320">FRONT BUMPER · YOU STAND HERE</text>
<text class="ts dim" x="32" y="46">PASSENGER SIDE</text>
<text class="ts dim end" x="388" y="46">DRIVER SIDE</text>
<rect class="f2" data-part="part-radiator" x="105" y="270" width="210" height="16" rx="3"/>
<text class="ts mid" x="210" y="281.5">RADIATOR</text>
<rect class="f" x="150" y="84" width="120" height="150" rx="8"/>
<rect class="f0" x="218" y="92" width="46" height="134" rx="5"/>
<rect class="f" data-part="part-drive-belt" x="162" y="234" width="96" height="13" rx="4"/>
<text class="ts mid" x="210" y="244">BELT DRIVE</text>
<path class="f2" data-part="part-plenum" d="M146 96h62q8 0 8 8v112q0 8-8 8h-62q-8 0-8-8V104q0-8 8-8z"/>
<text class="ts mid" x="177" y="158">INTAKE</text><text class="ts mid" x="177" y="170">PLENUM</text>
<rect class="f2" data-part="part-coil" x="226" y="102" width="30" height="20" rx="3"/>
<rect class="f2" data-part="part-coil" x="226" y="149" width="30" height="20" rx="3"/>
<rect class="f2" data-part="part-coil" x="226" y="196" width="30" height="20" rx="3"/>
<rect class="f2" data-part="part-air-cleaner" x="40" y="196" width="78" height="64" rx="6"/>
<text class="ts mid" x="79" y="226">AIR</text><text class="ts mid" x="79" y="238">CLEANER</text>
<rect class="f" data-part="part-maf" x="92" y="172" width="26" height="24" rx="3"/>
<path class="s dash" d="M105 172v-30q0-10 10-10h23"/>
<rect class="f2" data-part="part-battery" x="296" y="206" width="52" height="56" rx="4"/>
<text class="tb mid" x="322" y="230">BATT.</text><text class="tm mid" x="310" y="250">+</text><text class="tm mid" x="334" y="250">−</text>
<rect class="f" data-part="part-relay-box" x="354" y="196" width="32" height="66" rx="4"/>
<rect class="f2" data-part="part-hbb" x="296" y="52" width="74" height="44" rx="6"/>
<circle class="f0" data-part="part-brake-reservoir" cx="318" cy="74" r="12"/>
<text class="ts" x="336" y="78">HBB</text>`,
    callouts: [
      { n: 1, part: 'part-battery', at: [300, 214], b: [283, 190] },
      { n: 2, part: 'part-relay-box', at: [370, 200], b: [372, 168] },
      { n: 3, part: 'part-air-cleaner', at: [52, 204], b: [44, 168] },
      { n: 4, part: 'part-maf', at: [100, 178], b: [80, 142] },
      { n: 5, part: 'part-plenum', at: [150, 108], b: [118, 82] },
      { n: 6, part: 'part-coil', at: [254, 108], b: [288, 122] },
      { n: 7, part: 'part-hbb', at: [356, 90], b: [384, 122] },
      { n: 8, part: 'part-brake-reservoir', at: [312, 66], b: [274, 54] },
      { n: 9, part: 'part-radiator', at: [118, 278], b: [82, 284] },
      { n: 10, part: 'part-drive-belt', at: [252, 242], b: [280, 262] }
    ]
  });

  F({
    id: 'fig-cylinders', ch: 'ch-16', title: 'Cylinder numbering and ignition layout', short: 'Cylinders', view: 'From above, front of engine at the bottom', w: 420, h: 304,
    caption: 'Three coils sit on the left-bank plugs. Each coil fires the plug beneath it and, through a cable, its partner cylinder on the right bank: coil A fires 1 and 4, coil B fires 2 and 5, coil C fires 3 and 6. The right-bank plugs sit under the [[part-plenum]].',
    svg: `
<rect class="f" x="70" y="50" width="90" height="190" rx="10"/>
<rect class="f" x="260" y="50" width="90" height="190" rx="10"/>
<path class="s acc" data-part="part-plug-cable" d="M283 145C222 145 198 205 137 205"/>
<path class="s acc" data-part="part-plug-cable" d="M283 205C226 205 194 85 137 85"/>
<path class="s acc" data-part="part-plug-cable" d="M283 85C222 85 198 145 137 145"/>
<g data-part="part-spark-plug"><circle class="f0" cx="115" cy="205" r="22"/><circle class="f0" cx="115" cy="145" r="22"/><circle class="f0" cx="115" cy="85" r="22"/></g>
<circle class="f0" cx="305" cy="205" r="22"/><circle class="f0" cx="305" cy="145" r="22"/><circle class="f0" cx="305" cy="85" r="22"/>
<text class="tb mid" x="115" y="210">1</text><text class="tb mid" x="115" y="150">3</text><text class="tb mid" x="115" y="90">5</text>
<text class="tb mid" x="298" y="210">2</text><text class="tb mid" x="298" y="150">4</text><text class="tb mid" x="298" y="90">6</text>
<g data-part="part-coil"><rect class="f2" x="316" y="134" width="46" height="22" rx="4"/><rect class="f2" x="316" y="194" width="46" height="22" rx="4"/><rect class="f2" x="316" y="74" width="46" height="22" rx="4"/></g>
<text class="tm mid" x="339" y="149">A</text><text class="tm mid" x="339" y="209">B</text><text class="tm mid" x="339" y="89">C</text>
<rect class="s dash" data-part="part-plenum" x="58" y="38" width="114" height="214" rx="14"/>
<text class="ts dim mid" x="115" y="30">UNDER THE INTAKE PLENUM</text>
<text class="tb mid" x="115" y="270">RIGHT BANK</text><text class="tb mid" x="305" y="270">LEFT BANK</text>
<text class="ts dim mid" x="115" y="282">passenger side</text><text class="ts dim mid" x="305" y="282">driver side</text>
<text class="ts dim mid" x="210" y="298">FRONT · TIMING BELT END</text>`,
    callouts: [
      { n: 1, part: 'part-coil', at: [360, 145], b: [394, 145] },
      { n: 2, part: 'part-plug-cable', at: [210, 175], b: [210, 232] },
      { n: 3, part: 'part-spark-plug', at: [98, 72], b: [28, 70] },
      { n: 4, part: 'part-plenum', at: [58, 150], b: [28, 150] }
    ]
  });

  F({
    id: 'fig-timing-belt', ch: 'ch-11', title: 'Timing belt routing and marks', short: 'Belt routing', view: 'Front of engine, covers removed', w: 420, h: 400,
    caption: 'The belt runs crankshaft, tension pulley, right-bank camshaft, under the water pump, left-bank camshaft, idler, and back to the crankshaft. The mark positions shown are schematic: on the engine, find the notch on each sprocket and the fixed mark beside it.',
    svg: `
<text class="ts dim mid" x="105" y="14">RIGHT BANK CAMSHAFT</text><text class="ts dim mid" x="315" y="14">LEFT BANK CAMSHAFT</text>
<g data-part="part-cam-sprocket-r"><circle class="f" cx="105" cy="95" r="40"/><circle class="s1" cx="105" cy="95" r="26"/><circle class="fk" cx="105" cy="95" r="4"/></g>
<g data-part="part-cam-sprocket-l"><circle class="f" cx="315" cy="95" r="40"/><circle class="s1" cx="315" cy="95" r="26"/><circle class="fk" cx="315" cy="95" r="4"/></g>
<g data-part="part-water-pump"><circle class="f2" cx="210" cy="152" r="24"/><circle class="fk" cx="210" cy="152" r="3.5"/></g>
<g data-part="part-crank-sprocket"><circle class="f" cx="210" cy="335" r="26"/><circle class="s1" cx="210" cy="335" r="14"/><circle class="fk" cx="210" cy="335" r="4"/></g>
<g data-part="part-tb-idler"><circle class="f2" cx="302" cy="238" r="18"/><circle class="fk" cx="302" cy="238" r="3.5"/></g>
<path class="s" d="M81 274L128 252L160 292"/><circle class="f0" cx="160" cy="292" r="4.5"/>
<g data-part="part-tb-tension-pulley"><circle class="f2" cx="128" cy="252" r="20"/><circle class="fk" cx="128" cy="252" r="3.5"/></g>
<g data-part="part-tb-autotensioner"><rect class="f2" x="70" y="292" width="22" height="50" rx="4"/><path class="s3" d="M81 292v-18"/></g>
<path class="s acc" d="M62 304h38"/><text class="ts acct end" x="58" y="307">PIN</text>
<path class="s3" data-part="part-timing-belt" d="M183.6 344.2L148.8 244.8A22 22 0 0 0 146.6 240.3L69.4 117.3A42 42 0 1 1 142.5 76.1L186.8 163.7A26 26 0 0 0 233.2 163.7L277.5 76.1A42 42 0 1 1 351 116.5L284.8 227.8L283.5 230.3L235.9 345.7A28 28 0 0 1 183.6 344.2Z"/>
<g data-part="part-timing-marks">
<path class="accf" d="M99 34h12l-6 10z"/><path class="s acc" d="M105 58v10"/>
<path class="accf" d="M309 34h12l-6 10z"/><path class="s acc" d="M315 58v10"/>
<path class="accf" d="M204 290h12l-6 10z"/><path class="s acc" d="M210 311v9"/></g>
<path class="s1" d="M254 366a46 46 0 0 1-88 0"/>${ar(166, 366, -108)}
<text class="ts dim mid" x="210" y="394">CRANKSHAFT TURNS CLOCKWISE</text>
${ar(108, 180, -122, 'accf')}${ar(256, 118, 117, 'accf')}${ar(262, 282, 112, 'accf')}`,
    callouts: [
      { n: 1, part: 'part-cam-sprocket-r', at: [82, 82], b: [26, 62] },
      { n: 2, part: 'part-cam-sprocket-l', at: [338, 82], b: [394, 62] },
      { n: 3, part: 'part-water-pump', at: [210, 140], b: [210, 100] },
      { n: 4, part: 'part-tb-idler', at: [312, 238], b: [362, 238] },
      { n: 5, part: 'part-crank-sprocket', at: [224, 338], b: [292, 344] },
      { n: 6, part: 'part-tb-tension-pulley', at: [118, 248], b: [52, 236] },
      { n: 7, part: 'part-tb-autotensioner', at: [76, 326], b: [34, 340] },
      { n: 8, part: 'part-timing-belt', at: [222, 172], b: [240, 208] },
      { n: 9, part: 'part-timing-marks', at: [112, 40], b: [172, 40] }
    ]
  });

  F({
    id: 'fig-drive-belt', ch: 'ch-11', title: 'Drive belt auto-tensioner', short: 'Tensioner', view: 'Tensioner close-up, schematic', w: 420, h: 300,
    caption: 'One serpentine belt drives every accessory. A spring-loaded tensioner keeps it tight, so there is nothing to adjust: release it with a breaker bar, pin it, and the belt slips off. Photograph the belt routing before removing it.',
    svg: `
<path class="f" d="M60 60h110q14 0 14 14v120q0 14-14 14H60q-14 0-14-14V74q0-14 14-14z"/>
<text class="ts dim" x="56" y="200">BRACKET</text>
<g data-part="part-tensioner-indicator"><path class="s" d="M136 60v12M166 60v12"/><text class="tm mid" x="151" y="72">A</text><path class="accf" d="M146 104h12l-6-11z"/></g>
<path class="f2" d="M110 116L246 140L246 192L104 154Z"/>
<circle class="f0" cx="115" cy="135" r="9"/><circle class="fk" cx="115" cy="135" r="3"/>
<g data-part="part-belt-tensioner"><circle class="f" cx="245" cy="165" r="44"/><circle class="s1" cx="245" cy="165" r="30"/><circle class="fk" cx="245" cy="165" r="5"/></g>
<rect class="f0 acc" data-part="part-tensioner-square" x="166" y="140" width="16" height="16" transform="rotate(12 174 148)"/>
<g data-part="part-tensioner-lock"><circle class="f0" cx="86" cy="178" r="4.5"/><circle class="f0" cx="96" cy="152" r="4.5"/>
<text class="ts" x="60" y="182">A</text><text class="ts" x="80" y="148">B</text></g>
<path class="s3" data-part="part-drive-belt" d="M245 37L286.3 150A44 44 0 0 1 286.3 180L245 293"/>
<path class="s acc" d="M150 96a92 92 0 0 1 64-26"/>${ar(214, 70, -6, 'accf')}
<text class="ts acct" x="222" y="62">CLOCKWISE TO RELEASE</text>
<text class="ts dim" x="300" y="290">BELT</text>`,
    callouts: [
      { n: 1, part: 'part-drive-belt', at: [262, 84], b: [318, 96] },
      { n: 2, part: 'part-belt-tensioner', at: [262, 176], b: [340, 176] },
      { n: 3, part: 'part-tensioner-square', at: [174, 152], b: [176, 244] },
      { n: 4, part: 'part-tensioner-lock', at: [84, 170], b: [26, 150] },
      { n: 5, part: 'part-tensioner-indicator', at: [152, 66], b: [152, 30] }
    ]
  });

  F({
    id: 'fig-cooling', ch: 'ch-14', title: 'Cooling system circuit', short: 'Coolant flow', view: 'Schematic', w: 420, h: 300,
    caption: 'Hot coolant leaves the top of the engine for the radiator and the heater. Cooled coolant returns through the thermostat, which sits on the inlet side just ahead of the water pump. Until the thermostat opens, coolant circulates inside the engine through the bypass.',
    svg: `
<rect class="f2" data-part="part-reserve-tank" x="30" y="14" width="40" height="30" rx="5"/><path class="s1" d="M50 44v16"/>
<rect class="f2" data-part="part-radiator" x="24" y="70" width="60" height="160" rx="4"/>
<path class="s1 dim" d="M34 80v140M44 80v140M54 80v140M64 80v140M74 80v140"/>
<rect class="f" data-part="part-rad-cap" x="44" y="60" width="16" height="10" rx="2"/>
<path class="accf" data-part="part-rad-drain" d="M30 232h12l-6 9z"/>
<g data-part="part-fan"><ellipse class="s" cx="104" cy="150" rx="7" ry="52"/><rect class="f" x="100" y="142" width="14" height="16" rx="2"/></g>
<rect class="f" x="150" y="90" width="140" height="130" rx="8"/><text class="tb mid" x="232" y="150">ENGINE</text>
<path class="s1 dash" d="M160 104C136 116 136 168 158 180"/><text class="ts dim" x="166" y="122">bypass</text>
<circle class="f2" data-part="part-water-pump" cx="172" cy="194" r="15"/>
<rect class="f0" data-part="part-thermostat" x="128" y="196" width="22" height="20" rx="3"/><path class="s1" d="M150 204h7"/>
<path class="s3 hotl" d="M190 90V56H70v14"/>${ar(120, 56, 180, 'hotf')}
<path class="s3 hotl" d="M270 90V70h70"/>${ar(312, 70, 0, 'hotf')}
<rect class="f2" data-part="part-heater-core" x="340" y="40" width="60" height="60" rx="4"/><text class="ts mid" x="370" y="68">HEATER</text><text class="ts mid" x="370" y="80">CORE</text>
<path class="s3 coldl" d="M60 230v26h79v-40"/>${ar(104, 256, 0, 'coldf')}
<path class="s3 coldl" d="M370 100v146H186v-38"/>${ar(280, 246, 180, 'coldf')}
<circle class="fk" data-part="part-air-bleed" cx="190" cy="56" r="4.5"/>
<path class="accf" data-part="part-block-drain" d="M284 212h12l-6 9z"/>
<path class="s3 hotl" d="M306 276h22"/><text class="ts" x="334" y="279">HOT</text><path class="s3 coldl" d="M306 290h22"/><text class="ts" x="334" y="293">COOLED</text>`,
    callouts: [
      { n: 1, part: 'part-radiator', at: [54, 168], b: [54, 136] },
      { n: 2, part: 'part-rad-cap', at: [58, 62], b: [100, 30] },
      { n: 3, part: 'part-reserve-tank', at: [30, 30], b: [13, 52] },
      { n: 4, part: 'part-thermostat', at: [136, 212], b: [116, 234] },
      { n: 5, part: 'part-water-pump', at: [178, 190], b: [218, 184] },
      { n: 6, part: 'part-heater-core', at: [386, 44], b: [398, 20] },
      { n: 7, part: 'part-air-bleed', at: [190, 56], b: [226, 34] },
      { n: 8, part: 'part-fan', at: [106, 112], b: [124, 82] },
      { n: 9, part: 'part-rad-drain', at: [36, 240], b: [22, 272] },
      { n: 10, part: 'part-block-drain', at: [292, 216], b: [326, 206] }
    ]
  });

  /* Engine management block diagram: rows are generated so labels and balloons stay aligned. */
  const ins = [['part-maf', 'Airflow sensor'], ['part-mdp', 'Manifold pressure'], ['part-ect', 'Coolant temp.'], ['part-ckp', 'Crank position'], ['part-cmp', 'Cam position'], ['part-tps', 'Throttle position'], ['part-aps', 'Accelerator pedal'], ['part-knock', 'Knock sensor'], ['part-o2', 'Oxygen sensors ×4']];
  const outs = [['part-injector', 'Injectors ×6'], ['part-coil', 'Ignition coils ×3'], ['part-throttle-body', 'Throttle motor'], ['part-egr', 'EGR valve'], ['part-purge', 'Purge solenoid'], ['part-imt', 'Intake tuning valve'], ['part-mil', 'Check engine lamp'], ['part-dlc', 'Diagnostic connector']];
  const yc = (i) => 52 + 31 * i;
  let svg = `<text class="tb" x="8" y="28">Sensors</text><text class="tb end" x="412" y="28">Actuators</text>
<rect class="f2" data-part="part-pcm" x="190" y="40" width="40" height="272" rx="6"/><text class="tb mid" transform="translate(215 176) rotate(-90)">PCM</text>`;
  const co = [];
  ins.forEach(([p, label], i) => {
    svg += `<rect class="f" data-part="${p}" x="8" y="${yc(i) - 12}" width="158" height="24" rx="5"/><text class="t" x="38" y="${yc(i) + 3.8}">${label}</text><path class="s1" d="M166 ${yc(i)}h16"/>${ar(181, yc(i), 0)}`;
    co.push({ n: i + 1, part: p, at: [22, yc(i)], b: [22, yc(i)] });
  });
  outs.forEach(([p, label], i) => {
    svg += `<rect class="f" data-part="${p}" x="254" y="${yc(i) - 12}" width="158" height="24" rx="5"/><text class="t" x="262" y="${yc(i) + 3.8}">${label}</text><path class="s1" d="M230 ${yc(i)}h16"/>${ar(245, yc(i), 0)}`;
    co.push({ n: ins.length + i + 1, part: p, at: [398, yc(i)], b: [398, yc(i)] });
  });
  F({
    id: 'fig-sensors', ch: 'ch-13', title: 'Engine management: what talks to the PCM', short: 'Engine management', view: 'Block diagram', w: 420, h: 324,
    caption: 'The powertrain control module reads the sensors on the left and drives the actuators on the right. A trouble code names the circuit that reported a problem, which is where diagnosis starts, not always the part that failed.',
    svg, callouts: co
  });
})();
