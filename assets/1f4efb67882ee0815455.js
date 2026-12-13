// The same score and renderAt() drive preview, stills, MP4 and SRT.
const DongpoMovie=(()=>{
const theme=["assets/0e6a37b3bf7a832b0d0b.mp3", "assets/db2ba2c8d248ccf9fd2c.mp3", "assets/cdeb4aad676d400c4313.mp3", "assets/26ef929992f0e8ed79f6.mp3", "assets/c1a4ae6192569b7cf420.mp3", "assets/b767fcbadc899d67d442.mp3", "assets/791a150b38f8af107f27.mp3", "assets/0792bcd953f1dc8eec8f.mp3"],cue=[[1.1, 5.033, 8.395, 11.561, 15.841, 19.112], [1.1, 4.717, 8.695, 12.372, 15.687, 19.005, 23.435, 27.865], [1.1, 4.114, 7.835, 10.549, 13.307, 16.427, 19.707, 22.465, 25.841, 29.563, 31.743, 33.643, 36.042, 38.14, 42.784, 45.498, 48.815, 51.829, 55.204], [1.1, 3.38, 5.478, 8.658, 10.907, 12.657, 15.937, 18.291, 20.749, 24.216, 26.569, 29.583, 32.552, 35.161, 37.672, 40.13, 41.822, 45.648, 48.002, 50.971, 54.051, 56.3], [1.1, 4.626, 8.708, 12.385], [1.1, 4.975, 8.337, 11.306], [1.1, 4.975, 8.441, 12.721], [1.1, 5.741, 9.823, 14.203, 18.226, 21.706, 25.382, 29.256]],lengths=[25.517, 33.759, 60.795, 61.731, 18.083, 16.747, 18.058, 34.698]
const cast=[1,12,7,0,2,2,3,4,8,16,2,null,null,2,null,null,8,null,15,17,7,null,4,null,5,2,2,11,null,null,null]
const el=n=>document.getElementById('cin'+n)
const limit=t=>Math.max(0,Math.min(1,t)),ease=x=>(x=limit(x),x*x*(3-2*x)),mix=(a,b,f)=>a+(b-a)*f
const titles=['春市旧梦','雪泥鸿爪','千里共月','江流千古','橙黄橘绿','四时皆春','竹径归家','云开海阔']
const red='#993e29',ink='#233d38',paper='#f4ecda'
const image=async src=>{const im=new Image();im.src=src;await im.decode();return im}
const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const urlOf=k=>window.captureTextures?.[k]||getComputedStyle(document.documentElement).getPropertyValue('--'+k).trim().slice(4,-1).replace(/^["']|["']$/g,'')
const point=n=>[sites[n][0],-my(sites[n][1])]
const first=v=>stages[v].start
const poemText=v=>works[films[v].work][6].replaceAll('|','').match(/[^，。？！；]+[，。？！；]?/g)
// The prison, chapter title and hillside share one sequence in the film.
// Times are relative to the recorded voice, including after a seek.
const passageArt={"wutai": "assets/1b23c62ae36d275cffbc.webp", "dongpo": "assets/bca765fd689326cc69c8.webp", "brothers": "assets/ce61af4d31ebea876deb.webp", "leizhou": "assets/5081c1bb5d5da530338b.webp"}
function joinsPassage(a,b){
 if(!a||!b)return false
 if(a.kind==='place'&&a.j===25&&b.kind==='place'&&b.j===26)return true
 return (a.kind==='place'&&a.j===13&&b.kind==='chapter'&&b.v===3)||
        (a.kind==='chapter'&&a.v===3&&b.kind==='place'&&b.j===14)||
        (a.kind==='place'&&a.j===14&&b.kind==='poem'&&b.v===3)
}
function passageCuts(x){
 const at=i=>x.lead+x.body[i][0]
 return x.j===13?[at(1),at(2),at(3)-.18,at(4),x.len]:
  [0,at(1),at(2),at(3)-.92,x.len]
}
function createPassage({ctx,W,H,tall,ratio,ctxSave,rect,gradient,write,caption,springMemory}){
 const cache=new Map()
 function art(name){
  if(!cache.has(name))cache.set(name,image(passageArt[name]).catch(()=>null))
  return cache.get(name)
 }
 function load(x){
  // If a plate cannot be fetched the regular map and city still play.
  if(x.kind==='chapter'&&x.v===3)return art('dongpo')
  if(x.kind!=='place')return
  if(x.j===13)return art('wutai')
  if(x.j===14)return art('dongpo')
  if(x.j===5||x.j===25)return art('brothers')
  if(x.j===26){
   if(!cache.has('farewell'))cache.set('farewell',Promise.all([art('brothers'),art('leizhou')])
    .then(([pair,shore])=>pair&&shore?{pair,shore}:null))
   return cache.get('farewell')
  }
 }
 // Focus in plate coordinates. Hold the letter and the seeds still.
 const focus=[[.56,.57],[.58,.69],[.51,.50],[.66,.49],
              [.65,.59],[.61,.56],[.58,.55],[.60,.54]]
 function picture(im,id,u,t){
  const k=id%4,w=im.width/2,h=im.height/2,[x,y]=focus[id]
  const zoom=[1+.08*u,1.11-.09*u,1.02,1+.16*u,1.07-.07*u,1+.05*u,1,1.12-.12*u][id]
  // 4px guard band prevents the neighbouring shot bleeding across the seam.
  const sw=Math.min(w-8,(h-8)*W/H)/zoom,sh=sw*H/W
  const left=(k%2)*w+Math.max(4,Math.min(w-sw-4,w*x-sw*(tall?.5:x)))
  const top=Math.floor(k/2)*h+(h-sh)*y
  ctx.drawImage(im,left,top,sw,sh,0,0,W,H)
  // In atlas pixels, so the ink and falling crumbs follow the crop on both axes.
  ctx.save()
  ctx.scale(W/sw,H/sh)
  ctx.translate(-left,-top)
  if(id===1){
   const spread=ease(t/3.1)
   const ink=ctx.createRadialGradient(1354,382,0,1354,382,4+9*spread)
   ink.addColorStop(0,'#151415e0');ink.addColorStop(1,'#241a1200')
   ctx.translate(1354,382);ctx.scale(1,.33);ctx.translate(-1354,-382)
   ctx.fillStyle=ink;ctx.fillRect(1338,366,32,32)
  }
  if(id===6){
   for(let n=0;n<36;n++){
    const age=t-.43-3.6*(.5+.5*Math.sin(87*n))
    if(age<0||age>.66)continue
    const x=382+27*Math.cos(n*11)-age*(46+45*Math.sin(n))
    const y=800+18*Math.sin(n*9)+age*(36+70*Math.cos(n))+490*age*age
    ctx.fillStyle=n%3?'#2c1c10':'#906439'
    ctx.beginPath();ctx.arc(x,y,.55+n%5*.24,0,Math.PI*2);ctx.fill()
   }
  }
  ctx.restore()
 }
 function atmosphere(id,t){
  // Dust crosses the window beam. A few flecks of blossom drift on the hill.
  const inside=id===0||id===3
  if(!inside&&id!==4&&id!==7)return
  ctx.save()
  ctx.fillStyle=inside?'#ffedbf':'#fff7e0'
  for(let k=0;k<(inside?62:12);k++){
   const depth=.5+.5*Math.sin(7.1*k)
   const y=(k*.618+t*(inside?.021:.064)*(1+depth))%1
   const x=inside?(id===0?(tall?.03:.28)+y*.38:.63)+.15*Math.sin(k*7+t*.3):
    (1+(k*.31-t*.049)%1)%1+.036*Math.sin(12*y+k)
   ctx.globalAlpha=(inside?.36:.68)*Math.sin(Math.PI*y)*depth
   ctx.beginPath()
   const r=(.6+depth*1.5)*H/1080
   ctx.ellipse(x*W,y*H,inside?r:r*2.4,r*.7,k+t*1.5,0,Math.PI*2)
   ctx.fill()
  }
  ctx.restore()
 }
 const brothers=brotherScenes({ctx,W,H,tall,ratio,ctxSave,rect,gradient,write,springMemory})
 function shot(x,s,im,previous,next){
  if(x.kind==='place'&&[5,25,26].includes(x.j)){
   if(!brothers(x,s,im))return false
   subtitle(x,s)
   return true
  }
  const chapter=x.kind==='chapter',prison=x.j===13&&!chapter
  const cuts=chapter?[0,x.len]:passageCuts(x)
  const i=Math.min(3,cuts.findLastIndex(t=>s>=t))
  if(i<0)return false
  const id=(prison?0:4)+i
  const t=s-cuts[i],length=cuts[i+1]-cuts[i]
  // No cut or restart in the middle of the walk, even on direct seek.
  const pre=i===0&&previous?.kind==='chapter'&&previous.v===3?previous.len:0
  const post=chapter&&joinsPassage(x,next)?passageCuts(next)[1]:0
  const u=ease((t+pre)/(length+pre+post))
  picture(im,id,u,t)
  atmosphere(id,t+pre)
  if(chapter){
   const alpha=ease(s/.68)*ease((x.len-s)/.72)
   ctxSave(alpha,()=>{
    const a=tall?80:126,b=tall?345:430
    rect(gradient(0,0,tall?0:W*.55,tall?740:0,'#f6ead5ef','#f6ead500'))
    write('第四幕　'+periods[3][1],a,b-132,34,red,'Song',6)
    write(periods[3][0],a-10,b,tall?120:141,ink,'Brush',10)
    rect(red,a,b+102,74,3)
    write(titles[3],a,b+171,44,ink,'DongpoInk,Song',9)
   })
   return true
  }
  if(!prison&&i===0)ctxSave(ease(s/.48)*ease((length-t)/.56),()=>{
   const [,year,name]=stops[x.j]
   rect(gradient(0,0,0,H*.25,'#34271980','#34271900'),0,0,W,H*.25)
   ctx.shadowColor='#342719';ctx.shadowBlur=ratio*8
   write(name+'　'+year+' 年',tall?72:122,tall?176:120,tall?44:36,'#fff6df','Song',4)
  })
  subtitle(x,s)
  return true
 }
 function subtitle(x,s){
  const remaining=x.len-s-(x.hold||0)
  ctxSave(ease(s/.55)*ease(remaining/.55),()=>rect(gradient(0,H*.69,0,H,'#100f0b00','#100f0b68','#100f0b98'),0,H*.69,W,H*.31))
  const k=x.body.findLastIndex(([at])=>s>=at+x.lead)
  if(k>=(x.firstCue??0))ctxSave(ease((s-x.lead-x.body[k][0])/.16)*ease((remaining-.38)/.5),()=>{
   const text=x.body[k][1],color='#fff7e4'
   ctx.shadowColor='#100f0b';ctx.shadowBlur=ratio*8
   if(tall){ctx.translate(0,104);caption(text,color)}
   else write(text,W/2,978,44,color,'Song',3,'center')
  })
 }
 return {load,shot}
}

// Quiet, repeatable foley on the same clock as the cuts. The listening
// edition's isolated voice has no score and must stay completely dry.
function passageSound(score,channels,rate){
 if(!score.music.length)return
 function sound(start,duration,pan,sample){
  const offset=Math.round(start*rate)
  let seed=1079,low=0,mid=0
  for(let i=0;i<duration*rate&&offset+i<channels[0].length;i++){
   const t=i/rate
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   const n=seed/2147483648-1
   low+=.023*(n-low);mid+=.24*(n-mid)
   const a=sample(t,low,mid-low)*ease(t/.006)*ease((duration-t)/.09)
   channels[0][offset+i]+=a*(1-pan)
   channels[1][offset+i]+=a*(1+pan)
  }
 }
 for(const x of score.list){
  if(x.kind!=='place')continue
  if(x.j===26)farewellSound(x,sound)
  if(x.j===13){
   const [door,,letter]=passageCuts(x)
   // Wood impact followed by a short, damped cavity resonance.
   sound(x.start+door-.045,.91,-.1,(t,low,high)=>
    .17*Math.exp(-27*t)*(high+low)+Math.exp(-7*t)*(.066*Math.sin(445*t)+.034*Math.sin(792*t)))
   for(const dt of [-.14,.09])sound(x.start+letter+dt,.32,.18,(t,low,high)=>
    .057*high*Math.sin(10*t)**2)
  }
  if(x.j===14){
   const [,earth]=passageCuts(x)
   for(const dt of [-.21,.87,2.03])sound(x.start+earth+dt,.68,.08,(t,low,high)=>
    (.31*low+.069*high)*Math.exp(-6*t))
   // Bring the water in before the picture cuts to the boat.
   for(const [dt,pan] of [[-1.35,-.25],[.6,.15],[2.35,-.12]]){
    sound(x.end+dt,3.25,pan,(t,low,high)=>
     (.14*low+.024*high)*ease(t/.65)*ease((3.25-t)/2.4))
   }
  }
 }
}

// Use the full film's dialogue and scene clocks. A negative lead means
// that the edit begins partway into a source, including in dry preview.
function brothersCut(full){
 const list=[],sub=[],music=[]
 let total=0
 function take(kind,j,first=0,until,hold=0){
  const x=full.list.find(x=>x.kind===kind&&x.j===j)
  const at=i=>x.lead+x.body[i][0]
  const start=total,from=first?at(first)-(kind==='poem'?.5:.18):0
  const to=until==null?x.len:at(until)
  const lead=x.lead-from,len=to-from+hold
  total+=len
  list.push({...x,start,end:total,len,lead,firstCue:first,hold,trimEnd:until!=null})
  for(let i=first;i<(until??x.body.length);i++){
   sub.push({start:start+at(i)-from,end:Math.min(total-hold-.45,start+(x.body[i+1]?at(i+1):to)-from),text:x.body[i][1]})
  }
  if(kind==='place'&&full.music.length){
   const last=music.at(-1)
   if(last?.v===x.v&&last.end===start)last.end=total
   else music.push({v:x.v,start,end:total})
  }
 }
 take('poem',0)           // 眉山 · 不悲去国悲流年
 take('place',5,0,1)     // 郑州 · 第一次送别
 take('poem',10,12)      // 密州 · 不应有恨
 take('place',13,0,4)    // 汴京 · 诗托子由
 take('place',25,2)      // 藤州 · 路上遇见
 take('place',26,0,undefined,2.8)
 return {scope:'brothers',role:full.role,list,sub,music,total}
}
function farewellCues(x){
 const at=i=>x.lead+x.body[i][0]
 const autumn=at(1),summer=at(2)
 return {autumn,childhood:mix(autumn,summer,.54),summer,sea:summer+1.06}
}

// Brothers stay in the same left/right order in the four ink illustrations.
// Use a wider field of view on portrait screens for the two faces.
function brotherScenes({ctx,W,H,tall,ratio,ctxSave,rect,gradient,write,springMemory}){
 const shore=leizhouShore(ctx,W,H,tall)
 function pair(im,id,u){
  const w=im.width/2,h=im.height/2
  const [cx,cy]=[[.49,.4],[.516,.37],[.5,.52],[.494,.56]][id]
  const zoom=[1+.07*u,1.065-.065*u,1.13-.13*u,1+.08*u][id]
  const sw=(w-12)/zoom,sh=(h-12)/zoom
  const left=id%2*w+6+(w-12-sw)*cx,top=Math.floor(id/2)*h+6+(h-12-sh)*cy
  if(!tall){ctx.drawImage(im,left,top,sw,sh,0,0,W,H);return}
  // A horizontal picture window leaves the foreheads and joined hands intact.
  const dh=[1320,1040,1660,1210][id],dw=dh*sw/sh,y=(H-dh)*.445
  rect('#26251f')
  ctx.drawImage(im,left,top,sw,sh,W/2-dw*cx,y,dw,dh)
  rect(gradient(0,y+3,0,y+190,'#26251f','#26251f00'),0,y-2,W,192)
  rect(gradient(0,y+dh-218,0,y+dh-3,'#26251f00','#26251f'),0,y+dh-218,W,220)
 }
 function label(text,t,length){
  ctxSave(ease(t/.64)*ease((length-t)/.75),()=>{
   const y=tall?180:108
   if(!tall)rect(gradient(0,0,0,245,'#171d1ccb','#171d1c00'),0,0,W,245)
   ctx.shadowColor='#181711';ctx.shadowBlur=ratio*8
   write(text,tall?W/2:112,y,tall?44:36,'#fff5da','Song',5,tall?'center':'left')
  })
 }
 function leaves(t){
  ctx.save()
  for(let k=0;k<12;k++){
   const x=(k*.381+t*.067)%1,y=(.11+k*.623+t*.095)%1
   ctx.fillStyle=k%2?'#8a4926':'#aa6e3a'
   ctx.globalAlpha=.74*Math.sin(Math.PI*y)
   ctx.beginPath();ctx.ellipse(W*x,H*y+13*Math.sin(t*2+k),6+k%5,2.6,t+k,0,Math.PI*2);ctx.fill()
  }
  ctx.restore()
 }
 return (x,s,im)=>{
  const at=i=>x.lead+x.body[i][0]
  if(x.j===5){
   if(s>=at(1))return false
   pair(im,0,ease(s/at(1)));leaves(s)
   label('郑州　'+works[films[1].work][2]+' 年',s,at(1))
  }else if(x.j===25){
   if(s<at(2)&&x.firstCue!==2)return false
   if(s<at(3)){
    pair(im,1,ease((s-at(2))/(at(3)-at(2))))
    label('藤州　'+stops[25][1]+' 年',s-at(2),at(3)-at(2))
   }else pair(im,2,ease((s-at(3))/(x.len-at(3))))
  }else{
   const {autumn,childhood,summer,sea}=farewellCues(x)
   if(s<autumn){
    pair(im.pair,3,ease(s/autumn))
    label('雷州　'+stops[26][1]+' 年',s,autumn)
   }else if(s<childhood){
    pair(im.pair,0,1-ease((s-autumn)/(childhood-autumn)));leaves(s-autumn)
   }else if(s<summer){
    const flash=springMemory((s-childhood)/(summer-childhood))
    const zoom=tall?1:1.44
    ctx.drawImage(flash,-W*.5*(zoom-1),-H*.69*(zoom-1),W*zoom,H*zoom)
   }else if(s<sea)pair(im.pair,3,1)
   else shore(im.shore,s-sea)
  }
  return true
 }
}

// Project the boat along a receding line on the water. All geometry, wake
// and reflection use the same waterline and clock, never frame increments.
function leizhouShore(ctx,W,H,tall){
 function path(d,fill,stroke,width=1){
  const p=new Path2D(d)
  if(fill){ctx.fillStyle=fill;ctx.fill(p)}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(p)}
 }
 function boat(t){
  const dark='#312f28'
  path('M-98 -26 Q-43 -7 84 -24 L102 -33 Q93 -8 72 -1 L-65 0 Q-85 -4 -98 -26',dark)
  path('M-93 -21 Q-19 -5 95 -26 M-85 -14 Q3 -2 87 -18',null,'#ab8054',1.8)
  path('M-55 -16 Q-54 -41 -44 -42 L-6 -43 Q5 -42 7 -15Z','#75543b',dark,2)
  path('M-55 -16 Q-54 -42 -44 -42 Q-34 -40 -32 -15Z','#282925')
  for(let i=0;i<5;i++){
   const x=-44+i*9
   path('M'+x+' -42 q10 0 12 26',null,i%2?dark:'#c09761',1.6)
  }
  path('M10 -14 L6 -139 M-77 -15 L6 -131 L80 -22 M10 -94 L-53 -22',null,dark,1.15)
  path('M11 -13 L6 -139',null,dark,3)
  // Sail ribs bow slightly in the breeze, with the leech free above the deck.
  ctx.save();ctx.translate(6,-131);ctx.transform(1,0,.04*Math.sin(t*1.6),1,0,0)
  const cloth=ctx.createLinearGradient(-10,50,56,46)
  cloth.addColorStop(0,'#593f2a');cloth.addColorStop(.22,'#ae7951')
  cloth.addColorStop(.65,'#9d6035');cloth.addColorStop(1,'#513e31')
  path('M-12 5 L29 11 Q55 54 57 97 L-14 104 Q-8 55 -12 5',cloth,dark,1.6)
  path('M-11 6 L-5 8 L-2 101 L-13 103Z','#ce9e68')
  for(let i=0;i<8;i++){
   const y=6+13.8*i,edge=29+6.45*i-.35*i*i
   if(i<7){
    const shade=ctx.createLinearGradient(0,y+2,-1,y+13)
    shade.addColorStop(0,'#281c16aa');shade.addColorStop(.72,'#f0c18220');shade.addColorStop(1,'#fce2a755')
    path('M-10 '+y+' Q9 '+(y+5)+' '+edge+' '+(y+5-i*1.58)+' l1 12 Q5 '+(y+18)+' -10 '+(y+14)+'Z',shade)
   }
   path('M-14 '+y+' Q9 '+(y+5)+' '+edge+' '+(y+5-i*1.58),null,'#422e25',1.8)
  }
  path('M-3 -5 L1 111 M16 8 Q15 54 22 100 M28 10 Q36 58 40 98',null,'#443023a8',1)
  ctx.rotate(.095*Math.sin(t*4.6))
  path('M-3 0 Q-14 -8 -25 -4 T-42 -7 L-32 0 Q-15 -3 -3 4','#833b24')
  ctx.restore()
  path('M-41 -42 L-60 -17 M-35 -40 L-13 -16 M63 -21 L71 -32 L76 -22 M-63 -7 Q5 -2 76 -13',null,'#211e19',1.5)
  path('M-79 -19 L-76 -38 Q-72 -46 -67 -37 L-62 -17Z','#2e3537')
  path('M-77 -41 Q-82 -50 -75 -51 L-75 -54 L-71 -53 Q-67 -48 -71 -41Z',dark)
  path('M-78 -36 L-85 -27 L-75 -29 M-72 -34 L-63 -25 L-69 -36','#444341')
 }
 return (im,t)=>{
  const scale=H/941,view=W/scale
  const left=tall?388:(1672-view)/2
  ctx.save()
  ctx.scale(scale,scale);ctx.translate(-left,0)
  ctx.drawImage(im,0,0,1672,941)
  for(let i=0;i<250;i++){
   const x=(i*237.6)%1672,y=316+(i*44.7)%580
   if(x<600&&y>407)continue
   ctx.fillStyle=i%2?'#fff2be':'#fcd197'
   ctx.globalAlpha=(.16+.14*Math.sin(i+t*2.9))*(1-(y-316)/790)
   ctx.fillRect(x,y+Math.sin(i+t)*1.4,4+19*(.5+.5*Math.cos(i*9+t*2.3)),1.3)
  }
  const depth=1/(1+t*.115)
  const x=(tall?705:801)+(tall?265:746)*(1-depth),y=300+286*depth
  const size=(tall?.91:1.34)*depth
  ctx.translate(x,y);ctx.scale(size,size)
  ctx.globalAlpha=.62+.32*depth
  for(let i=0;i<46;i++){
   const d=(i*13.3+t*35)%244,side=i%2?1:-1
   ctx.fillStyle=i%3?'#fff2ca':'#575549'
   ctx.globalAlpha=.45*(1-d/244)
   ctx.fillRect(43-d*.89,1+d*(.21+side*.08)+3*Math.sin(i+t*4),8+13*Math.sin(i)**2,1.35)
  }
  for(let i=0;i<50;i++){
   ctx.globalAlpha=.45*(1-i/50)
   ctx.fillStyle=i%3?'#312f2a':'#914721'
   const w=i<7?109-i*8:28+18*Math.sin(i)**2
   ctx.fillRect((i<7?-4:17)-w/2+14*Math.sin(i*7+t*2.4),i*2+.3,w,1.3)
  }
  ctx.globalAlpha=.62+.32*depth
  ctx.translate(0,1.4*Math.sin(2.5*t));ctx.rotate(.017*Math.sin(t*2.2))
  boat(t)
  ctx.restore()
 }
}

function farewellSound(x,sound){
 const {childhood,summer,sea}=farewellCues(x)
 for(const start of [-.42,1.66,sea-.6,sea+1.3,sea+3.4,sea+5.5]){
  sound(x.start+start,Math.min(3.45,x.len-start),.18*Math.sin(start),(t,low,high)=>
   (.135*low+.032*high)*ease(t/.81)*ease((3.45-t)/2.46))
 }
 // Two different cadences, stopping at the cut back to the older hands.
 for(const step of [.271,.309]){
  for(let at=childhood-(step===.271?.23:.09);at<summer-.08;at+=step){
   sound(x.start+at,.14,step===.271?.12:-.12,(t,low,high)=>
    (.14*low+.037*high+.028*Math.sin(799*t))*Math.exp(-26*t))
  }
 }
}

function arrange(scope='all',role='f',withMusic=false){
 if(scope==='brothers')return brothersCut(arrange('all',role,withMusic))
 const list=[],sub=[],music=[]
 let t=0
 const add=(kind,v,j,len,lead=0,source=null,body=[])=>{
  if(online&&source)source=audioSource(source)
  const x={kind,v,j,len,lead,source,body,start:t,end:t+len}
  list.push(x)
  body.forEach(([s,text],k)=>sub.push({start:t+lead+s,end:t+lead+(body[k+1]?.[0]??(len-lead-.45)),text}))
  t+=len
 }
 function poem(v,j){
  const text=poemText(v)
  add('poem',v,j,lengths[v]+3.4,2.8,theme[v],cue[v].map((s,k)=>[s,text[k]]))
 }
 const prologue=scope==='all'||scope==='intro'
 if(prologue){
  const words=poemText(3)
  const starts=online?openingVerse.speech:cue[3].slice(0,3).map(c=>c-1.1)
  add('opening',3,14,7.78,0,online?webEdition.efVerse:media.p05.url,starts.map((c,k)=>[c,words[k]]))
 }
 for(const [v,st] of stages.entries()){
  if(scope==='p'+v){poem(v,works[films[v].work][3]);continue}
  if(scope!=='all'&&scope!=='c'+v&&scope!=='sample'&&!(scope==='intro'&&v===0))continue
  if(scope==='sample'&&v!==2&&v!==3)continue
  const start=t
  if(prologue&&v===0){
   const dedicated=online&&role==='m'
   const question=dedicated?'眉山的苏轼，是怎样成为苏东坡的？':'苏轼是怎样成了苏东坡的？'
   add('chapter',0,0,online?10:6.05,0,dedicated?webEdition.efQuestion:track('s14',role).url,[[.2,question]])
   sub.at(-1).end=start+(dedicated?3.8:3.22)
  }else if(scope!=='sample'||v===3)add('chapter',v,first(v),4.25)
  const route=scope==='intro'?[0]:scope==='sample'?(v===2?[13]:[14,15]):st.indices
  for(const j of route){
   const m=track(sid(j),role)
   add('place',v,j,m.duration+1.75,.86,m.url,captionSegments(j,role))
   if(scope!=='intro'&&works[films[v].work][3]===j)poem(v,j)
  }
  if(withMusic)music.push({start:v===0?0:start,end:t,v})
 }
 if(scope==='all'){add('ending',7,30,8.6);if(withMusic)music.at(-1).end=t}
 if(!list.length)throw Error('请选择一个章节')
 return {scope,role,list,sub,music,total:t}
}
function srt(score){
 const fmt=t=>new Date(Math.round(t*1000)).toISOString().slice(11,23).replace('.',',')
 return score.sub.map(({start,end,text},k)=>`${k+1}\n${fmt(start)} --> ${fmt(end)}\n${text}\n`).join('\n')
}
let resources
async function assets(){
 if(resources)return resources
 const geo=sheet(5000,4300),g=geo.getContext('2d')
 // The visitor may enter the cinema before the map's deferred image exists.
 const terrain=typeof webEdition==='undefined'?image($('#base image').getAttribute('href')):
  Promise.all([mapShade().decode(),refineMap()]).then(()=>mapShade())
 const [relief,portraits,more,...art]=await Promise.all([terrain,image(urlOf('people')),image(urlOf('more')),...[0,1,2,3].map(n=>image(urlOf('city'+n))),...films.map(x=>image(x.poster))])
 await Promise.all([document.fonts.load(typeof webEdition==='undefined'?'64px Brush':'64px DongpoTitle','东坡童丱東祐'),document.fonts.load('32px Song'),document.fonts.load('64px DongpoInk','大江'),document.fonts.load('64px DongpoBrush','明月')])
 g.setTransform(100,0,0,100,-8800,5300)
 g.fillStyle='#b1d1ce';g.fillRect(88,-53,50,43)
 const path=cls=>new Path2D($('#base .'+cls).getAttribute('d'))
 g.fillStyle='#f1e7cf';g.fill(path('land0'))
 g.globalCompositeOperation='multiply';g.globalAlpha=.92
 g.drawImage(relief,67.5,-56.25,78.75,56.25)
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#a6c9c4';g.fill(path('lakes0'))
 for(const [j,width] of [.057,.036,.02].entries()){g.lineWidth=width;g.strokeStyle='#709996';g.stroke(path('rivers10'+j))}


 resources={geo,portraits,more,city:art.slice(0,4),poster:art.slice(4)}
 return resources
}
function renderer(canvas,score){
 const tall=canvas.height>canvas.width,W=tall?1080:1920,H=tall?1920:1080
 const ctx=canvas.getContext('2d',{alpha:false}),ratio=canvas.width/W
 let res,frame=null,active=-1,clock=250,painted=-1,init,abort=false
 const ctxSave=(alpha,fn)=>{if(alpha<=0)return;ctx.save();ctx.globalAlpha*=limit(alpha);fn();ctx.restore()}
 function rect(color,x=0,y=0,w=W,h=H){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 function gradient(x,y,x1,y1,...colors){let g=ctx.createLinearGradient(x,y,x1,y1);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g}
 function write(s,x,y,size,color=ink,family='Song',spacing=3,align='left'){
  ctx.font=`${size}px ${family==='Brush'&&typeof webEdition!=='undefined'?'DongpoTitle,Song':family}, serif`;ctx.fillStyle=color;ctx.textAlign=align;ctx.letterSpacing=spacing+'px';ctx.textBaseline='middle';ctx.fillText(s,x,y)
 }
 function stamp(s,x,y){
  if(typeof paintStamp==='function'&&paintStamp(ctx,s,x,y))return
  ctx.fillStyle=red;ctx.beginPath();ctx.roundRect(x,y,49,88,7);ctx.fill()
  Array.from(s).forEach((c,k)=>write(c,x+25,y+25+k*37,34,paper,'Brush',0,'center'))
 }
 function mist(t,strength=1){
  ctxSave(strength,()=>{
   for(let k=0;k<7;k++){
    const x=((k*429+t*(14+3*k))%2760)-370,y=610+132*Math.sin(k*11+t*.16)
    const g=ctx.createRadialGradient(0,0,0,0,0,485)
    g.addColorStop(0,'#fff9e953');g.addColorStop(1,'#ffface00')
    ctx.save();ctx.translate(x,y);ctx.scale(1,.17+.08*Math.cos(k));rect(g,-490,-490,980,980);ctx.restore()
   }
  })
 }
 function birds(t,v){
  ctx.save();ctx.strokeStyle='#233f3db0';ctx.lineWidth=2.3;ctx.lineCap='round'
  for(let k=0;k<6;k++){
   let x=W-150-t*29+k*42,y=226+Math.sin(k*2.6)*35+12*Math.sin(.64*t+k)
   let f=Math.sin(t*4.15-k*1.4),z=8+6*Math.sin(k*3.47+v)
   ctx.beginPath();ctx.moveTo(x-1.3*z,y-z*f);ctx.quadraticCurveTo(x-.3*z,y-7,x,y);ctx.quadraticCurveTo(x+.5*z,y-6,x+z,y-z*f);ctx.stroke()
  }ctx.restore()
 }
 function geoScene(j,s,all=false){
  const prev=stops[Math.max(0,j-1)][2],dest=stops[j][2],[x,y]=point(prev),[a,b]=point(dest)
  const dx=a-x,dy=b-y,u=ease((s-.35)/4.9),z=ease(s/8)
  const sc=tall?(all?37+s*.52:Math.min(180,745/(.1+Math.abs(dx)),510/(.1+Math.abs(dy)))*(1+.08*z)):all?34+1.4*s:Math.min(131,945/(.1+Math.abs(dx)),515/(.1+Math.abs(dy)))*(1+.32*z)
  const ox=tall?540-(all?111.6:x+dx*(.5+.055*z))*sc:all?1030-112.3*sc:1285-(x+dx*(.5+.44*z))*sc
  const oy=tall?(all?1060+30.9*sc:916-(y+dy*(.5+.055*z))*sc):all?490+30.8*sc:465-(y+dy*(.5+.44*z))*sc
  ctx.drawImage(res.geo,ox+88*sc,oy-53*sc,50*sc,43*sc)
  if(tall)wash(all?680:520,all?1500:1280)
  else{
  rect(gradient(0,0,990,0,'#f8efdd','#f9f0dfe8','#fbf2e100'))
  rect(gradient(0,685,0,H,'#f6edd900','#f6edd9dc','#f6edd9'))
  }
  const pt=n=>{let [lng,lat]=point(n);return [ox+sc*lng,oy+sc*lat]}
  function line(p,q,f,clr,w){
   const [x0,y0]=pt(p),[x1,y1]=pt(q),mx=(x0+x1)/2+(y1-y0)*.126,my=(y0+y1)/2-(x1-x0)*.126
   const cx=mix(x0,mx,f),cy=mix(y0,my,f),xx=mix(cx,mix(mx,x1,f),f),yy=mix(cy,mix(my,y1,f),f)
   ctx.strokeStyle=clr;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(cx,cy,xx,yy);ctx.stroke()
   return [xx,yy]
  }
  if(all){
   for(const leg of legs)line(leg.from,leg.to,ease(s*9-leg.j+1),tones[leg.stage]+'b5',2.9)
  }else{
   line(prev,dest,u,'#fff9e0b5',10)
   const [ex,ey]=line(prev,dest,u,red,5)
   ctx.strokeStyle='#ad3c2888';ctx.lineWidth=2;ctx.beginPath();ctx.arc(ex,ey,16+5*Math.sin(s*3),0,2*Math.PI);ctx.stroke()
  }
  for(const name of new Set(all?['眉山','汴京','黄州','惠州','儋州','常州']:[prev,dest])){
   const [X,Y]=pt(name),c=name===dest||all?red:ink,r=all?7:11
   ctx.beginPath();ctx.arc(X,Y,r,0,2*Math.PI);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle=paper;ctx.lineWidth=4;ctx.stroke()
   ctxSave(1,()=>{ctx.shadowColor='#fff8e0';ctx.shadowBlur=5;write(name,X,Y+(tall?(Y>(all?1060:916)?56:-56):(Y>540?44:-43)),tall?(all?36:44):all?25:34,c,'Song',4,'center')})
  }
 }
 // The portrait composition keeps the route clear between the title and subtitles.
 function wash(top,bottom){
  rect(gradient(0,top-185,0,top+145,paper,'#f4ecdae0','#f4ecda00'),0,0,W,top+145)
  rect(gradient(0,bottom-130,0,bottom+197,'#f4ecda00','#f4ecdae0',paper),0,bottom-130,W,H-bottom+130)
 }
 function centered(text,y,size,color=ink,font='Song',spacing=3){
  const fit=Math.min(size,906/Array.from(text).length-spacing)
  write(text,W/2,y,fit,color,font,spacing,'center')
 }
 function caption(line,color=ink){
  if(line.length<=16)return centered(line,1615,52,color)
  const mid=Math.ceil(line.length/2)
  let cut=mid,best=Infinity
  for(let j=4;j<=line.length-4;j++){
   const cost=Math.abs(j-mid)+(/[，。？！、；]/.test(line[j-1])?0:line[j]==='由'?8:20)
   if(cost<best){cut=j;best=cost}
  }
  while(/[，。？！、；”》]/.test(line[cut]))cut++
  centered(line.slice(0,cut),1577,52,color)
  centered(line.slice(cut),1655,52,color)
 }
 // Request one detailed city while the route is moving. A failed request
 // keeps the existing sprite. Export already has the full texture sheets.
 let cityDetail
 function requestCity(j){
  if(window.captureTextures||typeof cityArt==='undefined'||audioTier()!=='original')return
  const name=stops[j][2],url=cityArt[name]?.large
  if(!url||cityDetail?.name===name)return
  const entry=cityDetail={name}
  image(url).then(im=>{entry.im=im}).catch(()=>{})
 }
 function cityScene(j,s){
  const n=cities.indexOf(stops[j][2]),g=Math.floor(n/6),slot=n%6,im=res.city[g],w=im.width/2,h=im.height/(g===3?2:3)
  const pad=Math.max(3,Math.round(w/200))
  const detail=cityDetail?.name===stops[j][2]&&cityDetail.im
  const drawCity=(...dest)=>detail?ctx.drawImage(detail,...dest):
   ctx.drawImage(im,slot%2*w+pad,Math.floor(slot/2)*h+pad,w-2*pad,h-2*pad,...dest)
  if(tall){
   const dw=1750+7*s,dh=dw*h/w
   drawCity(540-dw/2+48*Math.sin(s*.12),914-dh/2,dw,dh)
   wash(545,1250)
   ctx.save();ctx.translate(0,347);mist(s,.35);ctx.translate(0,104);birds(s,stops[j][0]);ctx.restore()
   return
  }
  rect(paper);const width=1710+s*8,height=width*h/w
  ctx.globalCompositeOperation='multiply'
  drawCity(1180-width*.5+30*Math.sin(.115*s),500-height*.5,width,height)
  ctx.globalCompositeOperation='source-over'
  rect(gradient(0,0,1100,0,'#f4ecda','#f4ecdae9','#f4ecda50','#f4ecda00'))
  rect(gradient(0,0,0,196,'#f4ecda','#f4ecda00'))
  rect(gradient(0,740,0,H,'#f4ecda00','#f4ecdaec',paper))
  mist(s,.35);birds(s,stops[j][0])
 }
 function place(x,s){
  const {j,v,body}=x,[,year,name,event]=stops[j],r=ease((s-4.8)/3.5)
  requestCity(j)
  if(tall)rect(paper)
  if(r<1)geoScene(j,s)
  if(r>0)ctxSave(r,()=>cityScene(j,s))
  ctxSave(ease(s/.78),()=>{
   if(tall){
    centered('第'+pad(j+1)+'站　·　'+year+' 年',165,39,red)
    centered(name,327+28*(1-ease(s/2)),164,ink,'Brush',15)
    rect(red,497,437,86,4)
    centered(event,516,52)
    const k=cast[j]
    if(k!=null)ctxSave(ease((s-6)/1.5)*ease((x.len-s-1)/1.35),()=>{
     const im=k>=12?res.more:res.portraits,cols=k>=12?3:4,w=im.width/cols,h=im.height/(k>=12?2:3),n=k%12
     const left=540-(164+Math.max(people[k][0].length*59,people[k][1].length*36))/2
     ctx.save();ctx.beginPath();ctx.arc(left+66,1397,66,0,Math.PI*2);ctx.clip()
     ctx.drawImage(im,n%cols*w,Math.floor(n/cols)*h,w,h,left,1331,132,132);ctx.restore()
     write(people[k][0],left+164,1364,56,ink,'Brush')
     write(people[k][1],left+164,1430,33,'#685642')
    })
    return
   }
   const L=146-30*(1-ease(s/2.25))
   write('第'+pad(j+1)+'站    /    '+year+' 年',L,243,30,red,'Song',4)
   write(name,L-12,373,163,ink,'Brush',11)
   rect(red,L,486,74,3)
   write(event,L,553,event.length>10?35:42,ink,'Song',3)
   const k=cast[j]
   if(k!=null)ctxSave(ease((s-6)/1.5)*ease((x.len-s-1)/1.35),()=>{
    const im=k>=12?res.more:res.portraits,cols=k>=12?3:4,w=im.width/cols,h=im.height/(k>=12?2:3),n=k%12
    ctx.save();ctx.beginPath();ctx.arc(L+63,714,62,0,Math.PI*2);ctx.clip();ctx.drawImage(im,n%cols*w,Math.floor(n/cols)*h,w,h,L,651,126,126);ctx.restore()
    write(people[k][0],L+154,693,45,ink,'Brush')
    write(people[k][1],L+154,749,26,'#6a5d4b')
   })
  })
  const c=body.findLastIndex(a=>a[0]<=s-x.lead)
  if(c>=0)ctxSave(ease((s-x.lead-body[c][0])/.18)*ease((x.len-s-.53)/.4),()=>{
   if(tall)return caption(body[c][1])
   write(body[c][1],960,939,45,'#233634','Song',4,'center')
  })
 }
 function card(x,s){
  const {v,kind}=x
  if(tall){
   rect(paper)
   if(kind==='ending'){
    geoScene(30,s,true)
    centered('一一〇一年 · 常州',189,42,red)
    centered('问汝平生功业',352,109,ink,poemFace,6)
    centered('黄州  惠州  儋州',492,109,ink,poemFace,6)
    centered('苏轼《自题金山画像》',1654,40)
   }else{
    const im=res.poster[v],w=2180+120*ease(s/x.len),h=w*im.height/im.width
    ctx.drawImage(im,(W-w)/2,1060-h/2,w,h)
    wash(685,1480)
    ctx.save();ctx.translate(0,449);mist(s,.35);birds(s,v);ctx.restore()
    ctxSave(ease(s/.85),()=>{
     centered('第'+('一二三四五六七八'[v])+'幕    '+periods[v][1],226,43,red)
     centered(periods[v][0],409,153,ink,'Brush',9)
     stamp('行記',889,357)
     centered(titles[v],591,56,ink,poemFace,10)
    })
   }
   return
  }
  if(kind==='ending'){
   geoScene(30,s,true)
   rect(gradient(0,0,1150,0,paper,'#f4ecdae0','#f4ecda00'))
   write('一一〇一年 · 常州',120,300,32,red)
   write('问汝平生功业',107,436,91,ink,poemFace)
   write('黄州  惠州  儋州',107,562,91,ink,poemFace)
   write('苏轼《自题金山画像》',123,702,27,ink)
   return
  }
  const open=kind==='opening',im=res.poster[open?3:v]
  const f=1.07+.045*ease(s/x.len)
  ctx.drawImage(im,W*(1-f)*.5,H*(1-f)*.48,W*f,H*f)
  rect(gradient(0,0,1230,0,'#f4eddce8','#f6efddb5','#f7efdc00'))
  mist(s,.76);birds(s,v)
  ctxSave(ease(s/.85),()=>{
   const a=128,b=397
   write(open?'北宋    1037 — 1101':'第'+('一二三四五六七八'[v])+'幕    '+periods[v][1],a,b-140,32,red,'Song',8)
   write(open?'东坡行记':periods[v][0],a-8,b,143,ink,'Brush',12)
   stamp(open?'東坡':'行記',a+630,b-61)
   rect(red,a,b+110,82,3)
   write(open?'一生行迹，八幕诗心':titles[v],a,b+183,40,ink,poemFace,10)
  })
 }


 function release(){
  if(frame){frame.remove();frame=null}
  active=-1;init=null;painted=-1
 }
 function bind(v){
  if(active===v)return init
  release();active=v
  const fr=document.createElement('iframe');frame=fr
  fr.setAttribute('aria-hidden','true');fr.tabIndex=-1
  fr.style.cssText=`pointer-events:none;position:fixed;left:-10000px;top:0;width:${Math.min(canvas.width,W)}px;height:${Math.min(canvas.height,H)}px;border:none`
  // Execute one animation callback per encoded frame. No recording, autoplay or network.
  const boot='<script>window.requestAnimationFrame=fn=>{window.paintNext=fn;return 1};window.cancelAnimationFrame=()=>{};<\/script>'
  // Preserve the original scene's CSS proportions. The movie has its own pixel budget.
  const scale=Math.max(1,ratio)
  init=(async()=>{
  const page=films[v].page||await scenePage(films[v])
  if(fr!==frame)return
  const visual=online?page.replace(/<audio\b[^>]*>/,'<audio preload="none" muted>'):page
  fr.srcdoc=visual.replace('<head>','<head>'+boot).replace(
    /\.setPixelRatio\(Math\.min\([^;{}]{1,106}?\)\)(?=,[$\w]+\.setSize\()/,
    '.setPixelRatio('+scale+')')

  document.body.append(fr)
   for(let n=0;n<450;n++){
    if(fr!==frame)return
    let doc=fr.contentDocument
    if(doc?.body?.classList.contains('ready')&&fr.contentWindow.paintNext){
     const track=doc.querySelector('audio'),range=doc.getElementById('range')
     range.value=0;range.dispatchEvent(new Event('input'))
     fr.time=0
     Object.defineProperties(track,{currentTime:{get:()=>fr.time},paused:{get:()=>false}})
     clock=250;painted=-1
     return
    }
    await new Promise(r=>setTimeout(r,25))
   }
   throw Error('无法渲染'+films[v].title+'，请检查 WebGL 2')
  })()
  return init
 }
 const poemFace='DongpoInk,DongpoBrush,Song'
 function vertical(str,x,y,sz,c){
  for(const letter of str){write(letter,x,y,sz,c,poemFace,0,'center');y+=sz*1.13}
 }
 function coldOpen(s){
  // Move from a close view of the boat to the river and the cliffs.
  const stage=sceneBuffer(s+1.1,s)
  const zoom=1+.42*(1-ease(s/7.85))
  ctx.drawImage(stage,-W*.44*(zoom-1),-H*.68*(zoom-1),W*zoom,H*zoom)
  rect(gradient(0,0,792,0,'#fff3dabe','#fff3da00'))
  const lines=['大江东去','浪淘尽','千古风流人物']
  const starts=online?openingVerse.ink:[.06,3.04,4.86]
  const opacity=1-ease((s-6.99)/.65)
  ctxSave(opacity,()=>{
   for(let k=0;k<3;k++){
    const x=tall?362-k*122:510-k*154
    for(const [j,c] of Array.from(lines[k]).entries()){
     const q=ease((s-starts[k]-j*.105)/.35)
     ctxSave(q,()=>{
      ctx.shadowBlur=ratio*8;ctx.shadowColor='#fff2d2'
      write(c,x+10*(1-q),(tall?215+k*38+j*107:148+k*43+j*129)+21*(1-q),(tall?97:118)+12*(1-q),'#142d29',poemFace,0,'center')
     })
    }
   }
   ctxSave(ease((s-1.1)/.62),()=>stamp('東坡',tall?337:478,tall?655:644))
  })
 }
 function rewind(s){
  const [a,b]=point('黄州'),[m,n]=point('眉山')
  const u=ease((s-.42)/3.95),z=ease(s/6.05)
  const scale=tall?53+11*z:76+18*z
  const x=tall?540-mix(a,m,.25+u*.64)*scale:1340-mix(a,m,.36+u*.5)*scale,y=(tall?1055:510)-mix(b,n,u)*scale
  ctx.drawImage(res.geo,x+88*scale,y-53*scale,50*scale,43*scale)
  if(tall)wash(634,1490)
  else rect(gradient(0,0,1150,0,'#f8efdd','#f8efdded','#f8efdd00'))
  if(!tall)rect(gradient(0,750,0,H,'#f8efdd00','#f8efdda8'))
  // Retrace the actual stops to avoid implying a direct journey.
  for(let i=14;i>=0;i--){
   const [lng,lat]=point(stops[i][2])
   const X=x+lng*scale,Y=y+lat*scale
   if(i){
    const [px,py]=point(stops[i-1][2])
    const f=limit(u*14-(14-i))
    const bx=x+px*scale,by=y+py*scale
    const cx=(X+bx)/2+(by-Y)*.12,cy=(Y+by)/2-(bx-X)*.12
    const ex=mix(X,cx,f),ey=mix(Y,cy,f)
    ctx.strokeStyle='#a2472f99';ctx.lineWidth=3
    ctx.beginPath();ctx.moveTo(X,Y);ctx.quadraticCurveTo(ex,ey,mix(ex,mix(cx,bx,f),f),mix(ey,mix(cy,by,f),f));ctx.stroke()
   }
   if(i===14||!i)ctxSave(i?1-ease((s-2.25)/1.5):ease((s-3.15)/1),()=>{
    ctx.fillStyle=red;ctx.beginPath();ctx.arc(X,Y,10,0,Math.PI*2);ctx.fill()
    ctx.strokeStyle=red;ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(X,Y,19+5*Math.sin(s*3),0,Math.PI*2);ctx.stroke()
    ctx.shadowBlur=8;ctx.shadowColor=paper
    write(stops[i][2],X,Y+61,46,ink,'Brush',3,'center')
    write(i?'1082':'1037',X,Y+115,26,red,'Song',3,'center')
   })
  }
  const subject=online&&score.role==='m'?'眉山的苏轼':'苏轼'
  const phrase=online?openingPhrase(score.role):'是怎样成了'
  const title=ease((s-3.12)/.65)
  if(tall){
   ctxSave(1-title,()=>{
    centered(subject,208,145,ink,'Brush')
    ctxSave(ease((s-.54)/.54),()=>centered(phrase,378,59))
    ctxSave(ease((s-1.45)/.63),()=>centered('苏东坡的？',538,128,red,'Brush'))
   })
   ctxSave(title,()=>{
    centered('北宋　1037 — 1101',205,40,red)
    centered('东坡行记',405,164,ink,'Brush',10)
    stamp('行記',903,358)
    centered('第一幕　眉山少年',590,52)
   })
   return
  }
  ctxSave(1-title,()=>{
   write(subject,114,358,156,ink,'Brush',5)
   ctxSave(ease((s-.54)/.54),()=>write(phrase,127,531,57,ink,'Song',9))
   ctxSave(ease((s-1.45)/.63),()=>write('苏东坡的？',112,718,124,red,'Brush',5))
  })
  ctxSave(title,()=>{
   write('北宋　 1037 — 1101',132,335,32,red,'Song',5)
   write('东坡行记',120,514,158,ink,'Brush',11)
   stamp('行記',810,449)
   write('第一幕　眉山少年',136,676,46,ink,'Song',4)
  })
 }

 function sceneBuffer(seconds,s,river=false){
  const doc=frame.contentDocument
  frame.time=seconds
  frame.contentWindow.riverShot=river?s:null
  clock+=painted<0?34:Math.max(30,(s-painted)*1000)
  painted=s
  frame.contentWindow.paintNext(clock)
  const stage=doc.querySelector('canvas')
  if(stage.width!==canvas.width||stage.height!==canvas.height)throw Error('画面尺寸不符 '+stage.width+'×'+stage.height+' '+films[active].title)
  return stage
 }
 function poem(x,s){
  const {v,lead,body}=x,doc=frame.contentDocument,secs=Math.max(0,s-lead)
  const stage=sceneBuffer(Math.min(lengths[v]-.03,secs),s,v===3)
  ctx.drawImage(stage,0,0,W,H)
  const dark=!doc.body.classList.contains('on-paper')&&(doc.body.classList.contains('moonlight')||v===2||v===6||v===7)
  rect(gradient(0,0,610,0,dark?'#1020299a':'#fff4d991',dark?'#10202900':'#fff4d900'))
  const color=dark?'#fff2cc':'#192f2c'
  ctx.shadowColor=dark?'#0a2228':'#fff6da';ctx.shadowBlur=ratio*7
  ctxSave(1-ease((s-lead+.58)/.6),()=>{
   vertical(films[v].title,tall?216:242,tall?221:155,77,color)
   vertical('宋苏轼',tall?115:151,tall?236:172,38,color)
   stamp('東坡',tall?91:127,tall?399:338)
  })
  const k=body.findLastIndex(([t])=>secs>=t)
  if(s>=lead&&k>=(x.firstCue??0)){
   let start=k
   while(start>0&&!/[。！？]$/.test(body[start-1][1])&&k-start<2)start--
   const alpha=ease((x.len-s-.78)/1.1)
   for(let m=start;m<=k;m++)ctxSave(alpha*ease((secs-body[m][0]+.06)/.33),()=>{
    vertical(body[m][1].replace(/[，。！？；]/g,''),(tall?306:350)-92*(m-start),(tall?211:153)+45*(m-start),74,color)
   })
  }
  ctx.shadowBlur=0
 }
 function springMemory(phase){
  const recital=frame?.contentWindow.recital
  if(!recital||!frame.contentDocument.body.classList.contains('ready'))return res.poster[0]
  const time=mix(8.72,tall?10.95:11.52,phase)
  return sceneBuffer(recital.seek(time),time)
 }
 const passage=createPassage({ctx,W,H,tall,ratio,ctxSave,rect,gradient,write,caption,springMemory})
 let terrain,preparing=false
 function prepareTerrain(){
  if(preparing||typeof prepareMountains!=='function')return
  preparing=true
  prepareMountains()?.then(create=>{
   if(create&&!abort)terrain=create(openingPhrase(score.role))
  }).catch(()=>{})
 }
 async function renderAt(t){
  if(!res)res=await assets()
  if(abort)return
  const idx=Math.max(0,score.list.findLastIndex(x=>t>=x.start))
  const x=score.list[idx],s=t-x.start
  const next=score.list[idx+1],previous=score.list[idx-1]
  if(next&&x.end-t<6)passage.load(next)
  const pending=passage.load(x)
  const plate=pending&&await pending
  if(abort)return
  if(x.kind==='opening'||x.kind==='chapter'&&x.source)prepareTerrain()
  if(x.kind==='poem'||x.kind==='opening')await bind(x.v)
  else if(x.kind==='place'&&x.j===25&&next?.j===26&&x.end-t<3){
   bind(0).catch(()=>null)
  }
  else if(x.kind==='place'&&x.j===26&&plate){
   const {childhood,summer}=farewellCues(x)
   const ready=bind(0).catch(()=>null)
   if(s>=childhood&&s<summer)await ready
  }
  else if(active!==-1&&score.list[idx+1]?.v!==active)release()
  if(abort)return
  ctx.setTransform(ratio,0,0,ratio,0,0)
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
  // Always start on clean paper, including when seeking across scenes.
  rect(paper)
  if(x.kind==='opening')coldOpen(s)
  else if(x.kind==='chapter'&&x.source){
   if(terrain){
    try{ctx.drawImage(terrain.draw(s,tall),0,0,W,H)}
    catch{terrain.close();terrain=null}
   }
   if(!terrain)rewind(s*6.05/x.len)
  }
  else if(x.kind==='poem')poem(x,s)
  else if(!plate||!passage.shot(x,s,plate,previous,next)){
   if(x.kind==='place')place(x,s)
   else card(x,s)
  }
  // Soft veil of paper between stops, longer washes around poetry.
  const m=x.kind==='opening'||x.kind==='chapter'&&x.source?.length ? .31 : x.kind==='place' ? .61 : .86
  const enter=x.kind==='opening'||joinsPassage(previous,x)?1:s
  const leave=joinsPassage(x,next)?1:x.end-t
  let veil=1-ease(Math.min(enter,leave)/m)
  if(veil>0)ctxSave(veil,()=>rect(paper))
  if(x.kind!=='poem'&&score.list[idx+1]?.kind==='poem'&&x.end-t<(films[x.v].url?6:2)&&active<0)bind(score.list[idx+1].v).catch(()=>{})
  return x
 }
 return {renderAt,close(){abort=true;terrain?.close();release()}}
}
// Only the listening edition can request chapter music and sound effects.
// Use the identical PCM for realtime listening and AAC export.
async function audioMix(score,notify=()=>{},cancel=()=>false,buffer=null){
 const rate=48000,len=Math.ceil(score.total*rate),channels=buffer?[buffer.getChannelData(0),buffer.getChannelData(1)]:[new Float32Array(len),new Float32Array(len)]
 const decoder=new OfflineAudioContext(2,1,rate)
 const inline=async src=>decoder.decodeAudioData((Uint8Array.fromBase64?Uint8Array.fromBase64(src.split(',')[1]):Uint8Array.from(atob(src.split(',')[1]),c=>c.charCodeAt(0))).buffer)
 // Fetch at most four ahead, including reused clips only once in this queue.
 const queue=[...new Set([...score.list.map(x=>x.source),...score.music.map(m=>themes[m.v]||media.music)].filter(s=>s&&!s.startsWith('data:')))]
 const ahead=new Map()
 const fetchAudio=async url=>{
  const r=await fetch(url)
  if(!r.ok)throw Error('音频载入失败，请稍后重试')
  return r.arrayBuffer()
 }
 const decode=async src=>{
  if(src.startsWith('data:'))return inline(src)
  while(queue.length&&ahead.size<4){
   const url=queue.shift()
   ahead.set(url,fetchAudio(url).catch(()=>null))
  }
  const bytes=await (ahead.get(src)||fetchAudio(src))
  ahead.delete(src)
  if(!bytes)throw Error('音频载入失败，请稍后重试')
  return decoder.decodeAudioData(bytes)
 }
 let idx=0
 for(const x of score.list){
  if(cancel())throw Error('已取消')
  notify(++idx/(score.list.length+score.music.length))
  if(!x.source)continue
  const clip=await decode(x.source),off=Math.round((x.start+Math.max(0,x.lead))*rate)
  const skip=Math.round(Math.max(0,-x.lead)*rate)
  for(let c=0;c<2;c++){
   let a=clip.getChannelData(Math.min(c,clip.numberOfChannels-1)),b=channels[c]
   const cut=x.kind==='opening'&&!online?7.51:x.kind==='chapter'&&(!online||score.role==='f')?3.38:0
   const size=Math.min(a.length-skip,len-off,Math.round(x.end*rate)-off,cut?Math.round(cut*rate):Infinity)
   const gain=x.kind==='place'||x.kind==='chapter'?1.08:.91
   for(let i=0;i<size;i++){
    const enter=skip?ease(i/(rate*(x.kind==='poem'?.42:.075))):1
    const exit=cut||x.trimEnd?ease((size-i)/(.17*rate)):1
    b[off+i]=a[skip+i]*gain*enter*exit
   }
  }
 }
 for(const m of score.music){
  if(cancel())throw Error('已取消')
  notify(++idx/(score.list.length+score.music.length))
  const bg=await decode(themes[m.v]||media.music)
  let local=0
  for(const x of score.list.filter(x=>x.start>=m.start&&x.start<m.end)){
   if(x.kind==='poem')continue
   const l=bg.getChannelData(0),r=bg.getChannelData(bg.numberOfChannels-1)
   const off=Math.round(x.start*rate),end=Math.round(x.end*rate)
   const following=score.list[score.list.indexOf(x)+1]
   for(let n=off;n<end;n++,local++){
    const s=(n-off)/rate,rest=(end-n)/rate
    let gain=x.kind==='place' ? .196+.13*(1-ease(s/.9)):x.source ? .19+.2*ease((s-3.28)/1.1)*(x.kind==='chapter'?1:0) : .43
    if(following?.kind==='poem'||end===Math.round(m.end*rate))gain*=ease(rest/1.8)
    if(local<rate)gain*=ease(local/rate)
    if(x.kind!=='place'&&following?.kind==='place')gain*=.46+.54*ease(rest/1.2)
    channels[0][n]+=gain*l[local%l.length]
    channels[1][n]+=gain*r[local%l.length]
   }
  }
 }
 passageSound(score,channels,rate)
 for(const a of channels)for(let k=0;k<len;k++)if(Math.abs(a[k])>.9)a[k]=Math.sign(a[k])*(.9+.08*Math.tanh((Math.abs(a[k])-.9)*12))
 return channels
}
const room=el('Room'),canvas=el('Canvas'),select=el('Scope'),role=el('Role'),seek=el('Seek')
let plan,draw,ac,source,pcm,mixPromise,cancel=false,exporting=false,started=0,position=0,running=false,serial=0,painting=false,again=false,raf=0,waitTimer,resumeMusic=false,hasFullscreen=false
let soundPlan=s=>s,preroll=null,continuation=null
function title(){
 const scope=plan.scope
 if(scope==='brothers')return '东坡行记·兄弟一生'
 return scope==='all'?'东坡行记':scope==='intro'?'东坡行记·开头':scope==='sample'?'东坡行记·黄州试映':scope[0]==='p'?films[+scope[1]].title:'东坡行记·'+periods[+scope[1]][0]
}
function label(x){
 if(!x)return ''
 return ({opening:'序 · 大江东去',ending:'尾声 · 常州',place:periods[x.v][0]+'　·　'+stops[x.j][2],chapter:'第'+(x.v+1)+'幕　'+periods[x.v][0],poem:films[x.v].title})[x.kind]
}
function notice(text){el('Notice').textContent=text}
function wake(){
 room.classList.remove('clean')
 clearTimeout(waitTimer)
 if(running)waitTimer=setTimeout(()=>{if(running)room.classList.add('clean')},2800)
}
function update(){
 const time=Math.min(position,plan.total)
 seek.value=time;seek.style.setProperty('--played',time/plan.total*100+'%')
 el('Clock').textContent=clock(time)+' / '+clock(plan.total)
 el('Label').textContent=label(plan.list.find(x=>x.end>time)||plan.list.at(-1))
}
function icon(){
 el('Play').innerHTML=glyph(!running)
 el('Play').setAttribute('aria-label',running?'暂停':'播放')
 el('Start').hidden=running||exporting||position>0&&position<plan.total
}
let waitingEnd=Infinity
function clockNow(){return running?Math.min(waitingEnd,plan.total,ac.currentTime-started):position}
function pause(){
 if(running)position=clockNow()
 running=false;cancelAnimationFrame(raf)
 if(continuation){continuation.onended=null;continuation.stop();continuation.disconnect();continuation=null}
 if(source){source.onended=null;source.stop();source.disconnect();source=null}
 icon();wake()
}
async function paint(){
 if(painting){again=true;return}
 painting=true
 try{
  do{
   again=false
   if(!room.open||!draw||exporting)break
   update()
   await draw.renderAt(position===0?Math.min(2,plan.total):position)
  }while(again)
 }catch(e){pause();notice('画面载入失败，请确认已开启 WebGL 2。'+e.message)}
 finally{painting=false}
}
function tick(){
 if(!running)return
 position=clockNow();paint();raf=requestAnimationFrame(tick)
}
function reset(){
 pause();serial++
 draw?.close();pcm=null;mixPromise=null;position=0
 plan=arrange(select.value,role.value);draw=renderer(canvas,plan)
 role.disabled=plan.scope.startsWith('p')
 seek.max=plan.total
 primeOpening()
 notice('正在准备画面…');icon()
 paint().then(()=>{if(el('Notice').textContent==='正在准备画面…')notice('')})
}
function primeOpening(){
 preroll=null
 if(plan.list[0].kind!=='opening')return
 const id=serial,s=soundPlan(plan)
 // Prepare only the river and the question while the viewer sees the first frame.
 const excerpt={...s,list:s.list.slice(0,2),music:s.music.slice(0,1),total:s.list[1].end}
 const buffer=new AudioBuffer({numberOfChannels:2,length:Math.ceil(excerpt.total*48000),sampleRate:48000})
 preroll=audioMix(excerpt,()=>{},()=>id!==serial,buffer).then(()=>buffer).catch(()=>null)
}
async function soundData(){
 if(pcm)return pcm
 const id=serial
 if(!mixPromise)mixPromise=(async()=>{
  // Reuse a single stereo buffer for every seek, including the full-length film.
  const buffer=ac.createBuffer(2,Math.ceil(plan.total*48000),48000)
  await audioMix(soundPlan(plan),q=>{if(id===serial&&!running)notice('准备音轨　'+Math.round(q*100)+'%')},()=>id!==serial,buffer)
  return buffer
 })()
 try{
  const buffer=await mixPromise
  if(id!==serial)throw Error('已取消')
  pcm=buffer
  return pcm
 }finally{if(id===serial)mixPromise=null}
}
async function play(){
 if(exporting)return
 if(running){pause();return}
 const id=serial
 try{
  if(!ac)ac=new AudioContext({sampleRate:48000})
  await ac.resume()
  let intro
  if(!pcm&&preroll&&position<6)intro=await preroll
  if(id!==serial)return
  const buf=intro||await soundData()
  if(id!==serial||running||exporting)return
  if(position>=plan.total-.01)position=0
  source=ac.createBufferSource();source.buffer=buf;source.connect(ac.destination)
  const finish=()=>{position=plan.total;running=false;pause();update()}
  waitingEnd=intro?intro.duration:Infinity
  if(!intro)source.onended=finish
  else source.onended=()=>{if(running&&!continuation&&waitingEnd!==Infinity)notice('正在缓冲下一段…')}
  started=ac.currentTime-position;source.start(0,position)
  running=true;notice('');icon();wake();tick()
  if(intro){
   const leader=source
   const whole=await soundData()
   if(!running||source!==leader||id!==serial)return
   continuation=ac.createBufferSource()
   continuation.buffer=whole;continuation.connect(ac.destination)
   continuation.onended=finish
   const when=Math.max(started+intro.duration,ac.currentTime)
   started=when-intro.duration;waitingEnd=Infinity;notice('')
   continuation.start(when,intro.duration)
  }
 }catch(e){if(id===serial){pause();notice(e.message)}}
}
function download(blob,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob);a.download=name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
select.innerHTML='<option value="all">全片 · 东坡行记</option><option value="intro">只看开头 · 从赤壁到眉山</option><option value="sample">试映 · 汴京至庐山</option>'+
 '<option value="brothers">试映 · 兄弟一生</option>'+
 '<optgroup label="人生八幕">'+periods.map(([n],v)=>`<option value="c${v}">${pad(v+1)}　${n}</option>`).join('')+'</optgroup>'+
 '<optgroup label="单首诗画">'+films.map((x,v)=>`<option value="p${v}">${x.title}</option>`).join('')+'</optgroup>'
select.onchange=role.onchange=reset
let seeking=false
seek.oninput=()=>{
 const target=+seek.value
 if(running){seeking=true;pause()}
 position=target;notice('');icon();paint()
}
seek.onchange=()=>{if(seeking){seeking=false;play()}}
el('Play').onclick=el('Start').onclick=play
canvas.onclick=()=>room.classList.contains('clean')?wake():play()


el('Subtitle').onclick=()=>download(new Blob(['\uFEFF',srt(plan)],{type:'text/plain;charset=utf-8'}),title()+'.srt')
if(!document.fullscreenEnabled)el('Full').hidden=true
el('Full').onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else{await document.documentElement.requestFullscreen();hasFullscreen=true}
 }catch{notice('浏览器未允许全屏')}
}
el('Launch').onclick=()=>{
 if(room.open)return
 clearVoice();resumeMusic=!score.paused;score.pause()
 role.value=narrator;room.showModal();reset()
}
el('Back').onclick=()=>room.close()
room.onpointermove=room.onfocusin=wake
room.onkeydown=e=>{
 if(exporting||e.target.matches('select,input'))return
 if(e.code==='Space'){e.preventDefault();play()}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();seek.value=position+(e.key==='ArrowRight'?5:-5);seek.oninput();seek.onchange()
 }
}

room.onclose=()=>{
 pause();serial++;draw?.close();draw=null;pcm=null;mixPromise=null;preroll=null;resources=null;seeking=false
 if(hasFullscreen&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 hasFullscreen=false
 if(ac){ac.close();ac=null}
 if(resumeMusic)score.play().catch(()=>{})
}
return {arrange,renderer,srt,audioMix}
})()
