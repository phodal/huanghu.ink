// Mercator bounds are shared with the SVG. Oblique projection keeps north up.
export async function reliefMap(base,coverURL,heightURL){
 const load=async url=>{const i=new Image();i.fetchPriority='low';i.src=url;await i.decode();return i}
 const [land,dem,shade]=await Promise.all([load(coverURL),load(heightURL),load(base.querySelector('image').getAttribute('href'))])
 const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2',{alpha:false,antialias:true})
 if(!gl)throw Error('WebGL unavailable')
 canvas.id='earth';canvas.setAttribute('aria-hidden','true')
 const program=gl.createProgram()
 function shader(kind,source){
  const code=gl.createShader(kind)
  gl.shaderSource(code,'#version 300 es\nprecision highp float;\n'+source)
  gl.compileShader(code)
  if(!gl.getShaderParameter(code,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(code))
  gl.attachShader(program,code);gl.deleteShader(code)
 }
 shader(gl.VERTEX_SHADER,`
 uniform vec4 bounds;
 uniform vec2 grid;
 uniform float lift;
 uniform sampler2D heights;
 out vec2 uv;
 out float alt;
 void main(){
   float width=grid.x+1.;
   vec2 q=vec2(mod(float(gl_VertexID),width),floor(float(gl_VertexID)/width))/grid;
   q.y*=1.+lift*.52;
   uv=bounds.xy+q*bounds.zw;
   float h=textureLod(heights,uv,0.).r;
   alt=h*h;
   gl_Position=vec4(2.*q.x-1.,1.-2.*q.y+lift*alt,0.6-q.y,1.);
 }`)
 shader(gl.FRAGMENT_SHADER,`
 uniform sampler2D atlas;
 uniform sampler2D heights;
 in vec2 uv;
 in float alt;
 out vec4 rgba;
 void main(){
   vec3 c=texture(atlas,uv).rgb;
   if(c.b>c.r+.048) {
     rgba=vec4(c,1.);return;
   }
   float cover=clamp((c.g-c.r)*6.+.27,0.,1.);
   float humid=smoothstep(.03,.15,c.g-c.b);
   float green=smoothstep(.035,.27,cover)*humid;
   vec3 dry=c*vec3(1.,.941,.847);
   vec3 lush=c*mix(vec3(.86,.90,.72),vec3(.36,.66,.55),clamp(cover+.22,0.,1.));
   vec3 col=mix(dry,lush,green);
   col=mix(col,c*vec3(.98,.99,1.),smoothstep(.49,.94,alt));
   vec2 d=1./vec2(textureSize(heights,0));
   vec2 diff=vec2(texture(heights,uv+vec2(d.x,0)).r-texture(heights,uv-vec2(d.x,0)).r,
                  texture(heights,uv+vec2(0,d.y)).r-texture(heights,uv-vec2(0,d.y)).r);
   float light=dot(normalize(vec3(diff*5.,1.)),normalize(vec3(.84,.45,.72)));
   col*=.76+.41*light;
   rgba=vec4(mix(col,vec3(.97,.954,.86),.09),1.);
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const uni=name=>gl.getUniformLocation(program,name)
 function texture(name,unit,src){
  gl.activeTexture(gl.TEXTURE0+unit)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.uniform1i(uni(name),unit)
 }
 texture('heights',0,dem)
 const sheet=document.createElement('canvas'),g=sheet.getContext('2d')
 sheet.width=dem.width;sheet.height=dem.height;g.drawImage(dem,0,0)
 const heights=g.getImageData(0,0,sheet.width,sheet.height).data
 const width=gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096?3584:1792
 sheet.width=width;sheet.height=width*5/7
 const px=width/78.75
 g.setTransform(px,0,0,px,-67.5*px,56.25*px)
 const path=name=>new Path2D(base.querySelector('.'+name).getAttribute('d'))
 g.fillStyle='#76a9c3';g.fillRect(67.5,-56.25,78.75,56.25)
 const coast=path('land0')
 g.save();g.strokeStyle='#9dced4';g.shadowColor='#a3e4e0';g.shadowBlur=px*.72;g.lineWidth=.115;g.stroke(coast);g.restore()
 g.save();g.clip(coast)
 g.drawImage(land,67.5,-56.25,78.75,56.25)
 g.globalCompositeOperation='multiply';g.globalAlpha=.68
 g.drawImage(shade,67.5,-56.25,78.75,56.25)
 g.restore()
 g.fillStyle='#649fb6';g.fill(path('lakes0'))
 for(const [i,size] of [.061,.033,.02].entries()){
  g.lineWidth=size;g.strokeStyle=['#548da9','#6d9eaf','#88abb0'][i];g.stroke(path('rivers10'+i))
 }
 texture('atlas',1,sheet)
 sheet.width=0
 const nx=innerWidth<800?300:620,ny=innerWidth<800?420:350
 const indices=new Uint32Array(nx*ny*6)
 for(let y=0,k=0;y<ny;y++)for(let x=0;x<nx;x++){
  const a=y*(nx+1)+x,b=a+nx+1
  indices[k++]=a;indices[k++]=b;indices[k++]=a+1
  indices[k++]=b;indices[k++]=b+1;indices[k++]=a+1
 }
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW)
 gl.uniform2f(uni('grid'),nx,ny)
 gl.enable(gl.DEPTH_TEST)
 const bounds=uni('bounds'),lift=uni('lift')
 let rise=0
 function paint(w,h,x,y,scale,k){
  const dpr=Math.min(devicePixelRatio,2,Math.sqrt(3500000/(w*h)))
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
   gl.viewport(0,0,canvas.width,canvas.height)
  }
  rise=Math.min(scale*2.45,h*.18)*k
  gl.uniform4f(bounds,(x-67.5)/78.75,(56.25-y)/56.25,w/scale/78.75,h/scale/56.25)
  gl.uniform1f(lift,2*rise/h)
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_INT,0)
 }
 function offset(x,y){
  const col=Math.floor((x-67.5)*dem.width/78.75),row=Math.floor((56.25-y)*dem.height/56.25)
  const z=heights[4*(row*dem.width+col)]/255
  return z*z*rise
 }
 return {canvas,paint,offset}
}
