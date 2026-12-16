// Seeded silhouettes keep the panorama stable across turns and reloads.
export function skyline(canvas, east, hour) {
  const c = canvas.getContext('2d')
  const w = canvas.width = canvas.clientWidth * 2
  const h = canvas.height = canvas.clientHeight * 2
  const dusk = hour >= 17 || hour < 6
  const sky = c.createLinearGradient(0, 0, 0, h)
  sky.addColorStop(0, dusk ? '#adc1ca' : '#e8e3d4')
  sky.addColorStop(1, dusk ? '#f0c3a1' : '#ffdfb8')
  c.fillStyle = sky
  c.fillRect(0,0,w,h)
  c.fillStyle = dusk ? '#fff4cc' : '#e7784e'
  c.beginPath()
  c.arc(w*.64, h*.49, Math.min(w*.074,h*.185), 0, Math.PI*2)
  c.fill()
  let seed = east ? 32 : 51
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const u = h / 500
  for (let i=0;i<3;i++) {
    const ink = ['#929b98','#53676b','#243b42'][i]
    for (let x=-10;x<w;) {
      const width = (14 + rand()*46 + 14*i)*u
      const rise = Math.exp(-(((x/w - (east ? .43 : .81)) * 6)**2))
      const y = h*(.81 + i*.075 - rand()*.14 - rise*(i === 0 ? .08+rand()*.25 : .06))
      c.fillStyle = ink
      c.fillRect(x,y,width+1,h-y)
      if (east || rand()>.68) {
        c.fillRect(x+width*.15,y-9*u,width*.7,10*u)
        c.fillRect(x+width*.45,y-25*u,2*u,25*u)
      }
      if (i>0) {
        c.fillStyle = '#ffe4ac'
        for (let k=x+6*u;k<x+width-6*u;k+=10*u)
          for (let j=y+8*u;j<h;j+=14*u)
            if (rand() < (dusk ? .33 : .09)) c.fillRect(k,j,4*u,6*u)
      }
      x += width
    }
  }
  if (!east) {
    c.strokeStyle = '#20363c'
    c.lineWidth = 3*u
    for (let i=0;i<2;i++) {
      c.beginPath()
      c.moveTo(0,h*.55 + i*11*u)
      c.quadraticCurveTo(w*.18,h*.76 + i*11*u,w*.34,h*.58 + i*11*u)
      c.quadraticCurveTo(w*.58,h*.83 + i*11*u,w,h*.54 + i*11*u)
      c.stroke()
    }
    c.fillStyle='#20363c'
    c.fillRect(w*.34-4*u,h*.53,9*u,h*.47)
    c.fillRect(w*.34-33*u,h*.57,66*u,7*u)
  }
  for (let i=0;i<w*h*.018;i++) {
    c.fillStyle = rand()<.5 ? '#ffffff26' : '#2c272211'
    c.fillRect(rand()*w,rand()*h,1.6,1.6)
  }
}
