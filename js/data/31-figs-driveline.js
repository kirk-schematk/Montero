/* Driveline diagrams. Original schematic drawings, not to scale. */
(function () {
  const F = (o) => M.figs.push(o);
  const ar = M.svgArrow;
  const drain = (x, y, part) => `<path class="accf" data-part="${part}" d="M-6-4.5h12l-6 10z" transform="translate(${x} ${y})"/>`;
  const fill = (x, y, part) => `<circle class="f0 acc" data-part="${part}" cx="${x}" cy="${y}" r="5"/>`;

  F({
    id: 'fig-4wd-flow', ch: 'ch-23', title: 'Four-wheel-drive power flow', short: '4WD power flow', view: 'From above, front at the top, schematic', w: 420, h: 330,
    caption: 'Pick a transfer lever position to see which shafts carry drive. The layout is schematic; it shows what connects to what, not where each part sits under the truck.',
    modes: [
      { id: '2h', label: '2H', note: '**Rear-wheel drive.** The [[part-freewheel-clutch]] is released, so the front wheels turn freely without spinning the front differential and propeller shaft. Use on dry pavement for the least drag.' },
      { id: '4h', label: '4H', note: '**Full-time four-wheel drive.** The [[part-center-diff]] lets the front and rear shafts turn at different speeds, with a viscous coupling limiting the difference. Safe on any surface, including dry pavement.' },
      { id: '4hlc', label: '4HLc', note: '**Centre differential locked.** Front and rear propeller shafts are forced to turn together. For loose, slippery or rough ground only: on dry pavement the driveline winds up in turns.' },
      { id: '4llc', label: '4LLc', note: '**Locked, low range.** As 4HLc, through the [[spec-transfer-low]] reduction. Select it only when stopped with the transmission in N.' }
    ],
    svg: `
<text class="ts dim mid" x="210" y="16">FRONT</text>
<g class="f2"><rect x="36" y="34" width="30" height="64" rx="7"/><rect x="354" y="34" width="30" height="64" rx="7"/><rect x="36" y="246" width="30" height="64" rx="7"/><rect x="354" y="246" width="30" height="64" rx="7"/></g>
<path class="s1" d="M66 66h288M150 80v136M66 278h288M214 246v20"/>
<g><path class="s3 pw" data-on="4h 4hlc 4llc" d="M66 66h64M170 66h62M262 66h92"/><path class="s3 pw" data-on="4h 4hlc 4llc" data-part="part-front-propshaft" d="M205 223h-55V80"/></g>
<path class="s3 acc" d="M214 150v64"/>
<path class="s3 acc" data-part="part-rear-propshaft" d="M214 232v34"/><path class="s3 acc" d="M66 278h135M227 278h127"/>
<rect class="f" data-part="part-front-diff" x="130" y="52" width="40" height="28" rx="8"/>
<rect class="f0" data-part="part-freewheel-clutch" x="232" y="54" width="30" height="24" rx="4"/>
<text class="ts mid swap" data-on="2h" x="247" y="47">RELEASED</text><text class="ts mid swap acct" data-on="4h 4hlc 4llc" x="247" y="47">ENGAGED</text>
<rect class="f" x="182" y="96" width="64" height="54" rx="6"/><text class="tb mid" x="214" y="127">Engine</text>
<path class="f" data-part="part-transmission" d="M192 150h44l-6 50h-32z"/><path class="s3 acc" d="M214 152v48"/>
<path class="f2" data-part="part-transfer" d="M158 200h84q8 0 8 8v30q0 8-8 8h-84q-8 0-8-8v-30q0-8 8-8z"/>
<path class="s3 acc" d="M214 200v14"/>
<circle class="f0" data-part="part-center-diff" cx="214" cy="223" r="9"/>
<path class="s3 pw swap" data-on="4hlc 4llc" d="M207 216l14 14M221 216l-14 14"/>
<circle class="f" data-part="part-rear-diff" cx="214" cy="278" r="13"/>
<text class="t swap" data-on="2h" x="236" y="262">REAR DRIVE ONLY</text>
<text class="t swap" data-on="4h" x="236" y="262">CENTRE DIFF FREE</text>
<text class="t swap acct" data-on="4hlc" x="236" y="262">CENTRE DIFF LOCKED</text>
<text class="t swap acct" data-on="4llc" x="236" y="262">LOCKED · LOW RANGE</text>
<g class="swap" data-on="2h 4h 4hlc 4llc">${ar(51, 240, -90, 'accf')}${ar(369, 240, -90, 'accf')}</g>
<g class="swap" data-on="4h 4hlc 4llc">${ar(51, 28, -90, 'accf')}${ar(369, 28, -90, 'accf')}</g>`,
    callouts: [
      { n: 1, part: 'part-transmission', at: [230, 172], b: [286, 160] },
      { n: 2, part: 'part-transfer', at: [166, 238], b: [118, 250] },
      { n: 3, part: 'part-center-diff', at: [222, 220], b: [290, 208] },
      { n: 4, part: 'part-front-propshaft', at: [150, 140], b: [104, 140] },
      { n: 5, part: 'part-rear-propshaft', at: [214, 256], b: [178, 304] },
      { n: 6, part: 'part-front-diff', at: [138, 76], b: [104, 100] },
      { n: 7, part: 'part-freewheel-clutch', at: [256, 76], b: [298, 100] },
      { n: 8, part: 'part-rear-diff', at: [224, 286], b: [262, 306] }
    ]
  });

  F({
    id: 'fig-underside', ch: 'ch-00', title: 'Drain and filler plugs', short: 'Plugs', view: 'From above, looking through the floor; front at the top', w: 420, h: 400,
    caption: 'What gets drained and filled, front to rear. Filled triangles are drain plugs, rings are filler and level plugs. On each housing the drain is at the lowest point and the filler is part-way up the side: always crack the filler loose before you drain. Positions are schematic.',
    svg: `
<text class="ts dim mid" x="210" y="16">FRONT</text>
<g class="f2"><rect x="30" y="40" width="30" height="70" rx="7"/><rect x="360" y="40" width="30" height="70" rx="7"/><rect x="30" y="300" width="30" height="70" rx="7"/><rect x="360" y="300" width="30" height="70" rx="7"/></g>
<path class="s" d="M60 75h300M162 92v144M60 335h300"/>
<path class="s3" data-part="part-propshaft-joints" d="M212 290v29"/>
<rect class="s1 dash" data-part="part-skid-plate" x="118" y="34" width="184" height="150" rx="10"/>
<rect class="f" x="140" y="58" width="44" height="34" rx="8"/>
<rect class="f" x="176" y="100" width="72" height="70" rx="6"/><rect class="s1 dash" x="186" y="126" width="52" height="38" rx="4"/><text class="ts mid" x="212" y="118">ENGINE</text>
<circle class="f2" data-part="part-oil-filter" cx="196" cy="140" r="8"/>
<path class="f" d="M188 170h48l-6 66h-36z"/><rect class="s1 dash" x="198" y="192" width="28" height="38" rx="3"/><text class="ts mid" x="212" y="186">A/T</text>
<path class="f2" d="M158 236h86q8 0 8 8v38q0 8-8 8h-86q-8 0-8-8v-38q0-8 8-8z"/><text class="ts mid" x="190" y="267">TRANSFER</text>
<circle class="f" cx="212" cy="335" r="16"/>
${drain(222, 154, 'part-oil-drain-plug')}${drain(212, 218, 'part-atf-drain-plug')}
${fill(238, 250, 'part-transfer-plugs')}${drain(238, 276, 'part-transfer-plugs')}
${fill(176, 66, 'part-fdiff-plugs')}${drain(150, 84, 'part-fdiff-plugs')}
${fill(224, 326, 'part-rdiff-plugs')}${drain(212, 346, 'part-rdiff-plugs')}
<circle class="fk" cx="212" cy="296" r="3"/><circle class="fk" cx="212" cy="314" r="3"/><circle class="fk" cx="162" cy="100" r="3"/><circle class="fk" cx="162" cy="228" r="3"/>
<path class="accf" d="M20 383.5h12l-6 10z"/><text class="ts" x="38" y="392">DRAIN</text><circle class="f0 acc" cx="92" cy="388" r="5"/><text class="ts" x="102" y="392">FILLER / LEVEL</text><circle class="fk" cx="194" cy="388" r="3"/><text class="ts" x="202" y="392">GREASE POINT</text>`,
    callouts: [
      { n: 1, part: 'part-skid-plate', at: [120, 120], b: [88, 140] },
      { n: 2, part: 'part-oil-drain-plug', at: [226, 154], b: [282, 154] },
      { n: 3, part: 'part-oil-filter', at: [200, 136], b: [282, 116] },
      { n: 4, part: 'part-atf-drain-plug', at: [216, 218], b: [282, 212] },
      { n: 5, part: 'part-transfer-plugs', at: [242, 262], b: [296, 262] },
      { n: 6, part: 'part-fdiff-plugs', at: [146, 80], b: [92, 96] },
      { n: 7, part: 'part-rdiff-plugs', at: [222, 344], b: [266, 368] },
      { n: 8, part: 'part-propshaft-joints', at: [208, 305], b: [156, 312] }
    ]
  });

  F({
    id: 'fig-freewheel', ch: 'ch-26', title: 'Freewheel clutch vacuum circuit', short: 'Freewheel clutch', view: 'Schematic', w: 420, h: 300,
    caption: 'Engine vacuum, stored in a tank behind a check valve, is switched by two solenoid valves to either side of the actuator. The actuator slides the clutch sleeve to connect or release the two halves of the front axle shaft, and a switch on the housing tells the 4WD control unit the sleeve has moved.',
    svg: `
<rect class="f" data-part="part-plenum" x="10" y="42" width="92" height="32" rx="5"/><text class="ts mid" x="56" y="56">INTAKE</text><text class="ts mid" x="56" y="67">VACUUM</text>
<path class="s" d="M102 58h22M142 58h22"/>
<path class="f2" data-part="part-check-valve" d="M124 49l18 9l-18 9z"/><path class="s" d="M142 49v18"/>
<rect class="f2" data-part="part-vacuum-tank" x="164" y="36" width="70" height="44" rx="14"/><text class="ts mid" x="199" y="62">TANK</text>
<path class="s" d="M234 58h22v130M256 118h18M256 188h18"/>
<rect class="f" data-part="part-solenoid-a" x="274" y="104" width="52" height="28" rx="4"/><text class="tm mid" x="300" y="122">A</text>
<rect class="f" data-part="part-solenoid-b" x="274" y="174" width="52" height="28" rx="4"/><text class="tm mid" x="300" y="192">B</text>
<path class="s" d="M326 118h30M326 188h30"/>
<path class="s1" d="M300 104V92M300 174v-12"/><text class="ts dim" x="306" y="97">vent</text><text class="ts dim" x="306" y="167">vent</text>
<g data-part="part-fw-actuator"><rect class="f2" x="356" y="96" width="52" height="116" rx="8"/><path class="s dash" d="M356 153h52"/><path class="s3" d="M382 153v85"/></g>
<text class="ts mid" x="382" y="132">ACTU-</text><text class="ts mid" x="382" y="143">ATOR</text>
<rect class="f" data-part="part-4wd-ecu" x="20" y="116" width="92" height="30" rx="5"/><text class="ts mid" x="66" y="135">4WD CONTROL UNIT</text>
<path class="s1 dash" d="M112 124h130v-6h32M112 138h140v50h22"/>
<path class="s3" d="M30 262h160M246 262h154"/>
<text class="ts dim" x="30" y="282">FROM FRONT DIFFERENTIAL</text><text class="ts dim end" x="400" y="282">TO WHEEL</text>
<rect class="f2" data-part="part-freewheel-clutch" x="184" y="249" width="68" height="26" rx="4"/><path class="s" d="M382 238H232v11"/>
<rect class="f0" data-part="part-fw-switch" x="150" y="226" width="34" height="18" rx="3"/><path class="s1" d="M184 244l10 6"/>
<path class="s1 dash" d="M150 235H66v-89"/>`,
    callouts: [
      { n: 1, part: 'part-plenum', at: [24, 44], b: [22, 20] },
      { n: 2, part: 'part-check-valve', at: [133, 52], b: [133, 22] },
      { n: 3, part: 'part-vacuum-tank', at: [222, 40], b: [244, 20] },
      { n: 4, part: 'part-solenoid-a', at: [318, 108], b: [338, 84] },
      { n: 5, part: 'part-solenoid-b', at: [290, 198], b: [276, 226] },
      { n: 6, part: 'part-fw-actuator', at: [400, 104], b: [402, 74] },
      { n: 7, part: 'part-freewheel-clutch', at: [240, 270], b: [300, 288] },
      { n: 8, part: 'part-fw-switch', at: [158, 230], b: [128, 208] },
      { n: 9, part: 'part-4wd-ecu', at: [28, 120], b: [22, 98] }
    ]
  });
})();
