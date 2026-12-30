import{c as te,ai as ut,V as Y,aj as dt,i as Pe,l as q,b as P,p as he,K as Re,P as pt,D as Be,u as Xe,f as j,t as ft,U as bt,ah as Lt,F as Kt,au as Xt,r as Jt,av as Zt,q as ht,B as it,af as Ut,H as Et,m as eo,j as je,k as to,Q as oo,e as ao,v as no,O as io,W as ro,J as so,ae as lo,w as co,x as uo,h as po,S as fo}from"./three-vendor-CxC5kswf.js";import{d as ho,g as mo}from"./index-CoEibFE5.js";import{createWoodspriteMaterial as vo}from"./organicMaterials-CpVoI3Vt.js";const ke=.9,Qe=Object.freeze(["reach","turn_360","pinch_dock","part_veil"]),rt=Qe.length,Ve="*",st="ampa",lt="glutamate",_t=1.2,Mt=.19,St=7.5,yo=7.5,go=2,wo=.72,bo=2.2,Ot=1.65,fe=Object.freeze([.24,1.38,-.92]),Ge=Object.freeze([.65,1.32,.3]),ae=Object.freeze([-.18,1.24,-.56]),B=Object.freeze([.22,1.18,-.6]),Ke=.44,Wt=.88,Z=Object.freeze([0,1.32,-.6]),pe=.24,Pt=.62,tt="tut_firefly_1",ot="tut_firefly_2",at="mol_tut_key",nt="rec_tut_practice",ct="tut_threshold_ring",Ct=Object.freeze([tt,ot,at,nt,ct]);function _o(e){const o=e.trim().split(/\s+/).filter(Boolean).length;return Math.round((o/2.2+.4)*10)/10}function ze({id:e,channel:o,text:a,pauseAfterMs:s}){return Object.freeze({id:e,chapter:"ch0_threshold",channel:o,trigger:Object.freeze({type:"manual"}),text:a,subtitle:a,durationEstSec:_o(a),delayMs:0,priority:o==="spine"?2:1,pauseAfterMs:s,playWhenFrozen:!0,once:!1,repeatable:!0,minGapMs:2e3,positional:!1,interactableId:null,voice:null})}const Mo=Object.freeze([ze({id:"tut_welcome",channel:"spine",text:"Welcome inside this warm circle. Everything waits within easy reach. Gently brush the golden firefly before you.",pauseAfterMs:1600}),ze({id:"tut_turn_360",channel:"spine",text:"Now turn softly in place… no need to step past the ring. Another firefly glows behind your right shoulder. Brush it whenever you feel ready.",pauseAfterMs:1600}),ze({id:"tut_pinch_dock",channel:"spine",text:"Pinch the warm golden key, or click to lift it. Rest it inside the lotus petals beside it. Inspect it as long as you like.",pauseAfterMs:1800}),ze({id:"tut_part_veil",channel:"spine",text:"Bring both palms to the honey ring and gently part them… or hold it, or press G. Feel how the world opens when you do.",pauseAfterMs:1600}),ze({id:"tut_wrist_peek",channel:"whisper",text:"Peek at your left palm, or press Space, to pause time. Choose Contemplative, Guided, or Pure Wonder pace, and linger forever.",pauseAfterMs:1400}),ze({id:"tut_complete",channel:"spine",text:"You are ready for the dusk street ahead. Maya waits in the quiet hush of a split second. Go whenever you feel ready.",pauseAfterMs:1800})]),O=new Y,Ie=new Y,Ye=new Y,et=new Y,qe=new Y,Tt=new Y(0,0,-1),xt=new Y(1,0,0),At=new Y(0,1,0),ee=new oo,Dt=new to,Gt=new Y,It=new ao;function Ne(e){return!Number.isFinite(e)||e<=0?0:e>=1?1:e}function So(e,o,a){return e<o?Math.min(o,e+a):e>o?Math.max(o,e-a):e}function Oo(e,o,a,s,t){const n=a.x-e.x,l=a.y-e.y,p=a.z-e.z,m=n*o.x+l*o.y+p*o.z;return m<0||m>t?!1:n*n+l*l+p*p-m*m<=s*s}function I(e,o){const[a,s,t]=e.rgb01(o);return new Y(a,s,t)}function ne(e){if(!e||typeof e.traverse!="function")return;const o=new Set,a=new Set;e.traverse(s=>{s.geometry&&typeof s.geometry.dispose=="function"&&!s.geometry.userData?.__sharedAssetGeometry&&o.add(s.geometry);const t=s.material;if(t)if(Array.isArray(t))for(let n=0;n<t.length;n+=1)a.add(t[n]);else a.add(t)});for(const s of o)s.dispose();for(const s of a)s&&typeof s.dispose=="function"&&s.dispose()}function Oe(e,o){if(!e||typeof e.traverse!="function")return;const a=Ne(o);e.userData&&Math.abs((e.userData.__tutLastAppliedAlpha??-1)-a)<1e-4||(e.userData&&(e.userData.__tutLastAppliedAlpha=a),e.traverse(s=>{const t=s.material;if(t)if(Array.isArray(t))for(let n=0;n<t.length;n+=1)kt(t[n],a);else kt(t,a)}))}function kt(e,o){if(!e)return;if(e.uniforms&&e.uniforms.uOpacity){e.userData.__tutBaseUniformOpacity===void 0&&(e.userData.__tutBaseUniformOpacity=typeof e.uniforms.uOpacity.value=="number"?e.uniforms.uOpacity.value:1),e.uniforms.uOpacity.value=e.userData.__tutBaseUniformOpacity*o;return}e.userData.__tutBaseOpacity===void 0&&(e.userData.__tutBaseOpacity=typeof e.opacity=="number"?e.opacity:1,e.userData.__tutBaseTransparent=!!e.transparent),e.opacity=e.userData.__tutBaseOpacity*o;const a=o<.999||e.userData.__tutBaseTransparent;e.transparent!==a&&(e.transparent=a,e.needsUpdate=!0)}function Po(e,o,a,s=128){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=s,t.height=s;const n=t.getContext("2d");if(!n)return null;const[l,p,m]=e.rgb01(o),[h,f,y]=e.rgb01(a),w=s*.5,d=n.createRadialGradient(w,w,0,w,w,w);d.addColorStop(0,`rgba(${Math.round(l*255)},${Math.round(p*255)},${Math.round(m*255)},1.0)`),d.addColorStop(.24,`rgba(${Math.round(l*255)},${Math.round(p*255)},${Math.round(m*255)},0.72)`),d.addColorStop(.55,`rgba(${Math.round(h*255)},${Math.round(f*255)},${Math.round(y*255)},0.26)`),d.addColorStop(.84,`rgba(${Math.round(h*255)},${Math.round(f*255)},${Math.round(y*255)},0.04)`),d.addColorStop(1,`rgba(${Math.round(h*255)},${Math.round(f*255)},${Math.round(y*255)},0.0)`),n.fillStyle=d,n.fillRect(0,0,s,s);const c=new po(t);return c.colorSpace=fo,c}function mt(e,o,a,s,{inner:t="creamGlow",outer:n="honeyGold",size:l=128,ownedTextures:p=null}={}){if(typeof a=="function"){const h=a(s);if(h)return h}if(typeof o?.createGlowSpriteTexture=="function"){const h=o.createGlowSpriteTexture({inner:t,outer:n,size:l});if(h)return h}const m=Po(e,t,n,l);return m&&p&&p.add(m),m}function ie(e,o,{color:a="honeyGold",emissive:s="honeyGold",emissiveIntensity:t=.65,roughness:n=.28,metalness:l=.14,clearcoat:p=.65,clearcoatRoughness:m=.22,opacity:h=1}={}){const f=h<.999;return typeof o?.createPhysicalOrganicMaterial=="function"?o.createPhysicalOrganicMaterial({color:a,emissive:s,emissiveIntensity:t,roughness:n,metalness:l,clearcoat:p,clearcoatRoughness:m,opacity:h,transparent:f,depthWrite:!f}):new Lt({color:e.num(a),emissive:e.num(s),emissiveIntensity:t,roughness:n,metalness:l,clearcoat:p,clearcoatRoughness:m,envMapIntensity:1.15,opacity:h,transparent:f,depthWrite:!f})}function $e(e,o,a,s,{texName:t="bokeh_glow",inner:n="creamGlow",outer:l="honeyGold",scale:p=.36,opacity:m=.55,size:h=128,depthTest:f=!0,renderOrder:y=3}={}){const w=mt(e,o,a,t,{inner:n,outer:l,size:h,ownedTextures:s}),d={color:e.num(l),transparent:!0,opacity:m,blending:q,depthWrite:!1,depthTest:f};w&&(d.map=w);const c=new co(d),u=new uo(c);return u.scale.setScalar(p),u.renderOrder=y,u}function Rt(e,o,a,s,{name:t,innerColor:n="honeyGold",outerColor:l="burntGold",edgeColor:p="ivoryPearl",moteColor:m="peachOchre"}){const h=new te;h.name=t;const f=new bt(.024,0),y=new Lt({color:e.num(n),emissive:e.num(n),emissiveIntensity:.56,roughness:.12,metalness:.22,clearcoat:1,clearcoatRoughness:.08,iridescence:.48,iridescenceIOR:1.4,sheen:.6,sheenRoughness:.22,sheenColor:e.num(p),envMapIntensity:1.38,flatShading:!0,transparent:!0,opacity:.9}),w=new P(f,y);w.renderOrder=4,h.add(w);const d=new bt(.044,0),c=new Pe({uniforms:{uInterior:{value:I(e,l)},uRim:{value:I(e,n)},uGlint:{value:I(e,"creamGlow")},uLightDir:{value:new Y(.42,.78,.46).normalize()},uTime:{value:0},uHover:{value:0},uOpacity:{value:.8}},vertexShader:`
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uInterior;
      uniform vec3 uRim;
      uniform vec3 uGlint;
      uniform vec3 uLightDir;
      uniform float uTime;
      uniform float uHover;
      uniform float uOpacity;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      void main() {
        vec3 N = normalize(vNormalView);
        vec3 V = normalize(vViewPos);
        vec3 L = normalize(uLightDir);
        float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 1e-4), 2.1);
        float crispRim = pow(max(1.0 - ndotv, 1e-4), 4.2);
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 1e-4), 48.0) * 0.56;
        float breath = 0.92 + 0.08 * sin(uTime * 1.9);

        vec3 col = mix(uInterior, uRim, clamp(fresnel * 0.85 + 0.22, 0.0, 1.0));
        col += uGlint * (spec * (0.72 + uHover * 0.30) + crispRim * 0.34);
        col *= breath * (0.92 + uHover * 0.22);

        float alpha = mix(0.14, 0.68, fresnel) * uOpacity * (1.0 + uHover * 0.20);
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.80));
      }
    `,transparent:!0,depthWrite:!1,side:Kt}),u=new P(d,c);u.renderOrder=5,h.add(u);const r=new Xt(d),i=new Jt({color:e.num(p),transparent:!0,opacity:.56,blending:q,depthWrite:!1}),S=new Zt(r,i);S.scale.setScalar(1.015),S.renderOrder=6,h.add(S);const g=$e(e,o,a,s,{texName:"bokeh_glow",inner:p,outer:n,scale:.24,opacity:.28,renderOrder:3});h.add(g);const _=20,v=new Float32Array(_*3);for(let T=0;T<_;T+=1){const H=T*2.39996323,A=.068+T%5*.015,V=Math.sin(T*1.7)*.044;v[T*3]=Math.cos(H)*A,v[T*3+1]=V,v[T*3+2]=Math.sin(H)*A}const D=new ht;D.setAttribute("position",new it(v,3));const N=mt(e,o,a,"dust_mote_soft",{inner:"creamGlow",outer:m,size:64,ownedTextures:s}),C={color:e.num(m),size:.022,transparent:!0,opacity:.74,blending:q,depthWrite:!1};N&&(C.map=N);const le=new Ut(C),G=new Et(D,le);return G.renderOrder=5,h.add(G),h.userData={radius:.16,baseY:fe[1],hovered:!1,updateOrb(T,H){c.uniforms.uTime.value=T,c.uniforms.uHover.value=H,w.rotation.y=T*.65,w.rotation.x=Math.sin(T*.45)*.32,u.rotation.y=-T*.38,u.rotation.z=Math.cos(T*.4)*.18,S.rotation.copy(u.rotation),G.rotation.y=-T*.48,G.rotation.z=Math.sin(T*.52)*.16;const A=1+.055*Math.sin(T*1.95)+H*.18;w.scale.setScalar(A),g.scale.setScalar(.24*A+H*.09)}},h}function Co(e,o,a=10){const n=new Float32Array([-.027,-.027,0,.027,-.027,0,.027,.027,0,-.027,-.027,0,.027,.027,0,-.027,.027,0,0,-.027,-.027,0,-.027,.027,0,.027,.027,0,-.027,-.027,0,.027,.027,0,.027,-.027]),l=new Float32Array([0,0,1,0,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,0,1,1,0,1]),p=new ht;p.setAttribute("position",new it(n,3)),p.setAttribute("uv",new it(l,2)),p.computeVertexNormals();let m=null;const h=o?.createWoodspriteMaterial||vo;if(typeof h=="function")try{m=h({color:"ivoryPearl",secondaryColor:"honeySage",opacity:.84,pulseSpeed:1.25})}catch{}m||(m=new Re({color:e.num("ivoryPearl"),transparent:!0,opacity:.72,blending:q,depthWrite:!1,side:Be}));const f=new eo(p,m,a);f.name="tut_woodsprites",f.frustumCulled=!1,f.renderOrder=6;const y=new Float32Array(a),w=new Float32Array(a),d=new Float32Array(a),c=new Float32Array(a),u=new Float32Array(a),r=new je(e.num("ivoryPearl")),i=new je(e.num("honeyGold")),S=new je(e.num("honeySage")),g=new je(e.num("meadowGold")),_=new je;for(let v=0;v<a;v+=1){const D=v/Math.max(1,a);y[v]=D*Math.PI*2+v%3*.41,w[v]=.14+v*37%100/100*.24,d[v]=(v*29%100/100-.5)*.28,c[v]=(.28+v*53%100/100*.34)*(v%2===0?1:-.82),u[v]=.68+v*19%100/100*.62;const N=v%4;_.copy(r).lerp(N===0?i:N===1?S:N===2?g:r,.28),f.setColorAt(v,_)}return f.instanceColor&&(f.instanceColor.needsUpdate=!0),f.userData={count:a,updateCluster(v,D,N,C,le=1){for(let G=0;G<a;G+=1){const T=y[G]+v*c[G],H=w[G]*le*(.94+.06*Math.sin(v*1.1+G)),A=d[G]*le+Math.sin(v*.95+G*1.37)*.036;O.set(D+Math.cos(T)*H,N+A,C+Math.sin(T)*H),Dt.set(Math.sin(v*.7+G)*.18,T+v*.25,Math.cos(v*.6+G)*.14),ee.setFromEuler(Dt),Gt.setScalar(u[G]*(.92+.08*Math.sin(v*1.45+G*.9))),It.compose(O,ee,Gt),f.setMatrixAt(G,It)}f.instanceMatrix.needsUpdate=!0}},f.userData.updateCluster(0,fe[0],fe[1],fe[2],1),f}function To(e,o,a,s){const t=new te;t.name="tut_fallback_key";const n=ie(e,o,{color:"emberAmber",emissive:"honeyGold",emissiveIntensity:.85,roughness:.22,metalness:.16,clearcoat:.85,opacity:.95}),l=new Xe(.036,20,16),p=new no(.0085,.0085,.075,10),m=[[0,.048,0],[-.042,-.012,.016],[.042,-.012,-.016],[0,-.056,0]];for(let i=0;i<m.length;i+=1){const S=new P(l,n);S.position.set(m[i][0],m[i][1],m[i][2]),t.add(S)}const h=new P(p,n);t.add(h);const f=new he(.092,.006,12,48),y=ie(e,o,{color:"creamGlow",emissive:"honeyGold",emissiveIntensity:.95,roughness:.2,opacity:.9}),w=new P(f,y);w.rotation.x=Math.PI*.42,t.add(w);const d=$e(e,o,a,s,{texName:"bokeh_glow",inner:"creamGlow",outer:"honeyGold",scale:.36,opacity:.45});t.add(d);let c=0,u=0,r=!1;return t.userData={moleculeId:lt,radius:.14,setHighlight(i){u=Ne(i),n.emissiveIntensity=.72+u*.85+(r?.35:0)},setInspect(){},setDocked(i){r=!!i,n.emissiveIntensity=.72+(r?.5:0)},update(i){c+=i,t.rotation.y+=i*(r?.28:.62),w.rotation.z=c*.55},dispose(){ne(t)}},t}function xo(e,o){const a=new te;a.name="tut_fallback_lotus",a.scale.setScalar(Ke);const s=[new j(.22,0),new j(.18,.14),new j(.14,.38),new j(.19,.58),new j(.14,.64)],t=new ft(s,24),n=ie(e,o,{color:"ivoryPearl",emissive:"peachOchre",emissiveIntensity:.35,roughness:.32,clearcoat:.6,opacity:.9}),l=new P(t,n);a.add(l);const p=new te;p.position.y=.58,a.add(p);const m=new Xe(.12,18,14);m.scale(.88,1.95,.28),m.translate(0,.21,0);const h=ie(e,o,{color:"ivoryPearl",emissive:"honeyGold",emissiveIntensity:.32,roughness:.26,clearcoat:.72,opacity:.92}),f=[];for(let u=0;u<8;u+=1){const r=u/8*Math.PI*2,i=new te;i.rotation.y=r;const S=new te;S.position.set(0,0,.14),S.add(new P(m,h)),i.add(S),p.add(i),f.push(S)}const y=new io;y.name="socket_tut_practice",y.position.set(0,Wt,0),a.add(y);let w=.28,d=.28,c="idle";return a.userData={receptorId:st,radius:.36*Ke,socket:y,setBloom(u){d=Ne(u)},setState(u){c=u,u==="hint"?d=.62:u==="bound"?d=1:u==="wary"?d=.06:d=.28},update(u){w+=(d-w)*Math.min(1,u*5),p.rotation.y+=u*(c==="bound"?.32:.08);const r=.18+w*.98;for(let i=0;i<f.length;i+=1)f[i].rotation.x=r},dispose(){ne(a)}},a}function Ao(e,o,a,s,t=72){const n=new Float32Array(t*3),l=new Float32Array(t*3),p=new ht;p.setAttribute("position",new it(n,3));const m=mt(e,o,a,"bokeh_glow",{inner:"ivoryPearl",outer:"honeySage",size:64,ownedTextures:s}),h={color:e.num("honeySage"),size:.052,transparent:!0,opacity:0,blending:q,depthWrite:!1};m&&(h.map=m);const f=new Ut(h),y=new Et(p,f);y.frustumCulled=!1,y.visible=!1;let w=!1,d=0;const c=1.35;return{object3D:y,trigger(u,r=.65){const i=u?.x??0,S=u?.y??1.25,g=u?.z??-.58;for(let _=0;_<t;_+=1){const v=(_+.5)/t*2-1,D=_*2.39996323,N=Math.sqrt(Math.max(0,1-v*v)),C=r*(.45+_*7%11/11*.75);n[_*3]=i,n[_*3+1]=S,n[_*3+2]=g,l[_*3]=Math.cos(D)*N*C,l[_*3+1]=v*C+.12,l[_*3+2]=Math.sin(D)*N*C}p.attributes.position.needsUpdate=!0,d=0,w=!0,f.opacity=.92,y.visible=!0},update(u){if(!w)return;if(d+=u,d>=c){w=!1,f.opacity=0,y.visible=!1;return}const r=Math.max(0,1-u*1.9);for(let S=0;S<t;S+=1){const g=S*3;n[g]+=l[g]*u,n[g+1]+=l[g+1]*u,n[g+2]+=l[g+2]*u,l[g]*=r,l[g+1]=l[g+1]*r-.18*u,l[g+2]*=r}p.attributes.position.needsUpdate=!0;const i=d/c;f.opacity=(1-i)*(1-i)*.92},dispose(){p.dispose(),f.dispose()}}}function Do(e,o,a,s){const t=new te;t.name="tut_floor_ring",t.position.set(0,.014,0);const n=new pt(2.14,2.14,1,1),l=new Pe({uniforms:{uMidnight:{value:I(e,"sepiaMahogany")},uAbyss:{value:I(e,"velvetUmber")},uCyan:{value:I(e,"honeyGold")},uAqua:{value:I(e,"peachOchre")},uOrchid:{value:I(e,"terracotta")},uViolet:{value:I(e,"roseSepia")},uIvory:{value:I(e,"ivoryPearl")},uTime:{value:0},uOpacity:{value:.88}},vertexShader:`
      varying vec2 vLocal;
      void main() {
        vLocal = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uMidnight;
      uniform vec3 uAbyss;
      uniform vec3 uCyan;
      uniform vec3 uAqua;
      uniform vec3 uOrchid;
      uniform vec3 uViolet;
      uniform vec3 uIvory;
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vLocal;

      float ringLine(float r, float radius, float halfWidth) {
        return smoothstep(halfWidth, 0.0, abs(r - radius));
      }

      void main() {
        float r = length(vLocal);
        if (r > 1.05) discard;
        float theta = atan(vLocal.y, vLocal.x);
        float breath = 0.90 + 0.10 * sin(uTime * 1.45);

        // Velvety midnight-indigo sanctuary disc grounding the luminous orchid-cyan filigree
        float discFade = smoothstep(1.02, 0.74, r);
        float baseAlpha = discFade * 0.34;
        vec3 baseCol = mix(uMidnight, uAbyss, smoothstep(0.15, 0.92, r));

        // Crisp concentric sanctuary filigree rings (outer boundary at r = 0.90 m)
        float _dHalo = (r - 0.90) / 0.045;
        float outerHalo = exp(-_dHalo * _dHalo) * 0.34;
        float rimMain = ringLine(r, 0.90, 0.0085) * 0.84;
        float rimInner = ringLine(r, 0.835, 0.0052) * 0.70;
        float rimOuter = ringLine(r, 0.935, 0.0038) * 0.42;
        float midRing = ringLine(r, 0.56, 0.0042) * 0.36;
        float lotusRing = ringLine(r, 0.32, 0.0048) * 0.52;
        float centerRing = ringLine(r, 0.115, 0.0044) * 0.48;

        // 48 crisp radial ticks + 8 longer cardinal/intercardinal rays around rim
        float tick48 = smoothstep(0.91, 0.990, cos(theta * 48.0)) * smoothstep(0.840, 0.852, r) * smoothstep(0.896, 0.884, r);
        float tick8 = smoothstep(0.972, 0.998, cos(theta * 8.0)) * smoothstep(0.785, 0.808, r) * smoothstep(0.904, 0.886, r);

        // Inner 12-petal sculpted lotus mandala (primary electric-cyan petals + secondary orchid-violet petals)
        float rotTheta = theta + uTime * 0.035;
        float petalWaveA = 0.275 + 0.115 * pow(max(abs(cos(rotTheta * 6.0)), 1e-4), 1.35);
        float petalOutlineA = ringLine(r, petalWaveA, 0.0072) * smoothstep(0.11, 0.17, r) * smoothstep(0.45, 0.38, r);
        float petalWaveB = 0.245 + 0.085 * pow(max(abs(sin(rotTheta * 6.0)), 1e-4), 1.5);
        float petalOutlineB = ringLine(r, petalWaveB, 0.0062) * smoothstep(0.10, 0.16, r) * smoothstep(0.40, 0.34, r) * 0.78;

        // Crisp orchid-violet scalloped filigree arches just inside the 0.835 rim (24 gentle arches)
        float scallopR = 0.802 + 0.026 * abs(sin(theta * 12.0));
        float scallopLine = ringLine(r, scallopR, 0.0048) * 0.62;

        float glint = 0.88 + 0.12 * sin(theta * 8.0 - uTime * 0.85);
        float cyanPart = (outerHalo * 0.65 + rimMain + midRing * 0.5 + lotusRing + centerRing + tick8 * 0.95 + petalOutlineA * 0.86) * breath * glint;
        float orchidPart = (outerHalo * 0.45 + rimInner + rimOuter + midRing * 0.6 + tick48 * 0.82 + petalOutlineB + scallopLine) * breath * glint;
        float lineIntensity = (cyanPart + orchidPart) * smoothstep(1.05, 0.94, r);

        float totalAlpha = clamp((baseAlpha + lineIntensity * 0.82) * uOpacity, 0.0, 0.90);
        if (totalAlpha < 0.004) discard;

        vec3 orchidHue = mix(uViolet, uOrchid, clamp(scallopLine + petalOutlineB + rimInner * 0.5, 0.0, 1.0));
        vec3 cyanHue = mix(uAqua, uCyan, clamp(rimMain + tick8 + petalOutlineA, 0.0, 1.0));
        float orchidWeight = clamp(orchidPart / max(cyanPart + orchidPart, 1e-4), 0.0, 1.0);
        vec3 glowCol = mix(cyanHue, orchidHue, orchidWeight);
        glowCol = mix(glowCol, uIvory, clamp(tick8 * 0.45 + rimMain * 0.24 + centerRing * 0.35, 0.0, 0.52));

        vec3 finalCol = mix(baseCol, glowCol, clamp(lineIntensity * 1.15, 0.0, 1.0));
        gl_FragColor = vec4(finalCol, totalAlpha);
      }
    `,transparent:!0,depthWrite:!1,side:Be}),p=new P(n,l);p.rotation.x=-Math.PI*.5,p.position.y=-.003,p.renderOrder=1,t.add(p);const m=new he(ke,.0072,16,96),h=ie(e,o,{color:"honeyGold",emissive:"honeyGold",emissiveIntensity:.58,roughness:.22,metalness:.28,clearcoat:.84,opacity:.82}),f=new P(m,h);f.rotation.x=Math.PI*.5,t.add(f);const y=new he(ke-.065,.0032,12,96),w=ie(e,o,{color:"roseSepia",emissive:"terracotta",emissiveIntensity:.52,roughness:.24,metalness:.22,opacity:.64}),d=new P(y,w);d.rotation.x=Math.PI*.5,t.add(d);const c=new Xe(.017,16,12);c.scale(.85,.42,1.55);const u=ie(e,o,{color:"ivoryPearl",emissive:"honeyGold",emissiveIntensity:.68,roughness:.18,metalness:.15,clearcoat:.88,opacity:.86}),r=new te;for(let A=0;A<8;A+=1){const V=A/8*Math.PI*2,k=new P(c,u);k.position.set(Math.sin(V)*ke,.008,-Math.cos(V)*ke),k.rotation.y=-V,r.add(k)}t.add(r);const i=[new j(0,0),new j(.028,.018),new j(.036,.042),new j(.022,.072),new j(0,.095)],S=new ft(i,16);S.scale(1,1,.28);const g=ie(e,o,{color:"ivoryPearl",emissive:"honeySage",emissiveIntensity:.7,roughness:.2,metalness:.18,opacity:.84}),_=new P(S,g);_.position.set(0,.012,-ke+.13),_.rotation.x=-Math.PI*.5,t.add(_);const v=new te;v.visible=!1;const D=[];for(let A=0;A<=18;A+=1){const V=A/18*(115*Math.PI/180);D.push(new Y(Math.sin(V)*.72,.016,-Math.cos(V)*.72))}const N=new ut(D),C=new dt(N,40,.0065,10,!1),le=new Pe({uniforms:{uCyan:{value:I(e,"honeyGold")},uEmerald:{value:I(e,"botanicalSage")},uTime:{value:0},uOpacity:{value:.72}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uCyan;
      uniform vec3 uEmerald;
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float wave = 0.5 + 0.5 * sin(vUv.x * 18.0 - uTime * 3.6);
        float ends = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);
        vec3 col = mix(uCyan, uEmerald, clamp(vUv.x * 0.75 + wave * 0.35, 0.0, 1.0));
        float a = (0.35 + 0.65 * wave) * ends * uOpacity;
        gl_FragColor = vec4(col, a);
      }
    `,transparent:!0,blending:q,depthWrite:!1}),G=new P(C,le);v.add(G);const T=new Xe(.011,14,10);for(let A=1;A<=6;A+=1){const V=N.getPoint(A/7),k=new P(T,u);k.position.copy(V),k.position.y+=.008,v.add(k)}t.add(v);const H=$e(e,o,a,s,{texName:"bokeh_glow",inner:"ivoryPearl",outer:"honeyGold",scale:.22,opacity:.28,renderOrder:2});return H.position.set(0,.025,-ke+.08),t.add(H),t.userData={mainRingMat:h,mandalaMat:l,turnArc:v,updateRing(A){const V=.5+.5*Math.sin(A*1.55);h.emissiveIntensity=.54+V*.22,l.uniforms.uTime.value=A,le.uniforms.uTime.value=A}},t}function Go(e,o,a,s,t){const n=new te;n.name="tut_lotus_pedestal";const l=Math.max(.18,t+.04),p=[new j(.072,0),new j(.046,l*.06),new j(.022,l*.22),new j(.014,l*.56),new j(.018,l*.84),new j(.036,l*.96),new j(.026,l)],m=new ft(p,24),h=ie(e,o,{color:"ivoryPearl",emissive:"roseSepia",emissiveIntensity:.3,roughness:.32,clearcoat:.68,opacity:.44}),f=new P(m,h);f.position.set(B[0],.014,B[2]),n.add(f);const y=new pt(.48,.48,1,1),w=new Pe({uniforms:{uCyan:{value:I(e,"honeyGold")},uOrchid:{value:I(e,"roseSepia")},uIvory:{value:I(e,"ivoryPearl")},uTime:{value:0},uOpacity:{value:.58}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uCyan;
      uniform vec3 uOrchid;
      uniform vec3 uIvory;
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float r = length(vUv);
        if (r > 1.0) discard;
        float ang = atan(vUv.y, vUv.x);
        float swirl = 0.55 + 0.45 * sin(ang * 4.0 - uTime * 1.1 + r * 6.5);
        float _dRing = (r - 0.56) / 0.22;
        float ring = exp(-_dRing * _dRing) * swirl;
        float coreMist = exp(-r * r * 5.2) * 0.52;
        float edgeFade = smoothstep(1.0, 0.72, r);
        float a = (ring * 0.76 + coreMist) * edgeFade * uOpacity;
        if (a < 0.004) discard;
        vec3 col = mix(uOrchid, uCyan, clamp(ring, 0.0, 1.0));
        col = mix(col, uIvory, coreMist * 0.85);
        gl_FragColor = vec4(col, clamp(a, 0.0, 0.85));
      }
    `,transparent:!0,blending:q,depthWrite:!1,side:Be}),d=new P(y,w);d.rotation.x=-Math.PI*.5,d.position.set(B[0],.022,B[2]),d.renderOrder=2,n.add(d);const c=new he(.115,.0038,12,48),u=ie(e,o,{color:"ivoryPearl",emissive:"honeyGold",emissiveIntensity:.66,roughness:.22,opacity:.62}),r=new P(c,u);r.rotation.x=Math.PI*.5,r.position.set(B[0],t+.06,B[2]),n.add(r);const i=$e(e,o,a,s,{texName:"bokeh_glow",inner:"ivoryPearl",outer:"peachOchre",scale:.34,opacity:.28,renderOrder:2});return i.position.set(B[0],t+.06,B[2]),n.add(i),n.userData={updatePedestal(S){w.uniforms.uTime.value=S,r.rotation.z=S*.35,r.scale.setScalar(1+.04*Math.sin(S*1.8))}},n}function Io(e,o,a,s){const t=new te;t.name="tut_threshold_ring";const n=new he(pe,.0105,18,72),l=ie(e,o,{color:"honeyGold",emissive:"honeyGold",emissiveIntensity:.72,roughness:.2,metalness:.24,clearcoat:.85,opacity:.94}),p=new P(n,l);t.add(p);const m=new he(pe-.024,.0042,12,64),h=ie(e,o,{color:"roseSepia",emissive:"terracotta",emissiveIntensity:.62,roughness:.22,opacity:.74}),f=new P(m,h);t.add(f);const y=new he(pe+.036,.003,12,64),w=ie(e,o,{color:"ivoryPearl",emissive:"honeySage",emissiveIntensity:.56,roughness:.24,opacity:.48}),d=new P(y,w);t.add(d);const c=new ro(pe-.005,56),u=new Pe({uniforms:{uCyan:{value:I(e,"honeyGold")},uOrchid:{value:I(e,"terracotta")},uIvory:{value:I(e,"ivoryPearl")},uTime:{value:0},uHold:{value:0},uOpacity:{value:.68}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uCyan;
      uniform vec3 uOrchid;
      uniform vec3 uIvory;
      uniform float uTime;
      uniform float uHold;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float r = length(vUv);
        if (r > 1.0) discard;
        float ang = atan(vUv.y, vUv.x);
        float ribbonA = 0.5 + 0.5 * sin(ang * 3.0 - uTime * 1.45 + r * 5.2);
        float ribbonB = 0.5 + 0.5 * cos(ang * 5.0 + uTime * 1.05 - r * 7.0);
        float mist = mix(ribbonA, ribbonB, 0.45);
        float rimGlow = pow(max(r, 1e-4), 2.2) * 0.85;
        float aperture = smoothstep(uHold * 0.72, uHold * 0.72 + 0.24, r);
        float alpha = (0.14 + mist * 0.22 + rimGlow * 0.34) * aperture * smoothstep(1.0, 0.86, r) * uOpacity;
        if (alpha < 0.004) discard;
        vec3 col = mix(uOrchid, uCyan, mist);
        col = mix(col, uIvory, rimGlow * 0.55);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.84));
      }
    `,transparent:!0,blending:q,depthWrite:!1,side:Be}),r=new P(c,u);t.add(r);const i=[],S=64;for(let k=0;k<=S;k+=1){const R=k/S*Math.PI*2,Le=pe+.018*Math.sin(R*3),_e=.022*Math.cos(R*3);i.push(new Y(Math.cos(R)*Le,Math.sin(R)*Le,_e))}const g=new ut(i,!0),_=new dt(g,80,.0052,8,!0),v=new Pe({uniforms:{uCyan:{value:I(e,"honeyGold")},uOrchid:{value:I(e,"terracotta")},uTime:{value:0},uOpacity:{value:.62}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uCyan;
      uniform vec3 uOrchid;
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float w = 0.4 + 0.6 * (0.5 + 0.5 * sin(vUv.x * 18.84955 - uTime * 2.6));
        vec3 col = mix(uOrchid, uCyan, w * 0.72);
        gl_FragColor = vec4(col, w * uOpacity);
      }
    `,transparent:!0,blending:q,depthWrite:!1}),D=new P(_,v);t.add(D);const N=new so(pe+.022,pe+.046,64),C=new Re({color:e.num("ivoryPearl"),transparent:!0,opacity:0,side:Be,blending:q,depthWrite:!1}),le=new P(N,C);t.add(le);const G=new he(.118,.0058,12,36,Math.PI*.72),T=ie(e,o,{color:"ivoryPearl",emissive:"honeyGold",emissiveIntensity:.74,roughness:.2,opacity:.8}),H=new P(G,T);H.rotation.z=Math.PI*.64,t.add(H);const A=new P(G,T);A.rotation.z=-Math.PI*.36,t.add(A);const V=$e(e,o,a,s,{texName:"bokeh_glow",inner:"ivoryPearl",outer:"honeyGold",scale:.76,opacity:.32,renderOrder:2});return t.add(V),t.userData={radius:pe,updateVeil(k,R,Le){const ce=.09+(Math.sin(k*1.85)+1)*.5*.085+R*.11;H.position.set(-ce,0,.016),A.position.set(ce,0,.016);const z=1+.038*Math.sin(k*1.9)+Le*.08+R*.16;p.scale.setScalar(z),f.rotation.z=k*.32,d.rotation.z=-k*.22,d.scale.setScalar(1+.05*Math.cos(k*1.6)+R*.14),D.rotation.z=k*.45,v.uniforms.uTime.value=k,u.uniforms.uTime.value=k,u.uniforms.uHold.value=R,C.opacity=R>.01?.35+R*.6:0,le.scale.setScalar(.86+R*.26),V.scale.setScalar(.72*z)}},t}function ko(e,o,a,s){const t=new te;t.name="tut_wrist_halo",t.visible=!1;const n=new he(.068,.0046,12,48),l=new Re({color:e.num("honeyGold"),transparent:!0,opacity:.84,blending:q,depthWrite:!1,depthTest:!1}),p=new P(n,l);p.renderOrder=400,t.add(p);const m=new he(.09,.0024,10,48),h=new Re({color:e.num("terracotta"),transparent:!0,opacity:.56,blending:q,depthWrite:!1,depthTest:!1}),f=new P(m,h);f.renderOrder=400,t.add(f);const y=new lo(.0024,.011,.0018),w=new Re({color:e.num("ivoryPearl"),transparent:!0,opacity:.64,blending:q,depthWrite:!1,depthTest:!1});for(let r=0;r<12;r+=1){const i=r/12*Math.PI*2,S=r%3===0,g=new P(y,w),_=S?.078:.079;g.position.set(Math.cos(i)*_,Math.sin(i)*_,0),g.rotation.z=i-Math.PI*.5,g.scale.y=S?1.35:.72,g.renderOrder=400,t.add(g)}const d=new Xe(.0105,14,10),c=["meadowGold","honeyGold","terracotta"];for(let r=0;r<3;r+=1){const i=(r-1)*.52+Math.PI*.5,S=new Re({color:e.num(c[r]),transparent:!0,opacity:.9,blending:q,depthWrite:!1,depthTest:!1}),g=new P(d,S);g.position.set(Math.cos(i)*.104,Math.sin(i)*.104,0),g.renderOrder=401,t.add(g)}const u=$e(e,o,a,s,{texName:"bokeh_glow",inner:"ivoryPearl",outer:"honeySage",scale:.26,opacity:.4,depthTest:!1,renderOrder:399});return t.add(u),t}function Ro(e){const o=new te;o.name="tut_desktop_turn_cue",o.visible=!1;const a=new pt(.11,.14),s=new Pe({uniforms:{uPrimary:{value:I(e,"botanicalSage")},uHighlight:{value:I(e,"ivoryPearl")},uSecondary:{value:I(e,"honeyGold")},uTime:{value:0},uOpacity:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uPrimary;
      uniform vec3 uHighlight;
      uniform vec3 uSecondary;
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;

      float chevronLine(vec2 p, float cx, float halfH, float slope, float width) {
        float yAbs = abs(p.y);
        float targetX = cx - yAbs * slope;
        float dx = abs(p.x - targetX);
        float hMask = smoothstep(halfH + 0.08, halfH - 0.06, yAbs);
        return smoothstep(width, width * 0.15, dx) * hMask;
      }

      void main() {
        vec2 p = (vUv - 0.5) * 2.0; // [-1, 1] x [-1, 1], pointing toward +X
        // Delicate curved cyan-emerald outer arc embracing the chevron
        float arcR = length(p - vec2(-0.55, 0.0));
        float arcBand = smoothstep(0.11, 0.015, abs(arcR - 0.88)) * smoothstep(-0.35, 0.35, p.x) * smoothstep(0.86, 0.30, abs(p.y));
        // Primary & trailing soft double chevron gliding gently outward
        float wave = 0.5 + 0.5 * sin(uTime * 2.6);
        float chevLead = chevronLine(p, 0.42 + wave * 0.06, 0.46, 0.72, 0.105);
        float chevTrail = chevronLine(p, 0.06 + wave * 0.04, 0.34, 0.72, 0.095) * (0.48 + 0.34 * (1.0 - wave));
        float halo = exp(-dot(p - vec2(0.22, 0.0), p - vec2(0.22, 0.0)) * 3.4) * 0.28;

        float shape = clamp(chevLead + chevTrail * 0.78 + arcBand * 0.65 + halo, 0.0, 1.0);
        if (shape < 0.01) discard;

        vec3 col = mix(uSecondary, uPrimary, smoothstep(0.1, 0.6, shape));
        col = mix(col, uHighlight, smoothstep(0.62, 0.96, chevLead + arcBand * 0.4));
        float pulse = 0.80 + 0.20 * wave;
        gl_FragColor = vec4(col, shape * pulse * uOpacity);
      }
    `,transparent:!0,blending:q,depthWrite:!1,depthTest:!1,side:Be}),t=new P(a,s);return t.renderOrder=402,o.add(t),o.userData={mat:s,updateCue(n,l){s.uniforms.uTime.value=n,s.uniforms.uOpacity.value=Ne(l)}},o}function Wo(e={}){const o=e?.palette||ho,a=e?.materials||null,s=e?.molecules||null,t=e?.assets||null,n=typeof t?.getTexture=="function"?t.getTexture:mo,l=e?.docking||null,p=e?.soundscape||null,m=e?.narration||null,h=e?.events||null,f=Math.max(.35,Math.min(1.5,e?.quality?.particleScale??1)),y=new Set,w=new Set;function d(b,Q,ve){w.has(b)||(w.add(b),console.warn(`[InnerCosmos:vrTutorial] ${Q}`,ve||""))}const c=new te;c.name="vr_tutorial_root",c.visible=!1;const u=Do(o,a,n,y);c.add(u);const r=Rt(o,a,n,y,{name:tt,innerColor:"honeyGold",outerColor:"burntGold",edgeColor:"ivoryPearl",moteColor:"peachOchre"});r.position.set(fe[0],fe[1],fe[2]),r.userData.baseY=fe[1],r.visible=!1,c.add(r);const i=Rt(o,a,n,y,{name:ot,innerColor:"botanicalSage",outerColor:"sageDeep",edgeColor:"meadowGold",moteColor:"honeySage"});i.position.set(Ge[0],Ge[1],Ge[2]),i.userData.baseY=Ge[1],i.visible=!1,c.add(i);const S=e?.quality?.tier==="low"?8:12,g=Co(o,a,S);g.visible=!1,c.add(g);const _=new te;_.name="tut_dock_group",_.visible=!1,c.add(_);const D=typeof s?.createMoleculeMesh=="function"?s.createMoleculeMesh(lt,{scale:.96,detail:"high"}):To(o,a,n,y);D.name=at,D.position.set(ae[0],ae[1],ae[2]),_.add(D);const C=typeof s?.createReceptorMesh=="function"?s.createReceptorMesh(st,{scale:Ke}):xo(o,a);C.name=nt;const le=typeof C.userData?.socket?.position?.y=="number"?C.userData.socket.position.y:Wt,G=B[1]-le*Ke;C.position.set(B[0],G,B[2]),_.add(C);const T=Go(o,a,n,y,G);_.add(T);const H=new ut([new Y(ae[0],ae[1]+.08,ae[2]),new Y((ae[0]+B[0])*.5,ae[1]+.19,-.58),new Y(B[0],B[1]+.05,B[2])]),A=new dt(H,32,.0052,8,!1),V=new Pe({uniforms:{uHoney:{value:I(o,"honeyGold")},uCream:{value:I(o,"creamGlow")},uTime:{value:0},uOpacity:{value:.58}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uHoney;
      uniform vec3 uCream;
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float flow = 0.5 + 0.5 * sin(vUv.x * 16.0 - uTime * 3.4);
        float ends = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
        vec3 col = mix(uHoney, uCream, flow * 0.65);
        gl_FragColor = vec4(col, (0.32 + 0.68 * flow) * ends * uOpacity);
      }
    `,transparent:!0,blending:q,depthWrite:!1}),k=new P(A,V);_.add(k);const R=Io(o,a,n,y);R.position.set(Z[0],Z[1],Z[2]),R.visible=!1,c.add(R);const Le=new he(.28,.012,12,72),_e=new Re({color:o.num("honeySage"),transparent:!0,opacity:0,blending:q,depthWrite:!1}),ce=new P(Le,_e);ce.position.set(Z[0],Z[1],Z[2]),ce.visible=!1,c.add(ce);const z=ko(o,a,n,y);c.add(z);const re=Ro(o);c.add(re);const Ft=Math.max(24,Math.round(72*f)),Ce=Ao(o,a,n,y,Ft);c.add(Ce.object3D);let x=!1,Ue=!1,Ee=!1,ye=-1,M="idle",Je=!1,Te=!1,K=0,We=0,xe=0,Me=-1,ue=-1,de=-1,ge=-1,we=-1;function $(){return{active:x,completed:Ue,skipped:Ee,stepIndex:ye,stepId:M,stepCount:rt,playspaceRadius:ke}}function Ht(){return x}function Se(b,Q){try{p?.playSfx?.(b,Q)}catch(ve){d(`sfx:${b}`,`Failed SFX "${b}"`,ve)}}function Fe(b,Q=!1){if(b)try{m?.play?.(b,{force:Q})}catch(ve){d(`cue:${b}`,`Failed cue "${b}"`,ve)}}function He(b,Q){try{l?.setInteractableEnabled?.(b,Q)}catch(ve){d(`en:${b}`,`setInteractableEnabled failed for ${b}`,ve)}}function Ze(){for(let b=0;b<Ct.length;b+=1)He(Ct[b],!1)}function Vt(){if(Je||!l)return;Je=!0,l.registerTouchable?.(r,{id:tt,chapterId:Ve,kind:"device",radius:.22,enabled:!1,onTouch(){x&&M==="reach"&&me()},onHover(){r.userData.hovered=!0}}),l.registerTouchable?.(i,{id:ot,chapterId:Ve,kind:"device",radius:.22,enabled:!1,onTouch(){x&&M==="turn_360"&&me()},onHover(){i.userData.hovered=!0}}),l.registerMolecule?.(D,{id:at,moleculeId:lt,chapterId:Ve,home:new Y(ae[0],ae[1],ae[2]),respawn:!0,enabled:!1,floatAmp:.025});const b=.24/Ke;l.registerReceptor?.(C,{id:nt,receptorId:st,chapterId:Ve,socket:C.userData?.socket||C,radius:b,enabled:!1,onDock(Q){x&&M==="pinch_dock"&&(Q?.kind==="match"||Q?.accepted)&&me()}}),l.registerTouchable?.(R,{id:ct,chapterId:Ve,kind:"device",radius:pe+.06,enabled:!1,onTouch(){x&&M==="part_veil"&&Se("hover",{gain:.45,pitch:1.05})}})}function Ae(){r.visible=x&&M==="reach",i.visible=x&&M==="turn_360",g.visible=x&&(M==="reach"||M==="turn_360"||M==="part_veil"),u.userData.turnArc.visible=x&&M==="turn_360",(!x||M!=="turn_360")&&(re.visible=!1),_.visible=x&&M==="pinch_dock"||ue>0,k.visible=x&&M==="pinch_dock",R.visible=x&&M==="part_veil",He(tt,x&&M==="reach"),He(ot,x&&M==="turn_360"),He(at,x&&M==="pinch_dock"),He(nt,x&&M==="pinch_dock"),He(ct,x&&M==="part_veil")}function De(){try{h?.emit?.({type:"tutorialStep",stepIndex:ye,stepId:M,active:x}),e?.onTutorialStep?.($())}catch(b){d("emitStep","Tutorial step listener error",b)}}function vt(){const b=e?.rig?.getFloorWorldY?.();c.position.y=Number.isFinite(b)?b:0}function yt(){D.position.set(ae[0],ae[1],ae[2]),D.quaternion.identity(),D.userData?.setDocked?.(!1),D.userData?.setHighlight?.(0),C.userData?.setState?.("idle"),C.userData?.setBloom?.(.24),r.userData.hovered=!1,i.userData.hovered=!1,c.userData.__tutLastAppliedAlpha=void 0,u.userData.__tutLastAppliedAlpha=void 0,r.userData.__tutLastAppliedAlpha=void 0,i.userData.__tutLastAppliedAlpha=void 0,g.userData.__tutLastAppliedAlpha=void 0,_.userData.__tutLastAppliedAlpha=void 0,R.userData.__tutLastAppliedAlpha=void 0,z.userData.__tutLastAppliedAlpha=void 0,xe=0,we=-1,Me=-1,ce.visible=!1,_e.opacity=0,ue=-1,de=-1,z.visible=!1,re.visible=!1,re.userData.updateCue(0,0),ge=-1}function zt(){x=!1,Ue=!0,Ee=!1,ye=rt,M="done",We=0,Me=0,ce.visible=!0,ce.scale.setScalar(1),_e.opacity=.45,de=St,z.visible=!0,ge=yo,Ze(),Ae(),O.set(Z[0],Z[1],Z[2]),Ce.trigger(O,.85),Se("calmWave",{gain:.72,pitch:1}),Se("feedbackChime",{gain:.65,pitch:1.26}),Fe("tut_wrist_peek",!0),De();try{h?.emit?.({type:"tutorialComplete"}),e?.onTutorialComplete?.()}catch(b){d("completeCb","onTutorialComplete callback error",b)}}function gt(){return Te||x||(vt(),yt(),Vt(),Ue=!1,Ee=!1,x=!0,ye=0,M=Qe[0],We=1,K<.05&&(K=.05),c.visible=!0,Ae(),Oe(c,K),Se("uiTap",{gain:.55,pitch:1}),Fe("tut_welcome",!0),De()),$()}function Bt(){if(Te||!x&&(Ee||Ue))return $();x=!1,Ee=!0,Ue=!1,ye=rt,M="done",We=0,ue=-1,de=-1,z.visible=!1,ge=-1;try{m?.stop?.()}catch(b){d("stopCue","Failed to stop tutorial narration",b)}Ze(),Ae();try{h?.emit?.({type:"tutorialSkipped"}),e?.onTutorialSkip?.()}catch(b){d("skipCb","onTutorialSkip callback error",b)}return De(),$()}function Nt(){return Te||(x=!1,Ue=!1,Ee=!1,ye=-1,M="idle",We=0,K=0,yt(),Ze(),Ae(),c.visible=!1,De()),$()}function me(){return Te?$():M==="idle"?gt():!x||M==="done"?$():M==="reach"?(O.set(fe[0],fe[1],fe[2]),Ce.trigger(O,.58),Se("feedbackChime",{gain:.72,pitch:1}),ye=1,M=Qe[1],Ae(),Fe("tut_turn_360",!0),De(),$()):M==="turn_360"?(O.set(Ge[0],Ge[1],Ge[2]),Ce.trigger(O,.62),Se("feedbackChime",{gain:.75,pitch:1.12}),ye=2,M=Qe[2],Ae(),Fe("tut_pinch_dock",!0),De(),$()):M==="pinch_dock"?(O.set(B[0],B[1],B[2]),Ce.trigger(O,.78),Se("dockMatch",{gain:.85,pitch:1}),Se("gateTick",{gain:.55,pitch:1.19}),C.userData?.setState?.("bound"),C.userData?.setBloom?.(1),ue=Ot,ye=3,M=Qe[3],xe=0,we=-1,Ae(),Fe("tut_part_veil",!0),De(),$()):(M==="part_veil"&&zt(),$())}function $t(b,Q,ve,W){if(Te)return;const se=Number.isFinite(b)?Math.min(Math.max(b,0),.1):0,X=typeof Q=="number"&&Number.isFinite(Q)?Q:0;vt();const qt=We>K?bo:wo;if(K=So(K,We,qt*se),!x&&K<=.002&&de<=0&&Me<0&&ge<0){c.visible=!1;return}if(c.visible=!0,ge>0&&(ge-=se,ge<=0&&(ge=-1,Fe("tut_complete",!1))),Ce.update(se),ue>0&&(ue-=se,C.userData?.update?.(se),T.userData.updatePedestal(X),ue<=0&&(ue=-1,M!=="pinch_dock"&&(_.visible=!1))),Me>=0){Me+=se;const J=Me/go;if(J>=1)Me=-1,ce.visible=!1,_e.opacity=0;else{const oe=1-Math.pow(1-J,3);ce.scale.setScalar(1+oe*4.8),_e.opacity=(1-J)*(1-J)*.42}}if(de>0)if(de-=se,de<=0)de=-1,z.visible=!1;else{z.visible=!0;const J=Math.min(1,de*.85,(St-de)*1.8);Oe(z,J);let oe=!1;const E=W?.pointers;if(E)for(let F=0;F<E.length;F+=1){const U=E[F];if(U.id==="left"&&U.type==="hand"&&(U.palmPosition||U.grip)){const L=U.palmPosition||U.grip;z.position.set(L.x,L.y+.08-c.position.y,L.z),oe=!0;break}}oe||(W?.head?.position?O.copy(W.head.position):e?.camera?.getWorldPosition?e.camera.getWorldPosition(O):O.set(0,1.55,0),W?.head?.quaternion?ee.copy(W.head.quaternion):e?.camera?.getWorldQuaternion?e.camera.getWorldQuaternion(ee):ee.identity(),Ie.copy(Tt).applyQuaternion(ee),Ye.copy(xt).applyQuaternion(ee),et.copy(At).applyQuaternion(ee),z.position.copy(O).addScaledVector(Ie,.62).addScaledVector(Ye,-.24).addScaledVector(et,-.16),z.position.y-=c.position.y),W?.head?.position?z.lookAt(W.head.position):e?.camera?.getWorldPosition&&(e.camera.getWorldPosition(O),z.lookAt(O)),z.rotation.z+=Math.sin(X*1.4)*.08}if(Oe(u,K),r.visible&&Oe(r,K),i.visible&&Oe(i,K),g.visible&&Oe(g,K),_.visible&&Oe(_,ue>0&&!x?Math.min(1,ue/Ot):K),R.visible&&Oe(R,K),u.userData.updateRing(X),!x)return;const be=W?.pointers||null;if(M==="reach"){r.position.y=r.userData.baseY+Math.sin(X*1.35)*.035;const J=!!r.userData.hovered;if(r.userData.hovered=!1,r.userData.updateOrb(X,J?1:0),g.userData.updateCluster(X,r.position.x,r.position.y,r.position.z,1),be){O.copy(r.position),O.y+=c.position.y;for(let oe=0;oe<be.length;oe+=1){const E=be[oe];if(E.type==="hand"||E.type==="controller"){const F=E.indexTip||E.palmPosition||E.grip;if(F&&F.distanceTo(O)<=Mt){me();return}}}}}else if(M==="turn_360"){i.position.y=i.userData.baseY+Math.sin(X*1.35+1.2)*.035;const J=!!i.userData.hovered;if(i.userData.hovered=!1,i.userData.updateOrb(X,J?1:0),g.userData.updateCluster(X,i.position.x,i.position.y,i.position.z,1),!!(e?.rig?.isXR?.()||W?.isXR||W?.xrActive))re.visible=!1;else{W?.head?.position?O.copy(W.head.position):e?.camera?.getWorldPosition?e.camera.getWorldPosition(O):O.set(0,1.6,.36),W?.head?.quaternion?ee.copy(W.head.quaternion):e?.camera?.getWorldQuaternion?e.camera.getWorldQuaternion(ee):ee.identity(),Ie.copy(Tt).applyQuaternion(ee),Ye.copy(xt).applyQuaternion(ee),et.copy(At).applyQuaternion(ee),qe.set(i.position.x-O.x,i.position.y+c.position.y-O.y,i.position.z-O.z);const E=qe.length();E>.001&&qe.multiplyScalar(1/E);const F=Ie.dot(qe);if(F<.72){const L=Ye.dot(qe)>=-.05?1:-1,wt=Ne((.72-F)/.36)*K,Qt=Math.sin(X*2.6)*.012;re.visible=wt>.01,re.position.copy(O).addScaledVector(Ie,.58).addScaledVector(Ye,L*(.28+Qt)).addScaledVector(et,-.01),re.position.y-=c.position.y,re.quaternion.copy(ee),re.scale.set(L,1,1),re.userData.updateCue(X,wt*.88)}else re.visible=!1}if(be){O.copy(i.position),O.y+=c.position.y;for(let E=0;E<be.length;E+=1){const F=be[E];if(F.type==="hand"||F.type==="controller"){const U=F.indexTip||F.palmPosition||F.grip;if(U&&U.distanceTo(O)<=Mt){me();return}}}}}else if(M==="pinch_dock")D.userData?.update?.(se),C.userData?.update?.(se),T.userData.updatePedestal(X),V.uniforms.uTime.value=X;else if(M==="part_veil"){if(g.userData.updateCluster(X,Z[0],Z[1],Z[2],1.45),W?.buttons?.gate){me();return}if(O.set(Z[0],Z[1]+c.position.y,Z[2]),W?.gestures?.partVeil){const U=W.gestures.palmsMidpoint;if(!U||U.distanceTo(O)<=Pt+.25){me();return}}let J=null,oe=null,E=!1,F=!1;if(be)for(let U=0;U<be.length;U+=1){const L=be[U];L.id==="left"&&L.type==="hand"&&(J=L.palmPosition||L.grip),L.id==="right"&&L.type==="hand"&&(oe=L.palmPosition||L.grip),(L.ray&&Oo(L.ray.origin,L.ray.direction,O,pe+.08,4)||L.grip&&L.grip.distanceTo(O)<=pe+.14)&&(F=!0,L.pinch&&(E=!0))}if(J&&oe)if(Ie.addVectors(J,oe).multiplyScalar(.5),Ie.distanceTo(O)<=Pt){const U=J.distanceTo(oe);if(we>=0&&U-we>=.18){me();return}(we<0||U<we)&&(we=U)}else we=-1;else we=-1;if(E){if(xe+=se,xe>=_t){me();return}}else xe=Math.max(0,xe-se*1.6);R.userData.updateVeil(X,Ne(xe/_t),F?1:0)}}function jt(b,Q,ve,W){try{$t(b,Q,ve,W)}catch(se){d("update","Error in vrTutorial.update()",se)}}function Yt(){if(!Te){if(Te=!0,x=!1,ge=-1,de=-1,ue=-1,Me=-1,Ze(),Je){Je=!1;try{l?.unregisterChapter?.(Ve)}catch(b){d("disposeUnreg","Failed to unregister tutorial interactables",b)}}Ce.dispose(),typeof D.userData?.dispose=="function"?D.userData.dispose():ne(D),typeof C.userData?.dispose=="function"?C.userData.dispose():ne(C),ne(u),ne(r),ne(i),ne(g),ne(T),ne(k),ne(R),ne(ce),ne(z),ne(re);for(const b of y)b?.dispose?.();y.clear(),c.parent&&c.parent.remove(c)}}return{group:c,cues:Mo,start:gt,skip:Bt,reset:Nt,advanceStep:me,getState:$,isActive:Ht,update:jt,dispose:Yt}}export{Mo as TUTORIAL_CUES,Wo as createVrTutorial,Wo as default};
