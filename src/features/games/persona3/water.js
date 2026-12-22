// L'eau de Persona 3 Reload : des caustiques bleues qui virent au vert pendant
// l'Heure Sombre.
export const WATER = `
float caustic(vec2 p, float t){
  float c = 0.; vec2 i = p;
  for(int n=0;n<4;n++){
    float k = t * (1. - 3.2 / float(n+1));
    i = p + vec2(cos(k - i.x) + sin(k + i.y), sin(k - i.y) + cos(k + i.x));
    c += 1. / length(vec2(p.x / (sin(i.x+k)/.006), p.y / (cos(i.y+k)/.006)));
  }
  c = 1.2 - pow(c / 4., 1.35);
  return pow(abs(c), 7.);
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes; vec2 p = uv * vec2(uRes.x / uRes.y, 1.);
  float t = uTime * mix(.5, .06, uDark) + 23.;
  float d = distance(p, uMouse * vec2(uRes.x / uRes.y, 1.));
  p += normalize(p - uMouse + .001) * sin(d * 34. - uTime * 5.) * .012 * exp(-d * 5.);
  float c = caustic(mod(p * 6.2831 * .8, 6.2831) - 250., t);
  vec3 day = mix(vec3(.0,.09,.55), vec3(.02,.55,1.), uv.y + (fbm(p * 2. + t * .15) - .5) * .7);
  vec3 dark = mix(vec3(.0,.045,.03), vec3(.03,.24,.13), uv.y);
  vec3 col = mix(day + min(c, 1.) * vec3(.12,.42,.6), dark + c * vec3(.12,.5,.2), uDark);
  gl_FragColor = vec4(col, 1.);
}`;
