import { fieldLabs } from './field-course.js';
import { openField } from './field.js';
import { openAmplifier } from './amplifier.js';
import { openNpn } from './npn.js';
import { openTransistor } from './transistor.js';
import { openRegulator } from './regulator.js';
import { openBridge } from './bridge.js';
import { openDiode } from './diode.js';
import { openTransformer } from './transformer.js';
import { openShunt } from './shunt.js';
import { openGenerator } from './generator.js';
import { openDyno } from './dyno.js';
import { openSequence } from './sequence.js';
import { openReversal } from './reversal.js';
import { openWindings } from './windings.js';
import { openBatch } from './batch.js';
import { openGears } from './gears.js';
import { openMicrometer } from './micrometer.js';
import { openVernier } from './vernier.js';
import { openAudit } from './audit.js';
import { openBlock } from './block.js';
import { openDustpan } from './dustpan.js';
import { openPulley } from './pulley.js';
import { openRack } from './rack.js';
import { openDriver } from './driver.js';
import { openOpener } from './opener.js';
import { openEnergy } from './energy.js';
import { openPanel } from './panel.js';
import { openStairs } from './stairs.js';
import { openRooms } from './rooms.js';
import { openRc } from './rc.js';
import { openLcr } from './lcr.js';
import { openPhaseC } from './phase-c.js';
import { openPhaseL } from './phase-l.js';
import { openMotor } from './motor.js';
import { openOhms } from './ohms.js';
import { openLed } from './led.js';
import { openFault } from './fault.js';
import { openLamps } from './lamps.js';
import { openDcExam } from './dc-exam.js';
import { openScope } from './scope.js';
import { openRms } from './rms.js';
import { openPhaseR } from './phase-r.js';

const dcBenches = [
  { id: 'motor', code: '7.1.1', open: openMotor, label: ['3D motor workbench', '3D මෝටර් වැඩපොළ'] },
  { id: 'ohms', code: '7.1.2', open: openOhms, label: ['3D ohmmeter', '3D ඕම් මීටරය'] },
  { id: 'led', code: '7.2.1', open: openLed, label: ['3D LED circuit', '3D LED පරිපථය'] },
  { id: 'fault', code: '7.2.2', open: openFault, label: ['3D fault finder', '3D දෝෂ සෙවුම'] },
  { id: 'lamps', code: '7.3.1', open: openLamps, label: ['3D lamp circuit', '3D පහන් පරිපථය'] },
  { id: 'dc-exam', code: 'E', open: openDcExam, label: ['3D fault exam', '3D දෝෂ නිර්ණය විභාගය'] },
];

export const benches = [
  ...fieldLabs.map((lab) => ({
    slug: lab.slug,
    id: lab.id,
    code: lab.code,
    label: lab.label,
    open: (ctx) => openField(lab, ctx),
  })),
  ...dcBenches.map((bench) => ({ ...bench, slug: 'dc' })),
  {
    slug: 'ac',
    id: 'scope',
    code: '7.4.1',
    open: openScope,
    label: ['3D oscilloscope', '3D දෝලනේක්ෂය'],
  },
  {
    slug: 'ac',
    id: 'rms',
    code: '7.4.2',
    open: openRms,
    label: ['3D RMS & peak voltage', '3D RMS හා ශීර්ෂ වෝල්ටීයතා'],
  },
  {
    slug: 'ac',
    id: 'phase-r',
    code: '7.5.1',
    open: openPhaseR,
    label: ['3D resistor phase lab', '3D ප්‍රතිරෝධකයේ කලා වෙනස'],
  },
  {
    slug: 'ac',
    id: 'phase-c',
    code: '7.5.2',
    open: openPhaseC,
    label: ['3D capacitor phase lab', '3D ධාරිත්‍රකයේ කලා වෙනස'],
  },
  {
    slug: 'ac',
    id: 'phase-l',
    code: '7.5.3',
    open: openPhaseL,
    label: ['3D inductor phase lab', '3D ප්‍රේරකයේ කලා වෙනස'],
  },
  { slug: 'ac', id: 'lcr', code: '7.6.1', open: openLcr, label: ['3D LCR meter', '3D LCR මීටරය'] },
  {
    slug: 'ac',
    id: 'rc',
    code: '7.6.2',
    open: openRc,
    label: ['3D series RC lab', '3D ශ්‍රේණි RC පරිපථය'],
  },
  {
    slug: 'installation',
    id: 'rooms',
    code: '7.7.1',
    open: openRooms,
    label: ['3D room lighting lab', '3D කාමර ආලෝක පරීක්ෂණය'],
  },
  {
    slug: 'installation',
    id: 'stairs',
    code: '7.7.2',
    open: openStairs,
    label: ['3D staircase lighting lab', '3D පඩිපෙළ ආලෝක පරීක්ෂණය'],
  },
  {
    slug: 'installation',
    id: 'panel',
    code: '7.7.3',
    open: openPanel,
    label: ['3D distribution board', '3D විදුලි බෙදාහැරීමේ පුවරුව'],
  },
  {
    slug: 'installation',
    id: 'energy',
    code: 'S11',
    open: openEnergy,
    label: ['3D energy & cost lab', '3D ශක්තිය හා වියදම'],
  },
  {
    slug: 'manufacturing',
    id: 'opener',
    code: '8.3.1',
    open: openOpener,
    label: ['3D bottle opener workshop', '3D මූඩි විවෘතකරණය'],
  },
  {
    slug: 'manufacturing',
    id: 'driver',
    code: '8.4.1',
    open: openDriver,
    label: ['3D screwdriver workshop', '3D ඉස්කුරුප්පු නියන් වැඩපොළ'],
  },
  {
    slug: 'manufacturing',
    id: 'rack',
    code: '8.5.1',
    open: openRack,
    label: ['3D wall rack workshop', '3D බිත්ති රාක්ක වැඩපොළ'],
  },
  {
    slug: 'manufacturing',
    id: 'pulley',
    code: '8.5.2',
    open: openPulley,
    label: ['3D pulley workshop', '3D කප්පි වැඩපොළ'],
  },
  {
    slug: 'manufacturing',
    id: 'dustpan',
    code: '8.5.3',
    open: openDustpan,
    label: ['3D dustpan workshop', '3D දූවිලි තැටි වැඩපොළ'],
  },
  {
    slug: 'manufacturing',
    id: 'block',
    code: 'S1',
    open: openBlock,
    label: ['3D stepped block drawing', '3D පියවර හැඩැති ඝනකය ඇඳීම'],
  },
  {
    slug: 'manufacturing',
    id: 'audit',
    code: 'S2',
    open: openAudit,
    label: ['3D safety inspection', '3D ආරක්ෂක පරීක්ෂාව'],
  },
  {
    slug: 'manufacturing',
    id: 'vernier',
    code: 'S3',
    open: openVernier,
    label: ['3D vernier calliper', '3D වර්නියර් කැලිපරය'],
  },
  {
    slug: 'manufacturing',
    id: 'micrometer',
    code: 'S4',
    open: openMicrometer,
    label: ['3D outside micrometer', '3D මයික්‍රෝමීටරය'],
  },
  {
    slug: 'manufacturing',
    id: 'gears',
    code: 'S5',
    open: openGears,
    label: ['3D gear ratios', '3D දැති රෝද අනුපාත'],
  },
  {
    slug: 'manufacturing',
    id: 'batch',
    code: 'S10',
    open: openBatch,
    label: ['3D tray pricing', '3D තැටි නිෂ්පාදන පිරිවැය'],
  },
  {
    slug: 'machines',
    id: 'windings',
    code: '2.4.1',
    open: openWindings,
    label: ['3D motor windings', '3D මෝටර් එතුම්'],
  },
  {
    slug: 'machines',
    id: 'reversal',
    code: '2.4.2',
    open: openReversal,
    label: ['3D motor reversal', '3D මෝටර් දිශා මාරුව'],
  },
  {
    slug: 'machines',
    id: 'sequence',
    code: '2.4.3',
    open: openSequence,
    label: ['3D phase sequence', '3D කලා අනුපිළිවෙළ'],
  },
  {
    slug: 'machines',
    id: 'dyno',
    code: '2.5.1',
    open: openDyno,
    label: ['3D DC motor test', '3D DC මෝටර් පරීක්ෂණය'],
  },
  {
    slug: 'machines',
    id: 'generator',
    code: '2.5.2',
    open: openGenerator,
    label: ['3D DC generator', '3D DC ජනකය'],
  },
  {
    slug: 'machines',
    id: 'shunt',
    code: '2.5.3',
    open: openShunt,
    label: ['3D DC shunt motor reversal', '3D උපපථ මෝටරයේ දිශාව හැරවීම'],
  },
  {
    slug: 'machines',
    id: 'transformer',
    code: '2.6.1',
    open: openTransformer,
    label: ['3D transformer losses', '3D පරිණාමක හානි'],
  },
  {
    slug: 'analogue',
    id: 'diode',
    code: '3.2.1',
    open: openDiode,
    label: ['3D diode tester', '3D ඩයෝඩ පරීක්ෂාව'],
  },
  {
    slug: 'analogue',
    id: 'bridge',
    code: '3.3.1',
    open: openBridge,
    label: ['3D bridge rectifier', '3D සේතු සෘජුකාරකය'],
  },
  {
    slug: 'analogue',
    id: 'regulator',
    code: '3.3.2',
    open: openRegulator,
    label: ['3D regulated DC supply', '3D යාමිත DC සැපයුම'],
  },
  {
    slug: 'analogue',
    id: 'transistor',
    code: '3.4.1',
    open: openTransistor,
    label: ['3D transistor tester', '3D ට්‍රාන්සිස්ටර පරීක්ෂාව'],
  },
  {
    slug: 'analogue',
    id: 'npn',
    code: '3.4.2',
    open: openNpn,
    label: ['3D NPN LED switch', '3D NPN LED ස්විචය'],
  },
  {
    slug: 'analogue',
    id: 'amplifier',
    code: '3.5.1',
    open: openAmplifier,
    label: ['3D common-emitter amplifier', '3D පොදු විමෝචක වර්ධකය'],
  },
];
