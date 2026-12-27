/* Pages: brakes, parking brake, suspension, steering. */
(function () {
  const D = (o) => M.docs.push(o);

  D({
    id: 'brake-system', ch: 'ch-35', kind: 'article', title: 'Brake system and the hydraulic booster', fsm: 'Group 35A',
    summary: 'This truck has no vacuum servo. Read this before opening any brake line.',
    figs: ['fig-hbb', 'fig-front-brake'],
    blocks: [
      { p: 'The [[part-hbb]] combines the master cylinder with a hydraulic booster. An electric [[part-hbb-pump]] charges an [[part-accumulator]] with brake fluid at high pressure; pressing the pedal releases that stored pressure to assist you. The [[part-abs-unit]] sits between the booster and the four calipers.' },
      { h: 'What is normal' },
      { ul: [
        'A whirr from the driver’s side of the firewall for a few seconds after switching on, and now and then while braking. That is the pump topping up the accumulator.',
        'Several assisted pedal strokes with the engine off. The accumulator holds a reserve.',
        'From empty, the pump takes [[spec-hbb-pump]] to recharge.'
      ] },
      { h: 'What is not' },
      { ul: [
        'The pump running continuously, or cutting in every few seconds with your foot off the pedal: a leak, air in the system, or a tired accumulator.',
        'The brake warning lamp and buzzer together: assist pressure is low. Stop and investigate. See [[sym-brake-warning]].',
        'A pedal that is suddenly very hard with long stopping distances: no assist.'
      ] },
      { h: 'Discharge before you open anything' },
      { warn: 'The accumulator holds pressure with the ignition off. Before loosening any hydraulic fitting on the booster, switch the ignition off and press the brake pedal repeatedly (forty times or more) until it suddenly goes hard with almost no travel. Only then is the pressure gone.' },
      { h: 'Checking the fluid level' },
      { p: 'Discharge the accumulator as above, then read the [[part-brake-reservoir]]: between MIN and MAX. Checked with the accumulator charged, the level reads low and you will overfill. Fluid: [[spec-brake-fluid]].' },
      { h: 'Wear limits' },
      { specs: ['spec-pad-new', 'spec-pad-min', 'spec-fdisc-new', 'spec-fdisc-min', 'spec-rdisc-new', 'spec-rdisc-min', 'spec-disc-runout'] },
      { h: 'Hoses' },
      { p: 'Inspect each [[part-brake-hose]] every 15,000 miles: turn the steering lock to lock and look for cracks, chafing, bulges and damp patches. Banjo bolt: [[tq-banjo]] with new washers.' }
    ],
    related: ['front-pads', 'rear-pads', 'brake-bleeding', 'sym-brake-warning']
  });

  D({
    id: 'front-pads', ch: 'ch-35', kind: 'procedure', title: 'Front brake pads', level: 2, time: '1.5 hours', fsm: 'Group 35A-127',
    summary: 'One bolt per caliper: remove the lower lock pin bolt and swing the caliper up.',
    figs: ['fig-front-brake', 'fig-wheel-nuts'], tools: ['tool-torque-wrench', 'tool-piston-press', 'tool-caliper-gauge', 'tool-jack-stands'],
    supplies: ['Front pad set with shims and clips (both wheels)', 'High-temperature brake grease for the pins and pad ears', 'Brake cleaner'],
    blocks: [
      { caution: 'Replace the pads on both front wheels together. Do one side at a time so the other stays assembled as a reference.' },
      { steps: [
        'Discharge the accumulator (ignition off, pump the pedal until it goes hard), then draw a little fluid out of the reservoir so it cannot overflow when the pistons are pushed back.',
        { t: 'Raise and support the front and remove the wheels.', note: 'See [[lifting]] and [[wheels]].' },
        { t: 'Look through the inspection port in the [[part-caliper]] and measure the lining of both pads. New is [[spec-pad-new]]; replace at [[spec-pad-min]].', fig: 'fig-front-brake' },
        { t: 'Remove the lower bolt of the [[part-guide-pin]] pair, the lock pin bolt. Swing the caliper up on the upper guide pin and tie it up with wire.', fig: 'fig-front-brake', caution: 'Never let the caliper hang on its [[part-brake-hose]].' },
        'Lift out the pads, shims and clips from the [[part-caliper-support]], noting where each shim and the wear indicator sit.',
        'Measure the [[part-brake-disc]] at several points: minimum [[spec-fdisc-min]]. Check for deep scoring, blueing and cracks.',
        'Check that the guide pin and lock pin slide freely and that their rubber boots are intact. Clean, and regrease lightly if dry.',
        'Press both pistons squarely back into the caliper with the press, watching the reservoir level.',
        'Fit new clips to the support, then the new pads with their shims. The wear indicator goes where the old one was.',
        'Swing the caliper down over the pads and tighten the lock pin bolt to [[tq-f-guide-pin]].',
        'Repeat on the other side. Refit the wheels: [[tq-wheel-nut]].',
        'Before moving the truck, switch on, let the pump stop, and press the pedal several times until it is firm and high. Then set the fluid level with the accumulator discharged.'
      ] },
      { note: 'If one pad is much thinner than its partner, a pin or piston is sticking. Free it now or the new pads will wear the same way.' },
      { h: 'If the caliper support has to come off' },
      { p: 'To remove the disc, undo the two [[part-caliper-bolts]] and lift the support away. Refit to [[tq-f-caliper]].' },
      { h: 'Bedding in' },
      { p: 'Make a series of moderate stops from about 50 km/h without coming to rest, letting the brakes cool between them, and avoid hard braking for the first 300 km. This is general practice, not a factory figure.' }
    ],
    related: ['rear-pads', 'brake-system', 'brake-bleeding']
  });

  D({
    id: 'rear-pads', ch: 'ch-35', kind: 'procedure', title: 'Rear brake pads', level: 2, time: '1.5 hours', fsm: 'Group 35A-127',
    summary: 'Same method as the front with a single-piston caliper and lighter bolts.',
    figs: ['fig-front-brake'], tools: ['tool-torque-wrench', 'tool-piston-press', 'tool-caliper-gauge', 'tool-jack-stands'],
    supplies: ['Rear pad set with shims and clips (both wheels)', 'Brake grease', 'Brake cleaner'],
    blocks: [
      { p: 'The rear brake is laid out like the front one in the diagram, with one piston and two shims behind each pad. Follow [[front-pads]] with these differences.' },
      { table: { cols: ['Item', 'Rear value'], rows: [
        ['Guide pin and lock pin', '[[tq-r-guide-pin]]'],
        ['Caliper assembly mounting bolts', '[[tq-r-caliper]]'],
        ['Disc thickness, minimum', '[[spec-rdisc-min]]'],
        ['Pad lining, minimum', '[[spec-pad-min]]']
      ] } },
      { steps: [
        'Chock the front wheels and **release the parking brake**. The rear disc will not come off, and the hub will not turn freely, with it applied.',
        { t: 'Remove the lock pin, swing the [[part-caliper]] up and tie it clear.', fig: 'fig-front-brake' },
        'Lift out the pads with their clips and shims. Keep shim A and shim B in order.',
        'Measure the [[part-brake-disc]] and compare with the table.',
        'Press the piston back, fit the new pads, clips and shims, lower the caliper and tighten the lock pin.',
        'Spin the hub by hand. Light, even pad drag is normal; a tight spot once per turn suggests disc runout over [[spec-disc-runout]].',
        'Refit the wheels, pump the pedal firm, and check the [[parking-brake]] lever stroke.'
      ] }
    ],
    related: ['front-pads', 'parking-brake', 'brake-system']
  });

  D({
    id: 'brake-bleeding', ch: 'ch-35', kind: 'procedure', title: 'Brake bleeding (hydraulic booster)', level: 3, time: '1.5–2 hours, two people', fsm: 'Group 35A-122 to 35A-126',
    summary: 'Not the usual pump-and-hold. The booster, the accumulator and the ABS unit are bled in stages, with the ignition on for some and off for others.',
    figs: ['fig-hbb', 'fig-front-brake'], tools: ['tool-bleed-kit', 'tool-inlb-wrench', 'tool-scan-tool', 'tool-jack-stands'],
    supplies: ['About 1.5 L of fresh [[spec-brake-fluid]] from sealed containers'],
    blocks: [
      { warn: 'Brakes are safety-critical and this system is unusual. If the pedal is not firm and the pump does not behave as described at the end, do not drive the truck. Have it finished by a shop with the factory scan tool.' },
      { h: 'Rules for every stage' },
      { ul: [
        'Press the pedal **slowly**. Fast strokes churn air into the fluid.',
        'Take no more than [[spec-bleed-volume]] from a wheel at one go, then top up. Draining more drops the accumulator pressure abnormally.',
        'Never let the reservoir fall below MIN. If it does, start again.',
        'After each stage, wait until the pump has stopped.',
        'A loud hiss while bleeding with the ignition on is normal.',
        'Open each [[part-bleeder]] a quarter turn, with a clear hose on it leading into a bottle.'
      ] },
      { h: 'A. After work at the wheels only' },
      { p: 'If the reservoir stayed between MIN and MAX throughout, as after a caliper, hose or routine fluid change at the wheels, the factory manual’s “normal” bleed is stages D, E and F only: rear wheels, then front, right side before left, ignition on.' },
      { h: 'B. Fill the lines (after the booster was opened or the reservoir ran dry)' },
      { steps: [
        'Fill the reservoir to MAX. Ignition **off**. Pump the pedal three or four times and hold it down.',
        { t: 'Open the **front right** bleeder a quarter turn. Keep pumping the pedal until fluid runs with no obvious bubbles, and close the bleeder while the pedal is still being pumped. Repeat at the **front left**.', fig: 'fig-hbb' },
        'Switch the ignition **on** to run the pump. If it sounds dry and high-pitched, press the pedal three or four times to draw fluid into it.',
        'When the pump stops, press the pedal slowly three or four times with the ignition on and watch the reservoir. If the fluid goes cloudy with fine bubbles, wait two or three minutes for it to clear and repeat until no bubbles appear.',
        { t: 'Ignition **off**. Fill the rear lines the same way as the front: **rear right**, then **rear left**.', fig: 'fig-hbb' }
      ] },
      { h: 'C. Charge the booster' },
      { steps: [
        'Keep the reservoir just above MIN for this stage and watch it throughout.',
        'Ignition off: press the pedal repeatedly until it suddenly goes hard with no travel. The accumulator is now empty.',
        'Switch the ignition on and at the same moment press the pedal quickly about twenty times. Then wait for the pump to stop, which can take up to two minutes.',
        'Ignition off: pump the pedal until it goes hard again.',
        'Ignition on: the pump should now run and stop within 25 seconds. If it does not, repeat this stage from the start.',
        'ABS unit: with a scan tool that supports it, run the ABS actuator test “air bleed (1)” and “air bleed (2)” with the pedal held down, as the tool directs. Without this step, air trapped in the ABS valve block stays there.'
      ] },
      { h: 'D. Bleed the rear brakes' },
      { steps: [
        { t: 'Ignition **on**. At the **rear right**, open the bleeder a quarter turn, press the pedal three times and hold it, close the bleeder. Press three times and hold again, crack the bleeder an eighth of a turn briefly and close it. Repeat until the fluid is clear and free of bubbles.', fig: 'fig-hbb' },
        'Top up the reservoir and let the pump stop.',
        'Repeat at the **rear left**. Tighten rear bleeders to [[tq-bleeder-r]].'
      ] },
      { h: 'E. Bleed the front brakes' },
      { steps: [
        { t: 'Same method at the **front right**, then the **front left**. Tighten front bleeders to [[tq-bleeder-f]] and refit the caps.', fig: 'fig-front-brake' }
      ] },
      { h: 'F. Set the level and test' },
      { steps: [
        'Ignition off. Pump the pedal forty times or more until it goes hard.',
        'Set the fluid between MIN and MAX.',
        'Ignition on. The pump should run once and stop. The pedal should be firm and high, and the warning lamp and buzzer should go out.',
        'Check every bleeder and any fitting you disturbed for seepage, then test at walking pace before driving.'
      ] },
      { note: 'Brake fluid strips paint. Rinse any spill with plenty of water straight away.' }
    ],
    related: ['brake-system', 'front-pads', 'sym-brake-warning']
  });

  D({
    id: 'parking-brake', ch: 'ch-36', kind: 'procedure', title: 'Parking brake adjustment', level: 2, time: '1 hour', fsm: 'Group 36, On-vehicle service',
    summary: 'Adjust the shoes at the wheels first, then the cable at the lever. Never the other way round.',
    figs: [], tools: ['tool-jack-stands', 'tool-caliper-gauge'],
    blocks: [
      { specs: ['spec-pbrake-stroke', 'spec-pbrake-lining', 'spec-pbrake-drum'] },
      { p: 'The [[part-parking-brake]] is a pair of small shoes inside the hat of each rear disc. They do no work in normal braking, so they rarely wear, but they do go out of adjustment and can seize from disuse.' },
      { steps: [
        'Pull the lever with a firm, steady pull (about 200 N, 45 lbf) and count the clicks. Outside 5–7 notches, adjust as follows.',
        'Remove the cup holder from the console. Back the cable adjusting nut off toward the end of the cable rod until the cable is slack.',
        'Chock the front wheels, raise and support the rear, and remove both rear wheels.',
        'Pull the rubber plug from the adjustment hole in the brake backing plate. With a flat screwdriver, turn the star adjuster in the direction that expands the shoes until the disc can no longer be turned by hand.',
        'Back the adjuster off three or four notches. The disc should now turn freely. Refit the plug. Do the same on the other side.',
        'At the console, turn the adjusting nut until the lever stroke is 5–7 notches, with no gap between the nut and the lever.',
        'Release the lever and turn both rear hubs by hand to confirm the shoes are not dragging. Refit the cup holder and wheels.'
      ] },
      { caution: 'A lever set tighter than 5 notches can leave the shoes dragging. They overheat quickly and can damage the rear hub seals.' },
      { note: 'New shoes or discs are bedded in with a short, gentle drive with the lever lightly applied. The exact routine is in Group 36.' }
    ],
    related: ['rear-pads', 'brake-system']
  });

  D({
    id: 'front-suspension', ch: 'ch-33', kind: 'reference', title: 'Front suspension and steering joints', fsm: 'Group 33A, 26, 37A',
    summary: 'Inspection points, tightening torques and alignment figures for the front end.',
    figs: ['fig-front-suspension'], tools: ['tool-torque-wrench', 'tool-balljoint-sep', 'tool-jack-stands'],
    blocks: [
      { h: 'Inspection, every 15,000–30,000 miles' },
      { ul: [
        'Boots on each [[part-drive-shaft]]: squeeze the folds and look for splits and flung grease.',
        'Boots on the [[part-f-upper-bj]], [[part-f-lower-bj]] and [[part-tie-rod-end]]: torn boots let water in and the joint soon fails.',
        'Ball joint play: with the wheel off the ground and the lower arm supported, lever gently between arm and [[part-knuckle]] and watch for movement in the joint.',
        'Wheel bearing: grip the tire top and bottom and rock it. Play, or a rumble when spun, points to the [[part-hub]].',
        '[[part-f-stab-link]]: grasp and shake. A knock over small bumps is usually a worn link.',
        '[[part-f-shock]]: look for oil running down the body.'
      ] },
      { h: 'Tightening torques' },
      { table: { cols: ['Joint', 'Torque'], rows: [
        ['[[part-f-upper-arm]] to frame', '[[tq-f-upper-arm]]'],
        ['Upper ball joint to knuckle', '[[tq-f-upper-bj]]'],
        ['Lower ball joint to knuckle', '[[tq-f-lower-bj]]'],
        ['[[part-f-lower-arm]] to frame', '[[tq-f-lower-arm]]'],
        ['Shock absorber upper nuts', '[[tq-f-shock-top]]'],
        ['Shock absorber to lower arm', '[[tq-f-shock-bottom]]'],
        ['Stabilizer link nuts', '[[tq-f-stab-link]]'],
        ['Tie rod end to knuckle', '[[tq-tie-rod-end]]'],
        ['Tie rod end lock nut', '[[tq-tie-rod-lock]]'],
        ['Hub unit to knuckle', '[[tq-hub-bolts]]'],
        ['Drive shaft nut', '[[tq-axle-nut]]'],
        ['Caliper assembly to knuckle', '[[tq-f-caliper]]']
      ] } },
      { caution: 'Tighten the arm pivot bolts to their final torque only with the truck standing on its wheels at normal height. Tightened with the suspension hanging, the rubber bushes are pre-twisted and tear early.' },
      { warn: 'The coil spring on the shock absorber is under heavy load. Use a proper spring compressor before loosening the piston rod nut, and replace castle-nut split pins with new ones every time.' },
      { h: 'Alignment' },
      { specs: ['spec-toe-front', 'spec-camber-front', 'spec-caster'] },
      { p: 'Have the alignment checked after replacing any arm, ball joint or tie rod end, and whenever the tires wear unevenly.' }
    ],
    related: ['rear-suspension', 'power-steering', 'wheels']
  });

  D({
    id: 'rear-suspension', ch: 'ch-34', kind: 'reference', title: 'Rear suspension', fsm: 'Group 34, 27',
    summary: 'The four links at each rear wheel and their tightening torques.',
    figs: ['fig-rear-suspension'], tools: ['tool-torque-wrench', 'tool-jack-stands'],
    blocks: [
      { p: 'Each rear [[part-r-knuckle]] is held by an [[part-r-upper-arm]], a [[part-r-lower-arm]], a [[part-r-toe-arm]] and a [[part-r-trailing-arm]]. The [[part-rear-diff]] is fixed to the body and drives each wheel through a [[part-rear-drive-shaft]].' },
      { h: 'Tightening torques' },
      { table: { cols: ['Joint', 'Torque'], rows: [
        ['Upper arm to frame', '[[tq-r-upper-arm]]'],
        ['Upper ball joint to knuckle', '[[tq-r-upper-bj]]'],
        ['Lower arm to frame', '[[tq-r-lower-arm]]'],
        ['Lower arm to knuckle', '[[tq-r-lower-knuckle]]'],
        ['Toe control arm to frame', '[[tq-r-toe-arm]]'],
        ['Toe control arm to knuckle', '[[tq-r-toe-knuckle]]'],
        ['Trailing arm, both ends', '[[tq-r-trailing]]'],
        ['[[part-r-shock]] to lower arm', '[[tq-r-shock-bottom]]'],
        ['Shock absorber upper nut', '[[tq-r-shock-top]]'],
        ['[[part-r-stab-link]] nuts', '[[tq-r-stab-link]]'],
        ['Drive shaft nut', '[[tq-axle-nut]]'],
        ['Caliper assembly mounting bolts', '[[tq-r-caliper]]']
      ] } },
      { caution: 'As at the front, final-tighten every bushed pivot with the truck on its wheels.' },
      { warn: 'The [[part-r-spring]] pushes the lower arm down hard. Support the arm with a jack before releasing the shock absorber or the outer end of the arm, and lower it slowly.' },
      { h: 'Inspection' },
      { ul: ['Bushes: look for cracked or separated rubber at every pivot, especially the trailing arm’s front bush.', 'Shock absorbers: oil leaks and a bouncy ride.', 'Drive shaft boots: splits and flung grease.', 'Uneven rear tire wear points to toe: have the alignment checked.'] },
      { h: 'Alignment' },
      { specs: ['spec-toe-rear', 'spec-camber-rear'] }
    ],
    related: ['front-suspension', 'diff-oil']
  });

  D({
    id: 'power-steering', ch: 'ch-37', kind: 'procedure', title: 'Power steering fluid', level: 2, time: '45 min', fsm: 'Group 37A, On-vehicle service',
    summary: 'Level check, fluid renewal and bleeding.',
    figs: ['fig-front-suspension'], tools: ['tool-drain-pan', 'tool-jack-stands', 'tool-funnel'],
    supplies: ['About 1 L of [[spec-ps-fluid]]'],
    blocks: [
      { h: 'Check' },
      { steps: [
        'On level ground, idle the engine and turn the wheel lock to lock a few times to warm the fluid.',
        'Check the [[part-ps-reservoir]]: the level belongs between the marks, and the fluid should be clear with no foam or milkiness.',
        'Stop the engine and look again. If the level changes by 5 mm or more between running and stopped, there is air in the system: bleed it.',
        'With the engine running and the wheels straight, free play at the rim should be no more than [[spec-steering-play]].'
      ] },
      { h: 'Renew the fluid' },
      { steps: [
        'Raise the front wheels clear of the ground and support the truck.',
        'Disconnect the return hose from the reservoir, plug the reservoir stub, and lead the hose into a container.',
        'Disable the ignition so the engine will crank without starting (unplug the ignition coil connectors).',
        'Crank in short bursts while a helper turns the wheel lock to lock, until the old fluid has been pushed out. Keep the reservoir topped up with fresh fluid so the pump never runs dry.',
        'Reconnect the return hose and the coil connectors. Fill to the upper mark.'
      ] },
      { h: 'Bleed' },
      { steps: [
        'Still with the front wheels raised, crank the engine in short bursts and turn the wheel fully each way five or six times.',
        'Start the engine and idle. Turn lock to lock until no more bubbles rise in the reservoir.',
        'Check that the fluid is not milky and that the level barely moves between engine running and stopped.',
        'Lower the truck and recheck the level.'
      ] },
      { caution: 'Do not hold the steering on full lock for more than about ten seconds at a time. The pump is at relief pressure there and heats the fluid fast.' },
      { h: 'Steering joints' },
      { p: 'The [[part-tie-rod-end]] is shown in the front suspension diagram. Lock nut [[tq-tie-rod-lock]], ball stud nut [[tq-tie-rod-end]] with a new split pin, and an alignment check afterwards.' }
    ],
    related: ['front-suspension', 'drive-belt']
  });
})();
