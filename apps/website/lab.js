/* Special Functions Catalogue — Interactive Real Lab
 * Numerical curves are exploratory approximations, not certified evaluations.
 * Keep conventions and numerical limitations visible in the interface.
 */
(() => {
  const $ = (id) => document.getElementById(id);
  const canvas = $("sf-plot");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const select = $("sf-function"), order = $("sf-order"), orderOut = $("sf-order-value");
  const xmin = $("sf-xmin"), xmax = $("sf-xmax"), status = $("sf-status");
  const output = $("sf-hover"), exportButton = $("sf-export");
  const gamma = (z) => {
    const p=[0.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];
    if(z<0.5) return Math.PI/(Math.sin(Math.PI*z)*gamma(1-z));
    z-=1; let x=p[0]; for(let i=1;i<p.length;i++) x+=p[i]/(z+i);
    const t=z+7.5; return Math.sqrt(2*Math.PI)*Math.pow(t,z+0.5)*Math.exp(-t)*x;
  };
  const erf = (x) => {
    const s=x<0?-1:1, a=Math.abs(x), t=1/(1+0.3275911*a);
    const y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-a*a);
    return s*y;
  };
  const airy = (x) => {
    const c=Array(48).fill(0);
    c[0]=1/(Math.pow(3,2/3)*gamma(2/3));
    c[1]=-1/(Math.pow(3,1/3)*gamma(1/3));
    for(let n=1;n<46;n++) c[n+2]=c[n-1]/((n+2)*(n+1));
    let y=0; for(let n=c.length-1;n>=0;n--) y=y*x+c[n]; return y;
  };
  const besselJ0 = (x) => {
    let term=1,sum=1, q=x*x/4;
    for(let k=1;k<100;k++){term*= -q/(k*k);sum+=term;if(Math.abs(term)<1e-15*Math.max(1,Math.abs(sum)))break;}
    return sum;
  };
  const legendre = (x,n) => {
    if(n===0)return 1;if(n===1)return x;
    let a=1,b=x;for(let k=1;k<n;k++){const c=((2*k+1)*x*b-k*a)/(k+1);a=b;b=c;}return b;
  };
  const hermite = (x,n) => {
    if(n===0)return 1;if(n===1)return 2*x;
    let a=1,b=2*x;for(let k=2;k<=n;k++){const c=2*x*b-2*(k-1)*a;a=b;b=c;}return b;
  };
  const lambertW0 = (x) => {
    if(x < -1/Math.E) return NaN;
    if(x===0)return 0;
    let w=x<1?Math.log1p(x):Math.log(x)-Math.log(Math.log(x));
    for(let i=0;i<30;i++){const e=Math.exp(w), f=w*e-x, d=e*(w+1)-(w+2)*f/(2*w+2);if(!Number.isFinite(d)||d===0)break;const next=w-f/d;if(Math.abs(next-w)<1e-13*Math.max(1,Math.abs(next))){w=next;break;}w=next;}
    return w;
  };
  const definitions = {
    airy:{label:"Airy Ai",formula:"Ai(x)",fn:airy,domain:[-8,5],range:"real"},
    bessel:{label:"Bessel J₀",formula:"J₀(x)",fn:besselJ0,domain:[-20,20],range:"real"},
    legendre:{label:"Legendre Pₙ",formula:"Pₙ(x)",fn:(x,n)=>legendre(x,n),domain:[-1.5,1.5],range:"real"},
    hermite:{label:"Hermite Hₙ",formula:"Hₙ(x)",fn:(x,n)=>hermite(x,n),domain:[-3,3],range:"real"},
    erf:{label:"Error function",formula:"erf(x)",fn:erf,domain:[-4,4],range:"real"},
    lambert:{label:"Lambert W₀",formula:"W₀(x)",fn:lambertW0,domain:[-0.36,8],range:"real"}
  };
  let samples=[], bounds={ymin:-1,ymax:1}, plotRect=null;
  const fmt=(v)=>Number.isFinite(v)?(Math.abs(v)<1e-4&&v!==0?v.toExponential(3):v.toFixed(5)):"undefined";
  const evaluate=(x)=>definitions[select.value].fn(x,Number(order.value));
  function draw(){
    const def=definitions[select.value], lo=Number(xmin.value), hi=Number(xmax.value), n=Number(order.value);
    if(!Number.isFinite(lo)||!Number.isFinite(hi)||hi<=lo){ctx.clearRect(0,0,canvas.width,canvas.height);status.textContent="Choose a finite domain with maximum greater than minimum.";output.textContent="Plot paused: invalid domain.";return;}
    order.disabled=!["legendre","hermite"].includes(select.value); orderOut.textContent=n;
    $("sf-formula").textContent=def.formula+(order.disabled?"":` · n = ${n}`);
    const dpr=window.devicePixelRatio||1, w=Math.max(320,canvas.clientWidth), h=360;
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    const L=54,R=16,T=18,B=38,pw=w-L-R,ph=h-T-B;plotRect={L,T,pw,ph,lo,hi};
    samples=[];let ymin=Infinity,ymax=-Infinity;
    for(let i=0;i<=pw;i++){const x=lo+(hi-lo)*i/pw,y=evaluate(x);samples.push({x,y});if(Number.isFinite(y)&&Math.abs(y)<1e6){ymin=Math.min(ymin,y);ymax=Math.max(ymax,y);}}
    if(!Number.isFinite(ymin)){ymin=-1;ymax=1;} if(ymax-ymin<1e-8){ymin-=1;ymax+=1;}
    const pad=(ymax-ymin)*.12;ymin-=pad;ymax+=pad;bounds={ymin,ymax};
    const X=x=>L+(x-lo)/(hi-lo)*pw,Y=y=>T+(ymax-y)/(ymax-ymin)*ph;
    ctx.clearRect(0,0,w,h);ctx.fillStyle="#fff";ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#e8edf1";ctx.lineWidth=1;ctx.fillStyle="#65758a";ctx.font="11px system-ui";
    for(let i=0;i<=5;i++){const y=T+ph*i/5,val=ymax-(ymax-ymin)*i/5;ctx.beginPath();ctx.moveTo(L,y);ctx.lineTo(L+pw,y);ctx.stroke();ctx.fillText(fmt(val),5,y+4);}
    for(let i=0;i<=6;i++){const x=L+pw*i/6,val=lo+(hi-lo)*i/6;ctx.beginPath();ctx.moveTo(x,T);ctx.lineTo(x,T+ph);ctx.stroke();ctx.fillText(val.toFixed(2),x-14,T+ph+18);}
    if(ymin<=0&&ymax>=0){ctx.strokeStyle="#9aa8b5";ctx.beginPath();ctx.moveTo(L,Y(0));ctx.lineTo(L+pw,Y(0));ctx.stroke();}
    if(lo<=0&&hi>=0){ctx.strokeStyle="#9aa8b5";ctx.beginPath();ctx.moveTo(X(0),T);ctx.lineTo(X(0),T+ph);ctx.stroke();}
    ctx.strokeStyle="#245b86";ctx.lineWidth=2.3;ctx.beginPath();let started=false;
    for(const p of samples){if(!Number.isFinite(p.y)||Math.abs(p.y)>1e6){started=false;continue;}if(!started){ctx.moveTo(X(p.x),Y(p.y));started=true;}else ctx.lineTo(X(p.x),Y(p.y));}ctx.stroke();
    ctx.fillStyle="#172536";ctx.font="12px system-ui";ctx.fillText("x",L+pw-4,h-7);
    status.textContent=`Real-valued exploratory plot · ${samples.filter(p=>Number.isFinite(p.y)).length} sampled points · auto-scaled y-axis`;
    output.textContent="Move over the plot to inspect a point.";
  }
  select.addEventListener("change",()=>{const d=definitions[select.value];xmin.value=d.domain[0];xmax.value=d.domain[1];draw();});
  [order,xmin,xmax].forEach(el=>el.addEventListener("input",draw));
  canvas.addEventListener("mousemove",(ev)=>{
    if(!plotRect)return;const r=canvas.getBoundingClientRect(),px=ev.clientX-r.left,{L,pw,lo,hi}=plotRect;
    const x=lo+(Math.max(0,Math.min(pw,px-L))/pw)*(hi-lo),y=evaluate(x);
    output.textContent=`x = ${fmt(x)}     f(x) = ${fmt(y)}`;
  });
  canvas.addEventListener("mouseleave",()=>output.textContent="Move over the plot to inspect a point.");
  exportButton.addEventListener("click",()=>{
    const csv="x,value\n"+samples.map(p=>`${p.x},${p.y}`).join("\n");
    const a=document.createElement("a"),url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.href=url;a.download=`${select.value}-samples.csv`;a.click();URL.revokeObjectURL(url);
  });
  $("sf-reset").addEventListener("click",()=>{const d=definitions[select.value];xmin.value=d.domain[0];xmax.value=d.domain[1];order.value=2;draw();});
  window.addEventListener("resize",draw);draw();
})();
