import * as T from 'three';

export const cutTime = 320;

export function digitalCut(renderer) {
  const scene = new T.Scene();
  const camera = new T.Camera();
  const uniforms = {
    frame: { value: null },
    phase: { value: 0 },
  };
  const material = new T.ShaderMaterial({
    uniforms,
    depthWrite: false,
    depthTest: false,
    vertexShader: `
      varying vec2 pos;
      void main(){
        pos=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,
    fragmentShader: `
      varying vec2 pos;
      uniform sampler2D frame;
      uniform float phase;

      float hash(vec2 key){
        vec3 p=fract(key.xyx*vec3(.1031,.1030,.0973));
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      void main(){
        float t=phase;
        float tick=floor(t*8.);
        float y=1.-pos.y;
        float ramp=(.24+.76*smoothstep(.0,.4,t));
        // Coarse horizontal tears, with a narrow red/blue fringe at each edge.
        float band=hash(vec2(floor(y*38.),tick));
        float shift=(step(.79,band)*(band-.89)*.49
          + (hash(vec2(floor(y*145.),tick))-.5)*.007)*ramp;
        vec2 p=vec2(fract(pos.x+shift),pos.y);
        vec2 split=vec2(.002*ramp+abs(shift)*.19,0.);
        vec3 color=vec3(texture2D(frame,p+split).r,texture2D(frame,p).g,texture2D(frame,p-split).b);
        // Brief signal break, retaining the original light and classroom colours.
        color*=1.-.11*ramp*mod(floor(gl_FragCoord.y*.5),2.);
        color+=.065*ramp*(hash(vec2(floor(y*480.),tick))-.5);
        color*=1.-.75*smoothstep(.62,1.,t);
        gl_FragColor=vec4(color,1.);
      }`,
  });
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  scene.add(quad);
  function draw(elapsed) {
    const { width, height } = renderer.domElement;
    uniforms.frame.value ??= new T.FramebufferTexture(width, height);
    uniforms.phase.value = elapsed / cutTime;
    // The framebuffer is already display encoded. Copy it only while the glitch is visible.
    renderer.copyFramebufferToTexture(uniforms.frame.value);
    renderer.render(scene, camera);
  }
  function reset() {
    uniforms.frame.value?.dispose();
    uniforms.frame.value = null;
  }
  return { draw, reset };
}
