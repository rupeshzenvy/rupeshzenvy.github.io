(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,14287,e=>{"use strict";var t=e.i(90072);class r extends t.kE{constructor(e,a={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,i=new t.Es(void 0!==a.color?a.color:8355711),o=a.textureWidth||512,l=a.textureHeight||512,s=a.clipBias||0,d=a.shader||r.ReflectorShader,c=void 0!==a.multisample?a.multisample:4,m=new t._m,u=new t.cE,p=new t.cE,f=new t.cE,v=new t.nd,x=new t.cE(0,0,-1),h=new t.$i,b=new t.cE,g=new t.cE,M=new t.$i,y=new t.nd,w=new t.qL(o,l,{samples:c,type:t.HN}),R=new t.Zg({name:void 0!==d.name?d.name:"unspecified",uniforms:t.SP.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});R.uniforms.tDiffuse.value=w.texture,R.uniforms.color.value=i,R.uniforms.textureMatrix.value=y,this.material=R,this.onBeforeRender=function(e,t,r){let a=this.getReflectionCamera(r);if(p.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(r.matrixWorld),v.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(v),b.subVectors(p,f),!0==b.dot(u)>0&&!1===this.forceUpdate)return;b.reflect(u).negate(),b.add(p),v.extractRotation(r.matrixWorld),x.set(0,0,-1),x.applyMatrix4(v),x.add(f),g.subVectors(p,x),g.reflect(u).negate(),g.add(p),a.position.copy(b),a.up.set(0,1,0),a.up.applyMatrix4(v),a.up.reflect(u),a.lookAt(g),a.far=r.far,a.updateMatrixWorld(),a.projectionMatrix.copy(r.projectionMatrix),a.projectionMatrix.elements[8]*=-1,a.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(a.projectionMatrix),y.multiply(a.matrixWorldInverse),y.multiply(n.matrixWorld),m.setFromNormalAndCoplanarPoint(u,p),m.applyMatrix4(a.matrixWorldInverse),h.set(m.normal.x,m.normal.y,m.normal.z,m.constant);let i=a.projectionMatrix;a.isOrthographicCamera?(M.x=(Math.sign(h.x)+i.elements[8])/i.elements[0],M.y=(Math.sign(h.y)+i.elements[9])/i.elements[5],M.z=-r.far,M.w=1):(M.x=(Math.sign(h.x)+i.elements[8])/i.elements[0],M.y=(Math.sign(h.y)+i.elements[9])/i.elements[5],M.z=-1,M.w=(1+i.elements[10])/i.elements[14]),h.multiplyScalar(2/h.dot(M)),i.elements[2]=h.x,i.elements[6]=h.y,a.isOrthographicCamera?(i.elements[10]=h.z-s,i.elements[14]=h.w-1):(i.elements[10]=h.z+1-s,i.elements[14]=h.w),n.visible=!1;let o=e.getRenderTarget(),l=e.xr.enabled,d=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(w),e.state.buffers.depth.setMask(!0),!1===e.autoClear&&e.clear(),e.render(t,a),e.xr.enabled=l,e.shadowMap.autoUpdate=d,e.setRenderTarget(o);let c=r.viewport;void 0!==c&&e.state.viewport(c),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return void 0===t&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}}r.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`},e.s(["Reflector",0,r])}]);