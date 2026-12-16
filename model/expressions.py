"""Local facial rig for the standing teachers. Design units use Y up, Z forward."""
from teacher import *

# The same surface is sampled for the face, brow line, lips and eyelids.
profile=interp([(2.38,.025,.07,.19),(2.405,.135,.19,.162),(2.466,.243,.267,.136),
 (2.57,.359,.353,.103),(2.77,.459,.423,.048),(2.9,.486,.454,.027),
 (3.07,.484,.463,.02),(3.23,.465,.447,.01),(3.4,.41,.399,-.006),
 (3.54,.24,.243,-.018),(3.59,.02,.025,-.016)],9)
from bisect import bisect
heights=[p[0] for p in profile]
def section(y):
 j=max(1,min(len(profile)-1,bisect(heights,y)))
 a,b=profile[j-1:j+1]
 return [p+(q-p)*(y-a[0])/(b[0]-a[0]) for p,q in zip(a[1:],b[1:])]

def relief(x,y):
 cheek=gauss(x-.26,.13)*gauss(y-2.825,.118)
 socket=gauss(x-.205,.126)*gauss(y-2.984,.081)
 ridge=gauss(x-.21,.19)*gauss(y-3.123,.09)
 muzzle=gauss(x,.207)*gauss(y-2.679,.103)
 chin=gauss(x,.16)*gauss(y-2.52,.071)
 bridge=gauss(x,.059)*gauss(y-2.938,.158)
 nose=gauss(x,.079)*gauss(y-2.818,.063)
 wing=gauss(x-.074,.046)*gauss(y-2.797,.032)
 return (.048*cheek-.033*socket+.024*ridge+.033*muzzle+.027*chin+
         noseSize*(.05*bridge+.096*nose+.04*wing)-.012*gauss(x-.164,.028)*gauss(y-2.69,.04))

def surface(x,y):
 w,d,z=section(y)
 u=min(1,abs(x)/w)
 k=sqrt(1-u*u)
 return z+k*(d+.054*u*u+relief(abs(x),y))

def sculpt(index):
 global noseSize, feminine, identity
 identity=index
 feminine=index%2
 noseSize=[1,.82,1.08,.76,.93,.87,1.14,.94,.99,.8][index]
 group('Head',(0,2.5,.045))
 rows=[]
 for y,w,d,z in profile:
  row=[]
  for j in range(-48,48):
   a=pi*(j/48)**2*copysign(1,j)
   x=w*sin(a)
   row.append((x,y,surface(x,y) if cos(a)>0 else z+d*cos(a)))
  rows.append(row)
 grid(skin,rows)
 for s in [-1,1]:
  ball(skin,(s*.472,2.882,.015),(.093,.137,.082),20,14)
  ball(blush,(s*.502,2.9,.058),(.054,.085,.042))
  tube(skin,[(s*.526,2.945,.089),(s*.489,2.929,.097),(s*.49,2.866,.107)],[.006,.014,.019])
  path=[(s*x,y,surface(x,y)+.002) for x,y in [(.033,2.778),(.049,2.783),(.064,2.787),(.081,2.784)]]
  tube(ear,path,[.001,.005,.006,.001],8)
 group('Hair',(0,2.5,.045),'Head')

def tint(obj):
 # Vertex colour gives a soft warm cheek gradient and shaded eye sockets.
 mesh=obj.data
 attr=mesh.color_attributes.new(name='Complexion',type='FLOAT_COLOR',domain='POINT')
 for vertex,c in zip(mesh.vertices,attr.data):
  x,z,y=vertex.co
  x=abs(x); y+=2.5
  shade=gauss(x-.201,.144)*gauss(y-3.026,.095)
  rose=gauss(x-.272,.153)*gauss(y-2.832,.091)+.74*gauss(x,.087)*gauss(y-2.815,.065)
  ao=.23*shade+.19*gauss(y-3.37,.067)+.16*gauss(y-2.776,.016)*gauss(x,.09)
  c.color=(1-ao+.12*rose,1-ao-.26*rose,1-ao-.12*rose,1)

def glasses_frame(i):
 rounded=i in (1,3)
 frame={3:'Wire',4:'Graphite',6:'Graphite'}.get(i,black)
 gauge={1:.016,3:.008,4:.010}.get(i,.0125)
 for s in (-1,1):
  rimpath=[]
  for j in range(49):
   a=2*pi*j/48
   u=copysign(abs(cos(a))**.79,cos(a));v=copysign(abs(sin(a))**.81,sin(a))
   if rounded:u,v=cos(a),sin(a)
   rimpath.append((s*(.219+.181*u*(1+v*.05)),2.965+(.17 if rounded else .131)*v+.006*u,.566-.048*u))
  tube(frame,rimpath,gauge,9,1)
  tube(frame,[(s*.398,3.039,.514),(s*.454,3.043,.422),(s*.499,3.011,.135),(s*.495,2.967,-.035)],.013,9)
  ball(gold,(s*.401,3.045,.526),.012,10,7)
 tube(frame,[(-.049,3.014,.612),(0,3.032,.62),(.049,3.014,.612)],gauge,10,4)

def brows(side):
 group('Brow'+('L' if side<0 else 'R'),(side*.204,3.153,.46),'Head')
 path=[]
 for x,y in [(.078,3.142),(.132,3.165),(.221,3.18),(.293,3.168),(.365,3.128)]:
  y+=(side*.004+.012*feminine*gauss(x-.26,.083))
  path.append((side*x,y,surface(x,y)+.012))
 tube(hair,path,[r*(.71 if feminine else 1) for r in [.009,.023,.025,.016,.002]],12,5)
 for j in range(3):
  tube(lock,[(x,y+.005*j,z+.018-.005*feminine) for x,y,z in path[:3]],[.001,.002,.0007],6,3)

# Curved sclera with a fixed iris. The lids slide over it and meet at one seam.
def eye_point(s,u,v,depth=0):
 x=.206+.131*u
 y=2.977+.011*u+v
 z=surface(x,2.978)+.060*(1-u*u)-1.4*v*v+.005
 return (s*x,y,z+depth)

def eyes(i):
 group('Eyes',(0,2.977,.47),'Head')
 for s in [-1,1]:
  rows=[]
  for j in range(15):
   row=[]
   for k in range(-20,21):
    u=k/20
    v=(j/14-.45)*.162*max(.001,1-u*u)**.72
    row.append(eye_point(s,u,v))
   rows.append(row[::s])
  grid(white,rows,False,False)
 group('Gaze',(0,2.977,.47),'Head')
 for s in [-1,1]:
  def iris_point(dx,dy,d=0):
   u=(dx-.011)/.131
   return eye_point(s,u,dy+.011-.011*u,.003+d)
  # Graduated iris, dark limbal ring and two studio catchlights.
  for mat,r1,r2 in [(pupil,.067,.06),('Ocean' if i==3 else brown,.06,.046),('SeaGlass' if i==3 else 'IrisLight',.046,.039),(pupil,.039,.0001)]:
   rows=[]
   for r in [r1,(r1+r2)*.5,r2]:
    rows.append([iris_point(r*cos(a*pi/20),s*r*sin(a*pi/20)) for a in range(40)])
   grid(mat,rows,False)
  for dx,dy,r in [(-.021,.025,.014),(.019,-.016,.006)]:
   ball(glint,iris_point(s*dx,dy,.003),(r,r,.005),14,9)

def lids(blink,squint):
 for s in [-1,1]:
  for top in [1,-1]:
   rows=[];edge=[];crease=[];radii=[]
   for j in range(10):
    f=j/9; row=[]
    for k in range(-18,19):
     u=k/18
     k0=max(.001,1-u*u)**.72
     v=(.07 if top>0 else -.051)*k0
     v+=squint*(-.01 if top>0 else .023)*k0
     v+=( -.016*k0-v)*blink
     # Matched lid edges, padded at mid-blink to follow the eyeball curvature.
     outer=top*(.126 if top>0 else .105)*k0**.67
     h=v*(1-f)+outer*f
     x,y,z=eye_point(s,u,h,.012)
     z+=(.004*sin(f*pi)+.009*blink)*(1-f)*k0
     # Cover the entire exposed sclera even during a full blink.
     taper=max(0,min(1,(abs(h)/k0**.67-(.093 if top>0 else .078))/.019))
     z+=(surface(x,y)-.004-z)*taper
     row.append((x,y,z))
     if not j:
      edge.append((x,y,z+.002))
      radii.append(.001+(.007+.003*feminine if top>0 else .0025)*k0)
     if j==3:crease.append((x,y,z+.0005))
    rows.append(row[::s*top])
   grid(skin,rows,False,False)
   tube(dark if top>0 else blush,edge,radii,7,1)
   if top>0:
    tube(blush,crease,[r*.29 for r in radii],6,1)
    if feminine:
     for n in [0,2,4]:
      x,y,z=edge[-3-n]
      tube(dark,[(x,y,z),(x+.017*s,y+.002,z+.002),(x+.032*s,y+.014,z+.005)],[.005,.004,.0005],7,2)

def lipmesh(width,opening,smile,pout,bite,tongue,beard):
 # The lip rolls, oral cavity, teeth and tongue all deform together.
 rows=[[] for _ in range(15)]
 for j in range(-20,21):
  t=j/20; k=max(.0001,1-t*t)**.76; x=t*width
  y=2.655+smile*t*t+.003*t
  z=surface(x,2.654)+(.031 if beard else .004)+k*(.009+pout)
  peak=gauss(abs(t)-.32,.22)
  high=opening*.21
  low=-opening*.79
  tooth=min(.021,opening*(.39+.55*bite))
  base=1 if feminine else .84
  offsets=[(high+base*(.022+.007*peak),-.005),(high+base*(.014+.006*peak),.01),
    (high+.005,.016),(high,.011),(high,.003),(high-tooth,.004),(high-tooth,.001),
    (low+(opening-tooth)*(.24+.51*tongue),.001),(low+(opening-tooth)*(.24+.51*tongue),.003),
    (low,.004),(low,.01),(low-.008,.017),(low-.019*base,.014),(low-.026*base,.006),(low-.031*base,-.004)]
  for row,(dy,dz) in zip(rows,offsets):row.append((x,y+dy*k,z+dz*k))
 for j,mat in enumerate([lip,lip,lip,mouth,white,white,mouth,mouth,'Tongue',mouth,'LowerLip','LowerLip','LowerLip','LowerLip']):
  grid(mat,[rows[j+1],rows[j]],False,False)

def make_keys(part,origin,draw,values):
 shapes={}
 for key,args in values.items():
  group(part,origin,'Head')
  draw(*args)
  shapes[key]=parts[part]
 parts[part]=shapes['Basis']
 return shapes

def expression_shapes(beard):
 return {'Lids':make_keys('Lids',(0,2.977,.47),lids,{'Basis':(0,0),'Blink':(1,0),'Squint':(0,1)}),
         'Lips':make_keys('Lips',(0,2.655,.50),lambda *a:lipmesh(*a,beard),{
  'Basis':(.183 if identity==1 else .168,.039 if identity==1 else .003 if identity in (3,4,6) else .016,.055 if identity==1 else .029 if identity==4 else .039,0,0,0),
  'Open':(.147,.125,.009,.002,0,0),
  'Round':(.087,.081,.002,.031,0,0),
  'Wide':(.18,.049,.022,0,0,0),
  'Closed':(.138,0,.009,.008,0,0),
  'Bite':(.135,.022,.008,.004,1,0),
  'Tongue':(.143,.062,.012,.002,0,1),
  'Purse':(.071,.035,.001,.043,0,0),
  'Grin':(.194,.052,.059,0,0,0)})}

def rig_faces(objects,shapes,beard):
 for part,poses in shapes.items():
  for name,pose in poses.items():
   key=objects[part].shape_key_add(name=name,from_mix=False)
   key.value=0
   for v,co in zip(key.data,pose[2]):v.co=co
 for part in (['Head','Beard'] if beard else ['Head']):
  obj=objects[part]
  obj.shape_key_add(name='Basis')
  jaw=obj.shape_key_add(name='Jaw',from_mix=False)
  jaw.value=0
  for v in jaw.data:
   x,z,y=v.co
   a=max(0,min(1,(.195-y)/.18))*max(0,min(1,.45-z*1.8))
   v.co.z-=.055*a
   v.co.y+=.012*a
 # Blend the lid rim into the cheek instead of leaving a hard crease
 # where the moving patch meets the fixed surface.
 mesh=objects['Lids'].data
 custom=[v.normal.copy() for v in mesh.vertices]
 for poly in mesh.polygons:
  if poly.material_index:continue
  for idx in poly.vertices:
   v=mesh.vertices[idx]
   x,z,y=v.co
   # Match the direction of the surrounding face, retaining the lid roll.
   n=V((x*1.35,-1,(y+.016)*1.6)).normalized()
   custom[idx]=v.normal.lerp(n,.8 if y<0 else .68).normalized()
 mesh.normals_split_custom_set_from_vertices(custom)
 tint(objects['Head'])


