"""Build the seated class and green-board props on the shelf scene, Blender 5.3.
Run in background on a copy of the supplied .blend. Output directory is SISU_EXPORT.
"""
import bpy,os,math,random,datetime
from math import pi,cos,sin,sqrt,copysign,exp
import collections
from mathutils import Vector as V
from pathlib import Path
root=Path(__file__).parent
out=Path(os.environ['SISU_EXPORT'])
scene=bpy.context.scene
scene.frame_set(1)
before=set(scene.objects)
# Share geometry primitives with the teacher, without resetting the open scene.
source=(root/'teacher.py').read_text(encoding='utf-8-sig')
exec(source[source.index('mats={}'):source.index('skin=color')])
exec(source[source.index('def xyz('):source.index('# The head')])
cotton=color('School white','faf9f3')
crease=color('Seams','d8d8de')
navy=color('Navy serge','22283b')
shoe=color('School shoes','201c23')
hair=color('Dark hair','211719',.5)
strand=color('Combed locks','312221',.52)
mid=color('Warm black','281b1b',.47)
ribbon=color('White ribbon','fffcf1')
paper=color('Notebook','fff7dd')
pencil=color('Pencil','ef993a')
dot=color('Graphite','2c2540')
thread=color('Paper ruling','879fb4')
wood=color('Frame timber','75442a')
trim=color('Brass edge','d8a75c',.42,.4)
lemon=color('Lemon note','ffdc71')
rose=color('Salmon note','ff978d')
mint=color('Mint note','95dfd4')
chalk=color('Pale chalk','f0f2df')
chalk2=color('Blue chalk','a2dedc')
marker=color('Blue ink','2b2846')
ink=color('Indigo','3d245d')
centres=[-3.7,-1.42,1.42,3.7]
for i,x in enumerate(centres):
 d=bpy.data.objects[['Desk and chair','Desk and chair.003','Desk and chair.006','Desk and chair.009'][i]]
 d.location.x=x
 for o in d.children:
  if o.dimensions.x<.88 and min((o.matrix_world@V(c)).z for c in o.bound_box)>1.08 and o.dimensions.y>.11:
   bpy.data.objects.remove(o,do_unlink=True)
 skin=color('Complexion '+str(i),['ac6642','b26b45','935133','c98255'][i])
 base='Student'+str(i)
 body='Uniform'+str(i)
 head='Gaze'+str(i)
 fore='Writing'+str(i)
 group(base)
 girls=i in (1,3)
 for s in (-1,1):
  xx=s*.145
  tube(cotton if girls else navy,[(xx,.735,.025),(xx,.745,-.28),(s*.163,.718,-.55)],[.137,.12,.103],12)
  tube(skin if girls else navy,[(s*.165,.727,-.54),(s*.16,.61,-.563),(s*.166,.19,-.472)],[.109,.101,.067],12)
  tube(cotton,[(s*.166,.283,-.488),(s*.166,.117,-.458)],.073)
  ball(shoe,(s*.165,.093,-.546),(.112,.079,.206))
 if girls:
  ball(cotton,(0,.757,-.207),(.36,.131,.479))
 # Open exercise book, front edge facing the student.
 cover=mid if i%2 else navy
 box(cover,(0,1.096,-.887),(.771,.014,.507))
 for s in (-1,1):
  box(paper,(s*.184,1.111,-.887),(.361,.022,.493))
  for j in range(7):box(thread,(s*.184,1.124,-1.069+j*.061),(.304,.002,.003))
  for j in range(4):box(dot,(s*.184-.02,1.126,-1.079+j*.061),(.20-.028*j,.002,.006))
 group(body,(0,.85,0),base)
 loft(cotton,[(.754,.268,.175,-.012),(.854,.277,.186,.003),(1.07,.239,.164,-.037),(1.285,.287,.176,-.070),(1.394,.328,.164,-.089),(1.477,.257,.123,-.096),(1.53,.131,.098,-.118)],24)
 tube(skin,[(0,1.443,-.11),(0,1.647,-.137)],[.12,.112],15)
 tube(crease,[(-.212,1.492,-.019),(0,1.447,.052),(.212,1.492,-.019)],.012)
 tube(cotton,[(-.166,1.508,-.148),(-.154,1.51,.005),(0,1.496,.054),(.154,1.51,.005),(.166,1.508,-.148)],.046,12)
 tube(crease,[(-.273,1.345,.041),(0,1.33,.111),(.273,1.345,.041)],.005,6)
 for s in (-1,1):
  tube(cotton,[(s*.238,1.385,-.091),(s*.323,1.361,-.156),(s*.387,1.254,-.306)],[.11,.122,.091],14)
  tube(crease,[(s*.379,1.273,-.282),(s*.388,1.253,-.307)],.099)
  tube(skin,[(s*.379,1.252,-.298),(s*.403,1.171,-.48)],[.078,.072],11)
  ball(skin,(s*.398,1.171,-.486),(.072,.068,.08))
 tube(skin,[(-.398,1.171,-.482),(-.341,1.157,-.64),(-.258,1.161,-.775)],[.068,.067,.042])
 ball(skin,(-.24,1.165,-.798),(.066,.041,.078))
 group(fore,(.398,1.171,-.486),base)
 tube(skin,[(.398,1.171,-.486),(.319,1.17,-.642),(.201,1.182,-.811)],[.07,.064,.046])
 ball(skin,(.167,1.179,-.842),(.076,.05,.071))
 tube(pencil,[(.124,1.134,-.87),(.25,1.427,-.699)],.013,7,1)
 tube(dot,[(.116,1.124,-.88),(.128,1.15,-.865)],[.004,.014],7,1)
 group(head,(0,1.537,-.141),body)
 # Smooth, featureless face, visible from the back only.
 ball(skin,(0,1.83,-.149),(.281,.321,.276),25,16)
 for s in (-1,1):ball(skin,(s*.278,1.794,-.133),(.05,.073,.039))
 tone=[hair,mid,mid,hair][i]
 ball(tone,(0,1.913,-.123),(.304,.311,.304),27,19)
 ball(tone,(0,1.812,-.018),(.263,.229,.202),24,14)
 if girls:
  for s in (-1,1):
   for j in range(6):
    a=j*.042
    tube(strand if j%3==0 else tone,[(s*.01,2.22,-.097-a*.65),(s*(.127+a*.34),2.13,.064-a*.45),(s*(.17+a*.38),1.935,.121-a*.3),(s*.186,1.756,.138-a*.35)],[.004,.046,.046,.021],9,4)
  if i==1:
   for s in [-1,1]:
    for j in range(8):
     a=j/7
     xx=s*(.174+.062*a+.018*sin(j*pi*.99+1.3))
     yy=1.755-.502*a;zz=.106+.112*a
     ball(tone if j%2==0 else strand,(xx,yy,zz),(.084-.041*a,.086-.023*a,.081-.036*a),12,8)
     if j==6:
      for k in [-1,1]:
       ball(ribbon,(xx+k*.045,yy,zz+.044),(.05,.041,.021),12,7)
       tube(ribbon,[(xx,yy,zz+.052),(xx+k*.04,yy-.083,zz+.05)],[.021,.012],7)
      ball(cotton,(xx,yy,zz+.074),.023,10,7)
  else:
   tube(tone,[(0,1.982,.133),(0,1.919,.237),(.035,1.721,.327),(.05,1.458,.332),(.014,1.328,.318)],[.067,.076,.125,.083,.014],14,5)
   for k in [-1,1]:
    ball(ribbon,(k*.071,1.908,.31),(.085,.062,.022))
    tube(ribbon,[(0,1.92,.315),(k*.081,1.85,.38),(k*.104,1.762,.36)],[.029,.023,.01])
 else:
  for j in range(11):
   a=(j-5)*.048
   y=2.186-1.33*a*a
   tube(strand if j%4==0 else tone,[(a-.043,y-.048,-.281),(a+.058,y+.021,-.162),(a+.045,y+.014,.019),(a,y-.125,.105-.88*a*a)],[.015,.065,.052,.009],9)
  if i==2:
   rng=random.Random(59)
   for j in range(37):
    a=j*2.4;r=.255*sqrt(j/37);b=r*cos(a)
    ball(tone if j%3 else strand,(b,2.184-1.33*r*r,-.127+r*sin(a)),.062+.016*rng.random(),10,7)
# Rosewood photo frame, passe-partout and brass trim.
group('PortraitFrame',(-5.135,4.276,.08))
box(wood,(-5.135,4.276,.08),(1.42,1.887,.113))
box(trim,(-5.135,4.276,.14),(1.323,1.79,.018))
box(paper,(-5.135,4.276,.156),(1.299,1.763,.023))
for side in (-1,1):
 box(wood,(-5.135+side*.677,4.276,.17),(.071,1.89,.135))
 box(wood,(-5.135,4.276+side*.911,.17),(1.42,.069,.135))
 box(trim,(-5.135+side*.633,4.276,.191),(.021,1.765,.033))
 box(trim,(-5.135,4.276+side*.871,.191),(1.26,.018,.033))
gold=color('Butter chalk','ffdb6c')
peach=color('Coral chalk','ffa58b')
def stroke(points,mat=chalk,w=.011):
 if len(points)<=6:
  for a,b in zip(points,points[1:]):tube(mat,[(*a,.302),(*b,.302)],w,8,1)
 else:tube(mat,[(x,y,.302) for x,y in points],w,8,1)
def arc(x,y,r,a,b,mat,w=.011):
 stroke([(x+r*cos(a+(b-a)*i/80),y+r*sin(a+(b-a)*i/80)) for i in range(81)],mat,w)
def arrow(x,y,dx,dy,mat):
 stroke([(x-dx+dy*.5,y-dy-dx*.5),(x,y),(x-dx-dy*.5,y-dy+dx*.5)],mat,.009)
group('Triangle')
stroke([(-3.686,4.09),(-3.69,4.848),(-2.346,4.09),(-3.686,4.09)],chalk2,.014)
stroke([(-3.69,4.197),(-3.584,4.197),(-3.584,4.09)],chalk)
arc(-2.346,4.09,.298,pi-.51,pi,gold,.014)
group('Unit')
cx,cy=-.511,3.185
r=.813
stroke([(cx-1.013,cy),(cx+1.075,cy)],chalk2,.009)
stroke([(cx,cy-.98),(cx,cy+1.027)],chalk2,.009)
arrow(cx+1.075,cy,.084,0,chalk2);arrow(cx,cy+1.027,0,.084,chalk2)
arc(cx,cy,r,0,2*pi, chalk,.013)
a=.87266
px=cx+r*cos(a);py=cy+r*sin(a)
stroke([(cx,cy),(px,py)],gold,.018)
stroke([(px,py),(px,cy)],peach,.015)
stroke([(cx,cy),(px,cy)],gold,.014)
stroke([(px-.067,cy),(px-.067,cy+.067),(px,cy+.067)],chalk,.006)
ball(gold,(px,py,.304),.036)
arc(cx,cy,.22,0,a,gold)
group('Identity')
stroke([(-1.62,1.689),(-1.603,2.121),(-.66,2.135),(.599,2.132),(.609,1.708),(-.31,1.683),(-1.636,1.679)],gold,.008)
group('Waves')
for j,y in enumerate([3.09,2.018]):
 stroke([(.76,y),(1.89,y)],chalk,.007)
 stroke([(.842,y-.239),(.842,y+.245)],chalk,.007)
 stroke([(.842+k*.019,y+.174*sin((k*.04+j*.5)*pi)) for k in range(51)],peach if j else gold,.014)
group('FortyFive')
stroke([(2.303,4.403),(2.303,3.962),(2.744,3.962),(2.303,4.403)],chalk2,.009)
stroke([(2.303,4.037),(2.378,4.037),(2.378,3.962)],chalk,.006)
arc(2.744,3.962,.168,3*pi/4,pi,gold,.009)
group('Examples')
stroke([(1.063,4.375),(2.018,4.402)],chalk2,.008)
exec(source[source.index('objects={}'):source.index('# Export the neutral')])
for i,x in enumerate(centres):
 ob=objects['Student'+str(i)]
 ob.location=xyz((x,0,5.738))
 ob.rotation_euler.z=[-.066,-.037,.027,.056][i]
 objects['Gaze'+str(i)].scale*= [1,.974,.95,.99][i]

font=bpy.data.fonts['Caveat Bold']
def label(text,width,x,y,mat,front=.304,angle=0,font=font):
 d=bpy.data.curves.new(text,type='FONT')
 d.body=text;d.align_x='CENTER';d.align_y='CENTER';d.font=font;d.extrude=.001
 d.materials.append(mats[mat]);d.resolution_u=5
 o=bpy.data.objects.new(text,d);scene.collection.objects.link(o)
 o.rotation_euler=(pi/2,-angle,0);o.location=(x,-front,y)
 bpy.context.view_layer.update();d.size*=width/o.dimensions.x
 return o
def lesson(section,text,width,x,y,mat=chalk,angle=.016):
 o=label(text,width,x,y,mat,.31,angle)
 o.name=section+'_'+text
lesson('DoubleAngle','sin 2x = 2 sin x cos x',2.446,-.599,4.89,gold,.013)
lesson('DoubleAngle','cos 2x = cos² x - sin² x',2.685,-.599,4.492,chalk,.013)
lesson('Triangle','a',.131,-3.827,4.483)
lesson('Triangle','b',.116,-2.961,3.978)
lesson('Triangle','c',.132,-2.993,4.637)
lesson('Triangle','x',.118,-2.795,4.2,gold)
lesson('Triangle','a² + b² = c²',1.5,-2.79,3.733,gold)
for j,(fn,top,bot) in enumerate([('sin','a','c'),('cos','b','c'),('tan','a','b')]):
 y=3.289-j*.546
 lesson('Ratios',fn+' x =',.835,-2.48,y,chalk,.025)
 lesson('Ratios',top+'/'+bot,.37,-1.851,y,chalk2,.025)
lesson('Unit','x',.122,-.201,3.321,gold)
lesson('Unit','1',.072,-.37,3.558)
lesson('Unit','0',.094,-.62,3.065)
lesson('Unit','cos x',.455,-.216,3.029,gold)
lesson('Unit','sin x',.426,.424,3.696,peach)
lesson('Identity','sin² x + cos² x = 1',1.976,-.491,1.911,gold,.009)
lesson('Waves','y = sin x',.833,1.305,3.562)
lesson('Waves','y = cos x',.961,1.318,2.483)
lesson('FortyFive','tan 45° = 1',1.025,3.384,4.16,gold,.025)
lesson('Examples','sin 30° = 1/2',1.165,1.576,4.747,chalk,.025)
lesson('Examples','cos 60° = 1/2',1.165,1.566,4.092,chalk,.025)
label('“Imagination encircles',1.079,-5.135,3.715,marker,.174)
label('the world.”',.523,-5.135,3.582,marker,.174)
label('Albert Einstein',.607,-5.135,3.462,wood,.174)
for ob in list(bpy.data.collections['03   Chalkboard lettering'].objects):
 bpy.data.objects.remove(ob,do_unlink=True)
# A small, stationary bas-relief. UVs map the supplied print onto the carved surface.
frame=objects['PortraitFrame']
def relief(u,v):
 def dome(x,y,w,h):
  return exp(-((u-x)/w)**2-((v-y)/h)**2)
 hair=.051*dome(.49,.7,.31,.222)
 face=.063*dome(.548,.647,.174,.18)
 features=.035*dome(.597,.622,.041,.063)+.013*dome(.581,.548,.098,.039)-.017*dome(.47,.692,.053,.034)-.012*dome(.64,.693,.04,.035)
 coat=.047*dome(.48,.24,.4,.294)+.02*dome(.514,.444,.145,.154)
 return (hair+face+features+coat)*min(1,14*min(u,v,1-u,1-v))
nx,ny=56,70
uv=[(i/nx,j/ny) for j in range(ny+1) for i in range(nx+1)]
vtx=[(1.034*(u-.5),-relief(u,v),1.294*(v-.5)) for u,v in uv]
faces=[(k,k+1,k+nx+2,k+nx+1) for k in range(len(uv)-nx-1) if k%(nx+1)!=nx]
geo=bpy.data.meshes.new('Raised portrait')
geo.from_pydata(vtx,[],faces);geo.update()
coords=geo.uv_layers.new()
for loop in geo.loops:coords.data[loop.index].uv=uv[loop.vertex_index]
for poly in geo.polygons:poly.use_smooth=True
photo=bpy.data.objects.new('EinsteinRelief',geo)
scene.collection.objects.link(photo)
photo.location=(-5.135,-.178,4.442)
bpy.context.view_layer.update()
for ob in list(scene.objects):
 if ob==photo or (ob.type=='FONT' and ob.location.x < -5):
  ob.parent=frame
  ob.matrix_parent_inverse=frame.matrix_world.inverted()
frame.scale=(.82,.9,.82)
frame.location.x=-5.196
frame.location.z=4.327
for ob in scene.objects:
 if ob.name.startswith('Landscape'):ob.visible_shadow=False
sun=bpy.data.objects['Morning sun']
sun.data.energy=7.25;sun.data.angle=.04;sun.data.color=(1,.772,.474)
sun.rotation_euler=V((11,6.4,-5.94)).to_track_quat('-Z','Y').to_euler()
bpy.data.objects['Daylight'].data.energy=315
bpy.data.objects['Ceiling bounce'].data.energy=290
# Export a static hierarchy with arm, head and torso pivots for the browser.
bpy.ops.object.select_all(action='DESELECT')
new=set(scene.objects)-before
for o in new:
 if o.type=='FONT':
  # Chalk stays flat on the board in the browser. Preserve editable originals in Blender.
  o.data.extrude=0;o.data.resolution_u=3;o.data.fill_mode='FRONT'
  o.select_set(True);bpy.context.view_layer.objects.active=o
# Separate powder-coated metal returns and luminous acrylic faces.
sign=bpy.data.fonts.load(str(root.parent/'public/assets/yapari-semibold.ttf'))
sign.pack()
case=color('Channel metal','74503c',.38,.28)
led=color('White LEDs','edfaff',.34)
bulb=mats[led].node_tree.nodes.get('Principled BSDF').inputs
bulb['Emission Color'].default_value=(.86,.966,1,1)
bulb['Emission Strength'].default_value=3.8
mount=bpy.data.objects.new('WallSign',None)
mount.location=(0,0,5.638)
scene.collection.objects.link(mount)
for name,mat,depth,thickness in [('SignBack',case,.056,.051),('SignFace',led,.113,.005)]:
 o=label('SISU LEARNVERSE',3.91,0,0,mat,depth,0,sign)
 o.name=name;o.parent=mount
 o.data.extrude=thickness
 o.data.bevel_depth=.003 if mat==led else .005
 o.data.bevel_resolution=1
 bpy.context.view_layer.update()
 center=sum((V(c) for c in o.bound_box),V())/8
 o.location.x=-center.x;o.location.z=-center.y
 o.select_set(True)
new=set(scene.objects)-before
bpy.ops.object.convert(target='MESH',keep_original=True)
copies=set(scene.objects)-before-new
for o in new|copies:o.select_set(o.type=='MESH')
bpy.ops.export_scene.gltf(filepath=str(root/'classmates.glb'),export_format='GLB',use_selection=True,export_yup=True,export_animations=False,export_lights=False,export_cameras=False,export_texcoords=True)
for o in copies:bpy.data.objects.remove(o,do_unlink=True)
for o in new:
 if o.type=='FONT' and o.parent!=mount:o.data.extrude=.001;o.data.resolution_u=5;o.data.fill_mode='BOTH'
# Keep the original portrait, fonts, date and editable lettering packed in Blender.
mat=mats[color('Portrait','725641')]
photo.data.materials.append(mat)
tex=mat.node_tree.nodes.new('ShaderNodeTexImage')
tex.image=bpy.data.images.load(str(root.parent/'public/assets/portrait.png'))
tex.image.pack()
mat.node_tree.links.new(tex.outputs[0],mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
stamp=datetime.datetime.now()
label(stamp.strftime('%d %b %Y'),1.05,3.38,4.864,chalk,.312,.013)
for i in range(4):
 for f in range(1,482,5):
  t=(f-1)*2*pi/480
  a=t+i*1.62
  down=.5+.5*cos(a*2)
  for name,rot in [('Uniform',(-.02-.05*down,0,.024*sin(a))),('Gaze',(-.36*down+.025*sin(7*a),.115*sin(3*a),.05*sin(2*a))),('Writing',(.025*sin(29*a)*down,.106*sin(9*a)*down,.011*sin(19*a)))]:
   ob=objects[name+str(i)];ob.rotation_euler=xyz(rot)
   ob.keyframe_insert(data_path='rotation_euler',frame=f)
extras=bpy.data.collections.new('06   Class and display')
scene.collection.children.link(extras)
for o in set(scene.objects)-before:
 for c in list(o.users_collection):c.objects.unlink(o)
 extras.objects.link(o)
bpy.ops.object.select_all(action='DESELECT')
scene.frame_set(1)
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Sisu Learnverse Classroom.blend'),compress=True)
prefs=bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type='OPTIX';prefs.get_devices()
for dev in prefs.devices:dev.use=dev.type=='OPTIX'
if any(dev.use for dev in prefs.devices):scene.cycles.device='GPU'
scene.cycles.samples=12
scene.render.filepath=str(out.parent/'work'/'classroom-new.png')
if not os.environ.get('SISU_SKIP_RENDER'):bpy.ops.render.render(write_still=True)
