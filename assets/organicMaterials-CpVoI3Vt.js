import{ai as Ke,V as Z,aj as na,al as sa,i as P,F as I,c as aa,b as Fe,l as he,ap as oa,D as pe,h as ca,S as va,am as De,$ as Te,P as ma,q as pa,B as Be,H as fa,Z as ke,f as fe,o as la,ah as da,j as Oe,R as de}from"./three-vendor-CxC5kswf.js";import{g as q,P as Ge,d as ha,r as ya,i as ra,c as ia,e as qe,f as Xe,C as ga}from"./index-CoEibFE5.js";const{hex:ve,num:Ye}=ha,re=new Set(ga);function Le(e){return typeof qe=="function"?qe(e):typeof Xe=="function"?Xe(e):!0}const Re=new Z(.45,.8,.38).normalize(),Ue=new Z(-.58,.32,.42).normalize(),Me=Re.clone(),be=Ue.clone(),le=new Z,u={uTime:{value:0},uKeyDirView:{value:Re.clone()},uFillDirView:{value:Ue.clone()},uHeartPulse:{value:0},uBreath:{value:.5}};function Ze(e,o,i){if(e&&typeof e.x=="number"&&typeof e.y=="number"&&typeof e.z=="number"){if(Number.isFinite(e.x)&&Number.isFinite(e.y)&&Number.isFinite(e.z)&&(i.set(e.x,e.y,e.z),i.lengthSq()>1e-8))return i.normalize()}else if(Array.isArray(e)&&e.length>=3){const[t,s,n]=e;if(Number.isFinite(t)&&Number.isFinite(s)&&Number.isFinite(n)&&(i.set(t,s,n),i.lengthSq()>1e-8))return i.normalize()}return i.copy(o)}function Ma(e=null,o=null){Ze(e,Re,Me),Ze(o,Ue,be),u.uKeyDirView.value.copy(Me),u.uFillDirView.value.copy(be)}function ba(e,o=null,i=null){const t=typeof e=="number"&&Number.isFinite(e);t&&(u.uTime.value=e);const s=o?.matrixWorldInverse;s&&typeof s.isMatrix4=="boolean"&&s.isMatrix4?(le.copy(Me).transformDirection(s),Number.isFinite(le.x)&&le.lengthSq()>1e-8?u.uKeyDirView.value.copy(le):u.uKeyDirView.value.copy(Me),le.copy(be).transformDirection(s),Number.isFinite(le.x)&&le.lengthSq()>1e-8?u.uFillDirView.value.copy(le):u.uFillDirView.value.copy(be)):(u.uKeyDirView.value.copy(Me),u.uFillDirView.value.copy(be));const n=i?.live??i;if(n&&typeof n.beatPulse=="number"&&Number.isFinite(n.beatPulse))u.uHeartPulse.value=l(n.beatPulse,0,0,1);else if(t){const v=((e*1.1333333333333333%1+1)%1-.18)/.13;u.uHeartPulse.value=Math.exp(-v*v)}n&&typeof n.breathPhase=="number"&&Number.isFinite(n.breathPhase)?u.uBreath.value=.5+.5*Math.sin(n.breathPhase*Math.PI*2):t&&(u.uBreath.value=.5+.5*Math.sin(e*.16*Math.PI*2))}const je=new Set;function Qe(e,o){je.has(e)||(je.add(e),console.warn(`[InnerCosmos:organicMaterials] ${o}`))}function l(e,o,i=-1/0,t=1/0){return typeof e!="number"||!Number.isFinite(e)?o:e<i?i:e>t?t:e}function a(e,o="ivoryPearl"){if(e instanceof Oe)return e.clone();if(e!=null)try{const i=typeof e=="string"&&Object.prototype.hasOwnProperty.call(Ge,e),t=ve(e);if(i||Le(t))return new Oe(Ye(t));Qe(`gamut:${t}`,`Out-of-gamut colour passed; falling back to ${o}`)}catch{Qe(`bad:${String(e)}`,`Unknown colour "${String(e)}"; falling back to ${o}`)}return new Oe(Ye(o))}let ne=null,se=null,ce=null;function A(){if(!ne){const e=new Uint8Array([255,255,255,255]);ne=new De(e,1,1,Te),ne.wrapS=de,ne.wrapT=de,ne.needsUpdate=!0,ne.userData.__sharedAssetTexture=!0}return ne}function ie(){if(!se){const e=new Uint8Array([128,128,255,255]);se=new De(e,1,1,Te),se.wrapS=de,se.wrapT=de,se.needsUpdate=!0,se.userData.__sharedAssetTexture=!0}return se}function me(){if(!ce){const e=new Uint8Array([0,0,0,255]);ce=new De(e,1,1,Te),ce.wrapS=de,ce.wrapT=de,ce.needsUpdate=!0,ce.userData.__sharedAssetTexture=!0}return ce}function C(e,o,i,t){if(e&&e.isTexture)return e;if(!o)return null;const s=t!==void 0?{repeat:t}:void 0;return q(`${o}_${i}`,s)}const V=`
float nearDissolveFactor(vec3 viewPos) {
  float d = length(viewPos);
  return smoothstep(0.08, 0.35, d);
}
`,K=`
float icHash3(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float icNoise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(icHash3(i + vec3(0.0, 0.0, 0.0)), icHash3(i + vec3(1.0, 0.0, 0.0)), f.x),
      mix(icHash3(i + vec3(0.0, 1.0, 0.0)), icHash3(i + vec3(1.0, 1.0, 0.0)), f.x),
      f.y
    ),
    mix(
      mix(icHash3(i + vec3(0.0, 0.0, 1.0)), icHash3(i + vec3(1.0, 0.0, 1.0)), f.x),
      mix(icHash3(i + vec3(0.0, 1.0, 1.0)), icHash3(i + vec3(1.0, 1.0, 1.0)), f.x),
      f.y
    ),
    f.z
  );
}
`,ta=`
vec3 icPerturbNormal(vec3 N, vec3 viewDir, vec2 uv, vec3 mapN, float strength) {
  vec3 q0 = dFdx(-viewDir);
  vec3 q1 = dFdy(-viewDir);
  vec2 st0 = dFdx(uv);
  vec2 st1 = dFdy(uv);
  float det = st0.x * st1.y - st1.x * st0.y;
  if (abs(det) < 0.000001) return N;
  vec3 rawS = (q0 * st1.y - q1 * st0.y) * sign(det);
  vec3 rawT = (-q0 * st1.x + q1 * st0.x) * sign(det);
  if (dot(rawS, rawS) <= 1e-10 || dot(rawT, rawT) <= 1e-10) return N;
  vec3 S = normalize(rawS);
  vec3 T = normalize(rawT);
  vec3 rawTan = vec3((mapN.xy * 2.0 - 1.0) * strength, max(0.05, mapN.z * 2.0 - 1.0));
  vec3 nTan = dot(rawTan, rawTan) > 1e-10 ? normalize(rawTan) : vec3(0.0, 0.0, 1.0);
  vec3 perturbed = mat3(S, T, N) * nTan;
  return dot(perturbed, perturbed) > 1e-10 ? normalize(perturbed) : N;
}
`,ye=`
vec3 icTriplanarWeights(vec3 n) {
  vec3 an = abs(n);
  vec3 w = an * an;
  w = w * w;
  return w / max(w.x + w.y + w.z, 1e-5);
}

vec4 icTriplanarSample(sampler2D tex, vec3 p, vec3 n, float scale) {
  vec3 w = icTriplanarWeights(n);
  vec3 sp = p * scale;
  vec4 cx = texture2D(tex, sp.zy);
  vec4 cy = texture2D(tex, sp.xz);
  vec4 cz = texture2D(tex, sp.xy);
  return cx * w.x + cy * w.y + cz * w.z;
}

vec3 icTriplanarPlaneNormal(vec3 N, vec3 viewPos, vec2 uv, vec3 mapN, float strength) {
  vec3 q0 = dFdx(-viewPos);
  vec3 q1 = dFdy(-viewPos);
  vec2 st0 = dFdx(uv);
  vec2 st1 = dFdy(uv);
  float det = st0.x * st1.y - st1.x * st0.y;
  if (abs(det) < 0.000001) return N;
  vec3 rawS = (q0 * st1.y - q1 * st0.y) * sign(det);
  vec3 rawT = (-q0 * st1.x + q1 * st0.x) * sign(det);
  if (dot(rawS, rawS) <= 1e-10 || dot(rawT, rawT) <= 1e-10) return N;
  vec3 S = normalize(rawS);
  vec3 T = normalize(rawT);
  vec3 rawTan = vec3((mapN.xy * 2.0 - 1.0) * strength, max(0.05, mapN.z * 2.0 - 1.0));
  vec3 nTan = dot(rawTan, rawTan) > 1e-10 ? normalize(rawTan) : vec3(0.0, 0.0, 1.0);
  vec3 perturbed = mat3(S, T, N) * nTan;
  return dot(perturbed, perturbed) > 1e-10 ? normalize(perturbed) : N;
}

vec3 icTriplanarNormal(sampler2D normalMap, vec3 p, vec3 localN, vec3 viewN, vec3 viewPos, float scale, float strength) {
  vec3 w = icTriplanarWeights(localN);
  vec3 sp = p * scale;
  vec3 mapX = texture2D(normalMap, sp.zy).xyz;
  vec3 mapY = texture2D(normalMap, sp.xz).xyz;
  vec3 mapZ = texture2D(normalMap, sp.xy).xyz;
  vec3 nX = icTriplanarPlaneNormal(viewN, viewPos, sp.zy, mapX, strength);
  vec3 nY = icTriplanarPlaneNormal(viewN, viewPos, sp.xz, mapY, strength);
  vec3 nZ = icTriplanarPlaneNormal(viewN, viewPos, sp.xy, mapZ, strength);
  vec3 blended = nX * w.x + nY * w.y + nZ * w.z;
  return dot(blended, blended) > 1e-10 ? normalize(blended) : viewN;
}

vec3 icTriplanarNormal(sampler2D normalMap, vec3 p, vec3 localN, float scale, float strength) {
  vec3 w = icTriplanarWeights(localN);
  vec3 sp = p * scale;
  vec3 tX = texture2D(normalMap, sp.zy).xyz * 2.0 - 1.0;
  vec3 tY = texture2D(normalMap, sp.xz).xyz * 2.0 - 1.0;
  vec3 tZ = texture2D(normalMap, sp.xy).xyz * 2.0 - 1.0;
  tX.xy *= strength;
  tY.xy *= strength;
  tZ.xy *= strength;
  vec3 nX = vec3(tX.z * sign(localN.x), tX.y + localN.y, tX.x + localN.z);
  vec3 nY = vec3(tY.x + localN.x, tY.z * sign(localN.y), tY.y + localN.z);
  vec3 nZ = vec3(tZ.x + localN.x, tZ.y + localN.y, tZ.z * sign(localN.z));
  vec3 blended = nX * w.x + nY * w.y + nZ * w.z;
  return dot(blended, blended) > 1e-10 ? normalize(blended) : localN;
}

float icGgxSpec(vec3 N, vec3 V, vec3 L, float roughness) {
  vec3 H = L + V;
  float h2 = dot(H, H);
  if (h2 <= 1e-8) return 0.0;
  H *= inversesqrt(h2);
  float r = clamp(roughness, 0.06, 0.98);
  float a = max(0.05, r * r);
  float a2 = a * a;
  float ndoth = clamp(dot(N, H), 0.0, 1.0);
  float ndotv = max(clamp(dot(N, V), 0.0, 1.0), 0.04);
  float ndotl = max(clamp(dot(N, L), 0.0, 1.0), 0.04);
  float denom = ndoth * ndoth * (a2 - 1.0) + 1.0;
  float D = a2 / max(3.14159265 * denom * denom, 1e-4);
  float k = (r + 1.0);
  k = (k * k) * 0.125;
  float gv = ndotv / (ndotv * (1.0 - k) + k);
  float gl = ndotl / (ndotl * (1.0 - k) + k);
  float F = 0.04 + 0.96 * pow(max(1.0 - clamp(dot(H, V), 0.0, 1.0), 1e-4), 5.0);
  return clamp((D * gv * gl * F) / max(4.0 * ndotv * ndotl, 0.05), 0.0, 3.2);
}
`,b=`
vec3 icSafeNorm(vec3 v, vec3 fb) {
  float l2 = dot(v, v);
  return l2 > 1e-8 ? v * inversesqrt(l2) : fb;
}

vec3 icHsvToRgb(vec3 hsv) {
  vec3 k = clamp(abs(mod(hsv.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  return hsv.z * mix(vec3(1.0), k, hsv.y);
}

vec3 icWarmGrade(vec3 col) {
  vec3 c = max(col, vec3(0.0));
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));

  // 1. Deep nocturnal midnight-indigo shadow toe in dark non-zero lum (exact 0 lift at pure black)
  float shadowMask = (1.0 - smoothstep(0.02, 0.30, lum)) * smoothstep(0.0, 0.015, lum);
  vec3 shadowToe = vec3(0.72, 0.82, 1.24);
  c = mix(c, c * shadowToe, shadowMask * 0.44);

  // 2. Fluorescent bioluminescent vibrance lift on luminous glowing areas (lum > 0.25):
  //    softly boost saturation ~16% around lum without clipping white (critical on Quest 3!)
  float bioMask = smoothstep(0.24, 0.72, lum);
  vec3 lumaVec = vec3(lum);
  vec3 vibrant = max(lumaVec + (c - lumaVec) * 1.16, vec3(0.0));
  float cMax = max(c.r, max(c.g, c.b));
  float satGuard = 1.0 - smoothstep(1.25, 2.40, cMax) * 0.45;
  c = mix(c, vibrant, bioMask * satGuard);

  // 3. Hue-preserving soft highlight compression so intense cyan/orchid/emerald bloom cores
  //    stay vibrantly colored instead of blowing out to flat white
  float peak = max(c.r, max(c.g, c.b));
  if (peak > 1.10) {
    float excess = peak - 1.10;
    float compressed = 1.10 + excess / (1.0 + excess * 0.65);
    vec3 huePreserved = c * (compressed / peak);
    c = mix(huePreserved, vec3(compressed), smoothstep(1.85, 4.5, peak) * 0.12);
  }
  return c;
}
`,Pa=b,T=`
uniform float uUseVertexColor;
#if !defined(USE_COLOR) && !defined(USE_COLOR_ALPHA)
  attribute vec3 color;
#endif

varying vec3 vNormalView;
varying vec3 vViewPosition;
varying vec3 vLocalPos;
varying vec3 vLocalNormal;
varying vec3 vWorldPos;
varying vec2 vUv;
varying vec3 vVertColor;

void main() {
  vUv = uv;
  vLocalPos = position;
  vLocalNormal = dot(normal, normal) > 1e-10 ? normalize(normal) : vec3(0.0, 1.0, 0.0);
  #ifdef USE_COLOR_ALPHA
    vVertColor = mix(vec3(1.0), color.rgb, uUseVertexColor);
  #else
    vVertColor = mix(vec3(1.0), color, uUseVertexColor);
  #endif
  vec4 localPos = vec4(position, 1.0);
  vec3 localNormal = normal;
  #ifdef USE_INSTANCING
    localPos = instanceMatrix * localPos;
    localNormal = mat3(instanceMatrix) * localNormal;
    vec3 rawNormalView = mat3(viewMatrix) * mat3(modelMatrix) * localNormal;
  #else
    vec3 rawNormalView = normalMatrix * localNormal;
  #endif
  vec4 worldPos = modelMatrix * localPos;
  vWorldPos = worldPos.xyz;
  vec4 mvPosition = viewMatrix * worldPos;
  vViewPosition = -mvPosition.xyz;
  vNormalView = dot(rawNormalView, rawNormalView) > 1e-10 ? normalize(rawNormalView) : vec3(0.0, 0.0, 1.0);
  gl_Position = projectionMatrix * mvPosition;
}
`;function D(e,o=null){return e.onBeforeRender=(i,t,s,n)=>{if(e.uniforms?.uUseVertexColor&&(e.uniforms.uUseVertexColor.value=n?.getAttribute?.("color")?1:0),o&&!e.userData.__pbrBound){let m=!0;for(let v=0;v<o.length;v++){const r=o[v];if(e.uniforms[r.flag]?.value>.5||!re.has(r.assetName))continue;const c=q(r.assetName,r.repeat!==void 0?{repeat:r.repeat}:void 0);c?(e.uniforms[r.sampler].value=c,e.uniforms[r.flag].value=1):m=!1}(m||ra()&&ia())&&(e.userData.__pbrBound=!0)}},e}function M(e,o,i){return e.userData.kind=o,typeof i=="number"&&(e.userData.__baseOpacity=i),e}function Va({color:e="ivoryPearl",rimColor:o="peachOchre",opacity:i=.22,rimPower:t=2.4,rimStrength:s=1.25,map:n=null,normalMap:m=null,roughnessMap:v=null,emissiveMap:r=null,texPrefix:c="vascular_veins",usePbrTextures:d=!0,uvScale:x=1,specStrength:p=.55}={}){const N=l(i,.22,0,1),y=d&&c?c:null,w=C(m,y,"normal"),g=C(v,y,"roughness"),S=C(r,y,"emissive"),F=a("sepiaMahogany").lerp(a("roseSepia"),.45),G=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uFillDirView:u.uFillDirView,uHeartPulse:u.uHeartPulse,uColor:{value:a(e,"ivoryPearl")},uDeepColor:{value:a("sepiaMahogany")},uRimColor:{value:a(o,"peachOchre")},uRimGlowColor:{value:a("honeyGold")},uSpecColor:{value:a("creamGlow")},uAoShadowColor:{value:F},uBaseOpacity:{value:N},uOpacity:{value:1},uRimPower:{value:l(t,2.4,.2,8)},uRimStrength:{value:l(s,1.25,0,4)},uBreath:{value:0},uSpecStrength:{value:l(p,.55,0,3)},uUvScale:{value:l(x,1,.05,32)},uUseVertexColor:{value:0},uMap:{value:n||A()},uHasMap:{value:n?1:0},uNormalMap:{value:w||ie()},uHasNormalMap:{value:w?1:0},uRoughnessMap:{value:g||A()},uHasRoughnessMap:{value:g?1:0},uEmissiveMap:{value:S||me()},uHasEmissiveMap:{value:S?1:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform vec3 uFillDirView;
      uniform float uHeartPulse;
      uniform vec3 uColor;
      uniform vec3 uDeepColor;
      uniform vec3 uRimColor;
      uniform vec3 uRimGlowColor;
      uniform vec3 uSpecColor;
      uniform vec3 uAoShadowColor;
      uniform float uBaseOpacity;
      uniform float uOpacity;
      uniform float uRimPower;
      uniform float uRimStrength;
      uniform float uBreath;
      uniform float uSpecStrength;
      uniform float uUvScale;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform sampler2D uNormalMap;
      uniform float uHasNormalMap;
      uniform sampler2D uRoughnessMap;
      uniform float uHasRoughnessMap;
      uniform sampler2D uEmissiveMap;
      uniform float uHasEmissiveMap;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vLocalNormal;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${ye}
      ${b}

      void main() {
        float triScale = uUvScale * 1.45;
        vec3 localN = icSafeNorm(vLocalNormal, vec3(0.0, 1.0, 0.0));
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        if (uHasNormalMap > 0.5) {
          // Dual-frequency triplanar detail normal (macro + 3.5x micro relief)
          vec3 nMacro = icTriplanarNormal(uNormalMap, vLocalPos, localN, N, vViewPosition, triScale, 0.42);
          vec3 nMicro = icTriplanarNormal(uNormalMap, vLocalPos, localN, nMacro, vViewPosition, triScale * 3.5, 0.18);
          N = icSafeNorm(nMicro, N);
        }

        vec3 Lkey = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));
        vec3 Lfill = icSafeNorm(uFillDirView, vec3(-0.58, 0.32, 0.42));
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 1e-4), uRimPower);
        float rimTight = pow(max(1.0 - ndotv, 1e-4), uRimPower * 1.8 + 1.0);
        float wrap = clamp((dot(N, Lkey) + 0.58) / 1.58, 0.0, 1.0);
        float fillWrap = clamp((dot(N, Lfill) + 0.52) / 1.52, 0.0, 1.0);

        float roughSample = uHasRoughnessMap > 0.5 ? icTriplanarSample(uRoughnessMap, vLocalPos, localN, triScale).g : 0.24;
        float rough = mix(0.22, clamp(roughSample, 0.08, 0.92), uHasRoughnessMap);
        float spec = icGgxSpec(N, V, Lkey, rough) * (0.48 + 0.42 * (1.0 - rough)) * uSpecStrength;

        vec3 texTint = uHasMap > 0.5 ? icTriplanarSample(uMap, vLocalPos, localN, triScale).rgb : vec3(1.0);
        vec3 emisTex = uHasEmissiveMap > 0.5 ? icTriplanarSample(uEmissiveMap, vLocalPos, localN, triScale).rgb : vec3(0.0);

        float breathWave = 0.93 + 0.07 * sin(uBreath * 6.2831853 + uTime * 0.45) + uHeartPulse * 0.03;
        float verticalSheen = 0.86 + 0.18 * smoothstep(-0.1, 1.7, vLocalPos.y);
        // Nocturnal midnight-indigo/amethyst curvature AO sculpting (never flat grey)
        vec3 aoSculpt = mix(uAoShadowColor * 0.72, vec3(1.08), clamp(vVertColor, 0.0, 1.0));

        vec3 litBody = uColor * texTint * (0.34 + 0.46 * wrap + 0.18 * fillWrap) * aoSculpt;
        vec3 coreCol = mix(uDeepColor * 0.48, litBody, 0.36 + 0.64 * wrap);
        vec3 rimBlend = mix(uRimColor, uRimGlowColor, 0.38) * 1.40;
        vec3 col = mix(coreCol, rimBlend, clamp(fresnel * uRimStrength, 0.0, 1.0));
        col += uSpecColor * (spec * (0.72 + 0.62 * fresnel) + rimTight * 0.48);
        col += emisTex * (0.24 + 0.28 * fresnel + uHeartPulse * 0.12);
        col *= breathWave * verticalSheen;
        col = icWarmGrade(col);

        float alpha = (uBaseOpacity * (0.36 + 2.15 * fresnel * uRimStrength) + spec * 0.22) * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);
        alpha = clamp(alpha, 0.0, 0.94);

        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:I}),W=y?[{assetName:`${y}_normal`,sampler:"uNormalMap",flag:"uHasNormalMap"},{assetName:`${y}_roughness`,sampler:"uRoughnessMap",flag:"uHasRoughnessMap"},{assetName:`${y}_emissive`,sampler:"uEmissiveMap",flag:"uHasEmissiveMap"}].filter(L=>re.has(L.assetName)):null;return D(G,W),M(G,"translucentBody",N)}function Da({color:e="coralCrimson",glowColor:o="honeyGold",translucency:i=.6,opacity:t=.88,map:s=null,normalMap:n=null,roughnessMap:m=null,emissiveMap:v=null,texPrefix:r=void 0,usePbrTextures:c=!0,uvScale:d=1}={}){const x=l(t,.88,0,1),p=c===!1?null:r===void 0?"vascular_veins":r,N=C(s,p,"albedo"),y=C(n,p,"normal"),w=C(m,p,"roughness"),g=C(v,p,"emissive"),S=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uFillDirView:u.uFillDirView,uHeartPulse:u.uHeartPulse,uBreath:u.uBreath,uColor:{value:a(e,"coralCrimson")},uDeepShadow:{value:a("sepiaMahogany")},uGlowColor:{value:a(o,"honeyGold")},uSpecColor:{value:a("creamGlow")},uTranslucency:{value:l(i,.6,0,1)},uPulse:{value:0},uIntensity:{value:.85},uBaseOpacity:{value:x},uOpacity:{value:1},uUvScale:{value:l(d,1,.05,32)},uUseVertexColor:{value:0},uMap:{value:N||A()},uHasMap:{value:N?1:0},uNormalMap:{value:y||ie()},uHasNormalMap:{value:y?1:0},uRoughnessMap:{value:w||A()},uHasRoughnessMap:{value:w?1:0},uEmissiveMap:{value:g||me()},uHasEmissiveMap:{value:g?1:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform vec3 uFillDirView;
      uniform float uHeartPulse;
      uniform float uBreath;
      uniform vec3 uColor;
      uniform vec3 uDeepShadow;
      uniform vec3 uGlowColor;
      uniform vec3 uSpecColor;
      uniform float uTranslucency;
      uniform float uPulse;
      uniform float uIntensity;
      uniform float uBaseOpacity;
      uniform float uOpacity;
      uniform float uUvScale;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform sampler2D uNormalMap;
      uniform float uHasNormalMap;
      uniform sampler2D uRoughnessMap;
      uniform float uHasRoughnessMap;
      uniform sampler2D uEmissiveMap;
      uniform float uHasEmissiveMap;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vLocalNormal;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${K}
      ${ye}
      ${b}

      void main() {
        float triScale = uUvScale * 1.65;
        vec3 localN = icSafeNorm(vLocalNormal, vec3(0.0, 1.0, 0.0));
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        if (uHasNormalMap > 0.5) {
          // Dual-frequency triplanar detail normal (macro + 3.5x micro relief)
          vec3 nMacro = icTriplanarNormal(uNormalMap, vLocalPos, localN, N, vViewPosition, triScale, 0.78);
          vec3 nMicro = icTriplanarNormal(uNormalMap, vLocalPos, localN, nMacro, vViewPosition, triScale * 3.5, 0.34);
          N = icSafeNorm(nMicro, N);
        }

        vec3 L = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));
        vec3 Lback = icSafeNorm(uFillDirView - L * 0.45, -L);

        float ndotl = dot(N, L);
        float wrap = clamp((ndotl + 0.52) / 1.52, 0.0, 1.0);
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 1e-4), 2.2);
        float sss = (pow(max(clamp(dot(V, -L) * 0.5 + 0.5, 0.0, 1.0), 1e-4), 2.2) + 0.38 * clamp(dot(N, Lback) * 0.5 + 0.5, 0.0, 1.0)) * uTranslucency;

        // Crisp GGX roughness-modulated wet biological specular highlights
        float roughSample = uHasRoughnessMap > 0.5 ? icTriplanarSample(uRoughnessMap, vLocalPos, localN, triScale).g : 0.28;
        float rough = mix(0.26, clamp(roughSample, 0.08, 0.92), uHasRoughnessMap);
        float wetSpec = icGgxSpec(N, V, L, rough) * (0.48 + 0.42 * (1.0 - rough));

        float mottling = icNoise3(vLocalPos * 5.8 + vec3(0.0, uTime * 0.04, 0.0));
        float fineCell = icNoise3(vLocalPos * 14.5);
        float detail = 0.82 + 0.20 * mottling + 0.08 * fineCell;
        float pulseGlow = 1.0 + max(uPulse, uHeartPulse * 0.25) * 0.24 + uBreath * 0.03;

        vec3 triAlb = uHasMap > 0.5 ? icTriplanarSample(uMap, vLocalPos, localN, triScale).rgb : vec3(1.0);
        vec3 texTint = mix(vec3(1.0), triAlb * 1.16, uHasMap * 0.72);
        vec3 emisTex = uHasEmissiveMap > 0.5 ? icTriplanarSample(uEmissiveMap, vLocalPos, localN, triScale).rgb : vec3(0.0);
        vec3 ao = mix(uDeepShadow * 0.82, vec3(1.08), clamp(vVertColor, 0.0, 1.0));

        vec3 shaded = mix(uDeepShadow * 0.65, uColor * texTint * detail, 0.26 + 0.74 * wrap) * ao;
        vec3 rimCol = uGlowColor * (fresnel * 0.92 + sss * 0.56) * (0.65 + 0.45 * uIntensity);
        vec3 col = (shaded + rimCol + uSpecColor * wetSpec * (0.62 + 0.48 * fresnel) + emisTex * (0.62 + 0.26 * uIntensity)) * pulseGlow;
        col = icWarmGrade(col);

        float alpha = uBaseOpacity * (0.82 + 0.18 * fresnel) * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,transparent:!0,depthWrite:!1,side:I}),F=p?[{assetName:`${p}_albedo`,sampler:"uMap",flag:"uHasMap"},{assetName:`${p}_normal`,sampler:"uNormalMap",flag:"uHasNormalMap"},{assetName:`${p}_roughness`,sampler:"uRoughnessMap",flag:"uHasRoughnessMap"},{assetName:`${p}_emissive`,sampler:"uEmissiveMap",flag:"uHasEmissiveMap"}].filter(G=>re.has(G.assetName)):null;return D(S,F),M(S,"organ",x)}function Ta({color:e="ivoryPearl",sheen:o="peachOchre",opacity:i=.72,map:t=null,normalMap:s=null,roughnessMap:n=null,uvScale:m=2,usePbrTextures:v=!0}={}){const r=l(i,.72,0,1),c=v?"membrane_organic":null,d=C(t,c,"albedo"),x=C(s,c,"normal"),p=C(n,c,"roughness"),N=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uBreath:u.uBreath,uColor:{value:a(e,"ivoryPearl")},uDeepColor:{value:a("sepiaMahogany")},uSheen:{value:a(o,"peachOchre")},uIridAccent:{value:a("roseSepia")},uSpecColor:{value:a("creamGlow")},uRipple:{value:0},uRippleOrigin:{value:new Z(0,0,0)},uBaseOpacity:{value:r},uOpacity:{value:1},uUvScale:{value:l(m,2,.1,32)},uUseVertexColor:{value:0},uMap:{value:d||A()},uHasMap:{value:d?1:0},uNormalMap:{value:x||ie()},uHasNormalMap:{value:x?1:0},uRoughnessMap:{value:p||A()},uHasRoughnessMap:{value:p?1:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform float uBreath;
      uniform vec3 uColor;
      uniform vec3 uDeepColor;
      uniform vec3 uSheen;
      uniform vec3 uIridAccent;
      uniform vec3 uSpecColor;
      uniform float uRipple;
      uniform vec3 uRippleOrigin;
      uniform float uBaseOpacity;
      uniform float uOpacity;
      uniform float uUvScale;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform sampler2D uNormalMap;
      uniform float uHasNormalMap;
      uniform sampler2D uRoughnessMap;
      uniform float uHasRoughnessMap;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${K}
      ${ta}
      ${b}

      void main() {
        vec2 tiledUv = vUv * uUvScale + vec2(uTime * 0.008, -uTime * 0.006);
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        if (uHasNormalMap > 0.5) {
          vec3 mapN = texture2D(uNormalMap, tiledUv).xyz;
          N = icPerturbNormal(N, V, tiledUv, mapN, 0.78);
        }

        vec3 L = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));
        float wrap = clamp((dot(N, L) + 0.55) / 1.55, 0.0, 1.0);
        float fresnel = pow(max(1.0 - clamp(dot(N, V), 0.0, 1.0), 1e-4), 2.15);

        float rough = mix(0.26, texture2D(uRoughnessMap, tiledUv).g, uHasRoughnessMap);
        vec3 H = icSafeNorm(L + V, N);
        float spec = pow(max(clamp(dot(N, H), 0.0, 1.0), 1e-4), mix(54.0, 14.0, clamp(rough, 0.0, 1.0))) * 0.50;

        float dist = length(vWorldPos - uRippleOrigin);
        float wave = sin(dist * 7.5 - uTime * 3.4) * exp(-dist * 0.45);
        float rippleRing = clamp((wave * 0.5 + 0.5) * uRipple, 0.0, 1.0);
        float shimmer = icNoise3(vLocalPos * 3.5 + vec3(uTime * 0.08, 0.0, uTime * 0.06));

        vec3 texAlb = mix(vec3(1.0), texture2D(uMap, tiledUv).rgb * 1.15, uHasMap);
        vec3 litSurface = uColor * texAlb * (0.36 + 0.44 * wrap + 0.16 * shimmer);
        vec3 baseCol = mix(uDeepColor * 0.46, litSurface, 0.38 + 0.62 * wrap);
        vec3 sheenTint = mix(uSheen, uIridAccent, 0.24 * (1.0 - fresnel)) * 1.35;
        vec3 col = mix(baseCol, sheenTint, clamp(fresnel * 0.84 + rippleRing * 0.66, 0.0, 1.0));
        col += uSheen * (rippleRing * 0.46 + uBreath * 0.03) + uSpecColor * spec * (0.65 + 0.65 * fresnel);
        col = icWarmGrade(col);

        float alpha = uBaseOpacity * (0.50 + 0.50 * fresnel + 0.24 * rippleRing) * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
      }
    `,transparent:!0,depthWrite:!1,side:pe,forceSinglePass:!0}),y=c?[{assetName:`${c}_albedo`,sampler:"uMap",flag:"uHasMap"},{assetName:`${c}_normal`,sampler:"uNormalMap",flag:"uHasNormalMap"},{assetName:`${c}_roughness`,sampler:"uRoughnessMap",flag:"uHasRoughnessMap"}]:null;return D(N,y),M(N,"membrane",r)}function Ha({instanced:e=!0}={}){const o=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uFillDirView:u.uFillDirView,uRipple:{value:0},uRippleOrigin:{value:new Z(0,0,-1.8)},uCalm:{value:0},uCoreColor:{value:a("umberMid")},uShadowColor:{value:a("velvetUmber")},uIridA:{value:a("honeyGold")},uIridB:{value:a("peachOchre")},uIridC:{value:a("roseSepia")},uIridD:{value:a("botanicalSage")},uSpecColor:{value:a("creamGlow")},uBaseOpacity:{value:.96},uOpacity:{value:1}},vertexShader:`
      uniform float uTime;
      uniform float uRipple;
      uniform vec3 uRippleOrigin;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vWorldPos;
      varying float vWave;

      void main() {
        vec4 localPos = vec4(position, 1.0);
        vec3 localNormal = normal;
        #ifdef USE_INSTANCING
          localPos = instanceMatrix * localPos;
          localNormal = mat3(instanceMatrix) * localNormal;
          vec3 rawNormalView = mat3(viewMatrix) * mat3(modelMatrix) * localNormal;
        #else
          vec3 rawNormalView = normalMatrix * localNormal;
        #endif

        vec4 worldPos = modelMatrix * localPos;
        float dist = length(worldPos.xz - uRippleOrigin.xz);
        // Gentle bi-directional ocean-like fluid membrane undulation
        float swell = sin(worldPos.x * 1.15 + worldPos.z * 0.95 + uTime * 1.1) * 0.018
                    + cos(worldPos.x * 0.72 - worldPos.z * 1.35 + uTime * 0.85) * 0.012;
        float rWave = sin(dist * 5.2 - uTime * 4.0) * exp(-dist * 0.35) * uRipple * 0.09;
        worldPos.y += swell + rWave;

        vWave = clamp(0.5 + rWave * 6.5 + swell * 8.0, 0.0, 1.0);
        vWorldPos = worldPos.xyz;
        vec4 mvPosition = viewMatrix * worldPos;
        vViewPosition = -mvPosition.xyz;
        vNormalView = dot(rawNormalView, rawNormalView) > 1e-10 ? normalize(rawNormalView) : vec3(0.0, 0.0, 1.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform vec3 uFillDirView;
      uniform float uRipple;
      uniform float uCalm;
      uniform vec3 uCoreColor;
      uniform vec3 uShadowColor;
      uniform vec3 uIridA;
      uniform vec3 uIridB;
      uniform vec3 uIridC;
      uniform vec3 uIridD;
      uniform vec3 uSpecColor;
      uniform float uBaseOpacity;
      uniform float uOpacity;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vWorldPos;
      varying float vWave;

      ${V}
      ${b}

      void main() {
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        vec3 L1 = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));
        vec3 L2 = icSafeNorm(uFillDirView, vec3(-0.58, 0.32, 0.42));

        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 1e-4), 2.35);
        // Crisp spherical shading with deep velvety midnight-indigo crevices between packed beads
        float diff = clamp(dot(N, L1) * 0.72 + 0.28, 0.0, 1.0);
        float crevice = smoothstep(-0.35, 0.58, N.y);
        float fill = clamp(dot(N, L2) * 0.35 + 0.15, 0.0, 1.0);

        // Crisp wet starlight-aqua glint (stays below Bloom whiteout)
        vec3 H1 = icSafeNorm(L1 + V, N);
        float specSharp = pow(max(clamp(dot(N, H1), 0.0, 1.0), 1e-4), 62.0);
        float specBroad = pow(max(clamp(dot(N, H1), 0.0, 1.0), 1e-4), 16.0);

        // Rich amethyst-violet / electric-cyan / emerald sheen variation across beads (pandora_synapse_lotus)
        float beadShift = 0.5 + 0.5 * sin(vWorldPos.x * 2.3 + vWorldPos.z * 1.9);
        float film = fract(fresnel * 1.15 + beadShift * 0.45 + uTime * 0.022);
        vec3 irid;
        if (film < 0.33) {
          irid = mix(uIridC, uIridA * 0.86, film / 0.33);
        } else if (film < 0.66) {
          irid = mix(uIridA * 0.86, uIridD * 0.82, (film - 0.33) / 0.33);
        } else {
          irid = mix(uIridD * 0.82, mix(uIridB * 0.78, uIridC, 0.55), (film - 0.66) / 0.34);
        }

        vec3 calmMix = mix(irid, uIridD * 0.92, clamp(uCalm, 0.0, 1.0));
        vec3 baseTint = mix(uCoreColor * 0.88, uIridC * 0.52, 0.25 + 0.38 * beadShift);
        vec3 lit = mix(uShadowColor * 0.55, baseTint * (0.42 + 0.58 * diff + 0.16 * fill), 0.22 + 0.78 * crevice);
        vec3 col = mix(lit, calmMix * (0.46 + 0.54 * crevice), 0.22 + 0.42 * fresnel);
        col += uSpecColor * (specSharp * 0.48 + specBroad * 0.08) * crevice;
        col += uIridA * (vWave * uRipple * 0.36 + fresnel * 0.18);
        col = icWarmGrade(col);

        float alpha = uBaseOpacity * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,transparent:!0,depthWrite:!0,side:I});return o.userData.instancedHint=!!e,M(o,"lipid",.95)}function Ba({color:e="coralCrimson",flowColor:o="honeyGold",map:i=null,normalMap:t=null,roughnessMap:s=null,emissiveMap:n=null,uvScale:m=4,usePbrTextures:v=!0}={}){const r=v?"vascular_veins":null,c=C(i,r,"albedo"),d=C(t,r,"normal"),x=C(s,r,"roughness"),p=C(n,r,"emissive"),N=v?q("caustic_warm"):null,y=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uHeartPulse:u.uHeartPulse,uBreath:u.uBreath,uColor:{value:a(e,"coralCrimson")},uDeepColor:{value:a("rubyDeep")},uAbyssColor:{value:a("velvetUmber")},uFlowColor:{value:a(o,"honeyGold")},uRoseVeinColor:{value:a("coralCrimson")},uSpecColor:{value:a("creamGlow")},uFlow:{value:1},uPulse:{value:0},uBaseOpacity:{value:.94},uOpacity:{value:1},uUvScale:{value:l(m,4,.2,32)},uUseVertexColor:{value:0},uMap:{value:c||A()},uHasMap:{value:c?1:0},uNormalMap:{value:d||ie()},uHasNormalMap:{value:d?1:0},uRoughnessMap:{value:x||A()},uHasRoughnessMap:{value:x?1:0},uEmissiveMap:{value:p||me()},uHasEmissiveMap:{value:p?1:0},uCausticMap:{value:N||me()},uHasCausticMap:{value:N?1:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform float uHeartPulse;
      uniform float uBreath;
      uniform vec3 uColor;
      uniform vec3 uDeepColor;
      uniform vec3 uAbyssColor;
      uniform vec3 uFlowColor;
      uniform vec3 uRoseVeinColor;
      uniform vec3 uSpecColor;
      uniform float uFlow;
      uniform float uPulse;
      uniform float uBaseOpacity;
      uniform float uOpacity;
      uniform float uUvScale;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform sampler2D uNormalMap;
      uniform float uHasNormalMap;
      uniform sampler2D uRoughnessMap;
      uniform float uHasRoughnessMap;
      uniform sampler2D uEmissiveMap;
      uniform float uHasEmissiveMap;
      uniform sampler2D uCausticMap;
      uniform float uHasCausticMap;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${K}
      ${ta}
      ${b}

      void main() {
        vec2 tissueUv = vec2(vUv.x * uUvScale * 2.5, vUv.y * uUvScale);
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        if (uHasNormalMap > 0.5) {
          vec3 mapN = texture2D(uNormalMap, tissueUv).xyz;
          N = icPerturbNormal(N, V, tissueUv, mapN, 0.92);
        }

        vec3 L = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));
        float wrap = clamp((dot(N, L) + 0.52) / 1.52, 0.0, 1.0);
        float fresnel = pow(max(1.0 - clamp(dot(N, V), 0.0, 1.0), 1e-4), 2.15);

        float rough = mix(0.24, texture2D(uRoughnessMap, tissueUv).g, uHasRoughnessMap);
        vec3 H = icSafeNorm(L + V, N);
        float wetSpec = pow(max(clamp(dot(N, H), 0.0, 1.0), 1e-4), mix(60.0, 16.0, clamp(rough, 0.0, 1.0))) * 0.52;

        // Periodic circumferential sampling along vUv.y (cos/sin TAU) eliminates the 12 o'clock seam
        float theta = vUv.y * 6.28318530718;
        float cT = cos(theta);
        float sT = sin(theta);
        float scrollU = vUv.x * 16.0 - uTime * (0.28 + 0.35 * uFlow);
        float fiber = icNoise3(vec3(scrollU, cT * 2.2 + uTime * 0.04, sT * 2.2 - uTime * 0.03));
        // Branching bioluminescent cyan & rose capillary veins laced along the deep plum canyon wall
        float veinWarp = icNoise3(vec3(vUv.x * 10.0, cT * 2.8, sT * 2.8));
        float cyanRidge = 1.0 - abs(sin(theta * 5.0 + vUv.x * 18.0 + veinWarp * 5.2));
        float roseRidge = 1.0 - abs(sin(theta * 7.0 - vUv.x * 14.0 + fiber * 4.8));
        float cyanVeins = pow(max(cyanRidge, 1e-4), 8.5);
        float roseVeins = pow(max(roseRidge, 1e-4), 9.5);

        float rings = 0.5 + 0.5 * sin(vUv.x * 46.0 - uTime * 1.4 * uFlow);
        float livePulse = max(uPulse, uHeartPulse * 0.38);
        float pulseSwell = 1.0 + livePulse * 0.20 * smoothstep(0.3, 1.0, rings) + uBreath * 0.03;

        vec3 texAlb = mix(vec3(1.0), texture2D(uMap, tissueUv).rgb * 1.15, uHasMap);
        vec3 texEmis = texture2D(uEmissiveMap, tissueUv).rgb * uHasEmissiveMap;

        vec2 causticUv = vec2(vUv.x * 5.0 - uTime * 0.14 * max(0.3, uFlow), vUv.y * 3.0 + sin(uTime * 0.25) * 0.08);
        vec3 caustic = texture2D(uCausticMap, causticUv).rgb * uHasCausticMap;

        // Deep nocturnal plum-crimson muscular tissue (velvetUmber -> rubyDeep -> luminous rose highlights)
        vec3 darkPlum = mix(uAbyssColor, uDeepColor, 0.52 + 0.48 * wrap);
        vec3 wall = mix(darkPlum, uColor * 0.58, 0.22 + 0.42 * wrap * (0.68 + 0.38 * fiber)) * texAlb;
        float streaks = smoothstep(0.64, 0.94, fiber) * 0.42;
        vec3 col = wall * pulseSwell;
        col += texEmis * (0.82 + 0.38 * livePulse);
        // Luminous cyan & neon-rose bioluminescent veins pulsing with heartbeat flow
        col += uFlowColor * (cyanVeins * (0.76 + 0.42 * livePulse) + streaks + fresnel * 0.58);
        col += uRoseVeinColor * (roseVeins * (0.64 + 0.46 * livePulse) + fresnel * 0.22);
        col += caustic * 0.32;
        col += uSpecColor * wetSpec * (0.55 + 0.60 * fresnel);
        col = icWarmGrade(col);

        float alpha = uBaseOpacity * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,transparent:!0,depthWrite:!0,side:ke}),w=r?[{assetName:`${r}_albedo`,sampler:"uMap",flag:"uHasMap"},{assetName:`${r}_normal`,sampler:"uNormalMap",flag:"uHasNormalMap"},{assetName:`${r}_roughness`,sampler:"uRoughnessMap",flag:"uHasRoughnessMap"},{assetName:`${r}_emissive`,sampler:"uEmissiveMap",flag:"uHasEmissiveMap"},{assetName:"caustic_warm",sampler:"uCausticMap",flag:"uHasCausticMap"}]:null;return D(y,w),M(y,"vesselWall",.94)}function Oa(){const e=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uFillDirView:u.uFillDirView,uCoreColor:{value:a("rubyDeep")},uEdgeColor:{value:a("coralCrimson")},uRimColor:{value:a("terracotta")},uSpecColor:{value:a("creamGlow")},uBaseOpacity:{value:.9},uOpacity:{value:1},uUseVertexColor:{value:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform vec3 uFillDirView;
      uniform vec3 uCoreColor;
      uniform vec3 uEdgeColor;
      uniform vec3 uRimColor;
      uniform vec3 uSpecColor;
      uniform float uBaseOpacity;
      uniform float uOpacity;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vLocalNormal;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${K}
      ${ye}
      ${b}

      void main() {
        vec3 baseN = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));

        // Subtle organic cellular membrane micro-ripple normal perturbation
        vec3 pCell = vLocalPos * 18.0 + vec3(uTime * 0.06, -uTime * 0.04, uTime * 0.05);
        float c0 = icNoise3(pCell) * 0.65 + icNoise3(pCell * 2.15) * 0.35;
        float cx = icNoise3(pCell + vec3(0.18, 0.0, 0.0)) * 0.65 + icNoise3((pCell + vec3(0.18, 0.0, 0.0)) * 2.15) * 0.35;
        float cy = icNoise3(pCell + vec3(0.0, 0.18, 0.0)) * 0.65 + icNoise3((pCell + vec3(0.0, 0.18, 0.0)) * 2.15) * 0.35;
        float cz = icNoise3(pCell + vec3(0.0, 0.0, 0.18)) * 0.65 + icNoise3((pCell + vec3(0.0, 0.0, 0.18)) * 2.15) * 0.35;
        vec3 rippleGrad = vec3(cx - c0, cy - c0, cz - c0);
        vec3 N = icSafeNorm(baseN + rippleGrad * 0.42, baseN);

        vec3 L = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));
        vec3 Lfill = icSafeNorm(uFillDirView, vec3(-0.58, 0.32, 0.42));

        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 1e-4), 2.35);
        float wrap = clamp((dot(N, L) + 0.58) / 1.58, 0.0, 1.0);
        float fillWrap = clamp((dot(N, Lfill) + 0.50) / 1.50, 0.0, 1.0);

        // Translucent biconcave thickness & backlit ruby-magenta subsurface scattering
        float radial = clamp(length(vLocalPos.xz) / 0.30, 0.0, 1.0);
        float dimpleThin = 1.0 - smoothstep(0.08, 0.72, radial);
        float backScatter = pow(max(clamp(dot(V, -L) * 0.5 + 0.5, 0.0, 1.0), 1e-4), 2.1);
        float sss = (0.34 + 0.66 * backScatter) * (0.45 + 0.55 * dimpleThin);

        // Velvety satin clearcoat strictly capped <= 0.24 (kills glossy plastic candy look)
        float satinRough = mix(0.42, 0.54, c0);
        float satinSpec = min(0.24, icGgxSpec(N, V, L, satinRough) * (0.14 + 0.10 * fresnel));

        // Rich velvety ruby-plum thick rim transitioning to translucent backlit magenta-crimson dimple
        vec3 bodyCol = mix(uCoreColor * 0.66, uEdgeColor * 0.84, 0.24 + 0.52 * wrap + 0.18 * fillWrap);
        vec3 sssTint = mix(uEdgeColor, uRimColor, 0.44) * sss * (0.58 + 0.28 * dimpleThin);
        vec3 rimTrans = mix(uEdgeColor, uRimColor, 0.55) * fresnel * (0.42 + 0.30 * backScatter);
        vec3 col = bodyCol * (0.90 + 0.16 * c0) + sssTint + rimTrans + uSpecColor * satinSpec;
        col = icWarmGrade(col);

        float alpha = uBaseOpacity * (0.86 + 0.14 * fresnel - 0.10 * dimpleThin * backScatter) * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
      }
    `,transparent:!0,depthWrite:!0,side:I});return D(e),M(e,"rbc",.9)}function _a({color:e="honeyGold",width:o=1,additive:i=!0}={}){const t=new P({uniforms:{uTime:u.uTime,uColor:{value:a(e,"honeyGold")},uCoreColor:{value:a("creamGlow")},uHead:{value:.5},uTail:{value:.28},uWidth:{value:l(o,1,.1,4)},uIntensity:{value:1.4},uBaseOpacity:{value:.92},uOpacity:{value:1},uUseVertexColor:{value:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uCoreColor;
      uniform float uHead;
      uniform float uTail;
      uniform float uWidth;
      uniform float uIntensity;
      uniform float uBaseOpacity;
      uniform float uOpacity;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${b}

      void main() {
        float t = vUv.x;
        float distBehind = uHead - t;
        if (distBehind < 0.0) {
          distBehind += 1.0;
        }
        float tailLen = max(uTail, 0.04);
        float pulse = exp(-distBehind / (tailLen * 0.48)) * smoothstep(0.0, 0.03, 1.0 - distBehind);
        float _sd = min(abs(t - uHead), 1.0 - abs(t - uHead)) / 0.032;
        float leadingSpark = exp(-_sd * _sd);

        float across = abs(vUv.y - 0.5) * 2.0;
        float edgeFade = smoothstep(1.0, max(0.05, 1.0 - 0.68 * clamp(uWidth, 0.2, 1.5)), across);
        float ambientStrand = 0.24 + 0.09 * sin(t * 18.0 - uTime * 2.0);
        float energy = clamp(ambientStrand + pulse * 0.98 + leadingSpark * 0.95, 0.0, 1.9);

        vec3 col = mix(uColor, uCoreColor, clamp(leadingSpark * 0.85 + pulse * 0.38, 0.0, 1.0));
        col *= energy * uIntensity;
        col = icWarmGrade(col);

        float alpha = uBaseOpacity * (0.28 + 0.72 * clamp(pulse + leadingSpark, 0.0, 1.0)) * (0.5 + 0.5 * edgeFade) * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,transparent:!0,depthWrite:!1,blending:i?he:oa,side:I});return D(t),M(t,"energyRibbon",.92)}function wa({color:e="honeyGold",size:o=.05,opacity:i=.8,additive:t=!0,softDust:s=!1}={}){const n=l(i,.8,0,1),m=s?"dust_mote_soft":"bokeh_glow",v=q(m)||q("bokeh_glow"),r=new P({uniforms:{uTime:u.uTime,uBreath:u.uBreath,uColor:{value:a(e,"honeyGold")},uCoreColor:{value:a("creamGlow")},uSize:{value:l(o,.05,.002,4)},uBaseOpacity:{value:n},uOpacity:{value:1},uPixelRatio:{value:1},uUseSizeAttr:{value:0},uUseAlphaAttr:{value:0},uSpriteMap:{value:v||A()},uHasSpriteMap:{value:v?1:0}},vertexShader:`
      uniform float uTime;
      uniform float uSize;
      uniform float uPixelRatio;
      uniform float uUseSizeAttr;
      uniform float uUseAlphaAttr;

      attribute float aSize;
      attribute float aAlpha;

      varying float vAlpha;
      varying vec3 vViewPosition;

      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPosition.xyz;
        float dist = max(length(vViewPosition), 0.12);
        float pSize = mix(uSize, aSize, uUseSizeAttr);
        gl_PointSize = clamp(pSize * uPixelRatio * (350.0 / dist), 1.5, 96.0);
        float twinkle = 0.86 + 0.14 * sin(uTime * 1.9 + position.x * 7.3 + position.z * 5.1);
        vAlpha = mix(1.0, aAlpha, uUseAlphaAttr) * twinkle;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uBreath;
      uniform vec3 uColor;
      uniform vec3 uCoreColor;
      uniform float uBaseOpacity;
      uniform float uOpacity;
      uniform sampler2D uSpriteMap;
      uniform float uHasSpriteMap;

      varying float vAlpha;
      varying vec3 vViewPosition;

      ${V}
      ${b}

      void main() {
        vec2 c = gl_PointCoord - vec2(0.5);
        float r = length(c) * 2.0;
        // Strict radial cutoff before quad corners — zero square pixels ever
        if (r >= 0.98) discard;

        float radialEdge = smoothstep(0.98, 0.52, r);
        float gaussHalo = exp(-r * r * 3.2) * radialEdge;
        float core = exp(-r * r * 9.5);

        float shapeAlpha = gaussHalo;
        if (uHasSpriteMap > 0.5) {
          vec4 sp = texture2D(uSpriteMap, gl_PointCoord);
          // Blend PNG bokeh alpha with analytical edge guard for guaranteed circularity
          shapeAlpha = sp.a * radialEdge;
          core = max(core * 0.5, sp.a * sp.a * 0.85);
        }

        vec3 col = mix(uColor, uCoreColor, clamp(core * 0.72, 0.0, 1.0)) * (0.90 + 0.65 * core);
        col = icWarmGrade(col);
        float alpha = shapeAlpha * vAlpha * (0.94 + 0.06 * uBreath) * uBaseOpacity * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);
        if (alpha < 0.003) discard;

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,transparent:!0,depthWrite:!1,blending:t?he:oa});return r.onBeforeRender=(c,d,x,p)=>{if(r.uniforms.uUseSizeAttr.value=p?.getAttribute?.("aSize")?1:0,r.uniforms.uUseAlphaAttr.value=p?.getAttribute?.("aAlpha")?1:0,c&&typeof c.getPixelRatio=="function"&&(r.uniforms.uPixelRatio.value=Math.min(c.getPixelRatio(),2)),r.uniforms.uHasSpriteMap.value<.5){const N=q(m)||q("bokeh_glow");N&&(r.uniforms.uSpriteMap.value=N,r.uniforms.uHasSpriteMap.value=1)}},M(r,"glowPoints",n)}function Fa({baseColor:e="peachOchre",tipColor:o="honeyGold"}={}){const i=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uFillDirView:u.uFillDirView,uBreath:u.uBreath,uBaseColor:{value:a(e,"peachOchre")},uShadowBaseColor:{value:a("sepiaMahogany")},uVioletColor:{value:a("roseSepia")},uOrchidColor:{value:a("terracotta")},uTipColor:{value:a(o,"honeyGold")},uSomaGlowColor:{value:a("coralCrimson")},uPatinaColor:{value:a("umberMid")},uFireColor:{value:a("honeyGold")},uSpecColor:{value:a("creamGlow")},uDensity:{value:.85},uFire:{value:.25},uFireHz:{value:1},uPatina:{value:0},uBaseOpacity:{value:.94},uOpacity:{value:1},uUseVertexColor:{value:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform vec3 uFillDirView;
      uniform float uBreath;
      uniform vec3 uBaseColor;
      uniform vec3 uShadowBaseColor;
      uniform vec3 uVioletColor;
      uniform vec3 uOrchidColor;
      uniform vec3 uTipColor;
      uniform vec3 uSomaGlowColor;
      uniform vec3 uPatinaColor;
      uniform vec3 uFireColor;
      uniform vec3 uSpecColor;
      uniform float uDensity;
      uniform float uFire;
      uniform float uFireHz;
      uniform float uPatina;
      uniform float uBaseOpacity;
      uniform float uOpacity;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${K}
      ${b}

      void main() {
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        vec3 L = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));
        vec3 Lfill = icSafeNorm(uFillDirView, vec3(-0.58, 0.32, 0.42));
        vec3 H = icSafeNorm(L + V, N);

        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float wrap = clamp((dot(N, L) + 0.48) / 1.48, 0.0, 1.0);
        float fillWrap = clamp((dot(N, Lfill) + 0.42) / 1.42, 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 1e-4), 2.1);
        float backScatter = pow(max(clamp(dot(V, -L) * 0.5 + 0.5, 0.0, 1.0), 1e-4), 2.0);
        float spec = pow(max(clamp(dot(N, H), 0.0, 1.0), 1e-4), 46.0) * 0.24;

        float tipMask = clamp(vUv.y, 0.0, 1.0);
        float camDist = length(vViewPosition);
        // Subtle distance/width soft fade on ultra-thin tips to curb dotted sub-pixel aliasing
        float tipThinFade = mix(1.0, 1.0 - smoothstep(6.5, 18.0, camDist) * 0.58, smoothstep(0.62, 0.96, tipMask));

        float noisePatch = icNoise3(vLocalPos * 2.8);
        float fib = 0.86 + 0.14 * sin(vUv.x * 24.0 + noisePatch * 4.0);

        // Deep nocturnal midnight-indigo/amethyst trunks ascending into orchid-violet & electric-cyan tips
        vec3 trunkLit = mix(uVioletColor * 0.68, uBaseColor * 0.62, 0.38);
        vec3 sculptedBase = mix(uShadowBaseColor * 0.72, trunkLit, 0.24 + 0.76 * wrap);
        vec3 orchidMid = mix(uOrchidColor * 0.92, uTipColor * 1.04, smoothstep(0.35, 0.92, tipMask));
        vec3 bioBranch = mix(sculptedBase, orchidMid, smoothstep(0.14, 0.94, tipMask) * (0.42 + 0.52 * uDensity));
        vec3 weathered = mix(bioBranch, uPatinaColor * 0.62, clamp(uPatina * (0.55 + 0.45 * noisePatch), 0.0, 0.85));

        // Bioluminescent rose-coral soma glow near the lower trunk / soma region
        float somaMask = smoothstep(0.0, 0.16, tipMask) * (1.0 - smoothstep(0.18, 0.42, tipMask))
                       + (1.0 - smoothstep(0.0, 0.16, tipMask)) * 0.65;

        float safeHz = clamp(uFireHz, 0.1, 2.8);
        float fireWave = sin(vLocalPos.y * 2.4 - uTime * safeHz * 6.2831853) * 0.5 + 0.5;
        float firePulse = pow(max(fireWave, 1e-4), 4.0) * clamp(uFire, 0.0, 1.0) * 0.38;

        vec3 col = weathered * (0.34 + 0.48 * wrap + 0.14 * fillWrap) * fib;
        // Glowing orchid-violet -> electric-cyan backlit rim & luminous wisteria tips
        vec3 rimGlowCol = mix(uOrchidColor, uTipColor, smoothstep(0.22, 0.82, tipMask));
        col += rimGlowCol * fresnel * (0.52 + 0.48 * backScatter) * (0.58 + 0.45 * uDensity);
        col += uTipColor * smoothstep(0.58, 0.98, tipMask) * (0.28 + 0.32 * uDensity) * (1.0 - 0.55 * uPatina);
        // Rose-coral soma heart radiance
        col += uSomaGlowColor * somaMask * (0.30 + 0.22 * (1.0 - ndotv) + 0.07 * uBreath) * (1.0 - 0.45 * uPatina);
        col += uSpecColor * spec * (0.42 + 0.55 * fresnel) * tipThinFade;
        col += mix(uFireColor, uSpecColor, 0.30) * firePulse * (0.78 + 0.95 * tipMask);
        col = icWarmGrade(col);

        float alpha = uBaseOpacity * (0.78 + 0.22 * max(uDensity * 0.6, fresnel)) * tipThinFade * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,transparent:!0,depthWrite:!0,side:I});return D(i),M(i,"dendrite",.94)}function Ga({map:e=null,normalMap:o=null,roughnessMap:i=null,emissiveMap:t=null,opacity:s=.8,uvScale:n=2.5,usePbrTextures:m=!0}={}){const v=l(s,.8,0,1),r=m?"myocardium":null,c=C(e,r,"albedo"),d=C(o,r,"normal"),x=C(i,r,"roughness"),p=C(t,r,"emissive"),N=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uHeartPulse:u.uHeartPulse,uBaseColor:{value:a("coralCrimson")},uDeepColor:{value:a("rubyDeep")},uRimColor:{value:a("peachOchre")},uConductionColor:{value:a("honeyGold")},uSpecColor:{value:a("creamGlow")},uBeat:{value:0},uConduction:{value:0},uBaseOpacity:{value:v},uOpacity:{value:1},uUvScale:{value:l(n,2.5,.1,32)},uUseVertexColor:{value:0},uMap:{value:c||A()},uHasMap:{value:c?1:0},uNormalMap:{value:d||ie()},uHasNormalMap:{value:d?1:0},uRoughnessMap:{value:x||A()},uHasRoughnessMap:{value:x?1:0},uEmissiveMap:{value:p||me()},uHasEmissiveMap:{value:p?1:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform float uHeartPulse;
      uniform vec3 uBaseColor;
      uniform vec3 uDeepColor;
      uniform vec3 uRimColor;
      uniform vec3 uConductionColor;
      uniform vec3 uSpecColor;
      uniform float uBeat;
      uniform float uConduction;
      uniform float uBaseOpacity;
      uniform float uOpacity;
      uniform float uUvScale;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform sampler2D uNormalMap;
      uniform float uHasNormalMap;
      uniform sampler2D uRoughnessMap;
      uniform float uHasRoughnessMap;
      uniform sampler2D uEmissiveMap;
      uniform float uHasEmissiveMap;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vLocalNormal;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${K}
      ${ye}
      ${b}

      void main() {
        float triScale = uUvScale * 0.42;
        vec3 localN = icSafeNorm(vLocalNormal, vec3(0.0, 1.0, 0.0));
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        if (uHasNormalMap > 0.5) {
          // Dual-frequency triplanar detail normal (macro cardiac bundles + 3.5x micro striations)
          vec3 nMacro = icTriplanarNormal(uNormalMap, vLocalPos, localN, N, vViewPosition, triScale, 0.92);
          vec3 nMicro = icTriplanarNormal(uNormalMap, vLocalPos, localN, nMacro, vViewPosition, triScale * 3.5, 0.40);
          N = icSafeNorm(nMicro, N);
        }

        vec3 L = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));
        float wrap = clamp((dot(N, L) + 0.52) / 1.52, 0.0, 1.0);
        float fresnel = pow(max(1.0 - clamp(dot(N, V), 0.0, 1.0), 1e-4), 2.1);

        float roughSample = uHasRoughnessMap > 0.5 ? icTriplanarSample(uRoughnessMap, vLocalPos, localN, triScale).g : 0.24;
        float rough = mix(0.24, clamp(roughSample, 0.08, 0.90), uHasRoughnessMap);
        float wetSpec = icGgxSpec(N, V, L, rough) * (0.52 + 0.44 * (1.0 - rough));

        float fibers = 0.5 + 0.5 * sin(vLocalPos.x * 11.0 + vLocalPos.y * 7.0 + icNoise3(vLocalPos * 2.5) * 3.0);
        float hNorm = clamp((vLocalPos.y + 2.8) / 5.6, 0.0, 1.0);
        float wavePos = 1.0 - uConduction;
        float _cd = (hNorm - wavePos) / 0.14;
        float conductionBand = exp(-_cd * _cd);
        float liveBeat = clamp(max(uBeat, uHeartPulse * 0.32), 0.0, 1.0);
        float beatLuma = 1.0 + liveBeat * 0.22;

        vec3 triAlb = uHasMap > 0.5 ? icTriplanarSample(uMap, vLocalPos, localN, triScale).rgb : vec3(1.0);
        vec3 texAlb = mix(vec3(1.0), triAlb * 1.15, uHasMap);
        vec3 texEmis = uHasEmissiveMap > 0.5 ? icTriplanarSample(uEmissiveMap, vLocalPos, localN, triScale).rgb : vec3(0.0);
        vec3 ao = mix(uDeepColor * 0.72, vec3(1.10), clamp(vVertColor, 0.0, 1.0));

        vec3 muscle = mix(uDeepColor * 0.62, uBaseColor * 0.86, 0.32 + 0.58 * wrap) * (0.84 + 0.20 * fibers) * texAlb * ao;
        vec3 col = muscle * beatLuma;
        col += uRimColor * fresnel * 0.70;
        col += uConductionColor * conductionBand * 0.92;
        col += uSpecColor * wetSpec * (0.60 + 0.52 * fresnel) + texEmis * (0.84 + 0.42 * liveBeat);
        col = icWarmGrade(col);

        float alpha = uBaseOpacity * (0.72 + 0.28 * fresnel) * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
      }
    `,transparent:!0,depthWrite:!1,side:pe,forceSinglePass:!0}),y=r?[{assetName:`${r}_albedo`,sampler:"uMap",flag:"uHasMap"},{assetName:`${r}_normal`,sampler:"uNormalMap",flag:"uHasNormalMap"},{assetName:`${r}_roughness`,sampler:"uRoughnessMap",flag:"uHasRoughnessMap"},{assetName:`${r}_emissive`,sampler:"uEmissiveMap",flag:"uHasEmissiveMap"}].filter(w=>re.has(w.assetName)):null;return D(N,y),M(N,"heart",v)}function La({axialUv:e="x",opacity:o=.9}={}){const i=l(o,.9,0,1),t=a("burntGold").lerp(a("honeyGold"),.55),s=a("mahoganyGlow").lerp(a("roseSepia"),.45),n=C(null,"neural_bark","normal"),m=C(null,"cortex_sulci","normal"),v=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uFillDirView:u.uFillDirView,uSheathColor:{value:t},uShadeColor:{value:a("peachOchre")},uLipColor:{value:s},uNodeColor:{value:a("honeyGold")},uSparkColor:{value:a("creamGlow")},uSignal:{value:0},uAxisV:{value:e==="y"?1:0},uBaseOpacity:{value:i},uOpacity:{value:1},uUseVertexColor:{value:0},uBarkNormalMap:{value:n||ie()},uHasBarkNormal:{value:n?1:0},uSulciNormalMap:{value:m||ie()},uHasSulciNormal:{value:m?1:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform vec3 uFillDirView;
      uniform vec3 uSheathColor;
      uniform vec3 uShadeColor;
      uniform vec3 uLipColor;
      uniform vec3 uNodeColor;
      uniform vec3 uSparkColor;
      uniform float uSignal;
      uniform float uAxisV;
      uniform float uBaseOpacity;
      uniform float uOpacity;
      uniform sampler2D uBarkNormalMap;
      uniform float uHasBarkNormal;
      uniform sampler2D uSulciNormalMap;
      uniform float uHasSulciNormal;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vLocalNormal;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${K}
      ${ye}
      ${b}

      void main() {
        vec3 localN = icSafeNorm(vLocalNormal, vec3(0.0, 1.0, 0.0));
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        vec3 L = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));
        vec3 Lfill = icSafeNorm(uFillDirView, vec3(-0.58, 0.32, 0.42));

        float axial = mix(vUv.x, vUv.y, uAxisV);
        float lipDist = abs(axial - 0.5);
        // Luminous aqua-turquoise central capsule window + glossy violet-amethyst paranodal lips
        float midWindow = 1.0 - smoothstep(0.16, 0.42, lipDist);
        float lipMask = smoothstep(0.28, 0.50, lipDist);
        float nodeEdgeGlow = smoothstep(0.43, 0.50, lipDist);

        // Seamless triplanar neural_bark + cortex_sulci organic micro-relief (0 extra draws, 0 new textures)
        vec3 barkCoord = mix(vWorldPos * vec3(1.45, 2.8, 2.8), vWorldPos * vec3(2.8, 1.45, 2.8), uAxisV);
        float barkGrain = 0.0;
        float sulciGrain = 0.0;
        if (uHasBarkNormal > 0.5) {
          vec3 bSample = icTriplanarSample(uBarkNormalMap, barkCoord, localN, 2.6).xyz * 2.0 - 1.0;
          barkGrain = clamp(length(bSample.xy) * 1.95, 0.0, 1.0);
          N = icTriplanarNormal(uBarkNormalMap, barkCoord, localN, N, vViewPosition, 2.6, 0.88);
        }
        if (uHasSulciNormal > 0.5) {
          vec3 sSample = icTriplanarSample(uSulciNormalMap, vWorldPos, localN, 4.4).xyz * 2.0 - 1.0;
          sulciGrain = clamp(length(sSample.xy) * 1.75, 0.0, 1.0);
          N = icTriplanarNormal(uSulciNormalMap, vWorldPos, localN, N, vViewPosition, 4.4, 0.52);
        }
        N = icSafeNorm(N, vec3(0.0, 0.0, 1.0));

        // Gentle periodic lamellar myelin-wrap rings (Schmidt-Lanterman clefts + spiral cuff ribs)
        float organicWarp = icNoise3(vWorldPos * 6.5) * 0.65 + icNoise3(vWorldPos * 15.0) * 0.25;
        float ringPhase = axial * 36.0 + organicWarp * 1.4;
        float lamellaSin = 0.5 + 0.5 * sin(ringPhase);
        float lamellaRidge = smoothstep(0.56, 0.96, lamellaSin);
        float lamellaCleft = 1.0 - smoothstep(0.04, 0.36, lamellaSin);
        float fineLamella = 0.5 + 0.5 * sin(axial * 72.0 - organicWarp * 0.8);

        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float wrap = clamp((dot(N, L) + 0.46) / 1.46, 0.0, 1.0);
        float fillWrap = clamp((dot(N, Lfill) + 0.42) / 1.42, 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 1e-4), 2.25);

        float microRough = clamp(0.18 + barkGrain * 0.26 + sulciGrain * 0.16 + lamellaCleft * 0.16, 0.12, 0.76);
        float spec = icGgxSpec(N, V, L, microRough) * (0.48 + 0.42 * (1.0 - microRough));
        // Soft backlit subsurface wrap glow through translucent aqua-turquoise myelin cuff
        float backWrap = clamp(dot(N, -L) * 0.5 + 0.5, 0.0, 1.0);
        float backlit = pow(max(clamp(dot(V, -L) * 0.5 + 0.5, 0.0, 1.0), 1e-4), 2.2) * 0.28 + backWrap * 0.16;

        // Crisp electric-cyan traveling action-potential signal ring across the sheath
        float distSig = abs(axial - uSignal);
        float _pd = distSig / mix(0.10, 0.14, uAxisV);
        float signalPulse = exp(-_pd * _pd) * smoothstep(0.01, 0.08, uSignal);
        float pulseAmp = mix(0.95, 0.68, uAxisV);

        // Organic bark-harmonized micro-relief & subtle lamellar banding (replaces flat smooth tube look)
        float reliefShade = (0.86 + 0.16 * lamellaRidge - 0.15 * lamellaCleft)
          * (0.94 + 0.06 * fineLamella)
          * (1.0 - barkGrain * 0.26 - sulciGrain * 0.16);

        vec3 sheath = mix(uLipColor * 0.40, uSheathColor * 0.72, 0.22 + 0.58 * wrap + 0.16 * fillWrap);
        // Subtle amethyst-violet depth tucked inside lamellar clefts & bark crevices
        sheath = mix(sheath, uLipColor * 0.50, clamp(lamellaCleft * 0.28 + barkGrain * 0.34 + sulciGrain * 0.18, 0.0, 0.56));
        // Glowing translucent aqua-turquoise internode core modulated by lamellar wrap density
        sheath += uSheathColor * midWindow * (0.30 + 0.26 * (1.0 - fresnel) + 0.20 * backlit) * reliefShade;
        // Delicate luminous ridge highlight along each myelin wrap lamella & micro-vein
        sheath += mix(uSheathColor, uNodeColor, 0.38) * (lamellaRidge * 0.10 + barkGrain * 0.12) * (1.0 - lipMask * 0.65);

        vec3 col = mix(sheath, uLipColor * 0.40, lipMask * 0.76);
        col += mix(uShadeColor, uNodeColor, 0.52) * backlit * (0.26 + 0.34 * fresnel) * (1.0 - 0.55 * lipMask);
        // Crisp violet-amethyst rim on paranodal collar + electric-cyan node lip
        col += uLipColor * fresnel * lipMask * 0.65;
        col += uNodeColor * nodeEdgeGlow * 0.48;
        // Blazing electric-cyan signal ring + wet GGX specular catchlight
        col += mix(uNodeColor, uSparkColor, 0.45) * (signalPulse * pulseAmp) + uNodeColor * fresnel * (1.0 - lipMask * 0.6) * 0.26;
        col += uSparkColor * spec * (0.55 + 0.45 * fresnel);
        col = icWarmGrade(col);

        float alpha = uBaseOpacity * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,transparent:!0,depthWrite:!1,side:I}),r=[{assetName:"neural_bark_normal",sampler:"uBarkNormalMap",flag:"uHasBarkNormal"},{assetName:"cortex_sulci_normal",sampler:"uSulciNormalMap",flag:"uHasSulciNormal"}].filter(c=>re.has(c.assetName));return D(v,r),M(v,"myelin",i)}function ka(){const e=new P({uniforms:{uTime:u.uTime,uSageColor:{value:a("botanicalSage")},uHoneySageColor:{value:a("honeySage")},uMeadowColor:{value:a("meadowGold")},uHoneyColor:{value:a("honeyGold")},uCoreColor:{value:a("creamGlow")},uRadius:{value:1},uIntensity:{value:1},uBaseOpacity:{value:.34},uOpacity:{value:1},uUseVertexColor:{value:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSageColor;
      uniform vec3 uHoneySageColor;
      uniform vec3 uMeadowColor;
      uniform vec3 uHoneyColor;
      uniform vec3 uCoreColor;
      uniform float uRadius;
      uniform float uIntensity;
      uniform float uBaseOpacity;
      uniform float uOpacity;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${b}

      void main() {
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        float fresnel = clamp(1.0 - clamp(dot(N, V), 0.0, 1.0), 0.0, 1.0);
        float rimPower = pow(max(fresnel, 1e-4), 3.4);
        float silkEdge = pow(max(fresnel, 1e-4), 5.2);
        float rScale = max(uRadius, 0.25);
        float rippleA = 0.5 + 0.5 * sin(vLocalPos.y * 5.2 * rScale - uTime * 2.1 + vLocalPos.x * 2.4);
        float rippleB = 0.5 + 0.5 * cos(vLocalPos.z * 4.4 * rScale - uTime * 1.6);
        float ripple = rippleA * 0.65 + rippleB * 0.35;

        // Silky seafoam-emerald Fresnel ring with electric-cyan grazing silk highlight (pandora_biolum_heart)
        vec3 seafoam = mix(uSageColor, uHoneySageColor, 0.48 + 0.22 * ripple);
        vec3 grad = mix(seafoam, uHoneyColor, rimPower * 0.58 + clamp(vUv.y, 0.0, 1.0) * 0.20);
        grad = mix(grad, uCoreColor, silkEdge * 0.36);
        vec3 col = grad * (0.92 + 0.26 * ripple) * clamp(uIntensity, 0.0, 1.8);
        col = icWarmGrade(col);

        float alpha = (0.015 + 0.76 * rimPower) * (0.82 + 0.22 * ripple) * uBaseOpacity * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.86));
      }
    `,transparent:!0,depthWrite:!1,blending:he,side:I});return D(e),M(e,"calmWave",.34)}function Ra({top:e="sepiaMahogany",horizon:o="umberMid",bottom:i="velvetUmber"}={}){const t=new P({uniforms:{uTime:u.uTime,uTop:{value:a(e,"sepiaMahogany")},uHorizon:{value:a(o,"umberMid")},uBottom:{value:a(i,"velvetUmber")},uGlowColor:{value:a("peachOchre")},uAuroraColor:{value:a("terracotta")},uOpacity:{value:1},uUseVertexColor:{value:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uTop;
      uniform vec3 uHorizon;
      uniform vec3 uBottom;
      uniform vec3 uGlowColor;
      uniform vec3 uAuroraColor;
      uniform float uOpacity;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${K}
      ${b}

      void main() {
        vec3 dir = icSafeNorm(vLocalPos, vec3(0.0, 1.0, 0.0));
        float h = dir.y;

        vec3 col = h >= 0.0
          ? mix(uHorizon, uTop, smoothstep(0.0, 0.72, h))
          : mix(uHorizon, uBottom, smoothstep(0.0, -0.58, h));

        float _bd = (h - 0.05) / 0.24;
        float band = exp(-_bd * _bd);
        float haze = icNoise3(dir * 3.5 + vec3(uTime * 0.008, 0.0, uTime * 0.006));
        float auroraMix = 0.5 + 0.5 * sin(atan(dir.z, dir.x) * 2.0 + haze * 2.4);
        vec3 auroraTint = mix(uGlowColor, uAuroraColor, auroraMix * 0.55);
        col += auroraTint * band * (0.04 + 0.06 * haze);
        col = icWarmGrade(col);

        float alpha = clamp(uOpacity, 0.0, 1.0);
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:ke});return D(t),M(t,"skyDome",1)}function Ua(e,{tint:o,exposure:i=.85,horizonGlow:t=.08,fogColor:s="sepiaMahogany",rotationY:n=0,opacity:m=1}={}){const v=l(m,1,0,1),r=e?q(e):null,c=o!=null?a(o,"ivoryPearl"):a("creamGlow"),d=new P({uniforms:{uTime:u.uTime,uBreath:u.uBreath,uPanorama:{value:r||me()},uHasPanorama:{value:r?1:0},uTint:{value:c},uUseTint:{value:o!=null?1:0},uExposure:{value:l(i,.85,.05,3)},uHorizonGlow:{value:l(t,.08,0,1)},uFogColor:{value:a(s,"sepiaMahogany")},uHorizonAccent:{value:a("honeyGold")},uFallbackTop:{value:a("velvetUmber")},uFallbackHorizon:{value:a("umberMid")},uFallbackBottom:{value:a("velvetUmber")},uAuroraColor:{value:a("terracotta")},uRotationY:{value:l(n,0,-6.2831853*4,6.2831853*4)},uBaseOpacity:{value:v},uOpacity:{value:1},uUseVertexColor:{value:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform float uBreath;
      uniform sampler2D uPanorama;
      uniform float uHasPanorama;
      uniform vec3 uTint;
      uniform float uUseTint;
      uniform float uExposure;
      uniform float uHorizonGlow;
      uniform vec3 uFogColor;
      uniform vec3 uHorizonAccent;
      uniform vec3 uFallbackTop;
      uniform vec3 uFallbackHorizon;
      uniform vec3 uFallbackBottom;
      uniform vec3 uAuroraColor;
      uniform float uRotationY;
      uniform float uBaseOpacity;
      uniform float uOpacity;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${K}
      ${b}

      void main() {
        vec3 dir = icSafeNorm(vLocalPos, vec3(0.0, 1.0, 0.0));
        float cR = cos(uRotationY);
        float sR = sin(uRotationY);
        vec3 rDir = vec3(dir.x * cR - dir.z * sR, dir.y, dir.x * sR + dir.z * cR);
        float h = rDir.y;

        // Graceful nocturnal Pandora gradient fallback when panorama hasn't loaded yet
        vec3 fallbackCol = h >= 0.0
          ? mix(uFallbackHorizon * 0.72, uFallbackTop * 0.85, smoothstep(0.0, 0.72, h))
          : mix(uFallbackHorizon * 0.72, uFallbackBottom * 0.65, smoothstep(0.0, -0.58, h));
        float _fbd = (h - 0.04) / 0.24;
        float fbBand = exp(-_fbd * _fbd);
        float fbHaze = icNoise3(rDir * 3.2 + vec3(uTime * 0.008, 0.0, uTime * 0.006));
        float fbAurora = 0.5 + 0.5 * sin(atan(rDir.z, rDir.x) * 2.0 + fbHaze * 2.2);
        fallbackCol += mix(uHorizonAccent, uAuroraColor, fbAurora * 0.55) * fbBand * (0.06 + 0.06 * fbHaze);

        vec3 col = fallbackCol;
        if (uHasPanorama > 0.5) {
          float u = fract(atan(rDir.z, rDir.x) / 6.28318530718 + 0.5);
          float v = clamp(asin(clamp(h, -1.0, 1.0)) / 3.14159265359 + 0.5, 0.002, 0.998);
          vec3 pano = texture2D(uPanorama, vec2(u, v)).rgb;
          vec3 tintMul = mix(vec3(1.0), uTint, uUseTint);
          // Gentle photosafe breathing bioluminescent luminance wave
          float bioWave = 0.94 + 0.06 * sin(uTime * 0.55 + h * 2.4 + uBreath * 1.4);
          col = pano * tintMul * uExposure * bioWave;
        }

        // Subtle twilight horizon glow band anchoring foreground fog into the 360° panorama
        float _hd = (h - 0.02) / 0.20;
        float horizonBand = exp(-_hd * _hd);
        vec3 twilightGlow = mix(uFogColor, uHorizonAccent, 0.34);
        col += twilightGlow * horizonBand * uHorizonGlow;

        col = icWarmGrade(col);

        float alpha = clamp(uBaseOpacity * uOpacity, 0.0, 1.0);
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:ke});return D(d,e?[{assetName:e,sampler:"uPanorama",flag:"uHasPanorama"}]:null),d.userData.envTexName=e||null,M(d,"panoramaSky",v)}const _e=new Map;function Aa({inner:e="creamGlow",outer:o="honeyGold",size:i=128}={}){const t=Math.max(16,Math.min(512,Math.round(l(i,128,16,512))));let s=ve("creamGlow"),n=ve("honeyGold");try{const r=typeof e=="string"&&Object.prototype.hasOwnProperty.call(Ge,e),c=ve(e);(r||Le(c))&&(s=c)}catch{}try{const r=typeof o=="string"&&Object.prototype.hasOwnProperty.call(Ge,o),c=ve(o);(r||Le(c))&&(n=c)}catch{}if(s===ve("creamGlow")&&n===ve("honeyGold")){const r=q("bokeh_glow");if(r)return r}const m=`${s}_${n}_${t}`;if(_e.has(m))return _e.get(m);let v;if(typeof document<"u"&&typeof document.createElement=="function"){const r=document.createElement("canvas");r.width=t,r.height=t;const c=r.getContext("2d");if(c){const d=t*.5,[x,p,N]=[parseInt(s.slice(1,3),16),parseInt(s.slice(3,5),16),parseInt(s.slice(5,7),16)],[y,w,g]=[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],S=c.createRadialGradient(d,d,0,d,d,d*.92);S.addColorStop(0,`rgba(${x}, ${p}, ${N}, 1)`),S.addColorStop(.16,`rgba(${x}, ${p}, ${N}, 0.88)`),S.addColorStop(.36,`rgba(${Math.round((x+y)*.5)}, ${Math.round((p+w)*.5)}, ${Math.round((N+g)*.5)}, 0.48)`),S.addColorStop(.62,`rgba(${y}, ${w}, ${g}, 0.16)`),S.addColorStop(.84,`rgba(${y}, ${w}, ${g}, 0.03)`),S.addColorStop(1,`rgba(${y}, ${w}, ${g}, 0)`),c.clearRect(0,0,t,t),c.fillStyle=S,c.fillRect(0,0,t,t)}v=new ca(r),v.colorSpace=va,v.needsUpdate=!0}else{const[r,c,d]=ya("creamGlow"),x=new Uint8Array([Math.round(r*255),Math.round(c*255),Math.round(d*255),255]);v=new De(x,1,1,Te),v.needsUpdate=!0}return v.userData.kind="glowSpriteTexture",v.userData.__sharedAssetTexture=!0,_e.set(m,v),v}function Wa({color:e="ivoryPearl",emissive:o="velvetUmber",emissiveIntensity:i=0,roughness:t=.6,metalness:s=0,opacity:n=1}={}){const m=l(n,1,0,1),v=m<.999,r=new la({color:a(e,"ivoryPearl"),emissive:a(o,"velvetUmber"),emissiveIntensity:l(i,0,0,6),roughness:l(t,.6,0,1),metalness:l(s,0,0,1),opacity:m,transparent:v,depthWrite:!v});return r.userData.__baseOpacity=m,r.userData.__baseTransparent=v,M(r,"warmStandard",m)}function Na({color:e="ivoryPearl",emissive:o="velvetUmber",emissiveIntensity:i=.08,roughness:t=.34,metalness:s=.04,clearcoat:n=.45,clearcoatRoughness:m=.22,iridescence:v=.25,iridescenceIOR:r=1.33,sheen:c=.35,sheenRoughness:d=.55,sheenColor:x="peachOchre",transmission:p=0,thickness:N=.4,ior:y=1.42,envMapIntensity:w=1.2,opacity:g=1,transparent:S,depthWrite:F,side:G=I,vertexColors:W=!1,map:L=null,normalMap:H=null,normalScale:B=1,roughnessMap:z=null,aoMap:X=null,aoMapIntensity:Y=.85,emissiveMap:O=null,bumpMap:R=null,bumpScale:j=.02}={}){const h=l(g,1,0,1),f=S!==void 0?!!S:h<.999,U=F!==void 0?!!F:!f,$=typeof B=="number"?new fe(B,B):B instanceof fe?B.clone():new fe(1,1),_={color:a(e,"ivoryPearl"),emissive:a(o,"velvetUmber"),emissiveIntensity:l(i,.08,0,8),roughness:l(t,.34,0,1),metalness:l(s,.04,0,1),clearcoat:l(n,.45,0,1),clearcoatRoughness:l(m,.22,0,1),iridescence:l(v,.25,0,1),iridescenceIOR:l(r,1.33,1,2.333),sheen:l(c,.35,0,1),sheenRoughness:l(d,.55,0,1),sheenColor:a(x,"peachOchre"),transmission:l(p,0,0,1),thickness:l(N,.4,0,5),ior:l(y,1.42,1,2.333),envMapIntensity:l(w,1.2,0,4),opacity:h,transparent:f,depthWrite:U,side:G,vertexColors:!!W};L&&(_.map=L),H&&(_.normalMap=H,_.normalScale=$),z&&(_.roughnessMap=z),X&&(_.aoMap=X,_.aoMapIntensity=l(Y,.85,0,2)),O&&(_.emissiveMap=O),R&&(_.bumpMap=R,_.bumpScale=l(j,.02,0,1));const ee=new da(_);return ee.userData.__baseOpacity=h,ee.userData.__baseTransparent=f,M(ee,"physicalOrganic",h)}function za(e,{repeat:o=2,normalScale:i=1.25,roughness:t=.75,metalness:s=.04,emissiveIntensity:n,emissiveColor:m,emissive:v,color:r="ivoryPearl",clearcoat:c=0,clearcoatRoughness:d=.35,doubleSide:x=!1,side:p,iridescence:N=0,iridescenceIOR:y=1.33,sheen:w=0,sheenRoughness:g=.55,sheenColor:S="peachOchre",transmission:F=0,thickness:G=.4,ior:W=1.42,envMapIntensity:L=1.15,opacity:H=1,transparent:B,depthWrite:z,vertexColors:X=!1,map:Y=null,normalMap:O=null,roughnessMap:R=null,aoMap:j=null,aoMapIntensity:h=.85,emissiveMap:f=null,bumpMap:U=null,bumpScale:$=.02}={}){const _=Y??C(null,e,"albedo",o),ee=O??C(null,e,"normal",o),ge=R??C(null,e,"roughness",o),Q=j??C(null,e,"ao",o),ae=f??C(null,e,"emissive",o),Ve=!!(e&&re.has(`${e}_emissive`)),we=m??v??(ae||Ve?"honeyGold":"velvetUmber"),J=n!==void 0?l(n,.85,0,8):ae||Ve?.85:.08,oe=p!==void 0?p:x?pe:I,te=l(H,1,0,1),ue=B!==void 0?!!B:te<.999,Ne=z!==void 0?!!z:!ue,xe=typeof i=="number"?new fe(i,i):i instanceof fe?i.clone():new fe(1.25,1.25),Ae=l(c,0,0,1),We=l(N,0,0,1),ze=l(w,0,0,1),$e=l(F,0,0,1),ua=Ae>0||We>0||ze>0||$e>0;let k;if(ua)k=Na({color:r,emissive:we,emissiveIntensity:J,roughness:l(t,.75,0,1),metalness:l(s,.04,0,1),clearcoat:Ae,clearcoatRoughness:l(d,.35,0,1),iridescence:We,iridescenceIOR:y,sheen:ze,sheenRoughness:g,sheenColor:S,transmission:$e,thickness:G,ior:W,envMapIntensity:L,opacity:te,transparent:ue,depthWrite:Ne,side:oe,vertexColors:X,map:_,normalMap:ee,normalScale:xe,roughnessMap:ge,aoMap:Q,aoMapIntensity:h,emissiveMap:ae,bumpMap:U,bumpScale:$});else{const E={color:a(r,"ivoryPearl"),emissive:a(we,"velvetUmber"),emissiveIntensity:J,roughness:l(t,.75,0,1),metalness:l(s,.04,0,1),envMapIntensity:l(L,1.15,0,4),opacity:te,transparent:ue,depthWrite:Ne,side:oe,vertexColors:!!X};_&&(E.map=_),ee&&(E.normalMap=ee,E.normalScale=xe),ge&&(E.roughnessMap=ge),Q&&(E.aoMap=Q,E.aoMapIntensity=l(h,.85,0,2)),ae&&(E.emissiveMap=ae),U&&(E.bumpMap=U,E.bumpScale=l($,.02,0,1)),k=new la(E),k.userData.__baseOpacity=te,k.userData.__baseTransparent=ue}if(e){const E=[{assetName:`${e}_albedo`,prop:"map"},{assetName:`${e}_normal`,prop:"normalMap",onBind:()=>{k.normalScale=xe}},{assetName:`${e}_roughness`,prop:"roughnessMap"},{assetName:`${e}_ao`,prop:"aoMap",onBind:()=>{k.aoMapIntensity=l(h,.85,0,2)}},{assetName:`${e}_emissive`,prop:"emissiveMap"}].filter(Se=>re.has(Se.assetName)&&!k[Se.prop]);E.length>0&&(k.onBeforeRender=()=>{if(k.userData.__pbrBound)return;let Se=!0,Ee=!1;for(let He=0;He<E.length;He++){const Ce=E[He];if(k[Ce.prop])continue;const Ie=q(Ce.assetName,o!==void 0?{repeat:o}:void 0);Ie?(k[Ce.prop]=Ie,Ce.onBind&&Ce.onBind(),Ee=!0):Se=!1}Ee&&(k.needsUpdate=!0),(Se||ra()&&ia())&&(k.userData.__pbrBound=!0)})}return k.userData.texPrefix=e||null,M(k,"pbrSurface",k.userData.__baseOpacity)}function $a({color:e="ivoryPearl",glowColor:o="honeyGold",glowStrength:i=.65,swayAmp:t=.04,opacity:s=1,alphaTest:n=.32}={}){const m=l(s,1,0,1),v=q("pandora_foliage"),r=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uFillDirView:u.uFillDirView,uBreath:u.uBreath,uColor:{value:a(e,"ivoryPearl")},uDeepColor:{value:a("sageDeep")},uLeafBacklight:{value:a("botanicalSage")},uGlowColor:{value:a(o,"honeyGold")},uGlowStrength:{value:l(i,.65,0,3)},uSwayAmp:{value:l(t,.04,0,.5)},uAlphaTest:{value:l(n,.32,.01,.95)},uBaseOpacity:{value:m},uOpacity:{value:1},uMap:{value:v||A()},uHasMap:{value:v?1:0},uUseVertexColor:{value:0}},vertexShader:`
      uniform float uTime;
      uniform float uSwayAmp;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec2 vUv;
      varying vec3 vInstanceTint;
      varying float vPhase;

      void main() {
        vUv = uv;
        vec4 localPos = vec4(position, 1.0);
        vec3 localNormal = normal;
        #ifdef USE_INSTANCING_COLOR
          vInstanceTint = instanceColor;
        #else
          vInstanceTint = vec3(1.0);
        #endif
        #ifdef USE_INSTANCING
          vec4 baseWorld = modelMatrix * (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0));
          float phase = baseWorld.x * 1.73 + baseWorld.z * 1.37 + baseWorld.y * 0.61;
          float bend = uv.y * uv.y;
          localPos.x += sin(uTime * 1.35 + phase) * uSwayAmp * bend;
          localPos.z += cos(uTime * 1.05 + phase * 1.27) * uSwayAmp * 0.72 * bend;
          localPos = instanceMatrix * localPos;
          localNormal = mat3(instanceMatrix) * localNormal;
          vec3 rawNormalView = mat3(viewMatrix) * mat3(modelMatrix) * localNormal;
        #else
          vec4 baseWorld = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          float phase = baseWorld.x * 1.73 + baseWorld.z * 1.37 + baseWorld.y * 0.61;
          float bend = uv.y * uv.y;
          localPos.x += sin(uTime * 1.35 + phase) * uSwayAmp * bend;
          localPos.z += cos(uTime * 1.05 + phase * 1.27) * uSwayAmp * 0.72 * bend;
          vec3 rawNormalView = normalMatrix * localNormal;
        #endif
        vPhase = phase;
        vec4 worldPos = modelMatrix * localPos;
        vec4 mvPosition = viewMatrix * worldPos;
        vViewPosition = -mvPosition.xyz;
        vNormalView = dot(rawNormalView, rawNormalView) > 1e-10 ? normalize(rawNormalView) : vec3(0.0, 0.0, 1.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform vec3 uFillDirView;
      uniform float uBreath;
      uniform vec3 uColor;
      uniform vec3 uDeepColor;
      uniform vec3 uLeafBacklight;
      uniform vec3 uGlowColor;
      uniform float uGlowStrength;
      uniform float uAlphaTest;
      uniform float uBaseOpacity;
      uniform float uOpacity;
      uniform sampler2D uMap;
      uniform float uHasMap;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec2 vUv;
      varying vec3 vInstanceTint;
      varying float vPhase;

      ${V}
      ${b}

      void main() {
        vec4 texel = vec4(1.0);
        float veinMask = 0.0;
        if (uHasMap > 0.5) {
          texel = texture2D(uMap, vUv);
          float luma = dot(texel.rgb, vec3(0.2126, 0.7152, 0.0722));
          veinMask = smoothstep(0.32, 0.85, luma);
        } else {
          // Graceful procedural veined Pandora leaf silhouette fallback
          float dx = abs(vUv.x - 0.5) * 2.0;
          float arch = sin(clamp(vUv.y, 0.0, 1.0) * 3.14159265);
          float leafShape = smoothstep(arch * 0.92, arch * 0.72, dx) * smoothstep(0.0, 0.06, vUv.y);
          float midrib = exp(-dx * dx * 38.0);
          float latVeins = pow(max(0.5 + 0.5 * sin(vUv.y * 28.0 - dx * 9.0), 1e-4), 5.0) * 0.65;
          veinMask = clamp(midrib + latVeins, 0.0, 1.0);
          texel = vec4(mix(uDeepColor * 1.4, uLeafBacklight, 0.35 + 0.45 * vUv.y), leafShape);
        }

        if (texel.a < uAlphaTest) discard;

        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        vec3 L = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));
        vec3 Lfill = icSafeNorm(uFillDirView, vec3(-0.58, 0.32, 0.42));

        float wrap = clamp((dot(N, L) + 0.58) / 1.58, 0.0, 1.0);
        float fillWrap = clamp((dot(N, Lfill) + 0.48) / 1.48, 0.0, 1.0);
        float fresnel = pow(max(1.0 - clamp(dot(N, V), 0.0, 1.0), 1e-4), 2.2);
        // Translucent cyan-emerald backlit subsurface glow through delicate leaf blades
        float backTrans = pow(max(clamp(dot(V, -L) * 0.5 + 0.5, 0.0, 1.0), 1e-4), 2.0);
        float tipBias = smoothstep(0.28, 0.96, vUv.y);
        float bioWave = 0.88 + 0.12 * sin(uTime * 0.95 + vPhase + vUv.y * 2.5) + uBreath * 0.04;

        vec3 albedo = texel.rgb * uColor * vInstanceTint;
        vec3 lit = mix(uDeepColor * 0.65, albedo, 0.28 + 0.56 * wrap + 0.16 * fillWrap);
        vec3 backlitCol = mix(uLeafBacklight, uGlowColor, 0.42 + 0.35 * tipBias);
        vec3 col = lit;
        col += backlitCol * (0.28 + 0.52 * backTrans + 0.34 * fresnel) * (0.45 + 0.55 * veinMask) * uGlowStrength * bioWave;
        col += uGlowColor * tipBias * veinMask * uGlowStrength * 0.36 * bioWave;
        col = icWarmGrade(col);

        float alpha = clamp(texel.a * uBaseOpacity * uOpacity * nearDissolveFactor(vViewPosition), 0.0, 1.0);
        if (alpha < 0.02) discard;

        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!0,side:pe});return D(r,[{assetName:"pandora_foliage",sampler:"uMap",flag:"uHasMap"}]),M(r,"foliageCard",m)}function Ea({color:e="ivoryPearl",secondaryColor:o="honeyGold",opacity:i=.92,pulseSpeed:t=1.2}={}){const s=l(i,.92,0,1),n=q("woodsprite_atokirina"),m=new P({uniforms:{uTime:u.uTime,uBreath:u.uBreath,uColor:{value:a(e,"ivoryPearl")},uSecondaryColor:{value:a(o,"honeyGold")},uPulseSpeed:{value:l(t,1.2,.05,2.5)},uBaseOpacity:{value:s},uOpacity:{value:1},uMap:{value:n||A()},uHasMap:{value:n?1:0},uUseVertexColor:{value:0}},vertexShader:`
      uniform float uTime;
      uniform float uPulseSpeed;

      varying vec3 vViewPosition;
      varying vec2 vUv;
      varying vec3 vInstanceTint;
      varying float vPhase;

      void main() {
        vUv = uv;
        vec4 localPos = vec4(position, 1.0);
        #ifdef USE_INSTANCING_COLOR
          vInstanceTint = instanceColor;
        #else
          vInstanceTint = vec3(1.0);
        #endif
        #ifdef USE_INSTANCING
          vec4 originW = modelMatrix * (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0));
          float phase = originW.x * 2.17 + originW.y * 1.43 + originW.z * 1.91;
          float tendril = (1.0 - uv.y) * (1.0 - uv.y);
          localPos.x += sin(uTime * uPulseSpeed * 1.4 + phase + uv.x * 3.14159) * 0.025 * tendril;
          localPos.z += cos(uTime * uPulseSpeed * 1.1 + phase) * 0.020 * tendril;
          localPos = instanceMatrix * localPos;
        #else
          vec4 originW = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          float phase = originW.x * 2.17 + originW.y * 1.43 + originW.z * 1.91;
          float tendril = (1.0 - uv.y) * (1.0 - uv.y);
          localPos.x += sin(uTime * uPulseSpeed * 1.4 + phase + uv.x * 3.14159) * 0.025 * tendril;
          localPos.z += cos(uTime * uPulseSpeed * 1.1 + phase) * 0.020 * tendril;
        #endif
        vPhase = phase;
        vec4 mvPosition = viewMatrix * (modelMatrix * localPos);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uBreath;
      uniform vec3 uColor;
      uniform vec3 uSecondaryColor;
      uniform float uPulseSpeed;
      uniform float uBaseOpacity;
      uniform float uOpacity;
      uniform sampler2D uMap;
      uniform float uHasMap;

      varying vec3 vViewPosition;
      varying vec2 vUv;
      varying vec3 vInstanceTint;
      varying float vPhase;

      ${V}
      ${b}

      void main() {
        vec2 centered = (vUv - vec2(0.5)) * 2.0;
        float r = length(centered);
        float edgeGuard = smoothstep(1.0, 0.72, r);
        if (edgeGuard <= 0.002) discard;

        vec4 texel;
        float coreMask;
        if (uHasMap > 0.5) {
          texel = texture2D(uMap, vUv);
          coreMask = exp(-r * r * 5.2);
        } else {
          // Delicate procedural Atokirina' jellyfish-seed crown + trailing radial cilia fallback
          float ang = atan(centered.y, centered.x);
          float rays = pow(max(0.5 + 0.5 * cos(ang * 14.0 + sin(r * 6.0) * 0.5), 1e-4), 3.6);
          float crown = exp(-r * r * 7.5);
          float halo = exp(-r * r * 2.4) * (0.35 + 0.65 * rays);
          float a = clamp((crown * 0.95 + halo * 0.68) * edgeGuard, 0.0, 1.0);
          coreMask = crown;
          texel = vec4(vec3(1.0), a);
        }

        float pulse = 0.78 + 0.22 * sin(uTime * uPulseSpeed * 2.0 + vPhase) + uBreath * 0.05;
        vec3 baseHue = mix(uSecondaryColor, uColor, clamp(0.38 + 0.58 * coreMask, 0.0, 1.0));
        vec3 col = texel.rgb * baseHue * vInstanceTint * (0.95 + 0.55 * coreMask) * pulse;
        col = icWarmGrade(col);

        float alpha = texel.a * edgeGuard * uBaseOpacity * uOpacity * (0.84 + 0.16 * pulse);
        alpha *= nearDissolveFactor(vViewPosition);
        if (alpha < 0.004) discard;

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `,transparent:!0,depthWrite:!1,blending:he,side:pe});return D(m,[{assetName:"woodsprite_atokirina",sampler:"uMap",flag:"uHasMap"}]),M(m,"woodsprite",s)}function Ia({color:e="honeyGold",coreColor:o="creamGlow",opacity:i=.22,softness:t=2.2,speed:s=.35}={}){const n=l(i,.22,0,1),m=new P({uniforms:{uTime:u.uTime,uColor:{value:a(e,"honeyGold")},uCoreColor:{value:a(o,"creamGlow")},uSoftness:{value:l(t,2.2,.5,6)},uSpeed:{value:l(s,.35,0,3)},uBaseOpacity:{value:n},uOpacity:{value:1},uUseVertexColor:{value:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uCoreColor;
      uniform float uSoftness;
      uniform float uSpeed;
      uniform float uBaseOpacity;
      uniform float uOpacity;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${K}
      ${b}

      void main() {
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        // Edge-softening: bright through the shaft center, fading seamlessly to 0 at grazing silhouettes
        float viewSoft = pow(max(clamp(abs(dot(N, V)), 0.0, 1.0), 1e-4), uSoftness);
        // Vertical fade: soft onset at apex (vUv.y ~ 1) and gentle dissipation at base (vUv.y ~ 0)
        float vertFade = smoothstep(0.0, 0.32, vUv.y) * smoothstep(1.0, 0.16, vUv.y);
        float topGlow = smoothstep(0.25, 0.95, vUv.y);

        // Subtle drifting sunlit curtain striations
        float curtain = 0.65 + 0.35 * sin(vUv.x * 18.84955 + uTime * uSpeed * 0.6);
        float dust = icNoise3(vec3(vUv.x * 6.0, vUv.y * 4.0 - uTime * uSpeed * 0.18, uTime * 0.06));

        vec3 col = mix(uColor, uCoreColor, 0.35 + 0.5 * topGlow * viewSoft);
        col *= 0.85 + 0.35 * dust;
        col = icWarmGrade(col);

        float alpha = uBaseOpacity * viewSoft * vertFade * curtain * (0.72 + 0.38 * dust) * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.85));
      }
    `,transparent:!0,depthWrite:!1,blending:he,side:pe});return D(m),M(m,"godRay",n)}function Ka({bpm:e=68,color:o="burntGold",rimColor:i="honeyGold",veinColor:t="honeyGold",opacity:s=.88,wristFadeStart:n=-.04,wristFadeEnd:m=.036}={}){const v=l(s,.88,0,1),r=a("sepiaMahogany").lerp(a("umberMid"),.42),c=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uFillDirView:u.uFillDirView,uHeartPulse:u.uHeartPulse,uBpm:{value:l(e,68,30,180)},uInteriorColor:{value:a(o,"burntGold")},uDeepColor:{value:r},uRimColor:{value:a(i,"honeyGold")},uVeinColor:{value:a(t,"honeyGold")},uAmberGlow:{value:a("peachOchre")},uCoreGlow:{value:a("creamGlow")},uBaseOpacity:{value:v},uOpacity:{value:1},uWristFadeStart:{value:l(n,-.04,-2,2)},uWristFadeEnd:{value:l(m,.036,-2,2)},uPinchGlow:{value:0},uUseVertexColor:{value:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform vec3 uFillDirView;
      uniform float uHeartPulse;
      uniform float uBpm;
      uniform vec3 uInteriorColor;
      uniform vec3 uDeepColor;
      uniform vec3 uRimColor;
      uniform vec3 uVeinColor;
      uniform vec3 uAmberGlow;
      uniform vec3 uCoreGlow;
      uniform float uBaseOpacity;
      uniform float uOpacity;
      uniform float uWristFadeStart;
      uniform float uWristFadeEnd;
      uniform float uPinchGlow;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${K}
      ${b}

      void main() {
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        vec3 L = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));
        vec3 Lfill = icSafeNorm(uFillDirView, vec3(-0.58, 0.32, 0.42));
        vec3 H = icSafeNorm(L + V, N);

        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 1e-4), 2.0);
        float tightRim = pow(max(1.0 - ndotv, 1e-4), 3.6);
        float wrap = clamp((dot(N, L) + 0.56) / 1.56, 0.0, 1.0);
        float fillWrap = clamp((dot(N, Lfill) + 0.48) / 1.48, 0.0, 1.0);
        float spec = pow(max(clamp(dot(N, H), 0.0, 1.0), 1e-4), 48.0) * 0.45;

        // Smooth bottom-wrist alpha gradient dissolve (eliminates hard wrist cut)
        float wristFade = smoothstep(uWristFadeStart, uWristFadeEnd, vLocalPos.y);
        if (wristFade < 0.005) discard;

        // Crisp glowing electric-cyan branching vascular filigree veins running wrist -> fingertips
        float warp = icNoise3(vLocalPos * 26.0 + vec3(0.0, -uTime * 0.14, 0.0));
        float warp2 = icNoise3(vLocalPos * 52.0 + vec3(warp * 1.4, uTime * 0.09, 0.0));
        float ridgeA = 1.0 - abs(sin((vLocalPos.x * 42.0 + vLocalPos.z * 28.0) + warp * 5.2 + vLocalPos.y * 8.0));
        float ridgeB = 1.0 - abs(sin((vLocalPos.x * 74.0 - vLocalPos.z * 36.0) + warp2 * 4.6 - vLocalPos.y * 12.0));
        float veins = clamp(pow(max(ridgeA, 1e-4), 8.5) * 0.85 + pow(max(ridgeB, 1e-4), 11.0) * 0.55, 0.0, 1.0);

        // Photosafe heartbeat pulse wave (<= 2.5 Hz) traveling smoothly wrist -> fingertips
        float hz = clamp(uBpm / 60.0, 0.5, 2.4);
        float beatPhase = fract(uTime * hz - vLocalPos.y * 3.8);
        float _s1 = (beatPhase - 0.18) / 0.13;
        float _s2 = (beatPhase - 0.42) / 0.16;
        float systolic = max(exp(-_s1 * _s1) + 0.45 * exp(-_s2 * _s2), uHeartPulse * 0.45);
        float pulseMod = 0.58 + 0.78 * systolic;

        // Fingertip bioluminescence boost when pinching
        float tipMask = smoothstep(0.09, 0.19, vLocalPos.y);
        vec3 ao = mix(uDeepColor * 0.82, vec3(1.08), clamp(vVertColor, 0.0, 1.0));

        // Translucent nocturnal aqua-cerulean glass body (reads unmistakably on midnight & bright lotuses)
        vec3 glassBody = mix(uInteriorColor, uAmberGlow, 0.34);
        vec3 interior = mix(uDeepColor * 0.48, glassBody * 0.82, 0.30 + 0.52 * wrap + 0.18 * fillWrap) * ao;
        // Strong > 1.0 HDR electric-cyan Fresnel glass rim
        vec3 rimBlend = mix(uRimColor, uCoreGlow, 0.22 + 0.34 * tightRim);
        vec3 col = mix(interior, rimBlend * 1.46, clamp(fresnel * 1.22, 0.0, 1.0));
        // Luminous electric-cyan vein network pulsing inside the translucent hand (pandora_synapse_lotus)
        col += mix(uVeinColor, uCoreGlow, 0.35 * systolic) * veins * pulseMod * (0.64 + 0.58 * ndotv);
        // Crisp HDR edge highlight (> 1.0) & specular catchlight
        col += uCoreGlow * (tightRim * 0.78 + spec * (0.62 + 0.52 * fresnel) + tipMask * uPinchGlow * 0.65);
        col = icWarmGrade(col);

        float alpha = (0.30 + 0.68 * fresnel + veins * 0.26 * pulseMod + tipMask * uPinchGlow * 0.18) * uBaseOpacity * wristFade * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
      }
    `,transparent:!0,depthWrite:!1,side:I});return c.userData.setBpm=d=>{c.uniforms.uBpm.value=l(d,68,30,180)},D(c),M(c,"spiritHand",v)}function qa({color:e="peachOchre",deepColor:o="roseSepia",rimColor:i="ivoryPearl",shimmerColor:t="honeyGold",opacity:s=.9,normalScale:n=.45,uvScale:m=1.8,fray:v=0,patina:r=0,texPrefix:c="cortex_sulci",usePbrTextures:d=!0,map:x=null,normalMap:p=null,aoMap:N=null,emissiveMap:y=null}={}){const w=l(s,.9,0,1),g=d&&c?c:null,S=C(x,g,"albedo"),F=C(p,g,"normal"),G=C(N,g,"ao"),W=C(y,g,"emissive"),L=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uFillDirView:u.uFillDirView,uBreath:u.uBreath,uColor:{value:a(e,"peachOchre")},uDeepColor:{value:a(o,"roseSepia")},uAbyssColor:{value:a("sepiaMahogany")},uCreviceColor:{value:a("mahoganyGlow")},uRimColor:{value:a(i,"ivoryPearl")},uShimmerColor:{value:a(t,"honeyGold")},uSpecColor:{value:a("creamGlow")},uPatinaColor:{value:a("umberMid")},uNormalScale:{value:l(n,.45,0,2)},uUvScale:{value:l(m,1.8,.1,16)},uFray:{value:l(v,0,0,1)},uPatina:{value:l(r,0,0,1)},uPulse:{value:0},uBaseOpacity:{value:w},uOpacity:{value:1},uUseVertexColor:{value:0},uMap:{value:S||A()},uHasMap:{value:S?1:0},uNormalMap:{value:F||ie()},uHasNormalMap:{value:F?1:0},uAoMap:{value:G||A()},uHasAoMap:{value:G?1:0},uEmissiveMap:{value:W||me()},uHasEmissiveMap:{value:W?1:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform vec3 uFillDirView;
      uniform float uBreath;
      uniform vec3 uColor;
      uniform vec3 uDeepColor;
      uniform vec3 uAbyssColor;
      uniform vec3 uCreviceColor;
      uniform vec3 uRimColor;
      uniform vec3 uShimmerColor;
      uniform vec3 uSpecColor;
      uniform vec3 uPatinaColor;
      uniform float uNormalScale;
      uniform float uUvScale;
      uniform float uFray;
      uniform float uPatina;
      uniform float uPulse;
      uniform float uBaseOpacity;
      uniform float uOpacity;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform sampler2D uNormalMap;
      uniform float uHasNormalMap;
      uniform sampler2D uAoMap;
      uniform float uHasAoMap;
      uniform sampler2D uEmissiveMap;
      uniform float uHasEmissiveMap;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vLocalNormal;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${K}
      ${ye}
      ${b}

      void main() {
        float triScale = uUvScale * 1.15;
        vec3 localN = icSafeNorm(vLocalNormal, vec3(0.0, 1.0, 0.0));
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        if (uHasNormalMap > 0.5 && uNormalScale > 0.01) {
          // Dual-frequency triplanar detail normal (macro sulci + 3.5x micro cortical grain)
          vec3 nMacro = icTriplanarNormal(uNormalMap, vLocalPos, localN, N, vViewPosition, triScale, uNormalScale * 1.25);
          vec3 nMicro = icTriplanarNormal(uNormalMap, vLocalPos, localN, nMacro, vViewPosition, triScale * 3.5, uNormalScale * 0.52);
          N = icSafeNorm(nMicro, N);
        }

        vec3 Lkey = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));
        vec3 Lfill = icSafeNorm(uFillDirView, vec3(-0.58, 0.32, 0.42));

        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 1e-4), 2.3);
        float wrap = clamp((dot(N, Lkey) + 0.46) / 1.46, 0.0, 1.0);
        float fillWrap = clamp((dot(N, Lfill) + 0.42) / 1.42, 0.0, 1.0);
        float sss = pow(max(clamp(dot(V, -Lkey) * 0.5 + 0.5, 0.0, 1.0), 1e-4), 2.4) * 0.36;

        // Combine vertex baked AO with triplanar cortex_sulci_ao for crisp deep sulcal valleys
        float vertAo = clamp(dot(vVertColor, vec3(0.34, 0.33, 0.33)), 0.0, 1.0);
        float mapAo = uHasAoMap > 0.5 ? icTriplanarSample(uAoMap, vLocalPos, localN, triScale).r : 1.0;
        float aoLuma = vertAo * mix(1.0, clamp(mapAo, 0.15, 1.0), uHasAoMap * 0.72);
        float creviceMask = smoothstep(0.24, 0.96, aoLuma);

        // GGX roughness-modulated specular: moist gyri crests, velvety matte sulci valleys
        float tissueRough = mix(0.56, 0.24, creviceMask) + uPatina * 0.18;
        float spec = icGgxSpec(N, V, Lkey, tissueRough) * (0.36 + 0.32 * creviceMask);

        vec3 triAlb = uHasMap > 0.5 ? icTriplanarSample(uMap, vLocalPos, localN, triScale).rgb : vec3(1.0);
        vec3 albMod = mix(vec3(1.0), triAlb * 1.16, uHasMap * 0.55);
        vec3 emisTex = uHasEmissiveMap > 0.5 ? icTriplanarSample(uEmissiveMap, vLocalPos, localN, triScale).rgb : vec3(0.0);

        // Sculptural nocturnal midnight-amethyst sulcal valleys rising to luminous translucent gyri
        vec3 deepCrevice = mix(uAbyssColor * 0.82, uCreviceColor * 0.88, 0.52);
        vec3 litSurface = mix(uDeepColor * 0.56, uColor * 0.86 * albMod, 0.24 + 0.76 * wrap) * (0.74 + 0.28 * fillWrap);
        vec3 tissue = mix(deepCrevice, litSurface, 0.28 + 0.72 * creviceMask);
        tissue = mix(tissue, uPatinaColor * 0.76, clamp(uPatina * 0.58, 0.0, 0.68));

        // Glowing electric-cyan inner dendritic filaments flowing softly beneath translucent tissue
        float flowN = icNoise3(vLocalPos * 7.5 + vec3(uTime * 0.08, -uTime * 0.06, uTime * 0.05));
        float filament = pow(max(1.0 - abs(sin(vLocalPos.x * 18.0 + vLocalPos.y * 14.0 + flowN * 4.5)), 1e-4), 7.5);
        float shimmerWave = 0.68 + 0.36 * sin(uTime * 1.4 + vLocalPos.y * 6.0) + uBreath * 0.06;

        // Optional graceful translucent fraying along longitudinal contours (Ch5 1y weathering)
        float frayMask = 1.0;
        if (uFray > 0.01) {
          float frayNoise = icNoise3(vLocalPos * 12.0 + vec3(0.0, vLocalPos.x * 5.0, 0.0));
          frayMask = smoothstep(uFray * 0.58, uFray * 0.58 + 0.24, frayNoise);
        }

        vec3 col = tissue * (1.0 + uPulse * 0.18);
        col += mix(uDeepColor, uShimmerColor, 0.62) * sss * (1.0 - 0.35 * uPatina);
        col += uRimColor * fresnel * (0.56 - 0.18 * uPatina);
        col += uShimmerColor * (filament * shimmerWave * 0.48 * (1.0 - 0.5 * uPatina) + fresnel * 0.26);
        col += uSpecColor * spec * (0.52 + 0.55 * fresnel) + emisTex * 0.65;
        col = icWarmGrade(col);

        float alpha = uBaseOpacity * (0.78 + 0.22 * fresnel) * mix(1.0, 0.38 + 0.62 * frayMask, uFray) * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
      }
    `,transparent:!0,depthWrite:!0,side:I}),H=g?[{assetName:`${g}_albedo`,sampler:"uMap",flag:"uHasMap"},{assetName:`${g}_normal`,sampler:"uNormalMap",flag:"uHasNormalMap"},{assetName:`${g}_ao`,sampler:"uAoMap",flag:"uHasAoMap"},{assetName:`${g}_emissive`,sampler:"uEmissiveMap",flag:"uHasEmissiveMap"}].filter(B=>re.has(B.assetName)):null;return D(L,H),M(L,"warmNeuralTissue",w)}function Xa({color:e="honeyGold",coreColor:o="creamGlow",rimColor:i="ivoryPearl",opacity:t=.88,emissiveBoost:s=.45}={}){const n=l(t,.88,0,1),m=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uFillDirView:u.uFillDirView,uHeartPulse:u.uHeartPulse,uColor:{value:a(e,"honeyGold")},uDeepColor:{value:a("sepiaMahogany")},uCoreColor:{value:a(o,"creamGlow")},uRimColor:{value:a(i,"ivoryPearl")},uEmissiveBoost:{value:l(s,.45,0,4)},uBaseOpacity:{value:n},uOpacity:{value:1},uUseVertexColor:{value:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform vec3 uFillDirView;
      uniform float uHeartPulse;
      uniform vec3 uColor;
      uniform vec3 uDeepColor;
      uniform vec3 uCoreColor;
      uniform vec3 uRimColor;
      uniform float uEmissiveBoost;
      uniform float uBaseOpacity;
      uniform float uOpacity;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${b}

      void main() {
        // Compute crisp faceted crystal normal via screen-space derivatives for authentic polyhedral sparkle
        vec3 fdx = dFdx(vViewPosition);
        vec3 fdy = dFdy(vViewPosition);
        vec3 smoothN = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 flatN = icSafeNorm(cross(fdx, fdy), smoothN);
        vec3 N = icSafeNorm(mix(smoothN, flatN, 0.74), smoothN);
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));

        vec3 L1 = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));
        vec3 L2 = icSafeNorm(uFillDirView, vec3(-0.58, 0.32, 0.42));
        vec3 H1 = icSafeNorm(L1 + V, N);

        float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 1e-4), 1.95);
        float rimEdge = pow(max(1.0 - ndotv, 1e-4), 3.6);
        float diff = clamp(dot(N, L1) * 0.55 + 0.45, 0.0, 1.0);
        float backLight = clamp(dot(N, L2) * 0.5 + 0.5, 0.0, 1.0);
        float sparkle = pow(max(clamp(dot(N, H1), 0.0, 1.0), 1e-4), 52.0);

        // High-contrast nocturnal translucent jewel facets + saturated glowing core + crisp glowing edges
        vec3 interior = mix(uDeepColor * 0.42, uColor * 0.88, 0.34 + 0.66 * diff);
        vec3 innerGlow = mix(uColor, uCoreColor, 0.36) * (0.28 + 0.44 * (1.0 - fresnel) * backLight) * (0.68 + uEmissiveBoost * 0.58 + uHeartPulse * 0.05);
        vec3 rim = mix(uColor * 1.24, uRimColor * 1.18, 0.46) * (fresnel * 0.88 + rimEdge * 0.72);
        vec3 col = interior + innerGlow + rim + uCoreColor * (sparkle * 0.78 + uEmissiveBoost * 0.14);
        col = icWarmGrade(col);

        float alpha = uBaseOpacity * (0.62 + 0.38 * fresnel + sparkle * 0.18) * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.98));
      }
    `,transparent:!0,depthWrite:!0,side:I});return D(m),M(m,"crystalMolecule",n)}function Je({color:e="honeyGold",outerColor:o="peachOchre",coreColor:i="creamGlow",opacity:t=.62,ringWidth:s=.24,speed:n=.45}={}){const m=l(t,.62,0,1),v=new P({uniforms:{uTime:u.uTime,uBreath:u.uBreath,uColor:{value:a(e,"honeyGold")},uOuterColor:{value:a(o,"peachOchre")},uCoreColor:{value:a(i,"creamGlow")},uRingWidth:{value:l(s,.24,.04,.65)},uSpeed:{value:l(n,.45,0,4)},uIntensity:{value:1},uBaseOpacity:{value:m},uOpacity:{value:1},uUseVertexColor:{value:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform float uBreath;
      uniform vec3 uColor;
      uniform vec3 uOuterColor;
      uniform vec3 uCoreColor;
      uniform float uRingWidth;
      uniform float uSpeed;
      uniform float uIntensity;
      uniform float uBaseOpacity;
      uniform float uOpacity;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${K}
      ${b}

      void main() {
        vec2 p = (vUv - vec2(0.5)) * 2.0;
        float r = length(p);
        if (r >= 0.99) discard;

        // Smooth isotropic 2-octave domain-warped fBM plasma mist (ZERO angular spokes/pinwheels!)
        float tSlow = uTime * uSpeed * 0.24;
        vec3 baseCoord = vec3(p * 2.15, tSlow);
        float warpA = icNoise3(baseCoord + vec3(0.18, -0.14, 0.0));
        float warpB = icNoise3(baseCoord * 1.85 + vec3(warpA * 1.45, -warpA * 1.15, tSlow * 0.65));
        float fbm = warpA * 0.58 + warpB * 0.42;

        // Silky Gaussian radial falloff + smooth edge feathering (exact 0 well before disc border)
        float edgeGuard = smoothstep(1.0, 0.35, r);
        float gaussAura = exp(-r * r * 4.5) * edgeGuard;
        // Soft ethereal outer plasma veil modulated organically by fBM (never a crisp disc edge)
        float ringCenter = 0.44 + (fbm - 0.5) * 0.14;
        float _rd = (r - ringCenter) / max(0.14, uRingWidth * 1.15);
        float softBand = exp(-_rd * _rd) * edgeGuard * smoothstep(0.06, 0.30, r);

        float mistMod = 0.64 + 0.52 * fbm;
        float density = (gaussAura * 0.72 + softBand * 0.58) * mistMod;

        vec3 col = mix(uOuterColor, uColor, clamp(0.35 + fbm * 0.65, 0.0, 1.0));
        col = mix(col, uCoreColor, clamp(gaussAura * 0.45 + softBand * fbm * 0.22, 0.0, 0.72));
        col *= (0.78 + 0.28 * fbm + uBreath * 0.04) * uIntensity;
        col = icWarmGrade(col);

        float alpha = density * uBaseOpacity * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);
        if (alpha < 0.003) discard;

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.82));
      }
    `,transparent:!0,depthWrite:!1,blending:he,side:pe});return D(v),M(v,"gossamerHalo",m)}function Ya({radius:e=.65,color:o="honeyGold",outerColor:i="peachOchre",coreColor:t="creamGlow",opacity:s=.62,ringWidth:n=.24,moteCount:m=28,speed:v=.45,lowTier:r=!1}={}){const c=l(e,.65,.05,25),d=new aa;d.name="gossamer_halo";const x=new ma(c*2.2,c*2.2,1,1),p=Je({color:o,outerColor:i,coreColor:t,opacity:s,ringWidth:n,speed:v}),N=new Fe(x,p);N.renderOrder=2,d.add(N);let y=null,w=null;r||(w=Je({color:i,outerColor:o,coreColor:t,opacity:s*.48,ringWidth:n*1.25,speed:v*.72}),y=new Fe(x,w),y.rotation.set(.32,.24,.6),y.scale.setScalar(1.06),y.renderOrder=2,d.add(y));const g=Math.max(4,Math.min(r?12:48,Math.round(m))),S=new Float32Array(g*3),F=new Float32Array(g),G=new Float32Array(g),W=new Float32Array(g),L=new Float32Array(g),H=new Float32Array(g),B=new Float32Array(g);for(let h=0;h<g;h++){const U=h/g*Math.PI*2+h%3*.27,$=c*(.58+h*37%100/100*.36);W[h]=U,L[h]=$,H[h]=(.28+h*53%100/100*.45)*(h%2===0?1:-.75),B[h]=(h*29%100/100-.5)*c*.22,S[h*3]=Math.cos(U)*$,S[h*3+1]=Math.sin(U)*$,S[h*3+2]=B[h],F[h]=c*(.045+h*19%100/100*.055),G[h]=.45+h*43%100/100*.55}const z=new pa,X=new Be(S,3);z.setAttribute("position",X),z.setAttribute("aSize",new Be(F,1)),z.setAttribute("aAlpha",new Be(G,1));const Y=wa({color:o,size:c*.08,opacity:l(s*1.15,.72,.1,1),additive:!0,softDust:!0}),O=new fa(z,Y);O.renderOrder=3,O.frustumCulled=!1,d.add(O);let R=0;const j={group:d,setIntensity(h){const f=l(h,1,0,3);p.uniforms.uIntensity.value=f,w&&(w.uniforms.uIntensity.value=f),Y.uniforms.uBaseOpacity.value=Math.min(1,xa(s*1.15*f))},setColor(h){const f=a(h,"honeyGold");p.uniforms.uColor.value.copy(f),w&&w.uniforms.uOuterColor.value.copy(f),Y.uniforms.uColor.value.copy(f)},update(h){if(!(typeof h!="number"||!Number.isFinite(h))){R+=h,N.rotation.z+=h*v*.22,y&&(y.rotation.z-=h*v*.16);for(let f=0;f<g;f++){const U=W[f]+R*H[f]*v,$=L[f]*(.96+.04*Math.sin(R*1.2+f));S[f*3]=Math.cos(U)*$,S[f*3+1]=Math.sin(U)*$,S[f*3+2]=B[f]+Math.sin(R*.9+f*.7)*c*.04}X.needsUpdate=!0}},dispose(){x.dispose(),z.dispose(),Pe(p),w&&Pe(w),Pe(Y)}};return d.userData={...d.userData,...j},j}function xa(e){return l(e,.7,0,1)}function Za(e,{strands:o=5,radius:i=.042,strandRadius:t=.011,twists:s=4.5,segments:n=72,radialSegments:m=6,color:v="ivoryPearl",pulseColor:r="honeyGold",opacity:c=.86,flowSpeed:d=.28,direction:x=1,lowTier:p=!1}={}){const N=e&&typeof e.getPointAt=="function"?e:new Ke([new Z(0,0,0),new Z(.15,.5,-.4),new Z(0,1,-.8)]),y=Math.max(2,Math.min(p?3:8,Math.round(p?Math.min(3,o):o))),w=Math.max(12,Math.min(p?36:120,Math.round(p?Math.min(36,n):n))),g=Math.max(4,Math.min(p?5:8,Math.round(p?Math.min(5,m):m))),S=l(i,.042,.003,2),F=l(t,.011,.001,.5),G=l(s,4.5,.5,24),W=l(c,.86,0,1),L=N.computeFrenetFrames(w,!1),H=[],B=new Z,z=new Z,X=new Z;for(let f=0;f<y;f++){const U=f/y*Math.PI*2,$=[],_=Math.max(10,Math.round(w*.6));for(let J=0;J<=_;J++){const oe=J/_,te=Math.min(w,Math.round(oe*w));N.getPointAt(oe,B),z.copy(L.normals[te]),X.copy(L.binormals[te]);const ue=U+oe*Math.PI*2*G+Math.sin(oe*Math.PI*3+f)*.35,Ne=S*(.76+.24*Math.sin(oe*Math.PI*4+U)),xe=B.clone().addScaledVector(z,Math.cos(ue)*Ne).addScaledVector(X,Math.sin(ue)*Ne);$.push(xe)}const ee=new Ke($),ge=F*(.86+.26*(f%3/2)),Q=new na(ee,w,ge,g,!1),ae=Q.getAttribute("uv"),Ve=f/y;for(let J=0;J<ae.count;J++)ae.setY(J,Ve);ae.needsUpdate=!0;const we=Q.index?Q.toNonIndexed():Q;we!==Q&&Q.dispose(),H.push(we)}const Y=H.length===1?H[0]:sa(H,!1);if(H.length>1)for(let f=0;f<H.length;f++)H[f].dispose();const O=new P({uniforms:{uTime:u.uTime,uKeyDirView:u.uKeyDirView,uColor:{value:a(v,"ivoryPearl")},uDeepColor:{value:a("sepiaMahogany")},uPulseColor:{value:a(r,"honeyGold")},uCoreColor:{value:a("creamGlow")},uSignal:{value:-1},uFlowSpeed:{value:l(d,.28,-3,3)},uDirection:{value:x>=0?1:-1},uIntensity:{value:1},uBaseOpacity:{value:W},uOpacity:{value:1},uUseVertexColor:{value:0}},vertexShader:T,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform vec3 uColor;
      uniform vec3 uDeepColor;
      uniform vec3 uPulseColor;
      uniform vec3 uCoreColor;
      uniform float uSignal;
      uniform float uFlowSpeed;
      uniform float uDirection;
      uniform float uIntensity;
      uniform float uBaseOpacity;
      uniform float uOpacity;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${V}
      ${b}

      void main() {
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        vec3 L = icSafeNorm(uKeyDirView, vec3(0.45, 0.80, 0.38));

        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 1e-4), 2.0);
        float wrap = clamp((dot(N, L) + 0.55) / 1.55, 0.0, 1.0);

        float t = vUv.x;
        float strandOffset = vUv.y;

        // Traveling action-potential pulse along each twisted nerve strand (supports afferent/efferent direction)
        float autoHead = fract(uTime * uFlowSpeed * uDirection + strandOffset * 0.85);
        float head = uSignal >= 0.0 ? fract(uSignal + strandOffset * 0.14) : autoHead;
        float d = (uDirection >= 0.0) ? (head - t) : (t - head);
        if (d < 0.0) d += 1.0;

        float pulseTail = exp(-d / 0.14) * smoothstep(0.0, 0.025, 1.0 - d);
        float _sd = min(abs(t - head), 1.0 - abs(t - head)) / 0.028;
        float leadingSpark = exp(-_sd * _sd);
        float secondaryWave = 0.5 + 0.5 * sin(t * 22.0 - uTime * uDirection * 2.2 + strandOffset * 6.2831853);

        vec3 fiberBase = mix(uDeepColor * 0.54, uColor * 0.82, 0.30 + 0.56 * wrap);
        vec3 col = fiberBase * (0.68 + 0.26 * secondaryWave);
        col += mix(uColor, uPulseColor, 0.45) * fresnel * 0.46;
        col += mix(uPulseColor, uCoreColor, leadingSpark * 0.62) * (pulseTail * 1.05 + leadingSpark * 1.15) * uIntensity;
        col = icWarmGrade(col);

        float alpha = uBaseOpacity * (0.44 + 0.40 * fresnel + 0.36 * clamp(pulseTail + leadingSpark, 0.0, 1.0)) * uOpacity;
        alpha *= nearDissolveFactor(vViewPosition);

        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
      }
    `,transparent:!0,depthWrite:!1,side:I});D(O),M(O,"braidedNerveBundle",W);const R=new aa;R.name="braided_nerve_bundle";const j=new Fe(Y,O);j.renderOrder=2,R.add(j);const h={group:R,mesh:j,material:O,setSignal(f){O.uniforms.uSignal.value=typeof f=="number"&&Number.isFinite(f)?(f%1+1)%1:-1},setIntensity(f){O.uniforms.uIntensity.value=l(f,1,0,4)},setFlowSpeed(f){O.uniforms.uFlowSpeed.value=l(f,.28,-3,3)},update(f){},dispose(){Y.dispose(),Pe(O)}};return R.userData={...R.userData,...h},h}function ja(e,o){if(!e||typeof e.traverse!="function")return;const i=l(o,1,0,1);e.traverse(t=>{const s=t.material;if(s)if(Array.isArray(s))for(let n=0;n<s.length;n++)ea(s[n],i);else ea(s,i)})}function ea(e,o){if(!e)return;if(e.uniforms&&e.uniforms.uOpacity){e.uniforms.uOpacity.value=o;return}e.userData.__baseOpacity===void 0&&(e.userData.__baseOpacity=typeof e.opacity=="number"?e.opacity:1,e.userData.__baseTransparent=!!e.transparent),e.opacity=e.userData.__baseOpacity*o;const i=o<.999||e.userData.__baseTransparent;e.transparent!==i&&(e.transparent=i,e.needsUpdate=!0)}function Pe(e){if(e){if(Array.isArray(e)){for(let o=0;o<e.length;o++)Pe(e[o]);return}typeof e.dispose=="function"&&e.dispose()}}export{Pa as GLSL_BIO_GRADE,K as GLSL_HASH_NOISE,V as GLSL_NEAR_DISSOLVE,ta as GLSL_PERTURB_NORMAL,ye as GLSL_TRIPLANAR,b as GLSL_WARM_GRADE,T as STANDARD_VERTEX,Za as createBraidedNerveBundle,ka as createCalmWaveMaterial,Xa as createCrystalMoleculeMaterial,Fa as createDendriteMaterial,_a as createEnergyRibbonMaterial,$a as createFoliageCardMaterial,wa as createGlowPointsMaterial,Aa as createGlowSpriteTexture,Ia as createGodRayMaterial,Ya as createGossamerHalo,Je as createGossamerHaloMaterial,Ga as createHeartMaterial,Ha as createLipidMaterial,Ta as createMembraneMaterial,La as createMyelinMaterial,Da as createOrganMaterial,Ua as createPanoramaSkyMaterial,za as createPbrSurfaceMaterial,Na as createPhysicalOrganicMaterial,Oa as createRbcMaterial,Ra as createSkyDomeMaterial,Ka as createSpiritHandMaterial,Va as createTranslucentBodyMaterial,Ba as createVesselWallMaterial,qa as createWarmNeuralTissueMaterial,Wa as createWarmStandardMaterial,Ea as createWoodspriteMaterial,Pe as disposeMaterial,Ma as setChapterLight,ja as setGroupOpacity,u as sharedUniforms,ba as tickMaterials};
