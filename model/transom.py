"""Build the front-wall notice rail in Sisu Full Classroom.blend and export its web meshes."""
import bpy, math, os
from pathlib import Path
from mathutils import Vector
out=Path(os.environ['SISU_EXPORT'])
scene=bpy.context.scene
objects=bpy.data.objects
titles=['Why Sisu','Virtual Classroom','Practical World','Pricing','About us']
for ob in list(bpy.data.collections['07   Full class and navigation beam'].objects):
    if ob.name in titles+['Contact','Live Teacher'] or ob.name.startswith(('Classroom beam','Strap','Bolt','Pin','Paper ')):
        objects.remove(ob,do_unlink=True)
col=bpy.data.collections.new('08   Front wall  |  Notice rail')
scene.collection.children.link(col)
def add(ob):
    for c in list(ob.users_collection): c.objects.unlink(ob)
    col.objects.link(ob)
    return ob

def paint(name,hexcode,metal=0,rough=.72):
    m=bpy.data.materials.new(name)
    m.diffuse_color=tuple(((n/255+.055)/1.055)**2.4 for n in bytes.fromhex(hexcode))+(1,)
    m.use_nodes=True
    inputs=m.node_tree.nodes.get('Principled BSDF').inputs
    inputs['Base Color'].default_value=m.diffuse_color
    inputs['Metallic'].default_value=metal
    inputs['Roughness'].default_value=rough
    return m

oak=bpy.data.materials['Material_16']
walnut=paint('Walnut rebate','804828')
felt=paint('Green baize','31534b')
ivory=paint('Window paint','ffe8c4')
brass=paint('Brass studs','dd9f4c',.38,.32)
pin=paint('Oxblood enamel','9d4631',.04,.29)
ink=paint('Pen','291f2d')
def block(name,mat,x,z,y,w,h,d,r=.009):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,-y,z))
    ob=add(bpy.context.object)
    ob.name=name
    ob.dimensions=(w,d,h)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    ob.data.materials.append(mat)
    # Planar grain across the face of the timber.
    uv=ob.data.uv_layers.active.data
    for face in ob.data.polygons:
        for loop in face.loop_indices:
            v=ob.data.vertices[ob.data.loops[loop].vertex_index].co
            uv[loop].uv=(.5+(v.x/w if abs(face.normal.x)<.5 else v.y/d),.5+(v.z/h if abs(face.normal.z)<.5 else v.y/d))
    bevel=ob.modifiers.new('Eased edges','BEVEL')
    bevel.width=r
    bevel.segments=3
    bevel.harden_normals=True
    return ob

def stud(name,mat,x,z,y,r):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=10,location=(x,-y,z))
    ob=add(bpy.context.object)
    ob.name=name
    ob.scale=(r,r*.64,r)
    ob.data.materials.append(mat)
    for f in ob.data.polygons:f.use_smooth=True

# Centre the rail over the chalkboard and finish it at the two corbels.
cz=6.303
block('Wall plate',walnut,0,6.306,.587,7.875,.59,1.174,.012)
block('Ceiling fillet',oak,0,6.57,1.204,7.92,.079,.124,.012)
block('Lower rail',oak,0,6.036,1.202,7.92,.074,.133,.012)
block('Ogee step',walnut,0,5.988,1.19,7.866,.036,.098,.008)
block('Baize',felt,0,cz,1.178,7.06,.47,.025)
for side in (-1,1):
    block('Oak shoulder',oak,side*3.727,6.302,1.216,.412,.619,.123,.017)
    block('Mortise',walnut,side*3.727,6.302,1.277,.25,.454,.022)
    block('Tenon',oak,side*3.727,6.302,1.286,.211,.412,.033,.012)
    for z in (6.18,6.424):stud('Peg',brass,side*3.727,z,1.304,.031)
    block('Capital',oak,side*3.727,5.954,.604,.44,.082,1.215,.015)
    block('Corbel',oak,side*3.727,5.828,.34,.285,.23,.68,.021)
    block('Corbel foot',walnut,side*3.727,5.708,.19,.315,.056,.38)
    block('Knee brace',oak,side*3.727,5.80,.737,.24,.126,.676,.013).rotation_euler.x=-.36

colors=['ffdd83','acdfc9','ffa789','d6b8ed','ffe298']
widths=[1.13,1.70,1.64,.96,1.12]
gap=.088
x=-(sum(widths)+(len(widths)-1)*gap)/2
for i,(title,w,color) in enumerate(zip(titles,widths,colors)):
    tilt=[-.034,.023,-.017,.031,-.025,.03][i]
    mid=x+w/2
    z=cz+[.004,-.009,.004,-.004,.003,-.005][i]
    h=.425
    # A curved sheet with a lifted free corner, pivoting at the tack.
    verts=[];faces=[];uvs=[]
    nx=18;ny=10
    for j in range(ny+1):
        for k in range(nx+1):
            u=k/nx; v=j/ny
            corner=u if i%2==0 else 1-u
            lift=.007*(1-v)**2+.073*max(0,(corner-.72)/.28)**2*(1-v)**4
            verts.append(((u-.5)*w,-lift,(v-.5)*h-.163+lift*.29))
            uvs.append((u,v))
            a=j*(nx+1)+k
            if j and k:faces.append((a-nx-2,a-nx-1,a,a-1))
    mesh=bpy.data.meshes.new('Paper '+title)
    mesh.from_pydata(verts,[],faces)
    uv=mesh.uv_layers.new()
    for loop in mesh.loops:uv.data[loop.index].uv=uvs[loop.vertex_index]
    sheet=add(objects.new('Notice'+str(i),mesh))
    sheet.data.materials.append(paint('Stock'+str(i),color))
    sheet.location=(mid,-1.207,z+.163)
    sheet.rotation_euler.y=tilt
    sheet['width']=w
    sheet['height']=h
    sheet['caption']=title
    stud('Drawing pin',brass,mid,z+.163,1.218,.038)
    stud('Tack',pin,mid,z+.163,1.236,.032)
    d=bpy.data.curves.new(title,'FONT')
    d.body=title;d.font=bpy.data.fonts['Caveat Bold'];d.align_x='CENTER';d.align_y='CENTER'
    d.materials.append(ink)
    ob=add(objects.new(title,d))
    ob.location=(mid,-1.223,z-.028)
    ob.rotation_euler=(math.pi/2,tilt,0)
    bpy.context.view_layer.update()
    d.size=min(.251,(w-.128)/ob.dimensions.x)
    x+=w+gap

bpy.ops.object.select_all(action='DESELECT')
for ob in col.objects:
    if ob.type=='MESH':ob.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(Path(__file__).with_name('transom.glb')),
    export_format='GLB',use_selection=True,export_extras=True,export_apply=True,
    export_animations=False,export_image_format='NONE',export_yup=True)
bpy.ops.object.select_all(action='DESELECT')
bpy.context.preferences.filepaths.save_version=0
scene.frame_set(85)
bpy.ops.wm.save_as_mainfile(filepath=str(out/'Sisu Classroom - Notice Rail.blend'),compress=True)
if os.environ.get('SISU_STILL'):
    scene.camera=objects['04   Locked wide shot']
    scene.render.resolution_x=1920
    scene.render.resolution_y=1200
    scene.render.resolution_percentage=100
    pr=bpy.context.preferences.addons['cycles'].preferences
    pr.compute_device_type='OPTIX';pr.get_devices()
    for dev in pr.devices:dev.use=dev.type=='OPTIX'
    scene.cycles.device='GPU';scene.cycles.samples=18
    scene.render.filepath=str(out/'Classroom Notice Rail.png')
    bpy.ops.render.render(write_still=True)

