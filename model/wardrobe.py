"""Swept hair, knit necklines and tailored collars for the virtual classroom."""
from teacher import *

def wave(points,material=hair,detail=True):
 # Elliptical sections follow the sweep. Fine highlights follow the same
 # surface as the larger locks, tapering at the root and the tips.
 rows=[]
 path=interp(points,5)
 for j,(x,y,z,w,d) in enumerate(path):
  a,b=path[max(0,j-1)],path[min(len(path)-1,j+1)]
  axis=V((b[1]-a[1],a[0]-b[0],0)).normalized()
  rows.append([V((x,y,z+d*sin(i*pi/12)))+axis*(w*cos(i*pi/12)) for i in range(24)])
 grid(material,rows[::-1])
 if detail:
  for k in (3,5,6,9):
   strand=[row[k] for row in rows[1:-1]]
   tube(light if k==5 else lock,strand,[.0003+.0025*sin(j*pi/(len(strand)-1)) for j in range(len(strand))],5,1)

def sweep(style):
 long=style=='rose'
 bob=style=='sand'
 soft=long or bob
 silver=style=='silver'
 loft(hair,[(2.62,.19,.14,-.29),(2.89,.48,.27,-.205),(3.19,.506,.365,-.115),
  (3.374,.49,.416,-.044),(3.55,.393,.38,-.032),(3.675,.193,.226,-.07),(3.7,.01,.012,-.058)],48,4,lambda x,y,z,a:(x,y+max(0,cos(a))**7*.092*gauss(y-3.36,.16),z))
 if soft:
  end=2.044 if long else 2.33
  loft(dark,[(end,.23,.075,-.225),(end+.095,.511,.206,-.241),(2.67,.585,.281,-.256),
    (3.126,.552,.302,-.223),(3.397,.341,.272,-.181)],44,5)
  for s in [-1,1]:
   # Curl away from the shoulder on the longer cut and under the jaw on the bob.
   for layer in range(3):
    shift=.053*layer
    z=.103-layer*.147
    tip=.74-shift*.67 if long else .324+shift
    wave([(s*.35,3.444,z,.075,.081),(s*(.48+shift),3.22,z,.123,.202),
     (s*(.541+shift),2.905,z-.03,.127,.185),(s*(.495+shift),2.638,z,.146,.189),
     (s*(.48+shift),end+.215,z+.049,.16,.162),
     (s*(.596+shift*.15 if long else .451+shift),end+.073,z+.078,.101,.127),
     (s*tip,end+(.179 if long else .01)+shift,z+.099,.003,.005)],hair if layer!=1 else lock,layer==0)
 for s in [-1,1]:
  wave([(s*.341,3.417,.173,.103,.111),(s*.45,3.3,.164,.084,.121),
    (s*.481,3.102,.111,.05,.092),(s*.467,2.861,.13,.009,.02)],hair,False)
 for layer in (2,1,0):
  q=layer*.063
  # Off-centre part with a lifted, asymmetric forelock.
  lift=(.04 if style=='suit' else -.035 if silver else .013)
  wave([(.145,3.444+q,.372-q*1.6,.015,.022),(.054,3.54+q*.6+lift,.425-q*1.75,.092,.086),
   (-.163,3.555+q*.52+lift,.418-q*1.86,.131,.126),(-.35,3.453+q*.68+lift,.343-q*1.86,.129,.136),
   (-.47,3.304+q,.238-q*1.81,.093,.107),(-.535,3.165+q,.106-q*1.81,.008,.021)],hair if layer!=1 else lock)
  wave([(.108,3.438+q,.363-q*1.6,.018,.023),(.236,3.479+q*.68,.373-q*1.71,.09,.077),
    (.393,3.386+q*.86,.296-q*1.71,.108,.1),(.479,3.211+q,.18-q*1.71,.072,.098),
    (.482,3.005+q,.069-q*1.72,.008,.011)],hair if layer!=1 else lock)
 if soft:
  wave([(.109,3.485,.423,.014,.025),(-.088,3.534,.486,.08,.089),(-.323,3.402,.441,.091,.091),
    (-.46,3.216,.319,.079,.092),(-.575,3.039,.242,.078,.101),(-.597,2.86,.191,.041,.073),
    (-.531,2.71,.211,.004,.004)])
  wave([(.122,3.442,.394,.009,.01),(.312,3.409,.395,.081,.07),(.454,3.219,.304,.084,.107),
    (.57,3.014,.246,.078,.097),(.552,2.804,.22,.011,.012)])

def neckline(style):
 if style in ('rose','sand'):
  v=style=='rose'
  # Continue the neck into the opening and curve the knit binding along it.
  loft(skin,[(1.899 if v else 2.05,.007,.003,.335 if v else .29),
    (2.005 if v else 2.081,.103,.037,.293 if v else .254),
    (2.126,.18,.11,.178),(2.185,.19,.155,.092),
    (2.258,.164,.166,.04),(2.316,.157,.157,.042)],40,5)
  path=[(0,1.90 if v else 2.051,.35 if v else .309),(.098,2.009 if v else 2.074,.318 if v else .287),
        (.165,2.108,.233),(.172,2.177,.172),(.188,2.216,.064)]
  line=[(-x,y,z) for x,y,z in path[:0:-1]]+path
  tube(fold,line,.029,16,6)
  for s in [-1,1]:
   for x,y,z in interp(path[:4],8):
    tube(shirt,[(s*(x-.015),y+.014,z+.025),(s*(x+.015),y-.014,z+.029)],.0025,6,1)
  return
 formal=style=='suit'
 cloth=tee if formal else shirt
 if formal:
  panel(tee,[(-.193,2.208,.24),(0,1.54,.379),(.193,2.208,.24),(0,2.212,.243)])
  panel('Silk',[(0,2.029,.362),(-.068,1.717,.393),(0,1.55,.392),(.068,1.717,.393)])
  panel('Silk',[(-.091,2.123,.352),(.091,2.123,.352),(.042,2.018,.371),(-.042,2.018,.371)])
 else:
  tube(fold,[(0,2.111,.278),(0,1.944,.315),(0,1.54,.332),(0,.69,.316)],.015)
  for y,z in [(2.062,.313),(1.89,.34),(1.708,.355),(1.524,.355),(1.34,.346)]:
   ball('Button',(0,y,z),(.02,.02,.009))
 for s in [-1,1]:
  if formal:
   panel(fold,[(s*x,y,z) for x,y,z in [(.207,2.169,.228),(.386,2.096,.215),(.297,2.003,.316),(.393,1.965,.243),(.006,1.49,.405)]],.027)
  panel(cloth if formal else tee,[(s*x,y,z) for x,y,z in [(.169,2.276,.082),(.278,2.143,.281),(.156,1.981,.362),(0,2.118,.338),(.123,2.202,.227)]],.031)

