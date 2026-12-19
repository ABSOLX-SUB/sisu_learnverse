// Values are displayed settings, never physical equipment specifications.
// Input label, output label, transfer rule, settings, goal setting, response, apparatus, optional worked expression.
const range = (min,max,step=1) => Array.from({length:Math.round((max-min)/step)+1},(_,i)=>+(min+i*step).toFixed(5));
const degrees = a => Math.tan(a*Math.PI/180);
const switches = range(0,7).map(n=>n.toString(2).padStart(3,'0'));
const parity = bits => [...bits].reduce((q,b)=>q^Number(b),0);
const circuit = (fault) => ['R1','R2','R3','R4'].map((_,i)=>i===fault?6:0);
const square = x=>Math.hypot(300,x);
const labs = [
  ['Damp sand · mL','Bulking · %','Settled volume 100 mL. Use 100 × (D − 100) ÷ 100.',range(100,150,5),120,x=>x-100,'level','100 × ({x} − 100) ÷ 100'],
  ['Silt layer · mm','Silt / sand · %','Sand depth 80 mm. Divide the silt depth by 80 and multiply by 100.',range(1,12),4,x=>x*1.25,'level','100 × {x} ÷ 80'],
  ['Return · mm','Diagonal · mm','Right angle, first leg 300 mm. Use √(300² + return²).',range(300,500,10),400,square,'fit','√(300² + {x}²)'],
  ['Thickness · mm','Concrete · L','400 × 300 mm mould. Divide cubic millimetres by one million.',range(20,100,5),50,x=>.12*x,'level','400 × 300 × {x} ÷ 1,000,000'],
  ['Centre line · mm','Cut length · mm','Exercise allowances only. Four equal sides plus 150 mm minus 60 mm.',range(159,179),169,x=>4*x+90,'fit','4 × {x} + 150 − 60'],
  ['Load · kN','Stress · MPa','Divide the load in newtons by the 150 × 150 mm face area.',range(225,675,25),450,x=>x/22.5,'meter','{x} × 1,000 ÷ (150 × 150)'],
  ['Centre height · mm','True slump · mm','The original height is 300 mm. Measure the fall at the centre.',range(180,300,5),235,x=>300-x,'level','300 − {x}'],
  ['Each recess · mm','Proud height · mm','Subtract both equal recess depths from the 50 mm member thickness.',range(10,25),25,x=>50-2*x,'fit','50 − 2 × {x}'],
  ['Batten · mm','Run · mm','A 45° cut makes a right triangle with two equal short sides.',range(10,50,5),25,x=>x,'fit','{x} × tan(45°)'],
  ['Joint · mm','Panel width · mm','Three 300 mm tiles have two internal joints.',range(1,9),2,x=>900+x*2,'fit','3 × 300 + 2 × {x}'],
  ['Clips seated','Clips missing','Two retaining clips must sit in their grooves. Check both ends.',[0,1,2],2,x=>2-x,'fit','2 − {x}'],
  ['Plug gap · mm','Error from 0.80 · mm','Subtract the exercise target of 0.80 mm. A positive error means a wider gap.',range(.65,1,.05),.8,x=>x-.8,'fit','{x} − 0.80'],
  ['Deflection · mm','Offset from 9 · mm','Compare with the midpoint of the 8–10 mm trainer band at the same model load.',range(4,16),9,x=>x-9,'meter','{x} − (8 + 10) ÷ 2'],
  ['Clearance · mm','Offset from limit · mm','Compare with the trainer limit of 0.15 mm. Positive values exceed it.',range(.1,.22,.01),.18,x=>x-.15,'fit','{x} − 0.15'],
  ['Return travel · mm','Residual travel · mm','The model stroke is 18 mm. Full return leaves no residual travel.',range(0,18),18,x=>18-x,'fit','18 − {x}'],
  ['Coil / load path','Indicator','With two virtual paths, both must be closed to light the indicator. 1 means closed.', ['00','01','10','11'],'11',x=>+(x==='11'),'logic'],
  ['Polarity · V','Rotation sign','+1 is clockwise from a fixed end. Reversing polarity reverses torque.',[3,0,-3],-3,Math.sign,'shaft'],
  ['Scale reading','Resistance · kΩ','Range ×100 Ω. Convert to kΩ by dividing by 1,000.',range(35,55),47,x=>x*.1,'meter','{x} × 100 ÷ 1,000'],
  ['Series R · Ω','LED current · mA','Model supply 5 V, LED drop 2 V. I = 3000 ÷ R in mA.',[150,180,220,270,300,330,390,470,560],330,x=>3000/x,'meter','(5 − 2) × 1,000 ÷ {x}'],
  ['Probe across','Drop · V','An open path stops current. On this 6 V board, the third segment has a broken link.',['R1','R2','R3','R4'],'R3',x=>circuit(2)[+x[1]-1],'meter'],
  ['Shunt · Ω','Bypass current · A','The virtual shunt has 6 V across it. I = 6 ÷ R.',range(4,24,2),12,x=>6/x,'meter','6 ÷ {x}'],
  ['Period · divisions','Frequency · Hz','The scale is 0.25 ms per division. Frequency is 4000 ÷ divisions.',range(1,10),4,x=>4000/x,'wave','1,000 ÷ (0.25 × {x})'],
  ['Sine Vpp · V','RMS · V','First halve peak-to-peak voltage. Divide the peak by √2.',range(2,16),8,x=>x/(2*Math.SQRT2),'wave','{x} ÷ 2 ÷ √2'],
  ['Trace offset · ms','Phase · °','Align the resistor traces. For T = 2 ms, phase = 360 × offset ÷ 2.',range(0,.9,.05),0,x=>180*x,'wave','360 × {x} ÷ 2'],
  ['Advance · ms','Lead · °','Period 1 ms. Use 360 × advance ÷ period.',range(0,.5,.025),.25,x=>360*x,'wave','360 × {x} ÷ 1'],
  ['Delay · ms','Lag · °','The period is 1 ms. A later current crossing means lag.',range(0,.5,.025),.2,x=>360*x,'wave','360 × {x} ÷ 1'],
  ['Frequency · kHz','Inductive X · Ω','10 mH coil. Use 2πfL with hertz and henries.',range(.2,2,.1),1,x=>20*Math.PI*x,'meter','2π × ({x} × 1,000) × 0.01'],
  ['Capacitor RMS · V','Source RMS · V','Resistor RMS is 3 V. For ideal quadrature use √(3² + Vc²).',range(0,10),4,x=>Math.hypot(3,x),'meter','√(3² + {x}²)'],
  ['Model load · W','Demand · A','Simulation only. With a 230 V resistive model, divide watts by 230.',range(200,2000,100),1000,x=>x/230,'meter','{x} ÷ 230'],
  ['Switch pair','Lamp','Straight travellers conduct for equal states. 1 = lit.', ['01','00','11','10'],'11',x=>+(x[0]===x[1]),'logic'],
  ['Labels corrected','Mismatches','Three virtual branches carry swapped tags. Reconcile the schedule and labels.',range(0,3),3,x=>3-x,'logic','3 − {x}'],
  ['Blank width · mm','Margin per side · mm','Centre the 50 mm profile. Share the extra width across both edges.',range(50,60),52,x=>(x-50)/2,'fit','({x} − 50) ÷ 2'],
  ['Handle length · mm','Deviation · mm','Subtract the 80 mm drawing length from the measured length.',range(74,86),80,x=>x-80,'fit','{x} − 80'],
  ['Frame height · mm','Diagonal · mm','A square corner with 300 mm width gives √(300² + height²).',range(350,450,5),400,square,'fit','√(300² + {x}²)'],
  ['Each washer · mm','Axial play · mm','13 mm gap, 12 mm wheel. Deduct two washers from the remaining millimetre.',range(0,.5,.05),.4,x=>1-2*x,'fit','13 − 12 − 2 × {x}'],
  ['Side wall · mm','Flat width · mm','Add two side walls to a 200 mm base before hems and bend adjustments.',range(15,65,5),40,x=>200+2*x,'fit','200 + 2 × {x}'],
  ['Terminal pair','Reading · Ω','Two isolated windings. AB is the lower resistance, CD the higher. −1 indicates an open path.', ['AC','AB','CD','BD'],'AB',x=>({AB:8,CD:19}[x]??-1),'meter'],
  ['Pairs reversed','Rotation sign','Reversing just one winding changes relative polarity. +1 is the original direction.',[0,1,2],1,x=>x===1?-1:1,'shaft'],
  ['Phase order','Signed field rpm','Four poles at 50 Hz. Field speed = 120 × 50 ÷ 4. A pair exchange reverses it.', ['ABC','BCA','ACB','BAC'],'ACB',x=>['ABC','BCA'].includes(x)?1500:-1500,'shaft'],
  ['Current · A','Speed · rpm','Interpolate the trainer readings. Each extra 0.01 A above 0.12 A costs 25 rpm.',range(.12,.2,.01),.2,x=>2100-2500*(x-.12),'shaft','2,100 − 25 × (({x} − 0.12) ÷ 0.01)'],
  ['Load · Ω','Current · mA','At a fixed 4 V model terminal voltage, I = 4000 ÷ R in mA.',range(50,150,5),100,x=>4000/x,'meter','4 × 1,000 ÷ {x}'],
  ['Field / armature','Torque sign','Multiply the two signs. Reversing both keeps the torque direction.', ['++','+−','−+','−−'],'+−',x=>x[0]===x[1]?1:-1,'shaft'],
  ['Output · W','Efficiency · %','The input is 10 W. Divide output by input and multiply by 100.',range(7,10,.1),8.1,x=>x*10,'meter','100 × {x} ÷ 10'],
  ['Positive probe','Conduction','X is the anode of the model diode and Y its cathode. 1 = forward conduction.', ['Y','X'],'X',x=>+(x==='X'),'logic'],
  ['AC input · Hz','Ripple · Hz','A full-wave bridge produces two peaks per cycle.',range(25,75,5),50,x=>2*x,'wave','2 × {x}'],
  ['Current · mA','Heat loss · W','A 12 V to 9 V regulator drops 3 V. Multiply by load current in amperes.',range(10,100,5),50,x=>.003*x,'meter','(12 − 9) × {x} ÷ 1,000'],
  ['Positive lead','Forward paths','On this NPN model lead 2 is the base. Its two junctions conduct under the selected test.',[1,2,3],2,x=>x===2?2:0,'logic'],
  ['Resistor · Ω','LED current · mA','Subtract 2.0 V and 0.2 V drops from 5 V, then divide by resistance.',[220,270,300,330,390,470,560],330,x=>2800/x,'meter','(5 − 2 − 0.2) × 1,000 ÷ {x}'],
  ['Input · mVpp','Gain magnitude','Output is 0.80 Vpp. Convert to millivolts before dividing by the input.',range(10,40,2),20,x=>800/x,'meter','0.80 × 1,000 ÷ {x}'],
  ['Sensor · V','Comparator','Output is 1 above the 5.6 V reference and 0 below.',[4.9,5.1,5.4,5.7,6.1],6.1,x=>+(x>5.6),'logic'],
  ['Feedback · kΩ','Signed gain','The input resistance is 10 kΩ. Inverting gain is −Rf ÷ Rin.',range(10,150,10),100,x=>-x/10,'meter','−{x} ÷ 10'],
  ['Door switches','OR alarm','Any open door sets the alarm to 1. Test the difference from parity.',switches,'110',x=>+(x!=='000'),'logic'],
  ['Set / enable','Next Q','The previous Q is 1. Next Q = (set OR Q) AND enable.', ['11','01','00','10'],'00',x=>+x[1],'logic'],
  ['Switches','XOR lamp','An odd number of high inputs lights the lamp.',switches,'111',parity,'logic'],
  ['R · kΩ','Pulse · ms','For the monostable model C = 10 µF. Use 1.1 × R × C.',range(10,150,10),100,x=>11*x,'meter','1.1 × {x} × 10'],
  ['Clock edges','Decimal counter','A decade counter wraps after 9. The four-bit binary counter continues to 15.',range(0,15),10,x=>x%10,'logic','{x} mod 10'],
  ['Second divisor','Output · Hz','First divide 50 Hz by 10. Then divide the remaining 5 Hz again.',range(1,10),5,x=>5/x,'wave','(50 ÷ 10) ÷ {x}'],
  ['Spacer offset · mm','Rotor clearance · mm','A centred model has 0.6 mm clearance. Offset reduces this by the same amount.',range(0,.6,.05),0,x=>.6-x,'fit','0.6 − {x}'],
  ['Facing','Tree side','Tree lies to the right facing B from A. Right = +1, left = −1.', ['B → A','A → B'],'A → B',x=>x.startsWith('A')?1:-1,'survey'],
  ['Offset · m','Plan distance · mm','Scale 1 to 200. Convert metres to millimetres and divide by 200.',range(1,6,.5),3,x=>5*x,'survey','{x} × 1,000 ÷ 200'],
  ['Elevation · °','Tree height · m','At 10 m from the tree with 1.5 m eye height, H = 1.5 + 10 tan θ.',range(10,50),35,x=>1.5+10*degrees(x),'survey','1.5 + 10 × tan({x}°)'],
  ['Angle · °','Width · m','The adjacent baseline is 12 m. Multiply by tan θ.',range(20,55),40,x=>12*degrees(x),'survey','12 × tan({x}°)'],
  ['Baseline · m','Plan length · mm','Scale 1 to 500. Divide the actual millimetres by 500.',range(10,45),25,x=>x*2,'survey','{x} × 1,000 ÷ 500'],
  ['Staff · m','Reduced level · m','Instrument height is 101.250 m. Subtract the staff reading.',range(1.5,1.9,.01),1.68,x=>101.25-x,'survey','101.250 − {x}'],
  ['Ray · m','Plan length · mm','Keep the measured bearing. Divide the ray in millimetres by 200.',range(8,22),16,x=>5*x,'survey','{x} × 1,000 ÷ 200'],
  ['Clear span · mm','Cut length · mm','The pipe enters each socket by 20 mm. Include both insertions.',range(250,450,10),350,x=>x+40,'fit','{x} + 2 × 20'],
  ['Step depth · mm','Front area · mm²','A 60 × 30 face loses a 20 mm wide rectangular notch.',range(5,20),10,x=>1800-20*x,'fit','60 × 30 − 20 × {x}'],
  ['Hazards removed','Open issues','The simulated bench has four issues. Count the cable, loose workpiece, guard and spill.',range(0,4),4,x=>4-x,'meter','4 − {x}'],
  ['Coincidence','Corrected · mm','Main reading 12 mm, 0.02 mm per division. Subtract +0.04 mm zero error.',range(0,30),17,x=>11.96+.02*x,'fit','12 + {x} × 0.02 − 0.04'],
  ['Thimble','Reading · mm','Sleeve 2.5 mm, pitch 0.5 mm over 50 divisions.',range(0,49),23,x=>2.5+x*.01,'fit','2.5 + {x} × (0.5 ÷ 50)'],
  ['Driven teeth','Output · rpm','Driver 12 teeth at 120 rpm. Divide 1,440 by driven teeth.',range(12,60,4),36,x=>1440/x,'shaft','120 × 12 ÷ {x}'],
  ['Diameter ratio','Travel · mm','The small piston moves 20 mm. Divide travel by the squared diameter ratio.',range(1,4,.25),2,x=>20/x**2,'level','20 ÷ {x}²'],
  ['Clearance · mm','Deviation · mm','Subtract the exercise target of 0.20 mm.',range(.1,.3,.01),.2,x=>x-.2,'fit','{x} − 0.20'],
  ['Lever · m','Force · N','A perpendicular force produces 20 N·m. Divide torque by lever length.',range(.1,.5,.05),.25,x=>20/x,'meter','20 ÷ {x}'],
  ['Wall length · m','Net area · m²','Height 2.8 m. Subtract one door measuring 0.9 × 2.1 m.',range(3,6,.25),4,x=>x*2.8-1.89,'fit','{x} × 2.8 − 0.9 × 2.1'],
  ['Trays sold','Surplus · Rs','Each tray contributes Rs 250 towards a fixed Rs 3,000 cost.',range(0,25),12,x=>250*x-3000,'meter','250 × {x} − 3,000'],
  ['Power · W','Energy · kWh','Multiply by 150 hours and divide by 1,000.',[5,9,12,15,20,25,40,60],9,x=>x*.15,'meter','{x} × 150 ÷ 1,000'],
  ['Time · s','Flow · L/min','Collect 1.5 L. Divide by time in seconds and multiply by 60.',range(5,30),15,x=>90/x,'level','1.5 ÷ {x} × 60'],
  ['Damp sand · mL','Corrected batch · L','Settled volume 120 mL. Scale the 24 L batch by D ÷ 120.',range(120,180,5),150,x=>x/5,'level','24 × {x} ÷ 120'],
  ['Return · mm','Diagonal · mm','Check a 300 mm baseline and right angle by Pythagoras.',range(320,480,10),400,square,'fit','√(300² + {x}²)'],
  ['Plug gap · mm','Excess · mm','Subtract the 0.85 mm upper training limit.',range(.85,1,.01),.95,x=>x-.85,'fit','{x} − 0.85'],
  ['Combined cut · mm','Proud · mm','Subtract both recesses together from 30 mm.',range(20,30),28,x=>30-x,'fit','30 − {x}'],
  ['Probe across','Drop · V','The second link is open on this four-part model. Only the open link shows the full 6 V.',['R1','R2','R3','R4'],'R2',x=>circuit(1)[+x[1]-1],'meter'],
  ['Switches','XOR lamp','One high input or all three will light the lamp. Two cancel.',switches,'001',parity,'logic'],
  ['Foresight · m','Final level · m','The second instrument height is 50.300 m. Subtract the final foresight.',range(.9,1.3,.01),1.1,x=>50.3-x,'survey','50.300 − {x}'],
  ['Gap · mm','Pipe length · mm','Include 18 mm insertion on each side of the clear gap.',range(230,430,10),410,x=>x+36,'fit','{x} + 2 × 18'],
];

export function instrument(index) {
  const [input,output,rule,values,goal,fn,mode,working] = labs[index];
  const read=x=>Number(fn(x).toFixed(2));
  const target=read(goal);
  const start=values.findIndex(v=>read(v)!==target);
  const alternative=values.findLastIndex(v=>read(v)!==target);
  const distinct=[...new Set(values.map(read))];
  const probe=values[alternative];
  const correct=read(probe);
  const answers=[correct,...distinct.filter(y=>y!==correct).sort((a,b)=>Math.abs(a-correct)-Math.abs(b-correct)).slice(0,2)];
  const readings=values.map(read),lo=Math.min(...readings),hi=Math.max(...readings);
  // Quantities shared by the instrument, the 3D rig and the teacher.
  function pose(i) {
    const x=values[i],y=read(x);
    let ratio=(y-lo)/(hi-lo),direction=1,reference=.8,frequency=1,phase=0;
    if(mode==='fit'||mode==='survey') ratio=i/(values.length-1);
    if(index===0||index===78) {
      const settled=index===0?100:120;
      reference=settled/values.at(-1);
      ratio=x/values.at(-1);
    } else if(index===1){
      reference=80/92;
      ratio=(80+x)/92;
    } else if(index===6){
      reference=1;
      ratio=x/300;
    } else if(mode==='level') ratio=y/hi;
    // The Godot panel decodes this value as a four-bit register.
    if(mode==='logic')ratio=y/15;
    if(mode==='shaft'){
      direction=Math.sign(y);
      ratio=Math.abs(y)/Math.max(Math.abs(lo),Math.abs(hi));
    }
    if(mode==='wave'){
      reference=index===22?x/values.at(-1):1;
      if(index>=23&&index<=25)phase=(index===25?-1:1)*y*Math.PI/180;
      else if(index!==22)frequency=y/target;
    }
    if(index===60||index===61)ratio=x/55;
    return {ratio,direction,reference,frequency,phase};
  }
  return {input,output,rule,values,mode,read,start,goal,working,target,probe,correct,answers,pose};
}
