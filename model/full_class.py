"""Run on the previous Sisu Learnverse Classroom.blend in Blender 5.3."""
import bpy, os, math
from pathlib import Path
from mathutils import Vector as V
out=Path(os.environ['SISU_EXPORT'])
sc=bpy.context.scene
sc.frame_set(1)
O=bpy.data.objects
col=bpy.data.collections.new('07   Full class and navigation beam')
sc.collection.children.link(col)
for row,order in enumerate([[3,2,1,0],[2,3,0,1]],1):
 for j,i in enumerate(order):
  desk=O['Desk and chair.%03d'%(3*j+row)]
  for ob in list(desk.children):
   if ob.dimensions.x<.89 and min((ob.matrix_world@V(c)).z for c in ob.bound_box)>1.08:
    bpy.data.objects.remove(ob,do_unlink=True)
  seat=4*row+j
  def copyrig(src,parent=None):
   o=src.copy();col.objects.link(o)
   o.name=src.name[:-1]+str(seat);o.parent=parent
   o.animation_data_clear()
   for child in src.children:copyrig(child,o)
   return o
  body=copyrig(O['Student'+str(i)])
  body.location=desk.location+V((0,-.973,0));body.rotation_euler.z=(j-1.5)*.052
  O['Gaze'+str(seat)].scale*=[.95,.98,.96,1.02,1.025,.957,.955,1.015][seat-4]
  for f in range(1,482,5):
   a=(f-1)*math.pi/240+j*1.62+row*.67
   down=.5+.5*math.cos(a*2)
   for name,(x,y,z) in [('Uniform',(-.02-.05*down,0,.024*math.sin(a))),('Gaze',(-.36*down+.025*math.sin(7*a),.115*math.sin(3*a),.05*math.sin(2*a))),('Writing',(.025*math.sin(29*a)*down,.106*math.sin(9*a)*down,.011*math.sin(19*a)))]:
    ob=O[name+str(seat)];ob.rotation_euler=(x,-z,y)
    ob.keyframe_insert(data_path='rotation_euler',frame=f)
for n in ['Joinery.001','Joinery.002']:
 o=O[n];o.location.y=-10.85;o.scale.y*=1.55
for n in ['Windows','Windows.001']:
 for ob in list(O[n].children):
  if ob.name.startswith('Landscape'):continue
  copy=ob.copy();col.objects.link(copy)
  copy.matrix_world=ob.matrix_world.copy()
  copy.matrix_world.translation+=V((0,-15.9,0))
def mat(hexcode):
 m=bpy.data.materials.new(hexcode);m.diffuse_color=tuple((c/255)**2.2 for c in bytes.fromhex(hexcode))+(1,)
 m.use_nodes=True
 m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=m.diffuse_color
 return m
wood=bpy.data.materials['Material_16']
iron=mat('3c3434');brass=mat('c6914d');ink=mat('302434')
def block(name,p,d,paint,bevel,tilt=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=p)
 o=bpy.context.object;o.name=name;o.dimensions=d
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 o.rotation_euler.y=tilt;o.data.materials.append(paint)
 b=o.modifiers.new('Rounded edges','BEVEL');b.width=bevel;b.segments=3
 for c in list(o.users_collection):c.objects.unlink(o)
 col.objects.link(o)
block('Classroom beam',(0,-.203,6.38),(8.02,.33,.496),wood,.027)
for side in [-1,1]:
 block('Strap',(side*3.865,-.203,6.38),(.167,.37,.52),iron,.012)
 for y in [-.145,.145]:
  block('Bolt',(side*3.865,-.402,6.38+y),(.067,.034,.067),brass,.017)
x=-3.471
for j,(name,color,w) in enumerate(zip(['Why Sisu','Virtual Classroom','Practical World','Pricing','About us'],['ffdf95','bfe1d4','ffc0a7','d8c9eb','f9e2a4'],[1.13,1.70,1.64,.96,1.12])):
 tilt=[-.037,.025,-.016,.035,-.03,.027][j]
 mid=x+w/2
 block('Paper '+name,(mid,-.388,6.38),(w,.016,.47),mat(color),.006,tilt)
 block('Pin',(mid,-.417,6.573),(.05,.041,.05),brass,.018)
 d=bpy.data.curves.new(name,'FONT');d.body=name;d.font=bpy.data.fonts['Caveat Bold']
 d.align_x='CENTER';d.align_y='CENTER';d.materials.append(ink)
 o=bpy.data.objects.new(name,d);col.objects.link(o);o.location=(mid,-.413,6.355)
 o.rotation_euler=(math.pi/2,tilt,0)
 bpy.context.view_layer.update();d.size*=min((w-.184)/o.dimensions.x,.235/o.dimensions.y)
 x+=w+.098
cam=O['04   Locked wide shot'].copy();cam.data=cam.data.copy()
col.objects.link(cam);cam.name='05   Globe to full classroom';cam.animation_data_clear();cam.data.animation_data_clear()
for f,p,target,lens in [(1,(-1.364,-4.84,3.232),(-2.61,-.468,2.76),31.6),(12,(-1.364,-4.84,3.232),(-2.61,-.468,2.76),31.6),(38,(-.25,-11.1,3.99),(-.33,0,2.59),28.8),(69,(0,-17.75,4.4),(0,0,2.05),20.8),(102,(0,-17.75,4.4),(0,0,2.05),20.8)]:
 cam.location=p;cam.rotation_euler=(V(target)-V(p)).to_track_quat('-Z','Y').to_euler();cam.data.lens=lens
 cam.keyframe_insert(data_path='location',frame=f);cam.keyframe_insert(data_path='rotation_euler',frame=f);cam.data.keyframe_insert(data_path='lens',frame=f)
sc.camera=cam
sc.frame_end=102;sc.frame_set(85)
for marker in list(sc.timeline_markers):sc.timeline_markers.remove(marker)
for f,name in [(1,'Globe'),(12,'Pull back'),(69,'Full class'),(102,'Cut to products')]:sc.timeline_markers.new(name,frame=f)
bpy.ops.object.select_all(action='DESELECT')
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Sisu Full Classroom.blend'),compress=True)
pr=bpy.context.preferences.addons['cycles'].preferences;pr.compute_device_type='OPTIX';pr.get_devices()
for dev in pr.devices:dev.use=dev.type=='OPTIX'
sc.cycles.device='GPU';sc.cycles.samples=10
sc.render.filepath=str(out/'Sisu Full Classroom.png')
if not os.environ.get('SISU_SKIP_RENDER'):bpy.ops.render.render(write_still=True)
