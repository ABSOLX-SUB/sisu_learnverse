"""Run with Blender in background. Build the mobile mesh and matching no-WebGL views."""
import bpy, random, math
from math import pi, sin, cos
from pathlib import Path
from mathutils import Vector, Euler
root = Path(__file__).resolve().parents[1]
out = root / 'public' / 'et'
out.mkdir(exist_ok=True)
project = root / 'engineering'
project.mkdir(exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
random.seed(155)
mat = bpy.data.materials.new('Campus paint')
mat.use_nodes = True
nodes = mat.node_tree.nodes
paint = nodes.new('ShaderNodeVertexColor')
paint.layer_name = 'Color'
mat.node_tree.links.new(paint.outputs[0], nodes.get('Principled BSDF').inputs['Base Color'])
nodes.get('Principled BSDF').inputs['Roughness'].default_value = .88
white, ink, teal, sun, blue, red, steel, wood = 'fff8dd','263650','119d94','ffb42d','4983cd','ec5540','a8bdc5','9b6335'
def shape(x,y,z,w,d,h,c,n=4,t=1,r=(0,0,0)):
    base=len(verts)
    rot=Euler(r).to_matrix()
    for a,k in [(-1,1),(1,t)]:
        for j in range(n):
            ang=2*pi*(j+.5)/n
            u=k*(.70710678 if n==4 else .5)
            verts.append(rot @ Vector((u*w*cos(ang),u*d*sin(ang),a*h*.5))+Vector((x,y,z)))
    faces.extend([list(range(base+n-1,base-1,-1)),list(range(base+n,base+n*2))])
    for j in range(n):
        a,b=base+j,base+(j+1)%n
        faces.append([a,b,b+n,a+n])
    # Bake a gentle contact gradient into the mesh for both GLB and Cycles.
    rgb=tuple(int(c[i:i+2],16)/255 for i in (0,2,4))
    falloff=1-min(.17,h*.22)
    colors.extend([tuple(k*falloff for k in rgb)+(1,)]*n+[rgb+(1,)]*n)
def pole(x,y,z,w,h,c,t=1):
    shape(x,y,z,w,w,h,c,24 if w>.33 else 12,t)
def tree(x,y,s):
    pole(x,y,.35*s,.13*s,.7*s,wood)
    for j,c in enumerate(['165443','216b48','328154','55915a']):
        w=(.86-.14*j)*s
        shape(x,y,(.63+.235*j)*s,w,w,.78*s,c,9,.04,(0,0,j*.37))
def truck(x,y,c):
    shape(x,y,.25,.97,.54,.23,c)
    shape(x+.19,y,.49,.41,.5,.31,ink)
    shape(x+.19,y,.66,.46,.53,.07,c)
    shape(x-.23,y,.46,.49,.52,.28,white)
    shape(x+.49,y,.25,.02,.25,.11,ink)
    for side in (-1,1):
        shape(x+.49,y+.19*side,.29,.025,.09,.065,'fff5bd')
        shape(x+.33,y+.25*side,.49,.042,.022,.29,c)
        shape(x-.22,y+.26*side,.48,.43,.024,.044,c)
    for i in [-.31,.31]:
        shape(x+i,y,.17,.27,.27,.63,'1e242a',16,r=(pi/2,0,0))
        shape(x+i,y,.17,.14,.14,.65,steel,12,r=(pi/2,0,0))
def factory(x,y,c,h):
    shape(x,y,h/2,2,1.65,h,white)
    shape(x,y,h+.03,2.13,1.78,.16,c)
    shape(x,y,h+.16,1.83,1.52,.1,steel)
    for j in range(round(h/.55)):
        shape(x,y,h-.53-.55*j,2.07,1.72,.045,steel)
        for a in range(4):
            shape(x-.66+.44*a,y-.83,h-.34-.55*j,.37,.04,.32,'28465a')
            shape(x-.66+.44*a,y-.86,h-.27-.55*j,.37,.02,.026,'7393a2')
            shape(x+1,y-.54+.36*a,h-.34-.55*j,.04,.28,.31,'386579')
    shape(x-.34,y+.21,h+.3,.7,.65,.25,white)
    pole(x-.34,y+.21,h+.45,.48,.06,ink)
    for a in range(5):shape(x-.34,y+.05+.08*a,h+.49,.41,.026,.02,steel)
    for a in range(2):
        shape(x+.46,y-.45+a*.3,h+.26,.6,.24,.08,'53697b')
        for b in range(5):shape(x+.23+b*.115,y-.45+a*.3,h+.31,.058,.2,.03,steel)
def wheel(x,y,z,c):
    for j in range(8):
        shape(x,y,z,1.68,.32,.21,c,r=(0,j*pi/8,0))
    for rad,depth,col in [(1.44,.36,c),(.94,.4,ink),(.46,.45,white)]:
        shape(x,y,z,rad,rad,depth,col,20,r=(pi/2,0,0))
def tank(x,y,z,w,h,c):
    pole(x,y,z,w,h,c)
    for dz in [-.4,.4]:pole(x,y,z+dz*h,w+.07,.09,white)
    pole(x,y,z+h*.55,w,.14*h,white,.62)
    pole(x,y,z+h*.625,w*.57,.05,steel)
    for k in (-.22,0,.22):pole(x,y,z+k*h,w+.025,.026,steel)

zones=[]
for i,c in enumerate([sun,red,teal,blue,'7953ce','eb683b','227fc5','0a978c','6b51c8','27a6cf','eb9731','1e9bb9']):
    verts,faces,colors=[],[],[]
    shape(0,0,-.52,5.95,5.95,.64,'996741')
    shape(0,0,-.79,5.88,5.88,.24,'694537',4,.996)
    for x in range(-2,3):
        for y in range(-2,3):
            grass=random.choice(['71984e','85a957','81a654','91ac5f'])
            shape(x*1.2,y*1.2,-.14,1.19,1.19,.28,grass)
    shape(0,-2.35,.012,6,1.14,.04,'4b555e')
    shape(2.35,0,.014,1.14,6,.04,'4b555e')
    for j in range(8):
        shape(-2.7+j*.59,-1.73,.04,.57,.097,.08,'c0c6bf')
        shape(1.73,2.7-j*.59,.04,.097,.57,.08,'c0c6bf')
    for k in (-.49,.49):
        shape(-.61,-2.35+k,.037,4.7,.018,.008,white)
        shape(2.35+k,.61,.037,.018,4.7,.008,white)
    for j in range(9):
        shape(-2.76+.52*j,-2.35,.042,.29,.048,.018,white)
        shape(2.35,2.76-.52*j,.042,.048,.29,.018,white)
    for j in range(5):shape(1.55,-2.73+j*.19,.046,.38,.09,.02,white)
    shape(-.35,.42,.021,3.9,3.63,.042,'929b9c')
    for a in range(4):
        for b in range(4):
            shape(-.35+(a-1.5)*.975,.42+(b-1.5)*.9075,.055,.957,.892,.03,'d0d0c8')
    for x,y in [(-2.6,2.42),(-2.65,1.48),(-2.65,-.88),(.96,2.59)]:
        tree(x,y,random.uniform(.65,1.18))
    for x in [-1.8,-.9,.04]:
        for j in range(3):shape(x+.24*(j-1),2.6,.19,.37,.43,.42 if j==1 else .34,'518245',7,.78)
    if i%2:truck(-1.23,-2.58,c)
    if i==0:
        for x in [-1.87,-.3]:
            for y in [.5,1.65]:shape(x,y,1,.18,.18,2,white)
        for z in [.78,1.57,2.06]:shape(-1.09,1.08,z,1.94,1.54,.14,steel)
        for z in [.28,1.1]:
            for row in range(3):
                for j in range(4):
                    shape(-1.51+j*.27+.09*(row%2),.5,z+(row-1)*.16,.256,.23,.145,'ce6945' if (j+row)%3 else 'b85839')
        for j in range(5):
            shape(-1.94+.43*j,.38,2.32,.037,.037,.39,sun)
        for z in (2.36,2.5):shape(-1.08,.38,z,1.79,.039,.034,sun)
        for j in range(2):shape(.69+j*.27,1.26,1.76,.08,.22,3.5,sun)
        for j in range(10):shape(.825,1.26,.3+.31*j,.39,.12,.065,sun,r=(0,.64*(-1)**j,0))
        shape(-.2,1.26,3.34,3.9,.33,.23,sun)
        shape(.8,1.26,3,.59,.52,.42,ink)
        shape(.8,1.26,2.8,.64,.55,.07,sun)
        shape(.8,1.26,3.65,.13,.15,.54,sun)
        for x in [-1.94,1.69]:
            shape((x+.8)/2,1.26,3.68,math.hypot(x-.8,.45),.029,.029,ink,r=(0,math.atan(.45/(x-.8)),0))
        pole(-1.98,1.26,2.96,.05,.74,ink)
        shape(-1.98,1.26,2.58,.3,.22,.18,sun)
        for j in range(3):shape(-1+j*.29,-.65,.29,.26,.9,.45,'df8354')
    elif i==1:
        factory(-.94,1,c,1.2)
        shape(-.94,.14,.53,1.44,.1,1,ink)
        for j in range(7):shape(-.94,.078,.55+.082*j,1.46,.04,.07,'94a5ac')
        for x in (-1.78,-.10):shape(x,.06,.59,.11,.11,1.12,red)
        shape(-.94,.05,1.14,1.83,.17,.072,red)
        truck(-.7,-.82,red)
        shape(.9,.46,.87,.37,.58,1.6,red)
        shape(.9,.12,1,.4,.13,.53,white)
        shape(.9,.042,1.1,.32,.04,.18,ink)
        for x in (.8,.9,1):shape(x,.042,.88,.055,.04,.065,teal)
        shape(.7,.55,1.69,1.39,1.84,.055,white)
        shape(.7,.55,1.78,1.45,1.9,.15,red)
    elif i==2:
        for x,col,h in [(-1.43,teal,2.3),(-.29,sun,1.8),(.8,red,1.32)]:
            tank(x,.83,h/2,1,h,col)
            pole(x,.83,h+.26,.4,.25,ink)
        for j in range(3):
            shape(-.49,-.8,.25+.21*j,2.16,.47,.19,blue)
    elif i==3:
        shape(-.45,.57,1.25,3,1.46,2.4,white)
        shape(-.72,-.19,1.36,2.04,.13,1.58,ink)
        for j in range(21):
            shape(-1.63+j*.09,-.28,1.35+.49*sin(j*.51),.095,.07,.13,'58efb8')
        for z in [.65,1.35,2.05]:shape(.69,-.22,z,.39,.39,.27,c,12,r=(pi/2,0,0))
        for x in [-1.4,-.64,.12]:pole(x,-.95,.25,.31,.4,sun)
    elif i==4:
        factory(-1.08,.68,c,1.21)
        for x,y in [(.95,-.65),(.95,1.62)]:
            pole(x,y,1.36,.22,2.72,wood)
            for z in [2.12,2.56]:
                shape(x,y,z,1.14,.13,.12,ink)
                for dx in [-.43,.43]:
                    pole(x+dx,y,z+.12,.1,.21,sun)
                    shape(x+dx,.49,z+.18,.035,2.33,.035,ink)
    elif i==5:
        factory(-.99,1.15,c,1.62)
        for x in [-1.5,-.68]:
            pole(x,1.62,2.26,.4,2,red,.8)
            for z in [2.65,3.05]:pole(x,1.62,z,.39,.2,white)
        wheel(.33,-.29,.97,sun)
    elif i==6:
        for x,y in [(-1.51,1),(.61,1.3)]:
            pole(x,y,1.32,.27,2.65,white,.53)
            for j in range(3):
                a=j*2*pi/3
                shape(x+.65*sin(a),y-.16,2.61+.65*cos(a),.17,.12,1.22,white,4,.31,(0,a,0))
            shape(x,y-.21,2.61,.36,.36,.49,blue,10,r=(pi/2,0,0))
        for j in range(5):
            x=-1.58+.56*j
            shape(x,-.71,.42,.55,1.16,.12,steel,r=(.32,0,0))
            shape(x,-.73,.48,.51,1.12,.02,'264c81',r=(.32,0,0))
            for k in range(-2,3):shape(x,-.74+.18*k,.494+.06*k,.51,.015,.012,'7199bb',r=(.32,0,0))
            pole(x,-.38,.24,.09,.48,steel)
    elif i==7:
        shape(-.33,.45,.24,3.33,3.12,.35,teal)
        for x in [-1.4,-.35,.65]:
            for y in [-.42,.36]:pole(x,y,1,.54,1.25,blue if x<0 else red)
            for y in [-.42,.36]:pole(x,y,1.66,.48,.09,steel)
            shape(x,1.3,.62,.7,.32,.42,sun)
    elif i==8:
        shape(-.32,.5,.25,3.12,3.13,.37,c)
        shape(-.3,.5,1,2,2,1.1,ink)
        shape(-.3,.5,1.61,1.5,1.5,.18,steel)
        for j in range(6):
            for k in [-1,1]:
                shape(-.3+1.24*k,-.3+j*.32,.64,.6,.14,.39,sun)
                shape(-1.1+j*.32,.5+1.24*k,.64,.14,.6,.39,sun)
        pole(-.78,.06,1.73,.24,.08,white)
    elif i==9:
        tank(-1.27,1,1,1.44,1.9,blue)
        pole(.62,.96,.75,.54,1.38,teal)
        shape(-.34,.96,1.44,2,.5,.49,teal)
        shape(.55,-.08,.52,.61,.61,2.12,teal,12,r=(pi/2,0,0))
        wheel(-.54,-.59,1,red)
    elif i==10:
        for x,y,h in [(-1.35,1.31,2.8),(.23,1.31,1.94)]:
            shape(x,y,h/2,2,2,h,'71945e',7,.03)
            shape(x,y,.85*h,.65,.65,.34*h,white,7,.03)
        for j in range(3):
            a=2*pi*j/3
            shape(.4+.36*sin(a),-.55-.36*cos(a),.91,.12,.12,1.91,sun,r=(-.4*cos(a),-.4*sin(a),0))
        pole(.4,-.55,1.79,.67,.22,sun)
        shape(.4,-.55,2.07,.49,.97,.48,ink)
        pole(-1.7,-.78,.87,.11,1.7,white)
        for j in range(5):pole(-1.7,-.78,.25+j*.31,.12,.13,red)
    else:
        shape(-.33,.42,.09,3.78,3.45,.18,'58bdde')
        for x in [-1.14,.23]:
            for y in [-.06,1.36]:pole(x,y,.94,.17,1.9,white)
        tank(-.45,.65,2.21,2.22,1.62,blue)
        for x in (.01,.55):pole(x,-.49,.98,.06,1.68,sun)
        for j in range(5):shape(.28,-.49,.43+j*.29,.54,.07,.06,sun)
    mesh=bpy.data.meshes.new('Island')
    mesh.from_pydata(verts,[],faces)
    attr=mesh.color_attributes.new(name='Color',type='BYTE_COLOR',domain='POINT')
    for v,col in zip(attr.data,colors):v.color_srgb=col
    mesh.materials.append(mat)
    ob=bpy.data.objects.new('Zone'+str(i),mesh)
    scene.collection.objects.link(ob)
    ob.location=((i%4-1.5)*6,(1-i//4)*6,0)
    zones.append(ob)
bpy.ops.export_scene.gltf(filepath=str(project/'campus.glb'),export_format='GLB',export_lights=False,export_cameras=False,export_animations=False,export_vertex_color='ACTIVE',export_materials='EXPORT')
scene.render.engine='CYCLES'
scene.cycles.samples=12
scene.cycles.use_denoising=True
scene.render.film_transparent=True
scene.render.image_settings.file_format='WEBP'
scene.render.image_settings.quality=91
scene.view_settings.view_transform='Standard'
scene.world=bpy.data.worlds.new('Sky')
scene.world.color=(.50,.60,.74)
bpy.ops.object.light_add(type='SUN',location=(3,-6,10))
bpy.context.object.rotation_euler=(.64,-.39,-.29)
bpy.context.object.data.energy=2.55
bpy.context.object.data.color=(1,.94,.84)
bpy.context.object.data.angle=.23
bpy.ops.object.camera_add()
cam=scene.camera=bpy.context.object
cam.data.type='ORTHO'
cam.rotation_euler=(math.radians(50),0,pi/4)
def render(name,w,h,size,target):
    cam.location=Vector(target)+cam.rotation_euler.to_matrix() @ Vector((0,0,45))
    cam.data.ortho_scale=size
    scene.render.resolution_x=w
    scene.render.resolution_y=h
    scene.render.resolution_percentage=100
    scene.render.filepath=str(out/(name+'.webp'))
    bpy.ops.render.render(write_still=True)
render('map',1600,1100,32,(0,0,.9))
for i,zone in enumerate(zones):
    for ob in zones:ob.hide_render=ob!=zone
    render('zone'+str(i),960,768,9.6,zone.location+Vector((0,0,.6)))
