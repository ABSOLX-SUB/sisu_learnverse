extends Node3D

# The web shell owns the accessible controls. Both pointer picking in the world
# and the HTML controls use the same mission state and score ledger.
var camera := Camera3D.new()
var zones: Array[Node3D] = []
var bridge
var receive
var current := -2
var mode := ""
var ratio := 0.0
var direction := 1.0
var reference := 1.0
var phase := 0.0
var frequency := 1.0
var orbit := 0.0
var motion := true
var drag := 0.0
var bench := Node3D.new()
var yard := Node3D.new()
var parts := []
var anchors := []
var last_projection := []
var movable: Node3D
var accent := Color("ffa731")
var ink := Color("24395a")
var sea := Color("04a8b3")
var car := Node3D.new()
var clock := 0.0

func _ready():
    Engine.max_fps = 35
    add_child(camera)
    camera.projection = Camera3D.PROJECTION_ORTHOGONAL
    var sky := Environment.new()
    sky.background_mode = Environment.BG_COLOR
    sky.background_color = Color("eaf6fa")
    sky.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
    sky.ambient_light_color = Color("f8fbff")
    sky.ambient_light_energy = 0.54
    camera.environment = sky
    var sun := DirectionalLight3D.new()
    sun.rotation_degrees = Vector3(-52,-38,0)
    sun.light_energy = 0.66
    sun.shadow_enabled = true
    sun.directional_shadow_max_distance = 58
    add_child(sun)
    var campus = preload("res://campus.glb").instantiate()
    add_child(campus)
    for i in 12:
        var island = campus.get_node("Zone"+str(i))
        zones.append(island)
        var region := StaticBody3D.new()
        var collider := CollisionShape3D.new()
        var bounds := BoxShape3D.new()
        bounds.size = Vector3(6,1.4,6)
        collider.shape = bounds
        region.add_child(collider)
        region.set_meta("island",i)
        island.add_child(region)
    add_child(bench)
    add_child(yard)
    add_child(car)
    block(car,Vector3.ZERO,Vector3(.85,.29,.44),Color("f56247"))
    block(car,Vector3(0,.21,0),Vector3(.49,.19,.41),ink)
    configure(-1,"")
    if OS.has_feature("web"):
        bridge = JavaScriptBridge.get_interface("window")
        receive = JavaScriptBridge.create_callback(_update_state)
        bridge.moveLab = receive
        emit_event("ready")
    else:
        for example in ["level","shaft","wave","meter","logic","survey","fit"]:
            configure(2,example)
        configure(-1,"")

func emit_event(action: String, value = 0):
    if bridge:
        var data = JavaScriptBridge.get_interface("JSON").parse(JSON.stringify({"et":action,"value":value}))
        bridge.sendET(data)

func _update_state(args):
    var s = JSON.parse_string(args[0])
    if typeof(s) != TYPE_DICTIONARY: return
    motion = s.motion
    ratio = clampf(s.ratio,0,1)
    reference = s.reference
    phase = s.phase
    frequency = s.frequency
    direction = s.direction
    configure(int(s.zone),s.mode)
    yard.visible = s.has("parts")
    if yard.visible:
        zones[current].visible = false
        anchors = s.anchors
        last_projection = []
        if parts != s.parts:
            parts = s.parts
            draw_yard()
    orbit += float(s.turn)

func draw_yard():
    for obj in yard.get_children():
        yard.remove_child(obj)
        obj.queue_free()
    for p in parts:
        var item = block(yard,Vector3(p[0],p[1],p[2]),Vector3(p[3],p[4],p[5]),Color(p[6]),p[7]>=0)
        if p[7]>=0:
            item.mesh.top_radius=p[3]*p[7]/2
        item.rotation.y=p[8]
        if p.size() > 9:
            item.rotation.z=p[9]

func block(host, pos, size3, color, cylinder=false):
    var item := MeshInstance3D.new()
    if cylinder:
        var drum := CylinderMesh.new()
        drum.radial_segments = 24
        drum.top_radius = size3.x/2
        drum.bottom_radius = size3.x/2
        drum.height = size3.y
        item.mesh = drum
    else:
        var box := BoxMesh.new()
        box.size = size3
        item.mesh = box
    var mat := StandardMaterial3D.new()
    mat.albedo_color = color
    item.material_override = mat
    item.position = pos
    host.add_child(item)
    return item

func configure(id: int, kind: String):
    if id == current and mode == kind: return
    current = id
    mode = kind
    orbit = 0
    for i in 12:
        zones[i].visible = id < 0 or id == i
        zones[i].position = Vector3((i%4-1.5)*6,0,(floori(i/4.0)-1)*6) if id < 0 else Vector3(0,0,-2 if kind else 0)
    car.visible = id < 0
    for obj in bench.get_children():
        bench.remove_child(obj)
        obj.queue_free()
    if kind.is_empty(): return
    bench.position = Vector3(0,0,2.72)
    block(bench,Vector3(0,-.37,0),Vector3(5.98,.88,3.7),ink)
    block(bench,Vector3(0,.09,0),Vector3(6,.16,3.75),Color("fdebc6"))
    movable = Node3D.new()
    bench.add_child(movable)
    match mode:
        "level":
            for x in [-.96,.96]:
                block(bench,Vector3(x,.28,0),Vector3(1.4,.22,1),ink,true)
                block(bench,Vector3(x+.77,1.6,.45),Vector3(.07,2.54,.08),ink)
                for i in 11:
                    block(bench,Vector3(x+.68,.39+i*.24,.45),Vector3(.24 if i%5==0 else .16,.04,.08),ink)
            block(bench,Vector3(-.96,.39+1.2*reference,0),Vector3(1.11,2.4*reference,1),accent,true)
            movable.position = Vector3(.96,.39,0)
            block(movable,Vector3(0,1.2,0),Vector3(1.11,2.4,1),sea,true)
        "shaft":
            movable.position = Vector3(0,1.74,.19)
            block(bench,Vector3(0,1.04,-.43),Vector3(.81,1.72,.58),ink)
            for i in 12:
                var tooth = block(movable,Vector3.ZERO,Vector3(2.85,.22,.43),accent)
                tooth.rotation.z = i*PI/12
            for pair in [[2.52,accent],[1.87,ink],[.64,sea]]:
                var drum = block(movable,Vector3.ZERO,Vector3(pair[0],.51+(3-pair[0])*.05,1),pair[1],true)
                drum.rotation.x = PI/2
            block(movable,Vector3(0,.64,.37),Vector3(.17,.73,.08),Color.WHITE)
        "wave","meter","logic":
            block(bench,Vector3(0,1.5,0),Vector3(5.1,2.66,.44),ink)
            for i in 11:
                block(bench,Vector3(-2.2+i*.44,1.5,.23),Vector3(.018,2.12,.02),Color("536789"))
            block(bench,Vector3(0,1.5,.24),Vector3(4.6,.04,.02),Color.WHITE)
            if mode=="meter":
                movable.position = Vector3(0,.47,.29)
                block(movable,Vector3(0,1.02,0),Vector3(.1,2.04,.12),accent)
                for i in 13:
                    var a = (i-6)*.18
                    block(bench,Vector3(2.26*sin(a),.47+2.26*cos(a),.27),Vector3(.08,.14,.055),Color.WHITE)
            elif mode=="wave":
                for i in 55:
                    var x = (i-27)*.08
                    block(bench,Vector3(x,1.5+.81*sin(3*x),.28),Vector3(.08,.12,.1),accent)
                    block(movable,Vector3(x,1.5,.37),Vector3(.08,.12,.11),Color("40edcc"))
            else:
                for i in 4:
                    block(movable,Vector3(-1.71+i*1.14,1.5,.33),Vector3(.74,.74,.26),sea)
        "survey":
            block(bench,Vector3(2,1.59,0),Vector3(.16,2.82,.18),ink)
            for i in 9:
                block(bench,Vector3(2,.39+i*.3,0),Vector3(.22,.14,.23),Color.WHITE)
            block(bench,Vector3(-2,.54,0),Vector3(.32,.8,.4),ink)
            movable.position = Vector3(-2,.94,0)
            block(movable,Vector3(2,0,0),Vector3(4.45,.075,.1),Color("f05b36"))
            block(movable,Vector3.ZERO,Vector3(1.06,.38,.44),accent)
        _:
            block(bench,Vector3(-1.34,.81,0),Vector3(2.26,1.26,1.22),sea)
            block(bench,Vector3(-.05,.59,0),Vector3(.46,.82,1.22),sea)
            block(movable,Vector3(1.32,.81,0),Vector3(2.23,1.26,1.22),accent)
            block(movable,Vector3(-.04,1.24,0),Vector3(.46,.4,1.22),accent)
            for i in 26:
                block(bench,Vector3(i*.2-2.5,.19,1.16),Vector3(.038,.04,.5 if i%5==0 else .24),ink)

func _process(delta):
    if motion: clock += delta
    var aspect = get_viewport().get_visible_rect().size.aspect()
    var mid = Vector3(0,.9,0)
    var angle = PI/4
    var pitch = deg_to_rad(40)
    var size = max(22.0,32.0/aspect)
    if current < 0:
        car.position = Vector3(fmod(clock*1.56,23)-11.5,.22,2.12)
    else:
        angle += orbit
        size = max(7.7,9.6/aspect)
        if not mode.is_empty():
            angle -= .52
            pitch = .48
            mid = Vector3(0,1.05,.83)
            size = max(9.4,11.4/aspect)
            match mode:
                "level": movable.scale.y = maxf(.001,ratio)
                "shaft": movable.rotation.z -= delta*(.23+ratio*3.5)*direction if motion else 0.0
                "wave":
                    for point in movable.get_children():
                        point.position.y = 1.5+.81*reference*sin(3*frequency*point.position.x+phase)
                "meter": movable.rotation.z = 1.08-ratio*2.16
                "logic":
                    for j in 4:
                        movable.get_child(j).material_override.albedo_color = accent if roundi(ratio*15)&(8>>j) else sea
                "survey": movable.rotation.z = deg_to_rad(55*ratio)
                _: movable.position.x = ratio*1.15
    if yard.visible:
        mid=Vector3(0,1.28,0)
        angle=.48+orbit
        pitch=.52
        size=max(6.7,8.4/aspect)
    camera.size = size
    camera.position = mid+Vector3(sin(angle)*cos(pitch),sin(pitch),cos(angle)*cos(pitch))*32
    camera.look_at(mid)
    if yard.visible and anchors.size():
        var projection := []
        for a in anchors:
            var p = camera.unproject_position(Vector3(a[0],a[1],a[2]))/get_viewport().get_visible_rect().size
            projection.append([p.x,p.y])
        if projection != last_projection:
            last_projection = projection
            emit_event("markers",projection)

func _unhandled_input(event):
    if event is InputEventMouseMotion and event.button_mask & MOUSE_BUTTON_MASK_LEFT and current >= 0:
        drag += abs(event.relative.x)
        orbit -= event.relative.x*.009
    if event is InputEventMouseButton and event.button_index==MOUSE_BUTTON_LEFT:
        if event.pressed:
            drag=0
        elif drag<7:
            if current<0:
                var pos=camera.project_ray_origin(event.position)
                var ray=PhysicsRayQueryParameters3D.create(pos,pos+camera.project_ray_normal(event.position)*80)
                var hit=get_world_3d().direct_space_state.intersect_ray(ray)
                if hit: emit_event("zone",hit.collider.get_meta("island"))
            elif yard.visible:
                emit_event("adjust",1 if event.position.x > get_viewport().get_visible_rect().size.x*.5 else -1)
            elif mode:
                emit_event("adjust",1 if event.position.x > get_viewport().get_visible_rect().size.x*.5 else -1)
            else: emit_event("start")
