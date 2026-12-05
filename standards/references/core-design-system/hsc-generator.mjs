// Deterministic HSC candidate generator. No external dependencies.
// Output is a generated artifact; never manually configure the accent anchor.
const decode = x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4;
const encode = x => x <= .0031308 ? 12.92*x : 1.055*x**(1/2.4)-.055;
function rgb(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw Error("Expected six-digit sRGB hex");
  return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);
}
function lab(hex) {
  const [r,g,b]=rgb(hex).map(decode);
  const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b);
  const m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b);
  const s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  return [.2104542553*l+.793617785*m-.0040720468*s,
    1.9779984951*l-2.428592205*m+.4505937099*s,
    .0259040371*l+.7827717662*m-.808675766*s];
}
function linear(L,C,h) {
  const a=C*Math.cos(h*Math.PI/180),b=C*Math.sin(h*Math.PI/180);
  const l=(L+.3963377774*a+.2158037573*b)**3;
  const m=(L-.1055613458*a-.0638541728*b)**3;
  const s=(L-.0894841775*a-1.291485548*b)**3;
  return [4.0767416621*l-3.3077115913*m+.2309699292*s,
    -1.2684380046*l+2.6097574011*m-.3413193965*s,
    -.0041960863*l-.7034186147*m+1.707614701*s];
}
const inGamut = x => x.every(v=>Number.isFinite(v)&&v>=0&&v<=1);
function maxChroma(L,h) {
  let lo=0,hi=.5;
  while(inGamut(linear(L,hi,h))) hi*=2;
  for(let i=0;i<32;i++){const mid=(lo+hi)/2;if(inGamut(linear(L,mid,h)))lo=mid;else hi=mid;}
  return lo;
}
function hexFromLinear(a) {
  if(!inGamut(a))throw Error("Out of gamut");
  return "#"+a.map(x=>Math.round(encode(x)*255).toString(16).padStart(2,"0")).join("").toUpperCase();
}
const lum=hex=>rgb(hex).map(decode).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);
function contrast(a,b){const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
function generate({primary,rotation=180,saturation=85,light="#F8F8F8",dark="#111111",surfaces=[light,dark],fallbackHue}) {
  if(![-30,30,180].includes(rotation)||!Number.isFinite(saturation)||saturation<75||saturation>90)throw Error("Invalid governed HSC parameters");
  const [L,a,b]=lab(primary),chroma=Math.hypot(a,b);
  if(chroma<.005&&!Number.isFinite(fallbackHue))throw Error("Achromatic primary requires approved alternative hue");
  const hue=((chroma<.005?fallbackHue:Math.atan2(b,a)*180/Math.PI+rotation)%360+360)%360;
  // Include original lightness, then search a fixed 0.001 grid.
  // Prefer smallest lightness change; ties prefer darker candidate.
  const candidates=[L,...Array.from({length:999},(_,i)=>(i+1)/1000)].sort((x,y)=>Math.abs(x-L)-Math.abs(y-L)||x-y);
  for(const pct of [saturation,...Array.from({length:Math.ceil(saturation)},(_,i)=>Math.ceil(saturation)-1-i).filter(x=>x>=0&&x<saturation)]){
    for(const l of candidates){
      const max=maxChroma(l,hue),c=max*pct/100;
      const v=linear(l,c,hue);if(!inGamut(v))continue;
      const hex=hexFromLinear(v);if(["#000000","#FFFFFF","#FF0000"].includes(hex))continue;
      const foregrounds=[light,dark].map(color=>({color,ratio:contrast(hex,color)})).sort((x,y)=>y.ratio-x.ratio);
      const surfaceRatios=surfaces.map(color=>({color,ratio:contrast(hex,color)}));
      if(foregrounds[0].ratio>=4.5&&surfaceRatios.every(x=>x.ratio>=3))
        return {primary,rotation,requestedSaturation:saturation,actualSaturation:pct,primaryLightness:L,lightness:l,hue,chroma:c,maxChroma:max,hex,foreground:foregrounds[0],surfaces:surfaceRatios,linearRGB:v};
    }
  }
  throw Error("No common accessible accent found; contextual variants required");
}

export { generate, contrast, lab, maxChroma, linear, inGamut };

// Bright anchor: independent from contextual action contrast.
function generateBright({primary,rotation=180,saturation=85,lightness=80,fallbackHue}) {
  if(![-30,30,180].includes(rotation)||!Number.isFinite(saturation)||saturation<75||saturation>90||!Number.isFinite(lightness)||lightness<=0||lightness>=100)throw Error("Invalid governed HSC parameters");
  const [_,a,b]=lab(primary),chroma=Math.hypot(a,b);
  if(chroma<.005&&!Number.isFinite(fallbackHue))throw Error("Achromatic primary requires approved alternative hue");
  const hue=((chroma<.005?fallbackHue:Math.atan2(b,a)*180/Math.PI+rotation)%360+360)%360;
  const L=lightness/100,max=maxChroma(L,hue),C=max*saturation/100;
  const linearRGB=linear(L,C,hue),hex=hexFromLinear(linearRGB);
  if(["#000000","#FFFFFF","#FF0000"].includes(hex))throw Error("Prohibited generated anchor");
  return {primary,rotation,saturation,lightness,hue,chroma:C,maxChroma:max,hex,linearRGB,contrastLight:contrast(hex,"#F8F8F8"),contrastDark:contrast(hex,"#111111")};
}
export { generateBright };
