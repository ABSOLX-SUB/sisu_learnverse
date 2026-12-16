"""Sisu teacher. Rebuild from Blender 4.5 with -b -t 4 -P model/teacher.py.
The design coordinates here use Y up and Z toward the class.
Mesh parts have named origins for both Blender and the Three.js performance.
"""
import bpy, os, math, collections
from pathlib import Path
from math import pi,sin,cos,exp,sqrt,copysign
from mathutils import Vector as V
root=Path(__file__).resolve().parent
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.fps=30
scene.frame_end=480
scene.render.engine='CYCLES'
scene.cycles.samples=6
scene.render.resolution_x=840
scene.render.resolution_y=840
scene.render.resolution_percentage=100
scene.render.film_transparent=False
scene.world=bpy.data.worlds.new("Warm daylight")
scene.world.color=(.6,.61,.64)
mats={}
def color(name,h,rough=.56,metal=0):
 m=bpy.data.materials.new(name)
 c=[(v/255/12.92 if v/255<=.04045 else ((v/255+.055)/1.055)**2.4) for v in bytes.fromhex(h)]
 m.diffuse_color=(*c,1);m.use_nodes=True
 node=m.node_tree.nodes.get('Principled BSDF')
 node.inputs['Base Color'].default_value=(*c,1)
 node.inputs['Roughness'].default_value=rough
 node.inputs['Metallic'].default_value=metal
 mats[name]=m
 return name
skin=color('Amber','d88a5f',.61)
blush=color('Warmth','bf6246')
ear=color('Ear','a04d3d')
lip=color('Smile','a34f3d')
mouth=color('Mouth','44212a')
hair=color('Chestnut','321e19',.46)
lock=color('Sienna','49291e',.5)
dark=color('Espresso','221619',.53)
light=color('Sunlight','603829')
black=color('Frames','181424',.25)
white=color('Ivory','fff7eb')
pupil=color('Pupils','1d1316',.24)
brown=color('Hazel','7a4120',.29)
glint=color('Glint','ffffff',.08)
gold=color('Brass','e6ad5d',.33,.52)
shirt=color('Canvas','c1936d')
seam=color('Topstitch','906346')
fold=color('Collar','ddb58c')
tee=color('Cotton','fbf2df')
jeans=color('Trousers','4b4242')
sole=color('Soles','b9a99c')
chair=color('Chair','554658')
teal=color('Cloth binding','19635e')
pages=color('Text block','dfc9a3')
ink=color('Illustration','536984')
steel=color('Aluminium','a39fa6',.36,.47)
rim=color('Keyboard deck','5b5668',.4,.32)
violet=color('Sisu purple','6836a9')
def xyz(p):return (p[0],-p[2],p[1])
parts={}
def group(name,origin=(0,0,0),parent=None):
 global part
 part=name
 parts[name]=[V(origin),parent,[],[],[]]
def put(mat,verts,faces,smooth=True):
 origin,_,vs,fs,ms=parts[part]
 b=len(vs)
 vs.extend([xyz(V(p)-origin) for p in verts])
 fs.extend([tuple(i+b for i in f) for f in faces])
 ms.extend([(mat,smooth)]*len(faces))
def grid(mat,rows,cap=True,wrap=True):
 n=len(rows[0]);q=len(rows);f=[]
 for j in range(q-1):
  for i in range(n if wrap else n-1):
   a=j*n+i;b=j*n+(i+1)%n;f.append((a,b,b+n,a+n))
 if cap:f.extend([tuple(reversed(range(n))),tuple(range((q-1)*n,q*n))])
 put(mat,[v for row in rows for v in row],f)
def interp(points,steps):
 out=[]
 for i in range(len(points)-1):
  a,b,c,d=[points[max(0,min(k,len(points)-1))] for k in range(i-1,i+3)]
  for j in range(steps):
   t=j/steps
   out.append([q+.5*t*(r-p+t*(2*p-5*q+4*r-s+t*(3*(q-r)-p+s))) for p,q,r,s in zip(a,b,c,d)])
 return out+[points[-1]]
def loft(mat,points,n=36,steps=3,warp=None):
 rows=[]
 for y,w,d,z in interp(points,steps):
  row=[]
  for i in range(n):
   a=2*pi*i/n
   x=w*sin(a);zz=z+d*cos(a)
   row.append((x,y,zz) if not warp else warp(x,y,zz,a))
  rows.append(row)
 grid(mat,rows)
def ball(mat,p,r,n=18,k=11):
 if type(r)!=tuple:r=(r,r,r)
 rows=[]
 for j in range(k+1):
  v=(j/k-.5)*(pi-.008)
  rows.append([(p[0]+r[0]*cos(v)*sin(a*2*pi/n),p[1]+r[1]*sin(v),p[2]+r[2]*cos(v)*cos(a*2*pi/n)) for a in range(n)])
 grid(mat,rows)
def tube(mat,coords,r,n=10,steps=3):
 if not isinstance(r,list):r=[r]*len(coords)
 ps=interp([(*p,w) for p,w in zip(coords,r)],steps)
 rows=[];u=None
 for j,pt in enumerate(ps):
  p=V(pt[:3]);t=(V(ps[min(j+1,len(ps)-1)][:3])-V(ps[max(j-1,0)][:3])).normalized()
  if u is None:u=t.cross(V((0,0,1)) if abs(t.z)<.88 else V((0,1,0))).normalized()
  u=(u-u.dot(t)*t).normalized();v=t.cross(u)
  rows.append([p+(u*cos(a*2*pi/n)+v*sin(a*2*pi/n))*max(.001,pt[3]) for a in range(n)])
 grid(mat,rows)
def box(mat,p,d,tilt=0,roll=0):
 vs=[]
 for i in range(8):
  x,y,z=[d[j]*(.5 if i>>j&1 else -.5) for j in range(3)]
  x,y=x*cos(roll)-y*sin(roll),x*sin(roll)+y*cos(roll)
  y,z=y*cos(tilt)-z*sin(tilt),y*sin(tilt)+z*cos(tilt)
  vs.append(V(p)+V((x,y,z)))
 put(mat,vs,[(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)],False)
def panel(mat,vs,depth=.016):
 n=len(vs)
 area=sum(vs[i][0]*vs[(i+1)%n][1]-vs[i][1]*vs[(i+1)%n][0] for i in range(n))
 if area<0:vs=list(reversed(vs))
 put(mat,vs+[(x,y,z-depth) for x,y,z in vs],[tuple(range(n)),tuple(reversed(range(n,n*2)))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)],False)

def gauss(x,s):return exp(-(x/s)**2)
def face():
 # The head turns around the atlas at the top of the neck.
 group('Head',(0,2.5,.045))
 def sculpt(x,y,z,a):
  k=max(cos(a),0)
  if k:
   z+=k*(.045*sin(a)**2+.037*gauss(abs(x)-.25,.13)*gauss(y-2.83,.13)-.024*gauss(abs(x)-.20,.12)*gauss(y-3.0,.09)+.03*gauss(abs(x)-.2,.18)*gauss(y-3.14,.068)+.028*gauss(x,.24)*gauss(y-2.685,.11))
  return x,y,z
 loft(skin,[(2.41,.07,.12,.158),(2.46,.21,.239,.126),(2.57,.369,.336,.099),(2.76,.46,.427,.049),(2.9,.49,.46,.029),(3.07,.486,.463,.021),(3.22,.471,.448,.008),(3.4,.41,.399,-.006),(3.54,.24,.243,-.018),(3.59,.02,.025,-.016)],64,4,sculpt)
 for s in (-1,1):
  ball(skin,(s*.478,2.886,.0),(.103,.159,.084))
  ball(blush,(s*.507,2.908,.049),(.064,.107,.046))
  tube(skin,[(s*.528,2.95,.086),(s*.493,2.948,.095),(s*.492,2.87,.1)],[.009,.016,.023])

def swept():
 # Hair silhouette, sideburns and individual swept locks
 loft(hair,[(2.775,.297,.12,-.249),(2.93,.463,.221,-.216),(3.149,.516,.328,-.137),(3.334,.51,.451,-.039),(3.555,.391,.391,-.024),(3.63,.152,.248,.005),(3.643,.05,.06,.02)],44,3)
 for s in (-1,1):
  tube(hair,[(s*.441,2.795,.138),(s*.463,3.03,.137),(s*.442,3.253,.146),(s*.326,3.416,.219)],[.034,.062,.113,.11],16,4)
  for i in range(4):
   a=i*.073
   tube(lock if i%2 else hair,[(s*.474,3.01+a,.18),(s*(.492+.008*i),3.13+a,.09),(s*.499,3.11+a,-.13),(s*.433,3.15+a,-.289)],[.005,.048,.07,.012],10,4)
 for i in range(6):
  a=i*.065
  tube([hair,lock,hair,lock,dark,hair][i],[(.29,3.312,.363-a),(.174,3.436+a*.29,.451-a),(-.115,3.462+a*.41,.471-a),(-.343,3.443+a*.45,.352-a),(-.495,3.306+a*.39,.152-a),(-.467,3.195+a*.38,.04-a)],[.046,.089,.119,.119,.078,.009],14,5)
 for i in range(4):
  a=i*.072
  tube(lock if i%2 else hair,[(.215,3.338,.368-a),(.327,3.454+a*.42,.333-a),(.47,3.395+a*.45,.232-a),(.523,3.312+a*.38,.068-a),(.54,3.35+a*.34,-.011-a)],[.037,.094,.1,.052,.004],14,5)
 tube(lock,[(.197,3.422,.458),(.031,3.41,.516),(-.107,3.389,.524),(-.176,3.313,.494),(-.165,3.222,.459)],[.035,.069,.053,.035,.004],12,5)
 for i in range(5):
  a=i*.021
  tube(light,[(.164,3.416+a,.53-a),(.042,3.48+a,.56-a),(-.196,3.494+a,.55-a),(-.374,3.445+a,.456-a),(-.481,3.337+a,.253-a)],[.001,.005,.008,.005,.001],7,4)

def beard_base():
 # Short shaped beard and moustache
 def beard(x,y,z,a):
  k=max(0,cos(a))
  h=.175*gauss(abs(sin(a))-.98,.2)+.021*gauss(x,.1)
  return x,y+h*max(0,(y-2.52)/.19),z+.012*k
 loft(hair,[(2.33,.037,.06,.235),(2.366,.159,.207,.158),(2.439,.288,.316,.121),(2.54,.395,.389,.09),(2.65,.443,.424,.064),(2.694,.447,.411,.061)],56,3,beard)
 for s in (-1,1):
  tube(hair,[(s*.452,2.967,.153),(s*.427,2.805,.212),(s*.325,2.679,.374),(s*.181,2.63,.46)],[.016,.038,.049,.05],12)
  for i in range(7):
   x=.04+i*.048;z=.51-x*x*.97
   tube(lock,[(s*x,2.58+.3*x,z),(s*(x-.024),2.513+.28*x,z-.018),(s*(x-.07),2.418+.33*x,z-.079)],[.002,.012,.002],7)

def smile():
 ball(skin,(0,2.678,.474),(.19,.085,.052))
 tube(lip,[(-.14,2.675,.507),(0,2.639,.521),(.14,2.68,.507)],[.004,.024,.004])
 tube(mouth,[(-.151,2.688,.507),(-.103,2.665,.523),(0,2.655,.531),(.101,2.665,.523),(.154,2.693,.506)],[.005,.009,.011,.009,.005])

def moustache():
 for s in (-1,1):
  tube(hair,[(0,2.732,.536),(s*.072,2.735,.538),(s*.146,2.718,.513),(s*.216,2.666,.478),(s*.253,2.616,.413)],[.024,.038,.034,.03,.009],12,4)

def features(glasses=True):
 # Nose ridge, tip and nostrils
 loft(skin,[(2.766,.017,.026,.51),(2.79,.073,.074,.53),(2.837,.083,.092,.531),(2.89,.055,.069,.501),(3.044,.045,.034,.475),(3.082,.019,.017,.461)],30)
 for s in (-1,1):
  ball(skin,(s*.065,2.802,.533),(.043,.032,.044))
  ball(ear,(s*.054,2.786,.575),(.021,.009,.01))
  tube(hair,[(s*.076,3.149,.492),(s*.137,3.177,.491),(s*.231,3.19,.458),(s*.33,3.169,.393),(s*.366,3.134,.342)],[.016,.029,.033,.021,.003],12)
  if not glasses:continue
  # Squared acetate glasses with brass hinge pins
  rimpath=[]
  for j in range(41):
   a=2*pi*j/40
   u=copysign(abs(cos(a))**.67,cos(a));v=copysign(abs(sin(a))**.72,sin(a))
   rimpath.append((s*(.221+.183*u*(1+v*.06)),2.976+.133*v+.009*u,.553-.053*u))
  tube(black,rimpath,.0165,9,1)
  tube(black,[(s*.407,3.039,.5),(s*.454,3.043,.422),(s*.499,3.011,.135),(s*.495,2.967,-.035)],.016,9)
  ball(gold,(s*.411,3.044,.501),.012,10,7)
 if glasses:tube(black,[(-.044,3.014,.602),(0,3.032,.606),(.044,3.014,.602)],.016,10,4)
 group('Eyes',(0,2.976,.47),'Head')
 for s in (-1,1):
  x=s*.201
  ball(white,(x,2.978,.434),(.121,.085,.07),26,16)
  ball(brown,(x-s*.012,2.981,.493),(.061,.068,.021),24,14)
  ball(pupil,(x-s*.012,2.981,.506),(.042,.051,.016))
  ball(glint,(x-s*.012-.019,3.009,.521),(.015,.016,.008),12,8)
  ball(glint,(x-s*.012+.021,2.961,.521),.0055,8,6)
  tube(hair,[(s*.089,2.971,.474),(s*.129,3.029,.493),(s*.2,3.059,.46),(s*.28,3.039,.427),(s*.326,2.984,.395)],[.004,.009,.012,.011,.003])


def assemble():
 # Material slots per rigid part, no external textures.
 objects={}
 for name,(origin,parent,vs,fs,ms) in parts.items():
  geo=bpy.data.meshes.new(name)
  geo.from_pydata(vs,[],fs);geo.update()
  ob=bpy.data.objects.new(name,geo);objects[name]=ob
  scene.collection.objects.link(ob)
  ids={}
  for label,_ in ms:
   if label not in ids:
    ids[label]=len(ids);geo.materials.append(mats[label])
  for f,(label,smooth) in zip(geo.polygons,ms):
   f.use_smooth=smooth;f.material_index=ids[label]
  if parent: ob.parent=objects[parent]
  ob.location=xyz(origin-parts[parent][0] if parent else origin)
 return objects

if __name__=='__main__':
 face()
 swept()
 beard_base()
 smile()
 moustache()
 features()
 # Seated figure, rolled sleeves and open overshirt
 group('Teacher')
 loft(shirt,[(.77,.41,.22,-.048),(1.11,.44,.279,.01),(1.39,.413,.291,.028),(1.57,.431,.296,.025),(1.986,.495,.296,.011),(2.095,.49,.252,.013),(2.18,.323,.2,.018),(2.214,.174,.162,.007)])
 loft(skin,[(2.066,.23,.193,.043),(2.22,.176,.169,.033),(2.38,.16,.163,.044),(2.565,.208,.204,.056)])
 loft(tee,[(1.05,.19,.111,.186),(1.57,.193,.141,.193),(1.98,.201,.136,.181),(2.106,.23,.115,.151),(2.163,.231,.063,.128)])
 tube(white,[(-.211,2.159,.163),(-.139,2.103,.249),(0,2.078,.289),(.139,2.103,.249),(.211,2.159,.163)],.02,12,4)
 for s in (-1,1):
  line=[(s*x,y,z) for x,y,z in [(.24,2.21,.132),(.207,2.094,.232),(.162,1.979,.313),(.143,1.719,.329),(.136,1.418,.337),(.149,1.095,.311)]]
  tube(shirt,line,[.076,.067,.05,.052,.052,.051],14)
  tube(fold,[(x-s*.031,y,z+.035) for x,y,z in line],.006,8)
  panel(fold,[(s*x,y,z) for x,y,z in [(.192,2.268,.118),(.281,2.198,.157),(.389,2.038,.289),(.214,2.077,.321),(.134,1.973,.353),(.161,2.108,.286)]],.038)
  tube(seam,[(s*.194,2.272,.125),(s*.251,2.21,.176),(s*.362,2.053,.287)],.007)
  tube(shirt,[(s*.338,2.044,.0),(s*.496,1.978,.027),(s*.57,1.672,.092),(s*.59,1.517,.183)],[.151,.182,.139,.139],19,5)
  tube(shirt,[(s*.587,1.527,.168),(s*.576,1.465,.277),(s*.558,1.459,.423)],[.141,.143,.122],18)
  tube(fold,[(s*.579,1.47,.322),(s*.571,1.463,.358),(s*.561,1.462,.421),(s*.551,1.465,.451)],[.135,.146,.142,.12],20)
  tube(seam,[(s*.556,1.465,.423),(s*.554,1.464,.432)],.136,18,1)
  # Chair, bent legs and shoes
  tube(jeans,[(s*.19,.88,-.063),(s*.246,.937,.219),(s*.273,.933,.693),(s*.263,.828,.817),(s*.26,.27,.686)],[.206,.198,.166,.148,.12],18)
  ball(white,(s*.26,.169,.79),(.157,.135,.298))
  ball(sole,(s*.26,.075,.809),(.16,.055,.309))
  tube(chair,[(s*.427,.046,-.28),(s*.427,1.76,-.322)],.047,12,1)
  tube(chair,[(s*.426,.043,.315),(s*.426,.8,.266)],.043,12,1)
 ball(chair,(0,.749,.024),(.57,.1,.489))
 ball(chair,(0,1.623,-.347),(.598,.488,.122))
 for y in [1.42,1.64,1.86]:
  ball(gold,(.15,y,.386),(.021,.021,.009),12,8)
 panel(fold,[(.227,1.917,.296),(.399,1.917,.225),(.396,1.745,.228),(.309,1.716,.269),(.227,1.749,.298)])
 tube(seam,[(.227,1.907,.302),(.399,1.907,.231)],.008,7,1)
 for s in (-1,1):
  group('BookHand' if s==1 else 'KeyHand',(s*.56,1.47,.401))
  tube(skin,[(s*.556,1.463,.414),(s*.54,1.457,.5),(s*.49,1.441,.661),(s*.463,1.449,.721)],[.093,.09,.071,.072],17)
  ball(skin,(s*.459,1.454,.757),(.103,.049,.113))
  for j in range(4):
   x=.403+.04*j
   z=.923-.011*(j-1)**2
   tube(skin,[(s*x,1.466,.782),(s*(x-.016),1.472,.837),(s*(x-.03),1.46,z-.019),(s*(x-.036),1.429,z)],[.023,.021,.019,.014],9)
   ball(skin,(s*(x-.036),1.429,z),.014,9,6)
  tube(skin,[(s*.399,1.443,.718),(s*.359,1.435,.755),(s*.323,1.416,.797)],[.033,.027,.021])
 # Computer with chamfered-looking profile, key caps and hinge
 group('Laptop')
 box(rim,(-.598,1.342,.774),(1.062,.05,.613))
 box(steel,(-.598,1.362,.774),(1.066,.022,.613))
 for j in range(4):
  for i in range(12):
   box(black,(-1.032+i*.079,1.381,.71+.077*j),(.07,.016,.068))
 box(rim,(-.598,1.374,.574),(.328,.004,.162))
 box(steel,(-.598,1.736,1.153),(1.074,.75,.044),.213)
 box(black,(-.598,1.736,1.128),(1.056,.723,.012),.213)
 box(ink,(-.598,1.736,1.119),(1.016,.677,.01),.213)
 for j in range(6):
  box(white,(-.796,1.939-j*.069,1.15-j*.015),(.462-.05*(j%3),.011,.009),.213)
 box(violet,(-.598,1.74,1.183),(.185,.185,.02),.213,-.11)
 tube(white,[(-.565,1.776,1.205),(-.615,1.784,1.206),(-.63,1.757,1.203),(-.568,1.727,1.197),(-.579,1.704,1.19),(-.632,1.701,1.19)],.012,10)
 group('Book')
 for s in (-1,1):
  box(teal,(.493+.279*s,1.355,.843),(.569,.048,.688),0,s*.051)
  box(pages,(.493+.265*s,1.389,.843),(.526,.052,.643),0,s*.048)
  for j in range(8):
   box(ink,(.493+.253*s,1.418,.621+j*.065),(.351-.017*(j%3),.002,.006),0,s*.048)
  tube(teal,[(.493,1.347,.489),(.493,1.347,1.196)],.029,10,1)
 group('Leaf',(.493,1.411,.843))
 rows=[]
 for j in range(12):
  dz=(j/11-.5)*.627
  rows.append([(.493+.516*i/14,1.416+.018*i/14+.016*sin(pi*i/14),.843-dz) for i in range(15)])
 grid(white,rows,False,False)
 for j in range(8):
  box(ink,(.755,1.452,.625+j*.064),(.358-.029*(j%3),.002,.006))
 objects=assemble()
 # Export the neutral rig. Three.js drives gaze and gestures in response to the viewer.
 bpy.ops.export_scene.gltf(filepath=str(root/'teacher.glb'),export_format='GLB',export_yup=True,export_animations=False,export_cameras=False,export_lights=False,export_texcoords=False)
 # Blender preview animation, 16 seconds.
 def key(name,frame,rot,offset=(0,0,0)):
  ob=objects[name]
  ob.rotation_euler=xyz(rot)
  ob.location=V(xyz(parts[name][0]))+V(xyz(offset))
  for prop in ('rotation_euler','location'):ob.keyframe_insert(data_path=prop,frame=frame)
 for frame,x,y in [(1,.032,-.19),(48,.032,-.19),(84,.51,.29),(144,.53,.32),(178,.49,.2),(215,.29,-.397),(350,.264,-.38),(391,.06,-.155),(436,.06,-.155),(480,.032,-.19)]:
  key('Head',frame,(x,y,.034*sin(frame/53)))
 for f in [39,146,228,304,398,470]:
  for df,k in [(-2,1),(0,.075),(3,1)]:
   ob=objects['Eyes'];ob.scale.z=k;ob.keyframe_insert(data_path='scale',frame=f+df)
 for f,angle in [(1,0),(131,0),(164,3.04),(480,3.04)]:key('Leaf',f,(0,0,angle))
 for f,angle in [(1,.0),(115,.0),(134,.36),(152,-.57),(179,.0),(480,.0)]:key('BookHand',f,(-.16*abs(angle),angle,0),(0,.104*abs(angle),0))
 for f in range(215,350,4):key('KeyHand',f,(.043*sin(f*.75),-.05,0))
 def aim(o,p):
  o.rotation_euler=(V(xyz(p))-o.location).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add(location=xyz((-1.65,3.07,5.4)))
 cam=bpy.context.object
 aim(cam,(0,2.4,.34));cam.data.lens=62;scene.camera=cam
 for loc,energy,size in [((-3,6,4),440,4),((4,5,-2),370,3),((2,3,4),90,3)]:
  bpy.ops.object.light_add(type='AREA',location=xyz(loc))
  lamp=bpy.context.object;lamp.data.energy=energy;lamp.data.shape='DISK';lamp.data.size=size;aim(lamp,(0,2,0))
 scene.frame_set(1)
 bpy.context.preferences.filepaths.save_version=0
 bpy.ops.wm.save_as_mainfile(filepath=str(root/'Sisu Teacher.blend'),compress=True)
 if os.getenv('SISU_RENDER'):
  scene.render.filepath=os.environ['SISU_RENDER']
  bpy.ops.render.render(write_still=True)
