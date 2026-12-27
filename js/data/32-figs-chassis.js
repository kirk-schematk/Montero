/* Chassis diagrams. Original schematic drawings, not to scale. */
(function () {
  const F = (o) => M.figs.push(o);
  const ar = M.svgArrow;
  const boot = (x, y) => `<path class="f0" d="M${x} ${y - 9}l6 -3v24l-6 -3zM${x + 6} ${y - 12}l6 3v18l-6 3zM${x + 12} ${y - 9}l6 -2v22l-6 -2zM${x + 18} ${y - 11}l6 5v12l-6 5z"/>`;

  F({
    id: 'fig-front-suspension', ch: 'ch-33', title: 'Front suspension', short: 'Front suspension', view: 'One corner, seen from the front', w: 420, h: 330,
    caption: 'Double wishbones locate the knuckle; a coil-over shock absorber stands on the lower arm. Tap a part for its tightening torque. Arm pivot bolts are final-tightened with the truck standing on its wheels.',
    svg: `
<rect class="f" x="28" y="60" width="62" height="220" rx="6"/><text class="ts dim mid" transform="translate(52 170) rotate(-90)">FRAME</text>
<rect class="f" x="136" y="28" width="62" height="14" rx="3"/>
<rect class="f2" x="334" y="56" width="66" height="232" rx="16"/>
<path class="s3" data-part="part-drive-shaft" d="M90 175h232"/>${boot(108, 175)}${boot(262, 175)}
<path class="s dash" d="M90 152h196"/><circle class="f0" data-part="part-tie-rod-end" cx="290" cy="152" r="5.5"/>
<path class="s3" data-part="part-f-upper-arm" d="M92 104L294 98"/><circle class="f0" cx="94" cy="104" r="5"/>
<path class="f2" data-part="part-f-lower-arm" d="M90 242L296 240v16L90 262z"/><circle class="f0" cx="100" cy="252" r="5"/>
<g data-part="part-f-shock"><path class="s3" d="M166 42L190 244"/><path class="s" d="M158 66l22 6l-20 8l22 8l-20 8l22 8l-20 8l22 8l-20 8l22 8l-20 8l22 8l-20 8l22 8"/></g>
<path class="f" data-part="part-knuckle" d="M292 102h16l6 60h16v26h-16l-4 56h-20l6-56v-26z"/>
<rect class="s1" x="318" y="120" width="6" height="110"/>
<rect class="f0" data-part="part-hub" x="324" y="152" width="12" height="46" rx="2"/>
<circle class="f0" data-part="part-f-upper-bj" cx="300" cy="99" r="7"/><circle class="f0" data-part="part-f-lower-bj" cx="300" cy="248" r="7"/>
<g data-part="part-f-stab-link"><path class="s" d="M222 244v-34"/><circle class="f2" cx="222" cy="205" r="5.5"/></g>`,
    callouts: [
      { n: 1, part: 'part-f-upper-arm', at: [236, 100], b: [236, 64] },
      { n: 2, part: 'part-f-upper-bj', at: [300, 94], b: [300, 54] },
      { n: 3, part: 'part-knuckle', at: [300, 214], b: [264, 214] },
      { n: 4, part: 'part-f-lower-bj', at: [300, 254], b: [300, 306] },
      { n: 5, part: 'part-f-lower-arm', at: [140, 256], b: [140, 306] },
      { n: 6, part: 'part-f-shock', at: [172, 120], b: [128, 124] },
      { n: 7, part: 'part-f-stab-link', at: [222, 226], b: [226, 306] },
      { n: 8, part: 'part-drive-shaft', at: [200, 175], b: [128, 212] },
      { n: 9, part: 'part-tie-rod-end', at: [288, 148], b: [260, 126] },
      { n: 10, part: 'part-hub', at: [332, 175], b: [368, 175] }
    ]
  });

  F({
    id: 'fig-rear-suspension', ch: 'ch-34', title: 'Rear suspension', short: 'Rear suspension', view: 'Left rear corner from above, front at the top', w: 420, h: 310,
    caption: 'Four links hold each rear knuckle: an upper arm, a lower arm that carries the spring and shock absorber, a toe control arm, and a trailing arm running forward to the frame. The upper arm is drawn dashed because it sits above the drive shaft.',
    svg: `
<text class="ts dim mid" x="210" y="14">FRONT</text>
<rect class="f2" x="20" y="110" width="50" height="140" rx="12"/>
<rect class="f" x="300" y="100" width="16" height="190" rx="3"/>
<rect class="f2" data-part="part-rear-diff" x="330" y="150" width="72" height="64" rx="12"/><text class="ts mid" x="366" y="186">DIFF</text>
<path class="s3 dash" data-part="part-r-upper-arm" d="M98 158L300 148"/>
<path class="s3" data-part="part-rear-drive-shaft" d="M100 180h230"/>
<path class="f2" data-part="part-r-lower-arm" d="M98 194L300 190v36L98 210z"/>
<circle class="f0" data-part="part-r-spring" cx="215" cy="206" r="15"/>
<circle class="f0" data-part="part-r-shock" cx="150" cy="203" r="7"/>
<path class="s3" data-part="part-r-toe-arm" d="M92 214L300 264"/>
<path class="s3" data-part="part-r-trailing-arm" d="M90 150L118 46"/><circle class="f0" cx="118" cy="44" r="6"/>
<rect class="f" data-part="part-r-knuckle" x="78" y="148" width="22" height="66" rx="4"/><path class="s" d="M70 180h8"/>
<circle class="f2" data-part="part-r-stab-link" cx="124" cy="228" r="5.5"/>`,
    callouts: [
      { n: 1, part: 'part-r-upper-arm', at: [200, 153], b: [196, 116] },
      { n: 2, part: 'part-r-lower-arm', at: [268, 208], b: [268, 208] },
      { n: 3, part: 'part-r-toe-arm', at: [210, 242], b: [210, 284] },
      { n: 4, part: 'part-r-trailing-arm', at: [106, 90], b: [152, 78] },
      { n: 5, part: 'part-r-shock', at: [150, 208], b: [164, 276] },
      { n: 6, part: 'part-r-knuckle', at: [84, 154], b: [44, 84] },
      { n: 7, part: 'part-rear-drive-shaft', at: [258, 180], b: [258, 122] },
      { n: 8, part: 'part-r-stab-link', at: [122, 232], b: [102, 282] },
      { n: 9, part: 'part-rear-diff', at: [366, 154], b: [366, 122] },
      { n: 10, part: 'part-r-spring', at: [215, 206], b: [215, 206] }
    ]
  });

  const studs = [-90, -30, 30, 90, 150, 210].map((a) => { const r = a * Math.PI / 180; return [Math.round((150 + 36 * Math.cos(r)) * 10) / 10, Math.round((150 + 36 * Math.sin(r)) * 10) / 10]; });
  F({
    id: 'fig-front-brake', ch: 'ch-35', title: 'Front disc brake', short: 'Front brake', view: 'Wheel removed; pad section at right', w: 420, h: 300,
    caption: 'The caliper floats on a guide pin and a lock pin. Undo the lower lock pin bolt and the caliper swings up clear of the pads. The inset shows a pad and disc in section: lining thickness is measured without the steel backing plate.',
    svg: `
<circle class="f" data-part="part-brake-disc" cx="150" cy="150" r="110"/><circle class="s1 dim" cx="150" cy="150" r="96"/>
<circle class="f2" cx="150" cy="150" r="54"/><circle class="f0" cx="150" cy="150" r="18"/>
${studs.map(([x, y]) => `<circle class="fk" cx="${x}" cy="${y}" r="4.5"/>`).join('')}
<path class="f0" data-part="part-caliper-support" d="M200 84h18v132h-18q-8-66 0-132z"/>
<g data-part="part-caliper-bolts"><circle class="f2" cx="208" cy="98" r="6"/><circle class="f2" cx="208" cy="202" r="6"/></g>
<path class="f2" data-part="part-caliper" d="M226 82q36 0 40 28v80q-4 28-40 28q-10-8-10-28v-80q0-20 10-28z"/>
<g data-part="part-guide-pin"><circle class="f0" cx="250" cy="96" r="5.5"/><circle class="f0" cx="250" cy="204" r="5.5"/></g>
<path class="s3" data-part="part-bleeder" d="M236 84l-4-12"/>
<path class="s dash" data-part="part-brake-hose" d="M264 112c34 0 44-48 80-78"/>
<text class="ts dim" x="304" y="158">SECTION</text>
<rect class="f2" x="351" y="166" width="10" height="118"/>
<g data-part="part-brake-pad"><rect class="fk" x="334" y="182" width="5" height="86"/><rect class="f" x="339" y="182" width="12" height="86"/><rect class="f" x="361" y="182" width="12" height="86"/><rect class="fk" x="373" y="182" width="5" height="86"/></g>
<path class="s1 acc" d="M339 276h12M351 160h10"/><text class="ts acct end" x="336" y="290">LINING</text><text class="ts acct" x="366" y="163">DISC</text>`,
    callouts: [
      { n: 1, part: 'part-brake-disc', at: [78, 86], b: [34, 40] },
      { n: 2, part: 'part-caliper', at: [254, 150], b: [296, 128] },
      { n: 3, part: 'part-caliper-support', at: [208, 150], b: [234, 274] },
      { n: 4, part: 'part-guide-pin', at: [252, 100], b: [290, 86] },
      { n: 5, part: 'part-caliper-bolts', at: [208, 94], b: [262, 30] },
      { n: 6, part: 'part-bleeder', at: [233, 74], b: [222, 28] },
      { n: 7, part: 'part-brake-hose', at: [324, 52], b: [372, 56] },
      { n: 8, part: 'part-brake-pad', at: [344, 226], b: [308, 226] }
    ]
  });

  F({
    id: 'fig-hbb', ch: 'ch-35', title: 'Brake hydraulics and bleed order', short: 'Hydraulics', view: 'From above, front at the top, schematic', w: 420, h: 330,
    caption: 'An electric pump charges the accumulator, and that stored pressure provides the brake assist. The final bleed works from the right rear wheel to the left front, in the order marked. Component positions are schematic.',
    svg: `
<text class="ts dim mid" x="210" y="14">FRONT</text>
<rect class="s1 dash ghost" x="88" y="22" width="244" height="296" rx="44"/>
<g class="f2"><rect x="62" y="50" width="32" height="62" rx="7"/><rect x="326" y="50" width="32" height="62" rx="7"/><rect x="62" y="228" width="32" height="62" rx="7"/><rect x="326" y="228" width="32" height="62" rx="7"/></g>
<path class="s" d="M196 124h26v42h14M236 172H110V100h-16M296 160h44v-48M250 184v76H94M282 184v76h44"/>
<rect class="f2" data-part="part-hbb" x="126" y="98" width="70" height="38" rx="6"/><text class="tb mid" x="161" y="122">HBB</text>
<circle class="f0" data-part="part-brake-reservoir" cx="146" cy="84" r="11"/>
<rect class="f" data-part="part-hbb-pump" x="200" y="94" width="34" height="24" rx="4"/><text class="ts mid" x="217" y="110">PUMP</text>
<circle class="f2" data-part="part-accumulator" cx="250" cy="106" r="12"/>
<rect class="f" data-part="part-abs-unit" x="236" y="150" width="60" height="34" rx="5"/><text class="tb mid" x="266" y="172">ABS</text>
<g data-part="part-bleeder"><circle class="accf" cx="326" cy="260" r="5"/><circle class="accf" cx="94" cy="260" r="5"/><circle class="accf" cx="340" cy="112" r="5"/><circle class="accf" cx="94" cy="100" r="5"/></g>
<text class="tb acct mid" x="378" y="264">1st</text><text class="tb acct mid" x="40" y="264">2nd</text><text class="tb acct mid" x="378" y="86">3rd</text><text class="tb acct mid" x="40" y="86">4th</text>
<text class="ts dim mid" x="40" y="304">LEFT</text><text class="ts dim mid" x="378" y="304">RIGHT</text>`,
    callouts: [
      { n: 1, part: 'part-hbb', at: [134, 130], b: [128, 164] },
      { n: 2, part: 'part-brake-reservoir', at: [146, 76], b: [146, 42] },
      { n: 3, part: 'part-hbb-pump', at: [214, 96], b: [206, 58] },
      { n: 4, part: 'part-accumulator', at: [256, 98], b: [278, 70] },
      { n: 5, part: 'part-abs-unit', at: [244, 180], b: [204, 208] },
      { n: 6, part: 'part-bleeder', at: [322, 256], b: [298, 228] }
    ]
  });

  const seq = [[1, -90], [3, -30], [5, 30], [2, 90], [4, 150], [6, 210]];
  F({
    id: 'fig-wheel-nuts', ch: 'ch-31', title: 'Wheel nut tightening order', short: 'Nut order', view: 'Wheel face', w: 420, h: 270,
    caption: 'Six nuts, tightened across the wheel so it seats flat against the hub: each nut is followed by the one opposite it.',
    svg: `
<circle class="f2" cx="140" cy="135" r="112"/><circle class="f" cx="140" cy="135" r="84"/><circle class="f0" data-part="part-hub" cx="140" cy="135" r="24"/>
<g data-part="part-wheel-nut">${seq.map(([n, a]) => { const r = a * Math.PI / 180, x = Math.round(140 + 52 * Math.cos(r)), y = Math.round(135 + 52 * Math.sin(r)); return `<circle class="f0 acc" cx="${x}" cy="${y}" r="12.5"/><text class="tb mid" x="${x}" y="${y + 4.5}">${n}</text>`; }).join('')}</g>
<text class="tb" x="276" y="78">Pass 1</text><text class="t" x="276" y="94">Snug all six by hand,</text><text class="t" x="276" y="108">in the order shown.</text>
<text class="tb" x="276" y="146">Pass 2</text><text class="t" x="276" y="162">Full torque with the</text><text class="t" x="276" y="176">wheel on the ground,</text><text class="t" x="276" y="190">same order.</text>`,
    callouts: []
  });

  F({
    id: 'fig-lift-points', ch: 'ch-00', title: 'Jacking and support points', short: 'Lift points', view: 'From above, front at the top', w: 420, h: 390,
    caption: 'A floor jack goes under the front crossmember or the rear of the frame, never under the body floor or the middle of a side. Stands and hoist arms go under the side frame rails.',
    svg: `
<text class="ts dim mid" x="210" y="14">FRONT</text>
<rect class="s1 dash ghost" x="108" y="22" width="204" height="356" rx="46"/>
<g class="f2"><rect x="90" y="70" width="30" height="64" rx="7"/><rect x="300" y="70" width="30" height="64" rx="7"/><rect x="90" y="270" width="30" height="64" rx="7"/><rect x="300" y="270" width="30" height="64" rx="7"/></g>
<rect class="f" x="150" y="50" width="14" height="300" rx="3"/><rect class="f" x="256" y="50" width="14" height="300" rx="3"/>
<rect class="f2" x="150" y="84" width="120" height="14" rx="3"/><rect class="f2" x="150" y="318" width="120" height="14" rx="3"/>
<circle class="f0 acc" data-part="part-jack-front" cx="210" cy="91" r="9"/><circle class="accf" cx="210" cy="91" r="3.5"/>
<circle class="f0 acc" data-part="part-jack-rear" cx="210" cy="325" r="9"/><circle class="accf" cx="210" cy="325" r="3.5"/>
<g data-part="part-stand-points"><rect class="accf" x="150" y="134" width="14" height="14"/><rect class="accf" x="256" y="134" width="14" height="14"/><rect class="accf" x="150" y="244" width="14" height="14"/><rect class="accf" x="256" y="244" width="14" height="14"/></g>
<g data-part="part-emergency-jack"><path class="f0 acc" d="M126 96h14l-7 12zM280 96h14l-7 12zM126 296h14l-7 12zM280 296h14l-7 12z"/></g>
<g data-part="part-no-lift"><path class="s3 hotl" d="M104 192l14 14M118 192l-14 14M302 192l14 14M316 192l-14 14"/></g>`,
    callouts: [
      { n: 1, part: 'part-jack-front', at: [216, 86], b: [210, 50] },
      { n: 2, part: 'part-jack-rear', at: [216, 330], b: [210, 364] },
      { n: 3, part: 'part-stand-points', at: [268, 142], b: [352, 160] },
      { n: 4, part: 'part-emergency-jack', at: [284, 300], b: [226, 284] },
      { n: 5, part: 'part-no-lift', at: [314, 200], b: [356, 214] }
    ]
  });

  const pin = (n) => n <= 8 ? [98 + (n - 1) * 32, 82] : [98 + (n - 9) * 32, 122];
  const hot = { 4: 'fk', 5: 'fk', 7: 'okf', 16: 'accf' };
  F({
    id: 'fig-dlc', ch: 'ch-54', title: 'Diagnostic connector (OBD-II)', short: 'Diagnostic connector', view: 'Looking into the socket under the dash', w: 420, h: 220,
    caption: 'The 16-pin socket is under the dash on the driver’s side. Pins 4, 5, 7 and 16 follow the OBD-II standard and are all a generic code reader uses; the remaining pins are manufacturer-specific.',
    svg: `
<path class="f" data-part="part-dlc" d="M72 60h276q10 0 8 10l-14 72q-2 10-12 10H90q-10 0-12-10L64 70q-2-10 8-10z"/>
${Array.from({ length: 16 }, (_, i) => { const n = i + 1, [x, y] = pin(n); return `<rect class="${hot[n] || 'f0'}" x="${x - 9}" y="${y - 8}" width="18" height="16" rx="2"/><text class="ts mid dim" x="${x}" y="${n <= 8 ? y - 12 : y + 21}">${n}</text>`; }).join('')}
<circle class="fk" cx="78" cy="186" r="5"/><text class="t" x="90" y="190">4 · 5  Ground</text>
<circle class="okf" cx="78" cy="206" r="5"/><text class="t" x="90" y="210">7  Scan tool data line</text>
<circle class="accf" cx="246" cy="186" r="5"/><text class="t" x="258" y="190">16  Battery positive</text>`,
    callouts: [{ n: 1, part: 'part-dlc', at: [80, 66], b: [40, 36] }]
  });
})();
