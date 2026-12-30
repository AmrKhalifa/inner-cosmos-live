import{c as E,u as Ho,K as rt,Z as zr,b as T,P as dn,v as sn,W as la,i as mt,m as It,O as co,ag as Nr,D as lo,l as Xe,e as Ss,V as r,Q as xs,ai as q,q as Ye,B as qe,af as cn,H as ln,U as ua,aj as un,p as _e,ao as it,j as Ne,ak as Hr,t as No,f as M,o as ct,F as Kr,w as _s,x as As,an as uo,ap as Gs,al as Ts,h as Is,S as ks,as as zs,am as vn,$ as yn,R as lt,at as Ns}from"./three-vendor-CxC5kswf.js";import{g as Hs,a as Ds,s as Dr}from"./index-CoEibFE5.js";import{createPanoramaSkyMaterial as Ls,GLSL_WARM_GRADE as pt,createWoodspriteMaterial as Lr,GLSL_TRIPLANAR as Xr,sharedUniforms as ut,createPbrSurfaceMaterial as Bs,setChapterLight as Vs}from"./organicMaterials-CpVoI3Vt.js";const $="ch5_mirror",Os=5,Br="sanctuary",To="t56_rewind",mn=Object.freeze(["1h","1d","1w","1m","1y"]),pn=720,Fs=3,Rs=20,W=new r,Me=new r,Vr=new r,Or=new r,ae=new Ne,Ce=new Ne,Fr=new Ne;let Io=null,ko=null,zo=null;function Rr(){return Io||(Io=new vn(new Uint8Array([255,255,255,255]),1,1,yn),Io.wrapS=lt,Io.wrapT=lt,Io.needsUpdate=!0,Io.userData.__sharedAssetTexture=!0),Io}function hn(){return ko||(ko=new vn(new Uint8Array([128,128,255,255]),1,1,yn),ko.wrapS=lt,ko.wrapT=lt,ko.needsUpdate=!0,ko.userData.__sharedAssetTexture=!0),ko}function qr(){return zo||(zo=new vn(new Uint8Array([0,0,0,255]),1,1,yn),zo.wrapS=lt,zo.wrapT=lt,zo.needsUpdate=!0,zo.userData.__sharedAssetTexture=!0),zo}function D(a){return a<=0?0:a>=1?1:a}function ke(a,t,c,p){return a+(t-a)*(1-Math.exp(-c*p))}function st(a){let t=a>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function k(a,t){return a?.PALETTE_NUM&&Object.prototype.hasOwnProperty.call(a.PALETTE_NUM,t)?a.PALETTE_NUM[t]:a.num(t)}function Ie(a,t){return a?.PALETTE&&Object.prototype.hasOwnProperty.call(a.PALETTE,t)?a.PALETTE[t]:a.hex(t)}function w(a,t){return new Ne(k(a,t))}function ze(a){const t=[];for(let p=0;p<a.length;p++){const l=a[p];if(!l)continue;const n=l.index?l.toNonIndexed():l;n.getAttribute("normal")||n.computeVertexNormals();const u=n.getAttribute("position"),m=n.getAttribute("normal");if(!u||!m){n!==l&&n.dispose(),l.dispose();continue}const v=new Ye;v.setAttribute("position",u.clone()),v.setAttribute("normal",m.clone());const y=n.getAttribute("uv");y?v.setAttribute("uv",y.clone()):v.setAttribute("uv",new qe(new Float32Array(u.count*2),2)),t.push(v),n!==l&&n.dispose(),l.dispose()}if(t.length===0)return new Ye;const c=Ts(t,!1);for(let p=0;p<t.length;p++)t[p].dispose();return c||new Ye}function ee(a,t,c,p,l=8){const n=Math.max(3,Math.round(t)),u=Math.max(4,Math.round(l)),m=a.computeFrenetFrames(n,!1),v=[],y=[],d=[],G=[],A=new r,C=new r,b=new r,S=new r;for(let B=0;B<=n;B++){const N=B/n;a.getPointAt(N,A),C.copy(m.normals[B]),b.copy(m.binormals[B]);const le=Math.max(.0025,c+(p-c)*Math.pow(N,.85));for(let oe=0;oe<=u;oe++){const ne=oe/u*Math.PI*2,x=Math.sin(ne),ue=-Math.cos(ne);S.set(ue*C.x+x*b.x,ue*C.y+x*b.y,ue*C.z+x*b.z).normalize(),v.push(A.x+le*S.x,A.y+le*S.y,A.z+le*S.z),y.push(S.x,S.y,S.z),d.push(oe/u,N)}}const z=u+1;for(let B=0;B<n;B++)for(let N=0;N<u;N++){const le=B*z+N,oe=(B+1)*z+N,ne=(B+1)*z+(N+1),x=B*z+(N+1);G.push(le,oe,x,oe,ne,x)}const H=new Ye;return H.setAttribute("position",new uo(v,3)),H.setAttribute("normal",new uo(y,3)),H.setAttribute("uv",new uo(d,2)),H.setIndex(G),H}function Us(a,t=24,c=60){const p=[],l=[],n=[],u=[];for(let y=0;y<=t;y++){const d=y/t,G=a*d;for(let A=0;A<=c;A++){const C=A/c*Math.PI*2,b=Math.cos(C)*G,S=Math.sin(C)*G;p.push(b,0,S),l.push(0,1,0),n.push(b/(a*2)+.5,S/(a*2)+.5)}}const m=c+1;for(let y=0;y<t;y++)for(let d=0;d<c;d++){const G=y*m+d,A=G+m,C=A+1,b=G+1;y>0&&u.push(G,b,A),u.push(A,b,C)}const v=new Ye;return v.setAttribute("position",new uo(p,3)),v.setAttribute("normal",new uo(l,3)),v.setAttribute("uv",new uo(n,2)),v.setIndex(u),v}function Ur({seed:a=1,somaY:t=.52,somaRad:c=.28,rootSpread:p=1.38,rootCount:l=7}={}){const n=st(a),u=[],m=[new M(c*1.42,0),new M(c*1.02,t*.34),new M(c*1.08,t*.68),new M(c*.74,t*.96),new M(c*.34,t*1.24),new M(c*.14,t*1.48),new M(c*.045,t*1.66)],v=new No(m,22),y=v.getAttribute("position"),d=v.getAttribute("uv");for(let G=0;G<y.count;G++){const A=y.getX(G),C=y.getY(G),b=y.getZ(G),S=Math.atan2(b,A),z=1+.08*Math.sin(S*6+C*2.4+a);y.setXYZ(G,A*z,C,b*z),d.setY(G,D(C/Math.max(.2,t*1.8)))}y.needsUpdate=!0,d.needsUpdate=!0,v.computeVertexNormals(),u.push(v);for(let G=0;G<l;G++){const A=G/l*Math.PI*2+(n()-.5)*.38,C=p*(.78+n()*.44),b=new r(Math.cos(A)*c*.65,t*.62,Math.sin(A)*c*.65),S=new r(Math.cos(A)*C*.42,t*.16,Math.sin(A)*C*.42),z=new r(Math.cos(A+(n()-.5)*.32)*C*.75,.032,Math.sin(A+(n()-.5)*.32)*C*.75),H=new r(Math.cos(A+(n()-.5)*.44)*C,.006,Math.sin(A+(n()-.5)*.44)*C),B=new q([b,S,z,H]);u.push(ee(B,12,c*.24,.014,7));const N=B.getPointAt(.52),le=A+(G%2===0?.46:-.46),oe=new r(N.x+Math.cos(le)*C*.45,.006,N.z+Math.sin(le)*C*.45),ne=new q([N,N.clone().lerp(oe,.5).setY(.04),oe]);u.push(ee(ne,7,c*.11,.008,5))}return ze(u)}function fn(a=.34,t=.125){const l=[],n=[],u=[];for(let y=0;y<=10;y++){const d=y/10,G=t*.5*Math.pow(Math.sin(Math.pow(d,.76)*Math.PI),.72),A=a*(d-.05*d*d),C=Math.sin(d*Math.PI)*a*.16-Math.pow(d,2.2)*a*.1;for(let b=0;b<=8;b++){const S=b/8,z=(S-.5)*2,H=z*G,B=(1-z*z)*a*.09*Math.sin(d*Math.PI),N=Math.exp(-z*z*14)*.008*Math.sin(d*Math.PI);l.push(H,A,C+B-N),n.push(S,d)}}const m=9;for(let y=0;y<10;y++)for(let d=0;d<8;d++){const G=y*m+d,A=G+1,C=(y+1)*m+d,b=C+1;u.push(G,A,b,G,b,C)}const v=new Ye;return v.setAttribute("position",new uo(l,3)),v.setAttribute("uv",new uo(n,2)),v.setIndex(u),v.computeVertexNormals(),v}function ma({seed:a,height:t,spread:c,colorKey:p,tipColorKey:l,palette:n,materials:u}){const m=st(a),v=[],y=[];function d(Y,K,mo,Do,fe){const j=Y.clone().addScaledVector(K,mo),O=Y.clone().lerp(j,.5);O.x+=(m()-.5)*mo*.24,O.z+=(m()-.5)*mo*.24;const kt=new q([Y.clone(),O,j]),ie=fe>2?7:5,pa=fe>2?6:5;if(v.push(ee(kt,ie,Do,Do*.64,pa)),fe<=1){y.push(j.clone());return}const dt=fe===4?3:2;for(let He=0;He<dt;He++){const zt=He/dt*Math.PI*2+(m()-.5)*1.1,De=.35+m()*.42,be=K.clone();be.x+=Math.cos(zt)*De*c*.65,be.z+=Math.sin(zt)*De*c*.65,be.y=Math.max(.28,be.y+(m()-.25)*.25),be.normalize(),d(j,be,mo*(.68+m()*.14),Do*.64,fe-1)}}d(new r(0,0,0),new r(0,1,0),t*.34,t*.036,4);const G=ze(v),A=new E,C=u?.createDendriteMaterial?.({baseColor:p,tipColor:l})??new ct({color:k(n,p),emissive:k(n,l),emissiveIntensity:.22,roughness:.58,metalness:.05,transparent:!0,opacity:1}),b=new T(G,C);A.add(b);const S=new Ho(.036,7,5),z=new ct({color:k(n,l),emissive:k(n,l),emissiveIntensity:.7,roughness:.32,transparent:!0,opacity:.92}),H=Math.max(16,y.length*3),B=new It(S,z,H),N=new co;for(let Y=0;Y<H;Y++){const K=y[Y%y.length];N.position.set(K.x+(m()-.5)*.18,K.y+(m()-.5)*.16,K.z+(m()-.5)*.18),N.scale.setScalar(.65+m()*.75),N.updateMatrix(),B.setMatrixAt(Y,N.matrix)}B.instanceMatrix.needsUpdate=!0,A.add(B);let le=1,oe=.5,ne=0,x=.2;const ue=new Ne(k(n,p)),_=new Ne(k(n,l)),R=new Ne(k(n,"roseSepia"));return{group:A,setDensity(Y){le=D(Y),B.count=Math.max(1,Math.round(H*(.12+.88*le))),C.uniforms?.uDensity&&(C.uniforms.uDensity.value=le)},setThickness(Y){oe=D(Y);const K=.82+oe*.4;b.scale.set(K,.94+oe*.12,K)},setFiring(Y){x=D(Y),C.uniforms?.uFire?C.uniforms.uFire.value=x:C.emissiveIntensity!==void 0&&(C.emissiveIntensity=.15+x*.55),z.emissiveIntensity=.35+x*.95},setPatina(Y){ne=D(Y),C.uniforms?.uPatina?C.uniforms.uPatina.value=ne:C.color&&C.color.copy(ue).lerp(R,ne*.55),z.color.copy(_).lerp(R,ne*.45)},update(){},dispose(){G.dispose(),C.dispose(),S.dispose(),z.dispose()}}}function Ws(a){const t=new E,c=[],p=[[-.075,-.025,6],[-.022,.005,6],[.032,.032,6],[.082,.008,5]];for(let m=0;m<p.length;m++){const[v,y,d]=p[m],G=new _e(.034,.0085,8,d);G.translate(v,y,0),G.rotateZ(m*.25),c.push(G)}const l=ze(c),n=new ct({color:k(a,"peachOchre"),emissive:k(a,"honeyGold"),emissiveIntensity:.35,roughness:.32,metalness:.12}),u=new T(l,n);return t.add(u),t.userData={moleculeId:"cortisol",radius:.14,setHighlight(m){n.emissiveIntensity=.3+D(m)*.7},setInspect(m){t.scale.setScalar(1+D(m)*.28)},setDocked(m){n.emissiveIntensity=m?.9:.35},update(m){u.rotation.y+=m*.45},dispose(){l.dispose(),n.dispose()}},t}function Es(a){const t=new E,c=new co;c.position.set(0,.46,0),t.add(c);const p=new ct({color:k(a,"ivoryPearl"),emissive:k(a,"honeyGold"),emissiveIntensity:.32,roughness:.32,metalness:.08,side:lo}),l=new ct({color:k(a,"honeyGold"),emissive:k(a,"creamGlow"),emissiveIntensity:.65,roughness:.22}),n=fn(.32,.15),u=[];for(let S=0;S<6;S++){const z=new E;z.rotation.y=S/6*Math.PI*2,z.position.y=.26;const H=new T(n,p);H.rotation.x=.55,z.add(H),t.add(z),u.push(H)}const m=new Ho(.085,16,12),v=new T(m,l);v.position.y=.28,t.add(v);let y=.35,d=.35,G="idle";const A=new Ne(k(a,"ivoryPearl")),C=new Ne(k(a,"honeyGold")),b=new Ne(k(a,"roseSepia"));return t.userData={receptorId:"grHippo",radius:.32,socket:c,setBloom(S){d=D(S)},setState(S){G=S,S==="bound"?(d=1,p.color.copy(C),p.emissiveIntensity=.72):S==="blunted"?(d=.25,p.color.copy(b),p.emissiveIntensity=.16):S==="hint"?(d=.72,p.emissiveIntensity=.55):S==="wary"||S==="reject"?(d=.12,p.emissiveIntensity=.12):(d=.38,p.color.copy(A),p.emissiveIntensity=.3)},update(S){y=ke(y,d,5,S);const z=.18+y*.92;for(let H=0;H<u.length;H++)u[H].rotation.x=z+(G==="blunted"?Math.sin(y*12)*.04:0)},dispose(){n.dispose(),p.dispose(),m.dispose(),l.dispose()}},t}function Wr(a=.24){const t=new dn(a,a,1,1),c=new dn(a,a,1,1);return c.rotateY(Math.PI*.5),ze([t,c])}function Ks(a,t){const c=t("cortex_sulci_albedo",{repeat:[2.2,2.2]}),p=t("cortex_sulci_normal",{repeat:[2.2,2.2]}),l=t("cortex_sulci_ao",{repeat:[2.2,2.2]}),n=new mt({transparent:!0,depthWrite:!1,side:lo,uniforms:{uTime:{value:0},uKeyDirView:ut.uKeyDirView,uFillDirView:ut.uFillDirView,uOpacity:{value:1},uBaseOpacity:{value:.78},uFray:{value:0},uPatina:{value:0},uBreath:{value:0},uUseVertexColor:{value:0},uDeepCol:{value:w(a,"sepiaMahogany")},uBaseCol:{value:w(a,"roseSepia")},uPeachCol:{value:w(a,"peachOchre")},uHoneyCol:{value:w(a,"honeyGold")},uPatinaCol:{value:w(a,"mahoganyGlow")},uSpecCol:{value:w(a,"creamGlow")},uMap:{value:c||Rr()},uHasMap:{value:c?1:0},uNormalMap:{value:p||hn()},uHasNormalMap:{value:p?1:0},uAoMap:{value:l||Rr()},uHasAoMap:{value:l?1:0}},vertexShader:`
      uniform float uTime;
      uniform float uFray;
      uniform float uUseVertexColor;
      #ifndef USE_COLOR
        attribute vec3 color;
      #endif
      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vLocalNormal;
      varying vec2 vUv;
      varying vec3 vVertColor;

      void main() {
        vUv = uv;
        vVertColor = mix(vec3(1.0), color, uUseVertexColor);
        vec3 pos = position;
        // Subtle organic longitudinal fiber fraying under chronic 1y load
        float fiberWave = sin(pos.y * 54.0 + pos.x * 38.0 + uTime * 1.1) * cos(pos.z * 42.0);
        pos += normal * (fiberWave * 0.0042 * uFray);
        vLocalPos = pos;
        vLocalNormal = normal;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        vViewPosition = -mvPosition.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform vec3 uFillDirView;
      uniform float uOpacity;
      uniform float uBaseOpacity;
      uniform float uFray;
      uniform float uPatina;
      uniform float uBreath;
      uniform vec3 uDeepCol;
      uniform vec3 uBaseCol;
      uniform vec3 uPeachCol;
      uniform vec3 uHoneyCol;
      uniform vec3 uPatinaCol;
      uniform vec3 uSpecCol;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform sampler2D uNormalMap;
      uniform float uHasNormalMap;
      uniform sampler2D uAoMap;
      uniform float uHasAoMap;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;
      varying vec3 vLocalNormal;
      varying vec2 vUv;
      varying vec3 vVertColor;

      ${Xr}
      ${pt}

      void main() {
        // hippocampus.glb is ~0.28 m in local space: triScale=11.5 gives ~3.2 crisp sulcal tiles
        float triScale = 11.5;
        vec3 localN = icSafeNorm(vLocalNormal, vec3(0.0, 1.0, 0.0));
        vec3 N = icSafeNorm(gl_FrontFacing ? vNormalView : -vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        if (uHasNormalMap > 0.5) {
          // Dual-frequency seamless 3D triplanar cortex_sulci relief (macro sulci + 3x alveus micro-grain)
          vec3 nMacro = icTriplanarNormal(uNormalMap, vLocalPos, localN, N, vViewPosition, triScale, 0.78);
          N = icTriplanarNormal(uNormalMap, vLocalPos, localN, nMacro, vViewPosition, triScale * 3.0, 0.36);
        }

        vec3 Lkey = icSafeNorm(uKeyDirView, vec3(0.45, 0.82, 0.34));
        vec3 Lfill = icSafeNorm(uFillDirView, vec3(-0.58, 0.42, 0.38));
        float wrap = clamp((dot(N, Lkey) + 0.52) / 1.52, 0.0, 1.0);
        float fillWrap = clamp((dot(N, Lfill) + 0.48) / 1.48, 0.0, 1.0);
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 1e-4), 2.15);
        float backGlow = pow(max(clamp(dot(V, -Lkey) * 0.5 + 0.5, 0.0, 1.0), 1e-4), 2.2);

        vec3 triAlb = uHasMap > 0.5 ? icTriplanarSample(uMap, vLocalPos, localN, triScale).rgb : vec3(1.0);
        vec3 texAlb = mix(vec3(1.0), triAlb * 1.14, uHasMap * 0.56);
        float mapAo = uHasAoMap > 0.5 ? icTriplanarSample(uAoMap, vLocalPos, localN, triScale).r : 1.0;
        float texAo = mix(1.0, clamp(mapAo, 0.20, 1.0), uHasAoMap * 0.68);
        vec3 vertAo = mix(uDeepCol * 0.88, vec3(1.10), clamp(vVertColor, 0.0, 1.0));

        // GGX wet specular modulated by sulcal AO (gleaming Cornu Ammonis gyri crests, velvety crevices)
        float rough = mix(0.44, 0.19, texAo) + uPatina * 0.16;
        float wetSpec = icGgxSpec(N, V, Lkey, rough) * (0.44 + 0.32 * texAo);

        // Luminous electric-cyan Cornu Ammonis (CA1-CA3) laminar layer lines following the coiled ram's-horn
        float arcAngle = atan(vLocalPos.y, vLocalPos.z + 0.02);
        float caCoord = arcAngle * 4.5 + vLocalPos.x * 26.0 + sin(vLocalPos.y * 28.0 + vLocalPos.z * 22.0) * 0.42;
        float caMain = pow(max(0.5 + 0.5 * cos(caCoord * 2.4), 1e-4), 9.5);
        float caFine = pow(max(0.5 + 0.5 * sin(vLocalPos.y * 42.0 - vLocalPos.z * 30.0 + vUv.y * 12.56637), 1e-4), 11.5) * 0.58;
        float caLines = (caMain + caFine) * (1.0 - uPatina * 0.52);

        // Subtle breathPhase bioluminescent wave sweeping gracefully along the hippocampal crests
        float breathSweep = 0.5 + 0.5 * sin(vLocalPos.y * 18.0 - uBreath * 3.14159265);
        float breathPulse = (0.12 + 0.24 * uBreath * (0.55 + 0.45 * breathSweep)) * (1.0 - uPatina * 0.40);

        // Subtle longitudinal fiber striation that accentuates fraying at 1y
        float stria = 0.5 + 0.5 * sin(vLocalPos.y * 65.0 + vLocalPos.x * 48.0 + uTime * 0.4);
        float frayGap = smoothstep(0.62, 0.96, stria) * uFray;

        // Translucent Pandora aqua-cyan & amethyst-violet blown-glass body
        vec3 aquaViolet = mix(uBaseCol * 0.78, uPeachCol * 0.86, 0.42 + 0.34 * fresnel);
        vec3 glassBody = mix(uDeepCol * 0.74, aquaViolet, 0.34 + 0.66 * wrap);
        vec3 weathered = mix(glassBody, uPatinaCol * 0.62, clamp(uPatina * 0.76 + frayGap * 0.35, 0.0, 0.90));

        vec3 col = weathered * texAlb * texAo * vertAo * (0.46 + 0.54 * wrap + 0.22 * fillWrap);
        col += mix(uBaseCol, uPeachCol, 0.45) * backGlow * (0.20 + breathPulse * 0.40) * (1.0 - uPatina * 0.48);
        col += uHoneyCol * caLines * (0.68 + breathPulse * 1.25);
        col += mix(uHoneyCol, uBaseCol, 0.30 + uPatina * 0.52) * fresnel * (0.72 + breathPulse * 0.98);
        col += uSpecCol * wetSpec * (0.58 + 0.38 * fresnel) * (1.0 - uPatina * 0.42);
        col = icWarmGrade(col);

        // Sheer glass center + luminous aqua-cyan CA lines & amethyst rim; gentle fraying erosion at 1y
        float frayAlpha = 1.0 - frayGap * 0.42;
        float glassAlpha = mix(0.42, 0.94, clamp(fresnel * 1.12 + caLines * 0.52, 0.0, 1.0));
        float d = length(vViewPosition);
        float alpha = uBaseOpacity * glassAlpha * frayAlpha * uOpacity * smoothstep(0.08, 0.35, d);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.90));
      }
    `});return n.onBeforeRender=(u,m,v,y)=>{if(n.uniforms.uUseVertexColor.value=y?.getAttribute?.("color")?1:0,n.uniforms.uHasMap.value<.5){const d=t("cortex_sulci_albedo",{repeat:[2.2,2.2]});d&&(n.uniforms.uMap.value=d,n.uniforms.uHasMap.value=1)}if(n.uniforms.uHasNormalMap.value<.5){const d=t("cortex_sulci_normal",{repeat:[2.2,2.2]});d&&(n.uniforms.uNormalMap.value=d,n.uniforms.uHasNormalMap.value=1)}if(n.uniforms.uHasAoMap.value<.5){const d=t("cortex_sulci_ao",{repeat:[2.2,2.2]});d&&(n.uniforms.uAoMap.value=d,n.uniforms.uHasAoMap.value=1)}},n}function Xs(a){return new mt({transparent:!0,depthWrite:!1,side:Kr,blending:Gs,uniforms:{uTime:{value:0},uKeyDirView:ut.uKeyDirView,uOpacity:{value:1},uRipple:{value:0},uPatina:{value:0},uPearlCol:{value:w(a,"peachOchre")},uHoneyCol:{value:w(a,"honeyGold")},uOrchidCol:{value:w(a,"terracotta")},uAmethystCol:{value:w(a,"roseSepia")},uSageCol:{value:w(a,"honeySage")},uSpecCol:{value:w(a,"creamGlow")}},vertexShader:`
      uniform float uTime;
      uniform float uRipple;
      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;

      void main() {
        vec3 pos = position;
        float breathe = 1.0 + 0.012 * sin(uTime * 1.35 + pos.y * 4.0);
        float wave = sin(length(pos.xz) * 14.0 - uTime * 4.5) * 0.012 * uRipple;
        pos = pos * breathe + normal * wave;
        vLocalPos = pos;
        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        vViewPosition = -mvPosition.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform float uOpacity;
      uniform float uRipple;
      uniform float uPatina;
      uniform vec3 uPearlCol;
      uniform vec3 uHoneyCol;
      uniform vec3 uOrchidCol;
      uniform vec3 uAmethystCol;
      uniform vec3 uSageCol;
      uniform vec3 uSpecCol;

      varying vec3 vNormalView;
      varying vec3 vViewPosition;
      varying vec3 vLocalPos;

      ${pt}

      void main() {
        vec3 N = icSafeNorm(vNormalView, vec3(0.0, 0.0, 1.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        vec3 L = icSafeNorm(uKeyDirView, vec3(0.45, 0.85, 0.36));
        vec3 H = icSafeNorm(L + V, N);

        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float edgeFeather = smoothstep(0.0, 0.32, ndotv);
        float rawFresnel = pow(max(1.0 - ndotv, 1e-4), 2.5);
        float fresnel = edgeFeather * rawFresnel;
        float rimSoft = edgeFeather * pow(max(1.0 - ndotv, 1e-4), 1.75);
        float spec = pow(max(clamp(dot(N, H), 0.0, 1.0), 1e-4), 52.0) * 0.30 * edgeFeather;

        // Feathered amethyst-violet <-> electric-aqua thin-film iridescence
        float film = fract(rawFresnel * 1.15 + vLocalPos.y * 1.4 + uTime * 0.05);
        vec3 irid = mix(uAmethystCol, uHoneyCol, smoothstep(0.0, 0.42, film));
        irid = mix(irid, uOrchidCol, smoothstep(0.42, 0.74, film));
        irid = mix(irid, mix(uSageCol, uPearlCol, 0.55), smoothstep(0.74, 1.0, film));

        // Concentric electric-aqua ripple shimmer when cortisol slips straight through the lipid veil
        float rRing = (0.5 + 0.5 * sin(length(vLocalPos.xz) * 20.0 - uTime * 5.0)) * uRipple * edgeFeather;

        vec3 col = mix(uAmethystCol * 0.78, irid, 0.78);
        col = mix(col, uAmethystCol * 0.65, uPatina * 0.36);
        col += uSpecCol * (spec + fresnel * 0.18) + uHoneyCol * rRing * 0.56;
        col = icWarmGrade(col);

        // Ultra-sheer center + softly feathered amethyst-aqua gossamer rim tapering smoothly to 0
        float alpha = (0.008 * edgeFeather + 0.42 * fresnel + 0.13 * rimSoft + 0.26 * rRing + spec * 0.18) * uOpacity;
        float d = length(vViewPosition);
        alpha *= smoothstep(0.08, 0.35, d);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.44));
      }
    `})}function qs(a){return new mt({transparent:!0,depthWrite:!1,blending:Xe,side:lo,uniforms:{uTime:{value:0},uOpacity:{value:1},uBreath:{value:0},uPatina:{value:0},uCalm:{value:0},uHoneyCol:{value:w(a,"honeyGold")},uPearlCol:{value:w(a,"roseSepia")},uCoralCol:{value:w(a,"coralCrimson")},uTerracottaCol:{value:w(a,"terracotta")},uSageCol:{value:w(a,"honeySage")}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vViewPosition;
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      uniform float uBreath;
      uniform float uPatina;
      uniform float uCalm;
      uniform vec3 uHoneyCol;
      uniform vec3 uPearlCol;
      uniform vec3 uCoralCol;
      uniform vec3 uTerracottaCol;
      uniform vec3 uSageCol;
      varying vec2 vUv;
      varying vec3 vViewPosition;

      ${pt}

      void main() {
        vec2 p = (vUv - vec2(0.5)) * 2.0;
        float r = length(p);
        if (r >= 0.99) discard;

        float breatheR = 0.015 * uBreath;
        // Three luminous concentric bokeh halos framing the hippocampal arch (zero angular spokes)
        float _d1 = (r - (0.32 + breatheR)) / 0.056;
        float _d2 = (r - (0.58 - breatheR * 0.6)) / 0.072;
        float _d3 = (r - (0.82 + breatheR * 0.4)) / 0.088;
        float ring1 = exp(-_d1 * _d1);
        float ring2 = exp(-_d2 * _d2);
        float ring3 = exp(-_d3 * _d3);
        float coreSoft = exp(-r * r * 4.8) * 0.16;

        float shimmer = 0.90 + 0.10 * sin(r * 6.5 - uTime * 0.42);
        float energy = (ring1 * 0.46 + ring2 * 0.34 + ring3 * 0.22 + coreSoft) * shimmer;
        float edgeFade = smoothstep(0.99, 0.62, r);

        vec3 baseHalo = mix(uHoneyCol, uPearlCol, 0.42 * (1.0 - ring1 * 0.5));
        vec3 chronicHalo = mix(uTerracottaCol, uCoralCol, 0.52);
        vec3 col = mix(baseHalo, chronicHalo, uPatina * 0.72);
        col = mix(col, uSageCol, uCalm * 0.42);
        col = icWarmGrade(col);

        float d = length(vViewPosition);
        float alpha = energy * edgeFade * 0.24 * uOpacity * smoothstep(0.08, 0.35, d);
        if (alpha < 0.002) discard;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.42));
      }
    `})}function Er(a,t=!1){if(typeof document>"u")return null;const c=1024,p=document.createElement("canvas");p.width=c,p.height=c;const l=p.getContext("2d");if(!l)return null;const n=c*.5,u=c*.5;l.clearRect(0,0,c,c);const m=l.createRadialGradient(n,u,c*.06,n,u,c*.49);m.addColorStop(0,Ie(a,"mahoganyGlow")),m.addColorStop(.55,Ie(a,"sepiaMahogany")),m.addColorStop(.88,Ie(a,"umberMid")),m.addColorStop(1,Ie(a,"velvetUmber")),l.globalAlpha=.68,l.fillStyle=m,l.beginPath(),l.arc(n,u,c*.47,0,Math.PI*2),l.fill();const v=[.445,.425,.38,.285,.16];for(let b=0;b<v.length;b++)l.globalAlpha=b<2?.72:.34,l.strokeStyle=b%2===0?Ie(a,"honeyGold"):Ie(a,"peachOchre"),l.lineWidth=b===0?4:b===1?2:1.8,l.beginPath(),l.arc(n,u,c*v[b],0,Math.PI*2),l.stroke();l.globalAlpha=.24,l.strokeStyle=Ie(a,"ivoryPearl"),l.lineWidth=1.6,l.beginPath(),l.arc(n+c*.04,u-c*.03,c*.24,0,Math.PI*2),l.stroke();for(let b=0;b<8;b++){const S=b/8*Math.PI*2;l.globalAlpha=.22,l.beginPath(),l.moveTo(n+Math.cos(S)*c*.16,u+Math.sin(S)*c*.16),l.lineTo(n+Math.cos(S)*c*.38,u+Math.sin(S)*c*.38),l.stroke()}l.strokeStyle=Ie(a,"honeyGold");for(let b=0;b<72;b++){const S=b/72*Math.PI*2,z=b%6===0,H=z?c*.392:c*.412,B=c*.436;l.globalAlpha=z?.78:.3,l.lineWidth=z?3.2:1.5,l.beginPath(),l.moveTo(n+Math.cos(S)*H,u+Math.sin(S)*H),l.lineTo(n+Math.cos(S)*B,u+Math.sin(S)*B),l.stroke()}const y=["1h","1d","1w","1m","1y"],d=-Math.PI*.85,G=Math.PI*.15;l.font='600 54px Georgia, "Palatino Linotype", serif',l.textAlign="center",l.textBaseline="middle",l.fillStyle=Ie(a,"creamGlow"),l.globalAlpha=t?.96:.26;for(let b=0;b<y.length;b++){const S=b/(y.length-1),z=d+S*(G-d),H=c*.335;l.fillText(y[b],n+Math.cos(z)*H,u+Math.sin(z)*H)}const A=d-.38;l.globalAlpha=t?.84:.22,l.fillStyle=Ie(a,"honeyGold"),l.font="italic 40px Georgia, serif",l.fillText("0.8s",n+Math.cos(A)*(c*.335),u+Math.sin(A)*(c*.335));const C=new Is(p);return C.colorSpace=ks,C.anisotropy=4,C.needsUpdate=!0,C}function Ys(a,t){const c=t("caustic_warm",{repeat:[4,4]}),p=t("cobbles_normal",{repeat:[6,6]}),l=t("cortex_sulci_normal",{repeat:[8,8]}),n=new mt({transparent:!0,depthWrite:!0,uniforms:{uTime:{value:0},uKeyDirView:ut.uKeyDirView,uFillDirView:ut.uFillDirView,uOpacity:{value:1},uPatina:{value:0},uBreath:{value:0},uCalm:{value:0},uAmygIntensity:{value:.35},uPfcIntensity:{value:.85},uCenter:{value:w(a,"sepiaMahogany")},uEdge:{value:w(a,"velvetUmber")},uRing:{value:w(a,"burntGold")},uLeftTint:{value:w(a,"coralCrimson")},uLeftOrchid:{value:w(a,"terracotta")},uRightTint:{value:w(a,"honeyGold")},uPatinaCol:{value:w(a,"mahoganyGlow")},uSageCol:{value:w(a,"honeySage")},uHoneyCol:{value:w(a,"honeyGold")},uSpecCol:{value:w(a,"creamGlow")},uCausticMap:{value:c||qr()},uHasCaustic:{value:c?1:0},uCobbleNormalMap:{value:p||hn()},uHasCobbleNormal:{value:p?1:0},uMicroNormalMap:{value:l||hn()},uHasMicroNormal:{value:l?1:0}},vertexShader:`
      varying vec3 vLocalPos;
      varying vec3 vViewPosition;
      varying vec3 vTangentView;
      varying vec3 vBitangentView;
      varying vec3 vNormalView;
      void main() {
        vLocalPos = position;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPosition.xyz;
        // Analytical tangent basis on horizontal XZ mirror plane (zero derivative noise!)
        vTangentView = normalize(normalMatrix * vec3(1.0, 0.0, 0.0));
        vBitangentView = normalize(normalMatrix * vec3(0.0, 0.0, 1.0));
        vNormalView = normalize(normalMatrix * vec3(0.0, 1.0, 0.0));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform vec3 uFillDirView;
      uniform float uOpacity;
      uniform float uPatina;
      uniform float uBreath;
      uniform float uCalm;
      uniform float uAmygIntensity;
      uniform float uPfcIntensity;
      uniform vec3 uCenter;
      uniform vec3 uEdge;
      uniform vec3 uRing;
      uniform vec3 uLeftTint;
      uniform vec3 uLeftOrchid;
      uniform vec3 uRightTint;
      uniform vec3 uPatinaCol;
      uniform vec3 uSageCol;
      uniform vec3 uHoneyCol;
      uniform vec3 uSpecCol;
      uniform sampler2D uCausticMap;
      uniform float uHasCaustic;
      uniform sampler2D uCobbleNormalMap;
      uniform float uHasCobbleNormal;
      uniform sampler2D uMicroNormalMap;
      uniform float uHasMicroNormal;
      varying vec3 vLocalPos;
      varying vec3 vViewPosition;
      varying vec3 vTangentView;
      varying vec3 vBitangentView;
      varying vec3 vNormalView;

      ${Xr}
      ${pt}

      void main() {
        float r = length(vLocalPos.xz);
        float rn = clamp(r / 15.5, 0.0, 1.0);

        // Crisp multi-scale obsidian micro-normal relief (cobbles macro + cortex_sulci fine grain)
        vec2 nTanXY = vec2(0.0);
        if (uHasCobbleNormal > 0.5) {
          vec3 cn = texture2D(uCobbleNormalMap, vLocalPos.xz * 0.42).xyz * 2.0 - 1.0;
          nTanXY += cn.xy * 0.28;
        }
        if (uHasMicroNormal > 0.5) {
          vec3 mn = texture2D(uMicroNormalMap, vLocalPos.xz * 1.18).xyz * 2.0 - 1.0;
          nTanXY += mn.xy * 0.22;
        }
        vec3 T = icSafeNorm(vTangentView, vec3(1.0, 0.0, 0.0));
        vec3 B = icSafeNorm(vBitangentView, vec3(0.0, 0.0, 1.0));
        vec3 N0 = icSafeNorm(vNormalView, vec3(0.0, 1.0, 0.0));
        vec3 N = icSafeNorm(N0 + T * nTanXY.x + B * nTanXY.y, N0);
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        vec3 Lkey = icSafeNorm(uKeyDirView, vec3(0.42, 0.80, 0.36));
        vec3 Lfill = icSafeNorm(uFillDirView, vec3(-0.58, 0.42, 0.38));

        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(max(1.0 - ndotv, 1e-4), 3.0);
        float microSpec = icGgxSpec(N, V, Lkey, 0.24 + uPatina * 0.14) * 0.22
                        + icGgxSpec(N, V, Lfill, 0.30 + uPatina * 0.14) * 0.12;
        float reliefGrain = clamp(1.0 - length(nTanXY) * 0.85, 0.68, 1.0);

        // Deep nocturnal obsidian midnight-indigo mirror floor (velvetUmber / sepiaMahogany)
        vec3 deepMirror = mix(uCenter * 0.60, uEdge * 0.44, smoothstep(0.0, 0.66, rn)) * reliefGrain;
        vec3 col = deepMirror;

        // Luminous mirrored pools beneath Amygdala (-3, -4), PFC (+3, -4), and central arch (0, -2.4)
        float dAmyg = length(vLocalPos.xz - vec2(-3.0, -4.0));
        float dPfc = length(vLocalPos.xz - vec2(3.0, -4.0));
        float dArch = length(vLocalPos.xz - vec2(0.0, -2.4));
        float poolAmyg = exp(-dAmyg * dAmyg * 0.24) * (0.06 + uAmygIntensity * 0.22);
        float poolPfc = exp(-dPfc * dPfc * 0.22) * (0.03 + uPfcIntensity * 0.16);
        float poolArch = exp(-dArch * dArch * 0.26) * (0.08 + 0.03 * uBreath);
        float rippleMod = 0.84 + 0.32 * (1.0 - reliefGrain);
        col += (mix(uLeftOrchid, uLeftTint, 0.48) * poolAmyg + uRightTint * poolPfc + uHoneyCol * poolArch) * rippleMod;

        // Higher-frequency multi-scale shimmering caustic_warm.png filaments (2.4x & 4.1x rotated octaves!)
        float cMask = exp(-r * r * 0.028) * (1.0 - smoothstep(8.4, 14.0, r));
        if (uHasCaustic > 0.5) {
          vec2 baseUv = vLocalPos.xz * 0.22;
          // Non-axis-aligned rotation breaks any grid alignment into fine organic underwater webs
          mat2 rotOct2 = mat2(0.7986, -0.6018, 0.6018, 0.7986);
          vec2 nDistort = nTanXY * 0.085;
          vec2 cUv1 = baseUv * 2.4 + vec2(uTime * 0.024, -uTime * 0.018) + nDistort;
          vec2 cUv2 = (rotOct2 * baseUv) * 4.1 + vec2(-uTime * 0.020, uTime * 0.026) - nDistort * 0.72;
          vec3 c1 = texture2D(uCausticMap, cUv1).rgb;
          vec3 c2 = texture2D(uCausticMap, cUv2).rgb;
          // Fine gossamer intersection glints + delicate layered filaments (no chunky neon stripes!)
          vec3 cGossamer = (c1 * 0.56 + c2 * 0.44) * 0.55 + sqrt(max(c1 * c2, vec3(1e-5))) * 0.68;
          float cPeak = max(cGossamer.g, cGossamer.b);
          vec3 causticCol = mix(uRing, uHoneyCol, smoothstep(0.18, 0.88, cPeak)) * pow(max(cPeak, 1e-4), 1.48) * 0.68 + cGossamer * 0.42;
          col += causticCol * cMask * (0.30 + 0.09 * uBreath) * (1.0 - 0.22 * uPatina);
        } else {
          float ripple = 0.5 + 0.5 * sin(r * 6.4 - uTime * 0.9) * cos(vLocalPos.x * 3.2 - vLocalPos.z * 2.8);
          col += mix(uRing, uHoneyCol, 0.5) * ripple * cMask * 0.08;
        }

        // Subtle wet obsidian micro-relief specular catchlights & grazing cyan-amethyst sheen
        vec3 specTint = mix(uHoneyCol, uSpecCol, 0.52);
        col += specTint * microSpec * (0.55 + 0.65 * fresnel) * (1.0 - smoothstep(7.5, 13.5, r));
        col += mix(uRing, uHoneyCol, 0.40) * fresnel * (0.045 + 0.04 * (1.0 - reliefGrain)) * (1.0 - rn);

        // Whisper-delicate cyan-teal observatory meridian rings fading smoothly into midnight grove
        float ringA = abs(fract(r * 0.45) - 0.5);
        float rings = (1.0 - smoothstep(0.0, 0.015, ringA)) * (1.0 - smoothstep(4.5, 11.5, r));
        float angle = atan(vLocalPos.z, vLocalPos.x);
        float spoke = pow(max(abs(cos(angle * 4.0)), 1e-4), 96.0) * (1.0 - smoothstep(1.4, 9.5, r));
        col += uRing * (rings * 0.16 + spoke * 0.08) * (1.0 - 0.35 * uPatina);

        // Deep midnight-amethyst allostatic weathering aura at 1y
        float n = sin(vLocalPos.x * 1.15 + vLocalPos.z * 0.8) * 0.5
                + sin(vLocalPos.x * 2.3 - vLocalPos.z * 1.7 + 1.2) * 0.25;
        float weather = smoothstep(0.12, 0.95, uPatina + n * 0.18 * uPatina) * (1.0 - smoothstep(6.0, 13.0, r));
        col = mix(col, uPatinaCol * 0.22 + uLeftOrchid * 0.04, weather * 0.36);

        // Seafoam-emerald calm echo when recovery seed or sheltering lanterns soothe the grove
        col = mix(col, uSageCol * 0.14 + col * 0.88, uCalm * 0.28 * (1.0 - rn));

        // Seamless horizon twilight mist fade into abyssal midnight cosmos
        float horizonFade = 1.0 - smoothstep(8.2, 15.8, r);
        col = mix(uEdge * 0.42, col, horizonFade);
        col = icWarmGrade(col);

        float d = length(vViewPosition);
        float alpha = horizonFade * uOpacity * smoothstep(0.08, 0.35, d);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `});return n.onBeforeRender=()=>{if(n.uniforms.uHasCaustic.value<.5){const u=t("caustic_warm",{repeat:[4,4]});u&&(n.uniforms.uCausticMap.value=u,n.uniforms.uHasCaustic.value=1)}if(n.uniforms.uHasCobbleNormal.value<.5){const u=t("cobbles_normal",{repeat:[6,6]});u&&(n.uniforms.uCobbleNormalMap.value=u,n.uniforms.uHasCobbleNormal.value=1)}if(n.uniforms.uHasMicroNormal.value<.5){const u=t("cortex_sulci_normal",{repeat:[8,8]});u&&(n.uniforms.uMicroNormalMap.value=u,n.uniforms.uHasMicroNormal.value=1)}},n}function Zs(a,t,c){const p=c("caustic_warm",{repeat:[2,2]}),l=w(a,"burntGold").lerp(w(a,"honeySage"),.52),n=new mt({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uKeyDirView:ut.uKeyDirView,uOpacity:{value:1},uCrestHeight:{value:.45},uLanternPos0:{value:new M(t[0].x,t[0].y)},uLanternPos1:{value:new M(t[1].x,t[1].y)},uLanternPos2:{value:new M(t[2].x,t[2].y)},uLanternPos3:{value:new M(t[3].x,t[3].y)},uLanternLit:{value:new zs(0,0,0,0)},uBasinDeep:{value:w(a,"velvetUmber")},uTurquoiseBase:{value:w(a,"burntGold")},uStressCrest:{value:w(a,"terracotta")},uHotCrest:{value:w(a,"coralCrimson")},uShelterCol:{value:l},uHoneyCol:{value:w(a,"honeyGold")},uSageCol:{value:w(a,"honeySage")},uSpecCol:{value:w(a,"creamGlow")},uCausticMap:{value:p||qr()},uHasCaustic:{value:p?1:0}},vertexShader:`
      uniform float uTime;
      uniform float uCrestHeight;
      uniform vec2 uLanternPos0;
      uniform vec2 uLanternPos1;
      uniform vec2 uLanternPos2;
      uniform vec2 uLanternPos3;
      uniform vec4 uLanternLit;
      varying float vCrest;
      varying float vShelter;
      varying vec2 vUv;
      varying vec3 vLocalPos;
      varying vec3 vNormalView;
      varying vec3 vViewPosition;

      float shelterAt(vec2 p, vec2 lp, float lit) {
        float d2 = dot(p - lp, p - lp);
        return lit * exp(-d2 / (0.36 * 0.36));
      }

      float waveElevation(vec2 p, out float outMain, out float outShelter) {
        float phase = fract(uTime / 6.0);
        float front = mix(-0.98, 0.98, phase);
        float waveCoord = (p.x * -0.35 + p.y * 0.94);
        float dist = waveCoord - front;
        float mainWave = exp(-dist * dist * 16.0);
        float ripple = 0.08 * sin(waveCoord * 14.0 - uTime * 2.2) + 0.04 * sin(length(p) * 18.0 - uTime * 1.4);

        float s0 = shelterAt(p, uLanternPos0, uLanternLit.x);
        float s1 = shelterAt(p, uLanternPos1, uLanternLit.y);
        float s2 = shelterAt(p, uLanternPos2, uLanternLit.z);
        float s3 = shelterAt(p, uLanternPos3, uLanternLit.w);
        float shelter = clamp(s0 + s1 + s2 + s3, 0.0, 1.0);
        float localAtten = mix(1.0, 0.14, shelter);
        float edgeFade = 1.0 - smoothstep(0.56, 0.67, length(p));

        outMain = mainWave * localAtten;
        outShelter = shelter;
        return (mainWave * uCrestHeight * 0.13 + ripple * uCrestHeight * 0.04) * localAtten * edgeFade;
      }

      void main() {
        vUv = uv;
        vec3 pos = position;
        vec2 p = pos.xz;

        float mainW;
        float shelter;
        float h = waveElevation(p, mainW, shelter);
        pos.y += h;

        // Finite-difference wave normal for crisp mirror-like liquid specular sheen
        float eps = 0.02;
        float mTmp;
        float sTmp;
        float hx = waveElevation(p + vec2(eps, 0.0), mTmp, sTmp);
        float hz = waveElevation(p + vec2(0.0, eps), mTmp, sTmp);
        vec3 waveN = normalize(vec3(-(hx - h) / eps, 1.0, -(hz - h) / eps));

        vCrest = clamp(mainW * (0.4 + uCrestHeight * 1.1), 0.0, 1.0);
        vShelter = shelter;
        vLocalPos = pos;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        vViewPosition = -mvPosition.xyz;
        vNormalView = normalize(normalMatrix * waveN);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uKeyDirView;
      uniform float uOpacity;
      uniform float uCrestHeight;
      uniform vec3 uBasinDeep;
      uniform vec3 uTurquoiseBase;
      uniform vec3 uStressCrest;
      uniform vec3 uHotCrest;
      uniform vec3 uShelterCol;
      uniform vec3 uHoneyCol;
      uniform vec3 uSageCol;
      uniform vec3 uSpecCol;
      uniform sampler2D uCausticMap;
      uniform float uHasCaustic;
      varying float vCrest;
      varying float vShelter;
      varying vec2 vUv;
      varying vec3 vLocalPos;
      varying vec3 vNormalView;
      varying vec3 vViewPosition;

      ${pt}

      void main() {
        float r = length(vLocalPos.xz) / 0.67;
        vec3 N = icSafeNorm(vNormalView, vec3(0.0, 1.0, 0.0));
        vec3 V = icSafeNorm(vViewPosition, vec3(0.0, 0.0, 1.0));
        vec3 L = icSafeNorm(uKeyDirView, vec3(0.42, 0.86, 0.34));
        vec3 H = icSafeNorm(L + V, N);

        float fresnel = pow(max(1.0 - clamp(dot(N, V), 0.0, 1.0), 1e-4), 2.4);
        float mirrorSpec = pow(max(clamp(dot(N, H), 0.0, 1.0), 1e-4), 56.0);
        float satinSpec = pow(max(clamp(dot(N, H), 0.0, 1.0), 1e-4), 16.0);

        // Dual counter-scrolling Pandora cyan-emerald caustics (samples full RGB!)
        vec3 causticRgb = vec3(0.0);
        float causticVal = 0.0;
        if (uHasCaustic > 0.5) {
          vec2 cUv1 = vUv * 2.1 + vec2(uTime * 0.045, -uTime * 0.032) + N.xz * 0.08;
          vec2 cUv2 = vUv * 2.7 - vec2(uTime * 0.036, uTime * 0.041) - N.xz * 0.06;
          vec3 c1 = texture2D(uCausticMap, cUv1).rgb;
          vec3 c2 = texture2D(uCausticMap, cUv2).rgb;
          causticRgb = (c1 + c2) * 0.58;
          causticVal = pow(max(max(causticRgb.g, causticRgb.b), 1e-4), 1.35);
        } else {
          causticVal = 0.25 + 0.25 * sin(vLocalPos.x * 18.0 + uTime * 1.4) * cos(vLocalPos.z * 18.0 - uTime * 1.2);
          causticRgb = uShelterCol * causticVal;
        }

        // Deep velvetUmber troughs rising into glowing turquoise-emerald sheen & orchid-rose stress crests
        vec3 baseWater = mix(uBasinDeep * 0.92, uTurquoiseBase * 0.36, 0.24 + 0.42 * fresnel);
        vec3 stressCol = mix(uStressCrest, uHotCrest, clamp(uCrestHeight * 0.92, 0.0, 1.0)) * 0.58;
        vec3 col = mix(baseWater, stressCol, smoothstep(0.18, 0.96, vCrest) * 0.62);

        // Rich glowing turquoise-emerald shelter pools beneath lit night-blossom lanterns
        vec3 shelterPool = mix(uShelterCol, uSageCol, 0.35) * 0.72;
        col = mix(col, shelterPool, vShelter * 0.78);

        // Crisp electric cyan-emerald caustics + bioluminescent liquid specular sheen
        col += (mix(uTurquoiseBase, uSageCol, 0.45 + vShelter * 0.35) * causticVal * 0.46 + causticRgb * 0.34) * (0.65 + 0.45 * vShelter);
        col += mix(uStressCrest, uHoneyCol, 0.35) * pow(max(vCrest, 1e-4), 3.0) * 0.14 * (1.0 - vShelter * 0.65);
        col += mix(uHoneyCol, uSpecCol, 0.46) * (mirrorSpec * 0.18 + satinSpec * 0.06 + fresnel * 0.12);
        col = icWarmGrade(col);

        float edge = 1.0 - smoothstep(0.88, 1.0, r);
        float d = length(vViewPosition);
        float alpha = (0.88 + 0.10 * max(vCrest, fresnel)) * edge * uOpacity * smoothstep(0.08, 0.35, d);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
      }
    `});return n.onBeforeRender=()=>{if(n.uniforms.uHasCaustic.value<.5){const u=c("caustic_warm",{repeat:[2,2]});u&&(n.uniforms.uCausticMap.value=u,n.uniforms.uHasCaustic.value=1)}},n}function $s(){const a=[],t=new q([new r(.58,.24,.15),new r(.52,.37,.15),new r(.45,.5,.15),new r(.32,.66,.15),new r(.18,.74,.15),new r(0,.71,.15),new r(-.18,.74,.15),new r(-.3,.66,.15),new r(-.37,.48,.15),new r(-.35,.33,.15)]);a.push(ee(t,42,.014,.008,8));const c=new q([new r(.56,.23,.15),new r(.45,.33,.15),new r(.36,.45,.15),new r(.24,.52,.15),new r(.06,.49,.15),new r(-.14,.52,.15),new r(-.26,.58,.15)]);a.push(ee(c,30,.011,.011,7));for(const n of[-1,1]){const u=new q([new r(.58,.24,.15),new r(.51,.35,.15+n*.036),new r(.45,.49,.15+n*.028)]);a.push(ee(u,12,.008,.007,6));const m=new q([new r(.45,.49,.15+n*.024),new r(.46,.56,.15+n*.038),new r(.44,.59,.15+n*.032)]);a.push(ee(m,7,.0065,.003,5));const v=new q([new r(.32,.58,.15+n*.045),new r(.18,.63,.15+n*.095),new r(-.02,.62,.15+n*.105),new r(-.2,.64,.15+n*.088),new r(-.28,.62,.15+n*.032)]);a.push(ee(v,20,.009,.008,6))}const p=[[new r(.22,.6,.21),new r(.26,.44,.21),new r(.28,.3,.21),new r(.3,.22,.21)],[new r(.18,.6,.09),new r(.17,.44,.09),new r(.16,.3,.09),new r(.17,.22,.09)],[new r(-.18,.64,.21),new r(-.23,.48,.21),new r(-.26,.36,.21),new r(-.22,.22,.21)],[new r(-.16,.64,.09),new r(-.19,.48,.09),new r(-.21,.36,.09),new r(-.17,.22,.09)]];for(let n=0;n<p.length;n++){const u=new q(p[n]);a.push(ee(u,14,.015,.008,6))}const l=[.28,.34,.4,.46,.53,.6,.67,.73];for(let n=0;n<l.length;n++){const u=l[n],m=t.getPointAt(u),v=D((u-.14)/.68),y=c.getPointAt(v),d=u<.44?.062:.105,G=(m.y+y.y)*.5,A=(m.x+y.x)*.5-.015,C=new q([new r(y.x,y.y+.02,.15-d*.45),new r(A,G,.15-d),m.clone(),new r(A,G,.15+d),new r(y.x,y.y+.02,.15+d*.45)]);a.push(ee(C,14,.006,.006,5))}for(let n=0;n<6;n++){const u=.24+n*.042,m=t.getPointAt(u),v=m.clone().add(new r(.02,.048,0)),y=new q([m,m.clone().lerp(v,.5).add(new r(.01,.01,0)),v]);a.push(ee(y,5,.005,.0025,4))}return ze(a)}function a0(a){const{palette:t,materials:c,molecules:p,assets:l,bioState:n,docking:u,shrink:m,soundscape:v,content:y,quality:d,onRequestGate:G,onDiscover:A,onBeat:C,setEnvironment:b}=a,S=e=>l?.getModel?.(e)??Ds(e),z=(e,o)=>l?.getTexture?.(e,o)??Hs(e,o),H=d?.instanceScale??1,B=d?.particleScale??1,N=d?.tier==="low"||H<.65,oe=(y?.CHAPTER_BY_ID?.[$]??null)?.title??"The Two Futures",ne=new E;ne.name=`${$}_root`;const x=new E;x.name=`${$}_stage_${Br}`,ne.add(x);const ue=[],_=e=>(e&&!e.userData?.__sharedAssetGeometry&&ue.push(e),e),R=e=>(e&&ue.push(e),e),Y=e=>(e&&!e.userData?.__sharedAssetTexture&&ue.push(e),e),K=e=>(e&&typeof e.dispose=="function"&&ue.push(e),e),mo=new Set;function Do(e,o,i){mo.has(e)||(mo.add(e),console.warn(`[InnerCosmos:ch5_mirror] ${o}`,i??""))}const fe=z("bokeh_glow")??c?.createGlowSpriteTexture?.({inner:"creamGlow",outer:"honeyGold",size:128})??null;function j(e,o,i=.65){const h=R(new _s({map:fe,color:k(t,e),transparent:!0,opacity:i,blending:Xe,depthWrite:!1})),s=new As(h);return s.scale.setScalar(o),s}function O(e){return c?.createPhysicalOrganicMaterial?R(c.createPhysicalOrganicMaterial(e)):R(new ct({color:k(t,e.color||"ivoryPearl"),emissive:k(t,e.emissive||"velvetUmber"),emissiveIntensity:e.emissiveIntensity??.2,roughness:e.roughness??.35,metalness:e.metalness??.1,transparent:e.transparent??(e.opacity??1)<.999,opacity:e.opacity??1,depthWrite:e.depthWrite??(e.opacity??1)>=.999,side:e.side??Kr}))}const kt=[];function ie(e,o,i){kt.push({id:e,kind:o,object3D:i})}const pa=_(new Ho(48,32,20)),dt=R((c?.createPanoramaSkyMaterial??Ls)?.("env_cardiac_sanctuary",{exposure:.72,horizonGlow:.07,fogColor:"velvetUmber",rotationY:1.55,opacity:1})??new rt({color:k(t,"velvetUmber"),side:zr,depthWrite:!1}));dt.side=zr;const He=new T(pa,dt);He.name="ch5_sky_dome",He.userData.isSkyDome=!0,He.renderOrder=-100,x.add(He);const zt=_(new dn(7.2,7.2)),De=R(qs(t)),be=new T(zt,De);be.name="ch5_sanctuary_halo",be.position.set(0,1.56,-4.45),be.renderOrder=-20,x.add(be);let Nt=null,Ht=null;if(c?.createGodRayMaterial){const e=_(new sn(.45,2.15,7.4,24,1,!0));Nt=R(c.createGodRayMaterial({color:"honeyGold",coreColor:"peachOchre",opacity:.072,softness:2.55,speed:.26}));const o=new T(e,Nt);o.position.set(2.85,3.6,-3.95),o.rotation.z=.14,x.add(o),Ht=R(c.createGodRayMaterial({color:"terracotta",coreColor:"coralCrimson",opacity:.082,softness:2.45,speed:.32}));const i=new T(e,Ht);i.position.set(-2.85,3.3,-3.95),i.rotation.z=-.14,x.add(i)}const gn=_(new la(18,64));gn.rotateX(-Math.PI*.5);const Ze=R(Ys(t,z)),da=new T(gn,Ze);da.name="ch5_mirror_floor",x.add(da);const wn=_(new la(1,28));wn.rotateX(-Math.PI*.5);const Mn=R(new mt({transparent:!0,depthWrite:!1,uniforms:{uOpacity:{value:1},uShadowCol:{value:w(t,"velvetUmber")}},vertexShader:`
      varying vec2 vLocalXZ;
      void main() {
        vLocalXZ = position.xz;
        #ifdef USE_INSTANCING
          vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        #else
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        #endif
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform vec3 uShadowCol;
      varying vec2 vLocalXZ;
      ${pt}
      void main() {
        float r2 = dot(vLocalXZ, vLocalXZ);
        if (r2 >= 1.0) discard;
        float soft = exp(-r2 * 3.1) * (1.0 - smoothstep(0.62, 1.0, sqrt(r2)));
        vec3 col = icWarmGrade(uShadowCol);
        gl_FragColor = vec4(col, clamp(soft * 0.68 * uOpacity, 0.0, 0.72));
      }
    `})),po=new It(wn,Mn,2);po.name="ch5_tree_contact_shadows",po.renderOrder=1;const $e=new co;$e.position.set(-3,.008,-4),$e.scale.set(1.95,1,1.95),$e.updateMatrix(),po.setMatrixAt(0,$e.matrix),$e.position.set(3,.008,-4),$e.scale.set(2.05,1,2.05),$e.updateMatrix(),po.setMatrixAt(1,$e.matrix),po.instanceMatrix.needsUpdate=!0,x.add(po);let Lo=!1,ha=!1;function fa(e){Lo=!!e,He.visible=!Lo,da.visible=!Lo,po.visible=!Lo}fa(a.rig?.isPassthrough?.());const va=new Nr(k(t,"coralCrimson"),1.85,15,1.45);va.position.set(-2.8,2.2,-3.5),x.add(va);const Dt=new Nr(k(t,"honeyGold"),1.65,15,1.45);Dt.position.set(2.4,2.8,-3.2),x.add(Dt);const Le=N?Math.max(24,Math.round(32*B)):Math.max(36,Math.round(58*B)),ya=new Float32Array(Le),Lt=new Float32Array(Le),ga=new Float32Array(Le),wa=new Float32Array(Le),Ma=new Float32Array(Le),Yr=_(Wr(.24)),Ae=R((c?.createWoodspriteMaterial??Lr)?.({color:"ivoryPearl",secondaryColor:"honeyGold",opacity:.76,pulseSpeed:.92})??new rt({map:fe,color:k(t,"honeyGold"),transparent:!0,opacity:.56,depthWrite:!1,blending:Xe,side:lo})),ve=new It(Yr,Ae,Le);ve.name="ch5_patina_motes",ve.renderOrder=4,ve.frustumCulled=!1;const Bo=new Ss,Vo=new xs,Oo=new r,Ca=new r(0,1,0),ba=[w(t,"ivoryPearl"),w(t,"honeyGold"),w(t,"honeySage"),w(t,"peachOchre")],ht=st(505);for(let e=0;e<Le;e++){const o=1.4+ht()*8.2,i=ht()*Math.PI*2;ya[e]=Math.cos(i)*o,Lt[e]=.45+ht()*5.2,ga[e]=Math.sin(i)*o-1.8,Ma[e]=ht()*Math.PI*2,wa[e]=.58+ht()*.88,W.set(ya[e],Lt[e],ga[e]),Vo.setFromAxisAngle(Ca,Ma[e]),Oo.setScalar(wa[e]),Bo.compose(W,Vo,Oo),ve.setMatrixAt(e,Bo),ve.setColorAt(e,ba[e%ba.length])}ve.instanceMatrix.needsUpdate=!0,ve.instanceColor&&(ve.instanceColor.needsUpdate=!0),x.add(ve);const Cn=(e,o)=>R((c?.createPbrSurfaceMaterial??Bs)?.(e,o)??O(o));function Bt(e,o){!e?.group||!o||e.group.traverse(i=>{if(!i.isMesh||i.isInstancedMesh)return;const h=i.material;h&&h!==o&&(Array.isArray(h)?h.forEach(s=>s?.dispose?.()):h.dispose?.()),i.material=o})}const ye=new E;ye.name="arbor_amygdala",ye.position.set(-3,0,-4),x.add(ye);const Zr=_(Ur({seed:111,somaY:.54,somaRad:.28,rootSpread:1.48,rootCount:7})),Pe=Cn("neural_bark",{repeat:[2.2,2.8],normalScale:1.25,color:"terracotta",emissiveColor:"coralCrimson",emissiveIntensity:.78,roughness:.54,metalness:.06,clearcoat:.34,clearcoatRoughness:.3,sheen:.52,sheenColor:"terracotta",envMapIntensity:1.35}),$r=new T(Zr,Pe);ye.add($r);const jr=_(new Ho(.14,18,14)),bn=O({color:"coralCrimson",emissive:"terracotta",emissiveIntensity:.96,roughness:.18,clearcoat:.92,opacity:.94}),Pn=new T(jr,bn);Pn.position.set(0,.52,0),ye.add(Pn);const ho=new E;ho.position.set(0,.34,0),ho.rotation.z=-.1,ye.add(ho);const fo=K(p?.createDendriticArbor?.({seed:11,depth:5,spread:1.56,height:3.35,color:"terracotta",tipColor:"coralCrimson",spineCount:Math.max(220,Math.round(2150*H))})??ma({seed:11,height:3.35,spread:1.56,colorKey:"terracotta",tipColorKey:"coralCrimson",palette:t,materials:c}));Bt(fo,Pe),ho.add(fo.group);const Be=K(p?.createDendriticArbor?.({seed:17,depth:4,spread:1.48,height:2.15,color:"coralCrimson",tipColor:"terracotta",spineCount:Math.max(96,Math.round(620*H))})??ma({seed:17,height:2.15,spread:1.48,colorKey:"coralCrimson",tipColorKey:"terracotta",palette:t,materials:c}));Bt(Be,Pe),Be.group.position.set(.18,.58,.24),Be.group.rotation.set(.14,.35,-.56),ho.add(Be.group);const Sn=w(t,"rubyDeep"),Qr=w(t,"terracotta"),Jr=w(t,"coralCrimson"),ei=w(t,"coralCrimson").lerp(w(t,"emberAmber"),.34);(e=>{e&&e.traverse(o=>{const i=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(let h=0;h<i.length;h++){const s=i[h];s?.uniforms&&(s.uniforms.uVioletColor?.value?.copy&&s.uniforms.uVioletColor.value.copy(Sn),s.uniforms.uOrchidColor?.value?.copy&&s.uniforms.uOrchidColor.value.copy(Qr),s.uniforms.uSomaGlowColor?.value?.copy&&s.uniforms.uSomaGlowColor.value.copy(Jr),s.uniforms.uFireColor?.value?.copy&&s.uniforms.uFireColor.value.copy(ei),s.uniforms.uPatinaColor?.value?.copy&&s.uniforms.uPatinaColor.value.copy(Sn))}})})(ye);const vo=K(p?.createIonSparkBurst?.({color:"coralCrimson",count:Math.max(48,Math.round(140*B))})??null);vo?.points&&ye.add(vo.points);const Vt=j("terracotta",2.8,.24);Vt.position.set(.1,1.85,.15),ye.add(Vt);const Pa=j("coralCrimson",1.45,.3);Pa.position.set(0,.54,.1),ye.add(Pa);const Ot=new co;Ot.position.set(.35,1.65,.55),ye.add(Ot),ie("arbor_amygdala","region",Ot);const me=new E;me.name="arbor_pfc",me.position.set(3,0,-4),x.add(me);const oi=_(Ur({seed:223,somaY:.62,somaRad:.31,rootSpread:1.62,rootCount:8})),se=Cn("neural_bark",{repeat:[2.2,2.8],normalScale:1.25,color:"peachOchre",emissiveColor:"honeyGold",emissiveIntensity:.72,roughness:.48,metalness:.06,clearcoat:.38,clearcoatRoughness:.28,sheen:.52,sheenColor:"peachOchre",envMapIntensity:1.38}),ti=new T(oi,se);me.add(ti);const ai=_(new Ho(.155,18,14)),Ft=O({color:"peachOchre",emissive:"honeyGold",emissiveIntensity:.72,roughness:.22,clearcoat:.85,opacity:.94}),xn=new T(ai,Ft);xn.position.set(0,.6,0),me.add(xn);const yo=new E;yo.position.set(0,.44,0),yo.rotation.set(.04,-.32,.14),me.add(yo);const go=K(p?.createDendriticArbor?.({seed:23,depth:5,spread:1.78,height:3.78,color:"peachOchre",tipColor:"honeyGold",spineCount:Math.max(260,Math.round(2550*H))})??ma({seed:23,height:3.78,spread:1.78,colorKey:"peachOchre",tipColorKey:"honeyGold",palette:t,materials:c}));Bt(go,se),yo.add(go.group);const Ve=K(p?.createDendriticArbor?.({seed:29,depth:4,spread:1.42,height:2.38,color:"peachOchre",tipColor:"honeyGold",spineCount:Math.max(100,Math.round(680*H))})??ma({seed:29,height:2.38,spread:1.42,colorKey:"peachOchre",tipColorKey:"honeyGold",palette:t,materials:c}));Bt(Ve,se),Ve.group.position.set(-.22,.66,.34),Ve.group.rotation.set(.16,-.22,.58),yo.add(Ve.group);const _n=w(t,"umberMid").lerp(w(t,"roseSepia"),.28),An=w(t,"honeyGold").lerp(w(t,"roseSepia"),.36),ni=w(t,"umberMid"),ri=w(t,"peachOchre"),ii=w(t,"honeyGold"),si=w(t,"roseSepia"),Sa=[];(e=>{e&&e.traverse(o=>{const i=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(let h=0;h<i.length;h++){const s=i[h];s?.uniforms&&(s.uniforms.uPatinaColor?.value?.copy&&s.uniforms.uPatinaColor.value.copy(_n),s.uniforms.uSomaGlowColor?.value?.copy&&(s.uniforms.uSomaGlowColor.value.copy(An),Sa.push(s)))}})})(me);const Rt=j("honeyGold",3.1,.2);Rt.position.set(-.2,2.35,.1),me.add(Rt);const xa=j("peachOchre",1.35,.24);xa.position.set(0,.62,.12),me.add(xa);const Gn=new r(-.62,2.05,.68),_a=j("honeyGold",.32,.72);_a.position.copy(Gn),me.add(_a);const Ut=new co;Ut.position.set(-.4,1.85,.6),me.add(Ut),ie("arbor_pfc","region",Ut);const Se=new E;Se.name="arch_hippocampus",Se.position.set(0,0,-2.5),x.add(Se);const re=R(Ks(t,z));re.side=lo;const Tn=new q([new r(-1.86,.22,-.18),new r(-1.6,1.32,-.44),new r(-.78,2.2,-.62),new r(0,2.4,-.66),new r(.78,2.2,-.62),new r(1.6,1.32,-.44),new r(1.86,.22,-.18)]),wo=S("hippocampus"),Fo=S("hippocampus");if(wo&&Fo){const e=i=>{i.traverse(h=>{if(!h.isMesh||!h.geometry)return;const s=h.geometry.clone();s.userData&&delete s.userData.__sharedAssetGeometry,_(s);const F=s.getAttribute("position");if(F){for(let g=0;g<F.count;g++)F.setX(g,-F.getX(g));F.needsUpdate=!0}if(s.index){const g=s.index;for(let L=0;L+2<g.count;L+=3){const U=g.getX(L+1),V=g.getX(L+2);g.setX(L+1,V),g.setX(L+2,U)}g.needsUpdate=!0}else if(F)for(const g of Object.values(s.attributes)){const L=g.itemSize;for(let U=0;U+2<g.count;U+=3)for(let V=0;V<L;V++){const Q=g.array[(U+1)*L+V];g.array[(U+1)*L+V]=g.array[(U+2)*L+V],g.array[(U+2)*L+V]=Q}g.needsUpdate=!0}s.computeVertexNormals(),s.computeBoundingBox(),s.computeBoundingSphere(),h.geometry=s})},o=i=>{i.traverse(h=>{if(h.isMesh){const s=h.material;if(s&&s!==re)if(Array.isArray(s))for(let F=0;F<s.length;F++)s[F]&&s[F]!==re&&s[F].dispose?.();else s.dispose?.();h.material=re,h.renderOrder=1}})};e(wo),o(wo),o(Fo),wo.position.set(-1.14,1.28,-.5),wo.rotation.set(.08,.26,-.2),wo.scale.set(6.3,7.6,5.4),Se.add(wo),Fo.position.set(1.14,1.28,-.5),Fo.rotation.set(.08,-.26,.2),Fo.scale.set(6.3,7.6,5.4),Se.add(Fo)}else{const e=_(ee(Tn,48,.17,.17,14)),o=new T(e,re);Se.add(o)}const In=new q([new r(-.74,2.18,-.56),new r(-.36,2.32,-.6),new r(0,2.36,-.62),new r(.36,2.32,-.6),new r(.74,2.18,-.56)]),ft=K(c?.createBraidedNerveBundle?.(In,{strands:3,radius:.015,strandRadius:.0048,twists:3.5,segments:N?28:48,radialSegments:5,color:"roseSepia",pulseColor:"honeyGold",opacity:.72,flowSpeed:.22,lowTier:N})??null);let vt=null;if(ft?.group)Se.add(ft.group);else{const e=_(ee(In,32,.014,.014,7));vt=O({color:"roseSepia",emissive:"honeyGold",emissiveIntensity:.36,roughness:.26,opacity:.72}),Se.add(new T(e,vt))}const Mo=Math.max(48,Math.round(130*B)),Wt=new Float32Array(Mo*3),Co=new Float32Array(Mo*3),kn=new Float32Array(Mo),zn=new Float32Array(Mo),Ro=st(712);for(let e=0;e<Mo;e++){const o=Tn.getPoint(.08+Ro()*.84);Co[e*3]=o.x+(Ro()-.5)*.44,Co[e*3+1]=o.y+(Ro()-.5)*.36,Co[e*3+2]=o.z+(Ro()-.5)*.36,Wt[e*3]=Co[e*3],Wt[e*3+1]=Co[e*3+1],Wt[e*3+2]=Co[e*3+2],kn[e]=.036+Ro()*.056,zn[e]=.55+Ro()*.45}const yt=_(new Ye);yt.setAttribute("position",new qe(Wt,3)),yt.setAttribute("aSize",new qe(kn,1)),yt.setAttribute("aAlpha",new qe(zn,1));const Et=R(c?.createGlowPointsMaterial?.({color:"roseSepia",size:.06,opacity:0,additive:!0,softDust:!1})??new cn({map:fe,color:k(t,"roseSepia"),size:.065,transparent:!0,opacity:0,depthWrite:!1,blending:Xe})),ci=new ln(yt,Et);Se.add(ci);const Kt=new co;Kt.position.set(0,2.25,-.68),Se.add(Kt),ie("arch_hippocampus","region",Kt);const Ge=new E;Ge.name="gr_intracellular_pocket",Ge.position.set(0,1.08,-1.72),x.add(Ge);const Nn=_(new Ho(.39,N?24:48,N?18:36));Nn.scale(1,.94,1);const gt=R(Xs(t)),Hn=new T(Nn,gt);Hn.renderOrder=4,Ge.add(Hn);const je=K(c?.createGossamerHalo?.({radius:.34,color:"honeyGold",outerColor:"roseSepia",coreColor:"creamGlow",opacity:.4,ringWidth:.24,moteCount:N?8:18,speed:.38,lowTier:N})??null);je?.group&&(je.group.rotation.x=Math.PI*.5,je.group.position.set(0,-.18,0),Ge.add(je.group));const pe=p?.createReceptorMesh?.("grHippo",{scale:.78,petalCount:6})??Es(t);pe.name="rec_grHippo_1",pe.position.set(0,-.26,0),pe.renderOrder=2,Ge.add(pe),typeof pe.userData?.dispose=="function"&&K(pe.userData),ie("rec_grHippo_1","receptor",pe);const Aa=j("peachOchre",.92,.22);Aa.position.set(0,.02,0),Ge.add(Aa);const Uo=new E;Uo.name="ch5_hypothalamus_beacon",Uo.position.set(0,.75,-8),x.add(Uo);const li=_(new ua(.42,3)),Ga=R(c?.createOrganMaterial?.({color:"coralCrimson",glowColor:"terracotta",translucency:.62,opacity:.92,texPrefix:"membrane_organic"})??O({color:"coralCrimson",emissive:"terracotta",emissiveIntensity:.55,roughness:.34})),ui=new T(li,Ga);Uo.add(ui);const wt=K(c?.createGossamerHalo?.({radius:.76,color:"terracotta",outerColor:"coralCrimson",coreColor:"honeyGold",opacity:.32,ringWidth:.28,moteCount:N?6:16,speed:.32,lowTier:N})??null);wt?.group&&Uo.add(wt.group);const Ta=j("terracotta",2.8,.44);Uo.add(Ta);const Ia=new q([new r(0,1.06,-1.72),new r(0,1.55,-3.2),new r(0,1.32,-5.6),new r(0,.75,-8)]),bo=K(p?.createEnergyRibbon?.(Ia,{color:"honeyGold",radius:.032,segments:64})??null);let Qe=null;if(bo?.mesh)x.add(bo.mesh);else{const e=_(new un(Ia,40,.022,6,!1)),o=R(c?.createEnergyRibbonMaterial?.({color:"honeyGold",width:1,additive:!0})??new rt({color:k(t,"honeyGold"),transparent:!0,opacity:.45,blending:Xe,depthWrite:!1}));Qe=new T(e,o),x.add(Qe)}const Mt=K(p?.createIonSparkBurst?.({color:"roseSepia",count:Math.max(24,Math.round(72*B))})??null);Mt?.points&&x.add(Mt.points);const Dn=[{id:"mol_cortisol_1",pos:new r(-.66,1.24,-.86)},{id:"mol_cortisol_2",pos:new r(.66,1.28,-.86)},{id:"mol_cortisol_3",pos:new r(-.46,1.46,-.98)}],Po=[];for(let e=0;e<Dn.length;e++){const o=Dn[e],i=p?.createMoleculeMesh?.("cortisol",{scale:.86,detail:"high"})??Ws(t);i.name=o.id,i.position.copy(o.pos),x.add(i),typeof i.userData?.dispose=="function"&&K(i.userData),Po.push({id:o.id,home:o.pos,mesh:i}),ie(o.id,"molecule",i)}const Z=.355,de=new E;de.name="horizon_wheel",de.position.set(0,1.02,-.84),x.add(de);const Je=new E;Je.rotation.x=1.26,de.add(Je);const Xt=new E;Je.add(Xt);const eo=[];eo.push(new _e(Z,.017,14,64)),eo.push(new _e(Z*.92,.0072,10,64)),eo.push(new _e(Z*.73,.0062,10,56)),eo.push(new _e(Z*.34,.0055,10,40));const Ln=new _e(Z*.53,.0044,8,48);Ln.translate(.032,-.022,.005),eo.push(Ln);for(let e=0;e<8;e++){const o=e/8*Math.PI*2,i=new sn(.0034,.0048,Z*.64,6);i.rotateZ(o-Math.PI*.5),i.translate(Math.cos(o)*Z*.66,Math.sin(o)*Z*.66,.002),eo.push(i);const h=new it(.0105,1);h.translate(Math.cos(o)*(Z+.02),Math.sin(o)*(Z+.02),0),eo.push(h)}const mi=_(ze(eo)),Ct=O({color:"burntGold",emissive:"mahoganyGlow",emissiveIntensity:.28,roughness:.25,metalness:.84,clearcoat:.82,clearcoatRoughness:.16,envMapIntensity:1.5}),pi=new T(mi,Ct);Xt.add(pi);const di=Y(Er(t,!1)),Bn=Y(Er(t,!0)),hi=_(new la(Z*.92,56)),ka=R(new rt({map:di,transparent:!0,opacity:.88,side:lo,depthWrite:!1})),Vn=new T(hi,ka);Vn.position.z=-.007,Je.add(Vn);const fi=_(new la(Z*.915,48)),vi=O({color:"ivoryPearl",emissive:"peachOchre",emissiveIntensity:.05,roughness:.08,metalness:.05,clearcoat:1,iridescence:.34,opacity:.13,transparent:!0,depthWrite:!1}),On=new T(fi,vi);On.position.z=.012,Je.add(On);const Wo=K(c?.createGossamerHalo?.({radius:Z*1.24,color:"honeyGold",outerColor:"burntGold",coreColor:"creamGlow",opacity:.26,ringWidth:.22,moteCount:N?6:14,speed:.24,lowTier:N})??null);Wo?.group&&(Wo.group.position.z=-.018,Je.add(Wo.group));const yi=_(new it(.023,0)),gi=O({color:"creamGlow",emissive:"honeyGold",emissiveIntensity:.82,roughness:.14,metalness:.12,clearcoat:1,iridescence:.45}),Eo=new It(yi,gi,6),oo=-Math.PI*.85,za=Math.PI*.15,qt=new co;for(let e=0;e<6;e++){const o=e<5?oo+e/4*(za-oo):oo-.38;qt.position.set(Math.cos(o)*Z,Math.sin(o)*Z,.02),qt.scale.setScalar(e<5?1:.78),qt.updateMatrix(),Eo.setMatrixAt(e,qt.matrix),ae.setHex(e<5?k(t,"ivoryPearl"):k(t,"honeyGold")),Eo.setColorAt(e,ae)}Eo.instanceMatrix.needsUpdate=!0,Eo.instanceColor&&(Eo.instanceColor.needsUpdate=!0),Je.add(Eo);const Na=[],Fn=new Hr(.019,.078,10);Fn.rotateZ(-Math.PI*.5),Na.push(Fn);const Rn=new it(.016,0);Rn.translate(-.024,0,.007),Na.push(Rn);const wi=_(ze(Na)),Mi=O({color:"creamGlow",emissive:"honeyGold",emissiveIntensity:1.05,roughness:.14,metalness:.35,clearcoat:1}),Ko=new T(wi,Mi);Je.add(Ko);const Un=j("honeyGold",.2,.54);Ko.add(Un);const Ci=_(new No([new M(.004,-1.02),new M(.082,-1.02),new M(.072,-.995),new M(.024,-.95),new M(.014,-.78),new M(.012,-.28),new M(.028,-.11),new M(.014,-.05)],24)),bi=O({color:"sepiaMahogany",emissive:"mahoganyGlow",emissiveIntensity:.22,roughness:.24,metalness:.62,clearcoat:.85,sheen:.35,sheenColor:"honeyGold"}),Pi=new T(Ci,bi);de.add(Pi),ie("horizon_wheel","device",de);const ce=new E;ce.name="gate_anchor_t56",ce.position.set(0,1.59,-.96),x.add(ce);const Wn=[],En=64;for(let e=0;e<En;e++){const o=e/En*Math.PI*2,i=1+Math.sin(o)*Math.sin(o),h=.064*Math.cos(o)/i,s=.074*Math.sin(o)*Math.cos(o)/i+Math.sin(o)*.03,F=Math.sin(o*2)*.016;Wn.push(new r(h,s,F))}const Si=new q(Wn,!0),xi=_(new un(Si,N?44:72,.0072,10,!0)),Kn=O({color:"honeyGold",emissive:"burntGold",emissiveIntensity:.52,roughness:.18,metalness:.78,clearcoat:.95,iridescence:.36,opacity:.96}),Yt=new T(xi,Kn);ce.add(Yt);const _i=_(new it(.022,0)),Ai=R(c?.createCrystalMoleculeMaterial?.({color:"honeyGold",coreColor:"creamGlow",rimColor:"ivoryPearl",opacity:.94,emissiveBoost:.65})??O({color:"creamGlow",emissive:"honeyGold",emissiveIntensity:1,roughness:.12,clearcoat:1})),Xn=new T(_i,Ai);ce.add(Xn);const bt=K(c?.createGossamerHalo?.({radius:.135,color:"honeyGold",outerColor:"roseSepia",coreColor:"creamGlow",opacity:.44,ringWidth:.26,moteCount:N?6:14,speed:.52,lowTier:N})??null);bt?.group&&ce.add(bt.group);const Ha=j("honeyGold",.38,.3);ce.add(Ha),ie("gate_anchor_t56","gate",ce);const to=new r(1.75,.72,-1.3),ao=new E;ao.name="tide_basin",ao.position.copy(to),x.add(ao);const Gi=_(new No([new M(.01,-.72),new M(.34,-.72),new M(.28,-.6),new M(.2,-.36),new M(.54,-.18),new M(.75,.03),new M(.7,.065),new M(.64,-.05),new M(.01,-.1)],44)),Ti=O({color:"sepiaMahogany",emissive:"sageDeep",emissiveIntensity:.24,roughness:.34,metalness:.34,clearcoat:.72,sheen:.32,sheenColor:"burntGold"}),Ii=new T(Gi,Ti);ao.add(Ii);const qn=_(new _e(.718,.022,12,56));qn.rotateX(Math.PI*.5);const Yn=new T(qn,Ct);Yn.position.y=.052,ao.add(Yn);const Da=[{id:"lantern_outlet",cue:"modulatorOutlet",angle:Math.PI*.88,colorKey:"honeyGold",coreKey:"peachOchre"},{id:"lantern_support",cue:"modulatorSupport",angle:Math.PI*1.24,colorKey:"botanicalSage",coreKey:"honeySage"},{id:"lantern_predictability",cue:"modulatorPredictability",angle:Math.PI*1.62,colorKey:"terracotta",coreKey:"roseSepia"},{id:"lantern_control",cue:"modulatorControl",angle:Math.PI*1.98,colorKey:"emberAmber",coreKey:"coralCrimson"}],Zt=.66,ki=Da.map(e=>new M(Math.cos(e.angle)*(Zt*.8),Math.sin(e.angle)*(Zt*.8))),zi=_(Us(.65,24,60)),Pt=R(Zs(t,ki,z)),Zn=new T(zi,Pt);Zn.position.y=.015,ao.add(Zn),ie("tide_basin","device",ao);const Xo=[],$n=new sn(.068,.082,.026,12);$n.translate(0,.013,0),Xo.push($n);const jn=new _e(.115,.01,8,26,Math.PI);jn.translate(0,.032,0),Xo.push(jn);const La=new _e(.115,.0085,8,26,Math.PI);La.rotateY(Math.PI*.5),La.translate(0,.032,0),Xo.push(La);const Qn=new Hr(.048,.045,10);Qn.translate(0,.168,0),Xo.push(Qn);const Jn=new it(.015,1);Jn.translate(0,.2,0),Xo.push(Jn);const Ni=_(ze(Xo)),Hi=_(new No([new M(.048,.026),new M(.072,.065),new M(.076,.105),new M(.052,.145),new M(.034,.156)],18)),Di=_(new it(.04,1)),X=[];for(let e=0;e<Da.length;e++){const o=Da[e],i=new E;i.name=o.id;const h=Math.cos(o.angle)*Zt,s=Math.sin(o.angle)*Zt;i.position.set(to.x+h,to.y+.055,to.z+s),i.lookAt(to.x,to.y+.055,to.z),x.add(i);const F=O({color:"velvetUmber",emissive:o.colorKey,emissiveIntensity:.08,roughness:.26,metalness:.8,clearcoat:.72,envMapIntensity:1.45}),g=new T(Ni,F);i.add(g);const L=O({color:"sepiaMahogany",emissive:o.colorKey,emissiveIntensity:.16,roughness:.08,metalness:.04,clearcoat:1,iridescence:.48,opacity:.24,transparent:!0,depthWrite:!1}),U=new T(Hi,L);U.renderOrder=3,i.add(U);const V=O({color:o.coreKey,emissive:o.colorKey,emissiveIntensity:.42,roughness:.12,clearcoat:.96,opacity:.84,transparent:!0}),Q=new T(Di,V);Q.position.y=.092,Q.scale.set(.88,1.32,.88),i.add(Q);const We=j(o.colorKey,.48,.14);We.position.y=.1,i.add(We),X.push({id:o.id,cue:o.cue,index:e,colorKey:o.colorKey,group:i,frameMat:F,glassMat:L,flame:Q,flameMat:V,halo:We,lit:!1,litBlend:0}),ie(o.id,"device",i)}const qo=N?3:5,er=X.length*qo,Li=_(Wr(.115)),$t=R((c?.createWoodspriteMaterial??Lr)?.({color:"ivoryPearl",secondaryColor:"honeyGold",opacity:.88,pulseSpeed:1.15})??new rt({map:fe,color:k(t,"ivoryPearl"),transparent:!0,opacity:.68,blending:Xe,depthWrite:!1,side:lo})),Te=new It(Li,$t,er);Te.name="ch5_lantern_woodsprites",Te.renderOrder=5,Te.frustumCulled=!1;for(let e=0;e<X.length;e++){const o=w(t,X[e].colorKey);for(let i=0;i<qo;i++){const h=e*qo+i;ae.copy(o).lerp(ba[0],i===0?.45:.18),Te.setColorAt(h,ae)}}Te.instanceColor&&(Te.instanceColor.needsUpdate=!0),x.add(Te);const ge=new E;ge.name="pocket_ch5_zebra",ge.position.set(0,0,3.6),ge.rotation.y=Math.PI,x.add(ge);const Bi=_(new No([new M(.01,0),new M(1.58,0),new M(1.52,.14),new M(1.42,.22),new M(.01,.22)],40)),Vi=O({color:"sepiaMahogany",emissive:"sageDeep",emissiveIntensity:.16,roughness:.48,metalness:.24,clearcoat:.48});ge.add(new T(Bi,Vi));const or=_(new _e(1.45,.018,10,52));or.rotateX(Math.PI*.5);const tr=new T(or,Ct);tr.position.y=.215,ge.add(tr);const St=[],Oi=new q([new r(-.78,.2,-.46),new r(-.74,.68,-.44),new r(-.8,1.15,-.46),new r(-.75,1.48,-.45)]);St.push(ee(Oi,14,.062,.022,8));const Ba=[new r(-1.38,1.56,-.32),new r(-.22,1.6,-.35),new r(-.78,1.64,-.92),new r(-.72,1.55,.04)];for(let e=0;e<Ba.length;e++){const o=new r(-.77,1.18+e%2*.12,-.45),i=o.clone().lerp(Ba[e],.55).add(new r(0,.1,0)),h=new q([o,i,Ba[e]]);St.push(ee(h,10,.024,.008,6))}const ar=[[-.76,1.6,-.45,.72,.08],[-1.14,1.56,-.36,.42,.06],[-.36,1.59,-.4,.44,.06]];for(let e=0;e<ar.length;e++){const[o,i,h,s,F]=ar[e],g=new Ho(s,14,8);g.scale(1.15,F/s,.82),g.translate(o,i,h),St.push(g)}const jt=st(888);for(let e=0;e<28;e++){const o=(jt()-.5)*2.15,i=(jt()-.5)*1.95;if(Math.hypot(o,i)>1.32)continue;const h=.16+jt()*.24,s=(jt()-.5)*.12,F=new q([new r(o,.21,i),new r(o+s*.5,.21+h*.55,i),new r(o+s,.21+h,i+s*.4)]);St.push(ee(F,5,.009,.002,4))}const Fi=_(ze(St)),Ri=O({color:"botanicalSage",emissive:"meadowGold",emissiveIntensity:.26,roughness:.42,opacity:.88});ge.add(new T(Fi,Ri));const Ui=_($s()),nr=O({color:"ivoryPearl",emissive:"honeyGold",emissiveIntensity:.72,roughness:.18,metalness:.12,clearcoat:.92,iridescence:.42,opacity:.96}),Wi=new T(Ui,nr);ge.add(Wi);const Va=j("honeySage",.98,.36);Va.position.set(.16,.58,.15),ge.add(Va);const Oa=[],Ei=new q([new r(-.24,.54,0),new r(-.1,.56,0),new r(.08,.52,0),new r(.22,.54,0),new r(.32,.42,0)]);Oa.push(ee(Ei,16,.055,.016,7));const Fa=new ua(.115,2);Fa.scale(1.05,1,.85),Fa.translate(-.22,.57,0),Oa.push(Fa);const Ki=_(ze(Oa)),rr=O({color:"terracotta",emissive:"coralCrimson",emissiveIntensity:.32,roughness:.54,transparent:!0,opacity:.4,depthWrite:!1}),Qt=new T(Ki,rr);Qt.position.set(-.55,0,-.78),ge.add(Qt);const Jt=new co;Jt.position.set(.18,.92,.15),ge.add(Jt),ie("pocket_ch5_zebra","pocket",Jt);const ir=new q([new r(1.24,.98,.08),new r(1.36,.92,.95),new r(1.02,.88,1.98),new r(.38,.84,2.86)]),So=7,ea=new Float32Array(So*3),sr=new Float32Array(So),cr=new Float32Array(So);for(let e=0;e<So;e++){const o=e/(So-1);ir.getPoint(o,W),ea[e*3]=W.x,ea[e*3+1]=W.y,ea[e*3+2]=W.z,sr[e]=.068+Math.sin(o*Math.PI)*.036,cr[e]=.36+.42*Math.sin(o*Math.PI)}const Yo=_(new Ye);Yo.setAttribute("position",new qe(ea,3)),Yo.setAttribute("aSize",new qe(sr,1)),Yo.setAttribute("aAlpha",new qe(cr,1));const oa=R(c?.createGlowPointsMaterial?.({color:"meadowGold",size:.075,opacity:.46,additive:!0,softDust:!0})??new cn({map:fe,color:k(t,"meadowGold"),size:.078,transparent:!0,opacity:.42,depthWrite:!1,blending:Xe})),lr=new ln(Yo,oa);lr.name="ch5_zebra_beckon_glints",x.add(lr);const no=new E;no.name="pocket_ch5_worry_cloud",no.position.set(-1.95,2.3,-1.75),x.add(no);const Zo=new E;no.add(Zo);const Xi=_(new ua(.12,2)),Ra=O({color:"coralCrimson",emissive:"emberAmber",emissiveIntensity:.84,roughness:.22,clearcoat:.8,opacity:.88,transparent:!0}),qi=new T(Xi,Ra);Zo.add(qi);const ur=(e,o,i)=>{const h=_(new ua(e,3)),s=h.getAttribute("position");for(let g=0;g<s.count;g++){const L=s.getX(g),U=s.getY(g),V=s.getZ(g),Q=1+.18*Math.sin(L*9+o)*Math.cos(U*8-V*7);s.setXYZ(g,L*Q*1.24,U*Q*.82,V*Q*.96)}h.computeVertexNormals();const F=R(c?.createTranslucentBodyMaterial?.({color:"mahoganyGlow",rimColor:"terracotta",opacity:i,rimPower:1.9,rimStrength:1.35})??O({color:"mahoganyGlow",emissive:"terracotta",emissiveIntensity:.34,roughness:.62,opacity:i,transparent:!0,depthWrite:!1}));return new T(h,F)},Yi=ur(.22,1.2,.34),mr=ur(.32,3.7,.22);Zo.add(Yi,mr);const Ua=Math.max(18,Math.round(42*B)),ta=new Float32Array(Ua*3),pr=new Float32Array(Ua),aa=st(919);for(let e=0;e<Ua;e++){const o=aa()*Math.PI*2,i=(aa()-.5)*Math.PI,h=.14+aa()*.24;ta[e*3]=Math.cos(o)*Math.cos(i)*h*1.25,ta[e*3+1]=Math.sin(i)*h*.82,ta[e*3+2]=Math.sin(o)*Math.cos(i)*h,pr[e]=.032+aa()*.048}const Wa=_(new Ye);Wa.setAttribute("position",new qe(ta,3)),Wa.setAttribute("aSize",new qe(pr,1));const Zi=R(c?.createGlowPointsMaterial?.({color:"emberAmber",size:.055,opacity:.6,additive:!0,softDust:!0})??new cn({map:fe,color:k(t,"emberAmber"),size:.06,transparent:!0,opacity:.55,depthWrite:!1,blending:Xe})),dr=new ln(Wa,Zi);Zo.add(dr);const Ea=j("terracotta",1.05,.26);no.add(Ea);const hr=new q([new r(-1.95,2.3,-1.75),new r(-1.35,2.1,-4),new r(-.62,1.48,-6.1),new r(0,.75,-8)]),Oe=K(p?.createEnergyRibbon?.(hr,{color:"emberAmber",radius:.032,segments:56})??null);let $o=null;if(Oe?.mesh)Oe.mesh.visible=!1,x.add(Oe.mesh);else{const e=_(new un(hr,32,.022,6,!1)),o=R(new rt({color:k(t,"emberAmber"),transparent:!0,opacity:0,blending:Xe,depthWrite:!1}));$o=new T(e,o),x.add($o)}ie("pocket_ch5_worry_cloud","pocket",no);const he=new E;he.name="pocket_ch5_recovery_seed",he.position.set(-.46,.42,-2.08),x.add(he);const $i=_(new No([new M(.01,-.42),new M(.11,-.42),new M(.065,-.34),new M(.052,-.14),new M(.19,.015),new M(.17,.048),new M(.09,-.02),new M(.01,-.03)],28)),ji=O({color:"sepiaMahogany",emissive:"sageDeep",emissiveIntensity:.24,roughness:.3,metalness:.46,clearcoat:.82,sheen:.42,sheenColor:"botanicalSage"});he.add(new T($i,ji));const fr=_(new _e(.185,.009,10,32));fr.rotateX(Math.PI*.5);const vr=new T(fr,Ct);vr.position.y=.032,he.add(vr);const Qi=_(new No([new M(.004,-.05),new M(.062,.01),new M(.072,.065),new M(.038,.125),new M(.004,.165)],22)),xt=O({color:"botanicalSage",emissive:"honeySage",emissiveIntensity:.46,roughness:.18,clearcoat:.96,iridescence:.48}),ro=new T(Qi,xt);ro.position.y=.04,he.add(ro);const jo=new E;jo.scale.setScalar(.001),he.add(jo);const Ji=_(fn(.36,.135)),es=_(fn(.27,.11)),yr=O({color:"honeySage",emissive:"meadowGold",emissiveIntensity:.46,roughness:.28,clearcoat:.72,iridescence:.35,side:lo});for(let e=0;e<6;e++){const o=new E;o.rotation.y=e/6*Math.PI*2;const i=new T(Ji,yr);i.rotation.x=.62,o.add(i),jo.add(o)}for(let e=0;e<5;e++){const o=new E;o.rotation.y=e/5*Math.PI*2+.32;const i=new T(es,yr);i.rotation.x=.34,i.position.y=.025,o.add(i),jo.add(o)}const Qo=j("honeySage",.62,.28);Qo.position.y=.13,he.add(Qo),ie("pocket_ch5_recovery_seed","pocket",he),a.narration?.registerCues?.([{id:"ch5_seed_early_whisper",chapterId:$,channel:"whisper",repeatable:!0,minGapMs:2500,durationEstSec:3.2,text:"Turn the wheel past a month first…"}]);let gr=!1,Jo=0,Fe=!1,et=0,Ka=!1,io=0,Xa=0,ot=0,_t=0,Re=0,qa=0,we=!1,xo=0,Ue=0,Ya=!1,Za=0,tt=0,$a=0,so=!1,At=0,ja=!1,Qa=new Set;function te(e){Qa.has(e)||(Qa.add(e),C?.(e))}function Ja(){ja=!0,Fe=!0,a.setGateAvailable?.(To,!0),u?.setGateAvailable?.(To,!0),te("ch5_breath_room")}function _o(){gr||(gr=!0,Bn&&(ka.map=Bn,ka.needsUpdate=!0))}function os(){_o(),Ue=0;const e=n.getHorizon(),o=mn.indexOf(e.key),i=o>=0&&o<mn.length-1?o+1:0,h=mn[i],s=h!=="1h"||we;h==="1h"&&(we=!1),n.setHorizon(h,{persistent:s}),v?.playSfx?.("uiTap",{gain:.65,pitch:.9+i*.1}),te("ch5_horizon")}function wr(e){e.lit?v?.playSfx?.("uiTap",{position:e.group.position,gain:.35}):(e.lit=!0,n.triggerCue(e.cue),v?.playSfx?.("feedbackChime",{position:e.group.position,gain:.65,pitch:.92+e.index*.08})),te("ch5_lanterns");let o=0;for(let i=0;i<X.length;i++)X[i].lit&&o++;o===X.length&&(tt=Math.max(tt,.85),A?.("disc_ch5_four_lanterns"))}function Mr(){return n.getHorizon().hours<pn&&!we?(xo=.85,Ue=2.6,_o(),v?.playSfx?.("touchOrgan",{position:he.position,gain:.55,pitch:.86}),a.rig?.pulseHaptic?.("both",.24,42),a.narration?.play?.("ch5_seed_early_whisper",{position:he.position,force:!1}),!1):(we=!0,xo=0,Ue=0,n.triggerCue("stressorEnds"),v?.playSfx?.("calmWave",{position:he.position,gain:.72}),te("ch5_recovery"),A?.("disc_ch5_recovery_seed"),!0)}function Cr(){n.triggerCue("worryThought"),ot=6.5,_t=0,v?.playSfx?.("ionSpark",{position:no.position,gain:.65}),te("ch5_worry"),A?.("disc_ch5_thought_alone")}function br(){Ya=!0,v?.playSfx?.("calmWave",{position:ge.position,gain:.45}),te("ch5_zebra"),A?.("disc_ch5_zebra")}function ts(){!m?.moveStage||!m?.resetStage||(so?(so=!1,At=0,m.resetStage(x,{duration:2})):(so=!0,At=Rs,W.copy(me.position).add(Gn),m.moveStage(x,{focusLocal:W,magnification:10,duration:3,alignY:"eye"})))}function en(e){Re=1,e.kind==="match"?(Ka=!1,et=5.5,io=0,v?.playSfx?.("feedbackChime",{position:Ge.position,gain:.8}),te("ch5_feedback"),A?.("disc_ch5_feedback_loop")):e.kind==="blunted"&&(Ka=!0,et=4.2,io=0,Xa=1.8,pe.userData?.setState?.("blunted"),pe.userData?.setBloom?.(.25),v?.playSfx?.("dockMismatch",{position:Ge.position,gain:.55,pitch:.72}),te("ch5_worn_brake"),A?.("disc_ch5_worn_brake"),Ja())}function as(){if(u){u.registerReceptor(pe,{id:"rec_grHippo_1",receptorId:"grHippo",chapterId:$,socket:pe.userData?.socket||pe,radius:.42,onDock:en});for(let e=0;e<Po.length;e++){const o=Po[e];o.mesh.position.copy(o.home),u.registerMolecule(o.mesh,{id:o.id,moleculeId:"cortisol",chapterId:$,home:o.home,respawn:!0,enabled:!0,floatAmp:.03})}u.registerTouchable(de,{id:"horizon_wheel",chapterId:$,kind:"device",radius:.26,onTouch:()=>os()}),u.registerGateAnchor(ce,{id:"gate_anchor_t56",chapterId:$,gateId:To,radius:.15}),u.registerTouchable(Ot,{id:"arbor_amygdala",chapterId:$,kind:"region",radius:.72,onTouch:()=>{vo?.trigger&&(W.set(0,1.65,0),Me.set(0,1,0),vo.trigger(W,Me,1)),v?.playSfx?.("touchOrgan",{position:ye.position,gain:.6})}}),u.registerTouchable(Ut,{id:"arbor_pfc",chapterId:$,kind:"region",radius:.78,onTouch:()=>{$a++,v?.playSfx?.("touchOrgan",{position:me.position,gain:.55}),$a>=2&&ts()}}),u.registerTouchable(Kt,{id:"arch_hippocampus",chapterId:$,kind:"region",radius:.62,onTouch:()=>{v?.playSfx?.("touchOrgan",{position:Se.position,gain:.55})}});for(let e=0;e<X.length;e++){const o=X[e];u.registerTouchable(o.group,{id:o.id,chapterId:$,kind:"device",radius:.22,onTouch:()=>wr(o)})}u.registerTouchable(ao,{id:"tide_basin",chapterId:$,kind:"device",radius:.42,onTouch:()=>{v?.playSfx?.("touchOrgan",{position:to,gain:.42}),te("ch5_lanterns")}}),u.registerTouchable(Jt,{id:"pocket_ch5_zebra",chapterId:$,kind:"pocket",radius:.78,onTouch:br}),u.registerTouchable(no,{id:"pocket_ch5_worry_cloud",chapterId:$,kind:"pocket",radius:.45,onTouch:Cr}),u.registerTouchable(he,{id:"pocket_ch5_recovery_seed",chapterId:$,kind:"pocket",radius:.28,onTouch:Mr})}}let at=null;function ns(e){if(e){if(e.type==="horizon")e.key&&e.key!=="1h"&&_o(),e.key==="1y"&&!ja&&te("ch5_horizon");else if(e.type==="cue")e.cueType==="worryThought"?(ot=6.5,_t=0):e.cueType==="stressorEnds"?we=!0:e.cueType==="modulatorOutlet"?X[0].lit=!0:e.cueType==="modulatorSupport"?X[1].lit=!0:e.cueType==="modulatorPredictability"?X[2].lit=!0:e.cueType==="modulatorControl"&&(X[3].lit=!0);else if(e.type==="preset"&&(e.name==="acuteRecovery"||e.name==="baseline")){we=!1;for(let o=0;o<X.length;o++)X[o].lit=!1}}}let P=1;function rs(e,o={}){if(Qa=new Set,ja=!1,so=!1,At=0,$a=0,et=0,ot=0,Re=0,xo=0,Ue=0,Ya=!1,P=1,!o?.fromGate&&(e?.buffering??0)===0){for(let i=0;i<X.length;i++)X[i].lit=!1;we=!1}(c?.setChapterLight??Vs)?.([.42,.8,.36],[-.58,.42,.38]),b?.({background:"velvetUmber",fog:{color:"velvetUmber",density:.024},exposure:1}),v?.setChapterBed?.($,{fadeSec:3}),a.rig?.setDesktopMode?.("orbit",Me.set(0,1.24,-2)),a.rig?.setDesktopPose?.(W.set(0,1.62,.36),Me.set(0,1.24,-2)),fa(a.rig?.isPassthrough?.()),ha=!!Dr(a.scene,a.renderer,"env_cardiac_sanctuary",a.scene?.environment??null),as(),at&&at(),at=n?.subscribe?n.subscribe(ns):null,o?.role!=="incoming"&&te("ch5_arrival")}function Pr(){so&&m?.resetStage&&(so=!1,m.resetStage(x,{duration:.5})),at&&(at(),at=null),u?.unregisterChapter?.($)}function is(e,o,i,h){const s=Number.isFinite(e)?Math.min(Math.max(e,0),.1):0,F=!!a.rig?.isPassthrough?.();F!==Lo&&fa(F),!ha&&!Lo&&z("env_cardiac_sanctuary")&&(ha=!!Dr(a.scene,a.renderer,"env_cardiac_sanctuary",a.scene?.environment??null));const g=.5+.5*Math.sin((i?.breathPhase??0)*Math.PI*2),L=D(i?.allostaticLoad??0),U=D(i?.pfcSpineDensity??.85),V=D(i?.amygdalaArborDensity??.35),Q=D(i?.hippoIntegrity??1),We=D(i?.grSensitivity??1),Sr=D(i?.buffering??0),fs=D(i?.corticoidLoad??.2),na=D(i?.crh??.2),xr=Math.min(Fs,Math.max(.3,i?.amygdalaFiringHz??.6)),_r=D(i?.horizonNorm??0);tt=ke(tt,we?.68:Sr*.62,1.5,s),Ze.uniforms.uTime.value=o,Ze.uniforms.uPatina.value=L,Ze.uniforms.uBreath.value=g,Ze.uniforms.uCalm.value=tt,Ze.uniforms.uAmygIntensity.value=V,Ze.uniforms.uPfcIntensity.value=U,Ze.uniforms.uOpacity.value=P,Mn.uniforms.uOpacity.value=P,De.uniforms.uTime.value=o,De.uniforms.uBreath.value=g,De.uniforms.uPatina.value=L,De.uniforms.uCalm.value=tt,De.uniforms.uOpacity.value=P,Nt?.uniforms?.uOpacity&&(Nt.uniforms.uOpacity.value=(.08+U*.54)*P),Ht?.uniforms?.uOpacity&&(Ht.uniforms.uOpacity.value=(.1+V*1.05)*P);for(let f=0;f<Le;f++){const I=Ma[f];let J=Lt[f]+Math.sin(o*.34+I)*.042*s-L*.045*s;J<.36?J=5.6:J>5.8&&(J=.42),Lt[f]=J,W.set(ya[f]+Math.sin(o*.28+I)*.22,J,ga[f]+Math.cos(o*.24+I*1.3)*.22),Vo.setFromAxisAngle(Ca,I+o*(f%2===0?.16:-.14)),Oo.setScalar(wa[f]*(.92+.12*g)),Bo.compose(W,Vo,Oo),ve.setMatrixAt(f,Bo)}ve.instanceMatrix.needsUpdate=!0,Ae.uniforms?.uOpacity?Ae.uniforms.uOpacity.value=(.68+L*.24)*P:Ae.opacity=(.48+L*.26)*P,ae.setHex(k(t,"honeyGold")),Ce.setHex(k(t,"roseSepia")),Ae.uniforms?.uSecondaryColor?Ae.uniforms.uSecondaryColor.value.copy(ae).lerp(Ce,L):Ae.uniforms?.uColor?Ae.uniforms.uColor.value.copy(ae).lerp(Ce,L):Ae.color&&Ae.color.copy(ae).lerp(Ce,L);const on=D(Math.pow(V,.7)*1.15),Ao=Math.pow(.5+.5*Math.sin(o*xr*Math.PI*2),3),tn=D(.14+V*.66+Ao*(.24+V*.38));fo.setDensity(on),fo.setThickness(D(.16+V*.96)),fo.setPatina(L*.16),fo.setFiring(tn),fo.update(s),Be.setDensity(on),Be.setThickness(D(.2+V*.92)),Be.setPatina(L*.14),Be.setFiring(tn),Be.update(s);const vs=.75+V*.47,ys=ke(ho.scale.x,vs,4,s);ho.scale.setScalar(ys),Pe.uniforms?.uFire&&(Pe.uniforms.uFire.value=tn),Pe.uniforms?.uDensity&&(Pe.uniforms.uDensity.value=on),Pe.uniforms?.uPatina&&(Pe.uniforms.uPatina.value=L*.16),Pe.emissiveIntensity!==void 0&&(Pe.emissiveIntensity=.58+V*.95+Ao*.34),bn.emissiveIntensity=.52+V*1.15+Ao*.34,Vt.material.opacity=(.14+V*.36+Ao*.1)*P,Vt.scale.setScalar(2.1+V*1.5+Ao*.18),Pa.material.opacity=(.18+V*.4+Ao*.1)*P,va.intensity=(1+V*1.95+Ao*.36)*P,qa+=s*xr,qa>=1&&vo?.trigger&&(qa-=1,W.set(Math.sin(o*2.1)*.55,1.45+Math.cos(o*1.7)*.45,Math.cos(o*1.3)*.4),Me.set(0,1,0),vo.trigger(W,Me,.45+V*.72)),vo?.update?.(s);const Ee=D(Math.pow(U,2)),Ke=D(L*1.12),an=D(.03+Ee*.38+g*.08*U);go.setDensity(Ee),go.setThickness(D(.14+U*.84)),go.setPatina(Ke),go.setFiring(an),go.update(s),Ve.setDensity(Ee),Ve.setThickness(D(.16+U*.82)),Ve.setPatina(Ke),Ve.setFiring(an),Ve.update(s);const gs=.78+U*.29,ws=ke(yo.scale.x,gs,4,s);yo.scale.setScalar(ws),se.uniforms?.uDensity&&(se.uniforms.uDensity.value=Ee),se.uniforms?.uPatina&&(se.uniforms.uPatina.value=Ke),se.uniforms?.uFire&&(se.uniforms.uFire.value=an),se.color&&se.emissive&&(se.color.copy(ri).lerp(_n,Ke*.82),se.emissive.copy(ii).lerp(si,Ke*.88),se.emissiveIntensity=.14+Ee*.78+g*.08*U),Fr.copy(An).lerp(ni,Ke);for(let f=0;f<Sa.length;f++)Sa[f].uniforms.uSomaGlowColor.value.copy(Fr);ae.setHex(k(t,"peachOchre")),Ce.setHex(k(t,"umberMid")),Ft.color.copy(ae).lerp(Ce,Ke*.85),ae.setHex(k(t,"honeyGold")),Ce.setHex(k(t,"roseSepia")),Ft.emissive.copy(ae).lerp(Ce,Ke*.9),Ft.emissiveIntensity=.1+Ee*.74+g*.08*U,Dt.color.copy(ae).lerp(Ce,Ke*.82),Rt.material.opacity=(.03+Ee*.2+g*.03*U)*P,Rt.scale.setScalar(2.2+U*1.18),xa.material.opacity=(.04+Ee*.24)*P,Dt.intensity=(.28+U*1.38)*P,_a.material.opacity=(.14+Ee*.48+g*.1)*P,so&&(At-=s,At<=0&&m?.resetStage&&(so=!1,m.resetStage(x,{duration:2})));const Ms=D((1-Q)*1.15);re.uniforms?.uTime&&(re.uniforms.uTime.value=o),re.uniforms?.uFray&&(re.uniforms.uFray.value=Ms),re.uniforms?.uPatina&&(re.uniforms.uPatina.value=L*.85),re.uniforms?.uBreath&&(re.uniforms.uBreath.value=g),re.uniforms?.uOpacity&&(re.uniforms.uOpacity.value=(.72+Q*.28)*P),ft?(ft.setIntensity((.45+Q*.55)*P),ft.update(s)):vt&&(vt.opacity=(.45+Q*.45)*P,vt.emissiveIntensity=.18+Q*.38);const Ar=D((1-Q)*1.55)*P;Et.uniforms?.uOpacity?Et.uniforms.uOpacity.value=Ar:Et.opacity=Ar;const Gr=yt.getAttribute("position");for(let f=0;f<Mo;f++){const I=f*3,J=(1-Q)*.45;Gr.array[I+1]=Co[I+1]+Math.sin(o*.9+f)*.08*J-J*.35}Gr.needsUpdate=!0;let ra=99;Ge.getWorldPosition(W);for(let f=0;f<Po.length;f++){Po[f].mesh.getWorldPosition(Me);const I=Me.distanceTo(W);I<ra&&(ra=I)}ra<.62?Re=Math.max(Re,1-ra/.62):Re=ke(Re,0,2.5,s),gt.uniforms.uTime.value=o,gt.uniforms.uRipple.value=Re,gt.uniforms.uPatina.value=L,gt.uniforms.uOpacity.value=P,je&&(je.setColor(We<.6?"roseSepia":"honeyGold"),je.setIntensity((.45+We*.65+Re*.45)*P),je.update(s)),Aa.material.opacity=(.14+We*.22+Re*.18)*P,u||pe.userData?.update?.(s);const Cs=.4+na*.85+g*.08;if(wt&&(wt.setIntensity((.55+na*.85)*P),wt.update(s)),Ta.scale.setScalar(2+na*1.55+g*.2),Ta.material.opacity=(.24+na*.4)*P,Ga.emissiveIntensity!==void 0&&(Ga.emissiveIntensity=Cs*.65),et>0)if(et=Math.max(0,et-s),!Ka)io=(io+s*.72)%1,bo?.setHead?.(io),bo?.setIntensity?.(1.38*P),Qe&&(Qe.material.opacity=.92*P);else{io=Math.min(.42,(io+s*.55)%.48),bo?.setHead?.(io);const f=Math.sin(o*18)>.1?.45:.12;bo?.setIntensity?.(f*P),Qe&&(Qe.material.opacity=f*.75*P),Xa-=s,Xa>0&&Mt?.trigger&&Math.random()<s*4&&(Ia.getPoint(.28+Math.random()*.12,Vr),Or.set(0,-1,0),Mt.trigger(Vr,Or,.55))}else bo?.setIntensity?.((.18+We*.2)*P),Qe&&(Qe.material.opacity=(.18+We*.18)*P);Mt?.update?.(s);let Gt=0;if(Ue>0){Ue=Math.max(0,Ue-s);const f=Ue/2.6;Gt=(.5+.5*Math.sin(o*6.5))*f}const bs=oo+_r*(za-oo);Jo=ke(Jo,bs,8,s),Ko.position.set(Math.cos(Jo)*Z,Math.sin(Jo)*Z,.026),Ko.rotation.z=Jo+Math.PI,Ko.scale.setScalar(1+Gt*.24),Xt.rotation.z=Math.sin(o*.24)*.024,Ct.emissiveIntensity=.28+Gt*.72,Un.material.opacity=(.42+g*.2+Gt*.36)*P,Wo&&(Wo.setIntensity((.55+g*.25+Gt*.95)*P),Wo.update(s)),Fe=u?.isGateAvailable?.(To)??Fe,Yt.rotation.y+=s*(Fe?.85:.26),Yt.rotation.x=Math.sin(o*.42)*.14,Xn.rotation.y-=s*1.1,Kn.emissiveIntensity=Fe?.72+g*.38:.24+g*.1,Ha.material.opacity=(Fe?.44+g*.22:.16)*P,Ha.scale.setScalar(Fe?.42+g*.1:.28),bt&&(bt.setIntensity((Fe?.95+g*.35:.42)*P),bt.update(s));const Ps=Math.min(.45,.6*(1-Sr)*(.4+fs));Pt.uniforms.uTime.value=o,Pt.uniforms.uCrestHeight.value=Ps,Pt.uniforms.uOpacity.value=P;for(let f=0;f<X.length;f++){const I=X[f];I.litBlend=ke(I.litBlend,I.lit?1:0,4.5,s),I.flameMat.emissiveIntensity=.38+I.litBlend*1.48+(I.lit?g*.26:0),I.flameMat.opacity=(.7+I.litBlend*.3)*P,I.flame.rotation.y+=s*(.6+I.litBlend*.9),I.glassMat.emissiveIntensity=.14+I.litBlend*.38,I.glassMat.opacity=(.22+I.litBlend*.16)*P,I.frameMat.emissiveIntensity=.08+I.litBlend*.24,I.halo.material.opacity=(.12+I.litBlend*(.4+g*.12))*P;const J=I.group.position;for(let xe=0;xe<qo;xe++){const Go=f*qo+xe,nt=o*(.48+xe*.11+I.litBlend*.24)+xe/qo*Math.PI*2+f*1.3,rn=.11+I.litBlend*.1+xe%2*.035,ca=.16+I.litBlend*(.12+xe*.045)+Math.sin(o*1.3+Go)*.032;W.set(J.x+Math.cos(nt)*rn,J.y+ca,J.z+Math.sin(nt)*rn),Vo.setFromAxisAngle(Ca,nt+o*.3);const Tt=(.48+I.litBlend*.68)*(.85+.18*Math.sin(o*1.6+Go));Oo.setScalar(Tt),Bo.compose(W,Vo,Oo),Te.setMatrixAt(Go,Bo)}}Te.instanceMatrix.needsUpdate=!0,$t.uniforms?.uOpacity?$t.uniforms.uOpacity.value=P:$t.opacity=.68*P,Pt.uniforms.uLanternLit.value.set(X[0].litBlend,X[1].litBlend,X[2].litBlend,X[3].litBlend);const nn=.5+.5*Math.sin(o*.22);Qt.position.x=-.45-nn*.48,Qt.position.z=-.68-nn*.35,rr.opacity=(.12+(1-nn)*.32)*P,nr.emissiveIntensity=.62+g*.18,Va.material.opacity=(.3+g*.16)*P;const ia=Yo.getAttribute("position"),Tr=Yo.getAttribute("aAlpha");for(let f=0;f<So;f++){const I=(f/So+o*.055)%1;ir.getPoint(I,W),ia.array[f*3]=W.x+Math.sin(o*.9+f*1.4)*.04,ia.array[f*3+1]=W.y+Math.cos(o*.75+f*1.1)*.05,ia.array[f*3+2]=W.z;const J=Math.sin(I*Math.PI);Tr.array[f]=J*(.55+.45*Math.sin(o*1.8-f*.8))}ia.needsUpdate=!0,Tr.needsUpdate=!0;const Ir=Ya?.18:.52;oa.uniforms?.uOpacity?oa.uniforms.uOpacity.value=Ir*P:oa.opacity=Ir*P,Zo.rotation.y+=s*.16,mr.rotation.y-=s*.22,dr.rotation.y+=s*.28,Zo.position.y=Math.sin(o*.85)*.048,ot>0?(ot=Math.max(0,ot-s),_t=(_t+s*1.05)%1,Ea.material.opacity=(.6+Math.sin(o*8)*.12)*P,Ra.emissiveIntensity=1.45,Oe?.mesh&&(Oe.mesh.visible=!0,Oe.setHead?.(_t),Oe.setIntensity?.(1.4*P)),$o&&($o.material.opacity=.85*P)):(Ea.material.opacity=(.2+D(i?.worry??0)*.38)*P,Ra.emissiveIntensity=.72+D(i?.worry??0)*.55,Oe?.mesh&&(Oe.mesh.visible=!1),$o&&($o.material.opacity=0)),Za=ke(Za,we?1:.001,2.2,s),jo.scale.setScalar(Za),jo.rotation.y+=s*.12;const kr=(i?.horizonHours??1)>=pn;if(xo>0){xo=Math.max(0,xo-s);const f=xo/.85;ro.rotation.z=Math.sin(o*32)*.16*f,ro.rotation.x=Math.cos(o*27)*.1*f,ae.setHex(k(t,"honeySage")),Ce.setHex(k(t,"emberAmber")),xt.emissive.copy(ae).lerp(Ce,f),xt.emissiveIntensity=.42+f*.95,Qo.material.color.copy(ae).lerp(Ce,f),Qo.material.opacity=(.22+f*.48)*P}else ro.rotation.z=ke(ro.rotation.z,0,10,s),ro.rotation.x=ke(ro.rotation.x,0,10,s),xt.emissive.setHex(k(t,"honeySage")),xt.emissiveIntensity=we?.92:kr?.58+g*.35:.26,Qo.material.color.setHex(k(t,"honeySage")),Qo.material.opacity=(we?.56:kr?.4:.16)*P;if(!u)for(let f=0;f<Po.length;f++)Po[f].mesh.userData?.update?.(s);const sa=h?.pointers;if(sa&&sa.length>0&&de.parent){de.getWorldPosition(W);for(let f=0;f<sa.length;f++){const I=sa[f];if(!I||!I.pinch||I.type==="mouse")continue;const J=u?.getHeld?.();if(J&&J[I.id]!=null||(Me.copy(I.grip),Me.y>W.y+.28))continue;const xe=Me.x-W.x,Go=Me.z-W.z,nt=Math.sqrt(xe*xe+Go*Go);if(nt>.2&&nt<.6){_o(),Ue=0;const ca=(Math.atan2(-Go,xe)-oo)/(za-oo);if(ca<-.14&&Fe&&G)G(To);else{const Tt=D(ca);Math.abs(Tt-_r)>.015&&(n?.setHorizon?.(Tt,{persistent:Tt>.02||we}),te("ch5_horizon"))}break}}}}function ss(e,o,i,h){const s=Number.isFinite(e)?Math.min(Math.max(e,0),.1):0,F=Number.isFinite(o)?o:0;try{is(s,F,i,h)}catch(g){Do("update_err","Error inside chapter update loop:",g)}}function cs(){return kt}function ls(e,o){return e==="out"&&o===To?{stageRoot:x,point:new r(0,1.59,-.96),anchorObject:ce,radius:.22,alignY:"eye"}:{stageRoot:x,point:new r(0,1.6,0),radius:1.5,alignY:"eye"}}function us(){return{onEnter:"acuteRecovery",available:["acuteRecovery","chronic1m","chronic1y","baseline"]}}function ms(e){switch(e){case"ch5_arrival":return te("ch5_arrival"),!0;case"ch5_feedback":{_o(),n?.setHorizon?.("1h",{persistent:!1});const o=u?.simulateDock?.("cortisol","grHippo");return(!o||o.kind==="cooldown")&&en({kind:"match"}),te("ch5_feedback"),!0}case"ch5_horizon":return _o(),n?.setHorizon?.("1y",{persistent:!0}),te("ch5_horizon"),!0;case"ch5_worn_brake":{_o(),n?.setHorizon?.("1y",{persistent:!0});const o=u?.simulateDock?.("cortisol","grHippo");return(!o||o.kind==="cooldown")&&en({kind:"blunted"}),te("ch5_worn_brake"),Ja(),!0}case"ch5_zebra":return br(),!0;case"ch5_worry":return Cr(),!0;case"ch5_recovery":return(n?.getHorizon?.()?.hours??1)<pn&&n?.setHorizon?.("1m",{persistent:!0}),Mr(),!0;case"ch5_lanterns":for(let o=0;o<X.length;o++)wr(X[o]);return!0;case"ch5_breath_room":return Ja(),!0;default:return!1}}function ps(e,o,i,h){if(P=D(h),e===To&&i==="outgoing"){const s=Ns.lerp(Jo,oo-.38,D(o));Ko.position.set(Math.cos(s)*Z,Math.sin(s)*Z,.026),Xt.rotation.z=-o*Math.PI*3,Yt.rotation.y-=.08}ve.visible=h>.35,Te.visible=h>.35}function ds(){return{drawCallsEstimate:81,instanceCounts:{motes:Le,lanternWoodsprites:er,frayPoints:Mo,detentBeads:6,amygdalaSpines:Math.round(2770*H),pfcSpines:Math.round(3230*H)},spatialCheck:{wheelCenter:[de.position.x,de.position.y,de.position.z],knotCenter:[ce.position.x,ce.position.y,ce.position.z],verticalSeparation:Number((ce.position.y-de.position.y).toFixed(3)),sumRadii:Number((.26+.15).toFixed(3))}}}function hs(){Pr();for(let e=0;e<ue.length;e++){const o=ue[e];if(!(!o||o.userData?.__sharedAssetGeometry||o.userData?.__sharedAssetTexture))try{o.dispose?.()}catch(i){Do("dispose_err","Error disposing resource:",i)}}ue.length=0}return{id:$,index:Os,title:oe,group:ne,stages:{[Br]:x},enter:rs,update:ss,exit:Pr,getInteractables:cs,getShrinkAnchor:ls,getStatePresets:us,triggerBeat:ms,onGateProgress:ps,getDebugInfo:ds,dispose:hs}}export{a0 as createChapter,a0 as default};
