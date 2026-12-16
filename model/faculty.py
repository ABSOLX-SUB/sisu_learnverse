"""Build the standing faculty, expression keys, and transparent profile portraits.
Run with Blender in background mode. Uses the original classroom sculpt.
"""
import sys, random
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from teacher import *
from expressions import *
from wardrobe import sweep, neckline
out=root.parent/'public'/'assets'
# Style, complexion, hair, jacket, trim, undershirt, face width, glasses
looks=[
 ('waves','ce7e51','331d16','cc986a','f0c698','fff9ea',.96,True),
 ('rose','c27750','39221d','cb5482','b84973','ed7f9a',.92,True),
 ('curls','955037','21191c','232838','49546b','2a2f41',1.05,False),
 ('sand','df9769','76432a','b79582','a58575','edd8bf',.935,True),
 ('suit','c47a50','211c20','1d2844','2a3856','fffcf3',.98,True),
 ('bob','b5654b','301c21','934666','e9bb86','ffedd2',.95,False),
 ('silver','c98963','928781','749aca','577eae','83a9d7',1.04,True),
 ('braid','84412b','1d1618','ad412c','fbc878','c86e38',.92,False),
 ('crop','83432b','19161c','296250','549281','f2edde',1.01,False),
 ('ringlets','dc966d','542720','683797','ad87d8','f7ece4',.92,True)]
def locks(style):
 loft(hair,[(2.70,.25,.15,-.24),(2.94,.48,.25,-.21),(3.18,.512,.34,-.13),(3.37,.486,.486,-.012),(3.56,.338,.35,-.023),(3.66,.035,.07,-.013)],40,3)
 for s in [-1,1]:
  tube(hair,[(s*.461,2.87,.129),(s*.465,3.105,.155),(s*.422,3.32,.143),(s*.25,3.42,.226)],[.015,.062,.105,.124],14,4)
 if style in ['curls','ringlets']:
  for i in range(36):
   a=2*pi*i/12+.14*(i//12)
   d=[.415,.34,.19][i//12]
   x,y,z=sin(a)*d,3.365+.12*(i//12)+random.uniform(-.064,.052),cos(a)*d
   r=random.uniform(.109,.152)
   ball(random.choice([hair,lock,dark]),(x,y,z),(r,r*.92,r),16,11)
   if z>0:
    for h in [0,.047]:
     tube(lock,[(x+r*cos(b),y+h+.74*r*sin(b),z+.65*r) for b in [0,.8,1.7,2.5,3.25,4.3]],[.003,.015,.022,.023,.016,.003],8,2)
  if style=='ringlets':
   for s in [-1,1]:
    for i in range(13):
     ball([lock,hair,dark][i%3],(s*(.459+.064*sin(i*3)),3.21-i*.073,.018+.15*sin(i*4)),.134+.026*cos(i),16,11)
 elif style=='crop':
  for k in range(8):
   z=.37-k*.066
   tube(hair if k%2 else lock,[(-.46,3.25,z*.44),(-.28,3.385+k*.02,z),(.05,3.392+k*.024,z+.036),(.335,3.37+k*.022,z),(.456,3.25,z*.4)],[.02,.077,.09,.078,.02])
 else:
  for s in [-1,1]:
   for i in range(6):
    a=i*.057
    tube(hair if i%3 else lock,[(.078,3.399+a*.56,.36-a*.69),(s*.17,3.414+a*.55,.421-a),(s*.39,3.325+a*.68,.291-a),(s*.474,3.105+a*.79,.113-a),(s*.435,2.968+a,-.112-a)],[.053,.089,.085,.069,.011],14,4)
 if style in ['bun','long','bob','braid']:
  for side in [-1,1]:
   for j in range(5):
    q=j*.011
    tube(lock,[(.065,3.397+q,.423),(.2*side,3.38+q,.49-q*.6),(.384*side,3.302+q,.371),(.48*side,3.14+q,.2)],[.001,.009,.007,.001],7)
  tube(hair,[(-.338,3.355,.364),(-.421,3.204,.291),(-.426,3.036,.26),(-.389,2.935,.282)],[.032,.023,.012,.001])
 if style=='bun':
  for n in range(6):
   y=3.45+.022*n
   tube(hair if n%2 else lock,[(-.308,y-.026,.318),(-.165,y,.419-.011*n),(.019,y+.014,.427-.012*n),(.23,y-.02,.364-.008*n),(.35,y-.065,.268)],[.005,.032,.037,.034,.002],11,3)
  ball(hair,(0,3.593,-.245),(.312,.276,.34),26,16)
  for i in range(6):
   x=i*.086-.209
   tube(lock,[(x,3.649,.02),(x,3.80-x*x,-.078),(x,3.85-x*x*1.24,-.257)],[.008,.026,.016])
 if style in ['long','bob','braid']:
  length=1.72 if style=='long' else 2.47
  for s in [-1,1]:
   for i in range(4):
    z=.05-i*.133
    tube(hair if i%2 else lock,[(s*.406,3.282,z),(s*.455,3,z),(s*.46,2.68,z),(s*.484,length+.18,z+.106),(s*.376,length+i*.044,z+.128)],[.088,.123,.133,.115,.026],14,5)
  if style=='braid':
   for i in range(10):
    ball(hair if i%2 else lock,(-.423+.04*sin(5*i),2.5-i*.106,.186+min(.23,.064*i)),(.132-.004*i,.14,.121))
   ball(gold,(-.44,1.47,.416),(.084,.04,.092))
   ball(hair,(-.44,1.398,.415),(.058,.101,.071))
def suit(style):
 sari=style in ['bun','braid']
 group('Body')
 loft(skin,[(2.03,.2,.189,.02),(2.22,.169,.16,.035),(2.38,.154,.16,.041),(2.59,.199,.191,.04)])
 loft(shirt,[(.62,.47,.316,0),(1.1,.439,.292,.013),(1.56,.425,.302,.028),(1.96,.515,.307,.007),(2.088,.486,.249,0),(2.18,.347,.202,.015),(2.217,.16,.145,.008)])
 if style in ('rose','sand','suit','silver'):
  neckline(style)
 elif not sari:
  loft(tee,[(.624,.194,.106,.226),(1.32,.176,.131,.213),(1.938,.21,.15,.178),(2.099,.222,.123,.165),(2.17,.215,.067,.12)])
  tube(tee,[(-.215,2.16,.175),(-.129,2.086,.263),(0,2.066,.307),(.13,2.086,.263),(.215,2.16,.175)],.023)
  for s in [-1,1]:
   line=[(s*x,y,z) for x,y,z in [(.207,2.19,.153),(.215,2.079,.24),(.176,1.944,.308),(.146,1.688,.337),(.153,1.338,.334),(.17,.672,.318)]]
   tube(shirt,line,[.063,.069,.056,.047,.045,.053],14)
   tube(fold,[(x-s*.029,y,z+.034) for x,y,z in line],.007,8)
   panel(fold,[(s*x,y,z) for x,y,z in [(.192,2.267,.121),(.308,2.192,.192),(.371,2.033,.281),(.251,2.068,.326),(.137,1.939,.366),(.171,2.109,.301)]],.036)
  for y in [.85,1.097,1.339,1.581,1.823]:
   ball(gold,(.16,y,.382),(.018,.018,.009),12,8)
  panel(fold,[(.237,1.91,.295),(.386,1.91,.232),(.394,1.753,.229),(.312,1.719,.259),(.238,1.755,.3)])
 else:
  for j in range(13):
   a=j*.043
   tube(fold if j in [1,11] else tee if j in [0,2,9,10,12] else shirt,[(.24+a*.48,2.187-a*.22,.015),(.239+a*.48,2.127-a*.3,.214),(.169+a*.48,2.04-a*.53,.304),(-.165+a*.59,1.779-a*.813,.356),(-.437+a*.127,1.62-a*1.27,.17)],[.043,.055,.057,.062,.048],12,4)
  tube(gold,[(-.19,2.201,.095),(-.136,2.128,.208),(0,2.055,.326),(.137,2.128,.208),(.19,2.201,.095)],.009)
  ball(gold,(.333,1.99,.35),.048)
 for s in [-1,1]:
  tube(jeans,[(s*.211,.564,.012),(s*.23,.284,.013),(s*.246,-.85,.053),(s*.231,-1.769,.02)],[.239,.223,.178,.148],20)
  ball(dark,(s*.23,-1.87,.112),(.159,.114,.281))
  ball(sole,(s*.23,-1.923,.112),(.163,.061,.29))
  group('ArmL' if s<0 else 'ArmR',(s*.508,1.966,.013))
  tube(shirt,[(s*.348,2.006,.012),(s*.486,1.971,.02),(s*.564,1.81,.054),(s*.616,1.423,.093),(s*.615,1.296,.129),(s*.597,1.19,.16)],[.144,.166,.15,.127,.139,.122],20,4)
  tube(fold,[(s*.615,1.299,.131),(s*.607,1.233,.154),(s*.589,1.16,.173)],[.14,.144,.126],20)
  tube(skin,[(s*.598,1.21,.166),(s*.582,1.074,.21),(s*.55,.767,.255),(s*.539,.668,.262)],[.111,.117,.078,.074],18)
  ball(skin,(s*.538,.584,.259),(.081,.135,.096))
  tube(skin,[(s*.535,.625,.301),(s*.498,.568,.36),(s*.462,.523,.36)],[.052,.038,.021])
  for k in range(4):
   z=.192+k*.043
   tube(skin,[(s*.553,.556,z),(s*.546,.451,z),(s*.518,.38+.023*abs(k-2),z-.012)],[.032,.029,.018])
 if sari:
  group('Skirt')
  loft(shirt,[(-1.808,.523,.372,-.002),(-.11,.487,.351,.006),(.702,.49,.32,.01),(1.03,.445,.302,.018)])
  loft(fold,[(-1.79,.529,.379,-.002),(-1.712,.528,.38,-.002)])
def rgb(hexcode):
 return [((v/255+.055)/1.055)**2.4 for v in bytes.fromhex(hexcode)]
color('Silk','bf3342',.39)
color('Button','294675')
color('Wire','674737',.35,.38)
color('Graphite','3a3640',.33,.27)
color('Ocean','306477',.24)
color('SeaGlass','66abb5',.27)
color('Tongue','bb555a')
color('LowerLip','bf5f56')
color('IrisLight','b37639',.48)
for mat in [hair,lock,light,dark,skin,blush,lip,'LowerLip',pupil,brown]:
 node=mats[mat].node_tree.nodes.get('Principled BSDF')
 node.inputs['Specular IOR Level'].default_value=.21
 node.inputs['Roughness'].default_value=.56 if mat in [hair,lock,dark,light] else .49

for i,(style,skinHex,hairHex,coat,trim,top,width,glasses) in enumerate(looks):
 random.seed(i)
 parts.clear()
 sculpt(i)
 if style in ('rose','sand','suit','silver'):
  sweep(style)
 elif style=='waves':
  swept()
  for j in range(16):
   k=j/16
   path=[(.207,3.39+.044*k,.519),(.038,3.477+.086*k,.593-.033*k),(-.209,3.435+.155*k,.574-.041*k),(-.395,3.39+.16*k,.452-.025*k),(-.493,3.293+.088*k,.238)]
   tube([lock,light,hair,hair][j%4],path,[.001,.005,.008,.006,.001],6,4)
  if style=='waves':
   for j in range(4):
    q=j*.036
    tube(hair if j%2 else lock,[(.154-q,3.461+q,.506),(.015-q,3.45+q,.563),(-.023-q,3.354+q,.554),(-.09-q,3.292+q,.512),(-.161-q,3.327+q,.496)],[.028,.043,.031,.013,.001],10,5)
 else:locks(style)
 bearded=style in ['waves','curls']
 if bearded:
  group('Beard',(0,2.5,.045),'Head')
  beard_base()
  group('Moustache',(0,2.5,.045),'Head')
  moustache()
  for side in [-1,1]:
   for j in range(13):
    q=j*.003
    tube(hair if j%3 else lock,[(side*.006,2.74+q*.5,.568),(side*.081,2.716+q,.573),(side*.151,2.689+q,.546),(side*(.185+q),2.627+q,.51)],[.002,.004,.005,.001],6,3)
 group('Accessories',(0,2.5,.045),'Head')
 if glasses:glasses_frame(i)
 if i%2:
  for s in [-1,1]:
   ball(gold,(s*.515,2.775,.092),.032)
   ball(white,(s*.52,2.733,.092),(.03,.046,.029))
 for side in [-1,1]: brows(side)
 eyes(i)
 shapes=expression_shapes(bearded)
 suit(style)
 objects=assemble()
 rig_faces(objects,shapes,bearded)
 objects['Head'].scale=(width*.88,.88,.89)
 objects['Head'].location.z-=.032
 if style=='suit':objects['Head'].scale.z=.94

 pal={skin:skinHex,hair:hairHex,shirt:coat,fold:trim,tee:top}
 replacement={}
 for name,factor in [(skin,1),(blush,.68),(ear,.32),(lip,.31),('LowerLip',.36),(hair,1),(lock,1.52),(light,2.29),(dark,.6),(shirt,1),(fold,1),(tee,1)]:
  mat=mats[name].copy()
  code=pal.get(name,skinHex if name in [blush,ear,lip] else hairHex)
  rgba=[v*factor for v in rgb(code)]
  if name==lip:rgba=[.26 if i%2 else .136,.035,.032]
  if name=='LowerLip':rgba=[.376 if i%2 else .225,.069,.061]
  if style=='silver' and name in (light,lock):rgba=[v*(1.45 if name==light else 1.19) for v in rgb(hairHex)]
  mat.diffuse_color=(*rgba,1)
  mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=(*rgba,1)
  replacement[mats[name]]=mat
 # Tint the face without changing the arms and neck.
 complexion=replacement[mats[skin]].copy()
 nodes=complexion.node_tree.nodes
 # Bake the base tint into the vertex colours for identical GLB and Cycles shading.
 mesh=objects['Head'].data
 shades=mesh.color_attributes['Complexion'].data
 indices={j for poly in mesh.polygons if poly.material_index==0 for j in poly.vertices}
 for j in indices:
  shades[j].color=tuple(x*y for x,y in zip(shades[j].color,complexion.diffuse_color))
 tintNode=nodes.new('ShaderNodeVertexColor')
 tintNode.layer_name='Complexion'
 complexion.node_tree.links.new(tintNode.outputs[0],nodes.get('Principled BSDF').inputs['Base Color'])
 g=bpy.data.objects.new('Faculty'+str(i),None)
 scene.collection.objects.link(g)
 g.location.x=(i-4.5)*2
 for name,o in objects.items():
  o.name=name+str(i)
  if not o.parent:o.parent=g
  for slot in o.material_slots:
   if name=='Head' and slot.material==mats[skin]:slot.material=complexion
   elif slot.material in replacement:slot.material=replacement[slot.material]
bpy.ops.export_scene.gltf(filepath=str(out/'faculty.glb'),export_format='GLB',export_yup=True,export_animations=False,export_cameras=False,export_lights=False,export_texcoords=False,export_morph=True,export_morph_normal=False,export_vertex_color='ACTIVE')
def aim(o,p):o.rotation_euler=(V(xyz(p))-o.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=xyz((0,2.85,5.8)))
cam=bpy.context.object
scene.camera=cam
cam.data.type='ORTHO'
cam.data.ortho_scale=1.94
scene.view_settings.view_transform='AgX'
scene.view_settings.look='AgX - Medium High Contrast'
scene.render.resolution_x=336
scene.render.resolution_y=336
scene.render.film_transparent=True
scene.cycles.samples=9
scene.cycles.use_denoising=True
scene.render.image_settings.file_format='PNG'
scene.render.image_settings.color_mode='RGBA'
scene.world.color=(.47,.43,.4)
lights=[]
for loc,energy,size in [((-3,6,4),570,4),((3,5,-2),620,3),((2,3,4),145,3)]:
 bpy.ops.object.light_add(type='AREA',location=xyz(loc))
 lamp=bpy.context.object;lamp.data.energy=energy;lamp.data.shape='DISK';lamp.data.size=size;aim(lamp,(0,2,0))
 lights.append((lamp,loc[0]))
for i in range(10):
 x=(i-4.5)*2
 cam.location.x=x+.51
 aim(cam,(x,2.787,.075))
 for lamp,dx in lights:lamp.location.x=x+dx
 scene.render.filepath=str(out/('mentor'+str(i)+'.png'))
 bpy.ops.render.render(write_still=True)
cam.location.x=0
cam.location.z=1
cam.location.y=-12
cam.rotation_euler=(pi/2,0,0)
cam.data.ortho_scale=21
scene.render.resolution_x=2400
scene.render.resolution_y=780
for lamp,x in lights:lamp.location.x=x
# The GLB remains neutral. In the editable file each teacher performs their
# introduction in turn. All audio is packed so this file can travel alone.
import json
clips=json.loads((root.parent/'src'/'voices.json').read_text('utf-8-sig'))
import subprocess
tracks=json.loads(subprocess.check_output(['node',str(root/'bake.mjs')]))
cast=['Kavin','Anjali','Ravi','Maya','Dilan','Nimali','Arun','Shalini','Malik','Tara']
scene.render.resolution_x=1080
scene.render.resolution_y=1300
scene.render.film_transparent=True
scene.render.filepath='//audition-'
scene.render.use_sequencer=False
scene.sync_mode='AUDIO_SYNC'
scene.use_audio=True
editor=scene.sequence_editor_create()
frame=1
for i,name in enumerate(cast):
 x=(i-4.5)*2
 camdata=bpy.data.cameras.new(name)
 camdata.type='ORTHO'
 camdata.ortho_scale=2.47
 shot=bpy.data.objects.new(name+' portrait',camdata)
 shot.location=xyz((x,2.68,7))
 shot.rotation_euler=(pi/2,0,0)
 scene.collection.objects.link(shot)
 scene.timeline_markers.new(name,frame=frame).camera=shot
 if not i:scene.camera=shot
 clip=clips['intro'+str(i)]
 start=frame+6
 sound=editor.strips.new_sound(name,str(root.parent/'public'/clip['src']),1,start)
 end=sound.frame_final_end
 assert end-start > clip['marks'][-1][0]*scene.render.fps/1000, name+' speech exceeds the audio file'
 for lamp,dx in lights:
  lamp.location.x=x+dx
  for f in (frame,end+2):lamp.keyframe_insert(data_path='location',frame=f)
 def target(part): return bpy.data.objects.get(part+str(i))
 head=target('Head')
 keyed=[target(part).data.shape_keys.key_blocks for part in ['Lips','Head','Lids','Beard'] if target(part)]
 for f in range(frame,end+2):
  motion=tracks[i][f-frame]
  for keys in keyed:
   for key in list(keys)[1:]:
    key.value=motion['values'][key.name]
    key.keyframe_insert(data_path='value',frame=f)
  head.rotation_euler=xyz((motion['pitch'],motion['yaw'],motion['roll']))
  head.keyframe_insert(data_path='rotation_euler',frame=f)
  for part,prop in [('BrowL','left'),('BrowR','right'),('Gaze','gaze')]:
   ob=target(part)
   if part=='Gaze':ob.location.x=motion[prop]
   else:ob.location.z=.653+motion[prop]
   ob.keyframe_insert(data_path='location',frame=f)
 frame=end+3
scene.frame_end=frame-1
scene.frame_set(1)
for screen in bpy.data.screens:
 for area in screen.areas:
  if area.type=='VIEW_3D':
   view=area.spaces.active
   view.overlay.show_overlays=False
   view.shading.color_type='MATERIAL'
   view.shading.show_cavity=True
   view.region_3d.view_perspective='CAMERA'
bpy.ops.file.pack_all()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Sisu Faculty.blend'),compress=True)
