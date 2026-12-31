import { Bodies, Body, Composite, Engine, Vector } from 'matter-js'

const clamp = (n:number, min:number, max:number)=>Math.min(max, Math.max(min,n))
const tick = 1000/120

export function startPlayground(stage: HTMLDivElement){
  const elements = Array.from(stage.querySelectorAll('button'))
  let teardown: (()=>void) | undefined
  let width = 0
  const observer = new ResizeObserver(()=>{
    if(!stage.clientWidth || width===stage.clientWidth) return
    width = stage.clientWidth
    teardown?.()
    teardown = simulate(stage, elements, width)
  })
  observer.observe(stage)
  return ()=>{
    observer.disconnect()
    teardown?.()
    stage.style.removeProperty('height')
  }
}

function simulate(stage:HTMLElement, elements:HTMLButtonElement[], width:number){
  const sizes = elements.map(el=>({w:el.offsetWidth,h:el.offsetHeight}))
  const area = sizes.reduce((sum,{w,h})=>sum + w*h,0)
  stage.style.height = Math.ceil(Math.max(width*.45, 320, area/(width*(width<500 ? .67 : .55))))+'px'
  const height = stage.clientHeight
  const engine = Engine.create({positionIterations:12, velocityIterations:8})
  engine.gravity.y = clamp(height/175,2,5)
  const wall = {isStatic:true}
  Composite.add(engine.world,[
    Bodies.rectangle(width/2,height+50,width+200,100,wall),
    Bodies.rectangle(-50,height/2,100,height+800,wall),
    Bodies.rectangle(width+50,height/2,100,height+800,wall),
  ])
  const labels = sizes.map(({w,h},i)=>{
    // Spread consecutive releases across the stage, including when a filter is active.
    const x = w/2 + (width-w)*((.48+i*.618034)%1)
    return Bodies.rectangle(x,-h,w+2,h+2,{
      chamfer:{radius:h*.46,quality:6}, angle:Math.sin(i*3.7)*.18,
      friction:.5, restitution:.32, frictionAir:.012,
    })
  })
  let held: {index:number, id:number, offset:Vector, last:Vector, velocity:Vector, time:number, moved:boolean} | null = null
  const interval = elements.length>12 ? 9 : 16
  let released = 0
  let frame = 0
  let raf = 0
  let previous = 0
  let elapsed = 0
  let idleAt = 0
  let calmFrames = 0
  function update(){
    if(released<labels.length && frame%interval===0) {
      const body = labels[released++]
      Composite.add(engine.world,body)
      Body.setAngularVelocity(body,Math.cos(frame)*.018)
    }
    if(frame>interval*labels.length+80) engine.gravity.y=1.35
    Engine.update(engine,tick)
    frame++
    for(let i=0;i<released;i++){
      const body = labels[i]
      if(body.isStatic) continue
      // Avoid upside-down names and keep a tossed tool inside the open top.
      if(Math.abs(body.angle)>.56){
        Body.setAngle(body,Math.sign(body.angle)*.56)
        Body.setAngularVelocity(body,-body.angularVelocity*.25)
      }
      const {min,max}=body.bounds
      const dx=Math.max(0,-min.x) - Math.max(0,max.x-width)
      const dy=max.y>height ? height-max.y : body.velocity.y<0 && max.y>0 ? Math.max(0,-min.y) : 0
      if(dx || dy) Body.translate(body,{x:dx,y:dy})
      if(dy>0) Body.setVelocity(body,{x:body.velocity.x,y:-body.velocity.y*.45})
    }
  }
  function render(now:number){
    elapsed+=Math.min(64, now-previous)
    previous=now
    while(elapsed>=tick){update(); elapsed-=tick}
    for(let i=0;i<released;i++){
      const {position,angle}=labels[i]
      elements[i].style.transform=`translate3d(${position.x}px,${position.y}px,0) translate(-50%,-50%) rotate(${angle}rad)`
    }
    if(released===labels.length && labels.every(b=>b.isStatic || b.speed<.15)) calmFrames++
    else calmFrames=0
    raf = (released<labels.length || (now<idleAt && calmFrames<18)) ? requestAnimationFrame(render) : 0
  }
  function wake(){
    idleAt=performance.now()+5000
    calmFrames=0
    if(!raf){
      previous=performance.now()
      raf=requestAnimationFrame(render)
    }
  }
  function toss(i:number, velocity:Vector){
    const body=labels[i]
    Body.setVelocity(body,velocity)
    Body.setAngularVelocity(body,clamp(velocity.x*.007,-.1,.1))
    wake()
  }
  function point(e:PointerEvent){
    const rect=stage.getBoundingClientRect()
    return {x:e.clientX-rect.left,y:e.clientY-rect.top}
  }
  const events=new AbortController()
  const options={signal:events.signal}
  elements.forEach((el,i)=>{
    const body=labels[i]
    const {w,h}=sizes[i]
    el.style.transform='translateY(-200%)'
    el.addEventListener('pointerdown',e=>{
      if(held || i>=released || e.button!==0 || !e.isPrimary) return
      el.setPointerCapture(e.pointerId)
      const last=point(e)
      held={index:i,id:e.pointerId,offset:Vector.sub(last,body.position),last,velocity:{x:0,y:0},time:e.timeStamp,moved:false}
      el.dataset.held='true'
      Body.setStatic(body,true)
    },options)
    el.addEventListener('pointermove',e=>{
      if(held?.id!==e.pointerId || held.index!==i) return
      const next=point(e)
      const delta=Vector.sub(next,held.last)
      if(!held.moved && Vector.magnitude(delta)<3) return
      held.moved=true
      const pos=Vector.sub(next,held.offset)
      const speed=Vector.mult(delta,16.67/Math.max(8,e.timeStamp-held.time))
      held.velocity=Vector.add(Vector.mult(held.velocity,.4),Vector.mult(speed,.6))
      held.last=next
      held.time=e.timeStamp
      Body.setAngle(body,0)
      Body.setPosition(body,{x:clamp(pos.x,w/2,width-w/2),y:clamp(pos.y,h/2,height-h/2)})
      wake()
    },options)
    function release(e:PointerEvent){
      if(held?.id!==e.pointerId || held.index!==i) return
      const {velocity,time,moved}=held
      held=null
      delete el.dataset.held
      Body.setStatic(body,false)
      if(!moved && e.type==='pointerup') return bounce()
      const scale = e.type==='pointerup' && e.timeStamp-time<100 ? Math.min(1,32/(Vector.magnitude(velocity)||1)) : 0
      toss(i,Vector.mult(velocity,scale))
    }
    function bounce(){
      toss(i,{x:body.position.x<width/2 ? 7 : -7,y:-Math.min(21,height*.038)})
    }
    el.addEventListener('pointerup',release,options)
    el.addEventListener('pointercancel',release,options)
    el.addEventListener('lostpointercapture',release,options)
    el.addEventListener('click',e=>{if(e.detail===0 && i<released) bounce()},options)
  })
  wake()
  return ()=>{
    cancelAnimationFrame(raf)
    events.abort()
    for(const el of elements){
      delete el.dataset.held
      el.style.removeProperty('transform')
    }
  }
}
