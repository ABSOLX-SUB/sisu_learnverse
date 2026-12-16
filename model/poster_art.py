"""Build original static school poster vignettes in Blender 5.3, using --background --factory-startup."""
import bpy, math, random, os
from mathutils import Vector as V
from math import sin,cos,pi
from pathlib import Path
out=Path(os.environ.get('SISU_EXPORT',Path(__file__).parent.parent/'public/assets'))
def add(name,data=None,p=None,xyz=(0,0,0)):
    ob=bpy.data.objects.new(name,data)
    bpy.context.scene.collection.objects.link(ob)
    ob.parent=p;ob.location=xyz
    return ob
def mat(hex,rough=.46,glow=0):
    m=bpy.data.materials.new(hex)
    m.use_nodes=True
    b=m.node_tree.nodes.get('Principled BSDF')
    col=tuple((x/255)**2.2 for x in bytes.fromhex(hex))+(1,)
    b.inputs['Base Color'].default_value=col
    b.inputs['Roughness'].default_value=rough
    b.inputs['Emission Color'].default_value=col
    b.inputs['Emission Strength'].default_value=glow
    return m
def ball(p,m,pos,r,rot=(0,0,0)):
    if m not in spheres:
        d=sphere.copy();d.materials.append(m);spheres[m]=d
    o=add('Round',spheres[m],p,pos);o.scale=(r,r,r) if isinstance(r,(float,int)) else r;o.rotation_euler=rot
    return o
def block(p,m,pos,size,r=.04):
    d=cube.copy()
    for v in d.vertices:v.co=V([a*b for a,b in zip(v.co,size)])
    d.materials.append(m)
    ob=add('Block',d,p,pos)
    b=ob.modifiers.new('Bevel','BEVEL');b.width=r;b.segments=5;b.harden_normals=True
    return ob
def line(p,m,pts,r):
    d=bpy.data.curves.new('Stroke','CURVE');d.dimensions='3D';d.resolution_u=8;d.bevel_depth=r;d.bevel_resolution=4;d.use_fill_caps=True
    s=d.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for b,pt in zip(s.bezier_points,pts):
        b.co=pt[:3];b.handle_left_type='AUTO';b.handle_right_type='AUTO';b.radius=pt[3] if len(pt)>3 else 1
    d.materials.append(m)
    return add('Stroke',d,p)
def light(xyz,target,power,size,color):
    d=bpy.data.lights.new('Softbox','AREA');d.energy=power;d.shape='DISK';d.size=size;d.color=color
    o=add('Softbox',d,None,xyz);o.rotation_euler=(V(target)-V(xyz)).to_track_quat('-Z','Y').to_euler()
def child(x,y,z,k,hair,top,angle,lean,tone,lab=False):
    skin=mat(tone,.55)
    root=add('Student',None,None,(x,y,z))
    root.scale=(k,k,k)
    shirt=white if lab else top
    ball(root,shirt,(0,.1,-.99),(.555,.365,.564))
    ball(root,skin,(0,0,-.52),(.18,.176,.24))
    ball(root,top,(0,.012,-.52),(.295,.216,.104))
    if lab:
        block(root,top,(0,-.237,-.9),(.22,.049,.55))
        for s in [-1,1]:
            block(root,white,(s*.17,-.24,-.82),(.155,.096,.599)).rotation_euler.y=s*.31
    head=add('Smile',None,root,(0,-.10,0));head.rotation_euler=(.125,lean,angle)
    ball(head,skin,(0,0,.065),(.653,.602,.65))
    ball(head,skin,(0,-.114,-.127),(.562,.478,.437))
    for s in [-1,1]:
        ball(head,skin,(s*.612,-.044,-.052),(.132,.099,.171))
        ball(head,rose,(s*.638,-.117,-.049),(.069,.037,.088))
        # Eyes with a domed cornea and two catchlights
        eye=add('Eye',None,head,(s*.237,-.52,.016));eye.rotation_euler.z=s*.28
        ball(eye,white,(0,0,0),(.158,.082,.18))
        dx=-s*.021+angle*.08
        ball(eye,iris,(dx,-.059,-.018),(.11,.045,.129))
        ball(eye,black,(dx,-.087,-.011),(.081,.031,.102))
        ball(eye,spark,(dx-.035,-.113,.043),.028)
        ball(eye,spark,(dx+.042,-.113,-.042),.013)
        line(eye,dark,[(s*-.14,-.009,.064,.22),(0,-.029,.169,1),(s*.114,-.023,.119,.77),(s*.165,-.021,.037,.16)],.018)
        line(head,dark,[(s*.112,-.568,.265,.44),(s*.235,-.532,.298,1),(s*.401,-.426,.254,.14)],.033)
        for j in range(3):ball(head,rose,(s*(.327+.031*j),-.504+.021*j,-.164+.022*(j%2)),.011)
    ball(head,skin,(0,-.586,-.131),(.069,.057,.055))
    line(head,lip,[(-.198,-.511,-.24,.16),(-.103,-.539,-.293,.74),(0,-.549,-.316,1),(.121,-.532,-.286,.77),(.19,-.515,-.239,.16)],.037)
    line(head,white,[(-.112,-.55,-.282,.15),(0,-.567,-.295,1),(.11,-.549,-.282,.14)],.017)
    ball(head,dark,(0,.125,.282),(.69,.581,.53))
    for s in [-1,1]:
        ball(head,dark,(s*.545,-.039,.324),(.165,.281,.343),(0,-s*.15,-s*.23))
    if hair=='bun':
        ball(head,dark,(-.43,.337,.742),(.342,.327,.308))
        for s in [-1,1]:
            for j in range(5):
                line(head,locks[j%2],[(s*.09,-.474,.535,.38),(s*.337,-.406,.634-j*.04,1),(s*.555,-.269,.463-j*.047,.74),(s*.601,-.18,.14,.1)],.117)
        ball(head,top,(-.50,-.387,.494),(.066,.077,.14),(0,.62,0))
    elif hair=='curly':
        for j in range(44):
            a=j*2.4;b=math.sqrt((j+.3)/44)
            xx=.602*b*cos(a);yy=.571*b*sin(a)
            ball(head,locks[j%3],(xx,yy,.701-.32*b**2),.143+.064*random.random())
    else:
        for j in range(8):
            xx=(j-3.5)*.136
            line(head,locks[j%3],[(xx+.09,.32,.506,.44),(xx+.056,-.022,.74-xx*xx,.98),(xx-.05,-.416,.599-.51*xx**2,.97),(xx-.156,-.474+xx*xx*.45,.389-.23*xx**2,.16)],.153)
    if lab:
        for s in [-1,1]:
            frame=add('Lab goggles',None,head,(s*.258,-.641,.012));frame.rotation_euler.z=s*.212
            line(frame,teal,[(.235*cos(a*pi/12),0,.208*sin(a*pi/12)) for a in range(25)],.026)
            line(head,teal,[(s*.482,-.593,.045),(s*.608,-.331,.111),(s*.653,-.065,.089)],.026)
        line(head,teal,[(-.051,-.687,.041),(0,-.7,.051),(.051,-.687,.041)],.023)
    if hair=='wave' and not lab:
        line(head,purple,[(.723*cos(a*pi/20),-.025,.093+.808*sin(a*pi/20)) for a in range(21)],.053)
        for s in [-1,1]:
            ball(head,dark,(s*.688,-.07,.026),(.126,.19,.226))
            ball(head,purple,(s*.757,-.08,.026),(.11,.177,.208))
    for s in [-1,1]:
        line(root,shirt,[(s*.284,.055,-.722),(s*.49,-.078,-.846),(s*.57,-.243,-1.15),(s*.39,-.544,-1.209)],.17)
        ball(root,skin,(s*.329,-.611,-1.206),(.174,.161,.118))
        for j in range(4):
            ball(root,skin,(s*(.255+.053*j),-.746,-1.238),(.036,.091,.061),(.33,0,0))
for lab in [True,False]:
    random.seed(23)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene
    bpy.ops.mesh.primitive_uv_sphere_add(segments=36,ring_count=24)
    sphere=bpy.context.object.data
    for f in sphere.polygons:f.use_smooth=True
    bpy.data.objects.remove(bpy.context.object,do_unlink=True)
    spheres={}
    bpy.ops.mesh.primitive_cube_add(size=1);cube=bpy.context.object.data
    bpy.data.objects.remove(bpy.context.object,do_unlink=True)
    white=mat('fffaf2');dark=mat('291b23');black=mat('130e17',.22);iris=mat('613018',.24)
    rose=mat('b56035');lip=mat('76252b')
    locks=[mat(t,.38) for t in ['301b20','392226','29191b']]
    gold=mat('ffb329');teal=mat('0a8388');purple=mat('8956cb');coral=mat('f36137');spark=mat('fffdf1',.2,2.6)
    wood=mat('d6874b')
    if lab:
        child(-.84,.03,1.48,1.09,'bun',gold,.32,.102,'bd6d40',True)
        child(.844,.03,1.415,1.035,'curly',coral,-.364,-.122,'d68450',True)
    else:
        child(-1.176,.056,1.295,.89,'curly',gold,.464,.19,'a65636')
        child(1.177,.035,1.295,.88,'bun',teal,-.454,-.18,'c06c42')
        child(0,.535,1.585,.924,'wave',coral,0,.028,'da8852')
    block(None,wood,(0,-.274,.03),(4.472,1.57,.163),.078)
    if lab:
        # Prismatic Light Lab crystal on its stand
        block(None,dark,(0,-.821,.18),(.88,.44,.119),.055)
        block(None,gold,(0,-.821,.265),(.728,.382,.067),.033)
        d=bpy.data.meshes.new('Crystal')
        d.from_pydata([(0,-.788,1.057),(0,-.788,.31)]+[(.361*cos(i*pi/2),-.788+.293*sin(i*pi/2),.667) for i in range(4)],[],[(0,i+2,2+(i+1)%4) for i in range(4)]+[(1,2+(i+1)%4,i+2) for i in range(4)])
        for color in ['6466dc','5234a6','bca1ff','8c5bff','652ea5','b28cf7','834ce7','562bb6']:d.materials.append(mat(color,.24,.52))
        for i,f in enumerate(d.polygons):f.material_index=i
        add('Crystal',d).rotation_euler.z=.216
        line(None,spark,[(-1.92,-.849,.669),(-.169,-.849,.669)],.021)
        for i,col in enumerate(['f63857','ff9130','ffdf32','45eabc','4787fd','b568ff']):
            line(None,mat(col,.5,1.31),[(.304,-.812,.669+(2.5-i)*.009),(2.106,-.966,.727+(2.5-i)*.168)],.021)
        block(None,teal,(-1.884,-.754,.408),(.415,.415,.583),.092)
        ball(None,spark,(-1.696,-.808,.665),.084)
    else:
        block(None,mat('7352ad'),(0,-.804,.171),(1.72,.503,.111),.045)
        block(None,mat('b598db'),(0,-.877,.558),(1.68,.112,.86),.055).rotation_euler.x=.143
        for j,(x,k) in enumerate([(-1.598,.88),(1.587,.839),(-1.647,.808)]):
            z=.176+.14*(j//2)
            block(None,[teal,coral,gold][j],(x,-.809,z),(k,.482,.128),.022)
            block(None,white,(x,-.826,z),(k-.061,.456,.081),.015)
        logo=bpy.data.curves.new('Sisu','FONT');logo.body='S';logo.align_x='CENTER';logo.align_y='CENTER';logo.size=.352;logo.extrude=.012;logo.materials.append(white)
        add('Logo',logo,None,(0,-.958,.558)).rotation_euler=(pi/2+.143,.09,0)
    sc.world=bpy.data.worlds.new('Studio');sc.world.color=(.295,.264,.268)
    light((-3,-4,5),(0,0,1),500,4.2,(1,.88,.77))
    light((3,-4,1.9),(0,0,1),280,4,(.75,.84,1))
    light((2,2,4.6),(0,0,1),670,3,(1,.751,.436))
    light((0,-1.24,1.45),(0,0,1.22),9,1,(.76,.88,1))
    cam=add('Camera',bpy.data.cameras.new('Camera'),None,(0,-12,3.379))
    sc.camera=cam;cam.rotation_euler=(V((0,0,1.205))-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.type='ORTHO';cam.data.ortho_scale=4.98
    sc.render.engine='CYCLES';sc.render.film_transparent=True
    sc.cycles.samples=24;sc.cycles.use_denoising=True;sc.cycles.max_bounces=4
    try:
        prefs=bpy.context.preferences.addons['cycles'].preferences
        prefs.compute_device_type='OPTIX';prefs.get_devices()
        for dev in prefs.devices:dev.use=dev.type=='OPTIX'
        if any(dev.use for dev in prefs.devices):sc.cycles.device='GPU'
    except Exception:pass
    sc.view_settings.look='AgX - Medium High Contrast'
    sc.render.resolution_x=1080;sc.render.resolution_y=660;sc.render.resolution_percentage=100
    sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'
    name='practical' if lab else 'classroom'
    sc.render.filepath=str(out/(name+'.png'))
    bpy.ops.render.render(write_still=True)

