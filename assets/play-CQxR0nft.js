const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./district-B42OjwBd.js","./cityFile-C5EGFYQZ.js","./rides-C9anXE0x.js","./townParts-DldSxzbh.js","./town-Bn-M2f16.js","./pokhara-Cb1q55im.js"])))=>i.map(i=>d[i]);
import{_ as g,a as w,c as ne,d as ae,f as i,g as a,h as o,i as s,l as c,m as l,n as u,p as d,r as f,s as p,v as m}from"./rides-C9anXE0x.js";import{$ as h,$r as e,$t as _,A as v,Ar as y,At as b,B as x,Br as S,Bt as C,Ct as ee,D as t,Dn as te,Dr as T,Dt as E,E as n,En as D,Er as O,Et as k,F as A,Fr as re,Ft as ie,G as r,Gr as oe,Gt as j,H as se,Hr as ce,Ht as le,I as M,Ir as ue,J as de,Jr as fe,Jt as pe,K as me,Kr as he,Kt as ge,L as _e,Lr as et,Lt as N,M as tt,Mr as nt,Mt as rt,N as it,Nr as at,Nt as ot,Or as st,Ot as ct,P as lt,Pt as ut,Q as P,Qr as dt,Qt as ft,R as pt,Rr as mt,Rt as ht,Sn as gt,St as _t,Tr as en,Tt as tn,U as nn,Ur as rn,V as an,Vr as on,Vt as F,W as sn,Wr as cn,Wt as ln,X as I,Xr as un,Xt as L,Y as R,Yn as dn,Yr as fn,Yt as oa,Z as mn,Zr as hn,Zt as gn,_ as _n,_n as er,_r as tr,_t as nr,a as z,an as rr,ar as ir,at as ar,bn as or,br as sr,bt as cr,cn as lr,cr as ao,ct as dr,d as fr,dn as pr,dr as mr,dt as hr,ei as ii,en as B,et as _r,fn as ei,ft as ti,g as ni,gn as ri,gr,gt as ai,hn as oi,ht as si,in as ci,ir as li,j as ui,jr as di,jt as fi,k as pi,kr as mi,kt as hi,l as gi,ln as _i,lr as ea,mn as ta,mt as V,ni as na,nn as H,on as ra,or as ia,ot as aa,pn,pt as sa,q as ca,qr as la,qt as ua,r as da,rn as fa,rr as pa,rt as ma,s as ha,sn as ga,st as _a,t as eo,ti as to,tn as no,tt as ro,un as io,ur,ut as oo,v as so,vn as co,vr as lo,vt as uo,wr as fo,wt as po,xr as mo,xt as ho,yn as go,yr as _o,yt as es,z as ts,zr as ns,zt as rs}from"./cityFile-C5EGFYQZ.js";import{a as is,i as as,n as os,r as ss,t as cs}from"./SaveManager-C8LLA9C2.js";import{a as ls,c as us,i as ds,l as fs,n as ps,o as ms,r as hs,s as gs,u as _s}from"./device-Bi34XIWe.js";import{t as ec}from"./pokhara-Cb1q55im.js";import{t as tc}from"./preload-helper-DVGy2Y_0.js";function nc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function rc(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ic=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new es(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new aa(5,5,5),i=new _o({name:`CubemapFromEquirect`,uniforms:oe(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=pe),new nr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ac=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nr(1,10,null),this._boxMesh=new H(new aa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=lc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oc(e,t,n){return new ic(e,{minFilter:oa,generateMipmaps:t,type:ht,colorSpace:gn,depthBuffer:n})}function sc(e,t,n){return new _o({name:e,uniforms:t,vertexShader:U.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function cc(e){return sc(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function lc(e){return sc(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var uc=256,dc=256,fc=512,pc=class{constructor(e){this._cubeMapGenerator=new ac(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(fn(6/i),16),uc),o=Math.min(2*a,dc),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=oc(a,!1,!1),n.texture.minFilter=pe);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sc(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fn(n),dc),fc);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},W={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new ns(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new ns(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},mc={basic:{uniforms:e([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:e([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:e([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:e([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:e([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new V(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:e([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:e([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:e([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:e([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:e([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:e([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distance:{uniforms:e([W.common,W.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distance_vert,fragmentShader:U.distance_frag},shadow:{uniforms:e([W.lights,W.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};mc.physical={uniforms:e([mc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new ns(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new ns},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new ns},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var hc={r:0,b:0,g:0},gc=new no,_c=new B;_c.set(-1,0,0,0,1,0,0,0,1);function el(e,t,n,r,i,a){let o=new V(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new pc(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(hc,hn(e)),n.buffers.color.setClear(hc.r,hc.g,hc.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new aa(1,1,1),new _o({name:`BackgroundCubeMaterial`,uniforms:oe(mc.backgroundCube.uniforms),vertexShader:mc.backgroundCube.vertexShader,fragmentShader:mc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_c),l.material.toneMapped=si.getTransfer(i.colorSpace)!==tr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new er(2,2),new _o({name:`BackgroundMaterial`,uniforms:oe(mc.background.uniforms),vertexShader:mc.background.vertexShader,fragmentShader:mc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=si.getTransfer(i.colorSpace)!==tr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function tl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function nl(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rl(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(to(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&to(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&to(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function il(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ri,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var al=256,ol=3,sl=20,cl=256,ll=16,ul=3,dl=new S,fl=new V,pl=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fl));let h=new nr(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(al,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?al:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=oc(e,!1,!1),n=Math.log2(e)-ol;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oc(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cl}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=sc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ll}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ll);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ul)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(cl*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sl}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ml(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new pl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new pl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new ic(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&na(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?mi:st)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _l(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function eu(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:fe(`WebGLInfo: Unknown draw mode:`,r)}}}}function tu(e,t,n){let r=new WeakMap,i=new on;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new _t(h,p,m,u);g.type=rt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new ns(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function nu(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ru={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function iu(e,t,n,r,i,a){let o=new rn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new dr;u.setAttribute(`position`,new fi([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new fi([0,2,0,0,2,0],2));let d=new ir({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new ta(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new rn(t,n,{type:ht,depthBuffer:!1,stencilBuffer:!1}),c=new rn(t,n,{type:ht,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new k(t,n),a===!0&&(l.format=tn,l.type=at)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},si.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ru[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var au=new en,ou=new k(1,1),su=new uo(1),cu=new _t,lu=new ho,uu=new es,du=[],fu=[],pu=new Float32Array(16),mu=new Float32Array(9),hu=new Float32Array(4);function gu(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=du[i];if(a===void 0&&(a=new Float32Array(i),du[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _u(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ed(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function td(e,t){let n=fu[t];n===void 0&&(n=new Int32Array(t),fu[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function nd(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_u(n,t))return;e.uniform2fv(this.addr,t),ed(n,t)}}function id(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_u(n,t))return;e.uniform3fv(this.addr,t),ed(n,t)}}function ad(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_u(n,t))return;e.uniform4fv(this.addr,t),ed(n,t)}}function od(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_u(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ed(n,t)}else{if(_u(n,r))return;hu.set(r),e.uniformMatrix2fv(this.addr,!1,hu),ed(n,r)}}function sd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_u(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ed(n,t)}else{if(_u(n,r))return;mu.set(r),e.uniformMatrix3fv(this.addr,!1,mu),ed(n,r)}}function cd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_u(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ed(n,t)}else{if(_u(n,r))return;pu.set(r),e.uniformMatrix4fv(this.addr,!1,pu),ed(n,r)}}function ld(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ud(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_u(n,t))return;e.uniform2iv(this.addr,t),ed(n,t)}}function dd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_u(n,t))return;e.uniform3iv(this.addr,t),ed(n,t)}}function fd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_u(n,t))return;e.uniform4iv(this.addr,t),ed(n,t)}}function pd(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function md(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_u(n,t))return;e.uniform2uiv(this.addr,t),ed(n,t)}}function hd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_u(n,t))return;e.uniform3uiv(this.addr,t),ed(n,t)}}function gd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_u(n,t))return;e.uniform4uiv(this.addr,t),ed(n,t)}}function _d(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ef(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_d(ou):au,n.setTexture2D(t||a,i)}function tf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||lu,i)}function nf(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_d(su):uu,n.setTextureCube(t||a,i)}function rf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cu,i)}function af(e,t){e.uniform1fv(this.addr,t)}function of(e,t){let n=gu(t,this.size,2);e.uniform2fv(this.addr,n)}function sf(e,t){let n=gu(t,this.size,3);e.uniform3fv(this.addr,n)}function cf(e,t){let n=gu(t,this.size,4);e.uniform4fv(this.addr,n)}function lf(e,t){let n=gu(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function uf(e,t){let n=gu(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function df(e,t){let n=gu(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ff(e,t){e.uniform1iv(this.addr,t)}function pf(e,t){e.uniform2iv(this.addr,t)}function mf(e,t){e.uniform3iv(this.addr,t)}function hf(e,t){e.uniform4iv(this.addr,t)}function gf(e,t){e.uniform1uiv(this.addr,t)}function _f(e,t){e.uniform2uiv(this.addr,t)}function ep(e,t){e.uniform3uiv(this.addr,t)}function tp(e,t){e.uniform4uiv(this.addr,t)}function np(e,t,n){let r=this.cache,i=t.length,a=td(n,i),o;_u(r,a)||(e.uniform1iv(this.addr,a),ed(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_d(ou):au;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function rp(e,t,n){let r=this.cache,i=t.length,a=td(n,i);_u(r,a)||(e.uniform1iv(this.addr,a),ed(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||lu,a[e])}function ip(e,t,n){let r=this.cache,i=t.length,a=td(n,i),o;_u(r,a)||(e.uniform1iv(this.addr,a),ed(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_d(su):uu;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ap(e,t,n){let r=this.cache,i=t.length,a=td(n,i);_u(r,a)||(e.uniform1iv(this.addr,a),ed(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cu,a[e])}var op=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return nd;case 35664:return rd;case 35665:return id;case 35666:return ad;case 35674:return od;case 35675:return sd;case 35676:return cd;case 5124:case 35670:return ld;case 35667:case 35671:return ud;case 35668:case 35672:return dd;case 35669:case 35673:return fd;case 5125:return pd;case 36294:return md;case 36295:return hd;case 36296:return gd;case 35678:case 36198:case 36298:case 36306:case 35682:return ef;case 35679:case 36299:case 36307:return tf;case 35680:case 36300:case 36308:case 36293:return nf;case 36289:case 36303:case 36311:case 36292:return rf}}(t.type)}},sp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return af;case 35664:return of;case 35665:return sf;case 35666:return cf;case 35674:return lf;case 35675:return uf;case 35676:return df;case 5124:case 35670:return ff;case 35667:case 35671:return pf;case 35668:case 35672:return mf;case 35669:case 35673:return hf;case 5125:return gf;case 36294:return _f;case 36295:return ep;case 36296:return tp;case 35678:case 36198:case 36298:case 36306:case 35682:return np;case 35679:case 36299:case 36307:return rp;case 35680:case 36300:case 36308:case 36293:return ip;case 36289:case 36303:case 36311:case 36292:return ap}}(t.type)}},cp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},lp=/(\w+)(\])?(\[|\.)?/g;function up(e,t){e.seq.push(t),e.map[t.id]=t}function dp(e,t,n){let r=e.name,i=r.length;for(lp.lastIndex=0;;){let a=lp.exec(r),o=lp.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){up(n,l===void 0?new op(s,e,t):new sp(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new cp(s),up(n,e)),n=e}}}var fp=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);dp(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function pp(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var mp=37297,hp=0,gp=new B;function _p(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var em={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},tm=new S;function nm(e){return e!==``}function rm(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function im(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var am=/^[ \t]*#include +<([\w\d./]+)>/gm;function om(e){return e.replace(am,sm)}function sm(e,t){let n=U[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return om(n)}var cm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(e){return e.replace(cm,um)}function um(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function dm(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var fm={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},pm={302:`ENVMAP_MODE_REFRACTION`},mm={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hm(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return fm[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:pm[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:mm[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(nm).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(nm).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(nm).join(`
`)).length>0&&(g+=`
`)):(h=[dm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(nm).join(`
`),g=[dm(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=em[t];return n===void 0?(to(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,function(e,t){let n=function(e){si._getMatrix(gp,si.workingColorSpace,e);let t=`mat3( ${gp.elements.map(e=>e.toFixed(4))} )`;switch(si.getTransfer(e)){case ft:return[t,`LinearTransferOETF`];case tr:return[t,`sRGBTransferOETF`];default:return to(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(si.getLuminanceCoefficients(tm),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${tm.x.toFixed(4)}, ${tm.y.toFixed(4)}, ${tm.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(nm).join(`
`)),o=om(o),o=rm(o,n),o=im(o,n),s=om(s),s=rm(s,n),s=im(s,n),o=lm(o),s=lm(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=pp(i,i.VERTEX_SHADER,v),x=pp(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=_p(i,b,`vertex`),n=_p(i,x,`fragment`);fe(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):to(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new fp(i,m),ee=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let ee;this.getAttributes=function(){return ee===void 0&&S(this),ee};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(m,mp)),w},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=hp++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var gm=0,_m=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eh(e),t.set(e,n)),n}},eh=class{constructor(e){this.id=gm++,this.code=e,this.usedTimes=0}};function th(e,t,n,r,i,a){let o=new j,s=new _m,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&to(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let ee=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,w=ee===void 0?0:ee.length,te=0,T,E,ne,D;if(v.morphAttributes.position!==void 0&&(te=1),v.morphAttributes.normal!==void 0&&(te=2),v.morphAttributes.color!==void 0&&(te=3),S){let e=mc[S];T=e.vertexShader,E=e.fragmentShader}else{T=i.vertexShader,E=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ne=e.id,D=t.id}let O=e.getRenderTarget(),k=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,re=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,j=oe&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,M=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,et=i.retroreflectivity>0,N=i.iridescence>0,tt=i.sheen>0,nt=i.transmission>0,rt=me&&!!i.anisotropyMap,it=he&&!!i.clearcoatMap,at=he&&!!i.clearcoatNormalMap,ot=he&&!!i.clearcoatRoughnessMap,st=ge&&!!i.diffuseRoughnessMap,ct=N&&!!i.iridescenceMap,lt=N&&!!i.iridescenceThicknessMap,ut=tt&&!!i.sheenColorMap,P=tt&&!!i.sheenRoughnessMap,dt=!!i.specularMap,ft=!!i.specularColorMap,pt=!!i.specularIntensityMap,mt=nt&&!!i.transmissionMap,ht=nt&&!!i.thicknessMap,gt=!!i.gradientMap,_t=!!i.alphaMap,en=i.alphaTest>0,tn=!!i.alphaHash,nn=!!i.extensions,rn=0;i.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(rn=e.toneMapping);let an=j?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,on={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:T,fragmentShader:E,defines:i.defines,customVertexShaderID:ne,customFragmentShaderID:D,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:re,batchingColor:re&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:O===null?e.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:si.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:j,envMapMaxLod:j?an.length-1:null,envMapSize:j?an[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:M,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:M&&i.normalMapType===1,normalMapTangentSpace:M&&i.normalMapType===0,packedNormalMap:M&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:rt,clearcoat:he,clearcoatMap:it,clearcoatNormalMap:at,clearcoatRoughnessMap:ot,diffuseRoughness:ge,diffuseRoughnessMap:st,dispersion:_e,retroreflection:et,iridescence:N,iridescenceMap:ct,iridescenceThicknessMap:lt,sheen:tt,sheenColorMap:ut,sheenRoughnessMap:P,specularMap:dt,specularColorMap:ft,specularIntensityMap:pt,transmission:nt,transmissionMap:mt,thicknessMap:ht,gradientMap:gt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:_t,alphaTest:en,alphaHash:tn,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:M&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:rt&&p(i.anisotropyMap.channel),clearcoatMapUv:it&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:at&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:P&&p(i.sheenRoughnessMap.channel),specularMapUv:dt&&p(i.specularMap.channel),specularColorMapUv:ft&&p(i.specularColorMap.channel),specularIntensityMapUv:pt&&p(i.specularIntensityMap.channel),transmissionMapUv:mt&&p(i.transmissionMap.channel),thicknessMapUv:ht&&p(i.thicknessMap.channel),alphaMapUv:_t&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(M||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||_t),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&M===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:te,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:rn,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&si.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&si.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nn&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nn&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return on.vertexUv1s=c.has(1),on.vertexUv2s=c.has(2),on.vertexUv3s=c.has(3),c.clear(),on},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=mc[t];n=y.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new hm(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function nh(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function rh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ih(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ah(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||rh),r.length>1&&r.sort(t||ih),i.length>1&&i.sort(t||ih)}}}function oh(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ah,e.set(t,[i])):n>=r.length?(i=new ah,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function sh(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new S,color:new V};break;case`SpotLight`:n={position:new S,direction:new S,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new S,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new S,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new S,halfWidth:new S,halfHeight:new S}}return e[t.id]=n,n}}}var ch=0;function lh(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function uh(e){let t=new sh,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ns};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ns,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new S,a=new no,o=new no;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(lh);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,ee=x.distance,w=null;if(x.shadow&&x.shadow.map&&(w=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=w;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=w,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=ee,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=w,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=w,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ch++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function dh(e){let t=new uh(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function fh(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new dh(e),t.set(n,[a])):r>=i.length?(a=new dh(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var ph=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mh=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hh=[new S(1,0,0),new S(-1,0,0),new S(0,1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1)],gh=[new S(0,-1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1),new S(0,-1,0),new S(0,-1,0)],_h=new no,eg=new S,tg=new S;function ng(e,t,n){let r=new ut,i=new ns,a=new ns,o=new on,s=new ci,c=new rr,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new _o({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ns},radius:{value:4}},vertexShader:ph,fragmentShader:mh}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new dr;m.setAttribute(`position`,new _a(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new H(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(to(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){to(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){to(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new rn(i.x,i.y,{format:pa,type:ht,minFilter:pe,magFilter:pe,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new k(i.x,i.y,rt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=po,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_i,d.map.depthTexture.magFilter=_i}else l.isPointLight?(d.map=new ic(i.x),d.map.depthTexture=new uo(i.x,re)):(d.map=new rn(i.x,i.y),d.map.depthTexture=new k(i.x,i.y,re)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=po,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=pe,d.map.depthTexture.magFilter=pe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_i,d.map.depthTexture.magFilter=_i);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),eg.setFromMatrixPosition(l.matrixWorld),e.position.copy(eg),tg.copy(e.position),tg.add(hh[t]),e.up.copy(gh[t]),e.lookAt(tg),e.updateMatrixWorld(),n.makeTranslation(-eg.x,-eg.y,-eg.z),_h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(_h,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new rn(i.x,i.y,{format:pa,type:ht}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function rg(e,t){let n=new function(){let t=!1,n=new on,r=null,i=new on(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):M(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ur[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):M(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,ee=null,w=null,te=null,T=null,E=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,k=e.getParameter(e.VERSION);k.indexOf(`WebGL`)===-1?k.indexOf(`OpenGL ES`)!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=O>=2):(O=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=O>=1);let A=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new on().fromArray(ie),j=new on().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function M(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(M(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:fe(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:fe(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:fe(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:fe(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function he(t){t===0?M(e.CULL_FACE):(le(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(T!==n||E!==i)&&(T=n,E=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):M(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:M,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?M(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):M(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==te&&(D&&e.lineWidth(t),te=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):M(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ne-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ne-1:A);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=re[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){fe(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){fe(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){j.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),j.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,re={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new V(0,0,0),S=0,C=!1,ee=null,w=null,te=null,T=null,E=null,oe.set(0,0,e.canvas.width,e.canvas.height),j.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ig(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ns,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):la(`canvas`)}function v(e,t,n){let r=1,i=N(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),to(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&to(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];to(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||to(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ft:si.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,to(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function w(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function T(e){ne(e.target)}function E(e){D(e.target)}function ne(e){e.removeEventListener(`dispose`,T),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&O(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function D(t){t.removeEventListener(`dispose`,E),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function O(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let k=0;function A(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)to(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)to(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=si.getPrimaries(si.workingColorSpace),r=o.colorSpace===``?null:si.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=et(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,te=u.__version===void 0||c===!0,T=l.dataReady,E=ee(o,h),ne;if(j(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===tn,o.type),te){if(w)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){w&&te&&n.texStorage2D(e.TEXTURE_CUBE_MAP,E,x,h.width,h.height);for(let t=0;t<6;t++){ne=m[t].mipmaps;for(let r=0;r<ne.length;r++){let i=ne[r];o.format===1023?w?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?to(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(ne=o.mipmaps,w&&te){ne.length>0&&E++;let t=N(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,E,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<ne.length;r++){let i=ne[r].image[t].image;w?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{w?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<ne.length;r++){let i=ne[r];w?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ie={[ea]:e.REPEAT,[sa]:e.CLAMP_TO_EDGE,[lr]:e.MIRRORED_REPEAT},ae={[_i]:e.NEAREST,[pr]:e.NEAREST_MIPMAP_NEAREST,[io]:e.NEAREST_MIPMAP_LINEAR,[pe]:e.LINEAR,[L]:e.LINEAR_MIPMAP_NEAREST,[oa]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function j(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&na(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_i,s=s!==1003&&s!==1006&&a.mipmaps.length>0?pr:_i),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,T),w(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&O(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=si.getPrimaries(si.workingColorSpace),r=o.colorSpace===``?null:si.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=et(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);j(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,te=u.dataReady,T=ee(o,r);if(o.isDepthTexture)h=C(o.format===tn,o.type),w&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&w&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?te&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(w&&n.texStorage2D(e.TEXTURE_2D,T,h,r.width,r.height),te&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(te){if(o.layerUpdates.size>0){let r=un(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else to(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?te&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&w&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?te&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?to(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?te&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,r.width,r.height,r.depth),te){if(o.layerUpdates.size>0){let t=un(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(w&&n.texStorage3D(e.TEXTURE_3D,T,h,r.width,r.height,r.depth),te&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(w){if(x)n.texStorage2D(e.TEXTURE_2D,T,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<T;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(w||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&w){let t=N(_[0]);n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?te&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(w){let t=N(r);n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height)}te&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function M(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ge(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);_e(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):A(i.depthTexture,0);let u=c.__webglTexture,d=ge(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)_e(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[];function ge(e){return Math.min(i.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function et(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(si.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&to(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):fe(`WebGLTextures: Unsupported texture color space:`,n)),t}function N(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=k;return e>=i.maxTextures&&to(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),k+=1,e},this.resetTextureUnits=function(){k=0},this.getTextureUnits=function(){return k},this.setTextureUnits=function(e){k=e},this.setTexture2D=A,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&M(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,E),w(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&_e(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),j(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)M(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else M(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),j(c,a),M(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),j(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)M(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else M(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(he.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&he.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=M,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?D(t):ne(t))}m.clear(),d.clear()}}function ag(e,t){return{convert:function(n,r=``){let i,a=si.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _o({vertexShader:og,fragmentShader:sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lg=class extends ct{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new cg,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new ns,C=null,ee=null,w=new oi;w.viewport=new on;let te=new oi;te.viewport=new on;let T=[w,te],E=new ar,ne=null,O=null;function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}ne=null,O=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),ee!==null){let e=ee.camera;e.fov=ee.fov,e.zoom=ee.zoom,e.updateProjectionMatrix(),ee=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new cn,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new cn,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new cn,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&to(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&to(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?tn:po,a=_.stencil?at:re);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new rn(d.textureWidth,d.textureHeight,{format:D,type:di,depthTexture:new k(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new rn(f.framebufferWidth,f.framebufferHeight,{format:D,type:di,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),E.near=te.near=w.near=t,E.far=te.far=w.far=n,(ne!==E.near||O!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),ne=E.near,O=E.far),E.layers.mask=e.layers.mask|6,w.layers.mask=E.layers.mask&-5,te.layers.mask=E.layers.mask&-3;let i=e.parent,a=E.cameras;oe(E,i);for(let e=0;e<a.length;e++)oe(a[e],i);E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),ee===null&&e.isPerspectiveCamera&&(ee={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=gt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,E,i)},this.getCamera=function(){return E},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(E)},this.getCameraTexture=function(e){return g[e]};let j=null,se=new nc;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==E.cameras.length&&(E.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=T[n];o===void 0&&(o=new oi,o.layers.enable(n),o.viewport=new on,T[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(E.matrix.copy(o.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),i===!0&&E.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new hi,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}j&&j(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){j=e},this.dispose=function(){}}},ug=new no,dg=new B;dg.set(-1,0,0,0,1,0,0,0,1);function fg(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(dg),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,hn(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function pg(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?to(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):to(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var mg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hg=null,gg=class{constructor(e={}){let{canvas:t=he(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=di}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([te,li,ao]),g=new Set([di,re,mt,at,ue,et]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,C=[],w=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,ne=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=gr;let ae=0,oe=0,j=null,se=-1,le=null,M=new on,de=new on,me=null,ge=new V(0),_e=0,N=t.width,tt=t.height,nt=1,rt=null,it=null,ot=new on(0,0,N,tt),st=new on(0,0,N,tt),ct=!1,lt=new ut,P=new ie,ft=!1,pt=!1,gt=new no,_t=new S,en=new on,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nn=!1;function an(){return j===null?nt:1}let F=n;function sn(e,n){return t.getContext(e,n)}let cn,ln,I,un,L,R,dn,fn,mn,hn,gn,_n,er,tr,nr,z,rr,ir,ar,or,sr,cr,lr;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pr,!1),t.addEventListener(`webglcontextrestored`,mr,!1),t.addEventListener(`webglcontextcreationerror`,hr,!1),F===null){let t=`webgl2`;if((F=sn(t,e))===null)throw sn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dr()}catch(e){throw t.removeEventListener(`webglcontextlost`,pr,!1),t.removeEventListener(`webglcontextrestored`,mr,!1),t.removeEventListener(`webglcontextcreationerror`,hr,!1),fe(`WebGLRenderer: `+e.message),e}function dr(){cn=new hl(F),cn.init(),sr=new ag(F,cn),ln=new rl(F,cn,e,sr),I=new rg(F,cn),ln.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),un=new eu(F),L=new nh,R=new ig(F,cn,I,L,ln,sr,un),dn=new ml(E),fn=new rc(F),cr=new tl(F,fn),mn=new gl(F,fn,un,cr),hn=new nu(F,mn,fn,cr,un),ir=new tu(F,ln,R),nr=new il(L),gn=new th(E,dn,cn,ln,cr,nr),_n=new fg(E,L),er=new oh,tr=new fh(cn),rr=new el(E,dn,I,hn,p,s),z=new ng(E,hn,ln),lr=new pg(F,un,ln,I),ar=new nl(F,cn,un),or=new _l(F,cn,un),un.programs=gn.programs,E.capabilities=ln,E.extensions=cn,E.properties=L,E.renderLists=er,E.shadowMap=z,E.state=I,E.info=un}m!==1009&&(T=new iu(m,t.width,t.height,o,r,i));let fr=new lg(E,F);function pr(e){e.preventDefault(),dt(`WebGLRenderer: Context Lost.`),ne=!0}function mr(){dt(`WebGLRenderer: Context Restored.`),ne=!1;let e=un.autoReset,t=z.enabled,n=z.autoUpdate,r=z.needsUpdate,i=z.type;dr(),un.autoReset=e,z.enabled=t,z.autoUpdate=n,z.needsUpdate=r,z.type=i}function hr(e){fe(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function B(e){let t=e.target;t.removeEventListener(`dispose`,B),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){gn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gn.releaseShaderCache(e)})(e),L.remove(e)}(t)}function _r(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ft===!0&&nr.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,mi(e,t,r),e.side=0,e.needsUpdate=!0,mi(e,t,r),e.side=2):mi(e,t,r)}this.xr=fr,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=cn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=cn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(e){e!==void 0&&e!==nt&&(nt=e,this.setSize(N,tt,!1))},this.getSize=function(e){return e.set(N,tt)},this.setSize=function(e,n,r=!0){fr.isPresenting?to(`WebGLRenderer: Can't change size while VR device is presenting.`):(N=e,tt=n,t.width=Math.floor(e*nt),t.height=Math.floor(n*nt),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(N*nt,tt*nt).floor()},this.setDrawingBufferSize=function(e,n,r){N=e,tt=n,nt=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)fe(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){to(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}T.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(M)},this.getViewport=function(e){return e.copy(ot)},this.setViewport=function(e,t,n,r){e.isVector4?ot.set(e.x,e.y,e.z,e.w):ot.set(e,t,n,r),I.viewport(M.copy(ot).multiplyScalar(an()).round())},this.getScissor=function(e){return e.copy(st)},this.setScissor=function(e,t,n,r){e.isVector4?st.set(e.x,e.y,e.z,e.w):st.set(e,t,n,r),I.scissor(de.copy(st).multiplyScalar(an()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(e){I.setScissorTest(ct=e)},this.setOpaqueSort=function(e){rt=e},this.setTransparentSort=function(e){it=e},this.getClearColor=function(e){return e.copy(rr.getClearColor())},this.setClearColor=function(){rr.setClearColor(...arguments)},this.getClearAlpha=function(){return rr.getClearAlpha()},this.setClearAlpha=function(){rr.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(j!==null){let t=j.texture.format;e=h.has(t)}if(e){let e=j.texture.type,t=g.has(e),n=rr.getClearColor(),r=rr.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pr,!1),t.removeEventListener(`webglcontextrestored`,mr,!1),t.removeEventListener(`webglcontextcreationerror`,hr,!1),T!==null&&T.dispose(),rr.dispose(),er.dispose(),tr.dispose(),R.dispose(),L.dispose(),dn.dispose(),hn.dispose(),mn.dispose(),cr.dispose(),lr.dispose(),gn.dispose(),fr.dispose(),fr.removeEventListener(`sessionstart`,ti),fr.removeEventListener(`sessionend`,ni),ri.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=tn);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=tn),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=j===null?E.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:si.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=dn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(h=E.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(ft===!0&&(pt===!0||e!==le)){let t=e===le&&r.id===se;nr.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==nr.numPlanes||v.numIntersection!==nr.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===pi(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=mi(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):mi(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let te=!1,T=!1,ne=!1,O=w.getUniforms(),k=v.uniforms;if(I.useProgram(w.program)&&(ne=T=te=!0),r.id!==se&&(se=r.id,T=!0),te||le!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,_t.setFromMatrixPosition(e.matrixWorld)),ln.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,ne=T=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,R),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,R),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&ir.update(i,n,w),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(hg===null&&(hg=new ee(mg,16,16,pa,ht),hg.name=`DFG_LUT`,hg.minFilter=pe,hg.magFilter=pe,hg.wrapS=sa,hg.wrapT=sa,hg.generateMipmaps=!1,hg.needsUpdate=!0),hg)),T){if(O.setValue(F,`toneMappingExposure`,E.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,ne),a&&r.fog===!0&&_n.refreshFogUniforms(k,a),_n.refreshMaterialUniforms(k,r,nt,tt,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}fp.upload(F,hi(v),k,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(fp.upload(F,hi(v),k,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];lr.update(n,w),lr.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mn.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;cr.setup(i,r,s,n,c);let h,g=ar;if(c!==null&&(h=fn.get(c),(g=or).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*an()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*an()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(cn.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?fn.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=tr.get(n),x.init(t),w.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pt=this.localClippingEnabled,(ft=nr.init(this.clippingPlanes,pt))===!0&&nr.setGlobalState(this.clippingPlanes,t),D!==null&&z.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_r(o,n,t,e),r.add(o)}else _r(i,n,t,e),r.add(i)}}),x=w.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}cn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ei=null;function ti(){ri.stop()}function ni(){ri.start()}let ri=new nc;function ai(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?P:lt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&en.setFromMatrixPosition(e.matrixWorld).applyMatrix4(gt);let i=hn.update(e),a=e.material;a.visible&&b.push(e,i,a,n,en.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?P:lt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=hn.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),en.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),en.copy(e.boundingSphere.center)),en.applyMatrix4(e.matrixWorld).applyMatrix4(gt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,en.z,s,t)}}else a.visible&&b.push(e,i,a,n,en.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ai(i[e],t,n,r)}function oi(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ft===!0&&nr.setGlobalState(E.clippingPlanes,n),r&&I.viewport(M.copy(r)),i.length>0&&ui(i,t,n),a.length>0&&ui(a,t,n),o.length>0&&ui(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function ci(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=cn.has(`EXT_color_buffer_half_float`)||cn.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new rn(1,1,{generateMipmaps:!0,type:e?ht:di,minFilter:oa,samples:Math.max(4,ln.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:si.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||M;a.setSize(o.z*E.transmissionResolutionScale,o.w*E.transmissionResolutionScale);let s=E.getRenderTarget(),c=E.getActiveCubeFace(),l=E.getActiveMipmapLevel();E.setRenderTarget(a),E.getClearColor(ge),(_e=E.getClearAlpha())<1&&E.setClearColor(0xffffff,.5),E.clear(),nn&&rr.render(n);let u=E.toneMapping;E.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ft===!0&&nr.setGlobalState(E.clippingPlanes,r),ui(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),cn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,fi(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}E.setRenderTarget(s,c,l),E.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),E.toneMapping=u}function ui(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&fi(o,t,n,s,l,c)}}function fi(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(E,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(E,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,E.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,E.renderBufferDirect(n,t,r,i,e,a),i.side=2):E.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(E,t,n,r,i,a)}function pi(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function mi(e,t,n){t.isScene!==!0&&(t=tn);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=gn.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=gn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=dn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,B),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return gi(e,s),d}else s.uniforms=gn.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,E),d=gn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nr.uniform),gi(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=pi(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function hi(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=fp.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function gi(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function _i(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ln.textureFormatReadable(e.format),t.__typeReadable=ln.textureTypeReadable(e.type)),t}ri.setAnimationLoop(function(e){ei&&ei(e)}),typeof self<`u`&&ri.setContext(self),this.setAnimationLoop=function(e){ei=e,fr.setAnimationLoop(e),e===null?ri.stop():ri.start()},fr.addEventListener(`sessionstart`,ti),fr.addEventListener(`sessionend`,ni),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){fe(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;D!==null&&D.renderStart(e,t);let n=fr.enabled===!0&&fr.isPresenting===!0,r=T!==null&&(j===null||n)&&T.begin(E,j);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fr.enabled===!0&&fr.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(fr.cameraAutoUpdate===!0&&fr.updateCamera(t),t=fr.getCamera()),e.isScene===!0&&e.onBeforeRender(E,e,t,j),x=tr.get(e,w.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),w.push(x),gt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?P.setFromArrayCamera(t):lt.setFromProjectionMatrix(gt,ce,t.reversedDepth),pt=this.localClippingEnabled,ft=nr.init(this.clippingPlanes,pt),b=er.get(e,C.length),b.init(),C.push(b),this.info.render.frame++,fr.enabled===!0&&fr.isPresenting===!0){let e=E.xr.getDepthSensingMesh();e!==null&&ai(e,t,-1/0,E.sortObjects)}ai(e,t,0,E.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),E.sortObjects===!0&&b.sort(rt,it),(nn=fr.enabled===!1||fr.isPresenting===!1||fr.hasDepthSensing()===!1)&&rr.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ft===!0&&nr.beginShadows();let i=x.state.shadowsArray;if(z.render(i,e,t),ft===!0&&nr.endShadows(),(r&&T.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ci(n,r,e,i[t]);nn&&rr.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];oi(b,e,n,n.viewport)}}else r.length>0&&ci(n,r,e,t),nn&&rr.render(e),oi(b,e,t)}j!==null&&oe===0&&(R.updateMultisampleRenderTarget(j),R.updateRenderTargetMipmap(j)),r&&T.end(E),e.isScene===!0&&e.onAfterRender(E,e,t),cr.resetDefaultState(),se=-1,le=null,w.pop(),w.length>0?(x=w[w.length-1],R.setTextureUnits(x.state.textureUnits),ft===!0&&nr.setGlobalState(E.clippingPlanes,x.state.camera)):x=null,C.pop(),b=C.length>0?C[C.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){j=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),M.copy(e.viewport),de.copy(e.scissor),me=e.scissorTest,I.viewport(M),I.scissor(de),I.setScissorTest(me),se=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,M.copy(e.viewport),de.copy(e.scissor),me=e.scissorTest}else M.copy(ot).multiplyScalar(nt).round(),de.copy(st).multiplyScalar(nt).round(),me=ct;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(M),I.scissor(de),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}se=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){fe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=_i(o);if(u.__formatReadable===!1){fe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){fe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,sr.convert(c),sr.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=_i(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,sr.convert(u),sr.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ii(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sr.convert(t.format),_=sr.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let ee=e.isDataArrayTexture||e.isData3DTexture,w=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)ee&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)ee?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),w?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?w?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else w?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ae=0,oe=0,j=null,I.reset(),cr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ce}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=si._getDrawingBufferColorSpace(e),t.unpackColorSpace=si._getUnpackColorSpace()}},G=Object.freeze({STAGE_CHANGED:`STAGE_CHANGED`,INGREDIENT_SELECTED:`INGREDIENT_SELECTED`,INGREDIENT_REJECTED:`INGREDIENT_REJECTED`,MOMO_FOLDED:`MOMO_FOLDED`,COOKING_STARTED:`COOKING_STARTED`,COOKING_FINISHED:`COOKING_FINISHED`,ACHAR_ADDED:`ACHAR_ADDED`,EXTRA_ADDED:`EXTRA_ADDED`,EXTRA_REJECTED:`EXTRA_REJECTED`,ORDER_SERVED:`ORDER_SERVED`,MONEY_CHANGED:`MONEY_CHANGED`,CUSTOMER_STATE_CHANGED:`CUSTOMER_STATE_CHANGED`,ORDER_PLACED:`ORDER_PLACED`,ORDER_CANCELLED:`ORDER_CANCELLED`,CUSTOMER_TALKED:`CUSTOMER_TALKED`,CUSTOMER_ANSWERED:`CUSTOMER_ANSWERED`,CUSTOMER_PAID:`CUSTOMER_PAID`,GOAL_REACHED:`GOAL_REACHED`}),_g={mixSeconds:2.2,momosPerFold:2,fold:{seconds:.95,from:.38,to:.66},minSteamSeconds:1,zones:{goodFrom:.75,perfectFrom:1,perfectTo:1.3,goodTo:1.55,burntFrom:2},temperatures:{start:0,goodFrom:65,perfectFrom:75,perfectTo:85,goodTo:92,burntFrom:100}},e_={startingMoney:0,qualityMultiplier:{perfect:1,good:1,undercooked:.5,overcooked:.6,burnt:0},tip:{perfect:30,good:10,undercooked:0,overcooked:0,burnt:0},neatFoldTip:4,missingAcharPenalty:30,tipLossPerMistake:10,tipLossMissingExtra:20},t_={seconds:{arriving:4,ordering:1.4,receiving:.8,seating:3.2,eating:8,settling:3.6,paying:2.4,leaving:4.5,stepping_up:.9,gap:.6,queueGap:2.5},seats:2,learningPlates:2,learningPatience:1.6,quickAbove:.45,quickTip:10,slowBelow:.15};function n_(e,t,n=_g.zones){let r=e/t;return r<n.goodFrom?`undercooked`:r<n.perfectFrom?`good`:r<n.perfectTo?`perfect`:r<n.goodTo?`good`:r<n.burntFrom?`overcooked`:`burnt`}function r_(e,t,{zones:n,temperatures:r}=_g){let i=e/t,a=0,o=r.start;for(let e of[`goodFrom`,`perfectFrom`,`perfectTo`,`goodTo`,`burntFrom`]){if(i<n[e])return o+(i-a)/(n[e]-a)*(r[e]-o);a=n[e],o=r[e]}return o}function i_({recipe:e,quality:t,acharAdded:n,wrongSauce:r=!1,mistakes:i,wantedExtra:a=null,extraAdded:o=!1,neatFolds:s=0},c=e_){let l=Math.round(e.price*c.qualityMultiplier[t]),u=e.requiresAchar&&!n,d=u?Math.min(l,c.missingAcharPenalty):0,f=a!==null&&!o,p=o?e.extraPrice??0:0,m=u||r?0:Math.max(0,c.tip[t]-i*c.tipLossPerMistake-(f?c.tipLossMissingExtra:0)),h=m>0?m+s*c.neatFoldTip:0,g={perfect:3,good:2,undercooked:1,overcooked:1,burnt:0}[t];return g>1&&(u||r)&&--g,g===3&&(i>0||f)&&(g=2),{quality:t,food:l,acharPenalty:d,wrongSauce:r,missingExtra:f,extra:p,tip:h,total:l-d+p+h,stars:g}}function a_(e,t,n,r=t_,i=1,a=0){let o=0;if(e.tip>0&&n>=r.slowBelow){let s=n>r.quickAbove?r.quickTip:0;o=Math.round((e.tip+s+a)*t.tipMultiplier*i)}let s=e.stars===0?`unhappy`:e.stars===1||n<r.slowBelow?`okay`:`happy`;return{...e,tip:o,total:e.food-e.acharPenalty+(e.extra??0)+o,mood:s}}var K=Object.freeze({IDLE:`idle`,INGREDIENTS:`ingredients`,MIXING:`mixing`,FOLDING:`folding`,LOADING:`loading`,STEAMING:`steaming`,PLATING:`plating`,FINISHING:`finishing`,SERVED:`served`}),o_=class{constructor(e,t=_g){this.bus=e,this.config=t,this.#e()}#e(){this.recipe=null,this.stage=K.IDLE,this.selected=new Set,this.mistakes=0,this.mixing=!1,this.mixProgress=0,this.folded=0,this.foldTime=0,this.neatFolds=0,this.steamSeconds=0,this.quality=null,this.wantedSauce=null,this.sauce=null,this.wantedExtra=null,this.extraAdded=!1}start(e,t=e.sauces[0],n=null){this.#e(),this.recipe=e,this.wantedSauce=t,this.wantedExtra=n,this.#t(K.INGREDIENTS)}stop(){this.#e(),this.#t(K.IDLE)}selectIngredient(e){return this.stage===K.INGREDIENTS?this.selected.has(e)?(this.bus.emit(G.INGREDIENT_REJECTED,{id:e,reason:`duplicate`}),!1):e in this.recipe.ingredients?(this.selected.add(e),this.bus.emit(G.INGREDIENT_SELECTED,{id:e}),this.selected.size===Object.keys(this.recipe.ingredients).length&&this.#t(K.MIXING),!0):(this.mistakes+=1,this.bus.emit(G.INGREDIENT_REJECTED,{id:e,reason:`wrong`}),!1):!1}setMixing(e){return this.mixing=e&&this.stage===K.MIXING,this.mixing}get foldPosition(){let e=this.foldTime/this.config.fold.seconds%2;return e>1?2-e:e}fold(e=!0){if(this.stage!==K.FOLDING)return!1;let{from:t,to:n}=this.config.fold,r=e&&this.foldPosition>=t&&this.foldPosition<=n;r&&(this.neatFolds+=1),this.foldTime=0;let i=this.folded;return this.folded=Math.min(this.recipe.portionSize,i+this.config.momosPerFold),this.bus.emit(G.MOMO_FOLDED,{from:i,to:this.folded,neat:r,neatFolds:this.neatFolds}),this.folded===this.recipe.portionSize&&this.#t(K.LOADING),!0}startSteaming(){return this.stage===K.LOADING&&(this.#t(K.STEAMING),this.bus.emit(G.COOKING_STARTED,{recipe:this.recipe}),!0)}takeOut(){return this.stage!==K.STEAMING||this.steamSeconds<this.config.minSteamSeconds?!1:(this.quality=this.currentQuality,this.#t(K.PLATING),this.bus.emit(G.COOKING_FINISHED,{quality:this.quality}),!0)}plate(){return this.stage===K.PLATING&&(this.#t(K.FINISHING),!0)}get acharAdded(){return this.sauce!==null}get wrongSauce(){return this.acharAdded&&this.sauce!==this.wantedSauce}addAchar(e=this.wantedSauce){return this.stage!==K.FINISHING||this.acharAdded?!1:(this.sauce=e,this.bus.emit(G.ACHAR_ADDED,{sauce:e}),!0)}get canAddExtra(){return this.wantedExtra!==null&&!this.extraAdded&&[K.STEAMING,K.PLATING,K.FINISHING].includes(this.stage)}addExtra(e=this.wantedExtra){return this.canAddExtra?e===this.wantedExtra?(this.extraAdded=!0,this.bus.emit(G.EXTRA_ADDED,{id:e}),!0):(this.mistakes+=1,this.bus.emit(G.EXTRA_REJECTED,{id:e}),!1):!1}serve(){if(this.stage!==K.FINISHING)return!1;let e=i_(this);return this.#t(K.SERVED),this.bus.emit(G.ORDER_SERVED,e),!0}update(e){this.stage===K.MIXING&&this.mixing?(this.mixProgress=Math.min(1,this.mixProgress+e/this.config.mixSeconds),this.mixProgress===1&&this.#t(K.FOLDING)):this.stage===K.FOLDING?this.foldTime+=e:this.stage===K.STEAMING&&(this.steamSeconds+=e)}get currentQuality(){return this.recipe?n_(this.steamSeconds,this.recipe.cookTimeSeconds,this.config.zones):null}get temperature(){return r_(this.steamSeconds,this.recipe.cookTimeSeconds,this.config)}get steamProgress(){let e=this.recipe.cookTimeSeconds*this.config.zones.burntFrom;return Math.min(1,this.steamSeconds/e)}#t(e){this.stage=e,this.mixing=!1,this.bus.emit(G.STAGE_CHANGED,{stage:e})}},s_=22050,c_=Math.PI*2;function l_(e,t){let n=0,r=0;for(let t of e)r+=t;r/=e.length;for(let t=0;t<e.length;t++)n+=(e[t]-=r)**2;let i=t/Math.sqrt(n/e.length);for(let t=0;t<e.length;t++)e[t]=Math.tanh(e[t]*i);return e}function u_(e=Math.random,t=7){let n=Math.round(t*s_),r=s_,i=new Float32Array(n+r),a=0,o=0;for(let t=0;t<i.length;t++)a+=(e()*2-1-a)*.06,o+=(a-o)*.09,i[t]=o;let s=i.slice(0,n);for(let e=0;e<r;e++){let t=e/r;s[e]=i[e]*Math.sqrt(t)+i[n+e]*Math.sqrt(1-t)}return l_(s,.2)}function d_(e=Math.random,t=5){let n=Math.round(t*s_),r=Float32Array.from({length:n},()=>(e()*2-1)*.35);for(let i=0;i<t*70;i++){let t=Math.floor(e()*n),i=e(),a=500+e()*1300;for(let e=0;e<260;e++)r[(t+e)%n]+=Math.sin(c_*a*e/s_)*Math.exp(-e/50)*i}return l_(r,.16)}var f_={scooter:{beats:46,body:165,decay:70,rough:.35,uneven:.25},car:{beats:62,body:92,decay:45,rough:.16,uneven:.12},bus:{beats:38,body:74,decay:38,rough:.4,uneven:.2}};function p_(e,t=Math.random,n=2){let r=Math.round(n*s_),i=new Float32Array(r);if(e===`electric`){for(let e=0;e<r;e++){let n=e/s_;i[e]=Math.sin(c_*236*n)+.5*Math.sin(c_*472*n+Math.sin(c_*3*n)*.4)+.22*Math.sin(c_*708*n)+(t()-.5)*.25}return l_(i,.12)}let{beats:a,body:o,decay:s,rough:c,uneven:l}=f_[e],u=Math.round(a*n);for(let e=0;e<u;e++){let n=Math.round((e+(t()-.5)*l*.5)/u*r)+r,a=1-t()*l,d=0;for(let e=0;e<s_*.09;e++){let l=e/s_,u=Math.exp(-l*s)*Math.min(1,e/12);d+=(t()*2-1-d)*.3,i[(n+e)%r]+=a*u*(Math.sin(c_*o*l)+.45*Math.sin(c_*o*2.13*l)+d*c*2.5)}}return l_(i,.2)}var m_={scooter:.3,car:.22,bus:.34,electric:.12},h_={scooter:[[620,780],.13],car:[[415,520],.2],bus:[[310,392],.32],electric:[[540,660],.16]},g_=5,__=16,e1=class{constructor(e,t){this.context=e,this.output=t,this.engines=new Map([`scooter`,`car`,`bus`,`electric`].map(e=>[e,this.#e(p_(e))])),this.#t(this.#e(u_()),.2,420),this.rain=this.#t(this.#e(d_()),0,5200),this.running=new Map,this.nextBird=2,this.nextKitchen=9}#e(e){let t=this.context.createBuffer(1,e.length,s_);return t.copyToChannel(e,0),t}#t(e,t,n,r=0,i=0,a=1){let o=this.context.createBufferSource(),s=this.context.createBiquadFilter(),c=this.context.createGain(),l=this.context.createStereoPanner();return o.buffer=e,o.loop=!0,o.playbackRate.value=a,s.frequency.value=n,c.gain.value=t,l.pan.value=r,o.connect(s).connect(c).connect(l).connect(this.output),o.start(0,i),{source:o,gain:c,side:l}}update(e,t,{night:n=!1,raining:r=!1}={}){let i=this.context.currentTime;this.rain.gain.gain.setTargetAtTime(r?.16:0,i,.8);let a=new Set;for(let n of t)a.add(n.id),this.running.has(n.id)&&this.running.get(n.id).engine!==n.variant.engine&&this.#n(n.id),this.running.has(n.id)||this.running.set(n.id,this.#r(n)),this.#i(this.running.get(n.id),n,e,i);for(let e of this.running.keys())a.has(e)||this.#n(e);this.nextBird-=e,this.nextBird<=0&&(!n&&!r&&this.#d(),this.nextBird=g_*(.4+Math.random()*1.2)),this.nextKitchen-=e,this.nextKitchen<=0&&(Math.random()<.4?this.#l():this.#u(),this.nextKitchen=__*(.5+Math.random()))}#n(e){let{loop:t}=this.running.get(e);t?.source.stop(),t?.side.disconnect(),this.running.delete(e)}#r({variant:e,x:t}){return{loop:e.engine&&this.#t(this.engines.get(e.engine),0,1400,Math.max(-1,Math.min(1,t/9)),Math.random()),engine:e.engine,hornAt:Math.random()<.3?(Math.random()-.5)*14:null}}#i(e,{variant:t,x:n,z:r,direction:i,speed:a},o,s){let c=Math.max(-.9,Math.min(.9,n/9)),l=1/(1+(n/4.5)**2)*(r>-6?1:.75);if(e.loop){let{source:r,gain:o,side:u}=e.loop;o.gain.setTargetAtTime(m_[t.engine]*l*(t.quiet??1),s,.08),u.pan.setTargetAtTime(c,s,.08);let d=Math.max(-1,Math.min(1,n*i/3));r.playbackRate.setTargetAtTime(.72+.28*(a/t.speed)-d*.035,s,.15)}e.hornAt!==null&&(n-e.hornAt)*i>0&&(Math.abs(n-e.hornAt)<1&&(t.engine?this.#s(t.engine,l,c):this.#c(l,c)),e.hornAt=null)}#a(e,t,n=2600){let r=this.context.createBiquadFilter(),i=this.context.createGain(),a=this.context.createStereoPanner();return r.frequency.value=n,i.gain.value=e,a.pan.value=t,r.connect(i).connect(a).connect(this.output),r}#o(e,{type:t,from:n,to:r=n,start:i,length:a,volume:o,attack:s=.012}){let c=this.context.currentTime+i,l=this.context.createOscillator(),u=this.context.createGain();l.type=t,l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(r,c+a),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(o,c+s),u.gain.setValueAtTime(o,c+Math.max(s,a-.05)),u.gain.linearRampToValueAtTime(0,c+a),l.connect(u).connect(e),l.start(c),l.stop(c+a+.02)}#s(e,t,n){let[r,i]=h_[e],a=this.#a(.035+.06*t,n,1900),o=1+Math.floor(Math.random()*2.6);for(let e=0;e<o;e++)for(let t of r)this.#o(a,{type:`sawtooth`,from:t,start:e*(i+.08),length:i,volume:.5})}#c(e,t){let n=this.#a(.03+.04*e,t,9e3);for(let e=0;e<6;e++)for(let t of[2430,3890])this.#o(n,{type:`sine`,from:t,start:e%3*.07+Math.floor(e/3)*.36,length:.16,volume:.35,attack:.002})}#l(){let e=this.#a(.016,Math.random()*1.6-.8,3200);for(let[t,n]of[[1480,.6],[1517,.5],[2960,.2]])this.#o(e,{type:`triangle`,from:t*.9,to:t,start:0,length:1.5,volume:n,attack:.25})}#u(){let e=this.#a(.02,Math.random()*1.6-.8,4200),t=700+Math.random()*500;for(let n=0;n<2+Math.random()*3;n++)for(let r of[1,1.83,2.71])this.#o(e,{type:`sine`,from:t*r,start:n*.19+Math.random()*.04,length:.13,volume:.5/r,attack:.002})}#d(){let e=this.#a(.02+Math.random()*.025,Math.random()*1.6-.8,9e3),t=3300+Math.random()*1100,n=2+Math.floor(Math.random()*4),r=0;for(let i=0;i<n;i++){let n=t*(.92+Math.random()*.2);this.#o(e,{type:`sine`,from:n,to:n*1.28,start:r,length:.045,volume:.6,attack:.008}),this.#o(e,{type:`sine`,from:n*1.28,to:n*.8,start:r+.042,length:.065,volume:.6,attack:.004}),r+=.13+Math.random()*.14}}},t1=(e,t)=>e*2**(t/12),n1=.56,r1=[[0,`deep`,1],[.5,`bright`,.45],[1,`bright`,.7],[1.75,`deep`,.5],[2,`deep`,.85],[2.5,`bright`,.5],[3,`bright`,.8],[3.5,`bright`,.5]],i1=[[0,`deep`,1],[.5,`deep`,.6],[1,`bright`,.8],[1.5,`bright`,.6],[2,`deep`,.9],[2.25,`bright`,.5],[2.5,`bright`,.6],[2.75,`bright`,.7],[3,`deep`,1],[3.5,`bright`,.8]],a1=[[[7,1.5],[9,.5],[7,1],[5,1]],[[2,1],[5,1],[7,2]],[[9,1],[12,1],[9,.5],[7,.5],[5,1]],[[7,3],[null,1]],[[12,1.5],[14,.5],[12,1],[9,1]],[[7,1],[9,.5],[7,.5],[5,2]],[[2,.5],[5,.5],[7,1],[5,1],[2,1]],[[0,3],[null,1]],[[null,4]],[[null,2],[5,1],[7,1]],[[9,2],[7,1],[5,1]],[[7,1],[5,1],[2,2]],[[5,1],[7,1],[9,1],[12,1]],[[14,1],[12,1],[9,2]],[[7,1],[5,.5],[2,.5],[5,1],[2,1]],[[0,3],[null,1]]],o1={o:[430,820,2500,1],a:[720,1180,2550,1],i:[300,2150,2900,.75],e:[480,1800,2600,.9],u:[330,760,2300,.9],m:[240,1e3,2200,.32]},s1=[[`o`,`m`],[`m`,`a`],[`m`,`i`],[`m`,`a`],[`m`,`e`],[`m`,`u`,`m`]],c1=1.15,l1=[[0,0,2,3,2,0],[0,3,5,3,2,0],[5,5,7,5,3,2],[3,2,0,2,-2,0]],u1={newari:{length:a1.length*4*n1,volume:.42,parts:a1.map((e,t)=>[t*4*n1,3.04,(n,r)=>function(e,t,n,r){for(let[n,i,a]of r%4==3?i1:r1){let r=n*n1;i===`deep`?(p1(e,f1(e,t,r,[[.004,.75*a],[.12,.3*a],[.42,0]]),r,.45,`sine`,128,74),h1(e,f1(e,t,r,[[.002,.2*a],[.05,0]]),r,.06,`lowpass`,500)):(p1(e,f1(e,t,r,[[.003,.26*a],[.13,0]]),r,.15,`triangle`,330,262),h1(e,f1(e,t,r,[[.002,.24*a],[.07,0]]),r,.08,`bandpass`,1500))}for(let n=0;n<4;n++){let i=n===0&&r%2==0,a=n*n1,o=i?.75:.13;h1(e,f1(e,t,a,[[.003,i?.1:.07],[o,0]]),a,o+.02,`highpass`,5200)}let i=0;for(let[r,a]of n){let n=i*n1,o=a*n1;if(i+=a,r===null)continue;let s=t1(440,r),c=f1(e,t,n,[[.07,.2],[Math.max(.08,o-.09),.16],[o+.03,0]]),l=p1(e,c,n,o+.05,`sine`,s*.965,s),u=e.createGain();u.gain.value=.16,u.connect(c),p1(e,u,n,o+.05,`triangle`,s*2);let d=e.createOscillator(),f=e.createGain();d.frequency.value=5.2,f.gain.setValueAtTime(0,n),f.gain.linearRampToValueAtTime(s*.009,n+Math.min(o,.6)),d.connect(f).connect(l.frequency),d.start(n),d.stop(n+o+.05),h1(e,f1(e,t,n,[[.03,.018],[o,0]]),n,o,`bandpass`,s*2,2)}}(n,r,e,t)])},mani:{length:l1.length*8*c1,volume:.5,parts:[[0,l1.length*8*c1+1.6,function(e,t){let n=l1.length*8*c1;for(let[r,i]of[[g1/2,.11],[g1*.75,.05],[g1,.045]])p1(e,f1(e,t,0,[[1.5,i],[n-.2,i],[n+1.4,0]]),0,n+1.5,`triangle`,r)}],...l1.map((e,t)=>[t*8*c1,8*c1,(t,n)=>function(e,t,n){for(let[n,r,i]of[[1,.11,6.5],[1.006,.09,6.5],[2.72,.05,3.6],[5.15,.02,1.6]])p1(e,f1(e,t,0,[[.008,r],[i*.3,r*.4],[i,0]]),0,i+.02,`sine`,g1*2*n);for(let[r,i,a,o]of[[1,0,1,.34],[1,.035,1.006,.24],[.5,.02,.997,.3]])_1(e,t,i,n,g1*r*a,o)}(t,n,e)])]}};async function d1(e,t=22050){let{length:n,parts:r}=u1[e],i=new Float32Array(Math.round(n*t));for(let[e,n,a]of r){let r=new OfflineAudioContext(1,Math.ceil(n*t),t),o=Math.round(e*t);a(r,r.destination);let s=(await r.startRendering()).getChannelData(0);for(let e=0;e<s.length;e++)i[(o+e)%i.length]+=s[e]}let a=0;for(let e of i)a=Math.max(a,Math.abs(e));for(let e=0;e<i.length;e++)i[e]*=.9/a;let o=new AudioBuffer({length:i.length,numberOfChannels:1,sampleRate:t});return o.copyToChannel(i,0),o}function f1(e,t,n,r){let i=e.createGain();i.gain.setValueAtTime(0,n);for(let[e,t]of r)i.gain.linearRampToValueAtTime(t,n+e);return i.connect(t),i}function p1(e,t,n,r,i,a,o=a){let s=e.createOscillator();return s.type=i,s.frequency.setValueAtTime(a,n),o!==a&&s.frequency.exponentialRampToValueAtTime(o,n+Math.min(r,.12)),s.connect(t),s.start(n),s.stop(n+r),s}var m1=new WeakMap;function h1(e,t,n,r,i,a,o=.8){if(!m1.has(e)){let t=e.createBuffer(1,e.sampleRate,e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;m1.set(e,t)}let s=e.createBufferSource(),c=e.createBiquadFilter();s.buffer=m1.get(e),s.loop=!0,c.type=i,c.frequency.value=a,c.Q.value=o,s.connect(c).connect(t),s.start(n,Math.random()*.5),s.stop(n+r)}var g1=130.8;function _1(e,t,n,r,i,a){let o=r.length*c1+.7,s=e.createOscillator(),c=f1(e,t,n,[[.15,a],[o-.6,a],[o,0]]);s.type=`sawtooth`;let l=[[1,7],[.5,9],[.16,11]].map(([t,n])=>{let r=e.createBiquadFilter(),i=e.createGain();return r.type=`bandpass`,r.Q.value=n,i.gain.value=t,s.connect(r).connect(i).connect(c),[r.frequency,i.gain,t]}),u=(e,t,n)=>l.forEach(([r,i,a],o)=>{r.setTargetAtTime(o1[e][o],t,n),i.setTargetAtTime(a*o1[e][3],t,n)});r.forEach((e,t)=>{let a=n+t*c1,o=s1[t],c=t===r.length-1?1.65:c1;s.frequency.setTargetAtTime(t1(i,e),a,t?.05:.001),o[0]===`m`?(u(`m`,a,.02),u(o[1],a+.16,.05)):u(o[0],a,.02),o.at(-1)===`m`&&u(`m`,a+c*.62,.07)});let d=e.createOscillator(),f=e.createGain();d.frequency.value=4.6,f.gain.value=i*.006,d.connect(f).connect(s.frequency);for(let e of[s,d])e.start(n),e.stop(n+o+.05)}var e0=class{constructor(e,t){Object.assign(this,{context:e,output:t,tunes:new Map})}update(e){let t=this.context.currentTime;for(let t of Object.keys(e))this.tunes.has(t)||this.#e(t);for(let[n,r]of this.tunes){let{volume:i=0,side:a=0}=e[n]??{};r.buffer&&(i>0&&!r.source&&this.#t(r),r.gain.gain.setTargetAtTime(i*u1[n].volume,t,.35),r.side.pan.setTargetAtTime(a,t,.25),r.silent=i>0?null:r.silent??t,r.source&&r.silent!==null&&t-r.silent>3&&(r.source.stop(),r.source=null))}}async#e(e){let t=this.context.createGain(),n=this.context.createStereoPanner(),r={gain:t,side:n,buffer:null,source:null,silent:null};t.gain.value=0,t.connect(n).connect(this.output),this.tunes.set(e,r),r.buffer=await d1(e).catch(()=>null)}#t(e){let t=this.context.createBufferSource();Object.assign(t,{buffer:e.buffer,loop:!0}),t.connect(e.gain),t.start(),e.source=t}},t0=293.66,n0=e=>t0*2**(e/12),r0=(e,t)=>e+Math.random()*(t-e),i0=class{constructor(e){this.settings=e,this.context=null,this.playing=!1}unlock(){if(!this.context){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;this.context=new e,this.street=this.context.createGain(),this.effects=this.context.createGain(),this.street.connect(this.context.destination),this.effects.connect(this.context.destination),this.noise=this.#r(),this.apply(this.settings),this.surroundings=new e1(this.context,this.street),this.music=new e0(this.context,this.street)}this.playing&&this.context.state===`suspended`&&this.context.resume().catch(()=>{})}apply(e){if(this.settings=e,!this.context)return;let t=+!e.muted;this.street.gain.setTargetAtTime(e.street*1.5*t,this.context.currentTime,.03),this.effects.gain.setTargetAtTime(e.effects*t,this.context.currentTime,.03)}setPlaying(e){this.playing=e,this.context&&(e?this.context.resume():this.context.suspend()).catch(()=>{})}update(e,t,{hour:n,raining:r},i={}){this.playing&&this.context?.state===`running`&&(this.surroundings.update(e,t,{night:n>18.5,raining:r}),this.music.update(i))}play(e,t=0){if(this.context?.state!==`running`)return;let n=e=>this.#e(e),r=e=>this.#t(e);switch(e){case`click`:n({frequency:520,length:.06,volume:.12});break;case`flour`:r({length:.3,volume:.2,frequency:700}),n({frequency:130,slideTo:80,length:.14,volume:.25});break;case`vegetables`:[0,.06,.11,.19].forEach((e,t)=>r({length:.045,volume:.24,frequency:1700+t*380,attack:.003,delay:e}));break;case`meat`:n({frequency:170,slideTo:70,length:.13,volume:.4}),r({length:.09,volume:.2,frequency:480,attack:.004});break;case`spices`:[0,.11,.22].forEach(e=>r({length:.08,volume:.15,frequency:6200,attack:.012,delay:e}));break;case`lid`:[[640,.5],[1130,.38],[1790,.3],[2870,.2]].forEach(([e,t])=>n({frequency:e,length:t,volume:.055,attack:.002})),r({length:.05,volume:.16,frequency:2400,attack:.002});break;case`boil`:for(let e=0;e<2+t*3;e++){let e=r0(240,520);n({frequency:e,slideTo:e*1.7,length:.06,volume:.025+t*.035,delay:r0(0,.35)})}r({length:.75,volume:.012+t*.03,frequency:3600,attack:.25});break;case`pour`:r({length:.9,volume:.09,frequency:1300,attack:.1});for(let e=0;e<9;e++){let t=380+e*55;n({frequency:t,slideTo:t*1.5,length:.07,volume:.07,delay:.05+e*.09})}break;case`eat`:[0,.34,.7].forEach(e=>{r({length:.09,volume:.09,frequency:950,attack:.01,delay:e}),r({length:.06,volume:.06,frequency:620,attack:.01,delay:e+.12})});break;case`bubble`:n({frequency:430,slideTo:760,length:.07,volume:.13}),n({frequency:560,slideTo:930,length:.08,volume:.1,delay:.09});break;case`door`:[1320,1056].forEach((e,t)=>{n({frequency:e,length:.7,volume:.09,delay:t*.22,attack:.003}),n({frequency:e*2.76,length:.25,volume:.025,delay:t*.22,attack:.003})});break;case`engine`:[0,.13,.26].forEach(e=>n({frequency:62,slideTo:74,length:.11,volume:.16,type:`sawtooth`,delay:e})),n({frequency:58,slideTo:150,length:.7,volume:.15,type:`sawtooth`,delay:.4,attack:.05});break;case`step`:r({length:.06,volume:.07,frequency:t?520:430,attack:.004}),n({frequency:t?95:84,slideTo:55,length:.06,volume:.09});break;case`wrong`:n({frequency:200,slideTo:150,length:.22,volume:.25,type:`triangle`});break;case`mix`:r({length:.16,volume:.13,frequency:500});break;case`fold`:n({frequency:480*2**(t/6),slideTo:740*2**(t/6),length:.09,volume:.22}),t&&n({frequency:n0([12,14,16,19,24][Math.min(4,t-1)]),length:.22,volume:.13,delay:.05}),r({length:.06,volume:.06,frequency:2600});break;case`steam`:r({length:1.1,volume:.22,frequency:4200});break;case`fry`:r({length:.6,volume:.09,frequency:3400});break;case`rush`:[0,.16,.32].forEach(e=>{n({frequency:1560,length:.4,volume:.1,delay:e}),n({frequency:2340,length:.3,volume:.05,delay:e})});break;case`ready`:[12,16].forEach((e,t)=>n({frequency:n0(e),length:.4,volume:.17,delay:t*.12}));break;case`perfect`:[12,16,19,24].forEach((e,t)=>n({frequency:n0(e),length:.35,volume:.13,delay:t*.055}));break;case`goal`:[7,12,16,19,24].forEach((e,t)=>n({frequency:n0(e),length:.45,volume:.14,delay:t*.1,type:`triangle`}));break;case`plate`:n({frequency:1480,length:.18,volume:.1}),n({frequency:2210,length:.12,volume:.06,delay:.02});break;case`achar`:n({frequency:260,slideTo:420,length:.18,volume:.2}),r({length:.16,volume:.06,frequency:900});break;case`bell`:[0,.09,.3,.39].forEach(e=>[2430,3890].forEach(t=>n({frequency:t,length:.2,volume:.05,delay:e})));break;case`arrive`:[7,12].forEach((e,t)=>n({frequency:n0(e),length:.3,volume:.15,delay:t*.13}));break;case`coins`:r({length:.07,volume:.14,frequency:2100,attack:.003}),[.2,.27].forEach((e,t)=>n({frequency:[2093,2637][t],length:.55,volume:.07,delay:e,attack:.002})),[24,28,31,36].forEach((e,t)=>n({frequency:n0(e),length:.16,volume:.09,delay:t*.06,type:`triangle`}));break;case`happy`:[0,4,7,12].forEach((e,t)=>n({frequency:n0(e),length:.3,volume:.16,delay:t*.09}));break;case`sad`:[4,2,-3].forEach((e,t)=>n({frequency:n0(e),length:.32,volume:.16,delay:t*.17,type:`triangle`}))}}#e({frequency:e,slideTo:t,length:n,volume:r,type:i=`sine`,delay:a=0,attack:o=.008}){let s=this.context.currentTime+a,c=this.context.createOscillator(),l=this.context.createGain();c.type=i,c.frequency.setValueAtTime(e,s),t&&c.frequency.exponentialRampToValueAtTime(t,s+n),this.#n(l,s,o,n,r),c.connect(l).connect(this.effects),c.start(s),c.stop(s+n+.02)}#t({length:e,volume:t,frequency:n,delay:r=0,attack:i=.03}){let a=this.context.currentTime+r,o=this.context.createBufferSource(),s=this.context.createBiquadFilter(),c=this.context.createGain();o.buffer=this.noise,o.loop=!0,s.type=`bandpass`,s.frequency.value=n,s.Q.value=.7,this.#n(c,a,i,e,t),o.connect(s).connect(c).connect(this.effects),o.start(a,Math.random()*.9),o.stop(a+e+.02)}#n(e,t,n,r,i){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(i,t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+r)}#r(){let e=this.context.createBuffer(1,this.context.sampleRate,this.context.sampleRate),t=e.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;return e}},a0={tones:[{id:`friendly`,key:`q`},{id:`quick`,key:`w`},{id:`joke`,key:`e`}],patience:{liked:.2,other:.06},tip:10,restlessBelow:.45,seconds:10},o0=[{id:`student`,speaks:`ne`,patienceSeconds:60,tipMultiplier:.8,accessory:`backpack`,likes:`joke`},{id:`office_worker`,speaks:`ne`,patienceSeconds:48,tipMultiplier:1.3,accessory:`tie`,likes:`quick`},{id:`tourist`,speaks:`en`,patienceSeconds:70,tipMultiplier:1.5,accessory:`sunhat`,likes:`friendly`},{id:`regular`,speaks:`ne`,patienceSeconds:65,tipMultiplier:1,accessory:`topi`,likes:`friendly`},{id:`hungry`,speaks:`ne`,patienceSeconds:42,tipMultiplier:1.2,accessory:`beanie`,likes:`quick`}],q=Object.freeze({QUEUING:`queuing`,STEPPING_UP:`stepping_up`,ARRIVING:`arriving`,ORDERING:`ordering`,WAITING:`waiting`,RECEIVING:`receiving`,SEATING:`seating`,EATING:`eating`,SETTLING:`settling`,PAYING:`paying`,LEAVING:`leaving`,GONE:`gone`}),J=q,s0={[J.ARRIVING]:J.ORDERING,[J.STEPPING_UP]:J.ORDERING,[J.ORDERING]:J.WAITING,[J.RECEIVING]:J.SEATING,[J.SEATING]:J.EATING,[J.EATING]:J.SETTLING,[J.SETTLING]:J.PAYING,[J.PAYING]:J.LEAVING,[J.LEAVING]:J.GONE},c0={seats:t_.seats,patience:1,tips:1,queue:0,streakTip:0,chooseOrder:()=>({recipeId:`veg_momo`,sauce:`tomato`})},l0=class{#e=null;#t=1;constructor(e,{config:t=t_,random:n=Math.random,conditions:r=c0}={}){this.bus=e,this.config=t,this.random=n,this.conditions=r,this.stop()}start(e=0){this.stop(),this.platesServed=e,this.open=!0}close(){this.open=!1;for(let e of this.queue)this.#d(e,J.LEAVING);this.queue=[]}get empty(){return this.visits.length===0}stop(){this.open=!1,this.queue=[],this.queueGap=0,this.visits=[],this.current=null,this.gap=0}serve(e){let t=this.current;return t?.state===J.WAITING&&(t.result=a_(e,t.customer.type,this.patienceLeft,this.config,this.conditions.tips,t.chatTip+(this.conditions.streakTip??0)),t.topic=null,this.platesServed+=1,this.#d(t,J.RECEIVING),!0)}reply(e){let t=this.current;if(t?.state!==J.WAITING||!t.topic)return!1;let n=t.customer.type.likes===e,{topic:r}=t;return t.topic=null,t.timer=Math.max(0,t.timer-t.customer.patienceSeconds*a0.patience[n?`liked`:`other`]),n&&(t.chatTip+=a0.tip),this.bus.emit(G.CUSTOMER_ANSWERED,{visit:t,topic:r,tone:e,liked:n}),!0}#n(e,t){e.topic=t,e.topicTime=0,this.bus.emit(G.CUSTOMER_TALKED,{visit:e,topic:t})}update(e){for(let t of[...this.visits])this.#r(t,e);this.open&&(this.current?(this.queueGap+=e,this.queue.length<this.conditions.queue&&this.queueGap>=this.config.seconds.queueGap&&this.#s()):(this.gap+=e,this.gap<this.config.seconds.gap||(this.queue.length?this.#c():this.#o())))}get patienceLeft(){return this.current?.state===J.WAITING?Math.max(0,1-this.current.timer/this.current.customer.patienceSeconds):1}progress(e){return Math.min(1,e.timer/(this.config.seconds[e.state]??1))}#r(e,t){if(e.timer+=t,e.state!==J.QUEUING){if(e.state===J.WAITING){if(e.topicTime+=t,e.topicTime>=a0.seconds&&(e.topic=null),e.timer<e.customer.patienceSeconds){!e.complained&&this.patienceLeft<a0.restlessBelow&&(e.complained=!0,this.#n(e,`restless`));return}e.topic=null,this.bus.emit(G.ORDER_CANCELLED,{visit:e}),this.#d(e,J.LEAVING)}else if(e.timer>=this.config.seconds[e.state]){if(e.state===J.RECEIVING){let t=this.#i();if(t===null)return;e.seat=t}this.#d(e,s0[e.state])}}}#i(){for(let e=0;e<this.conditions.seats;e++)if(!this.visits.some(t=>t.seat===e&&(t.state===J.SEATING||t.state===J.EATING)))return e;return null}#a(e){return e[Math.floor(this.random()*e.length)]}#o(){this.current=this.#l(),this.#d(this.current,J.ARRIVING)}#s(){let e=this.#l();this.queueGap=0,e.place=this.queue.push(e)-1,this.#d(e,J.QUEUING)}#c(){this.current=this.queue.shift(),this.queue.forEach((e,t)=>{e.place=t}),this.#d(this.current,J.STEPPING_UP)}#l(){let e=this.#a(o0.filter(e=>e!==this.#e)),t=this.#a((e.id===`tourist`?g:a).filter(({name:e})=>!this.visits.some(({customer:t})=>t.name===e)));this.#e=e;let n=this.platesServed<this.config.learningPlates?this.config.learningPatience:1,r={type:e,name:t.name,look:this.#u(e,t),patienceSeconds:e.patienceSeconds*n*this.conditions.patience,...this.conditions.chooseOrder(this.random)},i={id:this.#t++,customer:r,state:null,timer:0,result:null,seat:null,place:null,topic:null,topicTime:0,complained:!1,chatTip:0};return this.visits.push(i),i}#u({id:e},t){let n=m(t,e=>this.#a(e));return e===`regular`&&this.random()<.5?o(n,this.#a(d).id):n}#d(e,t){e.previous=e.state,e.state=t,e.timer=0,e===this.current&&(t===J.SEATING||t===J.LEAVING)&&(this.current=null,this.gap=0),t===J.GONE&&(this.visits=this.visits.filter(t=>t!==e)),this.bus.emit(G.CUSTOMER_STATE_CHANGED,{visit:e,state:t}),t===J.WAITING&&(this.bus.emit(G.ORDER_PLACED,{visit:e}),this.#n(e,`order`)),t===J.PAYING&&this.bus.emit(G.CUSTOMER_PAID,{...e.result,visit:e})}},u0={opens:10,closes:21,secondsPerHour:26,rushHours:[[12,13.5],[18,19.5]],rushQueue:3,rushTips:1.5,rainChance:.3,yearDays:10,festivals:{5:`dashain`,10:`tihar`},festivalTips:1.25},d0=[{id:`flour`,key:`1`},{id:`vegetables`,key:`2`},{id:`spices`,key:`3`},{id:`chicken`,key:`4`},{id:`buffalo`,key:`5`}],f0=[{id:`tomato`,needs:[]},{id:`sesame`,needs:[`chicken_momo`]},{id:`chilli`,needs:[`fried_momo`,`chilli_momo`]},{id:`jhol`,needs:[`veg_jhol_momo`,`jhol_momo`,`buff_jhol_momo`]}],p0=[`tomato`,`sesame`,`chilli`],m0=[{id:`tea`,price:40},{id:`coffee`,price:60},{id:`soda`,price:50},{id:`lassi`,price:70},{id:`sel_roti`,price:50},{id:`potatoes`,price:60},{id:`jeri`,price:80}],h0=Object.fromEntries([{id:`buff_momo`,starter:!0,main:!0,price:200,ingredients:{flour:1,buffalo:1,spices:1},cookTimeSeconds:14},{id:`buff_jhol_momo`,starter:!0,main:!0,price:260,ingredients:{flour:1,buffalo:1,spices:1},cookTimeSeconds:14,sauces:[`jhol`],coated:!0},{id:`veg_momo`,starter:!0,price:120,ingredients:{flour:1,vegetables:1,spices:1},cookTimeSeconds:12},{id:`veg_jhol_momo`,price:190,ingredients:{flour:1,vegetables:1,spices:1},cookTimeSeconds:12,sauces:[`jhol`],coated:!0},{id:`chicken_momo`,price:180,ingredients:{flour:1,chicken:1,spices:1},cookTimeSeconds:13},{id:`jhol_momo`,price:240,ingredients:{flour:1,chicken:1,spices:1},cookTimeSeconds:13,sauces:[`jhol`],coated:!0},{id:`fried_momo`,price:260,ingredients:{flour:1,buffalo:1,vegetables:1,spices:1},cookTimeSeconds:10,method:`fry`},{id:`mixed_momo`,price:280,ingredients:{flour:1,chicken:1,buffalo:1,spices:1},cookTimeSeconds:14},{id:`kothey_momo`,price:300,ingredients:{flour:1,chicken:1,vegetables:1,spices:1},cookTimeSeconds:11,method:`fry`},{id:`chilli_momo`,price:330,ingredients:{flour:1,buffalo:1,spices:1},cookTimeSeconds:10,method:`fry`,sauces:[`chilli`],coated:!0}].map(e=>[e.id,{method:`steam`,portionSize:10,requiresAchar:!0,sauces:p0,...e}])),g0=e=>is.find(t=>t.id===e),_0=class{constructor(e){this.economy=e,this.load()}load({day:e=1,city:t=`kathmandu`,levels:n={}}={}){this.day=e,this.levels={...n},this.city=this.owns(t)||t===`kathmandu`?t:`kathmandu`}get progress(){return{day:this.day,city:this.city,levels:{...this.levels}}}level(e){return this.levels[e]??0}owns(e){return this.level(e)>0}sells(e){return!!h0[e].starter||this.owns(e)}get board(){let e=(e,t,n,r)=>({id:e,price:this.#e(t),open:r,unlock:r?null:g0(n).prices[0]});return{dishes:Object.values(h0).map(({id:t,price:n,main:r=!1})=>({...e(t,n,t,this.sells(t)),main:r})),extras:m0.map(({id:t,price:n})=>e(t,n,`extra_${t}`,this.owns(`extra_${t}`)))}}price(e){return g0(e).prices[this.level(e)]??null}buy(e){let t=this.price(e);return t===null||!this.economy.spend(t)?!1:(this.levels[e]=this.level(e)+1,!0)}get seats(){return as.tables.seats[this.level(`tables`)]}get tips(){return as.stall.tips[this.level(`stall`)]}get patience(){return as.tea.patience[this.level(`tea`)]}get recipes(){return Object.values(h0).filter(({id:e})=>this.sells(e))}get sauces(){return f0.filter(({needs:e})=>!e.length||e.some(e=>this.sells(e))).map(({id:e})=>e)}get extras(){return m0.filter(({id:e})=>this.owns(`extra_${e}`)).map(({id:e})=>e)}#e(e){return Math.round(e*ss[this.city].price/10)*10}prepare(e,t=null){let n=h0[e];return{...n,price:this.#e(n.price),extraPrice:t?this.#e(m0.find(({id:e})=>e===t).price):0,cookTimeSeconds:n.cookTimeSeconds*as.steamer.cookTime[this.level(`steamer`)]}}chooseOrder(e,t=!1){let n=this.recipes.flatMap(e=>Array(e.main||t&&e.sauces.includes(`jhol`)?3:1).fill(e)),r=n[Math.floor(e()*n.length)],i=r.sauces.filter(e=>this.sauces.includes(e)),a={recipeId:r.id,sauce:i[Math.floor(e()*i.length)]},o=this.extras.flatMap(e=>t&&[`tea`,`coffee`].includes(e)?[e,e,e]:[e]);return o.length&&e()<.6&&(a.extra=o[Math.floor(e()*o.length)]),a}get otherCities(){return Object.keys(ss).filter(e=>e!==this.city&&(e===`kathmandu`||this.owns(e)))}travel(e){return e===this.city||!(e in ss)||e!==`kathmandu`&&!this.owns(e)?!1:(this.city=e,!0)}endDay(){let e=is.reduce((e,{id:t,wage:n=0})=>e+(this.owns(t)?n:0),0),t=this.otherCities.length*400;t&&this.economy.earn(t);let n=Math.min(e,this.economy.money);n&&this.economy.spend(n);let r={day:this.day,...this.economy.today,wages:n,otherStall:t};return this.day+=1,this.economy.startDay(),r}},ev=class{constructor(e){this.bus=e,this.#e({}),e.on(G.CUSTOMER_PAID,({total:e,stars:t})=>{this.platesServed+=1,this.today.plates+=1,this.today.earned+=e,t===3&&(this.perfectPlates+=1),this.earn(e)}),e.on(G.ORDER_CANCELLED,()=>{this.customersLost+=1,this.today.lost+=1})}earn(e){if(!Number.isFinite(e)||e<0)throw RangeError(`Invalid amount: ${e}`);this.money+=e,this.bus.emit(G.MONEY_CHANGED,{money:this.money,change:e})}spend(e){if(!Number.isFinite(e)||e<0)throw RangeError(`Invalid amount: ${e}`);return e>this.money?!1:(this.money-=e,this.bus.emit(G.MONEY_CHANGED,{money:this.money,change:-e}),!0)}startDay(){this.today={earned:0,plates:0,lost:0}}load(e={}){this.#e(e),this.bus.emit(G.MONEY_CHANGED,{money:this.money,change:0})}get progress(){let{money:e,platesServed:t,perfectPlates:n,customersLost:r}=this;return{money:e,platesServed:t,perfectPlates:n,customersLost:r}}#e({money:e=e_.startingMoney,platesServed:t=0,perfectPlates:n=0,customersLost:r=0}){Object.assign(this,{money:e,platesServed:t,perfectPlates:n,customersLost:r}),this.startDay()}},tv=class{constructor(){this.city=`kathmandu`,this.load()}load({home:e=null,homes:t={}}={}){this.doors=Object.fromEntries(Object.entries({...t,kathmandu:e}).filter(([,e])=>Array.isArray(e)&&e.length===3&&e.every(Number.isFinite)&&Math.hypot(e[0],e[1])<5e3))}get door(){return this.doors[this.city]??null}move(e,t,n){this.doors[this.city]=[e,t,n].map(e=>Math.round(e*100)/100)}get progress(){let{kathmandu:e=null,...t}=this.doors;return{home:e,...Object.keys(t).length&&{homes:t}}}},nv=(e,t,n)=>r=>Math.min(n,e+Math.floor((r-1)/t)),rv=[[{id:`plates`,target:nv(3,3,7)},{id:`earn`,target:(e,{price:t})=>Math.round(t*Math.min(5.5,2.5+e*.25)/50)*50}],[{id:`perfect`,target:nv(2,3,5)},{id:`streak`,target:nv(2,4,4)}],[{id:`neat`,target:nv(6,2,16),without:`cook`},{id:`liked`,target:nv(1,4,3)},{id:`kept`,target:()=>1}]],iv=[{id:`new`,goals:0},{id:`favourite`,goals:3},{id:`neighbourhood`,goals:8},{id:`city`,goals:16},{id:`master`,goals:30}],av=.05,ov={tip:10,most:50},sv=class{constructor(e,t){this.bus=e,this.list=[],this.load(),e.on(G.CUSTOMER_PAID,({total:e})=>{this.#n(`plates`,1),this.#n(`earn`,e)}),e.on(G.ORDER_SERVED,({stars:e})=>{e===3&&this.#n(`perfect`,1),e<3&&(this.#e=0),this.#r(`streak`,t.count-this.#e)}),e.on(G.MOMO_FOLDED,({neat:e})=>{e&&this.#n(`neat`,1)}),e.on(G.CUSTOMER_ANSWERED,({liked:e})=>{e&&this.#n(`liked`,1)}),e.on(G.ORDER_CANCELLED,()=>{this.#e=0;let e=this.#t(`kept`);e&&(e.failed=!0)}),this.streak=t}#e=0;load({goalsReached:e=0}={}){this.reached=e}get progress(){return{goalsReached:this.reached}}start(e,{price:t,cook:n=!1}){this.#e=this.streak.count,this.list=rv.map((r,i)=>{let a=r.filter(({without:e})=>!(e===`cook`&&n)),{id:o,target:s}=a[(e*(i+1)+i+Math.floor(e/3))%a.length];return{id:o,target:s(e,{price:t}),value:0,done:!1,failed:!1,reward:(e=>50+10*Math.min(15,e))(e)}})}finish({plates:e,lost:t}){e>0&&t===0&&this.#n(`kept`,1)}get done(){return this.list.filter(e=>e.done).length}get earned(){return this.list.reduce((e,{done:t,reward:n})=>e+(t?n:0),0)}get rank(){return iv.findLastIndex(({goals:e})=>this.reached>=e)}get tips(){return 1+this.rank*av}get missing(){let e=iv[this.rank+1];return e?e.goals-this.reached:null}#t(e){return this.list.find(t=>t.id===e)}#n(e,t){let n=this.#t(e);n&&this.#r(e,n.value+t)}#r(e,t){let n=this.#t(e);if(!n||n.done||n.failed||(n.value=Math.min(n.target,Math.max(n.value,t)),n.value<n.target))return;let r=this.rank;n.done=!0,this.reached+=1,this.bus.emit(G.GOAL_REACHED,{goal:n,newRank:this.rank>r?iv[this.rank].id:null})}},cv=class{constructor(e){this.load(),e.on(G.CUSTOMER_PAID,()=>{this.guests=Math.max(0,this.guests-1)})}load({restedGuests:e=0}={}){this.guests=Math.min(u.most,e),this.startDay()}startDay(){this.visited=new Set}relax(e,t=u.guests){return!this.visited.has(e)&&(this.visited.add(e),this.guests=Math.min(u.most,this.guests+t),!0)}snack(){this.guests=Math.min(u.most,this.guests+1)}get tips(){return this.guests>0?u.tips:1}get progress(){return{restedGuests:this.guests}}},lv=class{constructor(e){this.load(),e.on(G.ORDER_SERVED,({stars:e})=>{this.count=e===3?this.count+1:0,this.best=Math.max(this.best,this.count)}),e.on(G.ORDER_CANCELLED,()=>{this.count=0})}load({streak:e=0,bestStreak:t=0}={}){this.count=e,this.best=Math.max(e,t)}get tip(){return Math.min(ov.most,Math.max(0,this.count-1)*ov.tip)}get progress(){return{streak:this.count,bestStreak:this.best}}};function uv(e,t=[]){e.updateWorldMatrix(!0,!0);let n=e.matrixWorld.clone().invert(),r=new Map,i=e=>{if(!t.includes(e)){if(e.isMesh&&!e.isInstancedMesh&&!Array.isArray(e.material)){let t=`${e.material.uuid}:${e.castShadow}:${e.receiveShadow}`;r.has(t)||r.set(t,[]),r.get(t).push(e)}e.children.forEach(i)}};e.children.forEach(i);for(let t of r.values()){if(t.length<2)continue;let r=t.map(e=>e.geometry.clone().applyMatrix4(new no().multiplyMatrices(n,e.matrixWorld))),i=new H(_r(r),t[0].material);i.castShadow=t[0].castShadow,i.receiveShadow=t[0].receiveShadow,r.forEach(e=>e.dispose()),t.forEach(e=>e.removeFromParent()),e.add(i)}return e}var dv=[{hour:10,sun:[0xfff0d8,2.7],sky:[0xdcebff,9071184,1.35],colors:[5211846,8828124,0xc4dcea,0xf3ead6],fog:0xd9dcd8,lamp:4},{hour:16,sun:[0xffe2b4,2.8],sky:[0xfff0dc,8740927,1.25],colors:[5932989,0x9dbad2,0xead9b8,0xffe0ad],fog:0xe6cfae,lamp:6},{hour:17.7,sun:[0xffcf94,2.9],sky:[0xffe3c4,8014390,1.05],colors:[4012648,0xa5617a,0xf0a068,0xffd9a0],fog:0xe9a878,lamp:9},{hour:18.9,sun:[0xd99a9c,1.25],sky:[0xb79cc0,6045768,.95],colors:[1843528,4995692,0x9c5a78,0xd98a70],fog:8216440,lamp:17},{hour:20,sun:[9676508,.75],sky:[8359108,4864576,.85],colors:[659238,1317692,2304594,3816034],fog:3092818,lamp:24}],fv=.3,pv=[[10,.5],[12.5,.15],[16,.2],[18.5,.6],[21,.7]],mv=110,hv={x:9,top:6.5,from:-9.5,to:3.2,drops:620,speed:9},gv=(e,t,n,r)=>r.setHex(e).lerp(new V(t),n),_v=class{constructor(e){this.view=e,this.root=new N,this.rain=function(){let e=new Float32Array(hv.drops*6);for(let t=0;t<hv.drops;t++){let n=(Math.random()*2-1)*hv.x,r=Math.random()*hv.top,i=hv.from+Math.random()*(hv.to-hv.from);e.set([n,r,i,n+.02,r+.24,i],t*6)}let t=new dr;t.setAttribute(`position`,new _a(e,3));let n=new ua(t,new ge({color:0xd5e2ee,transparent:!0,opacity:.55,depthWrite:!1}));return n.frustumCulled=!1,n}(),this.festivals={dashain:function(){let e=new N,t=[0xd8412f,0xf0b52e,4164180,3831992,0xe9e2d0].map(e=>new fa({color:e,side:2})),n=e=>new mo(new sr(e.map(([e,t])=>new ns(e,t)))),r=new N,i=n([[-.13,0],[.13,0],[0,-.3]]);for(let[e,n,a,o,s,c]of[[-9,3.5,-3.8,-2.9,3.3,-1.6],[2.9,3.3,-1.6,9,3.5,-3.8],[-10,3.1,-8,0,2.5,-8],[0,2.5,-8,10,3.1,-8]]){let l=new or(new S(e,n,a),new S((e+o)/2,Math.min(n,s)-.5,(a+c)/2),new S(o,s,c));for(let e=0;e<22;e++){let n=new H(i,t[e%5]);n.position.copy(l.getPoint(e/21)),r.add(n)}}let a=n([[0,.42],[.36,0],[0,-.42],[-.36,0]]),o=n([[-.02,-.4],[.02,-.4],[.09,-.95],[.02,-.95]]);return e.userData.kites=[[-6.3,4.1,-8.6],[-3.9,4.5,-9],[4.6,4.4,-8.8],[6.9,3.9,-8.4]].map(([n,r,i],s)=>{let c=new N;return c.add(new H(a,t[s]),new H(o,t[(s+1)%5])),Object.assign(c.userData,{x:n,y:r,z:i}),e.add(c),c}),e.add(uv(r)),e}(),tihar:function(){let e=new N,t=new N,n=new ra({color:0xa4552f}),r=new fa({color:0xffc04a}),i=new fa({color:0xff8a2a,transparent:!0,opacity:.22,depthWrite:!1}),a=[0xf0941f,0xf7bb2e].map(e=>new ra({color:e,emissive:e,emissiveIntensity:.3})),o=new cr(.075,.045,.045,12),s=new fo(.026,8,8).scale(1,1.9,1),c=new fo(.11,10,8),l=[];for(let e=-6.6;e<=6.7;e+=.55)l.push([e,.09,-4.52]);for(let e of[-2.55,-2.2,-1.85,2.2,2.55])l.push([e,.02,1.15]);let u=l.map(([e,a,l])=>{let u=new H(o,n),d=new H(c,i),f=new H(s,r);return u.position.set(e,a+.022,l),f.position.set(e,a+.085,l),d.position.copy(f.position),t.add(u,d),f});e.userData.flames=[0,1,2,3].map(t=>{let n=new N;return u.filter((e,n)=>n%4===t).forEach(e=>n.add(e)),e.add(n),uv(n)});let d=new C(.07,0);for(let[e,n,r,i]of[[-9,-5.5,2.7,-8.5],[-5.5,-2,2.7,-8.5],[2,5.5,2.7,-8.5],[5.5,9,2.7,-8.5]]){let o=new or(new S(e,r,i),new S((e+n)/2,r-.8,i),new S(n,r,i));for(let e=0;e<26;e++){let n=new H(d,a[e%2]);n.position.copy(o.getPoint(e/25)),t.add(n)}}let f=new fo(.04,6,5),p=[0xffd070,0xff9a50,0xfff0b0].map(e=>new fa({color:e}));for(let e=-9;e<=9;e+=.9)for(let n=0;n<9;n++){let r=new H(f,p[(n+Math.round(e))%3<0?0:(n+Math.round(e))%3]);r.position.set(e,4.9-n*.24,-9.35),t.add(r)}return e.add(uv(t)),e}()},this.splashes=function(){let e=new fa({color:0x9fb2c4,transparent:!0,blending:2,depthWrite:!1,fog:!1}),t=new le(new mr(.72,1,14).rotateX(-Math.PI/2),e,mv);return t.instanceColor=new F(new Float32Array(330),3),t.frustumCulled=!1,t.userData.drops=Array.from({length:mv},()=>({x:0,z:0,age:1+Math.random()})),t}(),this.root.add(this.rain,this.splashes,...Object.values(this.festivals)),this.time=0,this.shown=null,this.wetness=0,this.matrix=new no}setStreet(e,t,n=null){this.hills=n,this.street=e,this.stall=t,this.view.effects.lake={pokhara:.75,chitwan:.5}[e.userData.city]??0,this.shown=null}update(e,{hour:t,raining:n,festival:r}){this.time+=e,this.rain.visible=this.splashes.visible=n,this.#e(e,n);for(let[e,t]of Object.entries(this.festivals))t.visible=e===r;n&&(this.#n(e),this.#t(e)),r===`dashain`&&this.#r(),r===`tihar`&&this.festivals.tihar.userData.flames.forEach((e,t)=>{e.scale.y=1+Math.sin(this.time*9+t*2)*.2});let i=`${Math.round(t*12)}:${n}`;if(i===this.shown)return;this.shown=i;let a=dv.findIndex(e=>e.hour>=t),o=a<0?dv.length-1:Math.max(1,a),s=dv[o-1],c=dv[o],l=_.clamp((t-s.hour)/(c.hour-s.hour),0,1),u=(e,t)=>_.lerp(e,t,l),{sun:d,sky:f,lamp:p}=this.view.lights,{scene:m}=this.view;gv(s.sun[0],c.sun[0],l,d.color),d.intensity=u(s.sun[1],c.sun[1])*(n?.4:1),gv(s.sky[0],c.sky[0],l,f.color),gv(s.sky[1],c.sky[1],l,f.groundColor),f.intensity=u(s.sky[2],c.sky[2])*(n?1.1:1),p.intensity=u(s.lamp,c.lamp)+(n?5:0);let h=new V(9148067).multiplyScalar(u(t<17?1:.8,t>18?.2:.8)),g=new V,v=(e,t)=>gv(e,t,l,g).lerp(h,n?.75:0);m.background.paint(s.colors.map((e,t)=>v(e,c.colors[t]).getStyle())),m.fog.color.copy(v(s.fog,c.fog)),this.hills?.color.copy(m.fog.color).multiplyScalar(.8).lerp(g.set(this.hills.userData.tint??7311280),(this.hills.userData.strength??.35)*Math.min(1,d.intensity/2.5)),m.environmentIntensity=.12+.05*d.intensity;let y=Math.max(1,pv.findIndex(([e])=>e>=t)),[b,x]=pv[y-1],[S,C]=pv[y];this.view.effects.mist=Math.max(n?.9:0,_.mapLinear(_.clamp(t,b,S),b,S,x,C))*(this.hills?fv:this.street.userData.mist??1);let ee=_.smoothstep(t,16.5,19)+(n?.3:0);this.stall.signMaterial.emissiveIntensity=Math.min(1,ee)*.75,this.street.userData.glowing.forEach(e=>{e.userData.base??=e.emissiveIntensity,e.emissiveIntensity=e.userData.base*(.7+1.1*Math.min(1,ee))})}#e(e,t){let n=this.wetness;this.wetness=_.clamp(n+e*(t?.25:-.05),0,1),this.view.effects.wet=this.wetness,(this.wetness!==n||this.wetStreet!==this.street)&&(this.wetStreet=this.street,this.street.userData.wet.forEach(e=>{e.roughness=1-.55*this.wetness,e.color.setScalar(1-.22*this.wetness)}))}#t(e){let{drops:t}=this.splashes.userData;t.forEach((t,n)=>{if(t.age+=e*3.2,t.age>=1){do t.x=(Math.random()*2-1)*hv.x,t.z=hv.from+Math.random()*(hv.to-hv.from);while(Math.abs(t.x)<3&&t.z>-.95&&t.z<1.05);t.age%=1}let r=.015+t.age*.065;this.matrix.makeScale(r,1,r).setPosition(t.x,.045,t.z),this.splashes.setMatrixAt(n,this.matrix);let i=(.25+.5*Math.min(1,this.view.lights.sun.intensity))*(1-t.age);this.splashes.instanceColor.setXYZ(n,i,i,i)}),this.splashes.instanceMatrix.needsUpdate=this.splashes.instanceColor.needsUpdate=!0}#n(e){let{position:t}=this.rain.geometry.attributes;for(let n=0;n<t.count;n+=2){let r=t.getY(n)-hv.speed*e,i=t.getX(n),a=t.getZ(n),o=Math.abs(i)<3&&a>-.95&&a<1.05;r<(o?2.8:0)&&(r+=hv.top-(o?2.8:0)),t.setY(n,r),t.setY(n+1,r+.24)}t.needsUpdate=!0}#r(){this.festivals.dashain.userData.kites.forEach((e,t)=>{let n=this.time*.5+t*2.1;e.position.set(e.userData.x+Math.sin(n)*.8,e.userData.y+Math.sin(n*1.7)*.22,e.userData.z),e.rotation.z=Math.sin(n*1.3)*.35})}},{smoothstep:ey,clamp:ty}=_,ny=(e,t,n,r=.3)=>ey(e,t,t+r)*(1-ey(e,n-r,n)),ry=6.5;function iy(e,t){let n=t+e*2.3,r=Math.floor(n/ry);return{kind:(r*5+e*3)%4,part:n-r*ry,seed:r}}function ay(e,t,n){let{kind:r,part:i,seed:a}=iy(e,t),o=ny(i,.2,6.2,.5);return r===1&&n!==null?{mood:`happy`,talk:o*ny(i%2.6,0,2.2,.3),look:[n*o,0]}:r===2||r===1?{mood:`okay`,phone:o}:r===3?{mood:`impatient`,look:[Math.sin(t*1.3)*.7,0]}:{mood:`hungry`,look:[Math.sin(a*3)*.25,.12*o]}}function oy(e,t,n,r){let i={mood:n>.45?`happy`:n>.15?`impatient`:`unhappy`,restless:n<.3};if(r)return{...i,talk:1,look:[0,.03]};if(i.restless)return i;let{kind:a,part:o,seed:s}=iy(e,t),c=ny(o,.2,6.1,.5);return a===0?{...i,phone:c,mood:n>.45?`okay`:i.mood}:a===1?{...i,mood:n>.45?`hungry`:i.mood,look:[Math.sin(s)*.5*c,.24*c]}:a===2?{...i,look:[Math.sin(t*.9)*.75*c,-.04]}:i}var sy=[.1,.34,.47,.72,.84,.95],cy=[.14,.28],ly=[.54,.67],uy=[.24,.9];function dy(e,t,n){let r=1/t,i=0;for(let t of sy)i=Math.max(i,Math.exp(-(((e-t)/(.32*r))**2)));let a=ny(e,...cy,.25*r),o=ny(e,...ly,.3*r),s=n===null?0:Math.max(ny(e,uy[0]+.04,.315,.2*r),ny(e,.74,.815,.15*r)),c=n===null?0:ny(e,uy[0],.42,.3*r);return{sit:1,bite:i,hot:a,drink:o,talk:s*.9,chewing:!a&&!o&&!s,mood:a?`hungry`:`happy`,look:[c*(n??0),0]}}function fy(e,t){return{pay:ny(e,.02,.45,.12),talk:ny(e,.45,.92,.1),mood:t,look:[.12,ty(.3-e,0,.2)]}}var py=class{constructor(e){this.points=e,this.lengths=e.slice(1).map((t,n)=>t.distanceTo(e[n])),this.total=this.lengths.reduce((e,t)=>e+t,0)}at(e,t){let n=e*this.total,r=0;for(;r<this.lengths.length-1&&n>this.lengths[r];)n-=this.lengths[r++];return t.lerpVectors(this.points[r],this.points[r+1],Math.min(1,n/this.lengths[r])),Math.atan2(this.points[r+1].x-this.points[r].x,this.points[r+1].z-this.points[r].z)}},my={arrive:new py(r.arrive),toSeat:r.toSeat.map(e=>new py(e)),toPay:r.toPay.map(e=>new py(e)),leave:r.leave.map(e=>new py(e)),giveUp:new py(r.giveUp)},hy=.16,gy=new Set([q.STEPPING_UP,q.ARRIVING,q.ORDERING,q.WAITING,q.RECEIVING,q.PAYING]),_y=2.4,e2=2.1,t2=class{constructor(e){this.stall=e,this.root=new N,this.people=new Map,this.moving=!1,this.simple=!1}change(e,t){if(t===q.ARRIVING||t===q.QUEUING){let n=new I(e.customer);this.root.add(n.root),t===q.QUEUING&&n.root.position.copy(ca),this.people.set(e.id,{visit:e,person:n,time:Math.random()*3,speaksUntil:0,stride:0,turn:-Math.PI/2})}else t===q.SEATING?this.people.get(e.id).person.givePlate(this.stall.createServedPlate()):t===q.GONE&&(this.people.get(e.id).person.dispose(),this.people.delete(e.id))}clear(){this.people.forEach(({person:e})=>e.dispose()),this.people.clear()}speechAnchor(e,t=new S){let n=this.people.get(e.id);return n?(n.person.head.getWorldPosition(t),t.x+=e.seat===null?.24:-.24,t.y+=.12,t):t.set(0,1.6,-1.5)}update(e,t){this.moving=!1;for(let n of this.people.values())this.#e(n,e,t)}#e(e,t,n){let{visit:r,person:i}=e,{state:a,seat:o,result:s}=r,c=n.progress(r);e.time+=t;let l={time:e.time,mood:`okay`},{position:u}=i.root,d=0,f=(t,n)=>{let r=u.clone();d=t.at(n,u),e.stride+=r.distanceTo(u)>1?0:r.distanceTo(u)*4.6/i.height,l.stride=e.stride,l.walk=+(n>0&&n<1)},p=n=>{let r=u.distanceTo(n),a=Math.min(r,e2*t);return r<.01||(d=Math.atan2(n.x-u.x,n.z-u.z),u.lerp(n,a/r),e.stride+=a*4.6/i.height,l.stride=e.stride,l.walk=1,!1)};switch(a){case q.QUEUING:p(me[r.place])&&(d=-Math.PI/2+.55),e.inLine=!l.walk,e.inLine?Object.assign(l,ay(r.id,e.time,this.#t(r))):l.mood=`okay`;break;case q.STEPPING_UP:p(nn),l.mood=`happy`;break;case q.ARRIVING:f(my.arrive,c),c>.97&&(d=0),l.mood=`happy`;break;case q.ORDERING:u.copy(nn),l.wave=Math.sin(Math.min(1,c*1.6)*Math.PI),l.talk=+(c>.5),l.mood=`happy`;break;case q.WAITING:u.copy(nn),Object.assign(l,oy(r.id,e.time,n.patienceLeft,e.time<e.speaksUntil));break;case q.RECEIVING:l.carry=Math.min(1,c*1.5),l.mood=`happy`;break;case q.SEATING:{let e=Math.min(1,c/.84);f(my.toSeat[o],e),l.sit=_.smoothstep(c,.84,1),l.carry=1,l.mood=`happy`,e===1&&(d=0);break}case q.EATING:my.toSeat[o].at(1,u),Object.assign(l,dy(c,t_.seconds.eating,this.#n(r))),i.showGlass(!l.drink),this.#r(i,c);break;case q.SETTLING:i.showGlass(!1),i.served&&(i.served.plate.visible=!1),l.mood=s.mood,l.sit=1-_.smoothstep(c,0,hy),f(my.toPay[o],Math.max(0,(c-hy*.7)/(1-hy*.7))),(l.sit>.4||c===1)&&(d=0);break;case q.PAYING:my.toPay[o].at(1,u),Object.assign(l,fy(c,s.mood));break;case q.LEAVING:l.mood=s?.mood??`unhappy`,r.place!==null&&!s&&e.visitedCounter===void 0?p(ca):o===null?f(my.giveUp,c):(f(my.leave[o],c),l.wave=l.mood===`unhappy`?0:Math.sin(Math.min(1,c*3.2)*Math.PI))}let m=Math.atan2(Math.sin(d-e.turn),Math.cos(d-e.turn));e.turn+=m*Math.min(1,t*11),i.root.rotation.y=e.turn,i.setSimple(this.simple&&!gy.has(a)),i.pose(l),a===q.ORDERING&&(e.visitedCounter=!0),this.moving||=a!==q.WAITING&&!(a===q.QUEUING&&e.inLine)}speaks(e){let t=this.people.get(e.id);t&&(t.speaksUntil=t.time+_y)}#t({place:e}){if(e===null)return null;for(let{visit:t,inLine:n}of this.people.values())if(n&&t.state===q.QUEUING&&Math.abs(t.place-e)===1)return t.place>e?1:-.55;return null}#n({id:e,seat:t}){for(let{visit:n}of this.people.values())if(n.id!==e&&n.state===q.EATING&&n.seat!==t&&n.seat>>1==t>>1)return t%2?.95:-.95;return null}#r({served:e},t){if(!e)return;let n=e.count-Math.floor(t*e.count+.001);n!==e.left&&(e.left=n,e.show(n))}},n2=class extends lo{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new aa;e.deleteAttribute(`uv`);let t=new ga({side:1}),n=new ga,r=new co(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new H(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new le(e,n,6),o=new ei;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new H(e,r2(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new H(e,r2(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new H(e,r2(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new H(e,r2(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new H(e,r2(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new H(e,r2(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function r2(e){return new ra({color:0,emissive:0xffffff,emissiveIntensity:e})}var i2=`
  uniform sampler2D picture;
  uniform highp sampler2D depths;
  uniform mat4 toWorld, toScreen;
  uniform vec3 eye, haze, sunDirection, sunColor, lampPosition, lampColor, horizon;
  uniform float mist, wet, lake, time;
  uniform vec2 pixel;
  varying vec2 vUv;

  float hash(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }
  float noise(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  vec3 worldAt(vec2 uv, float depth) {
    vec4 p = toWorld * vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }

  float luma(vec3 c) {
    return dot(c / (1.0 + c), vec3(0.299, 0.587, 0.114));
  }
  /** Fast approximate anti-aliasing: blends along the direction of an edge. */
  vec3 smoothPicture(vec2 uv) {
    vec3 middle = texture2D(picture, uv).rgb;
    float m = luma(middle);
    float a = luma(texture2D(picture, uv + pixel * vec2(-1, -1)).rgb), b = luma(texture2D(picture, uv + pixel * vec2(1, -1)).rgb);
    float c = luma(texture2D(picture, uv + pixel * vec2(-1, 1)).rgb), d = luma(texture2D(picture, uv + pixel * vec2(1, 1)).rgb);
    float low = min(m, min(min(a, b), min(c, d))), high = max(m, max(max(a, b), max(c, d)));
    if (high - low < max(0.02, high * 0.1)) return middle;
    vec2 along = vec2((c + d) - (a + b), (a + c) - (b + d));
    along /= min(abs(along.x), abs(along.y)) + max((a + b + c + d) * 0.03, 0.008);
    along = clamp(along, -3.0, 3.0) * pixel;
    vec3 near = 0.5 * (texture2D(picture, uv - along / 6.0).rgb + texture2D(picture, uv + along / 6.0).rgb);
    vec3 wide = near * 0.5 + 0.25 * (texture2D(picture, uv - along * 0.5).rgb + texture2D(picture, uv + along * 0.5).rgb);
    float w = luma(wide);
    // Keeps some of the original, so that small letters stay readable.
    return mix(middle, w < low || w > high ? near : wide, 0.7);
  }

  /** The colour a ray meets. The last number is how sure we are. */
  vec4 reflection(vec3 from, vec3 direction, float jitter) {
    float travelled = 0.05 + jitter * 0.12, stride = 0.14;
    for (int i = 0; i < 26; i++) {
      vec3 p = from + direction * travelled;
      vec4 clip = toScreen * vec4(p, 1.0);
      vec2 uv = clip.xy / clip.w * 0.5 + 0.5;
      if (clip.w <= 0.0 || any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) break;
      float depth = texture2D(depths, uv).x;
      float behind = distance(eye, p) - distance(eye, worldAt(uv, depth));
      if (depth < 1.0 && behind > 0.0 && behind < stride * 1.6 + 0.12) {
        vec2 edge = smoothstep(vec2(0.0), vec2(0.08), uv) * smoothstep(vec2(0.0), vec2(0.08), 1.0 - uv);
        return vec4(texture2D(picture, uv).rgb, edge.x * edge.y);
      }
      travelled += stride;
      stride *= 1.13;
    }
    return vec4(horizon, 0.0);
  }

  void main() {
    vec3 color = smoothPicture(vUv);
    float depth = texture2D(depths, vUv).x;
    bool sky = depth >= 1.0;
    vec3 place = worldAt(vUv, depth);
    vec3 sight = place - eye;
    float far = length(sight);
    sight /= far;
    float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

    float shine = 0.0;
    if (!sky && place.y < 0.06) {
      float puddles = smoothstep(0.38, 0.62, noise(vec3(place.xz * 0.75, 3.0)) * 0.7 + noise(vec3(place.xz * 2.6, 9.0)) * 0.3);
      shine = lake > 0.0 && place.z < -11.2 ? lake : wet * mix(0.35, 1.0, puddles);
    }
    if (shine > 0.01) {
      float ripple = lake > 0.0 && place.z < -11.2 ? 0.035 : 0.012 + 0.012 * wet;
      vec2 wave = vec2(noise(vec3(place.xz * 7.0, time * 1.6)), noise(vec3(place.zx * 7.0, time * 1.6 + 40.0))) - 0.5;
      vec3 normal = normalize(vec3(wave.x * ripple, 1.0, wave.y * ripple));
      vec4 seen = reflection(place, reflect(sight, normal), grain);
      float glancing = pow(1.0 - clamp(-sight.y, 0.0, 1.0), 3.0);
      color *= 1.0 - 0.32 * shine;
      color = mix(color, mix(horizon, seen.rgb, seen.a), shine * (0.1 + 0.62 * glancing));
    }

    vec3 glow = vec3(0.0);
    float clear = 1.0;
    if (mist > 0.005) {
      float near = 7.0, end = min(far, 46.0);
      float size = max(0.0, end - near) / float(9);
      float forward = 0.35 + 0.65 * pow(clamp(dot(sight, sunDirection) * 0.5 + 0.5, 0.0, 1.0), 3.0);
      for (int i = 0; i < 9; i++) {
        vec3 p = eye + sight * (near + (float(i) + grain) * size);
        // Little mist over the counter, so that the food stays easy to see.
        float street = smoothstep(1.2, -3.5, p.z);
        float drift = noise(p * vec3(0.32, 0.6, 0.32) + vec3(time * 0.09, -time * 0.02, 0.0));
        float density = mist * mix(0.18, 1.0, street) * exp(-max(p.y, 0.0) * 0.42) * smoothstep(0.12, 0.85, drift) * 0.16;
        vec3 toLamp = lampPosition - p;
        vec3 light = haze * 0.85 + sunColor * forward * 0.1 + lampColor / (1.0 + dot(toLamp, toLamp) * 1.4);
        float kept = exp(-density * size);
        glow += clear * (1.0 - kept) * light;
        clear *= kept;
      }
    }
    // The painted sky is shown as it is. Everything else goes through the film look.
    gl_FragColor = sky ? vec4(color * clear + toneMapping(glow), 1.0) : vec4(toneMapping(color * clear + glow), 1.0);
    #include <colorspace_fragment>
  }`,a2=class{fog=!0;reflections=!0;resting=!1;mist=0;wet=0;lake=0;constructor(e,t,n,r){Object.assign(this,{renderer:e,scene:t,camera:n,lights:r}),this.target=new rn(1,1,{type:nt,format:dn}),this.target.depthTexture=new k(1,1,re);let i=[`mist`,`wet`,`lake`,`time`],a=[`haze`,`sunColor`,`lampColor`,`horizon`],o=[`eye`,`sunDirection`,`lampPosition`];this.uniforms={picture:{value:this.target.texture},depths:{value:this.target.depthTexture},toWorld:{value:new no},toScreen:{value:new no},pixel:{value:new ns},...Object.fromEntries(i.map(e=>[e,{value:0}])),...Object.fromEntries(a.map(e=>[e,{value:new V}])),...Object.fromEntries(o.map(e=>[e,{value:new S}]))};let s=new _o({uniforms:this.uniforms,fragmentShader:i2,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`}),c=new dr;c.setAttribute(`position`,new fi([-1,-1,0,3,-1,0,-1,3,0],3)),c.setAttribute(`uv`,new fi([0,0,2,0,0,2],2));let l=new H(c,s);l.frustumCulled=!1,this.pass=new lo().add(l)}get active(){return this.fog||this.reflections}setSize(){let{width:e,height:t}=this.renderer.getDrawingBufferSize(new ns);this.target.setSize(e,t),this.uniforms.pixel.value.set(1/e,1/t)}compile(){let e=this.compiling,t=this.#e();return this.compiling=Promise.allSettled([e,t]),t}async#e(){this.renderer.setRenderTarget(this.active?this.target:null);let e=this.renderer.compile(this.scene,this.camera);this.renderer.setRenderTarget(null),this.active&&this.renderer.compile(this.pass,this.camera).forEach(t=>e.add(t));let t=e=>{let t=this.renderer.properties.get(e).currentProgram;return t?.program!==void 0&&!t.isReady()},n=performance.now()+15e3;for(;performance.now()<n&&[...e].some(t);)await new Promise(e=>setTimeout(e,10))}render(e){let{renderer:t,scene:n,camera:r,uniforms:i,lights:a}=this;if(!this.active)return t.info.autoReset=!0,t.render(n,r);t.info.autoReset=!1,t.info.reset(),t.setRenderTarget(this.target),t.render(n,r),t.setRenderTarget(null);let o=+!this.resting;i.time.value=(i.time.value+e)%1e3,i.mist.value=this.fog?this.mist*o:0,i.wet.value=this.reflections?this.wet*o:0,i.lake.value=this.reflections?this.lake*o:0,i.toWorld.value.multiplyMatrices(r.matrixWorld,r.projectionMatrixInverse),i.toScreen.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i.eye.value.copy(r.position),i.haze.value.copy(n.fog.color),i.horizon.value.copy(n.fog.color),i.sunDirection.value.copy(a.sun.position).sub(a.sun.target.position).normalize(),i.sunColor.value.copy(a.sun.color).multiplyScalar(a.sun.intensity),i.lampPosition.value.copy(a.lamp.position),i.lampColor.value.copy(a.lamp.color).multiplyScalar(a.lamp.intensity*.05),t.render(this.pass,r)}},o2=34,s2=52,c2=6.1,l2=8.1,u2=new S(0,1.62,0),d2=[0,2.55,.35],f2=new S(.1,.25,1).normalize(),p2=new S(.1,.155,1).normalize(),m2=3.3,h2=44,g2=1.5,_2=1.08,e4={computer:{most:2,least:.75,shadows:2048,shadowEvery:2},phone:{most:1.75,least:1.1,shadows:1024,shadowEvery:3}},t4=()=>new Promise(e=>{requestAnimationFrame(()=>setTimeout(e)),setTimeout(e,100)}),n4=class{constructor(e,{phone:t=!1}={}){this.quality={...e4[t?`phone`:`computer`]},this.level=0,this.focus=this.focusTarget=0,this.free=!1,this.sight={from:7,to:36},this.direction=f2,this.menu=!0,this.renderer=new gg({canvas:e,antialias:!0}),this.renderer.debug.checkShaderErrors=new URLSearchParams(location.search).has(`debug`),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,this.quality.most)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.shadowMap.autoUpdate=!1,this.shadowsSettled=!1,this.sample={time:0,frames:0},this.slowSamples=0,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1,this.scene=new lo,this.scene.background=x(),this.scene.environmentIntensity=.26,this.scene.fog=new ot(0xe9a878,14,42),this.camera=new oi(o2,1,.5,80),this.resizeListeners=[],this.#t(),this.effects=new a2(this.renderer,this.scene,this.camera,this.lights),this.resize(),window.addEventListener(`resize`,this.resize)}async prepare(){await t4(),await tt(t4),this.#e(),await t4(),await this.effects.compile(),this.refreshShadows()}#e(){let e=new pl(this.renderer);this.scene.environment=e.fromScene(new n2,.04).texture,e.dispose()}#t(){let e=new rs(0xffe3c4,8014390,1.05);this.scene.add(e);let t=new E(0xffcf94,2.9);t.position.set(-4.5,7.5,6.5),t.target.position.set(0,.8,0),t.castShadow=!0,t.shadow.mapSize.setScalar(this.quality.shadows),Object.assign(t.shadow.camera,{left:-6,right:6,top:5,bottom:-5,near:1,far:22}),t.shadow.bias=-4e-4,t.shadow.normalBias=.025,this.scene.add(t,t.target);let n=new co(0xffb45e,9,7,1.8);n.position.set(...d2),this.scene.add(n),this.lights={sky:e,sun:t,lamp:n}}onResize(e){this.resizeListeners.push(e),e(this.renderer.domElement.height)}resize=()=>{let e=window.innerWidth,t=window.innerHeight;if(e===0||t===0)return;this.size={width:e,height:t},this.renderer.setSize(e,t,!1),this.effects.setSize();let n=this.free?0:us(),r=(e-n)/t;this.camera.aspect=e/t,n?this.camera.setViewOffset(e,t,n/2*(this.menu?-1.35:1),0,e,t):this.camera.clearViewOffset();let i=Math.tan(_.degToRad(o2/2)),a=_.smoothstep(r,.55,1),o=_.lerp(m2,c2,a),s=this.distance=Math.max(l2,o/(2*i*r)+.8);this.follow=1-a,this.#n(),this.scene.fog.near=s+this.sight.from,this.scene.fog.far=s+this.sight.to,this.camera.fov=this.free?s2:o2,this.camera.near=this.free?.15:.5,this.camera.far=this.sight.to*2.2+10,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),this.resizeListeners.forEach(e=>e(this.renderer.domElement.height))};lookAt(e){this.focusTarget=e}setSight({from:e,to:t,low:n}){this.sight={from:e,to:t},this.direction=n?p2:f2,this.resize()}setMenu(e){this.menu!==e&&(this.menu=e,this.resize())}setFree(e){this.free=e,this.shineOn(0,0),this.lights.lamp.position.set(...d2),this.resize()}shineOn(e,t,n=0){let{sun:r}=this.lights;r.position.set(e-4.5,n+7.5,t+6.5),r.target.position.set(e,n+.8,t),r.target.updateMatrixWorld()}setShot(e,t=0){if(this.shot=e,!e)return this.resize();let{camera:n}=this,r=us(),i=e.to?0:t,{width:a,height:o}=this.size,[s,c]=e.to??[this.direction.clone().multiplyScalar(this.distance).add(u2),u2];n.position.lerpVectors(e.from[0],s,t),n.lookAt(new S().lerpVectors(e.from[1],c,t)),n.fov=e.fov,n.near=.2,r&&n.setViewOffset(a,o,r/2*-1.35*i,0,a,o),n.updateProjectionMatrix(),n.updateMatrixWorld()}#n(){this.free||this.shot||(this.camera.position.copy(this.direction).multiplyScalar(this.distance).add(u2),this.camera.position.x+=this.focus*this.follow,this.camera.lookAt(u2.x+this.focus*this.follow,u2.y,u2.z),this.camera.updateMatrixWorld())}render(e,t){!this.free&&this.follow>0&&Math.abs(this.focus-this.focusTarget)>.001&&(this.focus=_.damp(this.focus,this.focusTarget,4.5,e),this.#n()),this.shadowTurn=((this.shadowTurn??0)+1)%this.quality.shadowEvery,(t?this.shadowTurn===0:!this.shadowsSettled)&&(this.renderer.shadowMap.needsUpdate=!0),this.shadowsSettled=!t,this.effects.render(e),this.#r(e)}refreshShadows(){this.shadowsSettled=!1}onSimplify(e){this.simplify=e}#r(e){if(this.sample.time+=e,this.sample.frames+=1,this.sample.time<g2)return;let t=this.sample.frames/this.sample.time;this.sample={time:0,frames:0};let n=this.renderer.getPixelRatio();this.trial?(t<this.trial.fps*_2&&(this.quality.least=this.trial.ratio,this.#i(this.trial.ratio)),this.trial=null):(this.slowSamples=t<h2?this.slowSamples+1:0,this.slowSamples<2||(this.slowSamples=0,n>this.quality.least?(this.trial={fps:t,ratio:n},this.#i(Math.max(this.quality.least,n*.85))):this.level<3&&(this.level+=1,this.level===1&&(this.effects.resting=!0),this.level===2&&(this.quality.shadowEvery=5),this.simplify?.(this.level))))}#i(e){this.renderer.setPixelRatio(e),this.resize()}},Y=e=>new ra(e);function X(e,t,n,r,i,a,o){let s=new H(new aa(e,t,n),r);return s.position.set(i,a,o),s.castShadow=s.receiveShadow=!0,s}var r4=(e,t,n,r,i,a)=>{let o=X(e,.01,t,n,r,i,a);return o.castShadow=!1,o},i4=Y({color:6964784}),a4=[5147205,6265420,4160063].map(e=>Y({color:e}));function o4(e,t,n,r){let i=pt(Math.round(r*10)),a=new N,o=new H(new cr(.12,.2,n*.6,10),i4);o.position.y=n*.3,a.add(o);for(let e=0;e<11;e++){let t=i()*Math.PI*2,r=i()*.85,o=new H(new C(.5+i()*.35,1),a4[e%3]);o.position.set(Math.cos(t)*r,n*.62+i()*n*.38,Math.sin(t)*r*.7),a.add(o)}return a.position.set(e,0,t),a}function s4(e,t,n){let r=new H(new mo(new sr(e.map(([e,t])=>new ns(e,t)))),n);return r.position.z=t,r}var c4=e=>new fa({color:e,fog:!1}),l4=(e,t,n)=>new S(e,t,n),u4=Y({vertexColors:!0}),d4=e=>{let t=new H(e.build(),u4);return t.castShadow=t.receiveShadow=!0,t},f4=(e,t,n,r,i,a=0,o=1)=>{t.position.set(n,r,i),t.rotation.y=a,t.scale.setScalar(o),e.add(t)},p4=(e,t,n,r,i)=>{let a=[[-44,0]];for(let e=-44;e<=44;e+=1)a.push([e,t+Math.sin(e*.21+n)*.5+Math.sin(e*.9+n)*r+Math.sin(e*2.3+n*2)*r*.7]);return s4([...a,[44,0]],e,c4(i))};function m4(){let e=new ni,t=8749436,n=7301991;e.ball(.62,t,0,.98,0,[1.5,.86,.9]).ball(.5,t,.62,1.02,0,[1,.98,.95]).ball(.5,t,-.62,1,0,[1,1,.98]),e.ball(.3,t,1.18,.86,0,[1.35,.85,.78]).ball(.19,n,1.52,.72,0,[1.1,.85,.95]),e.add(new ai(.075,.3,14).rotateZ(-.2),5064771,1.6,.95,0);for(let t of[-.17,.17])e.ball(.085,n,.98,1.17,t,[.6,1.2,.5]).ball(.022,1907224,1.34,.93,t*1.25);for(let r of[-.68,.6])for(let i of[-.27,.27])e.add(new cr(.17,.15,.72,16),t,r,.36,i).add(new cr(.165,.17,.08,16),n,r,.04,i);for(let[t,r]of[[.33,.56],[-.3,.56]])e.add(new O(r,.035,10,30).rotateY(Math.PI/2).scale(1,.95,.94),n,t,.99,0);return e.bar(l4(-1.08,1.2,0),l4(-1.17,.8,0),.03,n)}function h4(){let e=new ni,t=0xb0703c;e.ball(.24,t,0,.74,0,[1.6,.9,.8]).bar(l4(.3,.8,0),l4(.46,1.12,0),.075,t).ball(.1,t,.52,1.18,0,[1.4,.85,.8]).ball(.045,3811872,.66,1.16,0);for(let n of[-.08,.08])e.ball(.05,t,.44,1.27,n,[.5,1.3,.6]);for(let n of[-.26,.24])for(let r of[-.09,.09])e.bar(l4(n,.62,r),l4(n,.05,r),.032,t);for(let t=0;t<14;t++)e.ball(.018,0xe9d8bd,-.3+t%7*.09,.8+(t>6?.07:0),(t%2?1:-1)*.19);return e.ball(.06,0xe9d8bd,-.38,.78,0)}function g4(e,t){let n=new ni,r=pt(t),i=0xf1e4cc,a=[0xb89452,0xa9863f,0xc4a263];n.box(e,2.3,2.2,0xc08a58,0,1.15,0).box(e+.3,.28,2.7,0xa87446,0,.14,0).box(.85,1.65,.06,5978658,.1,1.08,1.11).box(1.05,.1,.1,4139288,.1,1.95,1.12);for(let t of[-e/2+.85,e/2-.75])n.box(.6,.55,.05,3811097,t,1.5,1.11).box(.72,.07,.09,7095592,t,1.81,1.12).box(.72,.07,.09,7095592,t,1.2,1.12);n.box(e,.05,.03,i,0,.98,1.11).box(e,.05,.03,0x9c4327,0,.42,1.11);for(let t=-e/2+.2;t<e/2-.1;t+=.3)(t<-.45||t>.65)&&n.add(new ti(.13,3).rotateZ(Math.PI/2),Math.round(t*10)%2?i:0x9c4327,t,.68,1.125).add(new ti(.03,12),i,t+.15,.83,1.125);for(let t of[1,-1])for(let i=0;i<6;i++)n.add(new aa(e+1.1-i*.06,.17,.62).rotateX(t*.66),a[Math.floor(r()*3)],0,2.25+i*.25,t*(1.72-i*.33));return n.box(e+.9,.2,.4,a[1],0,3.72,0)}function _4(e){let t=new ni,n=3089954;t.ball(.5,n,0,.95,0,[1.55,.85,.85]).ball(.4,n,.48,1.15,0,[1,.95,.9]).ball(.22,n,1.02,.95,0,[1.3,.95,.9]).ball(.13,0x9b8a7c,1.25,.86,0,[.9,.85,1]);for(let e=0;e<11;e++)for(let r of[-1,1])t.add(new ai(.11,.62,8).rotateX(Math.PI),e%2?n:4865076,-.68+e*.13,.62,r*.34);for(let e of[-.5,.5])for(let r of[-.2,.2])t.add(new cr(.09,.075,.5,12),n,e,.25,r);for(let n of[-1,1])t.bar(l4(1,1.12,n*.14),l4(1.02,1.2,n*.36),.032,0xd9ccb4).bar(l4(1.02,1.2,n*.36),l4(1.08,1.42,n*.4),.022,0xd9ccb4).ball(.022,986123,1.17,1.03,n*.17).ball(.03,e,.9,1.1,n*.2);return t.ball(.16,4865076,-.85,.75,0,[.7,1.9,.7]),t.box(.62,.07,.95,0xb5342b,0,1.4,0).box(.55,.42,.3,e,0,1.2,.52).box(.55,.42,.3,e,0,1.2,-.52).box(.45,.24,.6,0xd9b36a,0,1.54,0)}var e3={near:-4.45,far:-8.05},t3={basantapur:{stall:t,paving:n},lakeside:ec},n3=[0xc4452f,0xe0a63a,5214043,4157340,0xe8dcc0,9260922];function r3(e=`kathmandu`){let t=new N;t.userData={wet:[],glowing:[]};let n=(e,n,r)=>{let i=new ga({map:e,..._e(n,e,r)});return t.userData.wet.push(i),i},r=t3[e],i=!!r,[a,o]=i?[r.paving.width,r.paving.depth]:[50,30],s=new H(new er(a,o),n(A([a*.28,o*.28]),`paving`,{depth:.8,roughness:[.78,1]}));if(s.rotation.x=-Math.PI/2,s.receiveShadow=!0,i){let[e,t]=so(r.stall).toScene(r.paving.x,r.paving.y);s.position.set(e,0,t),s.rotation.z=_.degToRad(r.stall.turn)}return t.add(s),!i&&e!==`namche`&&function(e,t){let n=new H(new er(50,e3.near-e3.far),t(pi([12,1]),`asphalt`,{depth:.5,roughness:[.8,1]}));n.rotation.x=-Math.PI/2,n.position.set(0,.02,(e3.near+e3.far)/2),n.receiveShadow=!0,e.add(n);let r=Y({color:0x9a8878}),i=Y({color:0xd8c9ae});for(let t of[e3.near+.07,e3.far-.07])for(let n=-24.5;n<25;n+=1)e.add(X(.97,.09,.15,r,n,.045,t));for(let t=-24;t<25;t+=1.9)e.add(X(.95,.004,.09,i,t,.024,(e3.near+e3.far)/2))}(t,n),e===`pokhara`&&function(e){let t=pt(17),n=e=>new fa({color:e,fog:!1}),r=new H(new er(90,24),Y({color:5216166,emissive:1919576,emissiveIntensity:.6}));r.rotation.x=-Math.PI/2,r.position.set(0,.03,-23),e.add(r);let i=Y({color:9224390});for(let n=0;n<46;n++)e.add(r4(.8+t()*2.2,.03,i,(t()-.5)*44,.05,-11.8-t()*20));let a=[9407104,0xa39c8e,8157296].map(e=>Y({color:e}));for(let n=-17;n<17;n+=.62)for(let r of[.14,.4])e.add(X(.56,.24,.3,a[Math.floor(t()*3)],n+(r>.2?.3:0),r,-10.1));let o=(...t)=>e.add(s4(...t)),s=[[-34,3.4],[-26,5],[-21,4.2],[-16,6.7],[-12.4,4.6],[-5,5.6],[2,4.4],[9,5.2],[14.2,7.3],[15.2,6.2],[16,6.9],[20.5,4.2],[27,5.4],[34,3.2]];o([[-34,0],...s,[34,0]],-46,n(0xe9edf4));for(let e=1;e<s.length-1;e++){let[t,r]=s[e],[i,a]=s[e+1];r>a&&o([[t,r],[i,a],[(t+i)/2-1,a*.6],[t+.5,r*.62]],-45.9,n(0xb9c3d6))}for(let[e,t,r,i]of[[6259304,-39,2.5,5],[4681804,-36.5,1.5,11]]){let a=[[-40,0]];for(let e=-40;e<=40;e+=2)a.push([e,r+Math.sin(e*.24+i)*.7+Math.sin(e*.7+i)*.25]);o([...a,[40,0]],t,n(e))}let c=new sr([[-1.5,.42],[-1.05,0],[1.05,0],[1.5,.42],[1.05,.3],[-1.05,.3]].map(([e,t])=>new ns(e,t)));for(let[n,r,i]of[[-5.6,-12.6,3108782],[-1.1,-13.8,0xc4452f],[2.3,-12.4,0xe0a63a],[6.3,-14.2,4164180],[-9.4,-14.6,0xc4452f]]){let a=new N,o=new H(new b(c,{depth:.75,bevelEnabled:!1}),Y({color:i}));o.position.z=-.375,o.castShadow=!1,a.add(o,r4(1.9,.6,Y({color:9067062}),0,.31,0));for(let e of[-.6,0,.6])a.add(X(.18,.05,.74,Y({color:0xb98a55}),e,.38,0));a.position.set(n,.02,r),a.rotation.y=(t()-.5)*.7,a.scale.setScalar(1.15),e.add(a)}let l=[0xe6d7b8,0xc9dcd8];[[-11.6,5.4],[11.8,5.6]].forEach(([t,n],r)=>{let i=Y({color:l[r]}),a=Y({color:8014380}),o=Y({color:4020580,emissive:0xffb45e,emissiveIntensity:.25});e.userData.glowing.push(o),e.add(X(n,5.6,2,i,t,2.8,-11),X(n+.5,.18,2.7,Y({color:0x9c4a35}),t,5.7,-10.8),X(n+.2,.12,.9,a,t,2.72,-9.7));for(let r=-n/2;r<=n/2;r+=.3)e.add(X(.05,.62,.05,a,t+r,3.08,-9.32));e.add(X(n+.1,.07,.08,a,t,3.42,-9.32));for(let n of[-1.6,0,1.6])e.add(X(.95,1.3,.08,a,t+n,4,-9.98),X(.8,1.15,.1,o,t+n,4,-9.96));for(let n of[-1.5,1.4])e.add(X(1.35,1.5,.08,a,t+n,1.2,-9.98),X(1.2,1.35,.1,o,t+n,1.2,-9.96))});for(let[t,n]of[[-8.1,3.3],[8.3,3]])e.add(o4(t,-10.7,n,t+20))}(t),e===`chitwan`&&function(e){let t=pt(41);e.userData.mist=.45;let n=r4(70,7,Y({color:8163141}),0,.012,-9),r=r4(90,20,Y({color:9411147}),0,.13,-30),i=r4(90,9.4,Y({color:6263684,emissive:2638909,emissiveIntensity:.55}),0,.03,-16.2);e.add(n,r,i);let a=Y({color:0xa3b8a5}),o=Y({color:0xcbb585});for(let n=0;n<34;n++)e.add(r4(.8+t()*2.4,.03,a,(t()-.5)*44,.05,-12.8-t()*7));for(let n=-24;n<24;n+=2.3)e.add(X(2.6,.16,.9+t()*.5,o,n,.06,-20.6+Math.sin(n)*.2));let s=new le(new ai(.06,1,4),Y({color:0xffffff}),1500),c=new ei,l=new V;for(let e=0;e<1500;e++){let n=e<260;c.position.set((t()-.5)*(n?34:46),0,n?-11-t()*.7:-22-t()*7);let r=n?.25+t()*.3:.7+t()*.9;c.scale.set(1,r,1),c.position.y=r/2,c.rotation.set((t()-.5)*.35,t()*3,(t()-.5)*.35),c.updateMatrix(),s.setMatrixAt(e,c.matrix),s.setColorAt(e,l.setHSL(.15+t()*.07,.42,.36+t()*.2))}e.add(s),e.add(p4(-46,4.6,3,.08,0x9db3b4),p4(-41,3.3,8,.2,7113826),p4(-37,2.5,1,.28,5009986));for(let n=0;n<13;n++){let r=-23+n*3.8+t(),i=3.4+t()*1.6;e.add(o4(r,-31-t()*2.5,i,n+60))}for(let[t,n,r]of[[-7.9,-10.9,3.5],[8.2,-10.8,3.2],[-15.5,-10.6,4]])e.add(o4(t,n,r,t+90));f4(e,d4(m4()),.5,.02,-10.3,.2,.85),f4(e,d4(m4()),10.5,.1,-23.4,Math.PI-.3,1.1);for(let[t,n,r]of[[-3.1,-10.5,.25],[-4.5,-10.9,2.7],[-9.5,-22,.4]])f4(e,d4(h4()),t,.1,n,r,1.15);let u=new ni;u.add(new oo(.28,4.2,8,18).rotateZ(Math.PI/2).scale(1,.72,1),6964520,0,.12,0).box(3.9,.05,.34,3810838,0,.31,0);for(let e of[-1.2,0,1.2])u.box(.2,.05,.46,0x9a6d40,e,.35,0);f4(e,d4(u),4.6,.03,-12.1,.1);let d=new ni;for(let e of[-.9,.9])for(let t of[-.7,.7])d.bar(l4(e*1.25,0,t*1.25),l4(e,3.1,t),.075,7030571);d.box(2.3,.12,1.9,9068344,0,3.1,0);for(let e of[3.45,3.8])for(let t of[-.9,.9])d.box(2.3,.07,.07,8016432,0,e,t);for(let e of[-1.05,1.05])for(let t of[-.85,.85])d.box(.09,1.7,.09,7030571,e,3.95,t);d.add(new ai(1.95,1.05,4).rotateY(Math.PI/4).scale(1,1,.85),0xb08c49,0,5.3,0);for(let e=0;e<9;e++)d.box(.6,.05,.05,9068344,0,.3+e*.33,1-e*.025);f4(e,d4(d),13.6,0,-23.5,-.25,1.1),f4(e,d4(g4(5.2,5)),-12.2,0,-10.6,.06),f4(e,d4(g4(5,9)),12.3,0,-10.6,-.06)}(t),e===`namche`&&function(e){let t=pt(77),n=[0x9a958c,8748918,0xaaa59a,7828332].map(e=>Y({color:e})),r=()=>n[Math.floor(t()*4)];e.userData.mist=.3;for(let n=-17;n<17;n+=.92)for(let i of[-5.1,-6,-6.9])e.add(r4(.86-t()*.08,.84-t()*.08,r(),n+(i<-5.5&&i>-6.5?.45:0),.022,i));let i=[[-36,3.6],[-30,5.2],[-26.5,4.3],[-20.5,7.4],[-17.2,5.5],[-14.6,6.5],[-10.5,4.3],[-5,5.8],[-1,4.8],[4.5,6],[8.6,4.5],[13.6,7.8],[15.6,6.2],[17.2,6.9],[22,4.5],[28.5,5.6],[36,3.4]];e.add(s4([[-36,0],...i,[36,0]],-46,c4(0xeef2f8)));for(let t=1;t<i.length-1;t++){let[n,r]=i[t],[a,o]=i[t+1],[s,c]=i[t-1];r<o&&r<c||e.add(s4([[n,r],[a,o],[(n+a)/2,o*.72],[n+.9,r*.7],[n+.35,r*.84]],-45.9,c4(0xb4c1d8)))}let a=[[-36,0]];for(let e=-36;e<=36;e+=1)a.push([e,2.7+Math.sin(e*.33+1)*.5+(e%2?.4:-.25)]);e.add(s4([...a,[36,0]],-45,c4(8160408)),p4(-41,1.9,5,.1,6715498),p4(-38,1.2,2,.16,5204560));let o=[3108003,4164198,0xb8402f,3108003,8011658],s=[[-9.6,0,.5],[-15,.5,.35],[-20.5,.85,.35],[-26,1.2,.3]],c=new ni,l=[0x9a958c,8748918,0xaaa59a,7828332];for(let[n,r,i]of s){e.add(X(60,r+i,5.6,Y({color:8227413}),0,(r+i)/2-.02,n-2.85));for(let e=r+.12;e<r+i;e+=.25)for(let r=-20;r<20;r+=.52)c.box(.49-t()*.05,.23,.2+t()*.05,l[Math.floor(t()*4)],r+Math.round(e*4)%2*.26,e,n)}e.add(d4(c));let u=Y({color:3820119,emissive:0xffb45e,emissiveIntensity:.3});e.userData.glowing.push(u);let d=(t,n,r,i,a,o,s,c=1)=>{let d=new ni,f=pt(s),p=a*1.75,m=[2911887,0xa8442e,3963474][s%3];d.box(i,p,2,0xb7b0a2,0,p/2,0);for(let e=.14;e<p;e+=.27)for(let t=-i/2+.2;t<i/2-.1;t+=.42)d.box(.38-f()*.08,.23,.05,l[Math.floor(f()*4)],t,e,1);for(let o=0;o<a;o++)for(let a=-i/2+.75;a<i/2-.4;a+=1.15){let i=o*1.75+1;d.box(.86,1.02,.1,m,a,i,1.03).box(.98,.09,.14,0xf0ead9,a,i+.53,1.05).box(.06,.9,.05,0xf0ead9,a,i,1.11),e.add(X(.7*c,.86*c,.04,u,t+a*c,r+i*c,n+1.09*c))}for(let e of[1,-1])d.add(new aa(i+.5,.08,1.5).rotateX(e*.5),o,0,p+.3,e*.63);for(let e of[-1,1])d.add(new cr(.62,.62,.1,3).rotateX(Math.PI/2).rotateZ(Math.PI).scale(1.5,.75,1).rotateY(Math.PI/2),0xa9a294,e*(i/2-.06),p+.2,0);f4(e,d4(d),t,r,n,0,c)};d(-12.4,-11.2,.5,5.4,2,o[0],3),d(12.7,-11.2,.5,5.6,2,o[2],4),[-13.5,-10,-6.6,-3.4,.2,3.4,6.8,10.1,13.6].forEach((e,t)=>d(e,-16.6,.85,4,1,o[t%5],t+7,.66)),[-15,-11.9,-8.3,-4.8,1.6,5,8.6,12,15.2].forEach((e,t)=>d(e,-22,1.2,4,1,o[(t+2)%5],t+20,.62));let f=(t,n,r,i)=>{let a=new ni;a.add(new cr(.08,.13,i*.35,10),6111792,0,i*.17,0);for(let e=0;e<5;e++)a.add(new ai((.78-e*.13)*i*.3,i*.3,12),e%2?3103293:3630918,0,i*(.33+e*.145),0);f4(e,d4(a),t,n,r)};for(let[e,t,n,r]of[[-8.8,.5,-10.7,2.9],[8.9,.5,-10.6,2.6],[-16.5,.5,-10.5,4],[-8.2,.85,-15.9,1.8],[8.5,.85,-15.9,1.9],[-13.6,1.2,-21.4,2.2],[-10,1.5,-27,2],[10.4,1.5,-27,2.2],[13.9,1.2,-21.4,2]])f(e,t,n,r);f4(e,d4(_4(4026268)),-2.1,.02,-6.3,.12,.95),f4(e,d4(_4(5214043)),2.2,.02,-7,.3,.9)}(t),e===`kathmandu`&&function(e){let t=Y({map:se([1,1],1,24)}),n=Y({map:se([1,1],1,33)}),r=Y({map:it(),emissiveMap:it(!0),emissive:0xffffff,emissiveIntensity:.75});e.userData.glowing.push(r);let i=Y({color:P.terracotta});function a(i,a,o,s=1.15,c=1.25){let l=new N,u=new H(new er(s,c),r);u.position.z=.09,l.add(u,X(s+.36,c+.3,.12,t,0,0,0),X(.13,c+.1,.24,n,-s/2-.03,0,.08),X(.13,c+.1,.24,n,s/2+.03,0,.08),X(.08,c,.2,n,0,0,.08),X(s+.75,.13,.32,n,0,c/2+.1,.1),X(s+.5,.1,.26,t,0,c/2+.21,.08),X(s+.75,.13,.36,n,0,-c/2-.1,.12),X(s+.4,.1,.26,t,0,-c/2-.21,.08)),l.position.set(i,a,o),e.add(l)}function o(r,a,o,s){let c=new N;c.add(X(s,.1,1.3,t,0,0,0));let l=Math.floor(s/.24),u=new le(new cr(.11,.11,1.34,8),i,l),d=new no,f=new no().makeRotationX(Math.PI/2);for(let e=0;e<l;e++)u.setMatrixAt(e,d.makeTranslation(-s/2+.12+s/l*e,.08,0).multiply(f));u.castShadow=!0,c.add(u),c.rotation.x=.42,c.position.set(r,a,o+.5),e.add(c);for(let t=-s/2+.5;t<s/2;t+=1.6){let i=X(.1,1,.1,n,r+t,a-.45,o+.32);i.rotation.x=.7,e.add(i)}}for(let{x:t,width:r,height:i,z:s,hue:c,windows:l}of[{x:-12.8,width:6.8,height:6.2,z:-10.2,hue:13,windows:[[-14.4,3.3],[-12.2,3.3]]},{x:12.6,width:6.4,height:6.6,z:-10.1,hue:14,windows:[[11,3.3],[13.4,3.3]]},{x:-6.6,width:5.4,height:5.4,z:-9.9,hue:17,windows:[[-7.6,3.2],[-5.2,3.2]]},{x:-.4,width:6.8,height:6.8,z:-10.2,hue:11,windows:[[-2.7,3.3],[-.4,3.3],[1.9,3.3]]},{x:6.2,width:6.2,height:5.9,z:-9.8,hue:20,windows:[[4.4,3.2],[6.8,3.2]]}]){let u=v([r/2.1,i/2.1],c),d=Y({map:u,normalMap:_e(`brick`,u,{depth:1.1}).normalMap});e.add(X(r,i,2,d,t,i/2,s-1)),e.add(X(r+.06,.16,.2,n,t,2.3,s+.06)),l.forEach(([e,t])=>a(e,t,s+.06)),o(t,i-.45,s,r+.3)}for(let[r,i]of[[-4.9,-9.9],[4.3,-9.8],[-11,-10.2],[10.6,-10.1]])e.add(X(1.5,2.2,.16,t,r,1.1,i+.06)),e.add(X(.58,1.9,.1,n,r-.32,.98,i+.14)),e.add(X(.58,1.9,.1,n,r+.32,.98,i+.14));let s=Y({color:5078912});for(let t=0;t<12;t++)e.add(X(2.1,.15,.1,s,7.2,.18+t*.17,-9.74));e.add(i3(-2,-10.14,2.6,3),i3(1.45,-10.14,2.4,12),i3(-7.7,-9.84,2.3,21),i3(13.6,-10.04,2.4,40));let c=new fa({color:9199479,fog:!1});for(let[t,n,r]of[[-11,9,.75],[3,12,.72],[14,10,.8]]){let i=new H(new fo(n,24,12),c);i.scale.set(1,r,.3),i.position.set(t,-1,-26),e.add(i)}}(t),t.add(function(e){let t=new N,n=[],r=new fa({color:2823953});for(let i=0;i<e.length-1;i++){let a=new S(...e[i]),o=new S(...e[i+1]),s=a.clone().lerp(o,.5);s.y-=.7;let c=new or(a,s,o);t.add(new H(new T(c,20,.012,5),r));for(let e=0;e<9;e++)n.push(c.getPoint(e/9))}let i=new le(new fo(.055,10,8),new fa({color:0xffd98a}),n.length),a=new no;return n.forEach((e,t)=>i.setMatrixAt(t,a.makeTranslation(e.x,e.y-.06,e.z))),t.add(i),t}([[-7.5,4.3,-2.2],[-2.6,3.95,-1.6],[2.8,4,-1.6],[8,4.4,-2.2]])),t.add(function(){let e=new N,t=Y({map:se([1,1],3,36)}),n=Y({color:P.woodDark});e.add(X(1.25,.08,.9,t,0,.78,0));for(let t of[-.5,.5])for(let r of[-.33,.33])e.add(X(.08,.76,.08,n,t,.38,r));for(let[r,i]of[[-.95,.1],[.15,.9],[.95,.25]]){let a=new H(new cr(.24,.22,.09,20),t);a.position.set(r,.47,i),a.castShadow=a.receiveShadow=!0,e.add(a);for(let t=0;t<3;t++){let a=t/3*Math.PI*2,o=X(.055,.45,.055,n,r+Math.cos(a)*.15,.22,i+Math.sin(a)*.15);e.add(o)}}return e.position.set(-4.7,0,-.9),e.rotation.y=.25,e}(),a3(0)),t.add(o3(-5.7,-3.3,5),o3(3.9,-3.2,8)),uv(t)}function i3(e,t,n,r){let i=pt(r),a=new N,o=new fa({color:0xd9914e}),s=Y({color:P.woodDark}),c=n3.map(e=>Y({color:e,emissive:e,emissiveIntensity:.25})),l=new H(new er(n,1.9),o);l.position.set(0,1,.02),a.add(l,X(n+.24,.16,.3,s,0,2.02,.1));for(let e of[-1,1])a.add(X(.12,2,.24,s,e*(n/2+.06),1,.08));for(let e of[.42,.88,1.34]){a.add(X(n,.05,.3,s,0,e,.14));for(let t=-n/2+.12;t<n/2-.1;t+=.17){let n=.14+i()*.18;a.add(X(.13,n,.14,c[Math.floor(i()*c.length)],t,e+n/2+.02,.17))}}let u=X(n+.3,.04,.85,c[r%c.length],0,2,.5);return u.rotation.x=.35,a.add(u),a.position.set(e,0,t),a}function a3(e){let t=new N,n=Y({map:se([1.4,1],3,38)}),r=Y({color:P.woodDark}),{x:i,z:a,width:o,depth:s,height:c}=R[e];t.add(X(o,.06,s,n,i,c-.03,a),X(o-.2,.07,.05,r,i,c-.1,a));for(let e of[-1,1])for(let n of[-1,1])t.add(X(.07,c-.06,.07,r,i+e*(o/2-.1),(c-.06)/2,a+n*(s/2-.08)));for(let i of de.slice(e*2,e*2+2)){let e=new H(new cr(.2,.19,.06,20),n);e.position.set(i.x,.45,i.z),e.castShadow=!0,t.add(e);for(let e of[-.11,.11])for(let n of[-.11,.11])t.add(X(.045,.43,.045,r,i.x+e,.215,i.z+n))}return t}function o3(e,t,n){let r=pt(n),i=new N,a=new H(new cr(.27,.18,.42,18),Y({color:P.terracotta}));a.position.y=.21,a.castShadow=!0,i.add(a);let o=new le(new fo(.12,8,6),Y({color:P.green}),30),s=new ei;for(let e=0;e<30;e++){let t=r()*Math.PI*2,n=r()*.3;s.position.set(Math.cos(t)*n,.48+r()*.55,Math.sin(t)*n),s.rotation.set(r()*2,r()*6,r()*2),s.scale.set(1,.35,1.5),s.updateMatrix(),o.setMatrixAt(e,s.matrix)}return o.castShadow=!0,i.add(o),i.position.set(e,0,t),i}var s3=e=>new ra(e),c3=[0xf0941f,0xf7bb2e];function l3(e,t,n,r,i,a){let o=e.clone().lerp(t,.5);o.y-=n*2;let s=new or(e,o,t),c=new N;for(let e=0;e<r;e++){let t=new H(i,Array.isArray(a)?a[e%a.length]:a);t.position.copy(s.getPoint(e/(r-1))),c.add(t)}return c}var u3=(e,t,n)=>new S(e,t,n),d3=class{constructor(){this.root=new N,this.tables=[1,2].map(e=>uv(a3(e))),this.decor=[function(){let e=new N,t=c3.map(e=>s3({color:e,emissive:e,emissiveIntensity:.18})),n=new C(.05,1);for(let r=0;r<6;r++)e.add(l3(u3(-3+r,2.6,1.06),u3(-2+r,2.6,1.06),.11,15,n,t));let r=new cr(.17,.12,.26,16),i=s3({color:P.terracotta}),a=s3({color:P.green});for(let o of[-2.5,2.2]){let s=new H(r,i);s.position.set(o,.13,1.02),e.add(s);for(let r=0;r<9;r++){let i=r*2.4,s=.045*Math.sqrt(r*2),c=new H(new fo(.07,8,6),a);c.position.set(o+Math.cos(i)*s,.3,1.02+Math.sin(i)*s);let l=new H(n,t[r%2]);l.position.set(c.position.x,.38+r%3*.03,c.position.z),e.add(c,l)}}return uv(e)}(),function(){let e=new N,t=[0xff6b5e,0xffd35c,7329952,7321599,0xe58cff].map(e=>new fa({color:e})),n=new fo(.035,8,6);for(let r=0;r<4;r++)e.add(l3(u3(-3+r*1.5,3.02,.98),u3(-1.5+r*1.5,3.02,.98),.09,12,n,t));for(let r of[-2.72,2.72])e.add(l3(u3(r,2.6,.82),u3(r,1.05,.82),0,11,n,t));return uv(e)}()],this.tea=function(){let e=new N,t=s3({color:0xc9b070}),n=s3({color:0xb06a30}),r=s3({color:P.woodDark}),i=(t,n,r,i,a)=>{let o=new H(t,n);return o.position.set(r,i,a),o.castShadow=!0,e.add(o),o};i(new fo(.17,20,14),t,0,.15,0).scale.y=.85,i(new fo(.03,8,6),r,0,.32,0),i(new cr(.02,.035,.22,10),t,.2,.2,0).rotation.z=-.9,i(new O(.13,.014,6,20,Math.PI),r,0,.26,0);for(let[e,t]of[[.36,.16],[.44,-.02],[-.32,.2],[-.4,0]])i(new cr(.04,.032,.11,14),n,e,.055,t);return e.position.set(-4.7,.82,-.9),e.rotation.y=.25,uv(e)}(),this.root.add(...this.tables,...this.decor,this.tea),this.helpers={cook:{type:{accessory:`topi`},look:{skin:0xc48a62,hair:2037266,shirt:0xf0e8d8,hairStyle:`short`},at:[-3.02,-.62],turn:.75},waiter:{type:{accessory:`beanie`},look:{skin:0xa9714b,hair:2037266,shirt:0xb9301f,hairStyle:`bun`},at:[2.98,-.95],turn:-.6}},this.staff={},this.time=0}show({tables:e,stall:t,tea:n,cook:r,waiter:i}){this.tables.forEach((t,n)=>{t.visible=e>n}),this.decor.forEach((e,n)=>{e.visible=t>n}),this.tea.visible=n>0;for(let[e,t]of Object.entries({cook:r,waiter:i}))if(t&&!this.staff[e]){let{type:t,look:n,at:[r,i],turn:a}=this.helpers[e],o=this.staff[e]=new I({type:t,look:n});o.root.position.set(r,0,i),o.root.rotation.y=a,this.root.add(o.root)}else!t&&this.staff[e]&&(this.staff[e].dispose(),delete this.staff[e])}update(e,t){e<=0||(this.time+=e,Object.entries(this.staff).forEach(([n,r],i)=>{let a=+(t===n);r.work=_.damp(r.work??0,a,9,e),r.pose({time:this.time+i*2,carry:r.work*(.75+Math.sin(this.time*11)*.2),mood:`happy`})}))}get isMoving(){return Object.values(this.staff).some(({work:e})=>e>.02)}},f3=(e,t)=>new ga({color:e,roughness:.6,...t}),p3=1/120,m3=.12,h3=class{#e=0;constructor(e=()=>0){this.floorAt=e,this.bodies=[]}get busy(){return this.bodies.length>0}add({position:e,velocity:t,radius:n,bounce:r=.4,grip:i=3,life:a=2,bowl:o=null,delay:s=0}){let c={position:{...e},velocity:{...t},spin:0,radius:n,bounce:r,grip:i,life:a,bowl:o,age:-s};return this.bodies.push(c),c}clear(){this.bodies=[],this.#e=0}update(e){for(this.#e=Math.min(this.#e+e,.25);this.#e>=p3;){this.#e-=p3;for(let e of this.bodies)this.#t(e);this.#r()}this.bodies=this.bodies.filter(({age:e,life:t})=>e<t)}#t(e){if(e.age+=p3,e.age<0)return;let{position:t,velocity:n,radius:r,bounce:i,bowl:a}=e;if(n.y-=7*p3,t.x+=n.x*p3,t.y+=n.y*p3,t.z+=n.z*p3,e.spin+=Math.hypot(n.x,n.z)*p3/r,a&&t.y<a.y){let n=t.x-a.x,i=t.y-a.y,o=t.z-a.z,s=Math.hypot(n,i,o),c=a.radius-r;s>c&&this.#n(e,-n/s,-i/s,-o/s,s-c);return}let o=this.floorAt(t.x,t.z)+r;t.y<o&&t.y>o-.25?this.#n(e,0,1,0,o-t.y):t.y<r&&this.#n(e,0,1,0,r-t.y),n.y===0&&Math.hypot(n.x,n.z)<m3&&(n.x=n.z=0)}#n({position:e,velocity:t,bounce:n,grip:r},i,a,o,s){e.x+=i*s,e.y+=a*s,e.z+=o*s;let c=t.x*i+t.y*a+t.z*o;if(c>=0)return;let l=c>-.35?-c:-c*(1+n);t.x+=i*l,t.y+=a*l,t.z+=o*l;let u=Math.max(0,1-r*p3);t.x*=u,t.z*=u}#r(){for(let e=0;e<this.bodies.length;e++)for(let t=e+1;t<this.bodies.length;t++){let n=this.bodies[e],r=this.bodies[t];if(n.age<0||r.age<0)continue;let i=r.position.x-n.position.x,a=r.position.y-n.position.y,o=r.position.z-n.position.z,s=Math.hypot(i,a,o),c=n.radius+r.radius-s;if(c<=0||s===0)continue;let l=i/s,u=a/s,d=o/s,f=(r.velocity.x-n.velocity.x)*l+(r.velocity.y-n.velocity.y)*u+(r.velocity.z-n.velocity.z)*d,p=f<0?-f*(1+Math.min(n.bounce,r.bounce))/2:0;for(let[e,t]of[[n,-1],[r,1]])e.position.x+=t*l*c/2,e.position.y+=t*u*c/2,e.position.z+=t*d*c/2,e.velocity.x+=t*l*p,e.velocity.y+=t*u*p,e.velocity.z+=t*d*p}}},g3=class{constructor(e,t=.55){this.length=e,this.damping=t,this.angle=0,this.speed=0}update(e,t=0){for(let n=Math.min(e,.25);n>0;n-=p3){let e=Math.min(n,p3);this.speed+=(t-7/this.length*Math.sin(this.angle)-this.damping*this.speed)*e,this.angle+=this.speed*e}}};function _3({pleats:e=11,segments:t=66}={}){let n=new hr([[0,0],[.7,0],[.97,.16],[1,.42],[.8,.74],[.45,.96],[.21,1.1],[.2,1.22],[0,1.2]].map(([e,t])=>new S(e,t,0))).getPoints(26).map(({x:e,y:t})=>new ns(Math.max(0,e),Math.max(0,t))),r=new ln(n,t);r.deleteAttribute(`uv`),r.deleteAttribute(`normal`),r=ro(r,1e-4);let i=r.attributes.position;for(let t=0;t<i.count;t++){let n=i.getX(t),r=i.getY(t),a=i.getZ(t),o=Math.atan2(a,n),s=1+_.smoothstep(r,.25,.9)*.2*Math.cos(e*(o+r*.75));i.setXYZ(t,n*s,r,a*s)}return r.computeVertexNormals(),r}var e6=new no().makeScale(0,0,0),t6=class{constructor(e,t,n,{colors:r=null,castShadow:i=!0}={}){this.mesh=new le(e,t,n),this.mesh.castShadow=this.mesh.receiveShadow=i,this.mesh.frustumCulled=!1,this.mesh.raycast=()=>{},this.parts=Array.from({length:n},()=>new ei);let a=new V;r&&this.parts.forEach((e,t)=>this.mesh.setColorAt(t,a.set(r[t%r.length])))}sync(){let e=!1;this.parts.forEach((t,n)=>{t.visible&&(t.updateMatrix(),e=!0),this.mesh.setMatrixAt(n,t.visible?t.matrix:e6)}),e&&(this.mesh.instanceMatrix.needsUpdate=!0),this.mesh.visible=e}},n6=class{constructor(e=90){this.count=e,this.next=0,this.budget=0,this.rate=0,this.origin=new S,this.spread=.3,this.plate={origin:new S,spread:.34,rate:0,budget:0},this.life=new Float32Array(e).fill(1),this.drift=new Float32Array(e),this.positions=new _a(new Float32Array(e*3),3),this.age=new _a(new Float32Array(e).fill(1),1);let t=new dr;t.setAttribute(`position`,this.positions),t.setAttribute(`age`,this.age),this.material=new _o({transparent:!0,depthWrite:!1,uniforms:{map:{value:M()},size:{value:300}},vertexShader:`
        attribute float age;
        uniform float size;
        varying float vAge;
        void main() {
          vAge = age;
          vec4 view = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (0.35 + age * 0.95) / -view.z;
          gl_Position = projectionMatrix * view;
        }`,fragmentShader:`
        uniform sampler2D map;
        varying float vAge;
        void main() {
          float fade = smoothstep(0.0, 0.15, vAge) * (1.0 - vAge);
          gl_FragColor = vec4(1.0, 0.97, 0.92, texture2D(map, gl_PointCoord).a * fade * 0.62);
        }`}),this.points=new go(t,this.material),this.points.frustumCulled=!1}setViewportHeight(e){this.material.uniforms.size.value=e*.95}spawn({origin:e,spread:t}=this){let n=this.next;this.next=(n+1)%this.count;let r=Math.random()*Math.PI*2,i=Math.sqrt(Math.random())*t;this.positions.setXYZ(n,e.x+Math.cos(r)*i,e.y,e.z+Math.sin(r)*i),this.life[n]=0,this.drift[n]=Math.random()-.4}burst(e,t=this){for(let n=0;n<e;n++)this.spawn(t)}clear(){this.life.fill(1),this.age.array.fill(1),this.age.needsUpdate=!0}update(e){for(this.budget+=this.rate*e;this.budget>=1;)--this.budget,this.spawn();for(this.plate.budget+=this.plate.rate*e;this.plate.budget>=1;--this.plate.budget)this.spawn(this.plate);for(let t=0;t<this.count;t++)this.life[t]>=1||(this.life[t]=Math.min(1,this.life[t]+e/2),this.positions.array[t*3]+=this.drift[t]*e*.18,this.positions.array[t*3+1]+=(.65-this.life[t]*.3)*e,this.age.array[t]=this.life[t]);this.positions.needsUpdate=!0,this.age.needsUpdate=!0}},r6={linear:e=>e,inOut:e=>e*e*(3-2*e),out:e=>1-(1-e)**3,pop:e=>1+2.4*(e-1)**3+1.4*(e-1)**2},i6=class{#e=[];get busy(){return this.#e.length>0}add({duration:e,delay:t=0,easing:n=r6.inOut,apply:r,done:i}){this.#e.push({duration:e,easing:n,apply:r,done:i,time:-t})}hop(e,t,n,{height:r=.6,duration:i=.45,delay:a=0,done:o}={}){this.add({duration:i,delay:a,done:o,apply:i=>{e.position.lerpVectors(t,n,i),e.position.y+=Math.sin(i*Math.PI)*r}})}update(e){let t=[];for(let n of this.#e){if(n.time+=e,n.time<0)continue;let r=Math.min(1,n.time/n.duration);n.apply(n.easing(r)),r===1&&t.push(n)}if(t.length!==0){this.#e=this.#e.filter(e=>!t.includes(e));for(let e of t)e.done?.()}}clear(){this.#e=[]}},a6=1,o6=.105,s6=h0.veg_momo.portionSize,c6={mixingBowl:[-.5,a6,.4],tray:[-1.8,a6,.42],plate:[.62,a6,.42],steamer:[1.95,a6,-.08]},l6=[-.6,0,.26],u6=9,d6={flour:-2.25,vegetables:-1.63,spices:-1.01,chicken:-.39,buffalo:.23},f6=.5,p6=1.77,m6=1.27,h6=[P.steel,0xd8bd78,0xd98a5a],Z=e=>new ga({roughness:.7,...e}),g6=e=>_.degToRad(225-e*2.7);function _6(e,t,n=0,r=0,i=0){let a=new H(e,t);return a.position.set(n,r,i),a.castShadow=a.receiveShadow=!0,a}var eb=(e,t,n,r,i,a,o)=>_6(new aa(e,t,n),r,i,a,o),tb=(e,t,n,r,i,a,o,s=36)=>_6(new cr(e,t,n,s),r,i,a,o);function nb(e,t){return new ln([[0,0],[.5,0],[.8,.35],[1,1],[.93,1],[.74,.42],[.45,.12],[0,.12]].map(([n,r])=>new ns(n*e,r*t)),40)}function rb(e,t,[n,,r],i){let a=e/s6*Math.PI*2+.3;return new S(n+Math.cos(a)*t,i,r+Math.sin(a)*t)}var ib=e=>new S(c6.tray[0]+(e%5-2)*.225,1.05,c6.tray[2]+(Math.floor(e/5)-.5)*.25),ab={plate:.066,soup:.15};function ob(e,t){return Math.abs(e)<2.8&&Math.abs(t)<.8?a6:R.find(n=>Math.abs(e-n.x)<n.width/2&&Math.abs(t-n.z)<n.depth/2)?.height??0}var sb=class{constructor(){this.root=new N,this.fixed=new N,this.root.add(this.fixed),this.tweens=new i6,this.physics=new h3(ob),this.steam=new n6,this.steam.origin.set(c6.steamer[0],2.15,c6.steamer[2]),this.interactive=new Map,this.hovered=null,this.time=0,this.materials={steel:Z({color:P.steel,metalness:.75,roughness:.5,roughnessMap:ui()}),steelDark:Z({color:P.steelDark,metalness:.5,roughness:.45}),wood:Z({map:se([1,1],1,36)}),woodDark:Z({color:P.woodDark}),cream:Z({color:P.cream,roughness:.45}),momo:Z({color:P.momoRaw,roughness:.5})},this.sauces=Object.fromEntries([[`tomato`,P.achar],[`sesame`,0xd9a860],[`chilli`,9312786],[`jhol`,0xe08a2c]].map(([e,t])=>[e,Z({color:t,roughness:.3})])),this.#t(),this.#n(),this.#r(),this.#i(),this.#a(),this.#o(),this.#l(),this.#u(),uv(this.fixed),this.root.add(this.steam.points),this.reset()}#e(e,t,n){return t.position.set(...n),t.userData.id=e,this.interactive.set(e,t),this.root.add(t),t}#t(){let{steel:e,wood:t,woodDark:n}=this.materials,r=se([2,1],5,34),i=Z({map:r,roughness:1,..._e(`planks`,r,{depth:1.2,roughness:[.6,.95]})});this.fixed.add(eb(5.5,.86,1.5,i,0,.47,0),eb(5.72,.09,1.72,t,0,.92,0),eb(5.6,.04,1.6,e,0,.98,0),eb(5.6,.08,1.56,n,0,.04,0));for(let e of[-2.72,2.72])for(let n of[-.74,.74])this.fixed.add(eb(.11,n<0?3:2.78,.11,t,e,n<0?1.5:1.39,n));let a=`#b9301f`,o=`#f8e7c6`,s=eb(6,.05,1.95,Z({map:an(a,o,16),roughness:.95}),0,2.9,.05);s.rotation.x=.17,this.fixed.add(s);let c=new ti(.1875,18,Math.PI,Math.PI),l=[a,o].map(e=>Z({color:e,roughness:.95,side:2}));for(let e=0;e<16;e++)this.fixed.add(_6(c,l[e%2],-3+(e+.5)*.375,2.74,1.015));let u=eb(3.1,.78,.09,[t,t,t,t,this.signMaterial=Z({map:ts(),emissiveMap:ts(!0),emissive:0xffffff,emissiveIntensity:0}),t],0,3.3,.55);u.rotation.x=-.06,this.fixed.add(u,eb(.07,.6,.07,n,-1.2,3,.48),eb(.07,.6,.07,n,1.2,3,.48)),this.menuBoard=lt();let d=Z({map:this.menuBoard,emissiveMap:this.menuBoard,emissive:0xffffff,emissiveIntensity:.55,roughness:1});d.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`diffuseColor *= texture2D(map, vMapUv, -0.9);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance *= texture2D(emissiveMap, vEmissiveMapUv, -0.9).rgb;`)};let f=new N;f.add(eb(1.14,1.666,.05,[t,t,t,t,d,t],0,.855,0)),f.rotation.set(-.14,.2,0),this.#e(`board`,f,[-3.32,.02,1.12]);let p=new fa({color:0xffe0a0}),m=Z({color:P.gold,side:2});this.lamps=[-1.5,1.05].map(e=>{let t=new N;return t.add(eb(.015,.34,.015,n,0,-.17,0),_6(new ai(.17,.16,24,1,!0),m,0,-.37,0),_6(new fo(.065,14,10),p,0,-.44,0)),t.children.forEach(e=>{e.castShadow=!1}),t.position.set(e,2.79,.1),this.root.add(t),{lamp:t,swing:new g3(.42)}})}#n(){let e=nb(.27,.19),t=new fo(.22,24,10,0,Math.PI*2,0,Math.PI/2),n=new aa(.06,.05,.06),r={flour:{base:0xfffaf0},vegetables:{base:7054916,bits:[8830799,0xf08a35,0xe9f0c9,4164154]},spices:{base:0xc7661f,bits:[0xe0a02c,0x9c3418,0xd97824],size:.55},chicken:{base:0xf0b9a0,bits:[0xf7cbb4,0xeaa88e]},buffalo:{base:9187881,bits:[0xa5443a,8005408,0xc06a5c]}},i=new ei,a=new V;Object.entries(r).forEach(([r,{base:o,bits:s,size:c=1}],l)=>{let u=new N;u.add(_6(e,this.materials.steel));let d=_6(t,Z({color:o,roughness:.95}),0,.12,0);if(d.scale.y=.55,u.add(d),s){let e=pt(20+l),t=new le(n,Z({color:0xffffff}),46);for(let n=0;n<46;n++){let r=e()*Math.PI*2,o=Math.sqrt(e())*.19;i.position.set(Math.cos(r)*o,.13+Math.sqrt(1-(o/.22)**2)*.115,Math.sin(r)*o),i.rotation.set(e()*3,e()*3,e()*3),i.scale.setScalar(c*(.75+e()*.5)),i.updateMatrix(),t.setMatrixAt(n,i.matrix),t.setColorAt(n,a.set(s[n%s.length]))}t.castShadow=!0,u.add(t)}this.#e(`ingredient:${r}`,u,[d6[r],a6,-.42])});let o=new C(.045,0),s=Object.values(r).flatMap(({base:e,bits:t=[e]})=>Array.from({length:u6},(e,n)=>t[n%t.length]));this.pieces=new t6(o,Z({color:0xffffff,roughness:.95}),s.length,{colors:s}),this.root.add(this.pieces.mesh),this.handfuls=Object.fromEntries(Object.keys(r).map((e,t)=>[e,this.pieces.parts.slice(t*u6,(t+1)*u6)]))}#r(){let e=new N;e.add(_6(nb(.42,.29),this.materials.steel)),this.dough=new N,this.dough.position.y=.13,this.doughMaterial=Z({color:P.momo,roughness:.85});let t=_6(new fo(.29,28,16),this.doughMaterial);t.scale.y=.55,this.dough.add(t);let n=[[5151291,`vegetables`],[0xf08a35,`vegetables`],[0xc7661f,`spices`],[0xeaa88e,`chicken`],[9187881,`buffalo`]];this.bits=new t6(new aa(.05,.03,.05),Z({color:0xffffff}),25,{colors:n.map(([e])=>e)}),this.doughBits=this.bits.parts,this.doughBits.forEach((e,t)=>{let r=t/25*Math.PI*2,i=.1+Math.floor(t/5)%3*.055;e.position.set(Math.cos(r)*i,.16*Math.sqrt(1-(i/.29)**2),Math.sin(r)*i),e.userData.ingredient=n[t%5][1]}),this.dough.add(this.bits.mesh),e.add(this.dough),this.#e(`mixingBowl`,e,c6.mixingBowl)}#i(){let{steel:e,cream:t}=this.materials,n=new N;n.add(eb(1.26,.03,.62,e,0,.025,0),eb(1.26,.06,.025,e,0,.05,.31),eb(1.26,.06,.025,e,0,.05,-.31),eb(.025,.06,.62,e,.63,.05,0),eb(.025,.06,.62,e,-.63,.05,0)),this.#e(`tray`,uv(n),c6.tray);let r=new ln([[0,0],[.3,0],[.42,.03],[.52,.075],[.52,.09],[.4,.045],[0,.035]].map(([e,t])=>new ns(e,t)),56),i=new N,a=_6(new O(.505,.012,8,56),Z({color:P.red}),0,.086,0);a.rotation.x=Math.PI/2,this.acharDip=_6(new cr(.125,.125,.015,28),this.sauces.tomato,0,.115,0),this.broth=_6(new cr(.47,.4,.03,40),this.sauces.jhol,0,.066,0),this.garnish=new N;let o=Z({color:P.green});for(let e=0;e<5;e++){let t=_6(new fo(.028,8,6),o,Math.cos(e*1.7)*.045,.13,Math.sin(e*1.7)*.045);t.scale.y=.4,this.garnish.add(t)}uv(this.garnish),this.flatPlate=new N,this.flatPlate.add(_6(r,t),a,_6(nb(.155,.12),e,0,.03,0),this.acharDip,this.garnish),this.soupBowl=new N;let s=_6(new O(.545,.017,8,56),Z({color:P.red}),0,.236,0);s.rotation.x=Math.PI/2,this.soupBowl.add(uv(new N().add(_6(nb(.56,.235),Z({color:P.cream,roughness:.35})),s))),this.toppings=new N;let c=Z({color:0xb8320f,roughness:.15}),l=Z({color:0xfff0cc});for(let e=0;e<44;e++){let t=e*2.4,n=.068*Math.sqrt(e),[r,i,a]=e%3==0?[o,.021,.3]:e%3==1?[c,.014+e%4*.004,.15]:[l,.008,.6],s=_6(new fo(i,7,5),r,Math.cos(t)*n,ab.soup+.016,Math.sin(t)*n);s.scale.set(1,a,r===o?.6:1),s.rotation.y=e,this.toppings.add(s)}uv(this.toppings),this.soupBowl.add(this.toppings),i.add(this.flatPlate,this.soupBowl,this.broth),this.extras=function(){let e=f3(P.steel,{metalness:.75,roughness:.3}),t=f3(P.cream,{roughness:.45}),n=f3(0xdfeef0,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),r=(...e)=>{let t=new N;for(let[r,i,a=0,o=0,s=0,c=[0,0,0]]of e){let e=new H(r,i);e.position.set(a,o,s),e.rotation.set(...c),e.castShadow=e.receiveShadow=i!==n,t.add(e)}return uv(t)},i=(e,t,n)=>new cr(e,t,n,24),a=[i(.17,.12,.025),t,0,.0125],o=[Math.PI/2,0,0],s=f3(0xc98a45),c=f3(0xf08a1c,{roughness:.25}),l=f3(0xe2ad3a),u=f3(P.green);return{tea:r([i(.082,.064,.17),n,0,.085],[i(.074,.058,.13),f3(0xb87440),0,.07]),coffee:r(a,[i(.1,.066,.13),t,0,.088],[i(.09,.09,.012),f3(0xe9cfa6),0,.151],[i(.045,.045,.008),f3(7027230),0,.157],[new O(.036,.011,8,20),t,.108,.094,0]),soda:r([i(.08,.066,.25),n,0,.125],[i(.072,.06,.19),f3(0xe6e58a),0,.1],[i(.055,.055,.014),f3(0xf2d43a),.07,.25,0,[0,0,Math.PI/2]],[i(.007,.007,.3),f3(P.red),-.02,.2,0,[0,0,.2]]),lassi:r([i(.088,.068,.22),e,0,.11],[i(.08,.08,.02),f3(0xfff6e2),0,.216],[new fo(.016,8,6),u,.02,.23,.02]),sel_roti:r(a,[new O(.1,.026,10,28),s,0,.05,0,o],[new O(.095,.026,10,28),s,.02,.095,.01,[o[0]+.12,0,0]]),potatoes:r([i(.16,.1,.09),e,0,.045],...Array.from({length:11},(e,t)=>[new aa(.055,.05,.05),t%5?l:u,Math.cos(t*2.4)*.034*Math.sqrt(t),.115-t*.002,Math.sin(t*2.4)*.034*Math.sqrt(t),[t,t*2,0]])),jeri:r(a,...[.034,.069,.104].map(e=>[new O(e,.017,8,24),c,0,.042,0,o]),[new O(.06,.017,8,24),c,.01,.074,.01,[o[0]+.1,0,0]])}}();for(let e of Object.values(this.extras))e.position.set(...l6),i.add(e);this.#e(`plate`,i,c6.plate);for(let e=0;e<4;e++){let n=_6(r,t,1.42,a6+e*.045,.52);n.scale.setScalar(.52),this.fixed.add(n)}}#a(){let e=Z({color:P.terracotta}),t=Z({color:0xf3d08a}),n=nb(.19,.16);f0.forEach(({id:r},i)=>{let a=new N,o=tb(.01,.01,.3,this.materials.steelDark,.07,.21,-.02,8);o.rotation.z=-.5,a.add(_6(n,e),tb(.153,.153,.015,this.sauces[r],0,.115,0,28),o);for(let e=0;e<8;e++)a.add(_6(new fo(.01,6,5),r===`jhol`?this.sauces.sesame:t,Math.cos(e*2.4)*.015*e,.124,Math.sin(e*2.4)*.015*e));this.#e(`sauce:${r}`,uv(a),[.74+i%2*.42,a6,-.56+Math.floor(i/2)*.36])})}#o(){let{steel:e,steelDark:t,woodDark:n}=this.materials,r=Z({color:2827812,roughness:.6}),[i,,a]=c6.steamer;this.fixed.add(eb(1.16,.13,.95,t,i,1.065,a),tb(.32,.36,.05,r,i,1.15,a));for(let e of[-.35,.35]){let t=tb(.055,.055,.05,r,i+e,1.065,a+.49,18);t.rotation.x=Math.PI/2,this.fixed.add(t)}let o=new fa({color:6076159,transparent:!0,opacity:.85});this.flames=new N,this.fire=new t6(new ai(.035,.12,7),o,18,{castShadow:!1}),this.fire.parts.forEach((e,t)=>e.position.set(Math.cos(t/18*Math.PI*2)*.42,0,Math.sin(t/18*Math.PI*2)*.42)),this.flames.add(this.fire.mesh),this.flames.position.set(i,1.19,a),this.root.add(this.flames);let s=new N,c=new cr(.5,.5,.2,48,1,!0),l=this.steamerMaterial=Z({color:P.steel,metalness:.75,roughness:.33,side:2}),u=new O(.505,.018,8,48);for(let t=0;t<3;t++){let r=.3+t*.21;s.add(_6(c,l,0,r,0));for(let t of[-.1,.1]){let n=_6(u,e,0,r+t,0);n.rotation.x=Math.PI/2,s.add(n)}for(let e of[-1,1])s.add(eb(.1,.05,.16,n,e*.55,r,0))}s.add(tb(.49,.49,.02,t,0,.76,0,48)),this.lid=new N;let d=_6(new fo(.53,40,12,0,Math.PI*2,0,Math.PI/2),l);d.scale.y=.42,this.lid.add(d,tb(.035,.035,.06,t,0,.24,0,14),_6(new fo(.065,16,12),n,0,.29,0)),s.add(this.lid);let f=new N,p=tb(.125,.125,.03,this.materials.cream,0,0,0,32),m=tb(.145,.145,.025,t,0,0,-.004,32);p.rotation.x=m.rotation.x=Math.PI/2,f.add(p,m);let{temperatures:h}=_g;for(let[e,t,n]of[[0,h.perfectFrom,0xcfc4ae],[h.perfectFrom,h.perfectTo,3111477],[h.perfectTo,100,0xb4552a]]){let r=new mr(.08,.11,24,1,g6(t),g6(e)-g6(t)),i=new H(r,new fa({color:n}));i.position.z=.017,f.add(i)}this.needle=new N,this.needle.add(new H(new aa(.1,.014,.006),new fa({color:P.red}))),this.needle.children[0].position.x=.045,this.needle.position.z=.022,f.add(this.needle),f.position.set(-.14,.51,.52),f.rotation.y=-.2,s.add(f),uv(this.lid),uv(s,[this.lid,f]),this.tower=s,this.pan=this.#s();let g=new N;g.add(s,this.pan),this.#e(`steamer`,g,c6.steamer);let _=Z({color:P.gas,roughness:.4}),v=new N,y=[[0,0],[.26,0],[.33,.08],[.33,.68],[.25,.83],[.09,.9],[0,.9]],b=_6(new O(.15,.022,8,28),_,0,1.04,0);b.rotation.x=Math.PI/2,v.add(_6(new ln(y.map(([e,t])=>new ns(e,t)),36),_),tb(.3355,.3355,.07,this.materials.cream,0,.4,0),tb(.05,.05,.16,t,0,.96,0,14),b);for(let e=0;e<3;e++)v.add(tb(.016,.016,.2,_,Math.cos(e*2.1)*.15,.95,Math.sin(e*2.1)*.15,8));v.position.set(3.3,0,.3);let x=new hr([[3.3,1.02,.3],[3.12,1.24,.1],[2.85,1.12,-.1],[2.5,1.07,-.12]].map(e=>new S(...e)));this.fixed.add(v,_6(new T(x,24,.022,8),r))}#s(){let e=new N,t=Z({color:3814707,metalness:.5,roughness:.5}),n=tb(.028,.034,.62,this.materials.woodDark,-.72,.34,.24,12);return n.rotation.set(0,.35,1.35),e.add(_6(nb(.56,.24),t,0,.17,0),n),uv(e),this.oil=_6(new cr(.46,.42,.02,40),Z({color:0xd9a030,roughness:.12,transparent:!0,opacity:.8}),0,.27,0),this.oil.castShadow=!1,e.add(this.oil),e}#c(e){return rb(e,this.frying?.29:.31,c6.steamer,this.frying?m6:p6)}#l(){this.dumplings=new t6(_3(),this.materials.momo,s6),this.momos=this.dumplings.parts,this.momos.forEach((e,t)=>{e.rotation.y=t*1.3});let e=new cr(.075,.075,.018,20),t=Z({color:P.gold,metalness:.45,roughness:.3,emissive:7027968});this.cash=new t6(e,t,12),this.coins=this.cash.parts,this.sparks=new t6(new pn(.035),new fa({color:0xffd34d}),18,{castShadow:!1}),this.root.add(this.dumplings.mesh,this.cash.mesh,this.sparks.mesh)}#u(){this.arrow=new H(new ai(.1,.2,4),new fa({color:0xffd34d,depthTest:!1})),this.arrow.rotation.x=Math.PI,this.arrow.renderOrder=10,this.root.add(this.arrow),this.arrowTarget=null}#d(e){return this.soup?function(e){let[t,n,r]=e<7?[7,.315,.2]:[3,.12,.9],i=e/t*Math.PI*2+r;return new S(c6.plate[0]+Math.cos(i)*n,1.085,c6.plate[2]+Math.sin(i)*n)}(e):(e=>rb(e,.33,c6.plate,1.045))(e)}#f(e){let t=this.soup?.72+.3*e:1;this.broth.position.y=this.soup?.05+(ab.soup-.05)*e:ab.plate,this.broth.scale.set(t,1,t),this.toppings.visible=this.soup&&e===1&&this.broth.visible}prepare({method:e,coated:t,sauces:n}){this.coated=t,this.soup=!!(t&&n?.[0]===`jhol`),this.soupBowl.visible=this.soup,this.flatPlate.visible=!this.soup,this.#f(1),this.frying=e===`fry`,this.tower.visible=!this.frying,this.pan.visible=this.frying,this.steam.origin.y=a6+(this.frying?.4:1.15)}showBusiness({sauces:e,steamerLevel:t,dishes:n}){f0.forEach(({id:t})=>{this.interactive.get(`sauce:${t}`).visible=e.includes(t)}),this.steamerMaterial.color.setHex(h6[t]),this.menuBoard.paint(n)}reset(){this.tweens.clear(),this.steam.clear(),this.steam.rate=1.5,this.steam.plate.rate=0,this.flames.visible=!1,this.interactive.get(`plate`).position.set(...c6.plate),this.interactive.get(`plate`).scale.setScalar(1),this.dough.visible=!1,this.dough.scale.setScalar(.001),this.doughFill=0,this.doughBits.forEach(e=>{e.visible=!1}),this.acharDip.visible=this.garnish.visible=this.broth.visible=!1,Object.values(this.extras).forEach(e=>{e.visible=!1}),this.prepare({method:`steam`}),this.#p(0),this.needle.rotation.z=g6(0),this.materials.momo.color.setHex(P.momoRaw),this.materials.momo.roughness=.5;for(let e of[...this.momos,...this.coins,...this.sparks.parts,...Object.values(this.handfuls).flat()])e.visible=!1;this.physics.clear(),this.momos.forEach(e=>e.scale.setScalar(o6))}addIngredient(e){let t=this.interactive.get(`ingredient:${e}`).position.clone().setY(1.25),n=new S(...c6.mixingBowl).setY(1.2),[r,i,a]=c6.mixingBowl,o={x:r,y:i+.48,z:a,radius:.46};this.handfuls[e].forEach((e,r)=>{let i=()=>(Math.random()-.5)*.24,a={x:t.x+i()*.5,y:t.y,z:t.z+i()*.5},s=this.physics.add({position:a,velocity:function(e,t,n){return{x:(t.x-e.x)/n,y:(t.y-e.y)/n+7*n/2,z:(t.z-e.z)/n}}(a,{x:n.x+i(),y:n.y,z:n.z+i()},.62),radius:.045,bounce:.3,life:1.15+r*.03,delay:r*.018,bowl:o});s.mesh=e}),this.tweens.add({duration:.62,apply:()=>{},done:()=>{this.dough.visible=!0,this.doughBits.forEach(t=>{t.visible||=t.userData.ingredient===e}),this.doughFill+=1;let t=this.dough.scale.x,n=.55+this.doughFill*.15;this.tweens.add({duration:.25,easing:r6.pop,apply:e=>this.dough.scale.setScalar(t+(n-t)*e)})}})}shake(e){let t=this.interactive.get(e);this.tweens.add({duration:.35,easing:r6.linear,apply:e=>{t.rotation.z=Math.sin(e*Math.PI*6)*.09*(1-e)}})}foldMomos(e,t,n=!0){let r=new S(...c6.mixingBowl).setY(1.25);for(let i=e;i<t;i++){let t=this.momos[i];t.visible=!0,t.rotation.set(n?0:.16*(i%2?1:-1),i*1.3,n?0:.14),t.scale.setScalar(.001),t.position.copy(r);let a=(i-e)*.07;this.tweens.hop(t,r,ib(i),{height:.4,duration:.35,delay:a}),this.tweens.add({duration:.4,delay:a,easing:r6.pop,apply:e=>t.scale.setScalar(Math.max(.001,e*o6))})}let i=1-t/s6;i===0?this.dough.visible=!1:this.dough.scale.setScalar(.45+i*.55)}loadSteamer(){this.frying||this.#m(0,1,.2),this.momos.forEach((e,t)=>this.tweens.hop(e,ib(t),this.#c(t),{height:.75,duration:.45,delay:.1+t*.03})),this.frying||this.#m(1,0,.25,.9),this.flames.visible=!0,this.steam.rate=9}openSteamer(){this.frying||this.#m(0,1,.3),this.flames.visible=!1,this.steam.rate=6,this.steam.burst(26)}plateMomos(){this.momos.forEach((e,t)=>this.tweens.hop(e,this.#c(t),this.#d(t),{height:.6,delay:t*.035})),this.frying||this.#m(1,0,.3,.75),this.steam.rate=1.5,this.steam.plate.rate=7}addAchar(e){this.acharDip.material=this.sauces[e],this.acharDip.visible=this.garnish.visible=!0,this.broth.material=this.sauces[e],this.broth.visible=!!this.coated,this.coated&&(this.steam.plate.rate=16),this.soup&&(this.steam.burst(14,this.steam.plate),this.tweens.add({duration:.7,apply:e=>this.#f(e)})),e===`chilli`&&this.coated&&this.materials.momo.color.lerp(this.sauces.chilli.color,.6),this.tweens.add({duration:.3,easing:r6.pop,apply:e=>{this.acharDip.scale.set(e,1,e),this.garnish.scale.setScalar(Math.max(.001,e))}})}addExtra(e){let t=this.extras[e];t.visible=!0,this.tweens.add({duration:.35,easing:r6.pop,apply:e=>t.scale.setScalar(Math.max(.001,e))})}serve(e,t){let n=this.interactive.get(`plate`),r=new S(...c6.plate),i=new S;this.tweens.clear(),this.physics.bodies.forEach(e=>{e.mesh.visible=!1}),this.physics.clear(),this.#p(0),Object.values(this.extras).forEach(e=>e.scale.setScalar(1)),this.acharDip.visible&&(this.#f(1),this.acharDip.scale.setScalar(1),this.garnish.scale.setScalar(1)),this.tweens.add({duration:t,apply:t=>{let a=1+-.5*t;i.subVectors(e,r).multiplyScalar(t),i.y+=Math.sin(t*Math.PI)*.45,n.position.copy(r).add(i),n.scale.setScalar(a),this.momos.forEach((e,t)=>{e.position.copy(this.#d(t)).sub(r).multiplyScalar(a).add(n.position),e.scale.setScalar(o6*a)})}})}sparkle(e){let t=this.anchor(e);this.sparks.parts.forEach((e,n)=>{let r=n/this.sparks.parts.length*Math.PI*2,i=.9+Math.random()*.9,a=this.physics.add({position:{x:t.x,y:t.y-.15,z:t.z+.2},velocity:{x:Math.cos(r)*i,y:1.9+Math.random()*1.3,z:Math.sin(r)*i*.5+.3},radius:.03,bounce:.45,life:1+Math.random()*.3});a.mesh=e})}showCoins(e,t){this.coins.slice(0,e).forEach((n,r)=>{let i=r/e*Math.PI*2,a=this.physics.add({position:{x:t.x+Math.cos(i)*.07,y:t.y,z:t.z+Math.sin(i)*.07},velocity:{x:Math.cos(i)*(.5+Math.random()*.4),y:2+Math.random()*.9,z:Math.sin(i)*.5+.25},radius:.05,bounce:.55,life:1.7,delay:r*.03});a.mesh=n})}createServedPlate(){let e=this.interactive.get(`plate`).clone(!0);e.userData={},e.position.set(0,0,0),e.scale.setScalar(f6);let t=this.materials.momo.clone(),n=[];e.traverse(e=>{e.visible||n.push(e)}),n.forEach(e=>e.removeFromParent());let r=new t6(this.dumplings.mesh.geometry,t,s6);r.parts.forEach((e,t)=>{e.position.copy(this.#d(t)).sub(new S(...c6.plate)),e.rotation.copy(this.momos[t].rotation),e.scale.setScalar(o6)}),e.add(r.mesh);let i=e=>{r.parts.forEach((t,n)=>{t.visible=n<e}),r.sync()};return i(s6),{plate:e,count:s6,show:i,dispose:()=>{t.dispose(),r.mesh.dispose()}}}#p(e){this.lid.position.set(e*.1,.83+e*.2,e*-.62),this.lid.rotation.x=e*-1.15}#m(e,t,n,r=0){this.tweens.add({duration:n,delay:r,apply:n=>this.#p(e+(t-e)*n)})}#h(){for(let{mesh:e,position:t,spin:n,age:r,life:i}of this.physics.bodies)e.visible=r>=0,e.position.copy(t),e.rotation.set(n,n*.7,0),e.scale.setScalar(Math.max(.001,Math.min(1,(i-r)*6)))}#g(e,t){this.lamps.forEach(({lamp:n,swing:r},i)=>{r.update(e,t*5+Math.sin(this.time*.9+i*2)*.35),n.rotation.z=r.angle})}get isMoving(){return this.tweens.busy||this.physics.busy||this.hoverMoving||this.doughMoving}anchor(e,t=new S){if(e===`steamer`&&this.frying)return t.copy(this.interactive.get(e).position).setY(1.65);let n={steamer:1.35,plate:.2,tray:.25}[e]??.4;return t.copy(this.interactive.get(e).position).setY(this.interactive.get(e).position.y+n)}update(e,t,n=0){if(this.time+=e,this.tweens.update(e),this.physics.busy&&(this.physics.bodies.forEach(e=>{e.mesh.visible=!1}),this.physics.update(e),this.#h()),this.#g(e,n),this.steam.plate.origin.copy(this.interactive.get(`plate`).position).y+=.14,this.steam.update(e),this.doughMoving=t.stage===`mixing`,this.doughMoving){t.mixing&&(this.dough.rotation.y+=e*9);let n=t.mixing?Math.sin(this.time*14)*.09:0;this.dough.scale.set(1+n,1-n,1+n)}t.stage===`steaming`&&(this.#_(t.steamProgress),this.frying&&this.momos.forEach((e,t)=>{this.tweens.busy||(e.position.y=m6+Math.sin(this.time*9+t*2)*.008)}),this.needle.rotation.z=g6(t.temperature)),this.flames.visible&&e>0&&this.fire.parts.forEach((e,t)=>{e.scale.y=.85+Math.sin(this.time*22+t*1.9)*.25});for(let e of[this.dumplings,this.cash,this.pieces,this.sparks])e.sync();this.dough.visible&&this.bits.sync(),this.flames.visible&&this.fire.sync(),this.hoverMoving=!1;for(let[n,r]of this.interactive){if(n===`plate`&&t.stage===`served`)continue;let i=n===this.hovered?1.06:1;Math.abs(r.scale.x-i)<.001||(r.scale.setScalar(_.damp(r.scale.x,i,16,e)),this.hoverMoving=!0)}this.arrow.visible=this.arrowTarget!==null,this.arrow.visible&&(this.anchor(this.arrowTarget,this.arrow.position),this.arrow.position.y+=.12+Math.sin(this.time*4.5)*.05)}#_(e){let t=this.frying?[[0,P.momoRaw],[.5,0xe0a24e],[.66,0xd08a38],[.9,0x9a5524],[1,P.momoBurnt]]:[[0,P.momoRaw],[.5,P.momo],[.66,P.momo],[.9,P.momoOver],[1,P.momoBurnt]],n=Math.max(1,t.findIndex(([t])=>e<=t)),[r,i]=t[n-1],[a,o]=t[n];this.materials.momo.color.setHex(i).lerp(new V(o),(e-r)/(a-r)),this.materials.momo.roughness=.5-Math.min(e,.5)*.4}},cb=.55,lb=.36,ub=.15,db=3.4,fb=.85,pb=.9,mb=(e,t,n)=>Math.max(t,Math.min(n,e)),hb=class{constructor(e){this.obstacles=e,this.place(0,0,0)}place(e,t,n,r=this.ride){Object.assign(this,{x:e,z:t,turn:n,ride:r,speed:0,steer:0,careful:!1}),[this.x,this.z]=this.#e(e,t)}#e(e,t){let n=Math.sin(this.turn)*cb,r=Math.cos(this.turn)*cb;for(let i=0;i<6;i++){let i=0;for(let a of[1,-1]){let[o,s]=this.obstacles.free(e+n*a,t+r*a,lb),c=o-e-n*a,l=s-t-r*a;[e,t]=[e+c,t+l],i+=Math.hypot(c,l)}if(i<1e-4)break}return[e,t]}update(e,{gas:t=0,right:n=0},r=[]){if(e<=0)return;let{top:i,back:a,pull:o,brake:s,turning:c}=this.ride,l=Math.sin(this.turn),u=Math.cos(this.turn);this.careful=this.speed>.2&&r.some(({x:e,z:t})=>{let n=(e-this.x)*l+(t-this.z)*u,r=(e-this.x)*u-(t-this.z)*l;return n>0&&n<db+this.speed*.35&&Math.abs(r)<fb});let d=t>=0?t*i:t*a,f=this.careful?Math.min(d,pb):d,p=(Math.abs(f)<Math.abs(this.speed)||f*this.speed<0?t<0||this.careful?s:2.6:o)*e;this.speed+=mb(f-this.speed,-p,p),this.steer+=(mb(n,-1,1)-this.steer)*(1-Math.exp(-8*e));let m=Math.abs(this.speed),h=m/(m+.9)*(1-.45*Math.min(1,m/i));this.turn-=this.steer*c*h*Math.sign(this.speed)*e;let g=Math.max(1,Math.ceil(m*e/ub)),_=this.speed*e/g,[v,y]=[this.x,this.z];for(let e=0;e<g;e++)[this.x,this.z]=this.#e(this.x+Math.sin(this.turn)*_,this.z+Math.cos(this.turn)*_);let b=((this.x-v)*Math.sin(this.turn)+(this.z-y)*Math.cos(this.turn))/e;Math.abs(b)<m*.9&&(this.speed=Math.sign(this.speed)*Math.max(0,Math.abs(b))*.9)}},gb={walk:2.1,run:4.9},_b=.34,e8=.15,t8=class{constructor(e){this.obstacles=e,this.place(0,0,0)}place(e,t,n){Object.assign(this,{x:e,z:t,turn:n,vx:0,vz:0,speed:0})}update(e,{right:t=0,ahead:n=0,run:r=!1,view:i=0}){if(e<=0)return;let a=Math.min(1,Math.hypot(t,n)),o=a*(r?gb.run:gb.walk),s=i-Math.atan2(t,n),c=1-Math.exp(-9*e);this.vx+=(Math.sin(s)*o-this.vx)*c,this.vz+=(Math.cos(s)*o-this.vz)*c;let l=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*e/e8)),[u,d]=[this.x,this.z];for(let t=0;t<l;t++)[this.x,this.z]=this.obstacles.free(this.x+this.vx*e/l,this.z+this.vz*e/l,_b);if(this.speed=Math.hypot(this.x-u,this.z-d)/e,a<.05)return;let f=Math.atan2(Math.sin(s-this.turn),Math.cos(s-this.turn));this.turn+=f*(1-Math.exp(-10*e))}},n8={x:0,z:1.75},r8=Math.PI*1.17,i8={x:-3.9,z:2.2},a8={x:-5.6,z:2.6},o8=3.4,s8=2.1,c8=2.4,l8=2.5,u8={distance:3.9,height:1.45,lowest:-.35,highest:1.1,speed:.0052},d8={distance:5.4,height:1.3},f8=1.6,p8=1.9,m8=class{constructor(e,{obstacles:t,spots:n,ground:r},i){this.camera=e,this.walker=new t8(t),this.rider=new hb(t),this.enter({obstacles:t,spots:n,ground:r}),this.root=new N,h(this.root),this.helmet=function(){let e=new N,t=new H(new fo(.128,26,18,0,Math.PI*2,0,Math.PI*.62),new ga({roughness:.28,side:2})),n=new H(new O(.1195,.006,8,30).rotateX(Math.PI/2),new ga({color:2829360,roughness:.6}));return n.position.y=-.046,t.castShadow=!0,e.add(t,n),e.position.set(0,.052,-.014),e.rotation.x=-.3,e.scale.set(.94,1,1.08),e.userData.shell=t.material,e}(),this.helmet.visible=!1,this.dress(i),this.rides=Object.fromEntries(Object.keys(f).map(e=>[e,function(e){let{parts:t,paint:n}=f[e],r=new N,i=new H(_n({type:t,paint:n}),new ga({vertexColors:!0,roughness:.42,metalness:.08}));return i.rotation.y=-Math.PI/2,i.castShadow=i.receiveShadow=!0,r.add(i),h(r),r}(e)])),this.root.add(...Object.values(this.rides)),this.root.visible=!1,this.time=this.stride=this.roll=this.pedal=0,this.mode=`walk`,this.goal=new S,this.target=new S}enter({obstacles:e,spots:t,ground:n}){Object.assign(this,{obstacles:e,spots:t,ground:n}),this.walker.obstacles=this.rider.obstacles=e}dress(e){this.helmet.removeFromParent(),this.person?.dispose(),this.person=new I(e),this.person.face.add(this.helmet),this.cap=this.person.face.getObjectByName(`cap`),this.root.add(this.person.root)}start(e){this.walker.place(i8.x,i8.z,r8),this.mode=`walk`,this.park(e),this.yaw=r8,this.pitch=.14,this.reach=u8.distance,this.sinceLook=9,this.root.visible=!0,this.update(.001,{})}stop(){this.root.visible=!1}park(e,t={...a8,turn:r8}){this.ride=e,this.rider.place(t.x,t.z,t.turn,f[e])}get mover(){return this.mode===`ride`?this.rider:this.walker}mount(e=this.ride){this.mode===`sit`&&this.stand(),e===this.ride&&this.mode===`walk`&&this.nearRide||this.park(e,this.mover),this.yaw=this.rider.turn,this.mode=`ride`,this.sinceLook=9}dismount(){if(this.mode!==`ride`||Math.abs(this.rider.speed)>l8)return!1;let{x:e,z:t,turn:n}=this.rider,[r,i]=this.obstacles.free(e+Math.cos(n)*.75,t-Math.sin(n)*.75,.34);return this.rider.speed=0,this.walker.place(r,i,n),this.mode=`walk`,!0}sit(e){if(this.mode===`ride`&&!this.dismount())return!1;this.spot=e,this.mode=`sit`,this.sitting=0,this.pitch=e.food?.3:.16;let t=(e.food?[1.95,-1.95,2.3,-2.3]:[.55,-.55,.95,-.95]).map(t=>e.turn+Math.PI+t);return this.yaw=t.reduce((t,n)=>this.#o(e,n)>this.#o(e,t)+.3?n:t),this.reach=1,this.sinceLook=9,!0}stand(){if(this.mode!==`sit`)return;let{x:e,z:t,turn:n}=this.spot,r=this.spot.food?-.95:.85;this.walker.place(...this.obstacles.free(e+Math.sin(n)*r,t+Math.cos(n)*r,.34),n),this.yaw=n,this.mode=`walk`,this.sinceLook=9}get rested(){return this.mode===`sit`&&this.sitting>(ma[this.spot.food]?.seconds??u.seconds)}#e({x:e,z:t},n){return Math.hypot(this.mover.x-e,this.mover.z-t)<n}get nearStall(){return this.mode!==`sit`&&this.#e(n8,o8+(this.mode===`ride`?1.6:0))}get nearRide(){return this.mode===`walk`&&this.#e(this.rider,s8)}get nearSpot(){return this.mode===`sit`||Math.abs(this.mover.speed)>l8?null:this.spots.find(e=>this.#e(e,c8))??null}nearShop(e){return this.mode===`sit`||Math.abs(this.mover.speed)>l8?null:e.find(e=>this.#e(e,1.5))??null}talk(e){if(e&&this.mode===`ride`&&this.dismount(),this.talking=e,!e)return;let{x:t,z:n,turn:r}=e;Object.assign(this.walker,{x:t-Math.cos(r)*.8,z:n+Math.sin(r)*.8,turn:r+Math.PI+.35,speed:0}),this.yaw=r+Math.PI}#t({x:e,z:t,turn:n,behind:r}){let{camera:i}=this,a=window.innerHeight<=480&&window.innerWidth>window.innerHeight,o=a?1.25:0;i.position.set(e+Math.sin(n)*.95,1.6,t+Math.cos(n)*.95),i.lookAt(r.x+Math.cos(n)*o,a?1.3:.72,r.z-Math.sin(n)*o),i.updateMatrixWorld(),this.person.root.visible=!0}look(e,t){this.yaw-=e*u8.speed,this.pitch=_.clamp(this.pitch+t*u8.speed*.8,u8.lowest,u8.highest),this.sinceLook=0}update(e,t,n){this.time+=e;for(let[e,t]of Object.entries(this.rides))t.visible=e===this.ride;this.helmet.visible=this.mode===`ride`&&!!f[this.ride].helmet,this.cap&&(this.cap.visible=!this.helmet.visible),this.mode===`ride`?this.#r(e,t,n):this.mode===`sit`?this.#i(e):this.#n(e,t);let{rider:r}=this,i=this.rides[this.ride];i.position.set(r.x,this.ground.height(r.x,r.z),r.z),i.rotation.set(0,r.turn,this.roll,`YXZ`),this.#s(e)}#n(e,t){let{walker:n,person:r}=this;this.yaw-=(t.turn??0)*p8*e,n.update(e,{...t,view:this.yaw}),this.stride+=n.speed*e*(n.speed>3?3.5:4.6)/r.height;let i=_.smoothstep(n.speed,.15,1);this.roll=-.07,r.root.position.set(n.x,this.ground.height(n.x,n.z),n.z),r.root.rotation.set(0,n.turn,0),r.pose({time:this.time,walk:i*(n.speed>3?1.5:1),stride:this.stride,mood:`happy`,restless:i<.1&&this.time%14>9})}#r(e,t,n){let{rider:r,person:i}=this,a=f[this.ride];r.update(e,{gas:t.ahead,right:(t.right??0)+(t.turn??0)},n);let o=1-_.smoothstep(Math.abs(r.speed),.1,.9),s;if(this.roll=_.damp(this.roll,r.steer*Math.min(1,Math.abs(r.speed)/5)*.3-o*.05,7,e),a.pedals){let{at:[n,i],radius:o,perMetre:c}=a.pedals;t.ahead>0&&(this.pedal+=r.speed*e*c),s=[0,Math.PI].map(e=>[n+Math.sin(this.pedal+e)*o,i+Math.cos(this.pedal+e)*o])}else s=[a.feet,a.feet];s[1]=[_.lerp(s[1][0],.02,o),_.lerp(s[1][1],.09,o)],a.helmet&&this.helmet.userData.shell.color.set(a.helmet),i.root.position.set(r.x,this.ground.height(r.x,r.z),r.z),i.root.rotation.set(0,r.turn,this.roll,`YXZ`),i.pose({time:this.time,mood:`happy`,look:[-r.steer*.35,0],ride:{hip:a.hip,hands:a.hands,lean:a.lean,feet:s}})}#i(e){let{spot:t,person:n}=this;this.sitting+=e,this.roll=-.07,n.root.position.set(t.x,this.ground.height(t.x,t.z),t.z),n.root.rotation.set(0,t.turn,0);let r=t.food&&!t.drink?_.smoothstep(Math.sin(this.sitting*1.85-.6),.2,.85):0,i=t.drink?_.smoothstep(Math.sin(this.sitting*.9-.6),.35,.8):0;n.pose({time:this.time,sit:1,drink:i,bite:r,chewing:!!t.food&&r<.3,mood:`happy`,restless:this.time%9>5}),this.sinceLook>f8&&!t.food&&(this.yaw+=e*.045)}#a({x:e,z:t},n,r){let i=Math.cos(this.pitch)*r;this.target.set(e,{walk:u8.height,ride:d8.height,sit:1.05}[this.mode]+this.ground.height(e,t),t);let a=e-Math.sin(n)*i,o=t-Math.cos(n)*i;return this.goal.set(a,Math.max(.25+this.ground.height(a,o),this.target.y+Math.sin(this.pitch)*r),o)}#o(e,t){let n=this.mode===`ride`?d8.distance:e.food?2.5:u8.distance,r=.5;for(;r<n;){let{x:n,y:i,z:a}=this.#a(e,t,r+.2);if(this.obstacles.blocked(n,a,i))break;r+=.2}return r}#s(e){if(this.talking)return this.#t(this.talking);let{mover:t,camera:n,target:r,mode:i}=this,a=i===`ride`,o=i===`sit`?this.spot:t;if(this.sinceLook+=e,i!==`sit`&&this.sinceLook>(a?1:f8)&&Math.abs(t.speed)>.5){let n=Math.atan2(Math.sin(t.turn-this.yaw),Math.cos(t.turn-this.yaw));(a||Math.abs(n)<2.5)&&(this.yaw+=n*(1-Math.exp((a?-3.2:-1.3)*e)))}let s=this.#o(o,this.yaw);this.reach=s<this.reach?s:_.damp(this.reach,s,4,e),n.position.copy(this.#a(o,this.yaw,this.reach)),n.lookAt(r.x,r.y+.12,r.z),n.updateMatrixWorld(),this.person.root.visible=this.reach>.8}},h8=class{constructor(){this.scene=new lo,this.scene.background=new V(8210997),this.scene.environmentIntensity=.3,this.camera=new oi(26,1,.1,20);let e=new E(0xffe2b8,2.5);e.position.set(1.6,3,3),this.scene.add(e,new rs(0xfff0dd,9067076,1.7));let t=new H(new ti(1.35,64),new fa({color:0xa8664a}));t.position.set(0,1.05,-1.2);let n=new H(new cr(.62,.66,.06,64),new ga({color:0xe9d3ab,roughness:.9}));n.position.y=-.03;let r=new H(new ti(.34,40).rotateX(-Math.PI/2),new fa({color:5911844,transparent:!0,opacity:.35}));r.position.y=.002,this.scene.add(t,n,r),this.time=0,this.turn=.25}show(e){this.person?.dispose(),this.person=new I(p(e)),this.scene.add(this.person.root),this.waves=this.time+1.4}spin(e){this.turn+=e*.01,this.still=this.time+2.5}hide(){this.person?.dispose(),this.person=null}render(e,t,{width:n,height:r},i,a){if(!this.person)return;this.time+=t,this.time>(this.still??0)&&(this.turn+=t*.35),this.person.root.rotation.y=this.turn,this.person.pose({time:this.time,mood:`happy`,wave:_.clamp((this.waves-this.time)*3,0,1)}),this.scene.environment=a;let{camera:o}=this,s=r>n,c=s?r-i:r;o.aspect=n/r;let l=2.35/(c/r),u=Math.max(l,1.25/((s?n:n-i)/n)/o.aspect)/2/Math.tan(_.degToRad(o.fov/2));o.position.set(0,1,u),o.lookAt(0,.95,0),o.setViewOffset(n,r,s?0:i/2,s?i/2:0,n,r),e.setRenderTarget(null),e.render(this.scene,o)}},g8=e=>Math.max(10,Math.round(e/10)*10),_8=class{constructor(e){this.economy=e,this.load()}load({souvenirs:e=[]}={}){this.owned=new Set(e.filter(e=>ae.includes(e))),this.leave()}get progress(){return{souvenirs:[...this.owned]}}enter(e){this.goods=ne[e],this.asked=null,this.haggled=!1}leave(){this.goods=[],this.asked=null}ask(e){let t=this.goods.find(t=>t.id===e);return t?this.owned.has(e)?(this.asked=null,`owned`):(this.asked=t,this.haggled=!1,this.price=g8(t.price*c.first),`price`):null}haggle(){return!this.asked||this.haggled?null:(this.haggled=!0,this.price=g8(this.asked.price*c.kind),`lower`)}buy(){let e=this.asked;return e?this.economy.spend(this.price)?(e.use!==`eat`&&this.owned.add(e.id),this.asked=null,{answer:`sold`,good:e}):{answer:`poor`,good:e}:null}},ex=.38,tx=.65,nx=class{#e=0;#t=null;update(e,t,{cook:n,waiter:r}){let{stage:i}=t;if(i!==this.#t&&(this.#t=i,this.#e=0),this.busy=null,n&&i===K.MIXING)t.setMixing(!0),this.busy=`cook`;else if(n&&(i===K.FOLDING||i===K.LOADING))this.busy=`cook`,this.#n(e,ex)&&(i===K.FOLDING?t.fold(!1):t.startSteaming());else if(r&&i===K.STEAMING&&t.canAddExtra)this.busy=`waiter`,this.#n(e,tx)&&t.addExtra();else if(r&&(i===K.PLATING||i===K.FINISHING)){if(this.busy=`waiter`,!this.#n(e,tx))return;i===K.PLATING?t.plate():!t.addAchar()&&!t.addExtra()&&t.serve()}}#n(e,t){return this.#e+=e,this.#e<t?!1:(this.#e=0,!0)}};function Q(e,{class:t,text:n,on:r={},...i}={},...a){let o=document.createElement(e);t&&(o.className=t),n!==void 0&&(o.textContent=n);for(let[e,t]of Object.entries(i))o.setAttribute(e,t);for(let[e,t]of Object.entries(r))o.addEventListener(e,t);return o.append(...a),o}var $=(e,t,n=`button`)=>Q(`button`,{type:`button`,class:n,text:e,on:{click:t}}),rx=e=>`Rs. ${e.toLocaleString(`en-IN`)}`,ix={"customer.student.order":[`Namaste! Malai ek plate {dish} dinuna. Exam aaunai lagyo!`,`नमस्ते! मलाई एक प्लेट {dish} दिनुन। एक्जाम आउनै लाग्यो!`],"customer.student.happy":[`Kasto mitho! Aba math pani sajilo huncha.`,`कस्तो मिठो! अब म्याथ पनि सजिलो हुन्छ।`],"customer.student.okay":[`Pet bhariyo. Dhanyabad!`,`पेट भरियो। धन्यवाद!`],"customer.student.unhappy":[`Hostel ko khana yo bhanda mitho huncha...`,`होस्टेलको खाना यो भन्दा मिठो हुन्छ।`],"customer.student.left":[`Mero bus aayo. Arko choti hai!`,`मेरो बस आयो। अर्को चोटि है!`],"customer.student.liked":[`Ha ha! Kasto ramailo!`,`हा हा! कस्तो रमाइलो!`],"customer.student.other":[`Huncha, dhanyabad!`,`हुन्छ, धन्यवाद!`],"customer.student.restless":[`Ajhai kati ber lagcha? Padhna baki chha!`,`अझै कति बेर लाग्छ? पढ्न बाँकी छ!`],"reply.order.student.friendly":[`Exam ko lagi subhakamana!`,`एक्जामको लागि शुभकामना!`],"reply.order.student.quick":[`Dui minute matra!`,`दुई मिनेट मात्र!`],"reply.order.student.joke":[`Chhito khanus, bistarai sochnus!`,`छिटो खानुस्, बिस्तारै सोच्नुस्!`],"customer.office_worker.order":[`Ek plate {dish} dinuna. Aaja ali hatar chha!`,`एक प्लेट {dish} दिनुन। आज अलि हतार छ!`],"customer.office_worker.happy":[`Aaja ko sabai bhanda ramro meeting yehi ho!`,`आजको सबैभन्दा राम्रो मिटिङ यही हो!`],"customer.office_worker.okay":[`Thikai chha. Aba kaam ma farkanchhu.`,`ठिकै छ। अब काममा फर्कन्छु।`],"customer.office_worker.unhappy":[`Yo ta ramro bhayena hai.`,`यो त राम्रो भएन है।`],"customer.office_worker.left":[`Hakim le bolaunu bhayo. Ma gaye hai!`,`हाकिमले बोलाउनुभयो। म गएँ है!`],"customer.office_worker.liked":[`Time mai? Dami!`,`टाइममै? दामी!`],"customer.office_worker.other":[`Huncha. Dhanyabad.`,`हुन्छ। धन्यवाद।`],"customer.office_worker.restless":[`Ajhai kati ber? Mero meeting chha.`,`अझै कति बेर? मेरो मिटिङ छ।`],"reply.order.office_worker.friendly":[`Thakai lagyo? Ek chhin aaram garnus.`,`थकाइ लाग्यो? एक छिन आराम गर्नुस्।`],"reply.order.office_worker.quick":[`Time mai pugnu huncha!`,`टाइममै पुग्नुहुन्छ!`],"reply.order.office_worker.joke":[`Hakim lai meeting chha bhannus!`,`हाकिमलाई मिटिङ छ भन्नुस्!`],"customer.regular.order":[`Namaste! Sadhai jastai ek plate {dish} dinuna.`,`नमस्ते! सधैं जस्तै एक प्लेट {dish} दिनुन।`],"customer.regular.happy":[`Tyasaile ta ma sadhai yahi aaunchhu.`,`त्यसैले त म सधैं यहीँ आउँछु।`],"customer.regular.okay":[`Aaja ali arkai chha, tara thikai chha.`,`आज अलि अर्कै छ, तर ठिकै छ।`],"customer.regular.unhappy":[`Aaja ke bhayo?`,`आज के भयो?`],"customer.regular.left":[`Bhid kam bhayepachi aaunchhu hai.`,`भीड कम भएपछि आउँछु है।`],"customer.regular.liked":[`Yaha aauda gharai aaye jasto lagcha.`,`यहाँ आउँदा घरै आए जस्तो लाग्छ।`],"customer.regular.other":[`Huncha, hatar chhaina.`,`हुन्छ, हतार छैन।`],"customer.regular.restless":[`Aaja nikkai bhid chha, hoina?`,`आज निक्कै भीड छ, होइन?`],"reply.order.regular.friendly":[`Feri bhetda khusi lagyo!`,`फेरि भेट्दा खुसी लाग्यो!`],"reply.order.regular.quick":[`Sadhai kai, ahile dinchhu!`,`सधैंकै, अहिले दिन्छु!`],"reply.order.regular.joke":[`Tapai le ta yaha bhada tirnu parcha!`,`तपाईंले त यहाँ भाडा तिर्नुपर्छ!`],"customer.hungry.order":[`Sarai bhok lagyo! Malai ek plate {dish} dinuna.`,`साह्रै भोक लाग्यो! मलाई एक प्लेट {dish} दिनुन।`],"customer.hungry.happy":[`Aho, ek chhin mai siddhiyo!`,`अहो, एक छिनमै सिद्धियो!`],"customer.hungry.okay":[`Pet ta bhariyo.`,`पेट त भरियो।`],"customer.hungry.unhappy":[`Yo ta maile pani khana sakina.`,`यो त मैले पनि खान सकिनँ।`],"customer.hungry.left":[`Bhok le kurna sakina. Maaf garnus!`,`भोकले कुर्न सकिनँ। माफ गर्नुस्!`],"customer.hungry.liked":[`Chhito? Malai man parne kura!`,`छिटो? मलाई मन पर्ने कुरा!`],"customer.hungry.other":[`La. Tayar bhayo?`,`ल। तयार भयो?`],"customer.hungry.restless":[`Pet karaudai chha...`,`पेट कराउँदै छ।`],"reply.order.hungry.friendly":[`Chinta nagarnus, ma chhu ni!`,`चिन्ता नगर्नुस्, म छु नि!`],"reply.order.hungry.quick":[`Sahar kai chhito plate!`,`सहरकै छिटो प्लेट!`],"reply.order.hungry.joke":[`Ek plate matra? Diet ho?`,`एक प्लेट मात्र? डाइट हो?`],"reply.restless.friendly":[`Maaf garnus! Kurnu bhayeko ma dhanyabad.`,`माफ गर्नुस्! कुर्नुभएकोमा धन्यवाद।`],"reply.restless.quick":[`Tayar hunai lagyo, ek chhin!`,`तयार हुनै लाग्यो, एक छिन!`],"reply.restless.joke":[`Ramro momo lai pani nidra chahincha!`,`राम्रो मोमोलाई पनि निद्रा चाहिन्छ!`],"dish.veg_momo":[`veg steam momo`,`भेज स्टिम मोमो`],"dish.chicken_momo":[`chicken steam momo`,`चिकन स्टिम मोमो`],"dish.buff_momo":[`buff steam momo`,`बफ स्टिम मोमो`],"dish.jhol_momo":[`chicken jhol momo`,`चिकन झोल मोमो`],"dish.veg_jhol_momo":[`veg jhol momo`,`भेज झोल मोमो`],"dish.buff_jhol_momo":[`buff jhol momo`,`बफ झोल मोमो`],"dish.fried_momo":[`fried momo`,`फ्राइड मोमो`],"dish.mixed_momo":[`mixed momo`,`मिक्स मोमो`],"dish.kothey_momo":[`kothey momo`,`कोथे मोमो`],"dish.chilli_momo":[`chilli momo`,`चिल्ली मोमो`],"with.tea":[`ek cup masala chiya`,`एक कप मसला चिया`],"with.coffee":[`ek cup dudh coffee`,`एक कप दूध कफी`],"with.soda":[`euta lemon soda`,`एउटा लेमन सोडा`],"with.lassi":[`ek gilas lassi`,`एक गिलास लस्सी`],"with.sel_roti":[`euta sel roti`,`एउटा सेल रोटी`],"with.potatoes":[`ali piro aloo`,`अलि पिरो आलु`],"with.jeri":[`euta jeri`,`एउटा जेरी`],"market.welcome":[`Namaste! Aaunus, ke hernu huncha?`,`नमस्ते! आउनुस्, के हेर्नुहुन्छ?`],"market.ask":[`Yo {good} kati ho?`,`यो {good} कति हो?`],"market.price":[`Yo {price} rupaiya ho. Dherai ramro chha!`,`यो {price} रुपैयाँ हो। धेरै राम्रो छ!`],"market.haggle":[`Ali mahango bhayo. Kam garnus na!`,`अलि महँगो भयो। कम गर्नुस् न!`],"market.lower":[`La, tapai lai {price} rupaiya ma dinchhu.`,`ल, तपाईंलाई {price} रुपैयाँमा दिन्छु।`],"market.buy":[`Huncha, malai dinuna.`,`हुन्छ, मलाई दिनुन।`],"market.sold":[`Dhanyabad! Feri aaunus hai.`,`धन्यवाद! फेरि आउनुस् है।`],"market.poor":[`Paisa pugena. Pachhi aaunus hai!`,`पैसा पुगेन। पछि आउनुस् है!`],"market.owned":[`Yo ta tapai sanga chha ni!`,`यो त तपाईंसँग छ नि!`],"market.leave":[`Ahile hoina, dhanyabad.`,`अहिले होइन, धन्यवाद।`],"goods.elephant":[`kaath ko hatti`,`काठको हात्ती`],"goods.window":[`aankhi jhyal`,`आँखीझ्याल`],"goods.postcards":[`postcard`,`पोस्टकार्ड`],"goods.puppet":[`kathputali`,`कठपुतली`],"goods.lantern":[`lantern`,`लालटिन`],"goods.flute":[`bansuri`,`बाँसुरी`],"goods.topi":[`Dhaka topi`,`ढाका टोपी`],"goods.pashmina":[`pashmina`,`पश्मिना`],"goods.scarf":[`Dhaka muffler`,`ढाका मफलर`],"goods.jug":[`karuwa`,`करुवा`],"goods.pot":[`tama ko gagri`,`तामाको गाग्री`],"goods.cups":[`pittal ko cup`,`पित्तलको कप`],"goods.oranges":[`suntala`,`सुन्तला`],"goods.bananas":[`kera`,`केरा`],"goods.apples":[`syau`,`स्याउ`],"goods.milk_tea":[`dudh chiya`,`दूध चिया`],"goods.lemon_tea":[`lemon chiya`,`लेमन चिया`],"goods.tea_box":[`Ilam ko chiya`,`इलामको चिया`],"goods.marigolds":[`sayapatri`,`सयपत्री`],"goods.garland":[`phool ko mala`,`फूलको माला`],"goods.roses":[`gulaf`,`गुलाफ`],"order.with":[`{dish} ra {extra}`,`{dish} र {extra}`]};function ax(e,t,n=()=>({})){let[r,i]=t===`ne`&&ix[e]||[];if(!r)return{text:z(e,n(z)),spoken:z(e,n(z)),language:`en`,meaning:null};let a=(e,t)=>e.replace(/\{(\w+)\}/g,(e,r)=>n((e,n={})=>ix[e][t].replace(/\{(\w+)\}/g,(e,t)=>n[t]??e))[r]);return{text:a(r,0),spoken:a(i,1),language:t,meaning:z(e,n(z))}}var ox=({recipeId:e,extra:t})=>n=>{let r=n(`dish.${e}`);return{dish:t?n(`order.with`,{dish:r,extra:n(`with.${t}`)}):r}},sx=(e,t)=>`<svg viewBox="0 0 96 52" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="96" height="52" fill="${e}"/>${t}</svg>`,cx=(e,t,n,r,i,a=2)=>`<path d="M${e} ${t}h${n}v30h-${n}z" fill="${i}"/><path d="M${e-3} ${t}l3-5h${n}l3 5z" fill="${r}"/>${Array.from({length:a},(n,r)=>`<path d="M${e+4+r*9} ${t+6}h5v7h-5z" fill="#ffd98a"/>`).join(``)}`,lx={street:sx(`#f6c98d`,`${cx(2,14,23,`#7c3a22`,`#a8502f`)}${cx(30,8,23,`#6a2f1c`,`#b9603a`)}${cx(60,16,32,`#7c3a22`,`#9c4a2c`,3)}<path d="M0 40h96v12H0z" fill="#5b5350"/><path d="M6 46h12m10 0h12m10 0h12m10 0h12" stroke="#f1e2c0" stroke-width="1.6"/><path d="M58 34h17l5 5v6H55v-7z" fill="#2f7f78"/><circle cx="61" cy="45" r="3.2" fill="#221b19"/><circle cx="75" cy="45" r="3.2" fill="#221b19"/>`),basantapur:sx(`#9cc9e6`,`<path d="M0 42h96v10H0z" fill="#b98e6c"/><path d="M4 24h34v18H4z" fill="#a8502f"/><path d="M1 24l4-5h32l4 5z" fill="#5d2b1a"/><path d="M9 29h6v8H9zm10 0h6v8h-6zm10 0h5v8h-5z" fill="#4a2415"/><path d="M58 14h20v28H58z" fill="#b25734"/><path d="M50 31l6-6h24l6 6z" fill="#5d2b1a"/><path d="M53 21l5-6h20l5 6z" fill="#6d3420"/><path d="M58 11l10-8 10 8z" fill="#5d2b1a"/><path d="M65 33h6v9h-6z" fill="#3d1d12"/>`),pokhara:sx(`#a9d6ee`,`<path d="M0 30L16 14l8 8L42 4l15 17 10-9 29 18z" fill="#f4f7fb"/><path d="M42 4l15 17-9 2z" fill="#c3d0e2"/><path d="M0 30q20-9 44-3t52-3v10H0z" fill="#4d7c50"/><path d="M0 32h96v20H0z" fill="#4f97a6"/><path d="M8 38h16m36 2h20M22 47h16m34 0h14" stroke="#a9d8dd" stroke-width="1.5"/><path d="M36 39h26l-5 6H41z" fill="#c4452f"/><path d="M41 39h16" stroke="#f1cf7a" stroke-width="1.6"/>`),chitwan:sx(`#cfe3c0`,`<path d="M0 22q12-10 24-3t24-4 24 3 24-4v20H0z" fill="#5c8350"/><circle cx="12" cy="17" r="9" fill="#3f7040"/><circle cx="84" cy="15" r="11" fill="#3f7040"/><path d="M10 22h4v12h-4zm72 0h4v12h-4z" fill="#694529"/><path d="M0 32h96v8H0z" fill="#9aa650"/><path d="M0 40h96v12H0z" fill="#5f9384"/><path d="M34 38v-7q1-9 14-9 11 0 13 6l8 1 3-5 1 7q0 5-7 5l-3 2h-4v0h-4l-1-3H43v3z" fill="#7b7772"/><path d="M37 37h5v3h-5zm18 0h5v3h-5z" fill="#625e5a"/><path d="M6 46h18m44 2h20" stroke="#b0cdbf" stroke-width="1.5"/>`),namche:sx(`#7db4e0`,`<path d="M0 36L18 10l8 9L44 2l14 18 12-11 26 27z" fill="#f4f7fb"/><path d="M44 2l14 18-9 1-3-7zM18 10l8 9-6 1z" fill="#b9c8de"/><path d="M0 34q24-8 48-2t48-2v22H0z" fill="#7d8a55"/><path d="M8 32h20v12H8zm32 4h20v12H40zm30-5h20v12H70z" fill="#b0a99b"/><path d="M5 32l4-6h18l4 6z" fill="#2f6ca3"/><path d="M37 36l4-6h18l4 6z" fill="#b8402f"/><path d="M67 31l4-6h18l4 6z" fill="#3f8a66"/><path d="M12 35h4v5h-4zm8 0h4v5h-4zm24 4h4v5h-4zm8 0h4v5h-4zm22-5h4v5h-4zm8 0h4v5h-4z" fill="#ffe2a0"/>`)},ux=class{constructor(e){this.words=Q(`p`,{class:`intro-words`}),this.title=Q(`div`,{class:`intro-title`},Q(`strong`,{lang:`ne`,text:z(`intro.title`)}),Q(`span`,{text:z(`intro.subtitle`)})),this.dark=Q(`div`,{class:`intro-dark`}),this.element=Q(`div`,{class:`intro`,on:{pointerdown:e}},this.dark,Q(`i`,{class:`intro-bar`}),Q(`i`,{class:`intro-bar`}),this.words,this.title,Q(`button`,{type:`button`,class:`intro-skip`,text:z(`intro.skip`),on:{click:e}}))}show({words:e,title:t,dark:n}){e!==this.shown&&(this.shown=e,this.words.textContent=e??``,this.words.replaceWith(this.words=this.words.cloneNode(!0))),this.title.classList.toggle(`visible`,t),this.dark.style.opacity=n}close(){this.element.classList.add(`leaving`),setTimeout(()=>this.element.remove(),700)}},dx=class{constructor({close:e,shop:t}){this.lists=Q(`div`,{class:`menu-lists`}),this.element=Q(`div`,{class:`overlay`,role:`dialog`,"aria-modal":`true`,"aria-label":z(`board.title`)},Q(`div`,{class:`card board-card`},Q(`h2`,{},Q(`span`,{lang:`ne`,text:`मेनु`}),` ${z(`board.title`)}`),Q(`div`,{class:`shop-scroll`},this.lists),Q(`div`,{class:`button-row`},$(z(`board.close`),e,`button primary`),$(z(`hud.shop`),t)))),this.element.hidden=!0}show({dishes:e,extras:t}){let n=(e,t)=>Q(`section`,{class:`board-group`},Q(`h3`,{text:e}),Q(`ul`,{},...t.map(({name:e,price:t,open:n,unlock:r,main:i})=>Q(`li`,{class:n?``:`locked`},Q(`span`,{class:`board-name`},e,...i?[Q(`em`,{text:z(`board.main`)})]:[],...n?[]:[Q(`small`,{text:z(`board.unlock`,{amount:r.toLocaleString(`en-IN`)})})]),Q(`b`,{text:rx(t)})))));this.lists.replaceChildren(n(z(`board.momo`),e),n(z(`board.extras`),t))}},fx=[`upgrades`,`menu`,`extras`,`helpers`,`cities`],px=class{constructor({buy:e,close:t}){this.money=Q(`p`,{class:`shop-money`}),this.rows=new Map(is.map(t=>[t.id,this.#e(t,e)]));let n=fx.map(e=>Q(`section`,{class:`shop-group`},Q(`h3`,{text:z(`shop.group.${e}`)}),...is.filter(t=>t.group===e).map(({id:e})=>this.rows.get(e).row)));this.closeButton=$(z(`shop.close`),t,`button primary`),this.element=Q(`div`,{class:`overlay`,role:`dialog`,"aria-modal":`true`,"aria-label":z(`shop.title`)},Q(`div`,{class:`card shop-card`},Q(`header`,{class:`shop-head`},Q(`h2`,{text:z(`shop.title`)}),this.money),Q(`div`,{class:`shop-scroll`},Q(`div`,{class:`shop-list`},...n)),this.closeButton)),this.element.hidden=!0}#e({id:e,prices:t},n){let r=Q(`span`,{class:`shop-effect`}),i=t.length>1?t.map(()=>Q(`i`)):[],a=$(``,()=>n(e),`button small shop-price`);return{row:Q(`div`,{class:`shop-row`},Q(`div`,{class:`shop-text`},Q(`strong`,{},z(`shop.${e}`),Q(`span`,{class:`shop-dots`,"aria-hidden":`true`},...i)),r),a),effect:r,dots:i,price:a}}show(e,t,n){this.money.textContent=z(`shop.money`,{amount:t.toLocaleString(`en-IN`)}),this.closeButton.textContent=n;for(let{id:n,prices:r}of is){let{effect:i,dots:a,price:o}=this.rows.get(n),s=e.level(n),c=e.price(n);i.textContent=z(`shop.${n}.${Math.min(s+1,r.length)}`),a.forEach((e,t)=>e.classList.toggle(`on`,t<s)),o.textContent=c===null?z(`shop.done`):rx(c),o.disabled=c===null||c>t,o.classList.toggle(`done`,c===null),c===null?o.removeAttribute(`aria-label`):o.setAttribute(`aria-label`,z(`shop.buy`,{name:z(`shop.${n}`),amount:c}))}}},mx=class{constructor({nextDay:e,shop:t,travel:n,goOut:r}){this.title=Q(`h2`),this.rows=Q(`dl`,{class:`receipt`}),this.rank=Q(`p`,{class:`summary-rank`}),this.news=Q(`p`,{class:`summary-news`}),this.next=$(``,e,`button primary`),this.goTo=n,this.travel=Q(`div`,{class:`summary-travel`}),this.goOut=$(z(`summary.go_out`),r,`button go-out`),this.element=Q(`div`,{class:`overlay`,role:`dialog`,"aria-modal":`true`,"aria-label":z(`summary.earned`)},Q(`div`,{class:`card summary-card`},Q(`div`,{class:`summary-facts`},this.title,this.rank,this.rows,this.news),Q(`div`,{class:`summary-actions`},this.next,this.goOut,$(z(`hud.shop`),t),this.travel))),this.element.hidden=!0}show({day:e,earned:t,plates:n,lost:r,wages:i,otherStall:a,goals:o,best:s},{money:c,city:l,otherCities:u,tomorrow:d,rankText:f,canGoOut:p}){this.title.textContent=z(`summary.title`,{day:e});let m=[[`earned`,rx(t)],[`plates`,n],[`lost`,r]];o&&m.push([`goals`,z(`summary.goals_value`,{done:o.done,total:o.list.length,amount:o.earned})]),s>1&&m.push([`best`,s]),a&&m.push([`other`,rx(a)]),i&&m.push([`wages`,`- ${rx(i)}`]),m.push([`money`,rx(c)]),this.rows.replaceChildren(...m.map(([e,t])=>Q(`div`,{},Q(`dt`,{text:z(`summary.${e}`)}),Q(`dd`,{text:String(t)})))),this.news.hidden=!d,d&&(this.news.textContent=z(`summary.tomorrow.${d}`)),this.rank.textContent=f,this.next.textContent=`${z(`summary.next`,{day:e+1})}, ${z(`city.${l}`)}`,this.goOut.hidden=!p,this.travel.hidden=!u.length,this.travel.replaceChildren(...u.map(e=>$(z(u.length>1?`city.${e}`:`summary.travel.${e}`),()=>this.goTo(e)))),u.length>1&&this.travel.prepend(Q(`span`,{text:z(`summary.travel`)}))}},hx=class{constructor({ask:e,haggle:t,buy:n,leave:r,words:i}){this.words=i,this.askFor=e,this.name=Q(`strong`),this.money=Q(`span`,{class:`market-money`}),this.says=Q(`p`,{class:`market-says`,role:`status`}),this.goods=Q(`div`,{class:`market-goods`}),this.buy=$(``,n,`button primary`),this.haggle=$(z(`market.haggle.button`),t),this.leave=$(z(`market.leave.button`),r),this.element=Q(`div`,{class:`overlay market`,role:`dialog`,"aria-modal":`true`,"aria-label":z(`market.title`)},Q(`div`,{class:`card`},Q(`div`,{class:`market-head`},this.name,this.money),this.says,this.goods,Q(`div`,{class:`button-row`},this.buy,this.haggle,this.leave))),this.element.hidden=!0}get open(){return!this.element.hidden}close(){this.element.hidden=!0}show({keeper:e,goods:t,asked:n,price:r,haggled:i,owned:a,money:o,said:s}){let c=this.element.hidden;this.element.hidden=!1,this.name.textContent=e,this.money.textContent=z(`hud.money`,{amount:o.toLocaleString(`en-IN`)}),this.says.replaceChildren(...this.words(s)),this.goods.replaceChildren(...t.map(({id:e},t)=>Q(`button`,{type:`button`,class:`good good-${e}`,"aria-pressed":String(n?.id===e),on:{click:()=>this.askFor(e)}},Q(`strong`,{text:z(`goods.${e}`)}),Q(`span`,{text:a.has(e)?z(`market.owned.short`):z(`market.ask.button`)}),Q(`kbd`,{text:t+1})))),this.buy.hidden=this.haggle.hidden=!n,this.haggle.hidden||=i,n&&(this.buy.textContent=z(`market.buy.button`,{price:rx(r)})),c?this.goods.firstChild.focus({preventScroll:!0}):n&&this.buy.focus({preventScroll:!0})}},gx=.56,_x=.16,e5={KeyW:[0,1,0],ArrowUp:[0,1,0],KeyS:[0,-1,0],ArrowDown:[0,-1,0],KeyA:[-1,0,0],ArrowLeft:[-1,0,0],KeyD:[1,0,0],ArrowRight:[1,0,0],Go:[0,1,0],Brake:[0,-1,0]},t5=900,n5=`M12 3l8 10h-5v8H9v-8H4z`,r5=e=>{let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`),n=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return t.setAttribute(`viewBox`,`0 0 24 24`),t.setAttribute(`aria-hidden`,`true`),n.setAttribute(`d`,e),t.append(n),t},i5=(e,t)=>{e.textContent!==t&&(e.textContent=t)},a5=class{constructor({back:e,pause:t,look:n,act:r,ride:i,guide:a}){this.held=new Set,this.stick={x:0,y:0},this.lookAround=n,this.place=Q(`strong`,{class:`walk-place`}),this.arrow=r5(n5),this.goal=Q(`span`),this.guide=Q(`button`,{type:`button`,class:`button small walk-guide`,"aria-label":z(`walk.guide`),on:{click:a}},this.arrow,this.goal),this.hint=Q(`p`,{class:`walk-hint`}),this.act=$(``,r,`button primary`),this.rideButton=$(``,()=>this.riding?i(null):this.choose(!0),`button small`),this.back=$(``,e,`button small`),this.#e(),this.veil=Q(`div`,{class:`veil`}),this.element=Q(`div`,{class:`walk`},Q(`div`,{class:`walk-top`},Q(`div`,{class:`walk-where`},this.guide,this.place),Q(`div`,{class:`button-row`},this.rideButton,this.back,$(z(`hud.pause`),t,`button small`))),this.hint,this.ring,Q(`div`,{class:`pad`},this.#n(`Brake`,`back`),this.#n(`Go`,`go`)),Q(`div`,{class:`walk-enter`},this.act),this.#t(i),this.veil),this.element.hidden=!0}sail(){this.veil.classList.remove(`sailing`),this.veil.offsetWidth,this.veil.classList.add(`sailing`)}#e(){this.knob=Q(`i`),this.ring=Q(`div`,{class:`walk-stick`,"aria-hidden":`true`},...[`up`,`right`,`down`,`left`].map(e=>Q(`b`,{class:e})),this.knob);let e=null,t=({clientX:e,clientY:t})=>{let{left:n,top:r,width:i}=this.ring.getBoundingClientRect(),a=i/2;this.#r((e-n-a)/(a*gx),(t-r-a)/(a*gx))};this.ring.addEventListener(`pointerdown`,n=>{n.preventDefault(),e===null&&(e=n.pointerId,this.ring.setPointerCapture?.(e),this.ring.classList.add(`held`),t(n))}),this.ring.addEventListener(`pointermove`,n=>{n.pointerId===e&&this.ring.classList.contains(`held`)&&t(n)});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])this.ring.addEventListener(t,t=>{t.pointerId===e&&(e=null,this.ring.classList.remove(`held`),this.#r(0,0))});this.ring.addEventListener(`contextmenu`,e=>e.preventDefault())}#t(e){let t=[...s,`foot`];return this.choices=t.map((t,n)=>Q(`button`,{type:`button`,class:`ride ride-${t}`,on:{click:()=>{this.choose(!1),e(t)}}},Q(`i`),Q(`strong`,{text:z(`ride.${t}`)}),Q(`span`,{text:z(`ride.${t}.text`)}),Q(`kbd`,{text:n+1}))),this.picker=Q(`div`,{class:`overlay ride-picker`,role:`dialog`,"aria-modal":`true`,"aria-label":z(`ride.title`)},Q(`div`,{class:`card`},Q(`h2`,{text:z(`ride.title`)}),Q(`div`,{class:`rides`},...this.choices))),this.picker.hidden=!0,this.picker}choose(e,t=this.last){this.last=t,this.release(),this.picker.hidden=!e,e?this.choices[Math.max(0,s.indexOf(t))].focus({preventScroll:!0}):document.activeElement?.blur()}talk(e){this.busy=e,this.release(),this.element.classList.toggle(`talking`,e)}get choosing(){return!this.picker.hidden}#n(e,t){let n=Q(`button`,{type:`button`,class:`pad-button pad-${t}`,"aria-label":z(`pad.${t}`)},r5(n5),Q(`span`,{"aria-hidden":`true`,text:z(`pad.${t}.short`)})),r=t=>r=>{r.preventDefault(),t&&n.setPointerCapture?.(r.pointerId),n.classList.toggle(`held`,t),this.key(e,t)};n.addEventListener(`pointerdown`,r(!0));for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])n.addEventListener(e,r(!1));return n.addEventListener(`contextmenu`,e=>e.preventDefault()),n}get wish(){if(this.choosing||this.busy)return{right:0,ahead:0,turn:0,run:!1};let e=0,t=0-this.stick.y,n=this.stick.x;for(let r of this.held){let[i,a,o]=e5[r]??[0,0,0];e+=i,t+=a,n+=o}let r=this.held.has(`ShiftLeft`)||this.held.has(`ShiftRight`)||-this.stick.y>.92||this.held.has(`Go`)&&performance.now()-this.goingSince>t5;return{right:e,ahead:Math.max(-1,Math.min(1,t)),turn:Math.max(-1,Math.min(1,n)),run:r}}key(e,t){return!(e in e5)&&!e.startsWith(`Shift`)?!1:(t&&e===`Go`&&!this.held.has(e)&&(this.goingSince=performance.now()),t?this.held.add(e):this.held.delete(e),!0)}release(){this.held.clear(),this.fingers?.clear(),this.#r(0,0),this.element.querySelectorAll(`.held`).forEach(e=>e.classList.remove(`held`))}listen(e,t){this.fingers=new Map,e.addEventListener(`pointerdown`,({pointerId:n,clientX:r,clientY:i})=>{t()&&(this.fingers.set(n,{x:r,y:i}),e.setPointerCapture?.(n))}),e.addEventListener(`pointermove`,({pointerId:e,clientX:n,clientY:r})=>{let i=this.fingers.get(e);i&&t()&&(this.lookAround(n-i.x,r-i.y),[i.x,i.y]=[n,r])});let n=({pointerId:e})=>this.fingers.delete(e);window.addEventListener(`pointerup`,n),window.addEventListener(`pointercancel`,n),window.addEventListener(`blur`,()=>this.release())}#r(e,t){let n=Math.max(1,Math.hypot(e,t)),r=e=>Math.abs(e)<_x?0:e;this.knob.style.translate=`${e/n*gx*50}cqw ${t/n*gx*50}cqw`,this.stick={x:r(e/n),y:r(t/n)}}show({mode:e,action:t,place:n,goal:r,moved:i,evening:a}){if(this.riding=e===`ride`,this.mode!==e&&(this.mode=e,this.element.dataset.mode=e,this.hint.replaceChildren(...[`keys`,`touch`].map(t=>Q(`span`,{class:`by-${t}`,text:z(`walk.${e}.${t}`)})))),this.element.classList.toggle(`knows-how`,i>5||!!t),this.act.hidden=!t,t&&i5(this.act,t),i5(this.rideButton,z(this.riding?`ride.off`:`ride.choose`)),this.rideButton.hidden=e===`sit`,i5(this.back,z(a?`walk.home`:`walk.back`)),i5(this.place,n??``),this.place.hidden=!n,this.guide.hidden=e===`sit`||!r,!r)return;i5(this.goal,z(`walk.goal`,{place:r.name,metres:r.metres}));let o=Math.round(r.direction*180/Math.PI/4)*4;o!==this.degrees&&(this.arrow.style.transform=`rotate(${this.degrees=o}deg)`)}},o5=class{constructor({sleep:e,leave:t}){this.title=Q(`h2`,{text:z(`home.title`)}),this.text=Q(`p`),this.rest=$(``,e,`button primary`),this.card=Q(`div`,{class:`card home-card`},this.title,this.text,Q(`div`,{class:`button-row`},this.rest,$(z(`home.leave`),t))),this.element=Q(`div`,{class:`overlay home`},this.card),this.element.hidden=!0}show(e){this.card.hidden=!1,this.text.textContent=z(e?`home.evening`:`home.day`),this.rest.textContent=z(e?`home.sleep`:`home.nap`)}sleep(){this.card.hidden=!0}},s5={paper:`#efe4cd`,house:`#c9a98a`,old:`#a8644a`,road:`#fffdf6`,edge:`#cdbd9f`,water:`#8fc0cc`,green:`#b5cf9a`},c5={trunk:11,primary:10,secondary:9,tertiary:8,unclassified:6,residential:5,living_street:5,pedestrian:5,primary_link:6,secondary_link:6},l5={sight:`#7d2420`,dalbhat:`#c8401f`,tea:`#2b7a5f`,chatpate:`#d99114`,panipuri:`#33589c`,bench:`#8a6bb0`,home:`#e0218a`,boat:`#2b8fd6`},u5=3.2,d5=9,f5=class{constructor({go:e,settle:t,close:n}){this.actions={go:e,settle:t},this.canvas=Q(`canvas`,{class:`map-view`,"aria-hidden":`true`}),this.hint=Q(`p`,{class:`map-hint`,role:`status`}),this.list=Q(`div`,{class:`map-list`}),this.title=Q(`h2`),this.pictures=new Map,this.homeButton=$(``,()=>this.#e(!this.choosing),`button small`),this.element=Q(`div`,{class:`overlay map`,role:`dialog`,"aria-modal":`true`,"aria-label":z(`walk.guide`)},Q(`div`,{class:`card map-card`},Q(`div`,{class:`map-frame`},this.canvas,this.hint,Q(`div`,{class:`map-zoom`},...[[`+`,`map.closer`,1.6],[`−`,`map.farther`,.625]].map(([e,t,n])=>Q(`button`,{type:`button`,class:`button small`,"aria-label":z(t),text:e,on:{click:()=>this.#t(n)}})))),Q(`div`,{class:`map-side`},this.title,this.list,Q(`div`,{class:`button-row`},this.homeButton,$(z(`map.close`),n,`button small primary`)),Q(`p`,{class:`setting-note`,text:z(`place.credit`)})))),this.element.hidden=!0,this.#n()}get open(){return!this.element.hidden}close(){this.element.hidden=!0}show({title:e,city:t,square:n,places:r,here:i,home:a}){let o=!this.open;Object.assign(this,{city:t,places:r,here:i,home:a}),this.element.hidden=!1,this.title.textContent=e,this.pictures.has(t)||this.pictures.set(t,h5(t,n)),this.picture=this.pictures.get(t),o&&(this.at=[i[0],i[1]],this.scale=Math.max(.75,this.canvas.clientWidth/620)),this.#e(!1),this.list.replaceChildren(...r.map(e=>Q(`button`,{type:`button`,class:`map-place`,"aria-pressed":String(!!e.goal),on:{click:()=>this.actions.go(e.target)}},Q(`i`,{style:`background:${l5[e.kind]}`}),Q(`strong`,{text:e.name}),Q(`span`,{text:z(`map.metres`,{metres:e.metres})})))),o&&this.list.firstChild?.focus({preventScroll:!0}),this.#i()}#e(e){this.choosing=e,this.homeButton.textContent=z(e?`map.home.cancel`:this.home?`map.home.move`:`map.home.choose`),this.hint.textContent=e?z(`map.home.hint`):``,this.hint.hidden=!e,this.element.classList.toggle(`choosing`,e)}#t(e){let t=Math.max(this.canvas.clientWidth/this.picture.width,this.canvas.clientHeight/this.picture.height);this.scale=Math.min(u5,Math.max(t,this.scale*e)),this.#i()}#n(){let{canvas:e}=this,t=new Map,n=0;e.addEventListener(`pointerdown`,r=>{t.set(r.pointerId,[r.offsetX,r.offsetY]),e.setPointerCapture?.(r.pointerId),n=0}),e.addEventListener(`pointermove`,e=>{let r=t.get(e.pointerId);if(!r)return;let i=[e.offsetX,e.offsetY],a=[...t.entries()].find(([t])=>t!==e.pointerId)?.[1];if(n+=Math.hypot(i[0]-r[0],i[1]-r[1]),t.set(e.pointerId,i),a)return this.#t(Math.hypot(i[0]-a[0],i[1]-a[1])/Math.max(1,Math.hypot(r[0]-a[0],r[1]-a[1])));this.at=[this.at[0]-(i[0]-r[0])/this.scale,this.at[1]-(i[1]-r[1])/this.scale],this.#i()}),e.addEventListener(`pointerup`,e=>{t.delete(e.pointerId)&&n<d5&&this.#r(e.offsetX,e.offsetY)}),e.addEventListener(`pointercancel`,e=>t.delete(e.pointerId)),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.#t(e.deltaY<0?1.2:1/1.2)},{passive:!1})}#r(e,t){let n=this.at[0]+(e-p5(this.canvas)[0])/this.scale,r=this.at[1]+(t-p5(this.canvas)[1])/this.scale;if(this.choosing)return this.actions.settle(n,r);let i=this.places.map(e=>[Math.hypot(e.map[0]-n,e.map[1]-r)*this.scale,e]).sort(([e],[t])=>e-t)[0];i?.[0]<26&&this.actions.go(i[1].target)}#i(){let{canvas:e,picture:t,city:n,scale:r}=this,i=Math.min(2,window.devicePixelRatio||1),a=e.clientWidth,o=e.clientHeight;if(!a)return;let[s,c,l,u]=n.limits,d=a/2/r,f=o/2/r,p=(e,t,n)=>t>n?(t+n)/2:Math.min(n,Math.max(t,e));this.at=[p(this.at[0],s+d,l-d),p(this.at[1],c+f,u-f)],e.width=a*i,e.height=o*i;let m=e.getContext(`2d`),h=([e,t])=>[(e-this.at[0])*r+a/2,(t-this.at[1])*r+o/2];m.scale(i,i),m.fillStyle=s5.paper,m.fillRect(0,0,a,o);let[g,_]=h([s,c]);m.drawImage(t,g,_,t.width*r,t.height*r),m.textAlign=`center`;for(let{kind:e,map:t,name:n,goal:i}of[...this.places].reverse()){let[s,c]=h(t),l=e===`sight`||e===`home`;s<-40||c<-40||s>a+40||c>o+40||(m5(m,s,c,l?8:6,l5[e]),i&&(m.strokeStyle=`#1c120c`,m.lineWidth=2,m.beginPath(),m.arc(s,c,13,0,7),m.stroke()),!l&&!i&&r<1.6)||(m.font=`700 12px "Trebuchet MS", sans-serif`,m.lineWidth=4,m.strokeStyle=`rgba(255, 252, 240, 0.92)`,m.strokeText(n,s,c-13),m.fillStyle=`#2b140c`,m.fillText(n,s,c-13))}let[v,y]=h(this.here);m.save(),m.translate(v,y),m.rotate(Math.PI-this.here[2]),m.fillStyle=`#1467d8`,m.strokeStyle=`#fff`,m.lineWidth=2.5,m.beginPath(),m.moveTo(0,-13),m.lineTo(9,9),m.lineTo(0,4),m.lineTo(-9,9),m.closePath(),m.stroke(),m.fill(),m.restore()}},p5=e=>[e.clientWidth/2,e.clientHeight/2];function m5(e,t,n,r,i){e.beginPath(),e.arc(t,n,r,0,7),e.fillStyle=i,e.fill(),e.lineWidth=2,e.strokeStyle=`#fff`,e.stroke()}function h5({limits:[e,t,n,r],lanes:i,areas:a,houses:o},s){let c=document.createElement(`canvas`),l=c.getContext(`2d`);c.width=n-e,c.height=r-t,l.fillStyle=s5.paper,l.fillRect(0,0,c.width,c.height),l.translate(-e,-t),l.lineCap=l.lineJoin=`round`;let u=(e,t)=>{e.forEach(([e,t],n)=>n?l.lineTo(e,t):l.moveTo(e,t)),t&&l.closePath()};for(let{kind:e,map:t}of a){let n=eo[e],r=n===`river`;l.beginPath(),u(t,!r),l.fillStyle=l.strokeStyle=n===`green`?s5.green:n===`island`?s5.paper:s5.water,l.lineWidth=18,r?l.stroke():l.fill()}for(let[e,t]of[[s5.edge,2.5],[s5.road,0]])for(let{kind:n,map:r}of i)l.beginPath(),u(r),l.strokeStyle=e,l.lineWidth=(c5[da[n]]??2)+t,l.stroke();l.fillStyle=s5.house,l.beginPath();for(let{map:e}of o)u(e,!0);l.fill(),l.fillStyle=s5.old,l.beginPath();for(let{points:e}of s)u(Array.from({length:e.length/2},(t,n)=>[e[n*2],e[n*2+1]]),!0);return l.fill(),c}var g5=e=>`#${e.toString(16).padStart(6,`0`)}`,_5=e=>{let{woman:t}=d.find(t=>t.id===e)??{woman:{shirt:0xa83222,pieces:[[null,0xf0e6d0],[null,3093568]]}};return[t.shirt,t.pieces[0][1],t.pieces[1][1]].map(g5)},e7=class{constructor({choose:e,spin:t,close:n}){this.name=Q(`strong`,{class:`wardrobe-name`,role:`status`});let r=t=>e({who:w[(w.indexOf(this.choice.who)+t+w.length)%w.length]}),a=(e,t,n)=>Q(`button`,{type:`button`,class:`button small`,"aria-label":z(t),text:e,on:{click:()=>r(n)}});this.dresses=l.map(t=>({id:t,element:Q(`button`,{type:`button`,class:`dress`,"aria-pressed":`false`,on:{click:()=>e({dress:t})}},Q(`span`,{class:`dress-colours`,"aria-hidden":`true`},..._5(t).map(e=>{let t=Q(`i`);return t.style.background=e,t})),Q(`span`,{text:z(`dress.${t}`)}))})),this.extras=[null,...i].map(t=>({id:t,element:Q(`button`,{type:`button`,class:`dress`,"aria-pressed":`false`,text:z(t?`goods.${t}`:`wardrobe.nothing`),on:{click:()=>e({extra:t})}})})),this.extraRow=Q(`div`,{class:`dresses extras`,role:`group`,"aria-label":z(`wardrobe.extra`)},...this.extras.map(({element:e})=>e)),this.done=$(z(`wardrobe.done`),n,`button primary`),this.card=Q(`div`,{class:`card wardrobe-card`},Q(`h2`,{text:z(`wardrobe.title`)}),Q(`div`,{class:`wardrobe-who`},a(`◀`,`wardrobe.previous`,-1),this.name,a(`▶`,`wardrobe.next`,1)),Q(`div`,{class:`dresses`,role:`group`,"aria-label":z(`wardrobe.dress`)},...this.dresses.map(({element:e})=>e)),this.extraRow,Q(`p`,{class:`setting-note`,text:z(`wardrobe.note`)}),this.done),this.element=Q(`div`,{class:`overlay wardrobe`,role:`dialog`,"aria-modal":`true`,"aria-label":z(`wardrobe.title`)},this.card),this.element.hidden=!0,this.element.addEventListener(`pointermove`,e=>{e.buttons&&!e.target.closest(`.card`)&&t(e.movementX)})}show(e,t){this.choice=e,this.name.textContent=e.who,this.dresses.forEach(({id:t,element:n})=>n.setAttribute(`aria-pressed`,String(t===e.dress))),this.extras.forEach(({id:n,element:r})=>{r.hidden=n!==null&&!t.has(n),r.setAttribute(`aria-pressed`,String(n===e.extra))}),this.extraRow.hidden=!i.some(e=>t.has(e))}covered(){let e=performance.now();if(!this.measured||e-this.measured.at>400){let{left:t,top:n}=this.card.getBoundingClientRect();this.measured={at:e,size:window.innerHeight>window.innerWidth?window.innerHeight-n:window.innerWidth-t}}return this.measured.size}},t7=(e,t)=>Q(`button`,{type:`button`,class:`button small icon-button icon-${e}`,"aria-label":z(`hud.${e}`),on:{click:t}},Q(`span`,{class:`word`,text:z(`hud.${e}`)})),n7=250,r7=class{constructor(e,t){this.actions=t,this.#e(),this.#i(),this.#s(),this.#c(),this.#l(),this.#u(),this.shop=new px({buy:t.buy,close:t.closeShop}),this.board=new dx({close:t.closeBoard,shop:t.openShop}),this.summary=new mx({nextDay:t.nextDay,shop:t.openShop,travel:t.travel,goOut:t.goOut}),this.walk=new a5({back:t.backToWork,pause:t.pause,look:t.look,act:t.act,ride:t.ride,guide:t.openMap}),this.market=new hx({ask:t.askPrice,haggle:t.haggle,buy:t.buyGood,leave:t.leaveShop,words:e=>this.#p(e)}),this.walk.element.append(this.market.element),this.map=new f5({go:t.go,settle:t.settle,close:t.closeMap}),this.home=new o5({sleep:t.sleep,leave:t.leaveRoom}),this.wardrobe=new e7({choose:t.dress,spin:t.spin,close:t.closeWardrobe}),this.speech=Q(`div`,{class:`speech`,role:`status`}),this.label=Q(`div`,{class:`object-label`,"aria-hidden":`true`}),this.toast=Q(`div`,{class:`toast`,role:`status`}),this.pops=Q(`div`,{class:`pops`,"aria-hidden":`true`}),this.loading=Q(`div`,{class:`warming-up`,role:`status`}),e.append(this.loading,this.speech,this.hud,this.label,this.pops,this.walk.element,this.map.element,this.home.element,this.toast,this.menu,this.pause,this.summary.element,this.wardrobe.element,this.shop.element,this.board.element,this.settings,this.confirm),this.showScreen(`menu`)}#e(){this.ticketList=Q(`ul`,{class:`ticket-list`}),this.ticketName=Q(`strong`,{class:`ticket-name`}),this.ticketNote=Q(`span`,{class:`ticket-note`});let e=Q(`section`,{class:`ticket`,"aria-label":z(`order.title`)},this.ticketTitle=Q(`span`,{class:`ticket-title`}),this.ticketName,this.ticketList,this.ticketNote,this.ticketSauce=Q(`span`,{class:`ticket-sauce`}),this.ticketExtra=Q(`span`,{class:`ticket-extra`}),this.#n());this.ticket=e,this.money=Q(`output`,{class:`money`,"aria-label":z(`hud.money_label`)}),this.clock=Q(`span`,{class:`clock`}),this.event=Q(`span`,{class:`event`,role:`status`});let t=Q(`div`,{class:`corner`},this.money,t7(`pause`,this.actions.pause),Q(`div`,{class:`today`},this.clock,this.event),t7(`shop`,this.actions.openShop),this.#t(),t7(`menu`,this.actions.openBoard));this.prompt=Q(`p`,{class:`prompt`,"aria-live":`polite`}),this.ingredientButtons=new Map(d0.map(({id:e,key:t})=>[e,Q(`button`,{type:`button`,class:`ingredient`,on:{click:()=>this.actions.ingredient(e)}},Q(`i`,{class:`swatch swatch-${e}`}),Q(`span`,{text:z(`ingredient.${e}`)}),Q(`kbd`,{text:t}))])),this.ingredientRow=Q(`div`,{class:`ingredient-row`},...this.ingredientButtons.values());let{from:n,to:r}=_g.fold;this.foldMarker=Q(`div`,{class:`fold-runner`},Q(`i`));let i=Q(`div`,{class:`fold-green`});i.style.left=`${n*100}%`,i.style.width=`${(r-n)*100}%`,this.foldBar=Q(`div`,{class:`fold-track`,"aria-hidden":`true`},i,this.foldMarker),this.fill=Q(`div`,{class:`bar-fill`}),this.mixBar=Q(`div`,{class:`bar`,role:`progressbar`,"aria-valuemin":0,"aria-valuemax":100},this.fill),this.steamBar=this.#r(),this.primary=Q(`button`,{type:`button`,class:`button primary`,on:{pointerdown:e=>{e.button===0&&this.actions.primaryDown()},click:e=>{e.detail===0&&this.actions.primaryClick()},contextmenu:e=>e.preventDefault()}}),this.achar=$(z(`action.achar`),()=>this.actions.achar()),this.sauceButtons=new Map(f0.map(({id:e},t)=>[e,Q(`button`,{type:`button`,class:`ingredient`,on:{click:()=>this.actions.achar(e)}},Q(`i`,{class:`swatch swatch-${e}`}),Q(`span`,{text:z(`sauce.${e}`)}),Q(`kbd`,{text:t+1}))])),this.sauceRow=Q(`div`,{class:`ingredient-row sauce-row`},...this.sauceButtons.values()),this.extraButtons=new Map(m0.map(({id:e},t)=>[e,Q(`button`,{type:`button`,class:`ingredient`,on:{click:()=>this.actions.extra(e)}},Q(`i`,{class:`swatch swatch-${e}`}),Q(`span`,{text:z(`extra.${e}`)}),Q(`kbd`,{text:t+1}))])),this.extraRow=Q(`div`,{class:`ingredient-row extra-row`,role:`group`,"aria-label":z(`prompt.extra`)},...this.extraButtons.values()),this.replyButtons=a0.tones.map(({id:e,key:t})=>{let n=Q(`span`);return{id:e,words:n,element:Q(`button`,{type:`button`,class:`reply`,on:{click:()=>this.actions.reply(e)}},Q(`kbd`,{text:t.toUpperCase()}),n)}}),this.replies=Q(`div`,{class:`replies`,role:`group`,"aria-label":z(`reply.label`)},...this.replyButtons.map(({element:e})=>e)),this.replies.hidden=!0;let a=Q(`div`,{class:`button-row`},this.achar,this.primary),o=Q(`section`,{class:`panel`},this.replies,this.prompt,this.ingredientRow,this.sauceRow,this.extraRow,this.mixBar,this.foldBar,this.steamBar,a);this.receipt=Q(`section`,{class:`receipt-card`,role:`status`}),this.breakButton=$(z(`hud.break`),this.actions.walk,`button small break-button`),this.hud=Q(`div`,{class:`hud`},e,t,this.breakButton,this.goalCard,this.receipt,o)}#t(){return this.goalCount=Q(`span`,{class:`goal-count`}),this.goalButton=Q(`button`,{type:`button`,class:`button small goals`,"aria-expanded":`false`,on:{click:()=>this.showGoalCard(this.goalCard.hidden)}},Q(`span`,{class:`word`,text:z(`hud.goals`)}),this.goalCount),this.goalRows=Q(`ul`,{class:`goal-list`}),this.goalNote=Q(`p`,{class:`goal-note`}),this.goalCard=Q(`section`,{class:`goal-card`,"aria-label":z(`goals.title`)},Q(`strong`,{text:z(`goals.title`)}),this.goalRows,this.goalNote),this.goalCard.hidden=!0,this.goalButton}#n(){return this.patienceFill=Q(`div`,{class:`patience-fill`}),this.patienceText=Q(`span`,{class:`patience-text`}),Q(`div`,{class:`patience`},Q(`div`,{class:`patience-bar`},this.patienceFill),this.patienceText)}#r(){let{goodFrom:e,perfectFrom:t,perfectTo:n,goodTo:r,burntFrom:i}=_g.zones,a=[[`undercooked`,0,e],[`good`,e,t],[`perfect`,t,n],[`good`,n,r],[`overcooked`,r,i]].map(([e,t,n])=>{let r=Q(`div`,{class:`zone zone-${e}`});return r.style.width=`${(n-t)/i*100}%`,e===`perfect`&&(r.textContent=z(`quality.perfect`)),r}),{temperatures:o}=_g,s=[[0,`start`],...Object.entries(_g.zones).map(([e,t])=>[t/i,e])].map(([e,t])=>{let n=Q(`span`,{text:z(`steam.degrees`,{value:o[t]})});return n.style.left=`${e*100}%`,n});return this.marker=Q(`div`,{class:`marker`}),this.temperature=Q(`strong`,{class:`temperature`}),this.steamState=Q(`span`,{class:`steam-state`}),this.steamTrack=Q(`div`,{class:`steam-track`,role:`progressbar`,"aria-valuemin":0,"aria-valuemax":100},...a,this.marker),Q(`div`,{class:`steam`},Q(`div`,{class:`steam-reading`},this.temperature,this.steamState),this.steamTrack,Q(`div`,{class:`steam-scale`,"aria-hidden":`true`},...s))}#i(){let e=Q(`div`,{class:`how`},Q(`h2`,{text:z(`how.title`)}),Q(`ol`,{},...[1,2,3,4,5,6,7,8].map(e=>Q(`li`,{text:z(`how.${e}`)}))),Q(`p`,{text:z(`how.controls`)}),$(z(`how.close`),()=>this.#o(!1)));this.landscapeButton=$(``,this.actions.landscape),this.landscapeButton.hidden=!ls;let t=Q(`div`,{class:`menu-main`},Q(`h1`,{class:`logo`},Q(`span`,{text:z(`game.title`)}),Q(`em`,{text:z(`game.title_suffix`)})),Q(`p`,{class:`tagline`,text:z(`game.tagline`)}),this.#a(),this.continueButton=$(``,this.actions.continueGame,`button primary large`),this.savedNote=Q(`p`,{class:`saved-note`}),this.newButton=$(z(`menu.start`),this.actions.start,`button primary large`),Q(`div`,{class:`button-row`},$(z(`wardrobe.open`),this.actions.openWardrobe),$(z(`menu.how`),()=>this.#o(!0)),$(z(`settings.title`),()=>this.openSettings()),this.landscapeButton));this.menu=Q(`main`,{class:`overlay menu`},Q(`div`,{class:`card menu-card`},t,e)),this.howParts={start:t,howText:e},e.hidden=!0}#a(){return this.placeButtons=[`street`,`basantapur`,...Object.keys(ss).filter(e=>e!==`kathmandu`)].map(e=>({id:e,element:Q(`button`,{type:`button`,class:`place place-${e}`,"aria-pressed":`false`,on:{click:()=>this.actions.place(e)}},function(e){let t=document.createElement(`span`);return t.className=`place-picture`,t.innerHTML=lx[e],t}(e),Q(`strong`,{text:z(`place.${e}`)}))})),this.placeNote=Q(`p`,{class:`place-note`,"aria-live":`polite`}),this.mapCredit=Q(`a`,{class:`map-credit`,href:`https://www.openstreetmap.org/copyright`,target:`_blank`,rel:`noopener`,text:z(`place.credit`)}),Q(`div`,{class:`places`,role:`group`,"aria-label":z(`place.title`)},...this.placeButtons.map(({element:e})=>e),this.placeNote,this.mapCredit)}showPlace(e,t){this.placeButtons.forEach(({id:n,element:r})=>{r.setAttribute(`aria-pressed`,String(n===e)),r.hidden=n in ss&&!t.includes(n)}),this.placeNote.textContent=z(`place.${e}.text`),this.breakButton.hidden=this.mapCredit.hidden=![`basantapur`,`pokhara`].includes(e)}#o(e){this.howParts.start.hidden=e,this.howParts.howText.hidden=!e,(e?this.howParts.howText:this.howParts.start).querySelector(`button`).focus()}#s(){this.pause=Q(`div`,{class:`overlay`,role:`dialog`,"aria-modal":`true`,"aria-label":z(`pause.title`)},Q(`div`,{class:`card`},Q(`h2`,{text:z(`pause.title`)}),$(z(`pause.resume`),this.actions.resume,`button primary`),$(z(`wardrobe.open`),this.actions.openWardrobe),$(z(`settings.title`),()=>this.openSettings()),$(z(`pause.restart`),this.actions.start),$(z(`pause.menu`),this.actions.menu)))}#c(){this.resultStars=Q(`div`,{class:`stars`,role:`img`}),this.resultTitle=Q(`strong`,{class:`receipt-title`}),this.resultRows=Q(`dl`,{class:`receipt`}),this.receipt.append(this.resultStars,this.resultTitle,this.resultRows)}#l(){let e=e=>{let t=Q(`input`,{type:`range`,min:0,max:100,step:5,id:`setting-${e}`});return t.addEventListener(`input`,()=>this.actions.settings({[e]:t.valueAsNumber/100})),[t,Q(`div`,{class:`setting`},Q(`label`,{for:t.id,text:z(`settings.${e}`)}),t)]},[t,n]=e(`street`),[r,i]=e(`effects`),a=e=>{let t=Q(`input`,{type:`checkbox`,id:`setting-${e}`});return t.addEventListener(`change`,()=>this.actions.settings({[e]:t.checked})),[t,Q(`div`,{class:`setting`},Q(`label`,{for:t.id,text:z(`settings.${e}`)}),t)]},[o,s]=a(`muted`),[c,l]=a(`meaning`),[u,d]=a(`landscape`);d.hidden=!ls;let[f,p]=a(`vibration`);p.hidden=!navigator.vibrate||!window.matchMedia(`(pointer: coarse)`).matches;let[m,h]=a(`fog`),[g,_]=a(`reflections`);this.settingInputs={street:t,effects:r,muted:o,meaning:c,landscape:u,vibration:f,fog:m,reflections:g},this.fullScreen=$(z(`settings.fullscreen`),this.actions.fullScreen),this.fullScreen.hidden=!hs(),this.settings=this.#d(z(`settings.title`),d,n,i,l,s,p,h,_,Q(`p`,{class:`setting-note`,text:z(`settings.slow`)}),this.fullScreen,$(z(`settings.done`),()=>this.closeDialog(),`button primary`))}#u(){this.confirm=this.#d(z(`confirm.title`),Q(`p`,{text:z(`confirm.text`)}),$(z(`confirm.no`),()=>this.closeDialog(),`button primary`),$(z(`confirm.yes`),this.actions.confirmNew))}#d(e,...t){let n=Q(`div`,{class:`overlay`,role:`dialog`,"aria-modal":`true`,"aria-label":e},Q(`div`,{class:`card`},Q(`h2`,{text:e}),...t));return n.hidden=!0,n}openSettings(){this.#f(this.settings)}askNewGame(){this.#f(this.confirm)}#f(e){this.returnFocus=document.activeElement,this.menu.inert=this.pause.inert=!0,e.hidden=!1,e.querySelector(`.primary`).focus({preventScroll:!0})}closeDialog(){let e=[this.settings,this.confirm].find(e=>!e.hidden);return this.menu.inert=this.pause.inert=!1,e?(e.hidden=!0,this.returnFocus?.focus(),!0):!1}showScreen(e){this.menu.hidden=e!==`menu`,this.pause.hidden=e!==`paused`,this.shop.element.hidden=e!==`shop`,this.board.element.hidden=e!==`board`,this.summary.element.hidden=e!==`summary`,this.wardrobe.element.hidden=e!==`wardrobe`,this.home.element.hidden=e!==`home`,this.closeDialog(),this.walk.element.hidden=e!==`walking`,this.speech.hidden=this.hud.hidden=[`menu`,`walking`,`wardrobe`,`home`].includes(e),this.hud.inert=e!==`playing`,this.setLabel(null);let t={menu:this.menu,paused:this.pause,shop:this.shop.element,board:this.board.element,summary:this.summary.element,wardrobe:this.wardrobe.element,home:this.home.element}[e];t?t.querySelector(`.primary:not([hidden])`).focus({preventScroll:!0}):document.activeElement?.blur()}showSave(e){this.continueButton.hidden=this.savedNote.hidden=!e,this.newButton.textContent=z(e?`menu.new`:`menu.start`),this.newButton.className=e?`button`:`button primary large`,e&&(this.continueButton.textContent=z(`menu.continue`),this.savedNote.textContent=z(`menu.saved`,{day:e.day,amount:e.money.toLocaleString(`en-IN`),plates:e.platesServed}))}hideOrder(){this.ticket.hidden=!0}showOrder(e,t){this.ticket.hidden=!1,this.ticketTitle.textContent=z(`order.title`,{name:t.name}),this.ticketName.textContent=z(`recipe.${e.id}`),this.ticketNote.textContent=z(`order.portion`,{count:e.portionSize}),this.ticketSauce.replaceChildren(Q(`i`,{class:`swatch swatch-${t.sauce}`}),z(`sauce.${t.sauce}`)),this.ticketExtra.hidden=!t.extra,this.ticketExtra.classList.remove(`done`),t.extra&&this.ticketExtra.replaceChildren(Q(`i`,{class:`swatch swatch-${t.extra}`}),z(`extra.${t.extra}`)),this.ticketItems=new Map(Object.keys(e.ingredients).map(e=>[e,Q(`li`,{text:z(`ingredient.${e}`)})])),this.ticketList.replaceChildren(...this.ticketItems.values()),this.ingredientButtons.forEach(e=>{e.disabled=!1}),this.toast.classList.remove(`visible`)}markIngredient(e){this.ticketItems.get(e).classList.add(`done`),this.ingredientButtons.get(e).disabled=!0}showStage(e){let{stage:t}=e;this.sauceRow.hidden=!0,this.ingredientRow.hidden=t!==K.INGREDIENTS,this.mixBar.hidden=t!==K.MIXING,this.foldBar.hidden=t!==K.FOLDING,this.steamBar.hidden=t!==K.STEAMING,this.primary.hidden=[K.IDLE,K.INGREDIENTS,K.SERVED].includes(t),this.refreshPrompt(e)}refreshPrompt({stage:e,folded:t,recipe:n,quality:r,acharAdded:i,canAddExtra:a}){if(this.extraRow.hidden=!a||e===K.FINISHING&&!i,e===K.IDLE||e===K.SERVED){this.prompt.textContent=this.waitingText??``,this.achar.hidden=this.sauceRow.hidden=!0;return}let o=this.sauces.length>1,s=n.method===`fry`&&(e===K.LOADING||e===K.STEAMING)?`_fry`:``,c=e===K.FINISHING?i?a?`extra`:`finishing_done`:o?`finishing_many`:e:e+s;this.prompt.textContent=z(`prompt.${c}`,{done:t,total:n.portionSize,quality:r?z(`quality.${r}`):``}),this.primary.textContent=z(e===K.FINISHING?`action.serve`:`action.${e}${e===K.LOADING?s:``}`);let l=e===K.FINISHING&&!i;this.achar.hidden=!l||o,this.sauceRow.hidden=!l||!o}updateProgress(e){if(e.stage===K.FOLDING)this.foldMarker.style.transform=`translateX(${e.foldPosition*100}%)`;else if(e.stage===K.MIXING)this.fill.style.width=`${e.mixProgress*100}%`,this.mixBar.setAttribute(`aria-valuenow`,Math.round(e.mixProgress*100));else if(e.stage===K.STEAMING){let t=e.currentQuality;this.marker.style.left=`${e.steamProgress*100}%`;let n=Math.floor(e.temperature);n!==this.degrees&&(this.temperature.textContent=z(`steam.degrees`,{value:this.degrees=n}));let r=z(t===`undercooked`?`zone.undercooked`:`quality.${t}`);this.steamState.textContent!==r&&(this.steamState.textContent=r,this.steamState.dataset.quality=t);let i=Math.round(e.steamProgress*100);if(i===this.steamNow)return;this.steamNow=i,this.steamTrack.setAttribute(`aria-valuenow`,i),this.steamTrack.setAttribute(`aria-valuetext`,`${this.temperature.textContent}, ${r}`)}}openIntro(e){this.intro=new ux(e),this.menu.classList.add(`waiting`),this.menu.inert=!0,this.menu.after(this.intro.element)}closeIntro(){this.intro.close(),this.intro=null,this.menu.inert=!1,this.menu.classList.replace(`waiting`,`arriving`),this.menu.querySelector(`.primary:not([hidden])`).focus({preventScroll:!0})}setLoading(e){this.loading.textContent=e?z(`loading`):``}setSauces(e){this.sauces=e,this.sauceButtons.forEach((t,n)=>{t.hidden=!e.includes(n)}),this.sauceRow.style.setProperty(`--columns`,e.length)}setExtras(e){this.extraButtons.forEach((t,n)=>{t.hidden=!e.includes(n)}),this.extraRow.style.setProperty(`--columns`,e.length),this.extraRow.style.setProperty(`--phone-columns`,Math.min(3,e.length))}markExtra(){this.ticketExtra.classList.add(`done`)}#p({text:e,meaning:t}){return[Q(`span`,{text:e,lang:t?`ne-Latn`:`en`}),...t&&this.meaning?[Q(`small`,{text:t,lang:`en`})]:[]]}showReplies(e){this.replies.hidden=!e,e&&this.replyButtons.forEach(({id:t,words:n})=>{n.replaceChildren(...this.#p(e[t]))})}showClock(e,t,n){let r=z(`hud.day`,{day:e,time:t});this.clock.textContent!==r&&(this.clock.textContent=r);let i=n?z(`event.${n}`):``;this.event.textContent!==i&&(this.event.textContent=i,this.event.dataset.event=n??``)}setMoney(e,t=0){this.money.textContent=z(`hud.money`,{amount:e.toLocaleString(`en-IN`)}),this.money.classList.remove(`bump`),t>0&&(this.money.offsetWidth,this.money.classList.add(`bump`))}showReceipt({stars:e,quality:t,food:n,acharPenalty:r,wrongSauce:i,extra:a,missingExtra:o,tip:s,total:c,streak:l=0,visit:u}){this.resultStars.setAttribute(`aria-label`,z(`result.stars`,{count:e})),this.resultStars.replaceChildren(...[1,2,3].map(t=>Q(`span`,{class:t<=e?`star on`:`star`,text:t<=e?`★`:`☆`}))),this.resultTitle.textContent=z(`result.title.${e}`);let d=[[z(`result.cooking`),z(`quality.${t}`)],[z(`result.food`),rx(n)]];a&&d.push([z(`extra.${u.customer.extra}`),rx(a)]),o&&d.push([z(`result.no_extra`,{extra:z(`extra.${u.customer.extra}`).toLowerCase()}),z(`result.not_paid`)]),r>0&&d.push([z(`result.no_achar`),`- ${rx(r)}`]),i&&d.push([z(`result.wrong_sauce`),z(`result.no_tip`)]),l>1&&d.push([z(`result.streak`),`x${l}`]),d.push([z(`result.tip`),rx(s)],[z(`result.total`),rx(c)]),this.resultRows.replaceChildren(...d.map(([e,t])=>Q(`div`,{},Q(`dt`,{text:e}),Q(`dd`,{text:t})))),this.showGoalCard(!1),this.receipt.classList.add(`visible`)}hideReceipt(){this.receipt.classList.remove(`visible`)}setWaitingText(e,t){this.waitingText=e?z(e):null,this.refreshPrompt(t)}updatePatience({current:e,patienceLeft:t}){if(e?.state!==q.WAITING)return;let n=t>.45?`calm`:t>.15?`restless`:`leaving`,r=Math.round(t*200)/200;r!==this.patienceShare&&(this.patienceFill.style.transform=`scaleX(${this.patienceShare=r})`),this.patienceFill.dataset.level!==n&&(this.patienceFill.dataset.level=n,this.patienceText.textContent=z(`patience.${n}`))}say(e){this.speech.classList.toggle(`visible`,e!==null),e!==null&&(this.speech.replaceChildren(...this.#p(e)),this.speechSize=null)}moveSpeech(e,t,n){if(!this.speech.classList.contains(`visible`))return;let r=performance.now();(!this.speechSize||r-this.speechSize.at>n7)&&(this.speechSize={at:r,width:this.speech.offsetWidth,height:this.speech.offsetHeight,answers:this.replies.hidden?1/0:this.replies.getBoundingClientRect().top});let{width:i,height:a,answers:o}=this.speechSize,s=n?e-i:e,c=us(),l=Math.max(c?206:8,Math.min(s,window.innerWidth-c-i-8));l!==s&&(t-=a+16),t=Math.max(8,Math.min(t,o-a-8)),this.speech.classList.toggle(`to-left`,n),this.speech.style.transform=`translate(${l}px, ${t}px)`}showSettings({street:e,effects:t,...n}){this.meaning=n.meaning,this.landscapeButton.textContent=z(n.landscape?`menu.landscape.on`:`menu.landscape.off`),this.settingInputs.street.value=e*100,this.settingInputs.effects.value=t*100,Object.entries(n).forEach(([e,t])=>{this.settingInputs[e]&&(this.settingInputs[e].checked=t)})}showGoals({list:e,done:t},n){this.goalCount.textContent=`${t}/${e.length}`,this.goalButton.setAttribute(`aria-label`,z(`hud.goals_label`,{done:t,total:e.length})),this.goalRows.replaceChildren(...e.map(e=>Q(`li`,{class:e.done?`done`:e.failed?`failed`:``},Q(`span`,{text:z(`goal.${e.id}`,{target:e.target.toLocaleString(`en-IN`)})}),Q(`b`,{text:e.done?`✓`:e.failed?`✗`:e.target>1?`${e.value.toLocaleString(`en-IN`)}/${e.target.toLocaleString(`en-IN`)}`:``})))),this.goalNote.textContent=`${z(`goals.reward`,{amount:e[0]?.reward??0})}. ${n}`}showGoalCard(e){this.goalCard.hidden=!e,this.goalButton.setAttribute(`aria-expanded`,String(e)),e&&this.hideReceipt()}pop(e,t,n,r=``){let i=Q(`span`,{class:`pop ${r}`,text:e});for(i.style.left=`${Math.max(90,Math.min(window.innerWidth-us()-90,t))}px`,i.style.top=`${Math.max(90,n)}px`,i.addEventListener(`animationend`,()=>i.remove()),setTimeout(()=>i.remove(),1600);this.pops.childElementCount>4;)this.pops.firstChild.remove();this.pops.append(i)}showToast(e,t=1800){this.toast.textContent=e,this.toast.classList.add(`visible`),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.toast.classList.remove(`visible`),t)}setLabel(e,t=0,n=0){this.label.classList.toggle(`visible`,e!==null),e!==null&&(this.label.textContent=e,this.label.style.transform=`translate(-50%, -100%) translate(${t}px, ${n}px)`)}},i7=e=>{let t=Math.sin(e*127.1+11.7)*43758.5453;return t-Math.floor(t)},a7=(e,t=u0)=>t.festivals[(e-1)%t.yearDays+1]??null,o7=(e,t=u0)=>e>1&&!a7(e,t)&&i7(e)<t.rainChance,s7=class{constructor(e=u0){this.config=e,this.start(1)}start(e){this.day=e,this.hour=this.config.opens,this.festival=a7(e,this.config),this.raining=o7(e,this.config)}update(e){this.hour=Math.min(this.config.closes,this.hour+e/this.config.secondsPerHour)}get closed(){return this.hour>=this.config.closes}get rush(){return this.config.rushHours.some(([e,t],n)=>this.hour>=e&&this.hour<t&&(this.day>1||n>0))}get tips(){return(this.rush?this.config.rushTips:1)*(this.festival?this.config.festivalTips:1)}get text(){let e=Math.floor(this.hour%1*6+1e-6)*10;return`${Math.floor(this.hour+1e-9)}:${String(e).padStart(2,`0`)}`}},c7=class{#e=new Map;on(e,t){return this.#e.has(e)||this.#e.set(e,new Set),this.#e.get(e).add(t),()=>this.#e.get(e).delete(t)}emit(e,t={}){for(let n of[...this.#e.get(e)??[]])n(t)}},l7=[{tune:`newari`,x:9,y:-47,near:9,far:62},{tune:`newari`,x:-14,y:22,near:8,far:48,soft:.7},{tune:`newari`,x:420,y:-330,near:8,far:60,soft:.8},{tune:`mani`,x:-1637,y:-1178,near:26,far:210}];function u7(e,t,n=[1,0]){let r={};for(let{tune:i,x:a,y:o,near:s,far:c,soft:l=1}of l7){let u=a-e,d=o-t,f=Math.hypot(u,d),p=Math.max(0,Math.min(1,(c-f)/(c-s))),m=p*p*l;m<=(r[i]?.volume??0)||(r[i]={volume:m,side:f<1?0:(u*n[0]+d*n[1])/f*Math.min(1,f/s)*.7})}return r}var d7=class{constructor({canvas:e,camera:t,interactive:n,handlers:r}){this.canvas=e,this.camera=t,this.interactive=n,this.handlers=r,this.raycaster=new ia,this.pointer=new ns,e.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&r.onHover(this.#e(e))}),e.addEventListener(`pointerleave`,()=>r.onHover(null)),e.addEventListener(`pointerdown`,e=>{if(!e.isPrimary||e.button!==0)return;let t=this.#e(e),n=e.pointerType===`mouse`?t:r.nearest(e.clientX,e.clientY,t);n&&r.onObjectDown(n)}),window.addEventListener(`pointerup`,r.onRelease),window.addEventListener(`pointercancel`,r.onRelease),window.addEventListener(`blur`,r.onRelease),window.addEventListener(`keydown`,e=>{e.ctrlKey||e.metaKey||e.altKey||r.onKeyDown(e)&&e.preventDefault()}),window.addEventListener(`keyup`,e=>{r.onKeyUp(e)&&e.preventDefault()})}#e(e){let t=this.canvas.getBoundingClientRect();this.pointer.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.raycaster.setFromCamera(this.pointer,this.camera);let[n]=this.raycaster.intersectObjects([...this.interactive.values()],!0),r=n?.object;for(;r&&!r.userData.id;)r=r.parent;return r?.userData.id??null}},f7=.1,p7=class{#e=null;#t=0;constructor(e){this.onFrame=e}start(){this.#e===null&&(this.#t=performance.now(),this.#e=requestAnimationFrame(this.#n))}stop(){cancelAnimationFrame(this.#e),this.#e=null}#n=e=>{this.#e=requestAnimationFrame(this.#n);let t=Math.min(Math.max((e-this.#t)/1e3,0),f7);this.#t=e,this.onFrame(t)}},m7=(e,t,n)=>new S(e,t,n),h7=[{seconds:2.9,words:`place`,fov:44,from:[m7(-3.4,2.5,-2.9),m7(-2.6,2.75,-20)],to:[m7(1.8,2.15,-3),m7(1.9,2.45,-20)]},{seconds:2.5,words:`momo`,fov:30,from:[m7(.3,2.25,2.9),m7(1.5,1.45,-.1)],to:[m7(1.35,1.95,2.5),m7(1.9,1.7,-.1)]},{seconds:3.4,title:.9,fov:34,from:[m7(-1.1,3,3.3),m7(.05,3.25,.55)],to:null}],g7=h7.reduce((e,{seconds:t})=>e+t,0),_7=.3,e9=e=>e*e*(3-2*e),t9=class{constructor(e){this.renderer=e,this.frames=0,this.since=performance.now(),this.element=document.createElement(`output`),this.element.className=`debug`,document.body.append(this.element)}frame(){this.frames+=1;let e=performance.now();if(e-this.since<1e3)return;let t=Math.round(this.frames*1e3/(e-this.since)),{calls:n,triangles:r}=this.renderer.info.render,i=this.renderer.getPixelRatio().toFixed(2);this.element.textContent=`${t} fps, ${n} draw calls, ${r} triangles, scale ${i}`,this.frames=0,this.since=e}},n9=6,r9=6,i9=3,a9=new Set([`tea`,`coffee`,`soda`,`lassi`]),o9=6,s9=64,c9={[K.IDLE]:-.2,[K.INGREDIENTS]:-.95,[K.MIXING]:-.6,[K.FOLDING]:-.95,[K.LOADING]:.1,[K.STEAMING]:.9,[K.PLATING]:.95,[K.FINISHING]:.6,[K.SERVED]:-.1},l9={[K.MIXING]:[`mixingBowl`],[K.FOLDING]:[`mixingBowl`,`tray`],[K.LOADING]:[`steamer`,`tray`],[K.STEAMING]:[`steamer`],[K.PLATING]:[`plate`,`steamer`],[K.FINISHING]:[`plate`]},u9={lakeside:{from:70,to:190,low:!0},street:{from:7,to:36},basantapur:{from:45,to:190,low:!0},chitwan:{from:16,to:75},namche:{from:16,to:90}},d9={basantapur:`kathmandu`,lakeside:`pokhara`},f9=e=>Object.keys(d9).find(t=>d9[t]===e),p9=class{constructor(e,t){this.bus=new c7,this.cooking=new o_(this.bus),this.economy=new ev(this.bus),this.streak=new lv(this.bus),this.goals=new sv(this.bus,this.streak),this.rest=new cv(this.bus),this.home=new tv,this.market=new _8(this.economy),this.phone=ms(),this.screenLock=new ps,this.screen=`menu`,this.introTime=null,this.servedStreaks=new WeakMap,this.business=new _0(this.economy),this.clock=new s7,this.helpers=new nx,this.customers=new l0(this.bus,{conditions:this.#t()}),this.save=new cs(os()),this.audio=new i0(this.save.loadSettings(!this.phone)),this.labelPoint=new S,this.speechPoint=new S,this.view=new n4(e,{phone:this.phone}),this.stall=new sb,this.streetLife=this.roadside=new fr,this.extras=new d3,this.shelf=new ha,this.atmosphere=new _v(this.view),this.view.scene.add(this.streetLife.root,this.stall.root,this.extras.root,this.shelf.root,this.atmosphere.root);let{fog:n,reflections:r}=this.audio.settings;Object.assign(this.view.effects,{fog:n,reflections:r}),this.customerView=new t2(this.stall),this.customerView.simple=this.phone,this.view.scene.add(this.customerView.root),this.view.onSimplify(e=>{e>=2&&(this.customerView.simple=!0),this.sparse=e>=3,this.sparse&&this.#y(this.streetLife)}),this.view.onResize(e=>this.stall.steam.setViewportHeight(e)),this.ui=new r7(t,{start:()=>{ds(this.audio.settings.landscape),this.startNewGame()},continueGame:()=>{ds(this.audio.settings.landscape),this.play(this.save.loadProgress()??{})},confirmNew:()=>this.play({}),settings:e=>this.changeSettings(e),fullScreen:fs,landscape:()=>this.changeSettings({landscape:!this.audio.settings.landscape}),menu:()=>this.openMenu(),pause:()=>this.pause(),resume:()=>this.resume(),place:e=>this.choosePlace(e),walk:()=>this.takeBreak(),backToWork:()=>this.backToWork(),look:(e,t)=>this.explorer?.look(e,t),act:()=>this.act(),ride:e=>this.ride(e),openMap:()=>this.openMap(),go:e=>this.goTo(e),settle:(e,t)=>this.settle(e,t),closeMap:()=>this.closeMap(),sleep:()=>this.sleep(),leaveRoom:()=>this.leaveRoom(),goOut:()=>this.goOut(),openWardrobe:()=>this.openWardrobe(),dress:e=>this.dress(e),askPrice:e=>this.askPrice(e),haggle:()=>this.haggle(),buyGood:()=>this.buyGood(),leaveShop:()=>this.leaveShop(),spin:e=>this.mirror.spin(e),closeWardrobe:()=>this.closeWardrobe(),ingredient:e=>this.cooking.selectIngredient(e),achar:e=>this.cooking.addAchar(e),extra:e=>this.cooking.addExtra(e),reply:e=>this.customers.reply(e),openShop:()=>this.openShop(),closeShop:()=>this.closeShop(),openBoard:()=>this.openBoard(),closeBoard:()=>this.setScreen(`playing`),buy:e=>this.buy(e),nextDay:()=>this.startDay(),travel:e=>this.travel(e),primaryDown:()=>this.primaryAction(),primaryClick:()=>{this.cooking.stage===K.MIXING?this.cooking.setMixing(!this.cooking.mixing):this.primaryAction()}});let i=this.save.loadProgress();i&&this.business.load(i),this.#m(),this.ui.setMoney(this.economy.money),this.ui.showSettings(this.audio.settings),this.#h(),this.ui.walk.listen(e,()=>this.screen===`walking`),this.ui.showSave(i),this.ui.showScreen(`menu`);for(let e of[`pointerdown`,`keydown`])window.addEventListener(e,()=>this.audio.unlock(),!0);t.addEventListener(`click`,e=>{e.target.closest(`button`)&&this.audio.play(`click`)}),this.input=new d7({canvas:e,camera:this.view.camera,interactive:this.stall.interactive,handlers:{onHover:e=>this.hover(e),nearest:(e,t,n)=>this.nearest(e,t,n),onObjectDown:e=>this.useObject(e),onRelease:()=>this.cooking.setMixing(!1),onKeyDown:e=>this.keyDown(e),onKeyUp:e=>this.keyUp(e)}}),this.#n(),this.#S();let a=new URLSearchParams(location.search);this.speed=1,a.has(`debug`)&&(window.game=this,this.readout=new t9(this.view.renderer),this.speed=Math.min(8,Math.max(1,Number(a.get(`speed`))||1))),(a.has(`intro`)||!(a.has(`debug`)||matchMedia(`(prefers-reduced-motion: reduce)`).matches))&&this.#g(),this.loop=new p7(e=>this.frame(e)),document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.pause(),this.loop.stop()):this.graphicsReady&&this.loop.start()}),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.pause(),this.loop.stop(),this.graphicsReady=!1,this.preparation=null,this.ui.showToast(z(`error.context`))}),e.addEventListener(`webglcontextrestored`,()=>this.#e()),this.#e()}async#e(){let e=this.preparation=this.view.prepare();this.ui.setLoading(!0),await e.catch(e=>console.error(e)),this.preparation===e&&(this.graphicsReady=!0,this.ui.setLoading(!1),this.view.renderer.domElement.classList.add(`ready`),document.hidden||this.loop.start())}#t(){let{business:e,clock:t,goals:n,streak:r,rest:i}=this;return{get seats(){return e.seats},get patience(){return e.patience},get tips(){return e.tips*t.tips*n.tips*i.tips},get streakTip(){return r.tip},get queue(){return t.rush?u0.rushQueue:0},chooseOrder:n=>e.chooseOrder(n,t.raining)}}#n(){let{bus:e,stall:t,ui:n,cooking:r,audio:i}=this;e.on(G.STAGE_CHANGED,({stage:e})=>{n.showStage(r),n.updateProgress(r),this.hover(null),e===K.MIXING&&this.line===`order`&&this.#T(null),e===K.STEAMING&&t.loadSteamer(),(e===K.STEAMING||e===K.PLATING)&&i.play(`lid`),e===K.PLATING&&(t.openSteamer(),r.quality===`perfect`?(t.sparkle(`steamer`),i.play(`perfect`),this.#u(z(`pop.perfect`),`steamer`,`gold`),this.#c([20,40,30])):this.#u(z(`quality.${r.quality}`),`steamer`,r.quality===`good`?`green`:`plain`)),this.view.lookAt(c9[e]),e===K.FINISHING&&t.plateMomos(),(e===K.STEAMING||e===K.PLATING)&&i.play(`steam`),e===K.FINISHING&&i.play(`plate`)}),e.on(G.INGREDIENT_SELECTED,({id:e})=>{t.addIngredient(e),n.markIngredient(e),i.play(e===`chicken`||e===`buffalo`?`meat`:e),this.#c(12)}),e.on(G.INGREDIENT_REJECTED,({id:e,reason:r})=>{t.shake(`ingredient:${e}`),i.play(`wrong`);let a=z(`ingredient.${e}`);n.showToast(z(`feedback.${r}`,{ingredient:r===`wrong`?a.toLowerCase():a}))}),e.on(G.MOMO_FOLDED,({from:e,to:a,neat:o,neatFolds:s})=>{if(t.foldMomos(e,a,o),i.play(`fold`,o?s:0),o){this.#c(18);let e=a===r.recipe.portionSize&&s*2===a;this.#u(e?z(`fold.all`):s>1?z(`fold.neat_row`,{count:s}):z(`fold.neat`),`tray`,e?`gold`:`green`)}n.refreshPrompt(r)}),e.on(G.ACHAR_ADDED,({sauce:e})=>{t.addAchar(e),i.play(`achar`),n.refreshPrompt(r)}),e.on(G.EXTRA_ADDED,({id:e})=>{t.addExtra(e),i.play(a9.has(e)?`pour`:`plate`),n.markExtra(),n.refreshPrompt(r)}),e.on(G.EXTRA_REJECTED,({id:e})=>{i.play(`wrong`),n.showToast(z(`feedback.wrong_extra`,{extra:z(`extra.${e}`)}))}),e.on(G.CUSTOMER_TALKED,({visit:e,topic:t})=>{t!==`order`&&this.#T(e,t,r9),n.showReplies(Object.fromEntries(a0.tones.map(({id:n})=>[n,this.#w(e,t,n)])))}),e.on(G.CUSTOMER_ANSWERED,({visit:e,liked:t})=>{this.#T(e,t?`liked`:`other`,i9),i.play(t?`happy`:`click`),t&&n.showToast(z(`reply.liked`,{name:e.customer.name}))}),e.on(G.ORDER_SERVED,e=>{t.serve(sn,t_.seconds.receiving*.9),i.play(`plate`),this.customers.serve(e),this.servedStreaks.set(this.customers.current,this.streak.count),this.streak.count>1&&this.#u(z(`pop.streak`,{count:this.streak.count}),`plate`,`gold`)}),e.on(G.CUSTOMER_STATE_CHANGED,e=>this.#E(e)),e.on(G.ORDER_PLACED,({visit:{customer:e}})=>{let i=this.business.prepare(e.recipeId,e.extra);t.prepare(i),n.showOrder(i,e),r.start(i,e.sauce,e.extra)}),e.on(G.ORDER_CANCELLED,({visit:e})=>{this.#T(e,`left`),i.play(`sad`),this.#C(`prompt.customer_left`),this.#D()}),e.on(G.CUSTOMER_PAID,e=>{if(this.#T(e.visit,e.mood),n.showReceipt({...e,streak:this.servedStreaks.get(e.visit)}),this.receiptTime=n9,e.total>0){t.showCoins(4+e.stars*2,this.customerView.speechAnchor(e.visit)),i.play(`coins`);let r=this.#l(this.customerView.speechAnchor(e.visit,new S));n.pop(`+ Rs. ${e.total}`,r.x,r.y,`money-pop`)}i.play(e.mood===`unhappy`?`sad`:`happy`),this.#D()}),e.on(G.GOAL_REACHED,({goal:e,newRank:t})=>{this.economy.earn(e.reward),n.showToast(t?z(`rank.up`,{rank:z(`rank.${t}`),percent:Math.round(this.goals.rank*av*100)}):z(`goal.reached`,{amount:e.reward}),3200),i.play(`goal`),this.#c([30,50,30,50,60]),this.#s()});for(let t of[G.CUSTOMER_PAID,G.ORDER_SERVED,G.MOMO_FOLDED,G.CUSTOMER_ANSWERED,G.ORDER_CANCELLED])e.on(t,()=>this.#s());e.on(G.MONEY_CHANGED,({money:e,change:t})=>n.setMoney(e,t))}startNewGame(){this.save.loadProgress()?this.ui.askNewGame():this.play({})}play(e){this.#H(),this.economy.load(e),this.business.load(this.place===`basantapur`?{...e,city:`kathmandu`}:e),this.streak.load(e),this.goals.load(e),this.rest.load(e),this.home.load(e),this.market.load(e),this.#S(),this.#m(),this.startDay()}startDay(){this.economy.startDay(),this.clock.start(this.business.day),this.rest.startDay(),this.closing=this.wasRush=!1,this.servedStreaks=new WeakMap;let e=this.business.recipes.map(({id:e})=>this.business.prepare(e).price);this.goals.start(this.business.day,{price:e.reduce((e,t)=>e+t)/e.length,cook:this.business.owns(`cook`)}),this.#s(),this.#D(),this.#T(null),this.customerView.clear(),this.ui.hideReceipt(),this.#C(`prompt.customer_coming`),this.customers.start(this.economy.platesServed),this.setScreen(`playing`),this.ui.showGoalCard(!0),this.goalTime=o9}#r(e){let{clock:t,customers:n}=this;t.update(e),t.rush&&!this.wasRush&&(this.ui.showToast(z(`toast.rush`)),this.audio.play(`rush`)),this.wasRush=t.rush,t.closed&&(this.closing||(this.closing=!0,n.close(),this.ui.showToast(z(`toast.closing`)),this.ui.setWaitingText(`event.closing`,this.cooking)),n.empty&&this.#i())}#i(){this.goals.finish(this.economy.today),this.summary={...this.business.endDay(),goals:{list:this.goals.list,done:this.goals.done,earned:this.goals.earned},best:this.streak.best},this.#T(null),this.#C(null),this.#D(),this.#a()}#a(){let{business:e,economy:t}=this;this.ui.summary.show(this.summary,{money:t.money,city:this.scene,otherCities:this.place===`street`?e.otherCities:[],rankText:this.#o(),canGoOut:!!f9(e.city),tomorrow:a7(e.day)??(o7(e.day)?`rain`:null)}),this.setScreen(`summary`)}#o(){let{goals:e}=this,t=z(`rank.${iv[e.rank].id}`);return e.missing===null?z(`rank.top`,{rank:t}):z(`rank.next`,{rank:t,count:e.missing})}#s(){this.ui.showGoals(this.goals,this.#o())}#c(e){this.audio.settings.vibration&&_s(e)}#l(e){e.project(this.view.camera);let{width:t,height:n}=this.view.size;return{x:(e.x+1)/2*t,y:(1-e.y)/2*n}}#u(e,t,n){let{x:r,y:i}=this.#l(this.stall.anchor(t,new S));this.ui.pop(e,r,i,n)}nearest(e,t,n){if(this.isUsable(n))return n;let r=null,i=s9;for(let[n,a]of this.stall.interactive){if(n===`board`||!a.visible||!this.isUsable(n))continue;let o=this.#l(a.position.clone().setY(a.position.y+.12)),s=Math.hypot(o.x-e,o.y-t);s<i&&([r,i]=[n,s])}return r}get#d(){return this.scene in d9}get#f(){return this.#d||this.business.city!==`kathmandu`&&!!f9(this.business.city)}travel(e){this.business.travel(e)&&(this.#S(),this.#m(),this.#D(),this.#a())}openShop(){[`playing`,`summary`,`board`].includes(this.screen)&&(this.cooking.setMixing(!1),this.shopFrom=this.screen===`summary`?`summary`:`playing`,this.#p(),this.setScreen(`shop`))}openBoard(){if(this.screen!==`playing`)return;this.cooking.setMixing(!1);let{dishes:e,extras:t}=this.business.board;this.ui.board.show({dishes:e.map(e=>({...e,name:z(`recipe.${e.id}`)})),extras:t.map(e=>({...e,name:z(`extra.${e.id}`)}))}),this.setScreen(`board`)}closeShop(){this.shopFrom===`summary`?this.#a():this.setScreen(`playing`)}#p(){this.ui.shop.show(this.business,this.economy.money,z(this.shopFrom===`summary`?`shop.back`:`shop.close`))}buy(e){this.business.buy(e)&&(this.audio.play(`coins`),this.#m(),this.#D(),this.#p(),document.activeElement===document.body&&this.ui.shop.closeButton.focus())}#m(){let{business:e}=this;this.stall.showBusiness({sauces:e.sauces,steamerLevel:e.level(`steamer`),dishes:e.board.dishes.map(e=>({...e,name:z(`recipe.${e.id}`),price:z(`hud.money`,{amount:e.price})}))}),this.extras.show(Object.fromEntries([`tables`,`stall`,`tea`,`cook`,`waiter`].map(t=>[t,e.level(t)]))),this.shelf.show(this.market.owned,this.#d),this.ui.setSauces(e.sauces),this.ui.setExtras(e.extras),this.ui.refreshPrompt(this.cooking),this.view.refreshShadows()}get place(){return this.audio.settings.place}get scene(){return this.place===`basantapur`?`basantapur`:(this.outing||this.away)&&f9(this.business.city)||this.business.city}get stallId(){return this.scene===`kathmandu`?`street`:this.scene}#h(){this.ui.showPlace(this.stallId,Object.keys(ss).filter(e=>this.business.owns(e)))}choosePlace(e){if(this.screen!==`menu`||e===this.stallId)return;let t=e===`basantapur`?e:`street`;this.audio.apply({...this.audio.settings,place:t}),this.save.saveSettings(this.audio.settings);let n=this.save.loadProgress();t===`street`&&this.business.travel(e===`street`?`kathmandu`:e)&&n&&this.save.saveProgress({...n,city:this.business.city}),this.#h(),this.#S(),this.#m()}#g(){this.introTime=0,this.skipIntro=e=>{(e?.type!==`keydown`||[`Enter`,` `,`Escape`].includes(e.key))&&(e?.preventDefault(),e?.stopPropagation(),this.#_())},window.addEventListener(`keydown`,this.skipIntro,!0),this.ui.openIntro(this.skipIntro)}#_(){this.introTime!==null&&(this.introTime=null,window.removeEventListener(`keydown`,this.skipIntro,!0),this.view.setShot(null),this.ui.closeIntro())}#v(){let e=performance.now(),t=(e-(this.introClock??e))/1e3;if(this.introClock=e,this.opening||(this.introTime+=Math.min(t,.5)),this.introTime>=g7)return this.#_();let{shot:n,share:r,title:i,dark:a}=function(e){let t=0;for(let[n,r]of h7.entries()){let i=n===h7.length-1,a=e-t;if(a<r.seconds||i){let e=Math.min(1,a/r.seconds),t=Math.max(1-a/(n?_7:.8),i?0:1-(r.seconds-a)/_7,0);return{shot:r,share:i?e9(e):e,title:r.title!==void 0&&a>r.title,dark:t}}t+=r.seconds}}(this.introTime);this.view.setShot(n,r),this.stall.steam.spawn(),this.ui.intro.show({title:i,dark:this.opening?1:a,words:n.words&&(n.words===`place`?z(`intro.${this.stallId}`):z(`intro.${n.words}`))})}#y(e){e.traffic.limit=e.walking.limit=this.#d?5:2}async#b(){let{scene:e}=this,t=d9[e];this.loadings??={},this.opening=!0,this.ui.setLoading(!0);try{let n={size:this.phone?256:512,pause:t4,reach:this.phone?130:190};this.districtLoading=this.loadings[t]??=t===`kathmandu`?tc(async()=>{let{createDistrict:e}=await import(`./district-B42OjwBd.js`);return{createDistrict:e}},__vite__mapDeps([0,1,2,3]),import.meta.url).then(({createDistrict:e})=>e(n)):tc(async()=>{let{createTown:e}=await import(`./town-Bn-M2f16.js`);return{createTown:e}},__vite__mapDeps([4,5,1,2,3]),import.meta.url).then(({createTown:e})=>e(t,n));let r=await this.districtLoading;if(this.scene!==e)return;for(this.district!==r&&this.district?.city?.clear(),this.district=r,this.explorer??=new m8(this.view.camera,this.district,p(this.audio.settings)),this.explorer.enter(this.district);this.scene===e&&this.district.city?.update(0,0,2);)await t4();if(this.scene!==e)return;this.view.scene.add(this.district.root,this.district.life.root,this.explorer.root),this.street.userData.glowing.push(this.district.town.userData.material),this.#x(this.district.life),this.atmosphere.setStreet(this.street,this.stall,this.district.hills.material),this.graphicsReady&&await this.view.effects.compile()}catch(e){console.error(e),this.districtLoading=this.loadings[t]=null,this.ui.showToast(z(`error.place`))}finally{this.opening=!1,this.ui.setLoading(!this.graphicsReady),this.view.refreshShadows()}}#x(e){this.streetLife!==e&&this.streetLife.root.removeFromParent(),this.streetLife=e,e.root.visible=!0,this.view.scene.add(e.root),this.sparse&&this.#y(e)}#S(){let e=this.scene;if(this.street?.userData.city===e)return;let t=this.#d;if(this.view.setSight(u9[e]??u9.street),this.district?.root.removeFromParent(),this.explorer?.root.removeFromParent(),this.street){let e=this.street;this.view.scene.remove(e),Promise.resolve(this.view.effects.compiling).then(()=>e.traverse(e=>{e.geometry?.dispose();for(let t of[`map`,`normalMap`,`roughnessMap`,`emissiveMap`])e.material?.[t]?.dispose();e.material?.dispose()}))}this.street=r3(e),this.street.userData.city=e,this.view.scene.add(this.street),this.atmosphere.setStreet(this.street,this.stall),this.streetLife.root.visible=!t||this.streetLife!==this.roadside,t?this.#b():this.#x(this.roadside),this.roadside.traffic.close(e===`namche`),this.view.refreshShadows()}#C(e){this.cooking.stop(),this.stall.reset(),this.view.refreshShadows(),this.ui.hideOrder(),this.ui.setWaitingText(e,this.cooking)}#w({customer:{type:e}},t,n){return ax(`reply.${t===`order`?`order.${e.id}`:t}.${n}`,e.speaks)}#T(e,t,n=t===`order`?r9:1/0){if(this.speaker=e,this.line=e?t:null,this.speechTime=n,!e)return this.ui.say(null);this.customerView.speaks(e);let{type:r}=e.customer,i=ax(`customer.${r.id}.${t}`,r.speaks,ox(e.customer));this.ui.say(i),this.audio.play(`bubble`)}#E({state:e,visit:t}){this.customerView.change(t,e),e===q.ARRIVING||e===q.STEPPING_UP?(this.ui.setWaitingText(`prompt.customer_coming`,this.cooking),this.audio.play(`arrive`)):e===q.ORDERING?this.#T(t,`order`):e===q.RECEIVING?(this.speaker===t&&this.#T(null),this.ui.hideOrder(),this.ui.setWaitingText(`prompt.customer_served`,this.cooking)):e===q.EATING?this.audio.play(`eat`):e===q.SEATING?this.#C(`prompt.customer_served`):this.speaker===t&&(e===q.GONE||e===q.LEAVING&&t.result)&&this.#T(null)}#D(){!this.save.saveProgress({...this.economy.progress,...this.business.progress,...this.streak.progress,...this.goals.progress,...this.rest.progress,...this.market.progress,...this.home.progress})&&!this.saveWarned&&(this.saveWarned=!0,this.ui.showToast(z(`error.save`)))}changeSettings(e){let t={...this.audio.settings,...e};this.audio.apply(t),this.save.saveSettings(t),`landscape`in e&&(gs(t.landscape),this.ui.showSettings(t));let{effects:n}=this.view,r=n.active;(`fog`in e||`reflections`in e)&&(n.resting=!1),n.fog=t.fog,n.reflections=t.reflections,n.active!==r&&this.graphicsReady&&(this.loop.stop(),this.graphicsReady=!1,this.#e())}openMenu(){this.#H(),this.customers.stop(),this.customerView.clear(),this.#T(null),this.#C(null),this.ui.showSave(this.save.loadProgress()),this.#h(),this.setScreen(`menu`)}openWardrobe(){this.wardrobeFrom=this.screen,this.mirror??=new h8,this.mirror.show(this.audio.settings),this.ui.wardrobe.show(this.audio.settings,this.market.owned),this.setScreen(`wardrobe`)}dress(e){this.changeSettings(e),this.mirror.show(this.audio.settings),this.ui.wardrobe.show(this.audio.settings,this.market.owned)}closeWardrobe(){this.screen===`wardrobe`&&(this.mirror.hide(),this.explorer?.dress(p(this.audio.settings)),this.view.refreshShadows(),this.setScreen(this.wardrobeFrom))}async takeBreak(){this.screen===`playing`&&!this.away&&this.#f&&(this.#d?this.district?.root.parent?(this.cooking.setMixing(!1),this.#k()):this.districtLoading||this.#b():(this.away=!0,this.cooking.setMixing(!1),await this.#O(`playing`)?this.#k():this.#V()))}async#O(e){for(this.#S(),await this.districtLoading?.catch(()=>{});this.districtLoading&&!this.district?.root.parent&&this.screen===e;)await t4();return this.screen===e&&!!this.district?.root.parent}async goOut(){this.screen===`summary`&&!this.outing&&f9(this.business.city)&&(this.outing=!0,await this.#O(`summary`)?this.#k():this.#V())}#k(){let{district:e,home:t}=this;t.city=e.name,this.#N(),this.goal=this.outing&&t.door&&e.city?e.home:e.spots[0],this.walked=0,this.view.setFree(!0),this.explorer.start(this.audio.settings.ride),this.setScreen(`walking`),this.ui.walk.choose(!0,this.audio.settings.ride),this.outing&&e.city&&!t.door&&this.ui.showToast(z(`home.none`),5e3)}get#A(){let{spots:e,landmarks:t,home:n,boats:r}=this.district;return[...this.home.door?[n]:[],...t,...e,...r]}#j(e){return e.kind===`home`?z(`home.title`):e.kind===`boat`?z(`boat.to`,{place:z(`quarter.${e.id}`)}):e.kind===`sight`?z(`quarter.${e.id}`):e.food?z(`food.at`,{food:z(`food.${e.food}`),place:z(`quarter.${e.place}`)}):z(`spot.${e.id}`)}openMap(){if(this.screen!==`walking`||this.shopping)return;let{city:e}=this.district;if(e)this.ui.walk.talk(!0),this.#M();else{let{spots:e}=this.district;this.goal=e[(e.indexOf(this.goal)+1)%e.length]}}#M(){let{district:e,explorer:{mover:t}}=this,{toMap:n}=e,[r,i]=n(t.x,t.z),[a,o]=n(t.x+Math.sin(t.turn),t.z+Math.cos(t.turn)),s=this.#A.map(e=>({target:e,name:this.#j(e),kind:e.kind??e.food??`bench`,map:n(e.x,e.z),goal:e===this.goal,metres:Math.round(Math.hypot(e.x-t.x,e.z-t.z)/10)*10})).sort((e,t)=>e.metres-t.metres);this.ui.map.show({title:z(`map.title`,{city:z(`city.${e.name}`)}),city:e.city.data,square:e.square,places:s,here:[r,i,Math.atan2(a-r,o-i)],home:this.home.door})}closeMap(){this.ui.map.open&&(this.ui.map.close(),this.ui.walk.talk(!1))}goTo(e){this.goal=e,this.closeMap()}settle(e,t){let n=this.district.city.doorNear(e,t);if(!n)return this.ui.showToast(z(`home.no_house`));this.home.move(...n),this.#N(),this.goal=this.district.home,this.#D(),this.audio.play(`goal`),this.ui.showToast(z(`home.chosen`),4e3),this.#M()}#N(){let{district:e}=this,{door:t}=this.home;if(e.sign.visible=!!(t&&e.city),!e.sign.visible)return;let{toScene:n}=e,[r,i]=n(t[0],t[1]),[a,o]=n(t[0]+Math.sin(t[2]),t[1]+Math.cos(t[2]));Object.assign(e.home,{x:r,z:i,turn:Math.atan2(a-r,o-i)}),e.sign.position.set(r,e.ground.height(r,i),i),e.sign.rotation.y=e.home.turn}#P(){if(this.explorer.mode===`ride`&&!this.explorer.dismount())return this.ui.showToast(z(`walk.too_fast`));this.room??=new gi,this.room.show(this.audio.settings),this.ui.home.show(this.outing),this.audio.play(`door`),this.setScreen(`home`)}sleep(){this.screen!==`home`||this.room.asleep||(this.room.sleep(),this.ui.home.sleep(),this.audio.play(`happy`))}#F(){if(this.room.hide(),this.outing)return this.#H(),this.rest.relax(`home`,u.guests),this.startDay(),this.ui.showToast(z(`home.morning`),4e3);this.setScreen(`walking`);let e=this.rest.relax(`home`);this.ui.showToast(e?z(`walk.rested`,{count:this.rest.guests}):z(`walk.calm`),3600),this.#D()}leaveRoom(){this.screen!==`home`||this.room.asleep||(this.room.hide(),this.audio.play(`door`),this.setScreen(`walking`))}#I(e){let{price:t}=ma[e.food];if(this.economy.money<t)return this.audio.play(`wrong`),this.ui.showToast(z(`food.poor`));if(!this.explorer.sit(e))return this.ui.showToast(z(`walk.too_fast`));this.economy.spend(t),this.audio.play(`coins`),this.relaxed=!1,this.ui.walk.release();let n=this.district.meals[e.food];n.position.set(e.plate.x,this.district.ground.height(e.x,e.z)+n.userData.height,e.plate.z),n.rotation.y=e.turn+Math.PI,n.visible=!0,this.#D()}#L({id:e,to:t,x:n,z:r}){let{explorer:i,district:a}=this;if(i.mode===`ride`&&!i.dismount())return this.ui.showToast(z(`walk.too_fast`));if(this.economy.money<100)return this.audio.play(`wrong`),this.ui.showToast(z(`boat.poor`));this.economy.spend(100),this.audio.play(`coins`),this.audio.play(`pour`),this.ui.walk.release(),this.ui.walk.sail();let o=Math.atan2(t[0]-n,t[1]-r);i.walker.place(...a.obstacles.free(...t,.34),o),i.yaw=o,this.ui.showToast(z(`boat.there`,{place:z(`quarter.${e}`)}),3e3),this.#D()}ride(e){if(this.screen!==`walking`)return;let{explorer:t}=this;e===null||e===`foot`?t.mode===`ride`&&!t.dismount()&&this.ui.showToast(z(`walk.too_fast`)):(t.mount(e),this.walked=0,this.audio.play(f[e].engine?`engine`:`bell`),e!==this.audio.settings.ride&&(this.audio.apply({...this.audio.settings,ride:e}),this.save.saveSettings(this.audio.settings)))}get offer(){let{explorer:e}=this;if(e.mode===`sit`)return[`walk.stand`,()=>e.stand()];if(e.nearStall&&this.walked>2)return[this.outing?`walk.home`:`walk.enter`,()=>this.backToWork()];let t=e.nearSpot;if(t?.food)return[`food.order`,()=>this.#I(t),{food:z(`food.${t.food}`),price:rx(ma[t.food].price)}];if(t)return[`walk.sit`,()=>this.#B(t)];let{home:n}=this.district;if(this.district.sign.visible&&Math.hypot(n.x-e.mover.x,n.z-e.mover.z)<3)return[this.outing?`home.enter`:`home.visit`,()=>this.#P()];let r=this.district.boats.find(t=>Math.hypot(t.x-e.mover.x,t.z-e.mover.z)<2.6);if(r)return[`boat.go`,()=>this.#L(r),{place:z(`quarter.${r.id}`),price:rx(100)}];let i=e.nearShop(this.district.shops);return i?[`market.talk`,()=>this.#z(i)]:e.nearRide?[`walk.get_on`,()=>this.ride(e.ride)]:null}#R(e,t={}){let{who:n}=this.keeper,r=(e=>ax(e,`ne`,e=>({good:t.good&&e(`goods.${t.good}`),price:t.price})))(`market.${e}`),{market:i,ui:a}=this;this.audio.play(`bubble`),this.keeperSpeaks=2.6,a.market.show({keeper:n,goods:i.goods,asked:i.asked,price:i.price,haggled:i.haggled,owned:i.owned,money:this.economy.money,said:r})}#z(e){let{who:t}=e.keeper;this.shopping=e,this.explorer.talk(e),this.keeper={who:t},this.market.enter(e.kind),this.ui.walk.talk(!0),this.#R(`welcome`),this.audio.play(`door`)}askPrice(e){let t=this.market.ask(e);t&&this.#R(t,{good:e,price:this.market.price})}haggle(){let e=this.market.haggle();e&&this.#R(e,{price:this.market.price})}buyGood(){let{answer:e,good:t}=this.market.buy()??{};e&&(this.#R(e),this.audio.play(e===`sold`?`coins`:`wrong`),e===`sold`&&(t.use===`eat`&&this.rest.snack(),t.use===`wear`&&(this.changeSettings({extra:t.id}),this.explorer.dress(p(this.audio.settings))),this.shelf.show(this.market.owned,this.#d)&&this.view.refreshShadows(),this.ui.showToast(z({eat:`market.eaten`,wear:`market.worn`,keep:`market.kept`}[t.use]),3200),this.#D()))}leaveShop(){this.shopping&&(this.shopping=null,this.market.leave(),this.ui.market.close(),this.ui.walk.talk(!1),this.explorer.talk(null))}act(){this.screen!==`walking`||this.ui.walk.choosing||this.shopping||this.ui.map.open||this.offer?.[1]()}#B(e){this.explorer.sit(e)&&(this.relaxed=!1,this.ui.walk.release(),this.audio.play(`plate`))}backToWork(){if(this.screen!==`walking`)return;let{outing:e}=this;if(this.#H(),!e)return this.setScreen(`playing`);this.#D(),this.#a()}#V(){(this.outing||this.away)&&(this.outing=this.away=!1,this.#S())}#H(){this.#V(),this.view.free&&(this.leaveShop(),this.closeMap(),this.ui.walk.choose(!1),this.explorer.stop(),this.view.setFree(!1),this.view.refreshShadows())}pause(){[`playing`,`walking`].includes(this.screen)&&(this.pausedFrom=this.screen,this.ui.walk.release(),this.cooking.setMixing(!1),this.setScreen(`paused`))}resume(){this.screen===`paused`&&this.setScreen(this.pausedFrom)}setScreen(e){this.screen=e;let t=e===`playing`||e===`walking`;this.audio.setPlaying(t),this.screenLock.set(t),this.hover(null),this.view.setMenu(e===`menu`),this.ui.showScreen(e)}primaryAction(){if(this.screen!==`playing`)return;let{cooking:e}=this;switch(e.stage){case K.MIXING:e.setMixing(!0);break;case K.FOLDING:e.fold();break;case K.LOADING:e.startSteaming();break;case K.STEAMING:e.takeOut();break;case K.PLATING:e.plate();break;case K.FINISHING:e.serve()}}isUsable(e){if(this.screen!==`playing`||e===null)return!1;let{stage:t,acharAdded:n}=this.cooking;return e===`board`?!0:t===K.INGREDIENTS?e.startsWith(`ingredient:`):e.startsWith(`sauce:`)?t===K.FINISHING&&!n&&this.business.sauces.includes(e.split(`:`)[1]):l9[t]?.includes(e)??!1}useObject(e){if(this.isUsable(e)){if(e===`board`)return this.openBoard();e.startsWith(`ingredient:`)?this.cooking.selectIngredient(e.split(`:`)[1]):e.startsWith(`sauce:`)?this.cooking.addAchar(e.split(`:`)[1]):this.primaryAction()}}hover(e){this.stall.hovered=this.isUsable(e)?e:null,this.view.renderer.domElement.style.cursor=this.stall.hovered?`pointer`:`default`}keyDown(e){if(e.key===`Escape`){if(e.repeat||this.ui.closeDialog())return!0;if(this.screen===`walking`&&this.ui.walk.choosing)return this.ui.walk.choose(!1),!0;if(this.ui.map.open)return this.closeMap(),!0;if(this.screen===`home`)return this.leaveRoom(),!0;if(this.screen===`walking`&&this.shopping)return this.leaveShop(),!0;if(this.screen===`shop`)this.closeShop();else if(this.screen===`board`)this.setScreen(`playing`);else if(this.screen===`wardrobe`)this.closeWardrobe();else if(this.screen===`playing`||this.screen===`walking`)this.pause();else if(this.screen===`paused`)this.resume();else return!1;return!0}if(this.screen===`walking`){let{walk:t}=this.ui;if(t.choosing){let n=t.choices[Number(e.key)-1];return n&&!e.repeat&&n.click(),!!n}return e.code===`KeyM`?(e.repeat||(this.ui.map.open?this.closeMap():this.openMap()),!0):this.ui.map.open?!1:e.code===`KeyB`?(e.repeat||this.backToWork(),!0):e.code===`KeyE`?(e.repeat||this.act(),!0):e.code===`KeyR`?(e.repeat||t.rideButton.click(),!0):this.ui.walk.key(e.code,!0)}if(this.screen!==`playing`)return!1;if(e.code===`KeyB`&&!e.repeat&&this.#f)return this.takeBreak(),!0;let t=this.cooking.stage===K.FINISHING?f0[Number(e.key)-1]?.id:null;if(t&&this.business.sauces.includes(t)&&!e.repeat)return this.cooking.addAchar(t),!0;let n=this.cooking.canAddExtra?m0[Number(e.key)-1]?.id:null;if(n&&this.business.extras.includes(n)&&!e.repeat)return this.cooking.addExtra(n),!0;let r=a0.tones.find(({key:t})=>t===e.key.toLowerCase());if(r&&!e.repeat)return this.customers.reply(r.id),!0;let i=d0.find(({key:t})=>t===e.key);return i&&!e.repeat?(this.cooking.selectIngredient(i.id),!0):e.key.toLowerCase()===`a`&&this.business.sauces.length===1?(this.cooking.addAchar(),!0):this.#U(e)?(e.repeat||this.primaryAction(),!0):!1}keyUp(e){return this.screen===`walking`?this.ui.walk.key(e.code,!1):this.#U(e)?(this.cooking.setMixing(!1),this.screen===`playing`):!1}#U(e){if(e.key!==` `&&e.key!==`Enter`)return!1;let t=e.target.closest?.(`button`);return!t||t===this.ui.primary}frame(e){if(this.screen===`home`){this.room.render(this.view.renderer,e*Math.max(1,this.speed),this.view.size,this.view.scene.environment),this.room.rested&&this.#F();return}if(this.screen===`wardrobe`)return this.mirror.render(this.view.renderer,e,this.view.size,this.ui.wardrobe.covered(),this.view.scene.environment);let t=[`paused`,`shop`,`board`,`wardrobe`].includes(this.screen)||this.away&&this.screen===`playing`?0:e*this.speed;this.screen===`playing`&&(this.helpers.update(t,this.cooking,{cook:this.business.owns(`cook`),waiter:this.business.owns(`waiter`)}),this.cooking.update(t),this.customers.update(t),this.#r(t),this.#J(t),this.#X(t),this.customers.current?.topic||this.ui.showReplies(null),this.goalTime>0&&(this.goalTime-=t)<=0&&this.ui.showGoalCard(!1),this.speechTime-=t,this.speechTime<=0&&this.#T(null),this.receiptTime=(this.receiptTime??0)-t,this.receiptTime<=0&&this.ui.hideReceipt()),this.screen===`walking`?this.#W(t):this.district?.root.parent&&!this.view.free&&this.#G(0,0),this.introTime!==null&&this.#v(),this.stall.arrowTarget=this.#Q(),this.stall.update(t,this.cooking,this.streetLife.wind),this.customerView.update(t,this.customers),this.streetLife.update(t,this.view.camera),this.extras.update(t,this.screen===`playing`?this.helpers.busy:null),this.atmosphere.update(t,this.clock),this.ui.showClock(this.clock.day,this.clock.text,this.#Y()),this.ui.updateProgress(this.cooking),this.ui.updatePatience(this.customers),this.#Z(),this.#$(),this.view.render(e,t>0&&(this.view.free||this.stall.isMoving||this.customerView.moving||this.extras.isMoving)),this.readout?.frame()}#W(e){let{explorer:t,view:n,ui:r,outing:i}=this,a=this.streetLife.walking.items;t.update(e,r.walk.wish,a);let{mover:o}=t,{x:s,z:c}=o;this.keeperSpeaks=Math.max(0,(this.keeperSpeaks??0)-e),this.district.keepers.update(e,t.mode===`sit`?t.spot:o,this.shopping,this.keeperSpeaks>0);let l=this.district.ground.height(s,c);n.shineOn(s,c,l),this.#G(s,c);let u=t.mode===`sit`?t.spot:o;n.lights.lamp.position.set(u.x+Math.sin(u.turn)*1.9,l+2.3,u.z+Math.cos(u.turn)*1.9),this.#J(e);let d=({at:e,reach:t})=>Math.hypot(e[0]-s,e[1]-c)-t,f=this.district.sights.filter(e=>d(e)<0).sort((e,t)=>d(e)-d(t))[0];Math.abs(o.speed)>1&&(this.walked+=e),o.careful&&!this.wasCareful&&this.audio.play(`bell`),this.wasCareful=o.careful,t.rested&&!this.relaxed&&this.#q(t.spot);let{sign:p,city:m,meals:h}=this.district;if(p.children[0].position.y=3.3+Math.sin(t.time*1.8)*.12,t.mode!==`sit`)for(let e of Object.values(h))e.visible=!1;t.mode===`sit`&&t.spot.food&&Math.floor(t.sitting/1.7)!==this.bites&&this.audio.play((this.bites=Math.floor(t.sitting/1.7))%2?`eat`:`plate`);let{goal:g}=this,_=Math.atan2(g.x-s,g.z-c);r.walk.show({mode:t.mode,evening:i,moved:this.walked,place:f?.name??m?.nearestWay(s,c)?.name,action:this.#K(),goal:{name:this.#j(g),metres:Math.round(Math.hypot(g.x-s,g.z-c)/5)*5,direction:t.yaw-_}})}#G(e,t,n=1){let{city:r,hills:i}=this.district;i.position.set(e,0,t),this.district.life.follow?.(e,t,this.view.free?this.explorer.yaw:0),r?.update(e,t,n)}#K(){let{offer:e}=this;return e&&(this.phone?z(e[0],e[2]):z(`walk.key`,{action:z(e[0],e[2])}))}#q({id:e,food:t}){this.relaxed=!0;let n=this.rest.relax(e,ma[t]?.guests);if(t&&(this.district.meals[t].visible=!1),this.ui.showToast(n?z(`walk.rested`,{count:this.rest.guests}):z(`walk.calm`),3600),this.audio.play(n?`goal`:`happy`),!n)return;this.#D();let r=this.district.spots.find(e=>!e.food&&!this.rest.visited.has(e.id));this.outing&&this.home.door&&this.district.city?this.goal=this.district.home:r&&!t&&(this.goal=r)}#J(e){let{items:t}=this.streetLife.traffic,n;if(this.#d&&this.district){let{x:e,z:r}=this.view.free?this.explorer.mover:{x:0,z:0};t=t.map(t=>({...t,x:Math.hypot(t.x-e,t.z-r)*(t.x<e?-1:1),z:0}));let i=this.view.free?this.explorer.yaw:Math.PI,{toMap:a}=this.district,o=a(e,r),s=a(e-Math.cos(i),r+Math.sin(i));this.district.name===`kathmandu`&&(n=u7(...o,[s[0]-o[0],s[1]-o[1]]));let c=this.view.free&&this.explorer.mode===`ride`&&f[this.explorer.ride];c&&t.push({id:`own ${this.explorer.ride}`,variant:{engine:c.engine,speed:c.top,quiet:.5},x:0,z:0,direction:1,speed:Math.abs(this.explorer.rider.speed)})}if(this.audio.update(e,t,this.clock,n),this.screen!==`walking`||this.explorer.mode!==`walk`)return;let r=Math.floor(this.explorer.stride/Math.PI);r!==this.foot&&this.audio.play(`step`,r%2),this.foot=r}#Y(){let{closed:e,rush:t,festival:n,raining:r}=this.clock;return e?`closing`:t?`rush`:n??(r?`rain`:null)}#X(e){let t=this.cooking.stage===K.STEAMING&&this.cooking.recipe.method===`fry`;this.sizzle=t?(this.sizzle??0)-e:0,t&&this.sizzle<=0&&(this.audio.play(`fry`),this.sizzle=.45),this.mixSound=this.cooking.mixing?(this.mixSound??0)-e:0,this.cooking.mixing&&this.mixSound<=0&&(this.audio.play(`mix`),this.mixSound=.2);let n=this.cooking.stage===K.STEAMING&&!t;if(this.boil=n?(this.boil??0)-e:0,n&&this.boil<=0){let e=Math.max(0,Math.min(1,(this.cooking.temperature-20)/80));this.audio.play(`boil`,e),this.boil=.7-e*.4}let r=this.cooking.stage===K.STEAMING&&this.cooking.currentQuality===`perfect`;r&&!this.wasPerfect&&this.audio.play(`ready`),this.wasPerfect=r}#Z(){if(!this.speaker||this.screen===`walking`)return;let e=this.customerView.speechAnchor(this.speaker,this.speechPoint).project(this.view.camera),{width:t,height:n}=this.view.size;this.ui.moveSpeech((e.x+1)/2*t,(1-e.y)/2*n,this.speaker.seat!==null)}#Q(){if(this.screen!==`playing`)return null;let{stage:e,recipe:t,selected:n,acharAdded:r,currentQuality:i}=this.cooking;return e===K.INGREDIENTS?`ingredient:${Object.keys(t.ingredients).find(e=>!n.has(e))}`:e===K.STEAMING&&i===`undercooked`?null:e===K.FINISHING&&!r?`sauce:${this.cooking.wantedSauce}`:l9[e]?.[0]??null}#$(){let e=this.stall.hovered;if(!e)return this.ui.setLabel(null);let t=this.stall.anchor(e,this.labelPoint).project(this.view.camera),{width:n,height:r}=this.view.size,i=e.includes(`:`)?z(e.replace(`:`,`.`)):z(e===`steamer`&&this.stall.frying?`object.pan`:`object.${e}`);this.ui.setLabel(i,(t.x+1)/2*n,(1-t.y)/2*r)}},m9=document.getElementById(`ui`),h9=document.createElement(`p`);h9.className=`loading`,h9.setAttribute(`role`,`status`),h9.textContent=z(`loading`),m9.append(h9);var g9=`error.load`;try{await mn(),h9.remove(),g9=`error.webgl`,new p9(document.getElementById(`game-canvas`),m9)}catch(e){console.error(e);let t=document.createElement(`p`);t.className=`fatal`,t.setAttribute(`role`,`alert`),t.textContent=z(g9),m9.replaceChildren(t)}