"""Render the eight subject covers with Blender --background --factory-startup."""
from pathlib import Path
source=Path(__file__).with_name('poster_art.py').read_text('utf-8-sig')
exec(source[:source.index('def child')])
def panel(p,m,pos,size,r=.045,rot=(0,0,0)):
    obj=block(p,m,pos,size,r);obj.rotation_euler=rot
    return obj
def disk(p,m,pos,r,d,rot=(0,0,0),top=1):
    bpy.ops.mesh.primitive_cone_add(vertices=64,radius1=r,radius2=r*top,depth=d)
    ob=bpy.context.object;ob.parent=p;ob.location=pos;ob.rotation_euler=rot;ob.data.materials.append(m)
    b=ob.modifiers.new('Soft edges','BEVEL');b.width=.035;b.segments=4;b.harden_normals=True
def text(p,m,string,pos,size):
    t=bpy.data.curves.new('Lettering','FONT');t.body=string;t.align_x='CENTER';t.align_y='CENTER'
    t.size=size;t.extrude=.056;t.bevel_depth=.012;t.materials.append(m)
    add('Raised type',t,p,pos).rotation_euler.x=pi/2
for name in ['chemistry','physics','maths','biology','science','engineering','it','agriculture']:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene
    bpy.ops.mesh.primitive_uv_sphere_add(segments=36,ring_count=24)
    sphere=bpy.context.object.data
    for f in sphere.polygons:f.use_smooth=True
    bpy.data.objects.remove(bpy.context.object,do_unlink=True)
    spheres={}
    bpy.ops.mesh.primitive_cube_add(size=1);cube=bpy.context.object.data
    bpy.data.objects.remove(bpy.context.object,do_unlink=True)
    white,navy,violet,red,blue,mint,green,gold,orange,steel=[mat(h,.32) for h in ['fff7e7','26234d','7951d6','f54333','2168eb','20c6a9','138255','ffb619','ff7420','9cb4ce']]
    root=add('Miniature')
    if name=='chemistry':
        pts=[(-.44,0,-.27),(.4,0,.31),(-1.21,0,.31),(-.39,-.46,-.96),(.48,0,1.08),(1.18,-.15,-.17),(1.87,0,.23)]
        for a,b in [(0,1),(0,2),(0,3),(1,4),(1,5),(5,6)]:
            line(root,white,[pts[a],pts[b]],.107)
        for pos,m,r in zip(pts,[violet,navy,red,white,white,red,white],[.46,.43,.39,.27,.25,.38,.23]):ball(root,m,pos,r)
        root.location.x=-.14;root.rotation_euler.z=-.25
    if name=='physics':
        root.rotation_euler=(.14,.67,-.3)
        line(root,red,[(-.72,0,.5),(-.72,0,-.32),(0,0,-1.04),(.72,0,-.32),(.72,0,.5)],.285)
        for s in [-1,1]:
            disk(root,white,(s*.72,0,.72),.29,.52)
            disk(root,blue if s==1 else red,(s*.72,0,.99),.29,.06)
        text(root,navy,'N',(-.72,-.297,.7),.37)
        text(root,navy,'S',(.72,-.297,.7),.37)
    if name=='maths':
        root.rotation_euler=(.05,-.26,-.32)
        panel(root,navy,(-.44,0,0),(1.4,.42,2.12),.17)
        panel(root,mint,(-.44,-.22,.63),(1.15,.09,.49),.066)
        text(root,navy,'3.14',(-.29,-.27,.63),.36)
        for i in range(9):
            panel(root,white if i%3!=2 else orange,(-.84+i%3*.4,-.258,.105-i//3*.398),(.304,.145,.283),.063)
        text(root,violet,'+',(.94,0,.53),1.2)
        text(root,orange,'=',(.97,0,-.53),1.12)
    if name=='biology':
        root.rotation_euler=(0,.78,-.08)
        for i in range(15):
            a=i*.42
            p=(.48*cos(a),.48*sin(a),-1.49+i*.213)
            q=(-p[0],-p[1],p[2])
            line(root,white if i%2 else gold,[p,q],.056)
        for s,m in [(-1,mint),(1,violet)]:
            ps=[(s*.48*cos(i*.42),s*.48*sin(i*.42),-1.49+i*.213) for i in range(15)]
            line(root,m,ps,.139)
            for i in [0,-1]:ball(root,m,ps[i],.139)
    if name=='science':
        root.rotation_euler.z=.36
        disk(root,navy,(0,0,-.97),.68,.18)
        disk(root,steel,(0,0,-.53),.14,.87)
        frame=add('Panel',None,root,(0,0,.1));frame.rotation_euler.x=-.48
        panel(frame,white,(0,0,0),(2.38,.19,1.53),.085)
        for x in range(5):
            for y in range(3):panel(frame,blue if (x+y)%2 else navy,((x-2)*.45,-.106,(y-1)*.46),(.421,.065,.424),.04)
        ball(root,gold,(-.9,.47,.81),.49)
        for i in range(6):
            a=i*.58
            panel(root,orange,(-.9+.71*cos(a),.47,.81+.71*sin(a)),(.235,.09,.09),.043,(0,-a,0))
        root.location.z=-.12
    if name=='engineering':
        for x,z,r,m,tilt in [(-.56,.215,.8,blue,.21),(.87,-.37,.52,orange,-.065)]:
            g=add('Cog',None,root,(x,0,z));g.rotation_euler.z=tilt
            disk(g,m,(0,0,0),r,.39,(pi/2,0,0))
            for i in range(10):
                a=i*pi/5+.24
                panel(g,m,(r*cos(a),0,r*sin(a)),(.52*r,.38,.343*r),.052,(0,-a,0))
            disk(g,white,(0,-.2,0),.56*r,.122,(pi/2,0,0))
            disk(g,navy,(0,-.253,0),.31*r,.15,(pi/2,0,0))
        root.rotation_euler.y=.21
    if name=='it':
        root.rotation_euler=(.14,-.08,-.34)
        panel(root,violet,(0,.01,.19),(2.52,.23,1.75),.11)
        panel(root,navy,(0,-.11,.19),(2.34,.08,1.58),.072)
        text(root,mint,'</>',(0,-.169,.16),.85)
        panel(root,steel,(0,-.79,-.68),(2.58,1.55,.156),.072)
        for i in range(33):panel(root,navy,((i%11-5)*.201,-.39-i//11*.19,-.58),(.159,.142,.044),.018)
        panel(root,white,(0,-1.19,-.592),(.84,.36,.031),.012)
    if name=='agriculture':
        disk(root,orange,(0,0,-.65),.48,.85,top=1.38)
        disk(root,red,(0,0,-.27),.727,.207)
        disk(root,navy,(0,0,-.17),.622,.06)
        line(root,green,[(0,0,-.15),(.03,0,.36),(-.29,0,.78)],.06)
        for x,z,ang,m in [(-.51,.71,.53,green),(.55,.55,-.6,mint),(-.39,.16,.21,mint)]:
            ball(root,m,(x,0,z),(.626,.131,.272),(0,ang,.14))
            line(root,green if m==mint else mint,[(x-.44*cos(ang),-.11,z+.44*sin(ang)),(x,-.14,z),(x+.44*cos(ang),-.11,z-.44*sin(ang))],.014)
    sc.world=bpy.data.worlds.new('Studio');sc.world.color=(.35,.34,.4)
    light((-3,-4,5),(0,0,0),455,3.8,(1,.89,.78))
    light((3,-4,1.9),(0,0,0),225,4,(.76,.84,1))
    light((2,2,4.6),(0,0,0),660,3,(1,.83,.56))
    cam=add('Camera',bpy.data.cameras.new('Camera'),None,(0,-12,3.3))
    sc.camera=cam;cam.rotation_euler=(-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.type='ORTHO';cam.data.ortho_scale=4.5
    sc.render.engine='CYCLES';sc.render.film_transparent=True
    sc.cycles.samples=12;sc.cycles.use_denoising=True;sc.cycles.max_bounces=3
    prefs=bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type='OPTIX';prefs.get_devices()
    for dev in prefs.devices:dev.use=dev.type=='OPTIX'
    if any(dev.use for dev in prefs.devices):sc.cycles.device='GPU'
    sc.view_settings.look='AgX - Medium High Contrast'
    sc.render.resolution_x=512;sc.render.resolution_y=360;sc.render.resolution_percentage=100
    sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'
    sc.render.filepath=str(out/(name+'.png'))
    bpy.ops.render.render(write_still=True)

