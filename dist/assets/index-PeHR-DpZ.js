(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var hd={exports:{}},Vo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var q0;function XS(){if(q0)return Vo;q0=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(r,l,c){var d=null;if(c!==void 0&&(d=""+c),l.key!==void 0&&(d=""+l.key),"key"in l){c={};for(var p in l)p!=="key"&&(c[p]=l[p])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:d,ref:l!==void 0?l:null,props:c}}return Vo.Fragment=t,Vo.jsx=i,Vo.jsxs=i,Vo}var Y0;function jS(){return Y0||(Y0=1,hd.exports=XS()),hd.exports}var U=jS(),pd={exports:{}},rt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z0;function WS(){if(Z0)return rt;Z0=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),g=Symbol.iterator;function M(O){return O===null||typeof O!="object"?null:(O=g&&O[g]||O["@@iterator"],typeof O=="function"?O:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,y={};function v(O,J,Me){this.props=O,this.context=J,this.refs=y,this.updater=Me||E}v.prototype.isReactComponent={},v.prototype.setState=function(O,J){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,J,"setState")},v.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function w(){}w.prototype=v.prototype;function P(O,J,Me){this.props=O,this.context=J,this.refs=y,this.updater=Me||E}var L=P.prototype=new w;L.constructor=P,C(L,v.prototype),L.isPureReactComponent=!0;var V=Array.isArray;function I(){}var z={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function F(O,J,Me){var Ce=Me.ref;return{$$typeof:o,type:O,key:J,ref:Ce!==void 0?Ce:null,props:Me}}function Q(O,J){return F(O.type,J,O.props)}function G(O){return typeof O=="object"&&O!==null&&O.$$typeof===o}function Z(O){var J={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(Me){return J[Me]})}var he=/\/+/g;function _e(O,J){return typeof O=="object"&&O!==null&&O.key!=null?Z(""+O.key):J.toString(36)}function W(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(I,I):(O.status="pending",O.then(function(J){O.status==="pending"&&(O.status="fulfilled",O.value=J)},function(J){O.status==="pending"&&(O.status="rejected",O.reason=J)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function N(O,J,Me,Ce,Ne){var oe=typeof O;(oe==="undefined"||oe==="boolean")&&(O=null);var Ee=!1;if(O===null)Ee=!0;else switch(oe){case"bigint":case"string":case"number":Ee=!0;break;case"object":switch(O.$$typeof){case o:case t:Ee=!0;break;case S:return Ee=O._init,N(Ee(O._payload),J,Me,Ce,Ne)}}if(Ee)return Ne=Ne(O),Ee=Ce===""?"."+_e(O,0):Ce,V(Ne)?(Me="",Ee!=null&&(Me=Ee.replace(he,"$&/")+"/"),N(Ne,J,Me,"",function(Je){return Je})):Ne!=null&&(G(Ne)&&(Ne=Q(Ne,Me+(Ne.key==null||O&&O.key===Ne.key?"":(""+Ne.key).replace(he,"$&/")+"/")+Ee)),J.push(Ne)),1;Ee=0;var Ae=Ce===""?".":Ce+":";if(V(O))for(var ze=0;ze<O.length;ze++)Ce=O[ze],oe=Ae+_e(Ce,ze),Ee+=N(Ce,J,Me,oe,Ne);else if(ze=M(O),typeof ze=="function")for(O=ze.call(O),ze=0;!(Ce=O.next()).done;)Ce=Ce.value,oe=Ae+_e(Ce,ze++),Ee+=N(Ce,J,Me,oe,Ne);else if(oe==="object"){if(typeof O.then=="function")return N(W(O),J,Me,Ce,Ne);throw J=String(O),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.")}return Ee}function B(O,J,Me){if(O==null)return O;var Ce=[],Ne=0;return N(O,Ce,"","",function(oe){return J.call(Me,oe,Ne++)}),Ce}function Y(O){if(O._status===-1){var J=O._result;J=J(),J.then(function(Me){(O._status===0||O._status===-1)&&(O._status=1,O._result=Me)},function(Me){(O._status===0||O._status===-1)&&(O._status=2,O._result=Me)}),O._status===-1&&(O._status=0,O._result=J)}if(O._status===1)return O._result.default;throw O._result}var fe=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var J=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(J))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)},be={map:B,forEach:function(O,J,Me){B(O,function(){J.apply(this,arguments)},Me)},count:function(O){var J=0;return B(O,function(){J++}),J},toArray:function(O){return B(O,function(J){return J})||[]},only:function(O){if(!G(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return rt.Activity=x,rt.Children=be,rt.Component=v,rt.Fragment=i,rt.Profiler=l,rt.PureComponent=P,rt.StrictMode=r,rt.Suspense=m,rt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=z,rt.__COMPILER_RUNTIME={__proto__:null,c:function(O){return z.H.useMemoCache(O)}},rt.cache=function(O){return function(){return O.apply(null,arguments)}},rt.cacheSignal=function(){return null},rt.cloneElement=function(O,J,Me){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var Ce=C({},O.props),Ne=O.key;if(J!=null)for(oe in J.key!==void 0&&(Ne=""+J.key),J)!T.call(J,oe)||oe==="key"||oe==="__self"||oe==="__source"||oe==="ref"&&J.ref===void 0||(Ce[oe]=J[oe]);var oe=arguments.length-2;if(oe===1)Ce.children=Me;else if(1<oe){for(var Ee=Array(oe),Ae=0;Ae<oe;Ae++)Ee[Ae]=arguments[Ae+2];Ce.children=Ee}return F(O.type,Ne,Ce)},rt.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:c,_context:O},O},rt.createElement=function(O,J,Me){var Ce,Ne={},oe=null;if(J!=null)for(Ce in J.key!==void 0&&(oe=""+J.key),J)T.call(J,Ce)&&Ce!=="key"&&Ce!=="__self"&&Ce!=="__source"&&(Ne[Ce]=J[Ce]);var Ee=arguments.length-2;if(Ee===1)Ne.children=Me;else if(1<Ee){for(var Ae=Array(Ee),ze=0;ze<Ee;ze++)Ae[ze]=arguments[ze+2];Ne.children=Ae}if(O&&O.defaultProps)for(Ce in Ee=O.defaultProps,Ee)Ne[Ce]===void 0&&(Ne[Ce]=Ee[Ce]);return F(O,oe,Ne)},rt.createRef=function(){return{current:null}},rt.forwardRef=function(O){return{$$typeof:p,render:O}},rt.isValidElement=G,rt.lazy=function(O){return{$$typeof:S,_payload:{_status:-1,_result:O},_init:Y}},rt.memo=function(O,J){return{$$typeof:h,type:O,compare:J===void 0?null:J}},rt.startTransition=function(O){var J=z.T,Me={};z.T=Me;try{var Ce=O(),Ne=z.S;Ne!==null&&Ne(Me,Ce),typeof Ce=="object"&&Ce!==null&&typeof Ce.then=="function"&&Ce.then(I,fe)}catch(oe){fe(oe)}finally{J!==null&&Me.types!==null&&(J.types=Me.types),z.T=J}},rt.unstable_useCacheRefresh=function(){return z.H.useCacheRefresh()},rt.use=function(O){return z.H.use(O)},rt.useActionState=function(O,J,Me){return z.H.useActionState(O,J,Me)},rt.useCallback=function(O,J){return z.H.useCallback(O,J)},rt.useContext=function(O){return z.H.useContext(O)},rt.useDebugValue=function(){},rt.useDeferredValue=function(O,J){return z.H.useDeferredValue(O,J)},rt.useEffect=function(O,J){return z.H.useEffect(O,J)},rt.useEffectEvent=function(O){return z.H.useEffectEvent(O)},rt.useId=function(){return z.H.useId()},rt.useImperativeHandle=function(O,J,Me){return z.H.useImperativeHandle(O,J,Me)},rt.useInsertionEffect=function(O,J){return z.H.useInsertionEffect(O,J)},rt.useLayoutEffect=function(O,J){return z.H.useLayoutEffect(O,J)},rt.useMemo=function(O,J){return z.H.useMemo(O,J)},rt.useOptimistic=function(O,J){return z.H.useOptimistic(O,J)},rt.useReducer=function(O,J,Me){return z.H.useReducer(O,J,Me)},rt.useRef=function(O){return z.H.useRef(O)},rt.useState=function(O){return z.H.useState(O)},rt.useSyncExternalStore=function(O,J,Me){return z.H.useSyncExternalStore(O,J,Me)},rt.useTransition=function(){return z.H.useTransition()},rt.version="19.2.6",rt}var K0;function Zh(){return K0||(K0=1,pd.exports=WS()),pd.exports}var Mt=Zh(),md={exports:{}},ko={},gd={exports:{}},_d={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q0;function qS(){return Q0||(Q0=1,(function(o){function t(N,B){var Y=N.length;N.push(B);e:for(;0<Y;){var fe=Y-1>>>1,be=N[fe];if(0<l(be,B))N[fe]=B,N[Y]=be,Y=fe;else break e}}function i(N){return N.length===0?null:N[0]}function r(N){if(N.length===0)return null;var B=N[0],Y=N.pop();if(Y!==B){N[0]=Y;e:for(var fe=0,be=N.length,O=be>>>1;fe<O;){var J=2*(fe+1)-1,Me=N[J],Ce=J+1,Ne=N[Ce];if(0>l(Me,Y))Ce<be&&0>l(Ne,Me)?(N[fe]=Ne,N[Ce]=Y,fe=Ce):(N[fe]=Me,N[J]=Y,fe=J);else if(Ce<be&&0>l(Ne,Y))N[fe]=Ne,N[Ce]=Y,fe=Ce;else break e}}return B}function l(N,B){var Y=N.sortIndex-B.sortIndex;return Y!==0?Y:N.id-B.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,p=d.now();o.unstable_now=function(){return d.now()-p}}var m=[],h=[],S=1,x=null,g=3,M=!1,E=!1,C=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function L(N){for(var B=i(h);B!==null;){if(B.callback===null)r(h);else if(B.startTime<=N)r(h),B.sortIndex=B.expirationTime,t(m,B);else break;B=i(h)}}function V(N){if(C=!1,L(N),!E)if(i(m)!==null)E=!0,I||(I=!0,Z());else{var B=i(h);B!==null&&W(V,B.startTime-N)}}var I=!1,z=-1,T=5,F=-1;function Q(){return y?!0:!(o.unstable_now()-F<T)}function G(){if(y=!1,I){var N=o.unstable_now();F=N;var B=!0;try{e:{E=!1,C&&(C=!1,w(z),z=-1),M=!0;var Y=g;try{t:{for(L(N),x=i(m);x!==null&&!(x.expirationTime>N&&Q());){var fe=x.callback;if(typeof fe=="function"){x.callback=null,g=x.priorityLevel;var be=fe(x.expirationTime<=N);if(N=o.unstable_now(),typeof be=="function"){x.callback=be,L(N),B=!0;break t}x===i(m)&&r(m),L(N)}else r(m);x=i(m)}if(x!==null)B=!0;else{var O=i(h);O!==null&&W(V,O.startTime-N),B=!1}}break e}finally{x=null,g=Y,M=!1}B=void 0}}finally{B?Z():I=!1}}}var Z;if(typeof P=="function")Z=function(){P(G)};else if(typeof MessageChannel<"u"){var he=new MessageChannel,_e=he.port2;he.port1.onmessage=G,Z=function(){_e.postMessage(null)}}else Z=function(){v(G,0)};function W(N,B){z=v(function(){N(o.unstable_now())},B)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(N){N.callback=null},o.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<N?Math.floor(1e3/N):5},o.unstable_getCurrentPriorityLevel=function(){return g},o.unstable_next=function(N){switch(g){case 1:case 2:case 3:var B=3;break;default:B=g}var Y=g;g=B;try{return N()}finally{g=Y}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(N,B){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var Y=g;g=N;try{return B()}finally{g=Y}},o.unstable_scheduleCallback=function(N,B,Y){var fe=o.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?fe+Y:fe):Y=fe,N){case 1:var be=-1;break;case 2:be=250;break;case 5:be=1073741823;break;case 4:be=1e4;break;default:be=5e3}return be=Y+be,N={id:S++,callback:B,priorityLevel:N,startTime:Y,expirationTime:be,sortIndex:-1},Y>fe?(N.sortIndex=Y,t(h,N),i(m)===null&&N===i(h)&&(C?(w(z),z=-1):C=!0,W(V,Y-fe))):(N.sortIndex=be,t(m,N),E||M||(E=!0,I||(I=!0,Z()))),N},o.unstable_shouldYield=Q,o.unstable_wrapCallback=function(N){var B=g;return function(){var Y=g;g=B;try{return N.apply(this,arguments)}finally{g=Y}}}})(_d)),_d}var J0;function YS(){return J0||(J0=1,gd.exports=qS()),gd.exports}var xd={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $0;function ZS(){if($0)return Bn;$0=1;var o=Zh();function t(m){var h="https://react.dev/errors/"+m;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)h+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+m+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(m,h,S){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:x==null?null:""+x,children:m,containerInfo:h,implementation:S}}var d=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,h){if(m==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Bn.createPortal=function(m,h){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(t(299));return c(m,h,null,S)},Bn.flushSync=function(m){var h=d.T,S=r.p;try{if(d.T=null,r.p=2,m)return m()}finally{d.T=h,r.p=S,r.d.f()}},Bn.preconnect=function(m,h){typeof m=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,r.d.C(m,h))},Bn.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},Bn.preinit=function(m,h){if(typeof m=="string"&&h&&typeof h.as=="string"){var S=h.as,x=p(S,h.crossOrigin),g=typeof h.integrity=="string"?h.integrity:void 0,M=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;S==="style"?r.d.S(m,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:x,integrity:g,fetchPriority:M}):S==="script"&&r.d.X(m,{crossOrigin:x,integrity:g,fetchPriority:M,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Bn.preinitModule=function(m,h){if(typeof m=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var S=p(h.as,h.crossOrigin);r.d.M(m,{crossOrigin:S,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&r.d.M(m)},Bn.preload=function(m,h){if(typeof m=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var S=h.as,x=p(S,h.crossOrigin);r.d.L(m,S,{crossOrigin:x,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Bn.preloadModule=function(m,h){if(typeof m=="string")if(h){var S=p(h.as,h.crossOrigin);r.d.m(m,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:S,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else r.d.m(m)},Bn.requestFormReset=function(m){r.d.r(m)},Bn.unstable_batchedUpdates=function(m,h){return m(h)},Bn.useFormState=function(m,h,S){return d.H.useFormState(m,h,S)},Bn.useFormStatus=function(){return d.H.useHostTransitionStatus()},Bn.version="19.2.6",Bn}var e_;function KS(){if(e_)return xd.exports;e_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),xd.exports=ZS(),xd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var t_;function QS(){if(t_)return ko;t_=1;var o=YS(),t=Zh(),i=KS();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(r(188))}function h(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),e;if(f===s)return m(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var _=!1,R=u.child;R;){if(R===a){_=!0,a=u,s=f;break}if(R===s){_=!0,s=u,a=f;break}R=R.sibling}if(!_){for(R=f.child;R;){if(R===a){_=!0,a=f,s=u;break}if(R===s){_=!0,s=f,a=u;break}R=R.sibling}if(!_)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function S(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=S(e),n!==null)return n;e=e.sibling}return null}var x=Object.assign,g=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),C=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),v=Symbol.for("react.profiler"),w=Symbol.for("react.consumer"),P=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),I=Symbol.for("react.suspense_list"),z=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),F=Symbol.for("react.activity"),Q=Symbol.for("react.memo_cache_sentinel"),G=Symbol.iterator;function Z(e){return e===null||typeof e!="object"?null:(e=G&&e[G]||e["@@iterator"],typeof e=="function"?e:null)}var he=Symbol.for("react.client.reference");function _e(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===he?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case C:return"Fragment";case v:return"Profiler";case y:return"StrictMode";case V:return"Suspense";case I:return"SuspenseList";case F:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case P:return e.displayName||"Context";case w:return(e._context.displayName||"Context")+".Consumer";case L:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case z:return n=e.displayName||null,n!==null?n:_e(e.type)||"Memo";case T:n=e._payload,e=e._init;try{return _e(e(n))}catch{}}return null}var W=Array.isArray,N=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Y={pending:!1,data:null,method:null,action:null},fe=[],be=-1;function O(e){return{current:e}}function J(e){0>be||(e.current=fe[be],fe[be]=null,be--)}function Me(e,n){be++,fe[be]=e.current,e.current=n}var Ce=O(null),Ne=O(null),oe=O(null),Ee=O(null);function Ae(e,n){switch(Me(oe,n),Me(Ne,e),Me(Ce,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?g0(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=g0(n),e=_0(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}J(Ce),Me(Ce,e)}function ze(){J(Ce),J(Ne),J(oe)}function Je(e){e.memoizedState!==null&&Me(Ee,e);var n=Ce.current,a=_0(n,e.type);n!==a&&(Me(Ne,e),Me(Ce,a))}function Ze(e){Ne.current===e&&(J(Ce),J(Ne)),Ee.current===e&&(J(Ee),Fo._currentValue=Y)}var Ot,ot;function pt(e){if(Ot===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ot=n&&n[1]||"",ot=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ot+e+ot}var Ct=!1;function at(e,n){if(!e||Ct)return"";Ct=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var ye=function(){throw Error()};if(Object.defineProperty(ye.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ye,[])}catch(le){var se=le}Reflect.construct(e,[],ye)}else{try{ye.call()}catch(le){se=le}e.call(ye.prototype)}}else{try{throw Error()}catch(le){se=le}(ye=e())&&typeof ye.catch=="function"&&ye.catch(function(){})}}catch(le){if(le&&se&&typeof le.stack=="string")return[le.stack,se.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),_=f[0],R=f[1];if(_&&R){var H=_.split(`
`),ne=R.split(`
`);for(u=s=0;s<H.length&&!H[s].includes("DetermineComponentFrameRoot");)s++;for(;u<ne.length&&!ne[u].includes("DetermineComponentFrameRoot");)u++;if(s===H.length||u===ne.length)for(s=H.length-1,u=ne.length-1;1<=s&&0<=u&&H[s]!==ne[u];)u--;for(;1<=s&&0<=u;s--,u--)if(H[s]!==ne[u]){if(s!==1||u!==1)do if(s--,u--,0>u||H[s]!==ne[u]){var ge=`
`+H[s].replace(" at new "," at ");return e.displayName&&ge.includes("<anonymous>")&&(ge=ge.replace("<anonymous>",e.displayName)),ge}while(1<=s&&0<=u);break}}}finally{Ct=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?pt(a):""}function $t(e,n){switch(e.tag){case 26:case 27:case 5:return pt(e.type);case 16:return pt("Lazy");case 13:return e.child!==n&&n!==null?pt("Suspense Fallback"):pt("Suspense");case 19:return pt("SuspenseList");case 0:case 15:return at(e.type,!1);case 11:return at(e.type.render,!1);case 1:return at(e.type,!0);case 31:return pt("Activity");default:return""}}function It(e){try{var n="",a=null;do n+=$t(e,a),a=e,e=e.return;while(e);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var dn=Object.prototype.hasOwnProperty,j=o.unstable_scheduleCallback,Zt=o.unstable_cancelCallback,ut=o.unstable_shouldYield,wt=o.unstable_requestPaint,we=o.unstable_now,Wt=o.unstable_getCurrentPriorityLevel,D=o.unstable_ImmediatePriority,b=o.unstable_UserBlockingPriority,$=o.unstable_NormalPriority,xe=o.unstable_LowPriority,Te=o.unstable_IdlePriority,Re=o.log,Oe=o.unstable_setDisableYieldValue,ce=null,de=null;function Pe(e){if(typeof Re=="function"&&Oe(e),de&&typeof de.setStrictMode=="function")try{de.setStrictMode(ce,e)}catch{}}var Ue=Math.clz32?Math.clz32:et,Le=Math.log,De=Math.LN2;function et(e){return e>>>=0,e===0?32:31-(Le(e)/De|0)|0}var nt=256,dt=262144,k=4194304;function me(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ue(e,n,a){var s=e.pendingLanes;if(s===0)return 0;var u=0,f=e.suspendedLanes,_=e.pingedLanes;e=e.warmLanes;var R=s&134217727;return R!==0?(s=R&~f,s!==0?u=me(s):(_&=R,_!==0?u=me(_):a||(a=R&~e,a!==0&&(u=me(a))))):(R=s&~f,R!==0?u=me(R):_!==0?u=me(_):a||(a=s&~e,a!==0&&(u=me(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ie(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function ve(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pe(){var e=k;return k<<=1,(k&62914560)===0&&(k=4194304),e}function He(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function tt(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Kt(e,n,a,s,u,f){var _=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var R=e.entanglements,H=e.expirationTimes,ne=e.hiddenUpdates;for(a=_&~a;0<a;){var ge=31-Ue(a),ye=1<<ge;R[ge]=0,H[ge]=-1;var se=ne[ge];if(se!==null)for(ne[ge]=null,ge=0;ge<se.length;ge++){var le=se[ge];le!==null&&(le.lane&=-536870913)}a&=~ye}s!==0&&mt(e,s,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(_&~n))}function mt(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var s=31-Ue(n);e.entangledLanes|=n,e.entanglements[s]=e.entanglements[s]|1073741824|a&261930}function Cn(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var s=31-Ue(a),u=1<<s;u&n|e[s]&n&&(e[s]|=n),a&=~u}}function Pn(e,n){var a=n&-n;return a=(a&42)!==0?1:Hi(a),(a&(e.suspendedLanes|n))!==0?0:a}function Hi(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ua(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Vn(){var e=B.p;return e!==0?e:(e=window.event,e===void 0?32:H0(e.type))}function kn(e,n){var a=B.p;try{return B.p=e,n()}finally{B.p=a}}var En=Math.random().toString(36).slice(2),cn="__reactFiber$"+En,wn="__reactProps$"+En,ia="__reactContainer$"+En,La="__reactEvents$"+En,rl="__reactListeners$"+En,Kr="__reactHandles$"+En,Js="__reactResources$"+En,Oa="__reactMarker$"+En;function $s(e){delete e[cn],delete e[wn],delete e[La],delete e[rl],delete e[Kr]}function Pa(e){var n=e[cn];if(n)return n;for(var a=e.parentNode;a;){if(n=a[ia]||a[cn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=E0(e);e!==null;){if(a=e[cn])return a;e=E0(e)}return n}e=a,a=e.parentNode}return null}function Ia(e){if(e=e[cn]||e[ia]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function vr(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function Ba(e){var n=e[Js];return n||(n=e[Js]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function hn(e){e[Oa]=!0}var sl=new Set,A={};function q(e,n){re(e,n),re(e+"Capture",n)}function re(e,n){for(A[e]=n,e=0;e<n.length;e++)sl.add(n[e])}var ie=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ae={},Fe={};function ke(e){return dn.call(Fe,e)?!0:dn.call(ae,e)?!1:ie.test(e)?Fe[e]=!0:(ae[e]=!0,!1)}function Be(e,n,a){if(ke(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function je(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function Xe(e,n,a,s){if(s===null)e.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+s)}}function Ke(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function lt(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ye(e,n,a){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(e,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Dt(e){if(!e._valueTracker){var n=lt(e)?"checked":"value";e._valueTracker=Ye(e,n,""+e[n])}}function en(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return e&&(s=lt(e)?e.checked?"true":"false":e.value),e=s,e!==a?(n.setValue(e),!0):!1}function qt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Bt=/[\n"\\]/g;function Ft(e){return e.replace(Bt,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Ve(e,n,a,s,u,f,_,R){e.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?e.type=_:e.removeAttribute("type"),n!=null?_==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Ke(n)):e.value!==""+Ke(n)&&(e.value=""+Ke(n)):_!=="submit"&&_!=="reset"||e.removeAttribute("value"),n!=null?gt(e,_,Ke(n)):a!=null?gt(e,_,Ke(a)):s!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?e.name=""+Ke(R):e.removeAttribute("name")}function In(e,n,a,s,u,f,_,R){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Dt(e);return}a=a!=null?""+Ke(a):"",n=n!=null?""+Ke(n):a,R||n===e.value||(e.value=n),e.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=R?e.checked:!!s,e.defaultChecked=!!s,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(e.name=_),Dt(e)}function gt(e,n,a){n==="number"&&qt(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function vn(e,n,a,s){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&s&&(e[a].defaultSelected=!0)}else{for(a=""+Ke(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,s&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function ri(e,n,a){if(n!=null&&(n=""+Ke(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Ke(a):""}function Di(e,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(W(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=Ke(n),e.defaultValue=a,s=e.textContent,s===a&&s!==""&&s!==null&&(e.value=s),Dt(e)}function si(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var zt=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function tn(e,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":s?e.setProperty(n,a):typeof a!="number"||a===0||zt.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Ni(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="");for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&tn(e,u,s)}else for(var f in n)n.hasOwnProperty(f)&&tn(e,f,n[f])}function Pt(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gi=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Fa=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Sr(e){return Fa.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function aa(){}var cu=null;function uu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Qr=null,Jr=null;function mp(e){var n=Ia(e);if(n&&(e=n.stateNode)){var a=e[wn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Ve(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ft(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==e&&s.form===e.form){var u=s[wn]||null;if(!u)throw Error(r(90));Ve(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===e.form&&en(s)}break e;case"textarea":ri(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&vn(e,!!a.multiple,n,!1)}}}var fu=!1;function gp(e,n,a){if(fu)return e(n,a);fu=!0;try{var s=e(n);return s}finally{if(fu=!1,(Qr!==null||Jr!==null)&&(ql(),Qr&&(n=Qr,e=Jr,Jr=Qr=null,mp(n),e)))for(n=0;n<e.length;n++)mp(e[n])}}function eo(e,n){var a=e.stateNode;if(a===null)return null;var s=a[wn]||null;if(s===null)return null;a=s[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),du=!1;if(ra)try{var to={};Object.defineProperty(to,"passive",{get:function(){du=!0}}),window.addEventListener("test",to,to),window.removeEventListener("test",to,to)}catch{du=!1}var za=null,hu=null,ol=null;function _p(){if(ol)return ol;var e,n=hu,a=n.length,s,u="value"in za?za.value:za.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var _=a-e;for(s=1;s<=_&&n[a-s]===u[f-s];s++);return ol=u.slice(e,1<s?1-s:void 0)}function ll(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function cl(){return!0}function xp(){return!1}function Zn(e){function n(a,s,u,f,_){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var R in e)e.hasOwnProperty(R)&&(a=e[R],this[R]=a?a(f):f[R]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?cl:xp,this.isPropagationStopped=xp,this}return x(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=cl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=cl)},persist:function(){},isPersistent:cl}),n}var yr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ul=Zn(yr),no=x({},yr,{view:0,detail:0}),Vx=Zn(no),pu,mu,io,fl=x({},no,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_u,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==io&&(io&&e.type==="mousemove"?(pu=e.screenX-io.screenX,mu=e.screenY-io.screenY):mu=pu=0,io=e),pu)},movementY:function(e){return"movementY"in e?e.movementY:mu}}),vp=Zn(fl),kx=x({},fl,{dataTransfer:0}),Xx=Zn(kx),jx=x({},no,{relatedTarget:0}),gu=Zn(jx),Wx=x({},yr,{animationName:0,elapsedTime:0,pseudoElement:0}),qx=Zn(Wx),Yx=x({},yr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Zx=Zn(Yx),Kx=x({},yr,{data:0}),Sp=Zn(Kx),Qx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Jx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$x={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ev(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=$x[e])?!!n[e]:!1}function _u(){return ev}var tv=x({},no,{key:function(e){if(e.key){var n=Qx[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=ll(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Jx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_u,charCode:function(e){return e.type==="keypress"?ll(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ll(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),nv=Zn(tv),iv=x({},fl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yp=Zn(iv),av=x({},no,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_u}),rv=Zn(av),sv=x({},yr,{propertyName:0,elapsedTime:0,pseudoElement:0}),ov=Zn(sv),lv=x({},fl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),cv=Zn(lv),uv=x({},yr,{newState:0,oldState:0}),fv=Zn(uv),dv=[9,13,27,32],xu=ra&&"CompositionEvent"in window,ao=null;ra&&"documentMode"in document&&(ao=document.documentMode);var hv=ra&&"TextEvent"in window&&!ao,Mp=ra&&(!xu||ao&&8<ao&&11>=ao),bp=" ",Ep=!1;function Tp(e,n){switch(e){case"keyup":return dv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ap(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var $r=!1;function pv(e,n){switch(e){case"compositionend":return Ap(n);case"keypress":return n.which!==32?null:(Ep=!0,bp);case"textInput":return e=n.data,e===bp&&Ep?null:e;default:return null}}function mv(e,n){if($r)return e==="compositionend"||!xu&&Tp(e,n)?(e=_p(),ol=hu=za=null,$r=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Mp&&n.locale!=="ko"?null:n.data;default:return null}}var gv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rp(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!gv[e.type]:n==="textarea"}function Cp(e,n,a,s){Qr?Jr?Jr.push(s):Jr=[s]:Qr=s,n=ec(n,"onChange"),0<n.length&&(a=new ul("onChange","change",null,a,s),e.push({event:a,listeners:n}))}var ro=null,so=null;function _v(e){u0(e,0)}function dl(e){var n=vr(e);if(en(n))return e}function wp(e,n){if(e==="change")return n}var Dp=!1;if(ra){var vu;if(ra){var Su="oninput"in document;if(!Su){var Np=document.createElement("div");Np.setAttribute("oninput","return;"),Su=typeof Np.oninput=="function"}vu=Su}else vu=!1;Dp=vu&&(!document.documentMode||9<document.documentMode)}function Up(){ro&&(ro.detachEvent("onpropertychange",Lp),so=ro=null)}function Lp(e){if(e.propertyName==="value"&&dl(so)){var n=[];Cp(n,so,e,uu(e)),gp(_v,n)}}function xv(e,n,a){e==="focusin"?(Up(),ro=n,so=a,ro.attachEvent("onpropertychange",Lp)):e==="focusout"&&Up()}function vv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return dl(so)}function Sv(e,n){if(e==="click")return dl(n)}function yv(e,n){if(e==="input"||e==="change")return dl(n)}function Mv(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var oi=typeof Object.is=="function"?Object.is:Mv;function oo(e,n){if(oi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!dn.call(n,u)||!oi(e[u],n[u]))return!1}return!0}function Op(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Pp(e,n){var a=Op(e);e=0;for(var s;a;){if(a.nodeType===3){if(s=e+a.textContent.length,e<=n&&s>=n)return{node:a,offset:n-e};e=s}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Op(a)}}function Ip(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Ip(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Bp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=qt(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=qt(e.document)}return n}function yu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var bv=ra&&"documentMode"in document&&11>=document.documentMode,es=null,Mu=null,lo=null,bu=!1;function Fp(e,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;bu||es==null||es!==qt(s)||(s=es,"selectionStart"in s&&yu(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),lo&&oo(lo,s)||(lo=s,s=ec(Mu,"onSelect"),0<s.length&&(n=new ul("onSelect","select",null,n,a),e.push({event:n,listeners:s}),n.target=es)))}function Mr(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var ts={animationend:Mr("Animation","AnimationEnd"),animationiteration:Mr("Animation","AnimationIteration"),animationstart:Mr("Animation","AnimationStart"),transitionrun:Mr("Transition","TransitionRun"),transitionstart:Mr("Transition","TransitionStart"),transitioncancel:Mr("Transition","TransitionCancel"),transitionend:Mr("Transition","TransitionEnd")},Eu={},zp={};ra&&(zp=document.createElement("div").style,"AnimationEvent"in window||(delete ts.animationend.animation,delete ts.animationiteration.animation,delete ts.animationstart.animation),"TransitionEvent"in window||delete ts.transitionend.transition);function br(e){if(Eu[e])return Eu[e];if(!ts[e])return e;var n=ts[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in zp)return Eu[e]=n[a];return e}var Hp=br("animationend"),Gp=br("animationiteration"),Vp=br("animationstart"),Ev=br("transitionrun"),Tv=br("transitionstart"),Av=br("transitioncancel"),kp=br("transitionend"),Xp=new Map,Tu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Tu.push("scrollEnd");function Ui(e,n){Xp.set(e,n),q(n,[e])}var hl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},vi=[],ns=0,Au=0;function pl(){for(var e=ns,n=Au=ns=0;n<e;){var a=vi[n];vi[n++]=null;var s=vi[n];vi[n++]=null;var u=vi[n];vi[n++]=null;var f=vi[n];if(vi[n++]=null,s!==null&&u!==null){var _=s.pending;_===null?u.next=u:(u.next=_.next,_.next=u),s.pending=u}f!==0&&jp(a,u,f)}}function ml(e,n,a,s){vi[ns++]=e,vi[ns++]=n,vi[ns++]=a,vi[ns++]=s,Au|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function Ru(e,n,a,s){return ml(e,n,a,s),gl(e)}function Er(e,n){return ml(e,null,null,n),gl(e)}function jp(e,n,a){e.lanes|=a;var s=e.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Ue(a),e=f.hiddenUpdates,s=e[u],s===null?e[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function gl(e){if(50<No)throw No=0,Bf=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var is={};function Rv(e,n,a,s){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function li(e,n,a,s){return new Rv(e,n,a,s)}function Cu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function sa(e,n){var a=e.alternate;return a===null?(a=li(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Wp(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function _l(e,n,a,s,u,f){var _=0;if(s=e,typeof e=="function")Cu(e)&&(_=1);else if(typeof e=="string")_=US(e,a,Ce.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case F:return e=li(31,a,n,u),e.elementType=F,e.lanes=f,e;case C:return Tr(a.children,u,f,n);case y:_=8,u|=24;break;case v:return e=li(12,a,n,u|2),e.elementType=v,e.lanes=f,e;case V:return e=li(13,a,n,u),e.elementType=V,e.lanes=f,e;case I:return e=li(19,a,n,u),e.elementType=I,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case P:_=10;break e;case w:_=9;break e;case L:_=11;break e;case z:_=14;break e;case T:_=16,s=null;break e}_=29,a=Error(r(130,e===null?"null":typeof e,"")),s=null}return n=li(_,a,n,u),n.elementType=e,n.type=s,n.lanes=f,n}function Tr(e,n,a,s){return e=li(7,e,s,n),e.lanes=a,e}function wu(e,n,a){return e=li(6,e,null,n),e.lanes=a,e}function qp(e){var n=li(18,null,null,0);return n.stateNode=e,n}function Du(e,n,a){return n=li(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Yp=new WeakMap;function Si(e,n){if(typeof e=="object"&&e!==null){var a=Yp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:It(n)},Yp.set(e,n),n)}return{value:e,source:n,stack:It(n)}}var as=[],rs=0,xl=null,co=0,yi=[],Mi=0,Ha=null,Vi=1,ki="";function oa(e,n){as[rs++]=co,as[rs++]=xl,xl=e,co=n}function Zp(e,n,a){yi[Mi++]=Vi,yi[Mi++]=ki,yi[Mi++]=Ha,Ha=e;var s=Vi;e=ki;var u=32-Ue(s)-1;s&=~(1<<u),a+=1;var f=32-Ue(n)+u;if(30<f){var _=u-u%5;f=(s&(1<<_)-1).toString(32),s>>=_,u-=_,Vi=1<<32-Ue(n)+u|a<<u|s,ki=f+e}else Vi=1<<f|a<<u|s,ki=e}function Nu(e){e.return!==null&&(oa(e,1),Zp(e,1,0))}function Uu(e){for(;e===xl;)xl=as[--rs],as[rs]=null,co=as[--rs],as[rs]=null;for(;e===Ha;)Ha=yi[--Mi],yi[Mi]=null,ki=yi[--Mi],yi[Mi]=null,Vi=yi[--Mi],yi[Mi]=null}function Kp(e,n){yi[Mi++]=Vi,yi[Mi++]=ki,yi[Mi++]=Ha,Vi=n.id,ki=n.overflow,Ha=e}var Dn=null,Qt=null,yt=!1,Ga=null,bi=!1,Lu=Error(r(519));function Va(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw uo(Si(n,e)),Lu}function Qp(e){var n=e.stateNode,a=e.type,s=e.memoizedProps;switch(n[cn]=e,n[wn]=s,a){case"dialog":xt("cancel",n),xt("close",n);break;case"iframe":case"object":case"embed":xt("load",n);break;case"video":case"audio":for(a=0;a<Lo.length;a++)xt(Lo[a],n);break;case"source":xt("error",n);break;case"img":case"image":case"link":xt("error",n),xt("load",n);break;case"details":xt("toggle",n);break;case"input":xt("invalid",n),In(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":xt("invalid",n);break;case"textarea":xt("invalid",n),Di(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||p0(n.textContent,a)?(s.popover!=null&&(xt("beforetoggle",n),xt("toggle",n)),s.onScroll!=null&&xt("scroll",n),s.onScrollEnd!=null&&xt("scrollend",n),s.onClick!=null&&(n.onclick=aa),n=!0):n=!1,n||Va(e,!0)}function Jp(e){for(Dn=e.return;Dn;)switch(Dn.tag){case 5:case 31:case 13:bi=!1;return;case 27:case 3:bi=!0;return;default:Dn=Dn.return}}function ss(e){if(e!==Dn)return!1;if(!yt)return Jp(e),yt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Jf(e.type,e.memoizedProps)),a=!a),a&&Qt&&Va(e),Jp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Qt=b0(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Qt=b0(e)}else n===27?(n=Qt,nr(e.type)?(e=id,id=null,Qt=e):Qt=n):Qt=Dn?Ti(e.stateNode.nextSibling):null;return!0}function Ar(){Qt=Dn=null,yt=!1}function Ou(){var e=Ga;return e!==null&&($n===null?$n=e:$n.push.apply($n,e),Ga=null),e}function uo(e){Ga===null?Ga=[e]:Ga.push(e)}var Pu=O(null),Rr=null,la=null;function ka(e,n,a){Me(Pu,n._currentValue),n._currentValue=a}function ca(e){e._currentValue=Pu.current,J(Pu)}function Iu(e,n,a){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===a)break;e=e.return}}function Bu(e,n,a,s){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;e:for(;f!==null;){var R=f;f=u;for(var H=0;H<n.length;H++)if(R.context===n[H]){f.lanes|=a,R=f.alternate,R!==null&&(R.lanes|=a),Iu(f.return,a,e),s||(_=null);break e}f=R.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(r(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),Iu(_,a,e),_=null}else _=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===e){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function os(e,n,a,s){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(r(387));if(_=_.memoizedProps,_!==null){var R=u.type;oi(u.pendingProps.value,_.value)||(e!==null?e.push(R):e=[R])}}else if(u===Ee.current){if(_=u.alternate,_===null)throw Error(r(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Fo):e=[Fo])}u=u.return}e!==null&&Bu(n,e,a,s),n.flags|=262144}function vl(e){for(e=e.firstContext;e!==null;){if(!oi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Cr(e){Rr=e,la=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Nn(e){return $p(Rr,e)}function Sl(e,n){return Rr===null&&Cr(e),$p(e,n)}function $p(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},la===null){if(e===null)throw Error(r(308));la=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else la=la.next=n;return a}var Cv=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,s){e.push(s)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},wv=o.unstable_scheduleCallback,Dv=o.unstable_NormalPriority,pn={$$typeof:P,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Fu(){return{controller:new Cv,data:new Map,refCount:0}}function fo(e){e.refCount--,e.refCount===0&&wv(Dv,function(){e.controller.abort()})}var ho=null,zu=0,ls=0,cs=null;function Nv(e,n){if(ho===null){var a=ho=[];zu=0,ls=kf(),cs={status:"pending",value:void 0,then:function(s){a.push(s)}}}return zu++,n.then(em,em),n}function em(){if(--zu===0&&ho!==null){cs!==null&&(cs.status="fulfilled");var e=ho;ho=null,ls=0,cs=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Uv(e,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var tm=N.S;N.S=function(e,n){Fg=we(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Nv(e,n),tm!==null&&tm(e,n)};var wr=O(null);function Hu(){var e=wr.current;return e!==null?e:Yt.pooledCache}function yl(e,n){n===null?Me(wr,wr.current):Me(wr,n.pool)}function nm(){var e=Hu();return e===null?null:{parent:pn._currentValue,pool:e}}var us=Error(r(460)),Gu=Error(r(474)),Ml=Error(r(542)),bl={then:function(){}};function im(e){return e=e.status,e==="fulfilled"||e==="rejected"}function am(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(aa,aa),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,sm(e),e;default:if(typeof n.status=="string")n.then(aa,aa);else{if(e=Yt,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,sm(e),e}throw Nr=n,us}}function Dr(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Nr=a,us):a}}var Nr=null;function rm(){if(Nr===null)throw Error(r(459));var e=Nr;return Nr=null,e}function sm(e){if(e===us||e===Ml)throw Error(r(483))}var fs=null,po=0;function El(e){var n=po;return po+=1,fs===null&&(fs=[]),am(fs,e,n)}function mo(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Tl(e,n){throw n.$$typeof===g?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function om(e){function n(K,X){if(e){var te=K.deletions;te===null?(K.deletions=[X],K.flags|=16):te.push(X)}}function a(K,X){if(!e)return null;for(;X!==null;)n(K,X),X=X.sibling;return null}function s(K){for(var X=new Map;K!==null;)K.key!==null?X.set(K.key,K):X.set(K.index,K),K=K.sibling;return X}function u(K,X){return K=sa(K,X),K.index=0,K.sibling=null,K}function f(K,X,te){return K.index=te,e?(te=K.alternate,te!==null?(te=te.index,te<X?(K.flags|=67108866,X):te):(K.flags|=67108866,X)):(K.flags|=1048576,X)}function _(K){return e&&K.alternate===null&&(K.flags|=67108866),K}function R(K,X,te,Se){return X===null||X.tag!==6?(X=wu(te,K.mode,Se),X.return=K,X):(X=u(X,te),X.return=K,X)}function H(K,X,te,Se){var Qe=te.type;return Qe===C?ge(K,X,te.props.children,Se,te.key):X!==null&&(X.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===T&&Dr(Qe)===X.type)?(X=u(X,te.props),mo(X,te),X.return=K,X):(X=_l(te.type,te.key,te.props,null,K.mode,Se),mo(X,te),X.return=K,X)}function ne(K,X,te,Se){return X===null||X.tag!==4||X.stateNode.containerInfo!==te.containerInfo||X.stateNode.implementation!==te.implementation?(X=Du(te,K.mode,Se),X.return=K,X):(X=u(X,te.children||[]),X.return=K,X)}function ge(K,X,te,Se,Qe){return X===null||X.tag!==7?(X=Tr(te,K.mode,Se,Qe),X.return=K,X):(X=u(X,te),X.return=K,X)}function ye(K,X,te){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=wu(""+X,K.mode,te),X.return=K,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case M:return te=_l(X.type,X.key,X.props,null,K.mode,te),mo(te,X),te.return=K,te;case E:return X=Du(X,K.mode,te),X.return=K,X;case T:return X=Dr(X),ye(K,X,te)}if(W(X)||Z(X))return X=Tr(X,K.mode,te,null),X.return=K,X;if(typeof X.then=="function")return ye(K,El(X),te);if(X.$$typeof===P)return ye(K,Sl(K,X),te);Tl(K,X)}return null}function se(K,X,te,Se){var Qe=X!==null?X.key:null;if(typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint")return Qe!==null?null:R(K,X,""+te,Se);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case M:return te.key===Qe?H(K,X,te,Se):null;case E:return te.key===Qe?ne(K,X,te,Se):null;case T:return te=Dr(te),se(K,X,te,Se)}if(W(te)||Z(te))return Qe!==null?null:ge(K,X,te,Se,null);if(typeof te.then=="function")return se(K,X,El(te),Se);if(te.$$typeof===P)return se(K,X,Sl(K,te),Se);Tl(K,te)}return null}function le(K,X,te,Se,Qe){if(typeof Se=="string"&&Se!==""||typeof Se=="number"||typeof Se=="bigint")return K=K.get(te)||null,R(X,K,""+Se,Qe);if(typeof Se=="object"&&Se!==null){switch(Se.$$typeof){case M:return K=K.get(Se.key===null?te:Se.key)||null,H(X,K,Se,Qe);case E:return K=K.get(Se.key===null?te:Se.key)||null,ne(X,K,Se,Qe);case T:return Se=Dr(Se),le(K,X,te,Se,Qe)}if(W(Se)||Z(Se))return K=K.get(te)||null,ge(X,K,Se,Qe,null);if(typeof Se.then=="function")return le(K,X,te,El(Se),Qe);if(Se.$$typeof===P)return le(K,X,te,Sl(X,Se),Qe);Tl(X,Se)}return null}function We(K,X,te,Se){for(var Qe=null,Nt=null,qe=X,ft=X=0,St=null;qe!==null&&ft<te.length;ft++){qe.index>ft?(St=qe,qe=null):St=qe.sibling;var Ut=se(K,qe,te[ft],Se);if(Ut===null){qe===null&&(qe=St);break}e&&qe&&Ut.alternate===null&&n(K,qe),X=f(Ut,X,ft),Nt===null?Qe=Ut:Nt.sibling=Ut,Nt=Ut,qe=St}if(ft===te.length)return a(K,qe),yt&&oa(K,ft),Qe;if(qe===null){for(;ft<te.length;ft++)qe=ye(K,te[ft],Se),qe!==null&&(X=f(qe,X,ft),Nt===null?Qe=qe:Nt.sibling=qe,Nt=qe);return yt&&oa(K,ft),Qe}for(qe=s(qe);ft<te.length;ft++)St=le(qe,K,ft,te[ft],Se),St!==null&&(e&&St.alternate!==null&&qe.delete(St.key===null?ft:St.key),X=f(St,X,ft),Nt===null?Qe=St:Nt.sibling=St,Nt=St);return e&&qe.forEach(function(or){return n(K,or)}),yt&&oa(K,ft),Qe}function $e(K,X,te,Se){if(te==null)throw Error(r(151));for(var Qe=null,Nt=null,qe=X,ft=X=0,St=null,Ut=te.next();qe!==null&&!Ut.done;ft++,Ut=te.next()){qe.index>ft?(St=qe,qe=null):St=qe.sibling;var or=se(K,qe,Ut.value,Se);if(or===null){qe===null&&(qe=St);break}e&&qe&&or.alternate===null&&n(K,qe),X=f(or,X,ft),Nt===null?Qe=or:Nt.sibling=or,Nt=or,qe=St}if(Ut.done)return a(K,qe),yt&&oa(K,ft),Qe;if(qe===null){for(;!Ut.done;ft++,Ut=te.next())Ut=ye(K,Ut.value,Se),Ut!==null&&(X=f(Ut,X,ft),Nt===null?Qe=Ut:Nt.sibling=Ut,Nt=Ut);return yt&&oa(K,ft),Qe}for(qe=s(qe);!Ut.done;ft++,Ut=te.next())Ut=le(qe,K,ft,Ut.value,Se),Ut!==null&&(e&&Ut.alternate!==null&&qe.delete(Ut.key===null?ft:Ut.key),X=f(Ut,X,ft),Nt===null?Qe=Ut:Nt.sibling=Ut,Nt=Ut);return e&&qe.forEach(function(kS){return n(K,kS)}),yt&&oa(K,ft),Qe}function jt(K,X,te,Se){if(typeof te=="object"&&te!==null&&te.type===C&&te.key===null&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case M:e:{for(var Qe=te.key;X!==null;){if(X.key===Qe){if(Qe=te.type,Qe===C){if(X.tag===7){a(K,X.sibling),Se=u(X,te.props.children),Se.return=K,K=Se;break e}}else if(X.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===T&&Dr(Qe)===X.type){a(K,X.sibling),Se=u(X,te.props),mo(Se,te),Se.return=K,K=Se;break e}a(K,X);break}else n(K,X);X=X.sibling}te.type===C?(Se=Tr(te.props.children,K.mode,Se,te.key),Se.return=K,K=Se):(Se=_l(te.type,te.key,te.props,null,K.mode,Se),mo(Se,te),Se.return=K,K=Se)}return _(K);case E:e:{for(Qe=te.key;X!==null;){if(X.key===Qe)if(X.tag===4&&X.stateNode.containerInfo===te.containerInfo&&X.stateNode.implementation===te.implementation){a(K,X.sibling),Se=u(X,te.children||[]),Se.return=K,K=Se;break e}else{a(K,X);break}else n(K,X);X=X.sibling}Se=Du(te,K.mode,Se),Se.return=K,K=Se}return _(K);case T:return te=Dr(te),jt(K,X,te,Se)}if(W(te))return We(K,X,te,Se);if(Z(te)){if(Qe=Z(te),typeof Qe!="function")throw Error(r(150));return te=Qe.call(te),$e(K,X,te,Se)}if(typeof te.then=="function")return jt(K,X,El(te),Se);if(te.$$typeof===P)return jt(K,X,Sl(K,te),Se);Tl(K,te)}return typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint"?(te=""+te,X!==null&&X.tag===6?(a(K,X.sibling),Se=u(X,te),Se.return=K,K=Se):(a(K,X),Se=wu(te,K.mode,Se),Se.return=K,K=Se),_(K)):a(K,X)}return function(K,X,te,Se){try{po=0;var Qe=jt(K,X,te,Se);return fs=null,Qe}catch(qe){if(qe===us||qe===Ml)throw qe;var Nt=li(29,qe,null,K.mode);return Nt.lanes=Se,Nt.return=K,Nt}finally{}}}var Ur=om(!0),lm=om(!1),Xa=!1;function Vu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ku(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ja(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Wa(e,n,a){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(Lt&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=gl(e),jp(e,null,a),n}return ml(e,s,n,a),gl(e)}function go(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,Cn(e,a)}}function Xu(e,n){var a=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var ju=!1;function _o(){if(ju){var e=cs;if(e!==null)throw e}}function xo(e,n,a,s){ju=!1;var u=e.updateQueue;Xa=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var H=R,ne=H.next;H.next=null,_===null?f=ne:_.next=ne,_=H;var ge=e.alternate;ge!==null&&(ge=ge.updateQueue,R=ge.lastBaseUpdate,R!==_&&(R===null?ge.firstBaseUpdate=ne:R.next=ne,ge.lastBaseUpdate=H))}if(f!==null){var ye=u.baseState;_=0,ge=ne=H=null,R=f;do{var se=R.lane&-536870913,le=se!==R.lane;if(le?(vt&se)===se:(s&se)===se){se!==0&&se===ls&&(ju=!0),ge!==null&&(ge=ge.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});e:{var We=e,$e=R;se=n;var jt=a;switch($e.tag){case 1:if(We=$e.payload,typeof We=="function"){ye=We.call(jt,ye,se);break e}ye=We;break e;case 3:We.flags=We.flags&-65537|128;case 0:if(We=$e.payload,se=typeof We=="function"?We.call(jt,ye,se):We,se==null)break e;ye=x({},ye,se);break e;case 2:Xa=!0}}se=R.callback,se!==null&&(e.flags|=64,le&&(e.flags|=8192),le=u.callbacks,le===null?u.callbacks=[se]:le.push(se))}else le={lane:se,tag:R.tag,payload:R.payload,callback:R.callback,next:null},ge===null?(ne=ge=le,H=ye):ge=ge.next=le,_|=se;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;le=R,R=le.next,le.next=null,u.lastBaseUpdate=le,u.shared.pending=null}}while(!0);ge===null&&(H=ye),u.baseState=H,u.firstBaseUpdate=ne,u.lastBaseUpdate=ge,f===null&&(u.shared.lanes=0),Qa|=_,e.lanes=_,e.memoizedState=ye}}function cm(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function um(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)cm(a[e],n)}var ds=O(null),Al=O(0);function fm(e,n){e=xa,Me(Al,e),Me(ds,n),xa=e|n.baseLanes}function Wu(){Me(Al,xa),Me(ds,ds.current)}function qu(){xa=Al.current,J(ds),J(Al)}var ci=O(null),Ei=null;function qa(e){var n=e.alternate;Me(un,un.current&1),Me(ci,e),Ei===null&&(n===null||ds.current!==null||n.memoizedState!==null)&&(Ei=e)}function Yu(e){Me(un,un.current),Me(ci,e),Ei===null&&(Ei=e)}function dm(e){e.tag===22?(Me(un,un.current),Me(ci,e),Ei===null&&(Ei=e)):Ya()}function Ya(){Me(un,un.current),Me(ci,ci.current)}function ui(e){J(ci),Ei===e&&(Ei=null),J(un)}var un=O(0);function Rl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||td(a)||nd(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ua=0,ct=null,kt=null,mn=null,Cl=!1,hs=!1,Lr=!1,wl=0,vo=0,ps=null,Lv=0;function rn(){throw Error(r(321))}function Zu(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!oi(e[a],n[a]))return!1;return!0}function Ku(e,n,a,s,u,f){return ua=f,ct=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,N.H=e===null||e.memoizedState===null?Zm:df,Lr=!1,f=a(s,u),Lr=!1,hs&&(f=pm(n,a,s,u)),hm(e),f}function hm(e){N.H=Mo;var n=kt!==null&&kt.next!==null;if(ua=0,mn=kt=ct=null,Cl=!1,vo=0,ps=null,n)throw Error(r(300));e===null||gn||(e=e.dependencies,e!==null&&vl(e)&&(gn=!0))}function pm(e,n,a,s){ct=e;var u=0;do{if(hs&&(ps=null),vo=0,hs=!1,25<=u)throw Error(r(301));if(u+=1,mn=kt=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}N.H=Km,f=n(a,s)}while(hs);return f}function Ov(){var e=N.H,n=e.useState()[0];return n=typeof n.then=="function"?So(n):n,e=e.useState()[0],(kt!==null?kt.memoizedState:null)!==e&&(ct.flags|=1024),n}function Qu(){var e=wl!==0;return wl=0,e}function Ju(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function $u(e){if(Cl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Cl=!1}ua=0,mn=kt=ct=null,hs=!1,vo=wl=0,ps=null}function Xn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?ct.memoizedState=mn=e:mn=mn.next=e,mn}function fn(){if(kt===null){var e=ct.alternate;e=e!==null?e.memoizedState:null}else e=kt.next;var n=mn===null?ct.memoizedState:mn.next;if(n!==null)mn=n,kt=e;else{if(e===null)throw ct.alternate===null?Error(r(467)):Error(r(310));kt=e,e={memoizedState:kt.memoizedState,baseState:kt.baseState,baseQueue:kt.baseQueue,queue:kt.queue,next:null},mn===null?ct.memoizedState=mn=e:mn=mn.next=e}return mn}function Dl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function So(e){var n=vo;return vo+=1,ps===null&&(ps=[]),e=am(ps,e,n),n=ct,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,N.H=n===null||n.memoizedState===null?Zm:df),e}function Nl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return So(e);if(e.$$typeof===P)return Nn(e)}throw Error(r(438,String(e)))}function ef(e){var n=null,a=ct.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ct.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Dl(),ct.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),s=0;s<e;s++)a[s]=Q;return n.index++,a}function fa(e,n){return typeof n=="function"?n(e):n}function Ul(e){var n=fn();return tf(n,kt,e)}function tf(e,n,a){var s=e.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=e.baseQueue,f=s.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,s.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var R=_=null,H=null,ne=n,ge=!1;do{var ye=ne.lane&-536870913;if(ye!==ne.lane?(vt&ye)===ye:(ua&ye)===ye){var se=ne.revertLane;if(se===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null}),ye===ls&&(ge=!0);else if((ua&se)===se){ne=ne.next,se===ls&&(ge=!0);continue}else ye={lane:0,revertLane:ne.revertLane,gesture:null,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},H===null?(R=H=ye,_=f):H=H.next=ye,ct.lanes|=se,Qa|=se;ye=ne.action,Lr&&a(f,ye),f=ne.hasEagerState?ne.eagerState:a(f,ye)}else se={lane:ye,revertLane:ne.revertLane,gesture:ne.gesture,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null},H===null?(R=H=se,_=f):H=H.next=se,ct.lanes|=ye,Qa|=ye;ne=ne.next}while(ne!==null&&ne!==n);if(H===null?_=f:H.next=R,!oi(f,e.memoizedState)&&(gn=!0,ge&&(a=cs,a!==null)))throw a;e.memoizedState=f,e.baseState=_,e.baseQueue=H,s.lastRenderedState=f}return u===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function nf(e){var n=fn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=e(f,_.action),_=_.next;while(_!==u);oi(f,n.memoizedState)||(gn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function mm(e,n,a){var s=ct,u=fn(),f=yt;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var _=!oi((kt||u).memoizedState,a);if(_&&(u.memoizedState=a,gn=!0),u=u.queue,sf(xm.bind(null,s,u,e),[e]),u.getSnapshot!==n||_||mn!==null&&mn.memoizedState.tag&1){if(s.flags|=2048,ms(9,{destroy:void 0},_m.bind(null,s,u,a,n),null),Yt===null)throw Error(r(349));f||(ua&127)!==0||gm(s,n,a)}return a}function gm(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=ct.updateQueue,n===null?(n=Dl(),ct.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function _m(e,n,a,s){n.value=a,n.getSnapshot=s,vm(n)&&Sm(e)}function xm(e,n,a){return a(function(){vm(n)&&Sm(e)})}function vm(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!oi(e,a)}catch{return!0}}function Sm(e){var n=Er(e,2);n!==null&&ei(n,e,2)}function af(e){var n=Xn();if(typeof e=="function"){var a=e;if(e=a(),Lr){Pe(!0);try{a()}finally{Pe(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:e},n}function ym(e,n,a,s){return e.baseState=a,tf(e,kt,typeof s=="function"?s:fa)}function Pv(e,n,a,s,u){if(Pl(e))throw Error(r(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};N.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,Mm(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Mm(e,n){var a=n.action,s=n.payload,u=e.state;if(n.isTransition){var f=N.T,_={};N.T=_;try{var R=a(u,s),H=N.S;H!==null&&H(_,R),bm(e,n,R)}catch(ne){rf(e,n,ne)}finally{f!==null&&_.types!==null&&(f.types=_.types),N.T=f}}else try{f=a(u,s),bm(e,n,f)}catch(ne){rf(e,n,ne)}}function bm(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Em(e,n,s)},function(s){return rf(e,n,s)}):Em(e,n,a)}function Em(e,n,a){n.status="fulfilled",n.value=a,Tm(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Mm(e,a)))}function rf(e,n,a){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Tm(n),n=n.next;while(n!==s)}e.action=null}function Tm(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Am(e,n){return n}function Rm(e,n){if(yt){var a=Yt.formState;if(a!==null){e:{var s=ct;if(yt){if(Qt){t:{for(var u=Qt,f=bi;u.nodeType!==8;){if(!f){u=null;break t}if(u=Ti(u.nextSibling),u===null){u=null;break t}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Qt=Ti(u.nextSibling),s=u.data==="F!";break e}}Va(s)}s=!1}s&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Am,lastRenderedState:n},a.queue=s,a=Wm.bind(null,ct,s),s.dispatch=a,s=af(!1),f=ff.bind(null,ct,!1,s.queue),s=Xn(),u={state:n,dispatch:null,action:e,pending:null},s.queue=u,a=Pv.bind(null,ct,u,f,a),u.dispatch=a,s.memoizedState=e,[n,a,!1]}function Cm(e){var n=fn();return wm(n,kt,e)}function wm(e,n,a){if(n=tf(e,n,Am)[0],e=Ul(fa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=So(n)}catch(_){throw _===us?Ml:_}else s=n;n=fn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(ct.flags|=2048,ms(9,{destroy:void 0},Iv.bind(null,u,a),null)),[s,f,e]}function Iv(e,n){e.action=n}function Dm(e){var n=fn(),a=kt;if(a!==null)return wm(n,a,e);fn(),n=n.memoizedState,a=fn();var s=a.queue.dispatch;return a.memoizedState=e,[n,s,!1]}function ms(e,n,a,s){return e={tag:e,create:a,deps:s,inst:n,next:null},n=ct.updateQueue,n===null&&(n=Dl(),ct.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(s=a.next,a.next=e,e.next=s,n.lastEffect=e),e}function Nm(){return fn().memoizedState}function Ll(e,n,a,s){var u=Xn();ct.flags|=e,u.memoizedState=ms(1|n,{destroy:void 0},a,s===void 0?null:s)}function Ol(e,n,a,s){var u=fn();s=s===void 0?null:s;var f=u.memoizedState.inst;kt!==null&&s!==null&&Zu(s,kt.memoizedState.deps)?u.memoizedState=ms(n,f,a,s):(ct.flags|=e,u.memoizedState=ms(1|n,f,a,s))}function Um(e,n){Ll(8390656,8,e,n)}function sf(e,n){Ol(2048,8,e,n)}function Bv(e){ct.flags|=4;var n=ct.updateQueue;if(n===null)n=Dl(),ct.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Lm(e){var n=fn().memoizedState;return Bv({ref:n,nextImpl:e}),function(){if((Lt&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Om(e,n){return Ol(4,2,e,n)}function Pm(e,n){return Ol(4,4,e,n)}function Im(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Bm(e,n,a){a=a!=null?a.concat([e]):null,Ol(4,4,Im.bind(null,n,e),a)}function of(){}function Fm(e,n){var a=fn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Zu(n,s[1])?s[0]:(a.memoizedState=[e,n],e)}function zm(e,n){var a=fn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Zu(n,s[1]))return s[0];if(s=e(),Lr){Pe(!0);try{e()}finally{Pe(!1)}}return a.memoizedState=[s,n],s}function lf(e,n,a){return a===void 0||(ua&1073741824)!==0&&(vt&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Hg(),ct.lanes|=e,Qa|=e,a)}function Hm(e,n,a,s){return oi(a,n)?a:ds.current!==null?(e=lf(e,a,s),oi(e,n)||(gn=!0),e):(ua&42)===0||(ua&1073741824)!==0&&(vt&261930)===0?(gn=!0,e.memoizedState=a):(e=Hg(),ct.lanes|=e,Qa|=e,n)}function Gm(e,n,a,s,u){var f=B.p;B.p=f!==0&&8>f?f:8;var _=N.T,R={};N.T=R,ff(e,!1,n,a);try{var H=u(),ne=N.S;if(ne!==null&&ne(R,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var ge=Uv(H,s);yo(e,n,ge,hi(e))}else yo(e,n,s,hi(e))}catch(ye){yo(e,n,{then:function(){},status:"rejected",reason:ye},hi())}finally{B.p=f,_!==null&&R.types!==null&&(_.types=R.types),N.T=_}}function Fv(){}function cf(e,n,a,s){if(e.tag!==5)throw Error(r(476));var u=Vm(e).queue;Gm(e,u,n,Y,a===null?Fv:function(){return km(e),a(s)})}function Vm(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Y,baseState:Y,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:Y},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function km(e){var n=Vm(e);n.next===null&&(n=e.alternate.memoizedState),yo(e,n.next.queue,{},hi())}function uf(){return Nn(Fo)}function Xm(){return fn().memoizedState}function jm(){return fn().memoizedState}function zv(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=hi();e=ja(a);var s=Wa(n,e,a);s!==null&&(ei(s,n,a),go(s,n,a)),n={cache:Fu()},e.payload=n;return}n=n.return}}function Hv(e,n,a){var s=hi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Pl(e)?qm(n,a):(a=Ru(e,n,a,s),a!==null&&(ei(a,e,s),Ym(a,n,s)))}function Wm(e,n,a){var s=hi();yo(e,n,a,s)}function yo(e,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Pl(e))qm(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,R=f(_,a);if(u.hasEagerState=!0,u.eagerState=R,oi(R,_))return ml(e,n,u,0),Yt===null&&pl(),!1}catch{}finally{}if(a=Ru(e,n,u,s),a!==null)return ei(a,e,s),Ym(a,n,s),!0}return!1}function ff(e,n,a,s){if(s={lane:2,revertLane:kf(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Pl(e)){if(n)throw Error(r(479))}else n=Ru(e,a,s,2),n!==null&&ei(n,e,2)}function Pl(e){var n=e.alternate;return e===ct||n!==null&&n===ct}function qm(e,n){hs=Cl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Ym(e,n,a){if((a&4194048)!==0){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,Cn(e,a)}}var Mo={readContext:Nn,use:Nl,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn};Mo.useEffectEvent=rn;var Zm={readContext:Nn,use:Nl,useCallback:function(e,n){return Xn().memoizedState=[e,n===void 0?null:n],e},useContext:Nn,useEffect:Um,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Ll(4194308,4,Im.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Ll(4194308,4,e,n)},useInsertionEffect:function(e,n){Ll(4,2,e,n)},useMemo:function(e,n){var a=Xn();n=n===void 0?null:n;var s=e();if(Lr){Pe(!0);try{e()}finally{Pe(!1)}}return a.memoizedState=[s,n],s},useReducer:function(e,n,a){var s=Xn();if(a!==void 0){var u=a(n);if(Lr){Pe(!0);try{a(n)}finally{Pe(!1)}}}else u=n;return s.memoizedState=s.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},s.queue=e,e=e.dispatch=Hv.bind(null,ct,e),[s.memoizedState,e]},useRef:function(e){var n=Xn();return e={current:e},n.memoizedState=e},useState:function(e){e=af(e);var n=e.queue,a=Wm.bind(null,ct,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:of,useDeferredValue:function(e,n){var a=Xn();return lf(a,e,n)},useTransition:function(){var e=af(!1);return e=Gm.bind(null,ct,e.queue,!0,!1),Xn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var s=ct,u=Xn();if(yt){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Yt===null)throw Error(r(349));(vt&127)!==0||gm(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Um(xm.bind(null,s,f,e),[e]),s.flags|=2048,ms(9,{destroy:void 0},_m.bind(null,s,f,a,n),null),a},useId:function(){var e=Xn(),n=Yt.identifierPrefix;if(yt){var a=ki,s=Vi;a=(s&~(1<<32-Ue(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=wl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Lv++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:uf,useFormState:Rm,useActionState:Rm,useOptimistic:function(e){var n=Xn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ff.bind(null,ct,!0,a),a.dispatch=n,[e,n]},useMemoCache:ef,useCacheRefresh:function(){return Xn().memoizedState=zv.bind(null,ct)},useEffectEvent:function(e){var n=Xn(),a={impl:e};return n.memoizedState=a,function(){if((Lt&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},df={readContext:Nn,use:Nl,useCallback:Fm,useContext:Nn,useEffect:sf,useImperativeHandle:Bm,useInsertionEffect:Om,useLayoutEffect:Pm,useMemo:zm,useReducer:Ul,useRef:Nm,useState:function(){return Ul(fa)},useDebugValue:of,useDeferredValue:function(e,n){var a=fn();return Hm(a,kt.memoizedState,e,n)},useTransition:function(){var e=Ul(fa)[0],n=fn().memoizedState;return[typeof e=="boolean"?e:So(e),n]},useSyncExternalStore:mm,useId:Xm,useHostTransitionStatus:uf,useFormState:Cm,useActionState:Cm,useOptimistic:function(e,n){var a=fn();return ym(a,kt,e,n)},useMemoCache:ef,useCacheRefresh:jm};df.useEffectEvent=Lm;var Km={readContext:Nn,use:Nl,useCallback:Fm,useContext:Nn,useEffect:sf,useImperativeHandle:Bm,useInsertionEffect:Om,useLayoutEffect:Pm,useMemo:zm,useReducer:nf,useRef:Nm,useState:function(){return nf(fa)},useDebugValue:of,useDeferredValue:function(e,n){var a=fn();return kt===null?lf(a,e,n):Hm(a,kt.memoizedState,e,n)},useTransition:function(){var e=nf(fa)[0],n=fn().memoizedState;return[typeof e=="boolean"?e:So(e),n]},useSyncExternalStore:mm,useId:Xm,useHostTransitionStatus:uf,useFormState:Dm,useActionState:Dm,useOptimistic:function(e,n){var a=fn();return kt!==null?ym(a,kt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:ef,useCacheRefresh:jm};Km.useEffectEvent=Lm;function hf(e,n,a,s){n=e.memoizedState,a=a(s,n),a=a==null?n:x({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var pf={enqueueSetState:function(e,n,a){e=e._reactInternals;var s=hi(),u=ja(s);u.payload=n,a!=null&&(u.callback=a),n=Wa(e,u,s),n!==null&&(ei(n,e,s),go(n,e,s))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var s=hi(),u=ja(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Wa(e,u,s),n!==null&&(ei(n,e,s),go(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=hi(),s=ja(a);s.tag=2,n!=null&&(s.callback=n),n=Wa(e,s,a),n!==null&&(ei(n,e,a),go(n,e,a))}};function Qm(e,n,a,s,u,f,_){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,f,_):n.prototype&&n.prototype.isPureReactComponent?!oo(a,s)||!oo(u,f):!0}function Jm(e,n,a,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==e&&pf.enqueueReplaceState(n,n.state,null)}function Or(e,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(e=e.defaultProps){a===n&&(a=x({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function $m(e){hl(e)}function eg(e){console.error(e)}function tg(e){hl(e)}function Il(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function ng(e,n,a){try{var s=e.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function mf(e,n,a){return a=ja(a),a.tag=3,a.payload={element:null},a.callback=function(){Il(e,n)},a}function ig(e){return e=ja(e),e.tag=3,e}function ag(e,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;e.payload=function(){return u(f)},e.callback=function(){ng(n,a,s)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(e.callback=function(){ng(n,a,s),typeof u!="function"&&(Ja===null?Ja=new Set([this]):Ja.add(this));var R=s.stack;this.componentDidCatch(s.value,{componentStack:R!==null?R:""})})}function Gv(e,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&os(n,a,u,!0),a=ci.current,a!==null){switch(a.tag){case 31:case 13:return Ei===null?Yl():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===bl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Hf(e,s,u)),!1;case 22:return a.flags|=65536,s===bl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Hf(e,s,u)),!1}throw Error(r(435,a.tag))}return Hf(e,s,u),Yl(),!1}if(yt)return n=ci.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==Lu&&(e=Error(r(422),{cause:s}),uo(Si(e,a)))):(s!==Lu&&(n=Error(r(423),{cause:s}),uo(Si(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,s=Si(s,a),u=mf(e.stateNode,s,u),Xu(e,u),sn!==4&&(sn=2)),!1;var f=Error(r(520),{cause:s});if(f=Si(f,a),Do===null?Do=[f]:Do.push(f),sn!==4&&(sn=2),n===null)return!0;s=Si(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=mf(a.stateNode,s,e),Xu(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ja===null||!Ja.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=ig(u),ag(u,e,a,s),Xu(a,u),!1}a=a.return}while(a!==null);return!1}var gf=Error(r(461)),gn=!1;function Un(e,n,a,s){n.child=e===null?lm(n,null,a,s):Ur(n,e.child,a,s)}function rg(e,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var _={};for(var R in s)R!=="ref"&&(_[R]=s[R])}else _=s;return Cr(n),s=Ku(e,n,a,_,f,u),R=Qu(),e!==null&&!gn?(Ju(e,n,u),da(e,n,u)):(yt&&R&&Nu(n),n.flags|=1,Un(e,n,s,u),n.child)}function sg(e,n,a,s,u){if(e===null){var f=a.type;return typeof f=="function"&&!Cu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,og(e,n,f,s,u)):(e=_l(a.type,null,s,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Ef(e,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:oo,a(_,s)&&e.ref===n.ref)return da(e,n,u)}return n.flags|=1,e=sa(f,s),e.ref=n.ref,e.return=n,n.child=e}function og(e,n,a,s,u){if(e!==null){var f=e.memoizedProps;if(oo(f,s)&&e.ref===n.ref)if(gn=!1,n.pendingProps=s=f,Ef(e,u))(e.flags&131072)!==0&&(gn=!0);else return n.lanes=e.lanes,da(e,n,u)}return _f(e,n,a,s,u)}function lg(e,n,a,s){var u=s.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(s=n.child=e.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return cg(e,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&yl(n,f!==null?f.cachePool:null),f!==null?fm(n,f):Wu(),dm(n);else return s=n.lanes=536870912,cg(e,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(yl(n,f.cachePool),fm(n,f),Ya(),n.memoizedState=null):(e!==null&&yl(n,null),Wu(),Ya());return Un(e,n,u,a),n.child}function bo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function cg(e,n,a,s,u){var f=Hu();return f=f===null?null:{parent:pn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&yl(n,null),Wu(),dm(n),e!==null&&os(e,n,s,!0),n.childLanes=u,null}function Bl(e,n){return n=zl({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function ug(e,n,a){return Ur(n,e.child,null,a),e=Bl(n,n.pendingProps),e.flags|=2,ui(n),n.memoizedState=null,e}function Vv(e,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(yt){if(s.mode==="hidden")return e=Bl(n,s),n.lanes=536870912,bo(null,e);if(Yu(n),(e=Qt)?(e=M0(e,bi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ha!==null?{id:Vi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=qp(e),a.return=n,n.child=a,Dn=n,Qt=null)):e=null,e===null)throw Va(n);return n.lanes=536870912,null}return Bl(n,s)}var f=e.memoizedState;if(f!==null){var _=f.dehydrated;if(Yu(n),u)if(n.flags&256)n.flags&=-257,n=ug(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(gn||os(e,n,a,!1),u=(a&e.childLanes)!==0,gn||u){if(s=Yt,s!==null&&(_=Pn(s,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Er(e,_),ei(s,e,_),gf;Yl(),n=ug(e,n,a)}else e=f.treeContext,Qt=Ti(_.nextSibling),Dn=n,yt=!0,Ga=null,bi=!1,e!==null&&Kp(n,e),n=Bl(n,s),n.flags|=4096;return n}return e=sa(e.child,{mode:s.mode,children:s.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Fl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function _f(e,n,a,s,u){return Cr(n),a=Ku(e,n,a,s,void 0,u),s=Qu(),e!==null&&!gn?(Ju(e,n,u),da(e,n,u)):(yt&&s&&Nu(n),n.flags|=1,Un(e,n,a,u),n.child)}function fg(e,n,a,s,u,f){return Cr(n),n.updateQueue=null,a=pm(n,s,a,u),hm(e),s=Qu(),e!==null&&!gn?(Ju(e,n,f),da(e,n,f)):(yt&&s&&Nu(n),n.flags|=1,Un(e,n,a,f),n.child)}function dg(e,n,a,s,u){if(Cr(n),n.stateNode===null){var f=is,_=a.contextType;typeof _=="object"&&_!==null&&(f=Nn(_)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=pf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},Vu(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Nn(_):is,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(hf(n,a,_,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&pf.enqueueReplaceState(f,f.state,null),xo(n,s,f,u),_o(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(e===null){f=n.stateNode;var R=n.memoizedProps,H=Or(a,R);f.props=H;var ne=f.context,ge=a.contextType;_=is,typeof ge=="object"&&ge!==null&&(_=Nn(ge));var ye=a.getDerivedStateFromProps;ge=typeof ye=="function"||typeof f.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,ge||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(R||ne!==_)&&Jm(n,f,s,_),Xa=!1;var se=n.memoizedState;f.state=se,xo(n,s,f,u),_o(),ne=n.memoizedState,R||se!==ne||Xa?(typeof ye=="function"&&(hf(n,a,ye,s),ne=n.memoizedState),(H=Xa||Qm(n,a,H,s,se,ne,_))?(ge||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=ne),f.props=s,f.state=ne,f.context=_,s=H):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,ku(e,n),_=n.memoizedProps,ge=Or(a,_),f.props=ge,ye=n.pendingProps,se=f.context,ne=a.contextType,H=is,typeof ne=="object"&&ne!==null&&(H=Nn(ne)),R=a.getDerivedStateFromProps,(ne=typeof R=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==ye||se!==H)&&Jm(n,f,s,H),Xa=!1,se=n.memoizedState,f.state=se,xo(n,s,f,u),_o();var le=n.memoizedState;_!==ye||se!==le||Xa||e!==null&&e.dependencies!==null&&vl(e.dependencies)?(typeof R=="function"&&(hf(n,a,R,s),le=n.memoizedState),(ge=Xa||Qm(n,a,ge,s,se,le,H)||e!==null&&e.dependencies!==null&&vl(e.dependencies))?(ne||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,le,H),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,le,H)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&se===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&se===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=le),f.props=s,f.state=le,f.context=H,s=ge):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&se===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&se===e.memoizedState||(n.flags|=1024),s=!1)}return f=s,Fl(e,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&s?(n.child=Ur(n,e.child,null,u),n.child=Ur(n,null,a,u)):Un(e,n,a,u),n.memoizedState=f.state,e=n.child):e=da(e,n,u),e}function hg(e,n,a,s){return Ar(),n.flags|=256,Un(e,n,a,s),n.child}var xf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function vf(e){return{baseLanes:e,cachePool:nm()}}function Sf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=di),e}function pg(e,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=e!==null&&e.memoizedState===null?!1:(un.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,e===null){if(yt){if(u?qa(n):Ya(),(e=Qt)?(e=M0(e,bi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ha!==null?{id:Vi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=qp(e),a.return=n,n.child=a,Dn=n,Qt=null)):e=null,e===null)throw Va(n);return nd(e)?n.lanes=32:n.lanes=536870912,null}var R=s.children;return s=s.fallback,u?(Ya(),u=n.mode,R=zl({mode:"hidden",children:R},u),s=Tr(s,u,a,null),R.return=n,s.return=n,R.sibling=s,n.child=R,s=n.child,s.memoizedState=vf(a),s.childLanes=Sf(e,_,a),n.memoizedState=xf,bo(null,s)):(qa(n),yf(n,R))}var H=e.memoizedState;if(H!==null&&(R=H.dehydrated,R!==null)){if(f)n.flags&256?(qa(n),n.flags&=-257,n=Mf(e,n,a)):n.memoizedState!==null?(Ya(),n.child=e.child,n.flags|=128,n=null):(Ya(),R=s.fallback,u=n.mode,s=zl({mode:"visible",children:s.children},u),R=Tr(R,u,a,null),R.flags|=2,s.return=n,R.return=n,s.sibling=R,n.child=s,Ur(n,e.child,null,a),s=n.child,s.memoizedState=vf(a),s.childLanes=Sf(e,_,a),n.memoizedState=xf,n=bo(null,s));else if(qa(n),nd(R)){if(_=R.nextSibling&&R.nextSibling.dataset,_)var ne=_.dgst;_=ne,s=Error(r(419)),s.stack="",s.digest=_,uo({value:s,source:null,stack:null}),n=Mf(e,n,a)}else if(gn||os(e,n,a,!1),_=(a&e.childLanes)!==0,gn||_){if(_=Yt,_!==null&&(s=Pn(_,a),s!==0&&s!==H.retryLane))throw H.retryLane=s,Er(e,s),ei(_,e,s),gf;td(R)||Yl(),n=Mf(e,n,a)}else td(R)?(n.flags|=192,n.child=e.child,n=null):(e=H.treeContext,Qt=Ti(R.nextSibling),Dn=n,yt=!0,Ga=null,bi=!1,e!==null&&Kp(n,e),n=yf(n,s.children),n.flags|=4096);return n}return u?(Ya(),R=s.fallback,u=n.mode,H=e.child,ne=H.sibling,s=sa(H,{mode:"hidden",children:s.children}),s.subtreeFlags=H.subtreeFlags&65011712,ne!==null?R=sa(ne,R):(R=Tr(R,u,a,null),R.flags|=2),R.return=n,s.return=n,s.sibling=R,n.child=s,bo(null,s),s=n.child,R=e.child.memoizedState,R===null?R=vf(a):(u=R.cachePool,u!==null?(H=pn._currentValue,u=u.parent!==H?{parent:H,pool:H}:u):u=nm(),R={baseLanes:R.baseLanes|a,cachePool:u}),s.memoizedState=R,s.childLanes=Sf(e,_,a),n.memoizedState=xf,bo(e.child,s)):(qa(n),a=e.child,e=a.sibling,a=sa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,e!==null&&(_=n.deletions,_===null?(n.deletions=[e],n.flags|=16):_.push(e)),n.child=a,n.memoizedState=null,a)}function yf(e,n){return n=zl({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function zl(e,n){return e=li(22,e,null,n),e.lanes=0,e}function Mf(e,n,a){return Ur(n,e.child,null,a),e=yf(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function mg(e,n,a){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),Iu(e.return,n,a)}function bf(e,n,a,s,u,f){var _=e.memoizedState;_===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=s,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function gg(e,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var _=un.current,R=(_&2)!==0;if(R?(_=_&1|2,n.flags|=128):_&=1,Me(un,_),Un(e,n,s,a),s=yt?co:0,!R&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&mg(e,a,n);else if(e.tag===19)mg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&Rl(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),bf(n,!1,u,a,f,s);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Rl(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}bf(n,!0,a,null,f,s);break;case"together":bf(n,!1,null,null,void 0,s);break;default:n.memoizedState=null}return n.child}function da(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Qa|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(os(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=sa(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=sa(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Ef(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&vl(e)))}function kv(e,n,a){switch(n.tag){case 3:Ae(n,n.stateNode.containerInfo),ka(n,pn,e.memoizedState.cache),Ar();break;case 27:case 5:Je(n);break;case 4:Ae(n,n.stateNode.containerInfo);break;case 10:ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Yu(n),null;break;case 13:var s=n.memoizedState;if(s!==null)return s.dehydrated!==null?(qa(n),n.flags|=128,null):(a&n.child.childLanes)!==0?pg(e,n,a):(qa(n),e=da(e,n,a),e!==null?e.sibling:null);qa(n);break;case 19:var u=(e.flags&128)!==0;if(s=(a&n.childLanes)!==0,s||(os(e,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return gg(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Me(un,un.current),s)break;return null;case 22:return n.lanes=0,lg(e,n,a,n.pendingProps);case 24:ka(n,pn,e.memoizedState.cache)}return da(e,n,a)}function _g(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)gn=!0;else{if(!Ef(e,a)&&(n.flags&128)===0)return gn=!1,kv(e,n,a);gn=(e.flags&131072)!==0}else gn=!1,yt&&(n.flags&1048576)!==0&&Zp(n,co,n.index);switch(n.lanes=0,n.tag){case 16:e:{var s=n.pendingProps;if(e=Dr(n.elementType),n.type=e,typeof e=="function")Cu(e)?(s=Or(e,s),n.tag=1,n=dg(null,n,e,s,a)):(n.tag=0,n=_f(null,n,e,s,a));else{if(e!=null){var u=e.$$typeof;if(u===L){n.tag=11,n=rg(null,n,e,s,a);break e}else if(u===z){n.tag=14,n=sg(null,n,e,s,a);break e}}throw n=_e(e)||e,Error(r(306,n,""))}}return n;case 0:return _f(e,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Or(s,n.pendingProps),dg(e,n,s,u,a);case 3:e:{if(Ae(n,n.stateNode.containerInfo),e===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,ku(e,n),xo(n,s,null,a);var _=n.memoizedState;if(s=_.cache,ka(n,pn,s),s!==f.cache&&Bu(n,[pn],a,!0),_o(),s=_.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=hg(e,n,s,a);break e}else if(s!==u){u=Si(Error(r(424)),n),uo(u),n=hg(e,n,s,a);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Qt=Ti(e.firstChild),Dn=n,yt=!0,Ga=null,bi=!0,a=lm(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Ar(),s===u){n=da(e,n,a);break e}Un(e,n,s,a)}n=n.child}return n;case 26:return Fl(e,n),e===null?(a=C0(n.type,null,n.pendingProps,null))?n.memoizedState=a:yt||(a=n.type,e=n.pendingProps,s=tc(oe.current).createElement(a),s[cn]=n,s[wn]=e,Ln(s,a,e),hn(s),n.stateNode=s):n.memoizedState=C0(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Je(n),e===null&&yt&&(s=n.stateNode=T0(n.type,n.pendingProps,oe.current),Dn=n,bi=!0,u=Qt,nr(n.type)?(id=u,Qt=Ti(s.firstChild)):Qt=u),Un(e,n,n.pendingProps.children,a),Fl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&yt&&((u=s=Qt)&&(s=vS(s,n.type,n.pendingProps,bi),s!==null?(n.stateNode=s,Dn=n,Qt=Ti(s.firstChild),bi=!1,u=!0):u=!1),u||Va(n)),Je(n),u=n.type,f=n.pendingProps,_=e!==null?e.memoizedProps:null,s=f.children,Jf(u,f)?s=null:_!==null&&Jf(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Ku(e,n,Ov,null,null,a),Fo._currentValue=u),Fl(e,n),Un(e,n,s,a),n.child;case 6:return e===null&&yt&&((e=a=Qt)&&(a=SS(a,n.pendingProps,bi),a!==null?(n.stateNode=a,Dn=n,Qt=null,e=!0):e=!1),e||Va(n)),null;case 13:return pg(e,n,a);case 4:return Ae(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=Ur(n,null,s,a):Un(e,n,s,a),n.child;case 11:return rg(e,n,n.type,n.pendingProps,a);case 7:return Un(e,n,n.pendingProps,a),n.child;case 8:return Un(e,n,n.pendingProps.children,a),n.child;case 12:return Un(e,n,n.pendingProps.children,a),n.child;case 10:return s=n.pendingProps,ka(n,n.type,s.value),Un(e,n,s.children,a),n.child;case 9:return u=n.type._context,s=n.pendingProps.children,Cr(n),u=Nn(u),s=s(u),n.flags|=1,Un(e,n,s,a),n.child;case 14:return sg(e,n,n.type,n.pendingProps,a);case 15:return og(e,n,n.type,n.pendingProps,a);case 19:return gg(e,n,a);case 31:return Vv(e,n,a);case 22:return lg(e,n,a,n.pendingProps);case 24:return Cr(n),s=Nn(pn),e===null?(u=Hu(),u===null&&(u=Yt,f=Fu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},Vu(n),ka(n,pn,u)):((e.lanes&a)!==0&&(ku(e,n),xo(n,null,null,a),_o()),u=e.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ka(n,pn,s)):(s=f.cache,ka(n,pn,s),s!==u.cache&&Bu(n,[pn],a,!0))),Un(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ha(e){e.flags|=4}function Tf(e,n,a,s,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Xg())e.flags|=8192;else throw Nr=bl,Gu}else e.flags&=-16777217}function xg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!L0(n))if(Xg())e.flags|=8192;else throw Nr=bl,Gu}function Hl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?pe():536870912,e.lanes|=n,vs|=n)}function Eo(e,n){if(!yt)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null}}function Jt(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,s=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&65011712,s|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=s,e.childLanes=a,n}function Xv(e,n,a){var s=n.pendingProps;switch(Uu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Jt(n),null;case 1:return Jt(n),null;case 3:return a=n.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ca(pn),ze(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(ss(n)?ha(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ou())),Jt(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(ha(n),f!==null?(Jt(n),xg(n,f)):(Jt(n),Tf(n,u,null,s,a))):f?f!==e.memoizedState?(ha(n),Jt(n),xg(n,f)):(Jt(n),n.flags&=-16777217):(e=e.memoizedProps,e!==s&&ha(n),Jt(n),Tf(n,u,e,s,a)),null;case 27:if(Ze(n),a=oe.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&ha(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Jt(n),null}e=Ce.current,ss(n)?Qp(n):(e=T0(u,s,a),n.stateNode=e,ha(n))}return Jt(n),null;case 5:if(Ze(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&ha(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Jt(n),null}if(f=Ce.current,ss(n))Qp(n);else{var _=tc(oe.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?_.createElement("select",{is:s.is}):_.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?_.createElement(u,{is:s.is}):_.createElement(u)}}f[cn]=n,f[wn]=s;e:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break e;for(;_.sibling===null;){if(_.return===null||_.return===n)break e;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;e:switch(Ln(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&ha(n)}}return Jt(n),Tf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==s&&ha(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(e=oe.current,ss(n)){if(e=n.stateNode,a=n.memoizedProps,s=null,u=Dn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}e[cn]=n,e=!!(e.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||p0(e.nodeValue,a)),e||Va(n,!0)}else e=tc(e).createTextNode(s),e[cn]=n,n.stateNode=e}return Jt(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(s=ss(n),a!==null){if(e===null){if(!s)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[cn]=n}else Ar(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Jt(n),e=!1}else a=Ou(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(ui(n),n):(ui(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Jt(n),null;case 13:if(s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=ss(n),s!==null&&s.dehydrated!==null){if(e===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[cn]=n}else Ar(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Jt(n),u=!1}else u=Ou(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ui(n),n):(ui(n),null)}return ui(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,e=e!==null&&e.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Hl(n,n.updateQueue),Jt(n),null);case 4:return ze(),e===null&&qf(n.stateNode.containerInfo),Jt(n),null;case 10:return ca(n.type),Jt(n),null;case 19:if(J(un),s=n.memoizedState,s===null)return Jt(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)Eo(s,!1);else{if(sn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Rl(e),f!==null){for(n.flags|=128,Eo(s,!1),e=f.updateQueue,n.updateQueue=e,Hl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Wp(a,e),a=a.sibling;return Me(un,un.current&1|2),yt&&oa(n,s.treeForkCount),n.child}e=e.sibling}s.tail!==null&&we()>jl&&(n.flags|=128,u=!0,Eo(s,!1),n.lanes=4194304)}else{if(!u)if(e=Rl(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Hl(n,e),Eo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!f.alternate&&!yt)return Jt(n),null}else 2*we()-s.renderingStartTime>jl&&a!==536870912&&(n.flags|=128,u=!0,Eo(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(e=s.last,e!==null?e.sibling=f:n.child=f,s.last=f)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=we(),e.sibling=null,a=un.current,Me(un,u?a&1|2:a&1),yt&&oa(n,s.treeForkCount),e):(Jt(n),null);case 22:case 23:return ui(n),qu(),s=n.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Jt(n),n.subtreeFlags&6&&(n.flags|=8192)):Jt(n),a=n.updateQueue,a!==null&&Hl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),e!==null&&J(wr),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ca(pn),Jt(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function jv(e,n){switch(Uu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ca(pn),ze(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Ze(n),null;case 31:if(n.memoizedState!==null){if(ui(n),n.alternate===null)throw Error(r(340));Ar()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(ui(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ar()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return J(un),null;case 4:return ze(),null;case 10:return ca(n.type),null;case 22:case 23:return ui(n),qu(),e!==null&&J(wr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ca(pn),null;case 25:return null;default:return null}}function vg(e,n){switch(Uu(n),n.tag){case 3:ca(pn),ze();break;case 26:case 27:case 5:Ze(n);break;case 4:ze();break;case 31:n.memoizedState!==null&&ui(n);break;case 13:ui(n);break;case 19:J(un);break;case 10:ca(n.type);break;case 22:case 23:ui(n),qu(),e!==null&&J(wr);break;case 24:ca(pn)}}function To(e,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&e)===e){s=void 0;var f=a.create,_=a.inst;s=f(),_.destroy=s}a=a.next}while(a!==u)}}catch(R){Gt(n,n.return,R)}}function Za(e,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&e)===e){var _=s.inst,R=_.destroy;if(R!==void 0){_.destroy=void 0,u=n;var H=a,ne=R;try{ne()}catch(ge){Gt(u,H,ge)}}}s=s.next}while(s!==f)}}catch(ge){Gt(n,n.return,ge)}}function Sg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{um(n,a)}catch(s){Gt(e,e.return,s)}}}function yg(e,n,a){a.props=Or(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(s){Gt(e,n,s)}}function Ao(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:s=e.stateNode;break;default:s=e.stateNode}typeof a=="function"?e.refCleanup=a(s):a.current=s}}catch(u){Gt(e,n,u)}}function Xi(e,n){var a=e.ref,s=e.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Gt(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Gt(e,n,u)}else a.current=null}function Mg(e){var n=e.type,a=e.memoizedProps,s=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break e;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Gt(e,e.return,u)}}function Af(e,n,a){try{var s=e.stateNode;hS(s,e.type,a,n),s[wn]=n}catch(u){Gt(e,e.return,u)}}function bg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&nr(e.type)||e.tag===4}function Rf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||bg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&nr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Cf(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=aa));else if(s!==4&&(s===27&&nr(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(Cf(e,n,a),e=e.sibling;e!==null;)Cf(e,n,a),e=e.sibling}function Gl(e,n,a){var s=e.tag;if(s===5||s===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(s!==4&&(s===27&&nr(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Gl(e,n,a),e=e.sibling;e!==null;)Gl(e,n,a),e=e.sibling}function Eg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var s=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Ln(n,s,a),n[cn]=e,n[wn]=a}catch(f){Gt(e,e.return,f)}}var pa=!1,_n=!1,wf=!1,Tg=typeof WeakSet=="function"?WeakSet:Set,Tn=null;function Wv(e,n){if(e=e.containerInfo,Kf=lc,e=Bp(e),yu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var s=a.getSelection&&a.getSelection();if(s&&s.rangeCount!==0){a=s.anchorNode;var u=s.anchorOffset,f=s.focusNode;s=s.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var _=0,R=-1,H=-1,ne=0,ge=0,ye=e,se=null;t:for(;;){for(var le;ye!==a||u!==0&&ye.nodeType!==3||(R=_+u),ye!==f||s!==0&&ye.nodeType!==3||(H=_+s),ye.nodeType===3&&(_+=ye.nodeValue.length),(le=ye.firstChild)!==null;)se=ye,ye=le;for(;;){if(ye===e)break t;if(se===a&&++ne===u&&(R=_),se===f&&++ge===s&&(H=_),(le=ye.nextSibling)!==null)break;ye=se,se=ye.parentNode}ye=le}a=R===-1||H===-1?null:{start:R,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(Qf={focusedElem:e,selectionRange:a},lc=!1,Tn=n;Tn!==null;)if(n=Tn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,Tn=e;else for(;Tn!==null;){switch(n=Tn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,s=a.stateNode;try{var We=Or(a.type,u);e=s.getSnapshotBeforeUpdate(We,f),s.__reactInternalSnapshotBeforeUpdate=e}catch($e){Gt(a,a.return,$e)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)ed(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":ed(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(r(163))}if(e=n.sibling,e!==null){e.return=n.return,Tn=e;break}Tn=n.return}}function Ag(e,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:ga(e,a),s&4&&To(5,a);break;case 1:if(ga(e,a),s&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(_){Gt(a,a.return,_)}else{var u=Or(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(_){Gt(a,a.return,_)}}s&64&&Sg(a),s&512&&Ao(a,a.return);break;case 3:if(ga(e,a),s&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{um(e,n)}catch(_){Gt(a,a.return,_)}}break;case 27:n===null&&s&4&&Eg(a);case 26:case 5:ga(e,a),n===null&&s&4&&Mg(a),s&512&&Ao(a,a.return);break;case 12:ga(e,a);break;case 31:ga(e,a),s&4&&wg(e,a);break;case 13:ga(e,a),s&4&&Dg(e,a),s&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=tS.bind(null,a),yS(e,a))));break;case 22:if(s=a.memoizedState!==null||pa,!s){n=n!==null&&n.memoizedState!==null||_n,u=pa;var f=_n;pa=s,(_n=n)&&!f?_a(e,a,(a.subtreeFlags&8772)!==0):ga(e,a),pa=u,_n=f}break;case 30:break;default:ga(e,a)}}function Rg(e){var n=e.alternate;n!==null&&(e.alternate=null,Rg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&$s(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var nn=null,Kn=!1;function ma(e,n,a){for(a=a.child;a!==null;)Cg(e,n,a),a=a.sibling}function Cg(e,n,a){if(de&&typeof de.onCommitFiberUnmount=="function")try{de.onCommitFiberUnmount(ce,a)}catch{}switch(a.tag){case 26:_n||Xi(a,n),ma(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:_n||Xi(a,n);var s=nn,u=Kn;nr(a.type)&&(nn=a.stateNode,Kn=!1),ma(e,n,a),Po(a.stateNode),nn=s,Kn=u;break;case 5:_n||Xi(a,n);case 6:if(s=nn,u=Kn,nn=null,ma(e,n,a),nn=s,Kn=u,nn!==null)if(Kn)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode)}catch(f){Gt(a,n,f)}else try{nn.removeChild(a.stateNode)}catch(f){Gt(a,n,f)}break;case 18:nn!==null&&(Kn?(e=nn,S0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Rs(e)):S0(nn,a.stateNode));break;case 4:s=nn,u=Kn,nn=a.stateNode.containerInfo,Kn=!0,ma(e,n,a),nn=s,Kn=u;break;case 0:case 11:case 14:case 15:Za(2,a,n),_n||Za(4,a,n),ma(e,n,a);break;case 1:_n||(Xi(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&yg(a,n,s)),ma(e,n,a);break;case 21:ma(e,n,a);break;case 22:_n=(s=_n)||a.memoizedState!==null,ma(e,n,a),_n=s;break;default:ma(e,n,a)}}function wg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Rs(e)}catch(a){Gt(n,n.return,a)}}}function Dg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Rs(e)}catch(a){Gt(n,n.return,a)}}function qv(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Tg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Tg),n;default:throw Error(r(435,e.tag))}}function Vl(e,n){var a=qv(e);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=nS.bind(null,e,s);s.then(u,u)}})}function Qn(e,n){var a=n.deletions;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s],f=e,_=n,R=_;e:for(;R!==null;){switch(R.tag){case 27:if(nr(R.type)){nn=R.stateNode,Kn=!1;break e}break;case 5:nn=R.stateNode,Kn=!1;break e;case 3:case 4:nn=R.stateNode.containerInfo,Kn=!0;break e}R=R.return}if(nn===null)throw Error(r(160));Cg(f,_,u),nn=null,Kn=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Ng(n,e),n=n.sibling}var Li=null;function Ng(e,n){var a=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Qn(n,e),Jn(e),s&4&&(Za(3,e,e.return),To(3,e),Za(5,e,e.return));break;case 1:Qn(n,e),Jn(e),s&512&&(_n||a===null||Xi(a,a.return)),s&64&&pa&&(e=e.updateQueue,e!==null&&(s=e.callbacks,s!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?s:a.concat(s))));break;case 26:var u=Li;if(Qn(n,e),Jn(e),s&512&&(_n||a===null||Xi(a,a.return)),s&4){var f=a!==null?a.memoizedState:null;if(s=e.memoizedState,a===null)if(s===null)if(e.stateNode===null){e:{s=e.type,a=e.memoizedProps,u=u.ownerDocument||u;t:switch(s){case"title":f=u.getElementsByTagName("title")[0],(!f||f[Oa]||f[cn]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(s),u.head.insertBefore(f,u.querySelector("head > title"))),Ln(f,s,a),f[cn]=e,hn(f),s=f;break e;case"link":var _=N0("link","href",u).get(s+(a.href||""));if(_){for(var R=0;R<_.length;R++)if(f=_[R],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){_.splice(R,1);break t}}f=u.createElement(s),Ln(f,s,a),u.head.appendChild(f);break;case"meta":if(_=N0("meta","content",u).get(s+(a.content||""))){for(R=0;R<_.length;R++)if(f=_[R],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){_.splice(R,1);break t}}f=u.createElement(s),Ln(f,s,a),u.head.appendChild(f);break;default:throw Error(r(468,s))}f[cn]=e,hn(f),s=f}e.stateNode=s}else U0(u,e.type,e.stateNode);else e.stateNode=D0(u,s,e.memoizedProps);else f!==s?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,s===null?U0(u,e.type,e.stateNode):D0(u,s,e.memoizedProps)):s===null&&e.stateNode!==null&&Af(e,e.memoizedProps,a.memoizedProps)}break;case 27:Qn(n,e),Jn(e),s&512&&(_n||a===null||Xi(a,a.return)),a!==null&&s&4&&Af(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Qn(n,e),Jn(e),s&512&&(_n||a===null||Xi(a,a.return)),e.flags&32){u=e.stateNode;try{si(u,"")}catch(We){Gt(e,e.return,We)}}s&4&&e.stateNode!=null&&(u=e.memoizedProps,Af(e,u,a!==null?a.memoizedProps:u)),s&1024&&(wf=!0);break;case 6:if(Qn(n,e),Jn(e),s&4){if(e.stateNode===null)throw Error(r(162));s=e.memoizedProps,a=e.stateNode;try{a.nodeValue=s}catch(We){Gt(e,e.return,We)}}break;case 3:if(ac=null,u=Li,Li=nc(n.containerInfo),Qn(n,e),Li=u,Jn(e),s&4&&a!==null&&a.memoizedState.isDehydrated)try{Rs(n.containerInfo)}catch(We){Gt(e,e.return,We)}wf&&(wf=!1,Ug(e));break;case 4:s=Li,Li=nc(e.stateNode.containerInfo),Qn(n,e),Jn(e),Li=s;break;case 12:Qn(n,e),Jn(e);break;case 31:Qn(n,e),Jn(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Vl(e,s)));break;case 13:Qn(n,e),Jn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Xl=we()),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Vl(e,s)));break;case 22:u=e.memoizedState!==null;var H=a!==null&&a.memoizedState!==null,ne=pa,ge=_n;if(pa=ne||u,_n=ge||H,Qn(n,e),_n=ge,pa=ne,Jn(e),s&8192)e:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||H||pa||_n||Pr(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){H=a=n;try{if(f=H.stateNode,u)_=f.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none";else{R=H.stateNode;var ye=H.memoizedProps.style,se=ye!=null&&ye.hasOwnProperty("display")?ye.display:null;R.style.display=se==null||typeof se=="boolean"?"":(""+se).trim()}}catch(We){Gt(H,H.return,We)}}}else if(n.tag===6){if(a===null){H=n;try{H.stateNode.nodeValue=u?"":H.memoizedProps}catch(We){Gt(H,H.return,We)}}}else if(n.tag===18){if(a===null){H=n;try{var le=H.stateNode;u?y0(le,!0):y0(H.stateNode,!1)}catch(We){Gt(H,H.return,We)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}s&4&&(s=e.updateQueue,s!==null&&(a=s.retryQueue,a!==null&&(s.retryQueue=null,Vl(e,a))));break;case 19:Qn(n,e),Jn(e),s&4&&(s=e.updateQueue,s!==null&&(e.updateQueue=null,Vl(e,s)));break;case 30:break;case 21:break;default:Qn(n,e),Jn(e)}}function Jn(e){var n=e.flags;if(n&2){try{for(var a,s=e.return;s!==null;){if(bg(s)){a=s;break}s=s.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var u=a.stateNode,f=Rf(e);Gl(e,f,u);break;case 5:var _=a.stateNode;a.flags&32&&(si(_,""),a.flags&=-33);var R=Rf(e);Gl(e,R,_);break;case 3:case 4:var H=a.stateNode.containerInfo,ne=Rf(e);Cf(e,ne,H);break;default:throw Error(r(161))}}catch(ge){Gt(e,e.return,ge)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Ug(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Ug(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function ga(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Ag(e,n.alternate,n),n=n.sibling}function Pr(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Za(4,n,n.return),Pr(n);break;case 1:Xi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&yg(n,n.return,a),Pr(n);break;case 27:Po(n.stateNode);case 26:case 5:Xi(n,n.return),Pr(n);break;case 22:n.memoizedState===null&&Pr(n);break;case 30:Pr(n);break;default:Pr(n)}e=e.sibling}}function _a(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var s=n.alternate,u=e,f=n,_=f.flags;switch(f.tag){case 0:case 11:case 15:_a(u,f,a),To(4,f);break;case 1:if(_a(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ne){Gt(s,s.return,ne)}if(s=f,u=s.updateQueue,u!==null){var R=s.stateNode;try{var H=u.shared.hiddenCallbacks;if(H!==null)for(u.shared.hiddenCallbacks=null,u=0;u<H.length;u++)cm(H[u],R)}catch(ne){Gt(s,s.return,ne)}}a&&_&64&&Sg(f),Ao(f,f.return);break;case 27:Eg(f);case 26:case 5:_a(u,f,a),a&&s===null&&_&4&&Mg(f),Ao(f,f.return);break;case 12:_a(u,f,a);break;case 31:_a(u,f,a),a&&_&4&&wg(u,f);break;case 13:_a(u,f,a),a&&_&4&&Dg(u,f);break;case 22:f.memoizedState===null&&_a(u,f,a),Ao(f,f.return);break;case 30:break;default:_a(u,f,a)}n=n.sibling}}function Df(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&fo(a))}function Nf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&fo(e))}function Oi(e,n,a,s){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Lg(e,n,a,s),n=n.sibling}function Lg(e,n,a,s){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Oi(e,n,a,s),u&2048&&To(9,n);break;case 1:Oi(e,n,a,s);break;case 3:Oi(e,n,a,s),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&fo(e)));break;case 12:if(u&2048){Oi(e,n,a,s),e=n.stateNode;try{var f=n.memoizedProps,_=f.id,R=f.onPostCommit;typeof R=="function"&&R(_,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(H){Gt(n,n.return,H)}}else Oi(e,n,a,s);break;case 31:Oi(e,n,a,s);break;case 13:Oi(e,n,a,s);break;case 23:break;case 22:f=n.stateNode,_=n.alternate,n.memoizedState!==null?f._visibility&2?Oi(e,n,a,s):Ro(e,n):f._visibility&2?Oi(e,n,a,s):(f._visibility|=2,gs(e,n,a,s,(n.subtreeFlags&10256)!==0||!1)),u&2048&&Df(_,n);break;case 24:Oi(e,n,a,s),u&2048&&Nf(n.alternate,n);break;default:Oi(e,n,a,s)}}function gs(e,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,_=n,R=a,H=s,ne=_.flags;switch(_.tag){case 0:case 11:case 15:gs(f,_,R,H,u),To(8,_);break;case 23:break;case 22:var ge=_.stateNode;_.memoizedState!==null?ge._visibility&2?gs(f,_,R,H,u):Ro(f,_):(ge._visibility|=2,gs(f,_,R,H,u)),u&&ne&2048&&Df(_.alternate,_);break;case 24:gs(f,_,R,H,u),u&&ne&2048&&Nf(_.alternate,_);break;default:gs(f,_,R,H,u)}n=n.sibling}}function Ro(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,s=n,u=s.flags;switch(s.tag){case 22:Ro(a,s),u&2048&&Df(s.alternate,s);break;case 24:Ro(a,s),u&2048&&Nf(s.alternate,s);break;default:Ro(a,s)}n=n.sibling}}var Co=8192;function _s(e,n,a){if(e.subtreeFlags&Co)for(e=e.child;e!==null;)Og(e,n,a),e=e.sibling}function Og(e,n,a){switch(e.tag){case 26:_s(e,n,a),e.flags&Co&&e.memoizedState!==null&&LS(a,Li,e.memoizedState,e.memoizedProps);break;case 5:_s(e,n,a);break;case 3:case 4:var s=Li;Li=nc(e.stateNode.containerInfo),_s(e,n,a),Li=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=Co,Co=16777216,_s(e,n,a),Co=s):_s(e,n,a));break;default:_s(e,n,a)}}function Pg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function wo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Bg(s,e)}Pg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ig(e),e=e.sibling}function Ig(e){switch(e.tag){case 0:case 11:case 15:wo(e),e.flags&2048&&Za(9,e,e.return);break;case 3:wo(e);break;case 12:wo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,kl(e)):wo(e);break;default:wo(e)}}function kl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,Bg(s,e)}Pg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Za(8,n,n.return),kl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,kl(n));break;default:kl(n)}e=e.sibling}}function Bg(e,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:Za(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:fo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Tn=s;else e:for(a=e;Tn!==null;){s=Tn;var u=s.sibling,f=s.return;if(Rg(s),s===a){Tn=null;break e}if(u!==null){u.return=f,Tn=u;break e}Tn=f}}}var Yv={getCacheForType:function(e){var n=Nn(pn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Nn(pn).controller.signal}},Zv=typeof WeakMap=="function"?WeakMap:Map,Lt=0,Yt=null,_t=null,vt=0,Ht=0,fi=null,Ka=!1,xs=!1,Uf=!1,xa=0,sn=0,Qa=0,Ir=0,Lf=0,di=0,vs=0,Do=null,$n=null,Of=!1,Xl=0,Fg=0,jl=1/0,Wl=null,Ja=null,Sn=0,$a=null,Ss=null,va=0,Pf=0,If=null,zg=null,No=0,Bf=null;function hi(){return(Lt&2)!==0&&vt!==0?vt&-vt:N.T!==null?kf():Vn()}function Hg(){if(di===0)if((vt&536870912)===0||yt){var e=dt;dt<<=1,(dt&3932160)===0&&(dt=262144),di=e}else di=536870912;return e=ci.current,e!==null&&(e.flags|=32),di}function ei(e,n,a){(e===Yt&&(Ht===2||Ht===9)||e.cancelPendingCommit!==null)&&(ys(e,0),er(e,vt,di,!1)),tt(e,a),((Lt&2)===0||e!==Yt)&&(e===Yt&&((Lt&2)===0&&(Ir|=a),sn===4&&er(e,vt,di,!1)),ji(e))}function Gg(e,n,a){if((Lt&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ie(e,n),u=s?Jv(e,n):zf(e,n,!0),f=s;do{if(u===0){xs&&!s&&er(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!Kv(a)){u=zf(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var _=0;else _=e.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;e:{var R=e;u=Do;var H=R.current.memoizedState.isDehydrated;if(H&&(ys(R,_).flags|=256),_=zf(R,_,!1),_!==2){if(Uf&&!H){R.errorRecoveryDisabledLanes|=f,Ir|=f,u=4;break e}f=$n,$n=u,f!==null&&($n===null?$n=f:$n.push.apply($n,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){ys(e,0),er(e,n,0,!0);break}e:{switch(s=e,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:er(s,n,di,!Ka);break e;case 2:$n=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Xl+300-we(),10<u)){if(er(s,n,di,!Ka),ue(s,0,!0)!==0)break e;va=n,s.timeoutHandle=x0(Vg.bind(null,s,a,$n,Wl,Of,n,di,Ir,vs,Ka,f,"Throttled",-0,0),u);break e}Vg(s,a,$n,Wl,Of,n,di,Ir,vs,Ka,f,null,-0,0)}}break}while(!0);ji(e)}function Vg(e,n,a,s,u,f,_,R,H,ne,ge,ye,se,le){if(e.timeoutHandle=-1,ye=n.subtreeFlags,ye&8192||(ye&16785408)===16785408){ye={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:aa},Og(n,f,ye);var We=(f&62914560)===f?Xl-we():(f&4194048)===f?Fg-we():0;if(We=OS(ye,We),We!==null){va=f,e.cancelPendingCommit=We(Kg.bind(null,e,n,f,a,s,u,_,R,H,ge,ye,null,se,le)),er(e,f,_,!ne);return}}Kg(e,n,f,a,s,u,_,R,H)}function Kv(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!oi(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function er(e,n,a,s){n&=~Lf,n&=~Ir,e.suspendedLanes|=n,e.pingedLanes&=~n,s&&(e.warmLanes|=n),s=e.expirationTimes;for(var u=n;0<u;){var f=31-Ue(u),_=1<<f;s[f]=-1,u&=~_}a!==0&&mt(e,a,n)}function ql(){return(Lt&6)===0?(Uo(0),!1):!0}function Ff(){if(_t!==null){if(Ht===0)var e=_t.return;else e=_t,la=Rr=null,$u(e),fs=null,po=0,e=_t;for(;e!==null;)vg(e.alternate,e),e=e.return;_t=null}}function ys(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,gS(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),va=0,Ff(),Yt=e,_t=a=sa(e.current,null),vt=n,Ht=0,fi=null,Ka=!1,xs=Ie(e,n),Uf=!1,vs=di=Lf=Ir=Qa=sn=0,$n=Do=null,Of=!1,(n&8)!==0&&(n|=n&32);var s=e.entangledLanes;if(s!==0)for(e=e.entanglements,s&=n;0<s;){var u=31-Ue(s),f=1<<u;n|=e[u],s&=~f}return xa=n,pl(),a}function kg(e,n){ct=null,N.H=Mo,n===us||n===Ml?(n=rm(),Ht=3):n===Gu?(n=rm(),Ht=4):Ht=n===gf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,fi=n,_t===null&&(sn=1,Il(e,Si(n,e.current)))}function Xg(){var e=ci.current;return e===null?!0:(vt&4194048)===vt?Ei===null:(vt&62914560)===vt||(vt&536870912)!==0?e===Ei:!1}function jg(){var e=N.H;return N.H=Mo,e===null?Mo:e}function Wg(){var e=N.A;return N.A=Yv,e}function Yl(){sn=4,Ka||(vt&4194048)!==vt&&ci.current!==null||(xs=!0),(Qa&134217727)===0&&(Ir&134217727)===0||Yt===null||er(Yt,vt,di,!1)}function zf(e,n,a){var s=Lt;Lt|=2;var u=jg(),f=Wg();(Yt!==e||vt!==n)&&(Wl=null,ys(e,n)),n=!1;var _=sn;e:do try{if(Ht!==0&&_t!==null){var R=_t,H=fi;switch(Ht){case 8:Ff(),_=6;break e;case 3:case 2:case 9:case 6:ci.current===null&&(n=!0);var ne=Ht;if(Ht=0,fi=null,Ms(e,R,H,ne),a&&xs){_=0;break e}break;default:ne=Ht,Ht=0,fi=null,Ms(e,R,H,ne)}}Qv(),_=sn;break}catch(ge){kg(e,ge)}while(!0);return n&&e.shellSuspendCounter++,la=Rr=null,Lt=s,N.H=u,N.A=f,_t===null&&(Yt=null,vt=0,pl()),_}function Qv(){for(;_t!==null;)qg(_t)}function Jv(e,n){var a=Lt;Lt|=2;var s=jg(),u=Wg();Yt!==e||vt!==n?(Wl=null,jl=we()+500,ys(e,n)):xs=Ie(e,n);e:do try{if(Ht!==0&&_t!==null){n=_t;var f=fi;t:switch(Ht){case 1:Ht=0,fi=null,Ms(e,n,f,1);break;case 2:case 9:if(im(f)){Ht=0,fi=null,Yg(n);break}n=function(){Ht!==2&&Ht!==9||Yt!==e||(Ht=7),ji(e)},f.then(n,n);break e;case 3:Ht=7;break e;case 4:Ht=5;break e;case 7:im(f)?(Ht=0,fi=null,Yg(n)):(Ht=0,fi=null,Ms(e,n,f,7));break;case 5:var _=null;switch(_t.tag){case 26:_=_t.memoizedState;case 5:case 27:var R=_t;if(_?L0(_):R.stateNode.complete){Ht=0,fi=null;var H=R.sibling;if(H!==null)_t=H;else{var ne=R.return;ne!==null?(_t=ne,Zl(ne)):_t=null}break t}}Ht=0,fi=null,Ms(e,n,f,5);break;case 6:Ht=0,fi=null,Ms(e,n,f,6);break;case 8:Ff(),sn=6;break e;default:throw Error(r(462))}}$v();break}catch(ge){kg(e,ge)}while(!0);return la=Rr=null,N.H=s,N.A=u,Lt=a,_t!==null?0:(Yt=null,vt=0,pl(),sn)}function $v(){for(;_t!==null&&!ut();)qg(_t)}function qg(e){var n=_g(e.alternate,e,xa);e.memoizedProps=e.pendingProps,n===null?Zl(e):_t=n}function Yg(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=fg(a,n,n.pendingProps,n.type,void 0,vt);break;case 11:n=fg(a,n,n.pendingProps,n.type.render,n.ref,vt);break;case 5:$u(n);default:vg(a,n),n=_t=Wp(n,xa),n=_g(a,n,xa)}e.memoizedProps=e.pendingProps,n===null?Zl(e):_t=n}function Ms(e,n,a,s){la=Rr=null,$u(n),fs=null,po=0;var u=n.return;try{if(Gv(e,u,n,a,vt)){sn=1,Il(e,Si(a,e.current)),_t=null;return}}catch(f){if(u!==null)throw _t=u,f;sn=1,Il(e,Si(a,e.current)),_t=null;return}n.flags&32768?(yt||s===1?e=!0:xs||(vt&536870912)!==0?e=!1:(Ka=e=!0,(s===2||s===9||s===3||s===6)&&(s=ci.current,s!==null&&s.tag===13&&(s.flags|=16384))),Zg(n,e)):Zl(n)}function Zl(e){var n=e;do{if((n.flags&32768)!==0){Zg(n,Ka);return}e=n.return;var a=Xv(n.alternate,n,xa);if(a!==null){_t=a;return}if(n=n.sibling,n!==null){_t=n;return}_t=n=e}while(n!==null);sn===0&&(sn=5)}function Zg(e,n){do{var a=jv(e.alternate,e);if(a!==null){a.flags&=32767,_t=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){_t=e;return}_t=e=a}while(e!==null);sn=6,_t=null}function Kg(e,n,a,s,u,f,_,R,H){e.cancelPendingCommit=null;do Kl();while(Sn!==0);if((Lt&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));if(f=n.lanes|n.childLanes,f|=Au,Kt(e,a,f,_,R,H),e===Yt&&(_t=Yt=null,vt=0),Ss=n,$a=e,va=a,Pf=f,If=u,zg=s,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,iS($,function(){return t0(),null})):(e.callbackNode=null,e.callbackPriority=0),s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=N.T,N.T=null,u=B.p,B.p=2,_=Lt,Lt|=4;try{Wv(e,n,a)}finally{Lt=_,B.p=u,N.T=s}}Sn=1,Qg(),Jg(),$g()}}function Qg(){if(Sn===1){Sn=0;var e=$a,n=Ss,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=N.T,N.T=null;var s=B.p;B.p=2;var u=Lt;Lt|=4;try{Ng(n,e);var f=Qf,_=Bp(e.containerInfo),R=f.focusedElem,H=f.selectionRange;if(_!==R&&R&&R.ownerDocument&&Ip(R.ownerDocument.documentElement,R)){if(H!==null&&yu(R)){var ne=H.start,ge=H.end;if(ge===void 0&&(ge=ne),"selectionStart"in R)R.selectionStart=ne,R.selectionEnd=Math.min(ge,R.value.length);else{var ye=R.ownerDocument||document,se=ye&&ye.defaultView||window;if(se.getSelection){var le=se.getSelection(),We=R.textContent.length,$e=Math.min(H.start,We),jt=H.end===void 0?$e:Math.min(H.end,We);!le.extend&&$e>jt&&(_=jt,jt=$e,$e=_);var K=Pp(R,$e),X=Pp(R,jt);if(K&&X&&(le.rangeCount!==1||le.anchorNode!==K.node||le.anchorOffset!==K.offset||le.focusNode!==X.node||le.focusOffset!==X.offset)){var te=ye.createRange();te.setStart(K.node,K.offset),le.removeAllRanges(),$e>jt?(le.addRange(te),le.extend(X.node,X.offset)):(te.setEnd(X.node,X.offset),le.addRange(te))}}}}for(ye=[],le=R;le=le.parentNode;)le.nodeType===1&&ye.push({element:le,left:le.scrollLeft,top:le.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<ye.length;R++){var Se=ye[R];Se.element.scrollLeft=Se.left,Se.element.scrollTop=Se.top}}lc=!!Kf,Qf=Kf=null}finally{Lt=u,B.p=s,N.T=a}}e.current=n,Sn=2}}function Jg(){if(Sn===2){Sn=0;var e=$a,n=Ss,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=N.T,N.T=null;var s=B.p;B.p=2;var u=Lt;Lt|=4;try{Ag(e,n.alternate,n)}finally{Lt=u,B.p=s,N.T=a}}Sn=3}}function $g(){if(Sn===4||Sn===3){Sn=0,wt();var e=$a,n=Ss,a=va,s=zg;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?Sn=5:(Sn=0,Ss=$a=null,e0(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(Ja=null),Ua(a),n=n.stateNode,de&&typeof de.onCommitFiberRoot=="function")try{de.onCommitFiberRoot(ce,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=N.T,u=B.p,B.p=2,N.T=null;try{for(var f=e.onRecoverableError,_=0;_<s.length;_++){var R=s[_];f(R.value,{componentStack:R.stack})}}finally{N.T=n,B.p=u}}(va&3)!==0&&Kl(),ji(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===Bf?No++:(No=0,Bf=e):No=0,Uo(0)}}function e0(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,fo(n)))}function Kl(){return Qg(),Jg(),$g(),t0()}function t0(){if(Sn!==5)return!1;var e=$a,n=Pf;Pf=0;var a=Ua(va),s=N.T,u=B.p;try{B.p=32>a?32:a,N.T=null,a=If,If=null;var f=$a,_=va;if(Sn=0,Ss=$a=null,va=0,(Lt&6)!==0)throw Error(r(331));var R=Lt;if(Lt|=4,Ig(f.current),Lg(f,f.current,_,a),Lt=R,Uo(0,!1),de&&typeof de.onPostCommitFiberRoot=="function")try{de.onPostCommitFiberRoot(ce,f)}catch{}return!0}finally{B.p=u,N.T=s,e0(e,n)}}function n0(e,n,a){n=Si(a,n),n=mf(e.stateNode,n,2),e=Wa(e,n,2),e!==null&&(tt(e,2),ji(e))}function Gt(e,n,a){if(e.tag===3)n0(e,e,a);else for(;n!==null;){if(n.tag===3){n0(n,e,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ja===null||!Ja.has(s))){e=Si(a,e),a=ig(2),s=Wa(n,a,2),s!==null&&(ag(a,s,n,e),tt(s,2),ji(s));break}}n=n.return}}function Hf(e,n,a){var s=e.pingCache;if(s===null){s=e.pingCache=new Zv;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(Uf=!0,u.add(a),e=eS.bind(null,e,n,a),n.then(e,e))}function eS(e,n,a){var s=e.pingCache;s!==null&&s.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Yt===e&&(vt&a)===a&&(sn===4||sn===3&&(vt&62914560)===vt&&300>we()-Xl?(Lt&2)===0&&ys(e,0):Lf|=a,vs===vt&&(vs=0)),ji(e)}function i0(e,n){n===0&&(n=pe()),e=Er(e,n),e!==null&&(tt(e,n),ji(e))}function tS(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),i0(e,a)}function nS(e,n){var a=0;switch(e.tag){case 31:case 13:var s=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),i0(e,a)}function iS(e,n){return j(e,n)}var Ql=null,bs=null,Gf=!1,Jl=!1,Vf=!1,tr=0;function ji(e){e!==bs&&e.next===null&&(bs===null?Ql=bs=e:bs=bs.next=e),Jl=!0,Gf||(Gf=!0,rS())}function Uo(e,n){if(!Vf&&Jl){Vf=!0;do for(var a=!1,s=Ql;s!==null;){if(e!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var _=s.suspendedLanes,R=s.pingedLanes;f=(1<<31-Ue(42|e)+1)-1,f&=u&~(_&~R),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,o0(s,f))}else f=vt,f=ue(s,s===Yt?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Ie(s,f)||(a=!0,o0(s,f));s=s.next}while(a);Vf=!1}}function aS(){a0()}function a0(){Jl=Gf=!1;var e=0;tr!==0&&mS()&&(e=tr);for(var n=we(),a=null,s=Ql;s!==null;){var u=s.next,f=r0(s,n);f===0?(s.next=null,a===null?Ql=u:a.next=u,u===null&&(bs=a)):(a=s,(e!==0||(f&3)!==0)&&(Jl=!0)),s=u}Sn!==0&&Sn!==5||Uo(e),tr!==0&&(tr=0)}function r0(e,n){for(var a=e.suspendedLanes,s=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var _=31-Ue(f),R=1<<_,H=u[_];H===-1?((R&a)===0||(R&s)!==0)&&(u[_]=ve(R,n)):H<=n&&(e.expiredLanes|=R),f&=~R}if(n=Yt,a=vt,a=ue(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,a===0||e===n&&(Ht===2||Ht===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&Zt(s),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ie(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(s!==null&&Zt(s),Ua(a)){case 2:case 8:a=b;break;case 32:a=$;break;case 268435456:a=Te;break;default:a=$}return s=s0.bind(null,e),a=j(a,s),e.callbackPriority=n,e.callbackNode=a,n}return s!==null&&s!==null&&Zt(s),e.callbackPriority=2,e.callbackNode=null,2}function s0(e,n){if(Sn!==0&&Sn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Kl()&&e.callbackNode!==a)return null;var s=vt;return s=ue(e,e===Yt?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(Gg(e,s,n),r0(e,we()),e.callbackNode!=null&&e.callbackNode===a?s0.bind(null,e):null)}function o0(e,n){if(Kl())return null;Gg(e,n,!0)}function rS(){_S(function(){(Lt&6)!==0?j(D,aS):a0()})}function kf(){if(tr===0){var e=ls;e===0&&(e=nt,nt<<=1,(nt&261888)===0&&(nt=256)),tr=e}return tr}function l0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Sr(""+e)}function c0(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function sS(e,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=l0((u[wn]||null).action),_=s.submitter;_&&(n=(n=_[wn]||null)?l0(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var R=new ul("action","action",null,s,u);e.push({event:R,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(tr!==0){var H=_?c0(u,_):new FormData(u);cf(a,{pending:!0,data:H,method:u.method,action:f},null,H)}}else typeof f=="function"&&(R.preventDefault(),H=_?c0(u,_):new FormData(u),cf(a,{pending:!0,data:H,method:u.method,action:f},f,H))},currentTarget:u}]})}}for(var Xf=0;Xf<Tu.length;Xf++){var jf=Tu[Xf],oS=jf.toLowerCase(),lS=jf[0].toUpperCase()+jf.slice(1);Ui(oS,"on"+lS)}Ui(Hp,"onAnimationEnd"),Ui(Gp,"onAnimationIteration"),Ui(Vp,"onAnimationStart"),Ui("dblclick","onDoubleClick"),Ui("focusin","onFocus"),Ui("focusout","onBlur"),Ui(Ev,"onTransitionRun"),Ui(Tv,"onTransitionStart"),Ui(Av,"onTransitionCancel"),Ui(kp,"onTransitionEnd"),re("onMouseEnter",["mouseout","mouseover"]),re("onMouseLeave",["mouseout","mouseover"]),re("onPointerEnter",["pointerout","pointerover"]),re("onPointerLeave",["pointerout","pointerover"]),q("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),q("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),q("onBeforeInput",["compositionend","keypress","textInput","paste"]),q("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),q("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),q("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Lo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Lo));function u0(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var s=e[a],u=s.event;s=s.listeners;e:{var f=void 0;if(n)for(var _=s.length-1;0<=_;_--){var R=s[_],H=R.instance,ne=R.currentTarget;if(R=R.listener,H!==f&&u.isPropagationStopped())break e;f=R,u.currentTarget=ne;try{f(u)}catch(ge){hl(ge)}u.currentTarget=null,f=H}else for(_=0;_<s.length;_++){if(R=s[_],H=R.instance,ne=R.currentTarget,R=R.listener,H!==f&&u.isPropagationStopped())break e;f=R,u.currentTarget=ne;try{f(u)}catch(ge){hl(ge)}u.currentTarget=null,f=H}}}}function xt(e,n){var a=n[La];a===void 0&&(a=n[La]=new Set);var s=e+"__bubble";a.has(s)||(f0(n,e,2,!1),a.add(s))}function Wf(e,n,a){var s=0;n&&(s|=4),f0(a,e,s,n)}var $l="_reactListening"+Math.random().toString(36).slice(2);function qf(e){if(!e[$l]){e[$l]=!0,sl.forEach(function(a){a!=="selectionchange"&&(cS.has(a)||Wf(a,!1,e),Wf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[$l]||(n[$l]=!0,Wf("selectionchange",!1,n))}}function f0(e,n,a,s){switch(H0(n)){case 2:var u=BS;break;case 8:u=FS;break;default:u=ld}a=u.bind(null,n,a,e),u=void 0,!du||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Yf(e,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)e:for(;;){if(s===null)return;var _=s.tag;if(_===3||_===4){var R=s.stateNode.containerInfo;if(R===u)break;if(_===4)for(_=s.return;_!==null;){var H=_.tag;if((H===3||H===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;R!==null;){if(_=Pa(R),_===null)return;if(H=_.tag,H===5||H===6||H===26||H===27){s=f=_;continue e}R=R.parentNode}}s=s.return}gp(function(){var ne=f,ge=uu(a),ye=[];e:{var se=Xp.get(e);if(se!==void 0){var le=ul,We=e;switch(e){case"keypress":if(ll(a)===0)break e;case"keydown":case"keyup":le=nv;break;case"focusin":We="focus",le=gu;break;case"focusout":We="blur",le=gu;break;case"beforeblur":case"afterblur":le=gu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=vp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=Xx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=rv;break;case Hp:case Gp:case Vp:le=qx;break;case kp:le=ov;break;case"scroll":case"scrollend":le=Vx;break;case"wheel":le=cv;break;case"copy":case"cut":case"paste":le=Zx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=yp;break;case"toggle":case"beforetoggle":le=fv}var $e=(n&4)!==0,jt=!$e&&(e==="scroll"||e==="scrollend"),K=$e?se!==null?se+"Capture":null:se;$e=[];for(var X=ne,te;X!==null;){var Se=X;if(te=Se.stateNode,Se=Se.tag,Se!==5&&Se!==26&&Se!==27||te===null||K===null||(Se=eo(X,K),Se!=null&&$e.push(Oo(X,Se,te))),jt)break;X=X.return}0<$e.length&&(se=new le(se,We,null,a,ge),ye.push({event:se,listeners:$e}))}}if((n&7)===0){e:{if(se=e==="mouseover"||e==="pointerover",le=e==="mouseout"||e==="pointerout",se&&a!==cu&&(We=a.relatedTarget||a.fromElement)&&(Pa(We)||We[ia]))break e;if((le||se)&&(se=ge.window===ge?ge:(se=ge.ownerDocument)?se.defaultView||se.parentWindow:window,le?(We=a.relatedTarget||a.toElement,le=ne,We=We?Pa(We):null,We!==null&&(jt=c(We),$e=We.tag,We!==jt||$e!==5&&$e!==27&&$e!==6)&&(We=null)):(le=null,We=ne),le!==We)){if($e=vp,Se="onMouseLeave",K="onMouseEnter",X="mouse",(e==="pointerout"||e==="pointerover")&&($e=yp,Se="onPointerLeave",K="onPointerEnter",X="pointer"),jt=le==null?se:vr(le),te=We==null?se:vr(We),se=new $e(Se,X+"leave",le,a,ge),se.target=jt,se.relatedTarget=te,Se=null,Pa(ge)===ne&&($e=new $e(K,X+"enter",We,a,ge),$e.target=te,$e.relatedTarget=jt,Se=$e),jt=Se,le&&We)t:{for($e=uS,K=le,X=We,te=0,Se=K;Se;Se=$e(Se))te++;Se=0;for(var Qe=X;Qe;Qe=$e(Qe))Se++;for(;0<te-Se;)K=$e(K),te--;for(;0<Se-te;)X=$e(X),Se--;for(;te--;){if(K===X||X!==null&&K===X.alternate){$e=K;break t}K=$e(K),X=$e(X)}$e=null}else $e=null;le!==null&&d0(ye,se,le,$e,!1),We!==null&&jt!==null&&d0(ye,jt,We,$e,!0)}}e:{if(se=ne?vr(ne):window,le=se.nodeName&&se.nodeName.toLowerCase(),le==="select"||le==="input"&&se.type==="file")var Nt=wp;else if(Rp(se))if(Dp)Nt=yv;else{Nt=vv;var qe=xv}else le=se.nodeName,!le||le.toLowerCase()!=="input"||se.type!=="checkbox"&&se.type!=="radio"?ne&&Pt(ne.elementType)&&(Nt=wp):Nt=Sv;if(Nt&&(Nt=Nt(e,ne))){Cp(ye,Nt,a,ge);break e}qe&&qe(e,se,ne),e==="focusout"&&ne&&se.type==="number"&&ne.memoizedProps.value!=null&&gt(se,"number",se.value)}switch(qe=ne?vr(ne):window,e){case"focusin":(Rp(qe)||qe.contentEditable==="true")&&(es=qe,Mu=ne,lo=null);break;case"focusout":lo=Mu=es=null;break;case"mousedown":bu=!0;break;case"contextmenu":case"mouseup":case"dragend":bu=!1,Fp(ye,a,ge);break;case"selectionchange":if(bv)break;case"keydown":case"keyup":Fp(ye,a,ge)}var ft;if(xu)e:{switch(e){case"compositionstart":var St="onCompositionStart";break e;case"compositionend":St="onCompositionEnd";break e;case"compositionupdate":St="onCompositionUpdate";break e}St=void 0}else $r?Tp(e,a)&&(St="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(St="onCompositionStart");St&&(Mp&&a.locale!=="ko"&&($r||St!=="onCompositionStart"?St==="onCompositionEnd"&&$r&&(ft=_p()):(za=ge,hu="value"in za?za.value:za.textContent,$r=!0)),qe=ec(ne,St),0<qe.length&&(St=new Sp(St,e,null,a,ge),ye.push({event:St,listeners:qe}),ft?St.data=ft:(ft=Ap(a),ft!==null&&(St.data=ft)))),(ft=hv?pv(e,a):mv(e,a))&&(St=ec(ne,"onBeforeInput"),0<St.length&&(qe=new Sp("onBeforeInput","beforeinput",null,a,ge),ye.push({event:qe,listeners:St}),qe.data=ft)),sS(ye,e,ne,a,ge)}u0(ye,n)})}function Oo(e,n,a){return{instance:e,listener:n,currentTarget:a}}function ec(e,n){for(var a=n+"Capture",s=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=eo(e,a),u!=null&&s.unshift(Oo(e,u,f)),u=eo(e,n),u!=null&&s.push(Oo(e,u,f))),e.tag===3)return s;e=e.return}return[]}function uS(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function d0(e,n,a,s,u){for(var f=n._reactName,_=[];a!==null&&a!==s;){var R=a,H=R.alternate,ne=R.stateNode;if(R=R.tag,H!==null&&H===s)break;R!==5&&R!==26&&R!==27||ne===null||(H=ne,u?(ne=eo(a,f),ne!=null&&_.unshift(Oo(a,ne,H))):u||(ne=eo(a,f),ne!=null&&_.push(Oo(a,ne,H)))),a=a.return}_.length!==0&&e.push({event:n,listeners:_})}var fS=/\r\n?/g,dS=/\u0000|\uFFFD/g;function h0(e){return(typeof e=="string"?e:""+e).replace(fS,`
`).replace(dS,"")}function p0(e,n){return n=h0(n),h0(e)===n}function Xt(e,n,a,s,u,f){switch(a){case"children":typeof s=="string"?n==="body"||n==="textarea"&&s===""||si(e,s):(typeof s=="number"||typeof s=="bigint")&&n!=="body"&&si(e,""+s);break;case"className":je(e,"class",s);break;case"tabIndex":je(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":je(e,a,s);break;case"style":Ni(e,s,f);break;case"data":if(n!=="object"){je(e,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Sr(""+s),e.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Xt(e,n,"name",u.name,u,null),Xt(e,n,"formEncType",u.formEncType,u,null),Xt(e,n,"formMethod",u.formMethod,u,null),Xt(e,n,"formTarget",u.formTarget,u,null)):(Xt(e,n,"encType",u.encType,u,null),Xt(e,n,"method",u.method,u,null),Xt(e,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=Sr(""+s),e.setAttribute(a,s);break;case"onClick":s!=null&&(e.onclick=aa);break;case"onScroll":s!=null&&xt("scroll",e);break;case"onScrollEnd":s!=null&&xt("scrollend",e);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}a=Sr(""+s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""+s):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":s===!0?e.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(a,s):e.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(a):e.setAttribute(a,s);break;case"popover":xt("beforetoggle",e),xt("toggle",e),Be(e,"popover",s);break;case"xlinkActuate":Xe(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":Xe(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":Xe(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":Xe(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":Xe(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":Xe(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":Xe(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":Xe(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":Xe(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Be(e,"is",s);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Gi.get(a)||a,Be(e,a,s))}}function Zf(e,n,a,s,u,f){switch(a){case"style":Ni(e,s,f);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));e.innerHTML=a}}break;case"children":typeof s=="string"?si(e,s):(typeof s=="number"||typeof s=="bigint")&&si(e,""+s);break;case"onScroll":s!=null&&xt("scroll",e);break;case"onScrollEnd":s!=null&&xt("scrollend",e);break;case"onClick":s!=null&&(e.onclick=aa);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!A.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[wn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof s=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,s,u);break e}a in e?e[a]=s:s===!0?e.setAttribute(a,""):Be(e,a,s)}}}function Ln(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xt("error",e),xt("load",e);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xt(e,n,f,_,a,null)}}u&&Xt(e,n,"srcSet",a.srcSet,a,null),s&&Xt(e,n,"src",a.src,a,null);return;case"input":xt("invalid",e);var R=f=_=u=null,H=null,ne=null;for(s in a)if(a.hasOwnProperty(s)){var ge=a[s];if(ge!=null)switch(s){case"name":u=ge;break;case"type":_=ge;break;case"checked":H=ge;break;case"defaultChecked":ne=ge;break;case"value":f=ge;break;case"defaultValue":R=ge;break;case"children":case"dangerouslySetInnerHTML":if(ge!=null)throw Error(r(137,n));break;default:Xt(e,n,s,ge,a,null)}}In(e,f,R,H,ne,_,u,!1);return;case"select":xt("invalid",e),s=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(R=a[u],R!=null))switch(u){case"value":f=R;break;case"defaultValue":_=R;break;case"multiple":s=R;default:Xt(e,n,u,R,a,null)}n=f,a=_,e.multiple=!!s,n!=null?vn(e,!!s,n,!1):a!=null&&vn(e,!!s,a,!0);return;case"textarea":xt("invalid",e),f=u=s=null;for(_ in a)if(a.hasOwnProperty(_)&&(R=a[_],R!=null))switch(_){case"value":s=R;break;case"defaultValue":u=R;break;case"children":f=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(r(91));break;default:Xt(e,n,_,R,a,null)}Di(e,s,u,f);return;case"option":for(H in a)if(a.hasOwnProperty(H)&&(s=a[H],s!=null))switch(H){case"selected":e.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Xt(e,n,H,s,a,null)}return;case"dialog":xt("beforetoggle",e),xt("toggle",e),xt("cancel",e),xt("close",e);break;case"iframe":case"object":xt("load",e);break;case"video":case"audio":for(s=0;s<Lo.length;s++)xt(Lo[s],e);break;case"image":xt("error",e),xt("load",e);break;case"details":xt("toggle",e);break;case"embed":case"source":case"link":xt("error",e),xt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ne in a)if(a.hasOwnProperty(ne)&&(s=a[ne],s!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Xt(e,n,ne,s,a,null)}return;default:if(Pt(n)){for(ge in a)a.hasOwnProperty(ge)&&(s=a[ge],s!==void 0&&Zf(e,n,ge,s,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(s=a[R],s!=null&&Xt(e,n,R,s,a,null))}function hS(e,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,R=null,H=null,ne=null,ge=null;for(le in a){var ye=a[le];if(a.hasOwnProperty(le)&&ye!=null)switch(le){case"checked":break;case"value":break;case"defaultValue":H=ye;default:s.hasOwnProperty(le)||Xt(e,n,le,null,s,ye)}}for(var se in s){var le=s[se];if(ye=a[se],s.hasOwnProperty(se)&&(le!=null||ye!=null))switch(se){case"type":f=le;break;case"name":u=le;break;case"checked":ne=le;break;case"defaultChecked":ge=le;break;case"value":_=le;break;case"defaultValue":R=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(r(137,n));break;default:le!==ye&&Xt(e,n,se,le,s,ye)}}Ve(e,_,R,H,ne,ge,f,u);return;case"select":le=_=R=se=null;for(f in a)if(H=a[f],a.hasOwnProperty(f)&&H!=null)switch(f){case"value":break;case"multiple":le=H;default:s.hasOwnProperty(f)||Xt(e,n,f,null,s,H)}for(u in s)if(f=s[u],H=a[u],s.hasOwnProperty(u)&&(f!=null||H!=null))switch(u){case"value":se=f;break;case"defaultValue":R=f;break;case"multiple":_=f;default:f!==H&&Xt(e,n,u,f,s,H)}n=R,a=_,s=le,se!=null?vn(e,!!a,se,!1):!!s!=!!a&&(n!=null?vn(e,!!a,n,!0):vn(e,!!a,a?[]:"",!1));return;case"textarea":le=se=null;for(R in a)if(u=a[R],a.hasOwnProperty(R)&&u!=null&&!s.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:Xt(e,n,R,null,s,u)}for(_ in s)if(u=s[_],f=a[_],s.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":se=u;break;case"defaultValue":le=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&Xt(e,n,_,u,s,f)}ri(e,se,le);return;case"option":for(var We in a)if(se=a[We],a.hasOwnProperty(We)&&se!=null&&!s.hasOwnProperty(We))switch(We){case"selected":e.selected=!1;break;default:Xt(e,n,We,null,s,se)}for(H in s)if(se=s[H],le=a[H],s.hasOwnProperty(H)&&se!==le&&(se!=null||le!=null))switch(H){case"selected":e.selected=se&&typeof se!="function"&&typeof se!="symbol";break;default:Xt(e,n,H,se,s,le)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var $e in a)se=a[$e],a.hasOwnProperty($e)&&se!=null&&!s.hasOwnProperty($e)&&Xt(e,n,$e,null,s,se);for(ne in s)if(se=s[ne],le=a[ne],s.hasOwnProperty(ne)&&se!==le&&(se!=null||le!=null))switch(ne){case"children":case"dangerouslySetInnerHTML":if(se!=null)throw Error(r(137,n));break;default:Xt(e,n,ne,se,s,le)}return;default:if(Pt(n)){for(var jt in a)se=a[jt],a.hasOwnProperty(jt)&&se!==void 0&&!s.hasOwnProperty(jt)&&Zf(e,n,jt,void 0,s,se);for(ge in s)se=s[ge],le=a[ge],!s.hasOwnProperty(ge)||se===le||se===void 0&&le===void 0||Zf(e,n,ge,se,s,le);return}}for(var K in a)se=a[K],a.hasOwnProperty(K)&&se!=null&&!s.hasOwnProperty(K)&&Xt(e,n,K,null,s,se);for(ye in s)se=s[ye],le=a[ye],!s.hasOwnProperty(ye)||se===le||se==null&&le==null||Xt(e,n,ye,se,s,le)}function m0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function pS(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,_=u.initiatorType,R=u.duration;if(f&&R&&m0(_)){for(_=0,R=u.responseEnd,s+=1;s<a.length;s++){var H=a[s],ne=H.startTime;if(ne>R)break;var ge=H.transferSize,ye=H.initiatorType;ge&&m0(ye)&&(H=H.responseEnd,_+=ge*(H<R?1:(R-ne)/(H-ne)))}if(--s,n+=8*(f+_)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Kf=null,Qf=null;function tc(e){return e.nodeType===9?e:e.ownerDocument}function g0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function _0(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Jf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var $f=null;function mS(){var e=window.event;return e&&e.type==="popstate"?e===$f?!1:($f=e,!0):($f=null,!1)}var x0=typeof setTimeout=="function"?setTimeout:void 0,gS=typeof clearTimeout=="function"?clearTimeout:void 0,v0=typeof Promise=="function"?Promise:void 0,_S=typeof queueMicrotask=="function"?queueMicrotask:typeof v0<"u"?function(e){return v0.resolve(null).then(e).catch(xS)}:x0;function xS(e){setTimeout(function(){throw e})}function nr(e){return e==="head"}function S0(e,n){var a=n,s=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){e.removeChild(u),Rs(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Po(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Po(a);for(var f=a.firstChild;f;){var _=f.nextSibling,R=f.nodeName;f[Oa]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&Po(e.ownerDocument.body);a=u}while(a);Rs(n)}function y0(e,n){var a=e;e=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=s}while(a)}function ed(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ed(a),$s(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function vS(e,n,a,s){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[Oa])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=Ti(e.nextSibling),e===null)break}return null}function SS(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ti(e.nextSibling),e===null))return null;return e}function M0(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ti(e.nextSibling),e===null))return null;return e}function td(e){return e.data==="$?"||e.data==="$~"}function nd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function yS(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function Ti(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var id=null;function b0(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ti(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function E0(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function T0(e,n,a){switch(n=tc(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function Po(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);$s(e)}var Ai=new Map,A0=new Set;function nc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Sa=B.d;B.d={f:MS,r:bS,D:ES,C:TS,L:AS,m:RS,X:wS,S:CS,M:DS};function MS(){var e=Sa.f(),n=ql();return e||n}function bS(e){var n=Ia(e);n!==null&&n.tag===5&&n.type==="form"?km(n):Sa.r(e)}var Es=typeof document>"u"?null:document;function R0(e,n,a){var s=Es;if(s&&typeof n=="string"&&n){var u=Ft(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),A0.has(u)||(A0.add(u),e={rel:e,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),Ln(n,"link",e),hn(n),s.head.appendChild(n)))}}function ES(e){Sa.D(e),R0("dns-prefetch",e,null)}function TS(e,n){Sa.C(e,n),R0("preconnect",e,n)}function AS(e,n,a){Sa.L(e,n,a);var s=Es;if(s&&e&&n){var u='link[rel="preload"][as="'+Ft(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Ft(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Ft(a.imageSizes)+'"]')):u+='[href="'+Ft(e)+'"]';var f=u;switch(n){case"style":f=Ts(e);break;case"script":f=As(e)}Ai.has(f)||(e=x({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ai.set(f,e),s.querySelector(u)!==null||n==="style"&&s.querySelector(Io(f))||n==="script"&&s.querySelector(Bo(f))||(n=s.createElement("link"),Ln(n,"link",e),hn(n),s.head.appendChild(n)))}}function RS(e,n){Sa.m(e,n);var a=Es;if(a&&e){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Ft(s)+'"][href="'+Ft(e)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=As(e)}if(!Ai.has(f)&&(e=x({rel:"modulepreload",href:e},n),Ai.set(f,e),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Bo(f)))return}s=a.createElement("link"),Ln(s,"link",e),hn(s),a.head.appendChild(s)}}}function CS(e,n,a){Sa.S(e,n,a);var s=Es;if(s&&e){var u=Ba(s).hoistableStyles,f=Ts(e);n=n||"default";var _=u.get(f);if(!_){var R={loading:0,preload:null};if(_=s.querySelector(Io(f)))R.loading=5;else{e=x({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ai.get(f))&&ad(e,a);var H=_=s.createElement("link");hn(H),Ln(H,"link",e),H._p=new Promise(function(ne,ge){H.onload=ne,H.onerror=ge}),H.addEventListener("load",function(){R.loading|=1}),H.addEventListener("error",function(){R.loading|=2}),R.loading|=4,ic(_,n,s)}_={type:"stylesheet",instance:_,count:1,state:R},u.set(f,_)}}}function wS(e,n){Sa.X(e,n);var a=Es;if(a&&e){var s=Ba(a).hoistableScripts,u=As(e),f=s.get(u);f||(f=a.querySelector(Bo(u)),f||(e=x({src:e,async:!0},n),(n=Ai.get(u))&&rd(e,n),f=a.createElement("script"),hn(f),Ln(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function DS(e,n){Sa.M(e,n);var a=Es;if(a&&e){var s=Ba(a).hoistableScripts,u=As(e),f=s.get(u);f||(f=a.querySelector(Bo(u)),f||(e=x({src:e,async:!0,type:"module"},n),(n=Ai.get(u))&&rd(e,n),f=a.createElement("script"),hn(f),Ln(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function C0(e,n,a,s){var u=(u=oe.current)?nc(u):null;if(!u)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=Ts(a.href),a=Ba(u).hoistableStyles,s=a.get(n),s||(s={type:"style",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Ts(a.href);var f=Ba(u).hoistableStyles,_=f.get(e);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,_),(f=u.querySelector(Io(e)))&&!f._p&&(_.instance=f,_.state.loading=5),Ai.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ai.set(e,a),f||NS(u,e,a,_.state))),n&&s===null)throw Error(r(528,""));return _}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=As(a),a=Ba(u).hoistableScripts,s=a.get(n),s||(s={type:"script",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Ts(e){return'href="'+Ft(e)+'"'}function Io(e){return'link[rel="stylesheet"]['+e+"]"}function w0(e){return x({},e,{"data-precedence":e.precedence,precedence:null})}function NS(e,n,a,s){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?s.loading=1:(n=e.createElement("link"),s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2}),Ln(n,"link",a),hn(n),e.head.appendChild(n))}function As(e){return'[src="'+Ft(e)+'"]'}function Bo(e){return"script[async]"+e}function D0(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=e.querySelector('style[data-href~="'+Ft(a.href)+'"]');if(s)return n.instance=s,hn(s),s;var u=x({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),hn(s),Ln(s,"style",u),ic(s,a.precedence,e),n.instance=s;case"stylesheet":u=Ts(a.href);var f=e.querySelector(Io(u));if(f)return n.state.loading|=4,n.instance=f,hn(f),f;s=w0(a),(u=Ai.get(u))&&ad(s,u),f=(e.ownerDocument||e).createElement("link"),hn(f);var _=f;return _._p=new Promise(function(R,H){_.onload=R,_.onerror=H}),Ln(f,"link",s),n.state.loading|=4,ic(f,a.precedence,e),n.instance=f;case"script":return f=As(a.src),(u=e.querySelector(Bo(f)))?(n.instance=u,hn(u),u):(s=a,(u=Ai.get(f))&&(s=x({},a),rd(s,u)),e=e.ownerDocument||e,u=e.createElement("script"),hn(u),Ln(u,"link",s),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,ic(s,a.precedence,e));return n.instance}function ic(e,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,_=0;_<s.length;_++){var R=s[_];if(R.dataset.precedence===n)f=R;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function ad(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function rd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var ac=null;function N0(e,n,a){if(ac===null){var s=new Map,u=ac=new Map;u.set(a,s)}else u=ac,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(e))return s;for(s.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[Oa]||f[cn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=e+_;var R=s.get(_);R?R.push(f):s.set(_,[f])}}return s}function U0(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function US(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function L0(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function LS(e,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Ts(s.href),f=n.querySelector(Io(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=rc.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,hn(f);return}f=n.ownerDocument||n,s=w0(s),(u=Ai.get(u))&&ad(s,u),f=f.createElement("link"),hn(f);var _=f;_._p=new Promise(function(R,H){_.onload=R,_.onerror=H}),Ln(f,"link",s),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=rc.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var sd=0;function OS(e,n){return e.stylesheets&&e.count===0&&oc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var s=setTimeout(function(){if(e.stylesheets&&oc(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&sd===0&&(sd=62500*pS());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&oc(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>sd?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function rc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)oc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var sc=null;function oc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,sc=new Map,n.forEach(PS,e),sc=null,rc.call(e))}function PS(e,n){if(!(n.state.loading&4)){var a=sc.get(e);if(a)var s=a.get(null);else{a=new Map,sc.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),s=_)}s&&a.set(null,s)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||s,f===s&&a.set(null,u),a.set(_,u),this.count++,s=rc.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Fo={$$typeof:P,Provider:null,Consumer:null,_currentValue:Y,_currentValue2:Y,_threadCount:0};function IS(e,n,a,s,u,f,_,R,H){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=He(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=He(0),this.hiddenUpdates=He(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.incompleteTransitions=new Map}function O0(e,n,a,s,u,f,_,R,H,ne,ge,ye){return e=new IS(e,n,a,_,H,ne,ge,ye,R),n=1,f===!0&&(n|=24),f=li(3,null,null,n),e.current=f,f.stateNode=e,n=Fu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},Vu(f),e}function P0(e){return e?(e=is,e):is}function I0(e,n,a,s,u,f){u=P0(u),s.context===null?s.context=u:s.pendingContext=u,s=ja(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=Wa(e,s,n),a!==null&&(ei(a,e,n),go(a,e,n))}function B0(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function od(e,n){B0(e,n),(e=e.alternate)&&B0(e,n)}function F0(e){if(e.tag===13||e.tag===31){var n=Er(e,67108864);n!==null&&ei(n,e,67108864),od(e,67108864)}}function z0(e){if(e.tag===13||e.tag===31){var n=hi();n=Hi(n);var a=Er(e,n);a!==null&&ei(a,e,n),od(e,n)}}var lc=!0;function BS(e,n,a,s){var u=N.T;N.T=null;var f=B.p;try{B.p=2,ld(e,n,a,s)}finally{B.p=f,N.T=u}}function FS(e,n,a,s){var u=N.T;N.T=null;var f=B.p;try{B.p=8,ld(e,n,a,s)}finally{B.p=f,N.T=u}}function ld(e,n,a,s){if(lc){var u=cd(s);if(u===null)Yf(e,n,s,cc,a),G0(e,s);else if(HS(u,e,n,a,s))s.stopPropagation();else if(G0(e,s),n&4&&-1<zS.indexOf(e)){for(;u!==null;){var f=Ia(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=me(f.pendingLanes);if(_!==0){var R=f;for(R.pendingLanes|=2,R.entangledLanes|=2;_;){var H=1<<31-Ue(_);R.entanglements[1]|=H,_&=~H}ji(f),(Lt&6)===0&&(jl=we()+500,Uo(0))}}break;case 31:case 13:R=Er(f,2),R!==null&&ei(R,f,2),ql(),od(f,2)}if(f=cd(s),f===null&&Yf(e,n,s,cc,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else Yf(e,n,s,null,a)}}function cd(e){return e=uu(e),ud(e)}var cc=null;function ud(e){if(cc=null,e=Pa(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=p(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return cc=e,null}function H0(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Wt()){case D:return 2;case b:return 8;case $:case xe:return 32;case Te:return 268435456;default:return 32}default:return 32}}var fd=!1,ir=null,ar=null,rr=null,zo=new Map,Ho=new Map,sr=[],zS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function G0(e,n){switch(e){case"focusin":case"focusout":ir=null;break;case"dragenter":case"dragleave":ar=null;break;case"mouseover":case"mouseout":rr=null;break;case"pointerover":case"pointerout":zo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ho.delete(n.pointerId)}}function Go(e,n,a,s,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Ia(n),n!==null&&F0(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function HS(e,n,a,s,u){switch(n){case"focusin":return ir=Go(ir,e,n,a,s,u),!0;case"dragenter":return ar=Go(ar,e,n,a,s,u),!0;case"mouseover":return rr=Go(rr,e,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return zo.set(f,Go(zo.get(f)||null,e,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,Ho.set(f,Go(Ho.get(f)||null,e,n,a,s,u)),!0}return!1}function V0(e){var n=Pa(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,kn(e.priority,function(){z0(a)});return}}else if(n===31){if(n=p(a),n!==null){e.blockedOn=n,kn(e.priority,function(){z0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function uc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=cd(e.nativeEvent);if(a===null){a=e.nativeEvent;var s=new a.constructor(a.type,a);cu=s,a.target.dispatchEvent(s),cu=null}else return n=Ia(a),n!==null&&F0(n),e.blockedOn=a,!1;n.shift()}return!0}function k0(e,n,a){uc(e)&&a.delete(n)}function GS(){fd=!1,ir!==null&&uc(ir)&&(ir=null),ar!==null&&uc(ar)&&(ar=null),rr!==null&&uc(rr)&&(rr=null),zo.forEach(k0),Ho.forEach(k0)}function fc(e,n){e.blockedOn===n&&(e.blockedOn=null,fd||(fd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,GS)))}var dc=null;function X0(e){dc!==e&&(dc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){dc===e&&(dc=null);for(var n=0;n<e.length;n+=3){var a=e[n],s=e[n+1],u=e[n+2];if(typeof s!="function"){if(ud(s||a)===null)continue;break}var f=Ia(a);f!==null&&(e.splice(n,3),n-=3,cf(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function Rs(e){function n(H){return fc(H,e)}ir!==null&&fc(ir,e),ar!==null&&fc(ar,e),rr!==null&&fc(rr,e),zo.forEach(n),Ho.forEach(n);for(var a=0;a<sr.length;a++){var s=sr[a];s.blockedOn===e&&(s.blockedOn=null)}for(;0<sr.length&&(a=sr[0],a.blockedOn===null);)V0(a),a.blockedOn===null&&sr.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],_=u[wn]||null;if(typeof f=="function")_||X0(a);else if(_){var R=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[wn]||null)R=_.formAction;else if(ud(u)!==null)continue}else R=_.action;typeof R=="function"?a[s+1]=R:(a.splice(s,3),s-=3),X0(a)}}}function j0(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function dd(e){this._internalRoot=e}hc.prototype.render=dd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=hi();I0(a,s,e,n,null,null)},hc.prototype.unmount=dd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;I0(e.current,2,null,e,null,null),ql(),n[ia]=null}};function hc(e){this._internalRoot=e}hc.prototype.unstable_scheduleHydration=function(e){if(e){var n=Vn();e={blockedOn:null,target:e,priority:n};for(var a=0;a<sr.length&&n!==0&&n<sr[a].priority;a++);sr.splice(a,0,e),a===0&&V0(e)}};var W0=t.version;if(W0!=="19.2.6")throw Error(r(527,W0,"19.2.6"));B.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=h(n),e=e!==null?S(e):null,e=e===null?null:e.stateNode,e};var VS={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:N,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pc.isDisabled&&pc.supportsFiber)try{ce=pc.inject(VS),de=pc}catch{}}return ko.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,s="",u=$m,f=eg,_=tg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=O0(e,1,!1,null,null,a,s,null,u,f,_,j0),e[ia]=n.current,qf(e),new dd(n)},ko.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var s=!1,u="",f=$m,_=eg,R=tg,H=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=O0(e,1,!0,n,a??null,s,u,H,f,_,R,j0),n.context=P0(null),a=n.current,s=hi(),s=Hi(s),u=ja(s),u.callback=null,Wa(a,u,s),a=s,n.current.lanes=a,tt(n,a),ji(n),e[ia]=n.current,qf(e),new hc(n)},ko.version="19.2.6",ko}var n_;function JS(){if(n_)return md.exports;n_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),md.exports=QS(),md.exports}var $S=JS();/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */function ey({currentView:o,setView:t,cpuScore:i,playerScore:r,isGameActive:l}){return U.jsxs("aside",{className:"fixed left-0 top-0 h-full z-40 flex flex-col bg-surface-container-lowest border-r-2 border-primary-retro w-64 hidden md:flex font-mono",children:[U.jsxs("div",{className:"p-4 mb-6 border-b border-surface-container-highest",children:[U.jsx("h1",{className:"font-space text-2xl font-bold tracking-tight text-secondary-fixed-dim",children:"PONG_OS"}),U.jsx("p",{className:"font-courier text-[10px] text-outline-retro tracking-widest font-bold",children:"V.1972 (3D-MOD)"})]}),U.jsx("nav",{className:"flex-grow",children:U.jsxs("ul",{className:"space-y-1 px-2",children:[U.jsx("li",{children:U.jsxs("button",{onClick:()=>t("game"),className:`w-full text-left font-bold px-3 py-3 flex items-center gap-3 transition-colors ${o==="game"?"bg-primary-retro text-background-retro":"text-primary-retro hover:bg-surface-container-high"}`,children:[U.jsx("span",{className:"material-symbols-outlined select-none",children:"sports_esports"}),U.jsx("span",{className:"font-space font-medium text-xs tracking-wide uppercase",children:"QUICK MATCH"})]})}),U.jsx("li",{children:U.jsxs("button",{onClick:()=>t("high-scores"),className:`w-full text-left font-bold px-3 py-3 flex items-center gap-3 transition-colors ${o==="high-scores"?"bg-primary-retro text-background-retro":"text-primary-retro hover:bg-surface-container-high"}`,children:[U.jsx("span",{className:"material-symbols-outlined select-none",children:"workspace_premium"}),U.jsx("span",{className:"font-space font-medium text-xs tracking-wide uppercase",children:"HIGH SCORES"})]})}),U.jsx("li",{children:U.jsxs("button",{onClick:()=>t("mouse-calibration"),className:`w-full text-left font-bold px-3 py-3 flex items-center gap-3 transition-colors ${o==="mouse-calibration"?"bg-primary-retro text-background-retro":"text-primary-retro hover:bg-surface-container-high"}`,children:[U.jsx("span",{className:"material-symbols-outlined select-none",children:"mouse"}),U.jsx("span",{className:"font-space font-medium text-xs tracking-wide uppercase",children:"CALIBRATE MOUSE"})]})})]})}),U.jsxs("div",{className:"p-4 border-t border-surface-container-highest bg-surface-container-lowest text-xs text-outline-retro space-y-3 font-mono",children:[l&&U.jsxs("div",{className:"bg-surface-container-low p-2 border border-surface-container-high space-y-1",children:[U.jsx("span",{className:"font-courier text-[10px] tracking-wider text-outline-retro uppercase font-bold",children:"SESSION DISPATCH"}),U.jsxs("div",{className:"flex justify-between items-center text-primary-retro",children:[U.jsx("span",{children:"PLAYER:"}),U.jsx("span",{className:"font-bold font-space text-[13px]",children:r})]}),U.jsxs("div",{className:"flex justify-between items-center text-primary-retro",children:[U.jsx("span",{children:"CPU COMP:"}),U.jsx("span",{className:"font-bold font-space text-[13px] text-tertiary-retro",children:i})]})]}),U.jsxs("div",{children:[U.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[U.jsx("div",{className:"w-2 h-2 bg-secondary-fixed-dim rounded-none blink animate-pulse"}),U.jsx("span",{className:"font-courier text-[10px] font-bold text-secondary-fixed-dim uppercase tracking-wider",children:"3D GL-PIPELINE ACTIVE"})]}),U.jsx("p",{className:"font-courier text-[10px] text-outline-retro uppercase tracking-wider",children:"VRAM: 4MB (EMULATED)"})]}),U.jsxs("div",{className:"text-[10px] font-courier text-outline-retro leading-relaxed",children:["BUFFER_SIZE: 1048KB",U.jsx("br",{}),"COORDINATOR: MATXX_02"]})]})]})}/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */function ty({currentView:o,setView:t,onHelpClick:i,onSettingsClick:r}){const l=()=>{switch(o){case"game":return"PONG 3D";case"high-scores":return"OS_LEADERBOARD";case"mouse-calibration":return"COORDINATE CALIBRATION";default:return"PONG 3D"}};return U.jsxs("header",{className:"fixed top-0 right-0 left-0 md:left-64 bg-background-retro border-b-2 border-primary-retro z-30 shadow-[0_2px_10px_rgba(0,0,0,0.8)] font-space",children:[U.jsxs("div",{className:"flex justify-between items-center w-full px-4 md:px-8 py-4",children:[U.jsxs("div",{className:"flex items-center gap-3",children:[U.jsx("div",{className:"md:hidden flex items-center gap-2 mr-2",children:U.jsx("button",{onClick:()=>t(o==="game"?"high-scores":o==="high-scores"?"mouse-calibration":"game"),className:"p-1.5 border border-primary-retro text-primary-retro active:bg-primary-retro active:text-background-retro",title:"Switch View",children:U.jsx("span",{className:"material-symbols-outlined select-none text-[18px]",children:"menu"})})}),U.jsx("div",{className:"font-bold text-lg md:text-2xl text-primary-retro tracking-tight select-none",children:l()})]}),U.jsxs("div",{className:"flex items-center gap-3",children:[o!=="game"&&U.jsxs("button",{onClick:()=>t("game"),className:"hidden sm:flex text-[11px] font-mono border border-primary-retro px-2 py-1 text-primary-retro items-center gap-1 hover:bg-primary-retro hover:text-background-retro uppercase",children:[U.jsx("span",{className:"material-symbols-outlined text-sm",children:"home"}),U.jsx("span",{children:"Back to Match"})]}),U.jsx("button",{onClick:i,className:"material-symbols-outlined text-primary-retro border border-transparent hover:border-primary-retro hover:bg-surface-container p-1 cursor-pointer transition-all select-none",title:"Help",children:"help"}),U.jsx("button",{onClick:r,className:"material-symbols-outlined text-primary-retro border border-transparent hover:border-primary-retro hover:bg-surface-container p-1 cursor-pointer transition-all select-none",title:"Settings",children:"settings"})]})]}),U.jsxs("div",{className:"md:hidden flex border-t border-surface-container-highest bg-surface-container-lowest divide-x divide-surface-container-highest text-[10px] font-mono justify-around",children:[U.jsx("button",{onClick:()=>t("game"),className:`flex-1 py-1.5 font-bold uppercase ${o==="game"?"text-secondary-fixed-dim bg-surface-container-low":"text-outline-retro"}`,children:"Match"}),U.jsx("button",{onClick:()=>t("high-scores"),className:`flex-1 py-1.5 font-bold uppercase ${o==="high-scores"?"text-secondary-fixed-dim bg-surface-container-low":"text-outline-retro"}`,children:"Scores"}),U.jsx("button",{onClick:()=>t("mouse-calibration"),className:`flex-1 py-1.5 font-bold uppercase ${o==="mouse-calibration"?"text-secondary-fixed-dim bg-surface-container-low":"text-outline-retro"}`,children:"Calibrate"})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kh="184",ny=0,i_=1,iy=2,kc=1,ay=2,Jo=3,_r=0,ai=1,ii=2,Ca=0,ks=1,a_=2,r_=3,s_=4,ry=5,Vr=100,sy=101,oy=102,ly=103,cy=104,uy=200,fy=201,dy=202,hy=203,ih=204,ah=205,py=206,my=207,gy=208,_y=209,xy=210,vy=211,Sy=212,yy=213,My=214,rh=0,sh=1,oh=2,js=3,lh=4,ch=5,uh=6,fh=7,Qh=0,by=1,Ey=2,Ji=0,sx=1,ox=2,lx=3,cx=4,ux=5,fx=6,dx=7,hx=300,Wr=301,Ws=302,vd=303,Sd=304,ru=306,dh=1e3,Ra=1001,hh=1002,On=1003,Ty=1004,mc=1005,Gn=1006,yd=1007,Xr=1008,_i=1009,px=1010,mx=1011,el=1012,Jh=1013,ta=1014,Ki=1015,Da=1016,$h=1017,ep=1018,tl=1020,gx=35902,_x=35899,xx=1021,vx=1022,zi=1023,Na=1026,jr=1027,Sx=1028,tp=1029,qr=1030,np=1031,ip=1033,Xc=33776,jc=33777,Wc=33778,qc=33779,ph=35840,mh=35841,gh=35842,_h=35843,xh=36196,vh=37492,Sh=37496,yh=37488,Mh=37489,Qc=37490,bh=37491,Eh=37808,Th=37809,Ah=37810,Rh=37811,Ch=37812,wh=37813,Dh=37814,Nh=37815,Uh=37816,Lh=37817,Oh=37818,Ph=37819,Ih=37820,Bh=37821,Fh=36492,zh=36494,Hh=36495,Gh=36283,Vh=36284,Jc=36285,kh=36286,Ay=3200,Xh=0,Ry=1,mr="",Ci="srgb",$c="srgb-linear",eu="linear",Vt="srgb",Cs=7680,o_=519,Cy=512,wy=513,Dy=514,ap=515,Ny=516,Uy=517,rp=518,Ly=519,l_=35044,c_="300 es",Qi=2e3,nl=2001;function Oy(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function tu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Py(){const o=tu("canvas");return o.style.display="block",o}const u_={};function f_(...o){const t="THREE."+o.shift();console.log(t,...o)}function yx(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function it(...o){o=yx(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Rt(...o){o=yx(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function jh(...o){const t=o.join(" ");t in u_||(u_[t]=!0,it(...o))}function Iy(o,t,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}const By={[rh]:sh,[oh]:uh,[lh]:fh,[js]:ch,[sh]:rh,[uh]:oh,[fh]:lh,[ch]:js};class Yr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){const r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){const r=this._listeners;if(r===void 0)return;const l=r[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const r=i[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,t);t.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yc=Math.PI/180,Wh=180/Math.PI;function il(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]).toLowerCase()}function Et(o,t,i){return Math.max(t,Math.min(i,o))}function Fy(o,t){return(o%t+t)%t}function Md(o,t,i){return(1-i)*o+i*t}function Xo(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ti(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const up=class up{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Et(this.x,t.x,i.x),this.y=Et(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Et(this.x,t,i),this.y=Et(this.y,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Et(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-t.x,d=this.y-t.y;return this.x=c*r-d*l+t.x,this.y=c*l+d*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};up.prototype.isVector2=!0;let At=up;class Ks{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,c,d,p){let m=r[l+0],h=r[l+1],S=r[l+2],x=r[l+3],g=c[d+0],M=c[d+1],E=c[d+2],C=c[d+3];if(x!==C||m!==g||h!==M||S!==E){let y=m*g+h*M+S*E+x*C;y<0&&(g=-g,M=-M,E=-E,C=-C,y=-y);let v=1-p;if(y<.9995){const w=Math.acos(y),P=Math.sin(w);v=Math.sin(v*w)/P,p=Math.sin(p*w)/P,m=m*v+g*p,h=h*v+M*p,S=S*v+E*p,x=x*v+C*p}else{m=m*v+g*p,h=h*v+M*p,S=S*v+E*p,x=x*v+C*p;const w=1/Math.sqrt(m*m+h*h+S*S+x*x);m*=w,h*=w,S*=w,x*=w}}t[i]=m,t[i+1]=h,t[i+2]=S,t[i+3]=x}static multiplyQuaternionsFlat(t,i,r,l,c,d){const p=r[l],m=r[l+1],h=r[l+2],S=r[l+3],x=c[d],g=c[d+1],M=c[d+2],E=c[d+3];return t[i]=p*E+S*x+m*M-h*g,t[i+1]=m*E+S*g+h*x-p*M,t[i+2]=h*E+S*M+p*g-m*x,t[i+3]=S*E-p*x-m*g-h*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,c=t._z,d=t._order,p=Math.cos,m=Math.sin,h=p(r/2),S=p(l/2),x=p(c/2),g=m(r/2),M=m(l/2),E=m(c/2);switch(d){case"XYZ":this._x=g*S*x+h*M*E,this._y=h*M*x-g*S*E,this._z=h*S*E+g*M*x,this._w=h*S*x-g*M*E;break;case"YXZ":this._x=g*S*x+h*M*E,this._y=h*M*x-g*S*E,this._z=h*S*E-g*M*x,this._w=h*S*x+g*M*E;break;case"ZXY":this._x=g*S*x-h*M*E,this._y=h*M*x+g*S*E,this._z=h*S*E+g*M*x,this._w=h*S*x-g*M*E;break;case"ZYX":this._x=g*S*x-h*M*E,this._y=h*M*x+g*S*E,this._z=h*S*E-g*M*x,this._w=h*S*x+g*M*E;break;case"YZX":this._x=g*S*x+h*M*E,this._y=h*M*x+g*S*E,this._z=h*S*E-g*M*x,this._w=h*S*x-g*M*E;break;case"XZY":this._x=g*S*x-h*M*E,this._y=h*M*x-g*S*E,this._z=h*S*E+g*M*x,this._w=h*S*x+g*M*E;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],c=i[8],d=i[1],p=i[5],m=i[9],h=i[2],S=i[6],x=i[10],g=r+p+x;if(g>0){const M=.5/Math.sqrt(g+1);this._w=.25/M,this._x=(S-m)*M,this._y=(c-h)*M,this._z=(d-l)*M}else if(r>p&&r>x){const M=2*Math.sqrt(1+r-p-x);this._w=(S-m)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(c+h)/M}else if(p>x){const M=2*Math.sqrt(1+p-r-x);this._w=(c-h)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(m+S)/M}else{const M=2*Math.sqrt(1+x-r-p);this._w=(d-l)/M,this._x=(c+h)/M,this._y=(m+S)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Et(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,c=t._z,d=t._w,p=i._x,m=i._y,h=i._z,S=i._w;return this._x=r*S+d*p+l*h-c*m,this._y=l*S+d*m+c*p-r*h,this._z=c*S+d*h+r*m-l*p,this._w=d*S-r*p-l*m-c*h,this._onChangeCallback(),this}slerp(t,i){let r=t._x,l=t._y,c=t._z,d=t._w,p=this.dot(t);p<0&&(r=-r,l=-l,c=-c,d=-d,p=-p);let m=1-i;if(p<.9995){const h=Math.acos(p),S=Math.sin(h);m=Math.sin(m*h)/S,i=Math.sin(i*h)/S,this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+r*i,this._y=this._y*m+l*i,this._z=this._z*m+c*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const fp=class fp{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(d_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(d_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=t.elements,d=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*d,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,c=t.x,d=t.y,p=t.z,m=t.w,h=2*(d*l-p*r),S=2*(p*i-c*l),x=2*(c*r-d*i);return this.x=i+m*h+d*x-p*S,this.y=r+m*S+p*h-c*x,this.z=l+m*x+c*S-d*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Et(this.x,t.x,i.x),this.y=Et(this.y,t.y,i.y),this.z=Et(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Et(this.x,t,i),this.y=Et(this.y,t,i),this.z=Et(this.z,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,c=t.z,d=i.x,p=i.y,m=i.z;return this.x=l*m-c*p,this.y=c*d-r*m,this.z=r*p-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return bd.copy(this).projectOnVector(t),this.sub(bd)}reflect(t){return this.sub(bd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Et(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fp.prototype.isVector3=!0;let ee=fp;const bd=new ee,d_=new Ks,dp=class dp{constructor(t,i,r,l,c,d,p,m,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,d,p,m,h)}set(t,i,r,l,c,d,p,m,h){const S=this.elements;return S[0]=t,S[1]=l,S[2]=p,S[3]=i,S[4]=c,S[5]=m,S[6]=r,S[7]=d,S[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,d=r[0],p=r[3],m=r[6],h=r[1],S=r[4],x=r[7],g=r[2],M=r[5],E=r[8],C=l[0],y=l[3],v=l[6],w=l[1],P=l[4],L=l[7],V=l[2],I=l[5],z=l[8];return c[0]=d*C+p*w+m*V,c[3]=d*y+p*P+m*I,c[6]=d*v+p*L+m*z,c[1]=h*C+S*w+x*V,c[4]=h*y+S*P+x*I,c[7]=h*v+S*L+x*z,c[2]=g*C+M*w+E*V,c[5]=g*y+M*P+E*I,c[8]=g*v+M*L+E*z,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],d=t[4],p=t[5],m=t[6],h=t[7],S=t[8];return i*d*S-i*p*h-r*c*S+r*p*m+l*c*h-l*d*m}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],d=t[4],p=t[5],m=t[6],h=t[7],S=t[8],x=S*d-p*h,g=p*m-S*c,M=h*c-d*m,E=i*x+r*g+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=x*C,t[1]=(l*h-S*r)*C,t[2]=(p*r-l*d)*C,t[3]=g*C,t[4]=(S*i-l*m)*C,t[5]=(l*c-p*i)*C,t[6]=M*C,t[7]=(r*m-h*i)*C,t[8]=(d*i-r*c)*C,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,c,d,p){const m=Math.cos(c),h=Math.sin(c);return this.set(r*m,r*h,-r*(m*d+h*p)+d+t,-l*h,l*m,-l*(-h*d+m*p)+p+i,0,0,1),this}scale(t,i){return this.premultiply(Ed.makeScale(t,i)),this}rotate(t){return this.premultiply(Ed.makeRotation(-t)),this}translate(t,i){return this.premultiply(Ed.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};dp.prototype.isMatrix3=!0;let st=dp;const Ed=new st,h_=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),p_=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zy(){const o={enabled:!0,workingColorSpace:$c,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===Vt&&(l.r=wa(l.r),l.g=wa(l.g),l.b=wa(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Vt&&(l.r=Xs(l.r),l.g=Xs(l.g),l.b=Xs(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===mr?eu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return jh("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return jh("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[$c]:{primaries:t,whitePoint:r,transfer:eu,toXYZ:h_,fromXYZ:p_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:t,whitePoint:r,transfer:Vt,toXYZ:h_,fromXYZ:p_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),o}const bt=zy();function wa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Xs(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ws;class Hy{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{ws===void 0&&(ws=tu("canvas")),ws.width=t.width,ws.height=t.height;const l=ws.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),r=ws}return r.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=tu("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=wa(c[d]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(wa(i[r]/255)*255):i[r]=wa(i[r]);return{data:i,width:t.width,height:t.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gy=0;class sp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=il(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width,i.height,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,p=l.length;d<p;d++)l[d].isDataTexture?c.push(Td(l[d].image)):c.push(Td(l[d]))}else c=Td(l);r.url=c}return i||(t.images[this.uuid]=r),r}}function Td(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Hy.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}let Vy=0;const Ad=new ee;class qn extends Yr{constructor(t=qn.DEFAULT_IMAGE,i=qn.DEFAULT_MAPPING,r=Ra,l=Ra,c=Gn,d=Xr,p=zi,m=_i,h=qn.DEFAULT_ANISOTROPY,S=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=il(),this.name="",this.source=new sp(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=h,this.format=p,this.internalFormat=null,this.type=m,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ad).x}get height(){return this.source.getSize(Ad).y}get depth(){return this.source.getSize(Ad).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const r=t[i];if(r===void 0){it(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){it(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hx)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dh:t.x=t.x-Math.floor(t.x);break;case Ra:t.x=t.x<0?0:1;break;case hh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dh:t.y=t.y-Math.floor(t.y);break;case Ra:t.y=t.y<0?0:1;break;case hh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=hx;qn.DEFAULT_ANISOTROPY=1;const hp=class hp{constructor(t=0,i=0,r=0,l=1){this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=this.w,d=t.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,l,c;const m=t.elements,h=m[0],S=m[4],x=m[8],g=m[1],M=m[5],E=m[9],C=m[2],y=m[6],v=m[10];if(Math.abs(S-g)<.01&&Math.abs(x-C)<.01&&Math.abs(E-y)<.01){if(Math.abs(S+g)<.1&&Math.abs(x+C)<.1&&Math.abs(E+y)<.1&&Math.abs(h+M+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(h+1)/2,L=(M+1)/2,V=(v+1)/2,I=(S+g)/4,z=(x+C)/4,T=(E+y)/4;return P>L&&P>V?P<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(P),l=I/r,c=z/r):L>V?L<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(L),r=I/l,c=T/l):V<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(V),r=z/c,l=T/c),this.set(r,l,c,i),this}let w=Math.sqrt((y-E)*(y-E)+(x-C)*(x-C)+(g-S)*(g-S));return Math.abs(w)<.001&&(w=1),this.x=(y-E)/w,this.y=(x-C)/w,this.z=(g-S)/w,this.w=Math.acos((h+M+v-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Et(this.x,t.x,i.x),this.y=Et(this.y,t.y,i.y),this.z=Et(this.z,t.z,i.z),this.w=Et(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Et(this.x,t,i),this.y=Et(this.y,t,i),this.z=Et(this.z,t,i),this.w=Et(this.w,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hp.prototype.isVector4=!0;let on=hp;class ky extends Yr{constructor(t=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=r.depth,this.scissor=new on(0,0,t,i),this.scissorTest=!1,this.viewport=new on(0,0,t,i),this.textures=[];const l={width:t,height:i,depth:r.depth},c=new qn(l),d=r.count;for(let p=0;p<d;p++)this.textures[p]=c.clone(),this.textures[p].isRenderTargetTexture=!0,this.textures[p].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(t={}){const i={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,r=1){if(this.width!==t||this.height!==i||this.depth!==r){this.width=t,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new sp(l)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $i extends ky{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class Mx extends qn{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=On,this.minFilter=On,this.wrapR=Ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xy extends qn{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=On,this.minFilter=On,this.wrapR=Ra,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const au=class au{constructor(t,i,r,l,c,d,p,m,h,S,x,g,M,E,C,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,d,p,m,h,S,x,g,M,E,C,y)}set(t,i,r,l,c,d,p,m,h,S,x,g,M,E,C,y){const v=this.elements;return v[0]=t,v[4]=i,v[8]=r,v[12]=l,v[1]=c,v[5]=d,v[9]=p,v[13]=m,v[2]=h,v[6]=S,v[10]=x,v[14]=g,v[3]=M,v[7]=E,v[11]=C,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new au().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinant()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const i=this.elements,r=t.elements,l=1/Ds.setFromMatrixColumn(t,0).length(),c=1/Ds.setFromMatrixColumn(t,1).length(),d=1/Ds.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,c=t.z,d=Math.cos(r),p=Math.sin(r),m=Math.cos(l),h=Math.sin(l),S=Math.cos(c),x=Math.sin(c);if(t.order==="XYZ"){const g=d*S,M=d*x,E=p*S,C=p*x;i[0]=m*S,i[4]=-m*x,i[8]=h,i[1]=M+E*h,i[5]=g-C*h,i[9]=-p*m,i[2]=C-g*h,i[6]=E+M*h,i[10]=d*m}else if(t.order==="YXZ"){const g=m*S,M=m*x,E=h*S,C=h*x;i[0]=g+C*p,i[4]=E*p-M,i[8]=d*h,i[1]=d*x,i[5]=d*S,i[9]=-p,i[2]=M*p-E,i[6]=C+g*p,i[10]=d*m}else if(t.order==="ZXY"){const g=m*S,M=m*x,E=h*S,C=h*x;i[0]=g-C*p,i[4]=-d*x,i[8]=E+M*p,i[1]=M+E*p,i[5]=d*S,i[9]=C-g*p,i[2]=-d*h,i[6]=p,i[10]=d*m}else if(t.order==="ZYX"){const g=d*S,M=d*x,E=p*S,C=p*x;i[0]=m*S,i[4]=E*h-M,i[8]=g*h+C,i[1]=m*x,i[5]=C*h+g,i[9]=M*h-E,i[2]=-h,i[6]=p*m,i[10]=d*m}else if(t.order==="YZX"){const g=d*m,M=d*h,E=p*m,C=p*h;i[0]=m*S,i[4]=C-g*x,i[8]=E*x+M,i[1]=x,i[5]=d*S,i[9]=-p*S,i[2]=-h*S,i[6]=M*x+E,i[10]=g-C*x}else if(t.order==="XZY"){const g=d*m,M=d*h,E=p*m,C=p*h;i[0]=m*S,i[4]=-x,i[8]=h*S,i[1]=g*x+C,i[5]=d*S,i[9]=M*x-E,i[2]=E*x-M,i[6]=p*S,i[10]=C*x+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jy,t,Wy)}lookAt(t,i,r){const l=this.elements;return pi.subVectors(t,i),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),lr.crossVectors(r,pi),lr.lengthSq()===0&&(Math.abs(r.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),lr.crossVectors(r,pi)),lr.normalize(),gc.crossVectors(pi,lr),l[0]=lr.x,l[4]=gc.x,l[8]=pi.x,l[1]=lr.y,l[5]=gc.y,l[9]=pi.y,l[2]=lr.z,l[6]=gc.z,l[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,d=r[0],p=r[4],m=r[8],h=r[12],S=r[1],x=r[5],g=r[9],M=r[13],E=r[2],C=r[6],y=r[10],v=r[14],w=r[3],P=r[7],L=r[11],V=r[15],I=l[0],z=l[4],T=l[8],F=l[12],Q=l[1],G=l[5],Z=l[9],he=l[13],_e=l[2],W=l[6],N=l[10],B=l[14],Y=l[3],fe=l[7],be=l[11],O=l[15];return c[0]=d*I+p*Q+m*_e+h*Y,c[4]=d*z+p*G+m*W+h*fe,c[8]=d*T+p*Z+m*N+h*be,c[12]=d*F+p*he+m*B+h*O,c[1]=S*I+x*Q+g*_e+M*Y,c[5]=S*z+x*G+g*W+M*fe,c[9]=S*T+x*Z+g*N+M*be,c[13]=S*F+x*he+g*B+M*O,c[2]=E*I+C*Q+y*_e+v*Y,c[6]=E*z+C*G+y*W+v*fe,c[10]=E*T+C*Z+y*N+v*be,c[14]=E*F+C*he+y*B+v*O,c[3]=w*I+P*Q+L*_e+V*Y,c[7]=w*z+P*G+L*W+V*fe,c[11]=w*T+P*Z+L*N+V*be,c[15]=w*F+P*he+L*B+V*O,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],c=t[12],d=t[1],p=t[5],m=t[9],h=t[13],S=t[2],x=t[6],g=t[10],M=t[14],E=t[3],C=t[7],y=t[11],v=t[15],w=m*M-h*g,P=p*M-h*x,L=p*g-m*x,V=d*M-h*S,I=d*g-m*S,z=d*x-p*S;return i*(C*w-y*P+v*L)-r*(E*w-y*V+v*I)+l*(E*P-C*V+v*z)-c*(E*L-C*I+y*z)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],d=t[4],p=t[5],m=t[6],h=t[7],S=t[8],x=t[9],g=t[10],M=t[11],E=t[12],C=t[13],y=t[14],v=t[15],w=i*p-r*d,P=i*m-l*d,L=i*h-c*d,V=r*m-l*p,I=r*h-c*p,z=l*h-c*m,T=S*C-x*E,F=S*y-g*E,Q=S*v-M*E,G=x*y-g*C,Z=x*v-M*C,he=g*v-M*y,_e=w*he-P*Z+L*G+V*Q-I*F+z*T;if(_e===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/_e;return t[0]=(p*he-m*Z+h*G)*W,t[1]=(l*Z-r*he-c*G)*W,t[2]=(C*z-y*I+v*V)*W,t[3]=(g*I-x*z-M*V)*W,t[4]=(m*Q-d*he-h*F)*W,t[5]=(i*he-l*Q+c*F)*W,t[6]=(y*L-E*z-v*P)*W,t[7]=(S*z-g*L+M*P)*W,t[8]=(d*Z-p*Q+h*T)*W,t[9]=(r*Q-i*Z-c*T)*W,t[10]=(E*I-C*L+v*w)*W,t[11]=(x*L-S*I-M*w)*W,t[12]=(p*F-d*G-m*T)*W,t[13]=(i*G-r*F+l*T)*W,t[14]=(C*P-E*V-y*w)*W,t[15]=(S*V-x*P+g*w)*W,this}scale(t){const i=this.elements,r=t.x,l=t.y,c=t.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,d=t.x,p=t.y,m=t.z,h=c*d,S=c*p;return this.set(h*d+r,h*p-l*m,h*m+l*p,0,h*p+l*m,S*p+r,S*m-l*d,0,h*m-l*p,S*m+l*d,c*m*m+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,c,d){return this.set(1,r,c,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,c=i._x,d=i._y,p=i._z,m=i._w,h=c+c,S=d+d,x=p+p,g=c*h,M=c*S,E=c*x,C=d*S,y=d*x,v=p*x,w=m*h,P=m*S,L=m*x,V=r.x,I=r.y,z=r.z;return l[0]=(1-(C+v))*V,l[1]=(M+L)*V,l[2]=(E-P)*V,l[3]=0,l[4]=(M-L)*I,l[5]=(1-(g+v))*I,l[6]=(y+w)*I,l[7]=0,l[8]=(E+P)*z,l[9]=(y-w)*z,l[10]=(1-(g+C))*z,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const c=this.determinant();if(c===0)return r.set(1,1,1),i.identity(),this;let d=Ds.set(l[0],l[1],l[2]).length();const p=Ds.set(l[4],l[5],l[6]).length(),m=Ds.set(l[8],l[9],l[10]).length();c<0&&(d=-d),Pi.copy(this);const h=1/d,S=1/p,x=1/m;return Pi.elements[0]*=h,Pi.elements[1]*=h,Pi.elements[2]*=h,Pi.elements[4]*=S,Pi.elements[5]*=S,Pi.elements[6]*=S,Pi.elements[8]*=x,Pi.elements[9]*=x,Pi.elements[10]*=x,i.setFromRotationMatrix(Pi),r.x=d,r.y=p,r.z=m,this}makePerspective(t,i,r,l,c,d,p=Qi,m=!1){const h=this.elements,S=2*c/(i-t),x=2*c/(r-l),g=(i+t)/(i-t),M=(r+l)/(r-l);let E,C;if(m)E=c/(d-c),C=d*c/(d-c);else if(p===Qi)E=-(d+c)/(d-c),C=-2*d*c/(d-c);else if(p===nl)E=-d/(d-c),C=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return h[0]=S,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=x,h[9]=M,h[13]=0,h[2]=0,h[6]=0,h[10]=E,h[14]=C,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,l,c,d,p=Qi,m=!1){const h=this.elements,S=2/(i-t),x=2/(r-l),g=-(i+t)/(i-t),M=-(r+l)/(r-l);let E,C;if(m)E=1/(d-c),C=d/(d-c);else if(p===Qi)E=-2/(d-c),C=-(d+c)/(d-c);else if(p===nl)E=-1/(d-c),C=-c/(d-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return h[0]=S,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=x,h[9]=0,h[13]=M,h[2]=0,h[6]=0,h[10]=E,h[14]=C,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};au.prototype.isMatrix4=!0;let ln=au;const Ds=new ee,Pi=new ln,jy=new ee(0,0,0),Wy=new ee(1,1,1),lr=new ee,gc=new ee,pi=new ee,m_=new ln,g_=new Ks;class xr{constructor(t=0,i=0,r=0,l=xr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,c=l[0],d=l[4],p=l[8],m=l[1],h=l[5],S=l[9],x=l[2],g=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Et(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-S,M),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(p,M),this._z=Math.atan2(m,h)):(this._y=Math.atan2(-x,c),this._z=0);break;case"ZXY":this._x=Math.asin(Et(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-x,M),this._z=Math.atan2(-d,h)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Et(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(g,M),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-d,h));break;case"YZX":this._z=Math.asin(Et(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-S,h),this._y=Math.atan2(-x,c)):(this._x=0,this._y=Math.atan2(p,M));break;case"XZY":this._z=Math.asin(-Et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(p,c)):(this._x=Math.atan2(-S,M),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return m_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(m_,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return g_.setFromEuler(this),this.setFromQuaternion(g_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xr.DEFAULT_ORDER="XYZ";class bx{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qy=0;const __=new ee,Ns=new Ks,ya=new ln,_c=new ee,jo=new ee,Yy=new ee,Zy=new Ks,x_=new ee(1,0,0),v_=new ee(0,1,0),S_=new ee(0,0,1),y_={type:"added"},Ky={type:"removed"},Us={type:"childadded",child:null},Rd={type:"childremoved",child:null};class Yn extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=il(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yn.DEFAULT_UP.clone();const t=new ee,i=new xr,r=new Ks,l=new ee(1,1,1);function c(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new ln},normalMatrix:{value:new st}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=Yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Ns.setFromAxisAngle(t,i),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,i){return Ns.setFromAxisAngle(t,i),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(x_,t)}rotateY(t){return this.rotateOnAxis(v_,t)}rotateZ(t){return this.rotateOnAxis(S_,t)}translateOnAxis(t,i){return __.copy(t).applyQuaternion(this.quaternion),this.position.add(__.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(x_,t)}translateY(t){return this.translateOnAxis(v_,t)}translateZ(t){return this.translateOnAxis(S_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?_c.copy(t):_c.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(jo,_c,this.up):ya.lookAt(_c,jo,this.up),this.quaternion.setFromRotationMatrix(ya),l&&(ya.extractRotation(l.matrixWorld),Ns.setFromRotationMatrix(ya),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Rt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(y_),Us.child=t,this.dispatchEvent(Us),Us.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Ky),Rd.child=t,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ya.multiply(t.parent.matrixWorld)),t.applyMatrix4(ya),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(y_),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,t,Yy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,Zy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,r=t.y,l=t.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*r-c[8]*l,c[13]+=r-c[1]*i-c[5]*r-c[9]*l,c[14]+=l-c[2]*i-c[6]*r-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(p,m){return p[m.uuid]===void 0&&(p[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const m=p.shapes;if(Array.isArray(m))for(let h=0,S=m.length;h<S;h++){const x=m[h];c(t.shapes,x)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let m=0,h=this.material.length;m<h;m++)p.push(c(t.materials,this.material[m]));l.material=p}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){const m=this.animations[p];l.animations.push(c(t.animations,m))}}if(i){const p=d(t.geometries),m=d(t.materials),h=d(t.textures),S=d(t.images),x=d(t.shapes),g=d(t.skeletons),M=d(t.animations),E=d(t.nodes);p.length>0&&(r.geometries=p),m.length>0&&(r.materials=m),h.length>0&&(r.textures=h),S.length>0&&(r.images=S),x.length>0&&(r.shapes=x),g.length>0&&(r.skeletons=g),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=l,r;function d(p){const m=[];for(const h in p){const S=p[h];delete S.metadata,m.push(S)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}}Yn.DEFAULT_UP=new ee(0,1,0);Yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Vs extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qy={type:"move"};class Cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,c=null,d=null;const p=this._targetRay,m=this._grip,h=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(h&&t.hand){d=!0;for(const C of t.hand.values()){const y=i.getJointPose(C,r),v=this._getHandJoint(h,C);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}const S=h.joints["index-finger-tip"],x=h.joints["thumb-tip"],g=S.position.distanceTo(x.position),M=.02,E=.005;h.inputState.pinching&&g>M+E?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&g<=M-E&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:t,target:this})));p!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(Qy)))}return p!==null&&(p.visible=l!==null),m!==null&&(m.visible=c!==null),h!==null&&(h.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new Vs;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}const Ex={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},xc={h:0,s:0,l:0};function wd(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Tt{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,bt.colorSpaceToWorking(this,i),this}setRGB(t,i,r,l=bt.workingColorSpace){return this.r=t,this.g=i,this.b=r,bt.colorSpaceToWorking(this,l),this}setHSL(t,i,r,l=bt.workingColorSpace){if(t=Fy(t,1),i=Et(i,0,1),r=Et(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,d=2*r-c;this.r=wd(d,c,t+1/3),this.g=wd(d,c,t),this.b=wd(d,c,t-1/3)}return bt.colorSpaceToWorking(this,l),this}setStyle(t,i=Ci){function r(c){c!==void 0&&parseFloat(c)<1&&it("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const d=l[1],p=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:it("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);it("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ci){const r=Ex[t.toLowerCase()];return r!==void 0?this.setHex(r,i):it("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wa(t.r),this.g=wa(t.g),this.b=wa(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ci){return bt.workingToColorSpace(zn.copy(this),t),Math.round(Et(zn.r*255,0,255))*65536+Math.round(Et(zn.g*255,0,255))*256+Math.round(Et(zn.b*255,0,255))}getHexString(t=Ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=bt.workingColorSpace){bt.workingToColorSpace(zn.copy(this),i);const r=zn.r,l=zn.g,c=zn.b,d=Math.max(r,l,c),p=Math.min(r,l,c);let m,h;const S=(p+d)/2;if(p===d)m=0,h=0;else{const x=d-p;switch(h=S<=.5?x/(d+p):x/(2-d-p),d){case r:m=(l-c)/x+(l<c?6:0);break;case l:m=(c-r)/x+2;break;case c:m=(r-l)/x+4;break}m/=6}return t.h=m,t.s=h,t.l=S,t}getRGB(t,i=bt.workingColorSpace){return bt.workingToColorSpace(zn.copy(this),i),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=Ci){bt.workingToColorSpace(zn.copy(this),t);const i=zn.r,r=zn.g,l=zn.b;return t!==Ci?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(cr),this.setHSL(cr.h+t,cr.s+i,cr.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(cr),t.getHSL(xc);const r=Md(cr.h,xc.h,i),l=Md(cr.s,xc.s,i),c=Md(cr.l,xc.l,i);return this.setHSL(r,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zn=new Tt;Tt.NAMES=Ex;class Jy extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ii=new ee,Ma=new ee,Dd=new ee,ba=new ee,Ls=new ee,Os=new ee,M_=new ee,Nd=new ee,Ud=new ee,Ld=new ee,Od=new on,Pd=new on,Id=new on;class wi{constructor(t=new ee,i=new ee,r=new ee){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),Ii.subVectors(t,i),l.cross(Ii);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,r,l,c){Ii.subVectors(l,i),Ma.subVectors(r,i),Dd.subVectors(t,i);const d=Ii.dot(Ii),p=Ii.dot(Ma),m=Ii.dot(Dd),h=Ma.dot(Ma),S=Ma.dot(Dd),x=d*h-p*p;if(x===0)return c.set(0,0,0),null;const g=1/x,M=(h*m-p*S)*g,E=(d*S-p*m)*g;return c.set(1-M-E,E,M)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,ba)===null?!1:ba.x>=0&&ba.y>=0&&ba.x+ba.y<=1}static getInterpolation(t,i,r,l,c,d,p,m){return this.getBarycoord(t,i,r,l,ba)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,ba.x),m.addScaledVector(d,ba.y),m.addScaledVector(p,ba.z),m)}static getInterpolatedAttribute(t,i,r,l,c,d){return Od.setScalar(0),Pd.setScalar(0),Id.setScalar(0),Od.fromBufferAttribute(t,i),Pd.fromBufferAttribute(t,r),Id.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(Od,c.x),d.addScaledVector(Pd,c.y),d.addScaledVector(Id,c.z),d}static isFrontFacing(t,i,r,l){return Ii.subVectors(r,i),Ma.subVectors(t,i),Ii.cross(Ma).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),Ma.subVectors(this.a,this.b),Ii.cross(Ma).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return wi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,l,c){return wi.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}containsPoint(t){return wi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,c=this.c;let d,p;Ls.subVectors(l,r),Os.subVectors(c,r),Nd.subVectors(t,r);const m=Ls.dot(Nd),h=Os.dot(Nd);if(m<=0&&h<=0)return i.copy(r);Ud.subVectors(t,l);const S=Ls.dot(Ud),x=Os.dot(Ud);if(S>=0&&x<=S)return i.copy(l);const g=m*x-S*h;if(g<=0&&m>=0&&S<=0)return d=m/(m-S),i.copy(r).addScaledVector(Ls,d);Ld.subVectors(t,c);const M=Ls.dot(Ld),E=Os.dot(Ld);if(E>=0&&M<=E)return i.copy(c);const C=M*h-m*E;if(C<=0&&h>=0&&E<=0)return p=h/(h-E),i.copy(r).addScaledVector(Os,p);const y=S*E-M*x;if(y<=0&&x-S>=0&&M-E>=0)return M_.subVectors(c,l),p=(x-S)/(x-S+(M-E)),i.copy(l).addScaledVector(M_,p);const v=1/(y+C+g);return d=C*v,p=g*v,i.copy(r).addScaledVector(Ls,d).addScaledVector(Os,p)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class al{constructor(t=new ee(1/0,1/0,1/0),i=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(Bi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(Bi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=Bi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let d=0,p=c.count;d<p;d++)t.isMesh===!0?t.getVertexPosition(d,Bi):Bi.fromBufferAttribute(c,d),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vc.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),vc.copy(r.boundingBox)),vc.applyMatrix4(t.matrixWorld),this.union(vc)}const l=t.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wo),Sc.subVectors(this.max,Wo),Ps.subVectors(t.a,Wo),Is.subVectors(t.b,Wo),Bs.subVectors(t.c,Wo),ur.subVectors(Is,Ps),fr.subVectors(Bs,Is),Br.subVectors(Ps,Bs);let i=[0,-ur.z,ur.y,0,-fr.z,fr.y,0,-Br.z,Br.y,ur.z,0,-ur.x,fr.z,0,-fr.x,Br.z,0,-Br.x,-ur.y,ur.x,0,-fr.y,fr.x,0,-Br.y,Br.x,0];return!Bd(i,Ps,Is,Bs,Sc)||(i=[1,0,0,0,1,0,0,0,1],!Bd(i,Ps,Is,Bs,Sc))?!1:(yc.crossVectors(ur,fr),i=[yc.x,yc.y,yc.z],Bd(i,Ps,Is,Bs,Sc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ea),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ea=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],Bi=new ee,vc=new al,Ps=new ee,Is=new ee,Bs=new ee,ur=new ee,fr=new ee,Br=new ee,Wo=new ee,Sc=new ee,yc=new ee,Fr=new ee;function Bd(o,t,i,r,l){for(let c=0,d=o.length-3;c<=d;c+=3){Fr.fromArray(o,c);const p=l.x*Math.abs(Fr.x)+l.y*Math.abs(Fr.y)+l.z*Math.abs(Fr.z),m=t.dot(Fr),h=i.dot(Fr),S=r.dot(Fr);if(Math.max(-Math.max(m,h,S),Math.min(m,h,S))>p)return!1}return!0}const xn=new ee,Mc=new At;let $y=0;class ea extends Yr{constructor(t,i,r=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$y++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=l_,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Mc.fromBufferAttribute(this,i),Mc.applyMatrix3(t),this.setXY(i,Mc.x,Mc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix3(t),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix4(t),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.applyNormalMatrix(t),this.setXYZ(i,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)xn.fromBufferAttribute(this,i),xn.transformDirection(t),this.setXYZ(i,xn.x,xn.y,xn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=Xo(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=ti(r,this.array)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Xo(i,this.array)),i}setX(t,i){return this.normalized&&(i=ti(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Xo(i,this.array)),i}setY(t,i){return this.normalized&&(i=ti(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Xo(i,this.array)),i}setZ(t,i){return this.normalized&&(i=ti(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Xo(i,this.array)),i}setW(t,i){return this.normalized&&(i=ti(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array),l=ti(l,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t*=this.itemSize,this.normalized&&(i=ti(i,this.array),r=ti(r,this.array),l=ti(l,this.array),c=ti(c,this.array)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==l_&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class Tx extends ea{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class Ax extends ea{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class Rn extends ea{constructor(t,i,r){super(new Float32Array(t),i,r)}}const eM=new al,qo=new ee,Fd=new ee;class su{constructor(t=new ee,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):eM.setFromPoints(t).getCenter(r);let l=0;for(let c=0,d=t.length;c<d;c++)l=Math.max(l,r.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qo.subVectors(t,this.center);const i=qo.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(qo,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qo.copy(t.center).add(Fd)),this.expandByPoint(qo.copy(t.center).sub(Fd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let tM=0;const Ri=new ln,zd=new Yn,Fs=new ee,mi=new al,Yo=new al,An=new ee;class xi extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tM++}),this.uuid=il(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oy(t)?Ax:Tx)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new st().getNormalMatrix(t);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,i,r){return Ri.makeTranslation(t,i,r),this.applyMatrix4(Ri),this}scale(t,i,r){return Ri.makeScale(t,i,r),this.applyMatrix4(Ri),this}lookAt(t){return zd.lookAt(t),zd.updateMatrix(),this.applyMatrix4(zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=t.length;l<c;l++){const d=t[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Rn(r,3))}else{const r=Math.min(t.length,i.count);for(let l=0;l<r;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new al);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];mi.setFromBufferAttribute(c),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new su);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(t){const r=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),i)for(let c=0,d=i.length;c<d;c++){const p=i[c];Yo.setFromBufferAttribute(p),this.morphTargetsRelative?(An.addVectors(mi.min,Yo.min),mi.expandByPoint(An),An.addVectors(mi.max,Yo.max),mi.expandByPoint(An)):(mi.expandByPoint(Yo.min),mi.expandByPoint(Yo.max))}mi.getCenter(r);let l=0;for(let c=0,d=t.count;c<d;c++)An.fromBufferAttribute(t,c),l=Math.max(l,r.distanceToSquared(An));if(i)for(let c=0,d=i.length;c<d;c++){const p=i[c],m=this.morphTargetsRelative;for(let h=0,S=p.count;h<S;h++)An.fromBufferAttribute(p,h),m&&(Fs.fromBufferAttribute(t,h),An.add(Fs)),l=Math.max(l,r.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ea(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),p=[],m=[];for(let T=0;T<r.count;T++)p[T]=new ee,m[T]=new ee;const h=new ee,S=new ee,x=new ee,g=new At,M=new At,E=new At,C=new ee,y=new ee;function v(T,F,Q){h.fromBufferAttribute(r,T),S.fromBufferAttribute(r,F),x.fromBufferAttribute(r,Q),g.fromBufferAttribute(c,T),M.fromBufferAttribute(c,F),E.fromBufferAttribute(c,Q),S.sub(h),x.sub(h),M.sub(g),E.sub(g);const G=1/(M.x*E.y-E.x*M.y);isFinite(G)&&(C.copy(S).multiplyScalar(E.y).addScaledVector(x,-M.y).multiplyScalar(G),y.copy(x).multiplyScalar(M.x).addScaledVector(S,-E.x).multiplyScalar(G),p[T].add(C),p[F].add(C),p[Q].add(C),m[T].add(y),m[F].add(y),m[Q].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,F=w.length;T<F;++T){const Q=w[T],G=Q.start,Z=Q.count;for(let he=G,_e=G+Z;he<_e;he+=3)v(t.getX(he+0),t.getX(he+1),t.getX(he+2))}const P=new ee,L=new ee,V=new ee,I=new ee;function z(T){V.fromBufferAttribute(l,T),I.copy(V);const F=p[T];P.copy(F),P.sub(V.multiplyScalar(V.dot(F))).normalize(),L.crossVectors(I,F);const G=L.dot(m[T])<0?-1:1;d.setXYZW(T,P.x,P.y,P.z,G)}for(let T=0,F=w.length;T<F;++T){const Q=w[T],G=Q.start,Z=Q.count;for(let he=G,_e=G+Z;he<_e;he+=3)z(t.getX(he+0)),z(t.getX(he+1)),z(t.getX(he+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ea(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let g=0,M=r.count;g<M;g++)r.setXYZ(g,0,0,0);const l=new ee,c=new ee,d=new ee,p=new ee,m=new ee,h=new ee,S=new ee,x=new ee;if(t)for(let g=0,M=t.count;g<M;g+=3){const E=t.getX(g+0),C=t.getX(g+1),y=t.getX(g+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,C),d.fromBufferAttribute(i,y),S.subVectors(d,c),x.subVectors(l,c),S.cross(x),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,C),h.fromBufferAttribute(r,y),p.add(S),m.add(S),h.add(S),r.setXYZ(E,p.x,p.y,p.z),r.setXYZ(C,m.x,m.y,m.z),r.setXYZ(y,h.x,h.y,h.z)}else for(let g=0,M=i.count;g<M;g+=3)l.fromBufferAttribute(i,g+0),c.fromBufferAttribute(i,g+1),d.fromBufferAttribute(i,g+2),S.subVectors(d,c),x.subVectors(l,c),S.cross(x),r.setXYZ(g+0,S.x,S.y,S.z),r.setXYZ(g+1,S.x,S.y,S.z),r.setXYZ(g+2,S.x,S.y,S.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)An.fromBufferAttribute(t,i),An.normalize(),t.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function t(p,m){const h=p.array,S=p.itemSize,x=p.normalized,g=new h.constructor(m.length*S);let M=0,E=0;for(let C=0,y=m.length;C<y;C++){p.isInterleavedBufferAttribute?M=m[C]*p.data.stride+p.offset:M=m[C]*S;for(let v=0;v<S;v++)g[E++]=h[M++]}return new ea(g,S,x)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new xi,r=this.index.array,l=this.attributes;for(const p in l){const m=l[p],h=t(m,r);i.setAttribute(p,h)}const c=this.morphAttributes;for(const p in c){const m=[],h=c[p];for(let S=0,x=h.length;S<x;S++){const g=h[S],M=t(g,r);m.push(M)}i.morphAttributes[p]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let p=0,m=d.length;p<m;p++){const h=d[p];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const h in m)m[h]!==void 0&&(t[h]=m[h]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const h=r[m];t.data.attributes[m]=h.toJSON(t.data)}const l={};let c=!1;for(const m in this.morphAttributes){const h=this.morphAttributes[m],S=[];for(let x=0,g=h.length;x<g;x++){const M=h[x];S.push(M.toJSON(t.data))}S.length>0&&(l[m]=S,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const p=this.boundingSphere;return p!==null&&(t.data.boundingSphere=p.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone());const l=t.attributes;for(const h in l){const S=l[h];this.setAttribute(h,S.clone(i))}const c=t.morphAttributes;for(const h in c){const S=[],x=c[h];for(let g=0,M=x.length;g<M;g++)S.push(x[g].clone(i));this.morphAttributes[h]=S}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let h=0,S=d.length;h<S;h++){const x=d[h];this.addGroup(x.start,x.count,x.materialIndex)}const p=t.boundingBox;p!==null&&(this.boundingBox=p.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let nM=0;class Zr extends Yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nM++}),this.uuid=il(),this.name="",this.type="Material",this.blending=ks,this.side=_r,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=ah,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=o_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){it(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){it(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(r.blending=this.blending),this.side!==_r&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==ih&&(r.blendSrc=this.blendSrc),this.blendDst!==ah&&(r.blendDst=this.blendDst),this.blendEquation!==Vr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==o_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.allowOverride===!1&&(r.allowOverride=!1),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const d=[];for(const p in c){const m=c[p];delete m.metadata,d.push(m)}return d}if(i){const c=l(t.textures),d=l(t.images);c.length>0&&(r.textures=c),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ta=new ee,Hd=new ee,bc=new ee,dr=new ee,Gd=new ee,Ec=new ee,Vd=new ee;class Rx{constructor(t=new ee,i=new ee(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ta)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ta.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ta.copy(this.origin).addScaledVector(this.direction,i),Ta.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){Hd.copy(t).add(i).multiplyScalar(.5),bc.copy(i).sub(t).normalize(),dr.copy(this.origin).sub(Hd);const c=t.distanceTo(i)*.5,d=-this.direction.dot(bc),p=dr.dot(this.direction),m=-dr.dot(bc),h=dr.lengthSq(),S=Math.abs(1-d*d);let x,g,M,E;if(S>0)if(x=d*m-p,g=d*p-m,E=c*S,x>=0)if(g>=-E)if(g<=E){const C=1/S;x*=C,g*=C,M=x*(x+d*g+2*p)+g*(d*x+g+2*m)+h}else g=c,x=Math.max(0,-(d*g+p)),M=-x*x+g*(g+2*m)+h;else g=-c,x=Math.max(0,-(d*g+p)),M=-x*x+g*(g+2*m)+h;else g<=-E?(x=Math.max(0,-(-d*c+p)),g=x>0?-c:Math.min(Math.max(-c,-m),c),M=-x*x+g*(g+2*m)+h):g<=E?(x=0,g=Math.min(Math.max(-c,-m),c),M=g*(g+2*m)+h):(x=Math.max(0,-(d*c+p)),g=x>0?c:Math.min(Math.max(-c,-m),c),M=-x*x+g*(g+2*m)+h);else g=d>0?-c:c,x=Math.max(0,-(d*g+p)),M=-x*x+g*(g+2*m)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,x),l&&l.copy(Hd).addScaledVector(bc,g),M}intersectSphere(t,i){Ta.subVectors(t.center,this.origin);const r=Ta.dot(this.direction),l=Ta.dot(Ta)-r*r,c=t.radius*t.radius;if(l>c)return null;const d=Math.sqrt(c-l),p=r-d,m=r+d;return m<0?null:p<0?this.at(m,i):this.at(p,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,c,d,p,m;const h=1/this.direction.x,S=1/this.direction.y,x=1/this.direction.z,g=this.origin;return h>=0?(r=(t.min.x-g.x)*h,l=(t.max.x-g.x)*h):(r=(t.max.x-g.x)*h,l=(t.min.x-g.x)*h),S>=0?(c=(t.min.y-g.y)*S,d=(t.max.y-g.y)*S):(c=(t.max.y-g.y)*S,d=(t.min.y-g.y)*S),r>d||c>l||((c>r||isNaN(r))&&(r=c),(d<l||isNaN(l))&&(l=d),x>=0?(p=(t.min.z-g.z)*x,m=(t.max.z-g.z)*x):(p=(t.max.z-g.z)*x,m=(t.min.z-g.z)*x),r>m||p>l)||((p>r||r!==r)&&(r=p),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,Ta)!==null}intersectTriangle(t,i,r,l,c){Gd.subVectors(i,t),Ec.subVectors(r,t),Vd.crossVectors(Gd,Ec);let d=this.direction.dot(Vd),p;if(d>0){if(l)return null;p=1}else if(d<0)p=-1,d=-d;else return null;dr.subVectors(this.origin,t);const m=p*this.direction.dot(Ec.crossVectors(dr,Ec));if(m<0)return null;const h=p*this.direction.dot(Gd.cross(dr));if(h<0||m+h>d)return null;const S=-p*dr.dot(Vd);return S<0?null:this.at(S/d,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fi extends Zr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=Qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const b_=new ln,zr=new Rx,Tc=new su,E_=new ee,Ac=new ee,Rc=new ee,Cc=new ee,kd=new ee,wc=new ee,T_=new ee,Dc=new ee;class an extends Yn{constructor(t=new xi,i=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}getVertexPosition(t,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,t);const p=this.morphTargetInfluences;if(c&&p){wc.set(0,0,0);for(let m=0,h=c.length;m<h;m++){const S=p[m],x=c[m];S!==0&&(kd.fromBufferAttribute(x,t),d?wc.addScaledVector(kd,S):wc.addScaledVector(kd.sub(i),S))}i.add(wc)}return i}raycast(t,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Tc.copy(r.boundingSphere),Tc.applyMatrix4(c),zr.copy(t.ray).recast(t.near),!(Tc.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Tc,E_)===null||zr.origin.distanceToSquared(E_)>(t.far-t.near)**2))&&(b_.copy(c).invert(),zr.copy(t.ray).applyMatrix4(b_),!(r.boundingBox!==null&&zr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,zr)))}_computeIntersections(t,i,r){let l;const c=this.geometry,d=this.material,p=c.index,m=c.attributes.position,h=c.attributes.uv,S=c.attributes.uv1,x=c.attributes.normal,g=c.groups,M=c.drawRange;if(p!==null)if(Array.isArray(d))for(let E=0,C=g.length;E<C;E++){const y=g[E],v=d[y.materialIndex],w=Math.max(y.start,M.start),P=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let L=w,V=P;L<V;L+=3){const I=p.getX(L),z=p.getX(L+1),T=p.getX(L+2);l=Nc(this,v,t,r,h,S,x,I,z,T),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),C=Math.min(p.count,M.start+M.count);for(let y=E,v=C;y<v;y+=3){const w=p.getX(y),P=p.getX(y+1),L=p.getX(y+2);l=Nc(this,d,t,r,h,S,x,w,P,L),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let E=0,C=g.length;E<C;E++){const y=g[E],v=d[y.materialIndex],w=Math.max(y.start,M.start),P=Math.min(m.count,Math.min(y.start+y.count,M.start+M.count));for(let L=w,V=P;L<V;L+=3){const I=L,z=L+1,T=L+2;l=Nc(this,v,t,r,h,S,x,I,z,T),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),C=Math.min(m.count,M.start+M.count);for(let y=E,v=C;y<v;y+=3){const w=y,P=y+1,L=y+2;l=Nc(this,d,t,r,h,S,x,w,P,L),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function iM(o,t,i,r,l,c,d,p){let m;if(t.side===ai?m=r.intersectTriangle(d,c,l,!0,p):m=r.intersectTriangle(l,c,d,t.side===_r,p),m===null)return null;Dc.copy(p),Dc.applyMatrix4(o.matrixWorld);const h=i.ray.origin.distanceTo(Dc);return h<i.near||h>i.far?null:{distance:h,point:Dc.clone(),object:o}}function Nc(o,t,i,r,l,c,d,p,m,h){o.getVertexPosition(p,Ac),o.getVertexPosition(m,Rc),o.getVertexPosition(h,Cc);const S=iM(o,t,i,r,Ac,Rc,Cc,T_);if(S){const x=new ee;wi.getBarycoord(T_,Ac,Rc,Cc,x),l&&(S.uv=wi.getInterpolatedAttribute(l,p,m,h,x,new At)),c&&(S.uv1=wi.getInterpolatedAttribute(c,p,m,h,x,new At)),d&&(S.normal=wi.getInterpolatedAttribute(d,p,m,h,x,new ee),S.normal.dot(r.direction)>0&&S.normal.multiplyScalar(-1));const g={a:p,b:m,c:h,normal:new ee,materialIndex:0};wi.getNormal(Ac,Rc,Cc,g.normal),S.face=g,S.barycoord=x}return S}class aM extends qn{constructor(t=null,i=1,r=1,l,c,d,p,m,h=On,S=On,x,g){super(null,d,p,m,h,S,l,c,x,g),this.isDataTexture=!0,this.image={data:t,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xd=new ee,rM=new ee,sM=new st;class Gr{constructor(t=new ee(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=Xd.subVectors(r,i).cross(rM.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,r=!0){const l=t.delta(Xd),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/c;return r===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||sM.getNormalMatrix(t),l=this.coplanarPoint(Xd).applyMatrix4(t),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hr=new su,oM=new At(.5,.5),Uc=new ee;class op{constructor(t=new Gr,i=new Gr,r=new Gr,l=new Gr,c=new Gr,d=new Gr){this.planes=[t,i,r,l,c,d]}set(t,i,r,l,c,d){const p=this.planes;return p[0].copy(t),p[1].copy(i),p[2].copy(r),p[3].copy(l),p[4].copy(c),p[5].copy(d),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=Qi,r=!1){const l=this.planes,c=t.elements,d=c[0],p=c[1],m=c[2],h=c[3],S=c[4],x=c[5],g=c[6],M=c[7],E=c[8],C=c[9],y=c[10],v=c[11],w=c[12],P=c[13],L=c[14],V=c[15];if(l[0].setComponents(h-d,M-S,v-E,V-w).normalize(),l[1].setComponents(h+d,M+S,v+E,V+w).normalize(),l[2].setComponents(h+p,M+x,v+C,V+P).normalize(),l[3].setComponents(h-p,M-x,v-C,V-P).normalize(),r)l[4].setComponents(m,g,y,L).normalize(),l[5].setComponents(h-m,M-g,v-y,V-L).normalize();else if(l[4].setComponents(h-m,M-g,v-y,V-L).normalize(),i===Qi)l[5].setComponents(h+m,M+g,v+y,V+L).normalize();else if(i===nl)l[5].setComponents(m,g,y,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(t){Hr.center.set(0,0,0);const i=oM.distanceTo(t.center);return Hr.radius=.7071067811865476+i,Hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Uc.x=l.normal.x>0?t.max.x:t.min.x,Uc.y=l.normal.y>0?t.max.y:t.min.y,Uc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zc extends Zr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const nu=new ee,iu=new ee,A_=new ln,Zo=new Rx,Lc=new su,jd=new ee,R_=new ee;class lM extends Yn{constructor(t=new xi,i=new Zc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,r=[0];for(let l=1,c=i.count;l<c;l++)nu.fromBufferAttribute(i,l-1),iu.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=nu.distanceTo(iu);t.setAttribute("lineDistance",new Rn(r,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const r=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Lc.copy(r.boundingSphere),Lc.applyMatrix4(l),Lc.radius+=c,t.ray.intersectsSphere(Lc)===!1)return;A_.copy(l).invert(),Zo.copy(t.ray).applyMatrix4(A_);const p=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=p*p,h=this.isLineSegments?2:1,S=r.index,g=r.attributes.position;if(S!==null){const M=Math.max(0,d.start),E=Math.min(S.count,d.start+d.count);for(let C=M,y=E-1;C<y;C+=h){const v=S.getX(C),w=S.getX(C+1),P=Oc(this,t,Zo,m,v,w,C);P&&i.push(P)}if(this.isLineLoop){const C=S.getX(E-1),y=S.getX(M),v=Oc(this,t,Zo,m,C,y,E-1);v&&i.push(v)}}else{const M=Math.max(0,d.start),E=Math.min(g.count,d.start+d.count);for(let C=M,y=E-1;C<y;C+=h){const v=Oc(this,t,Zo,m,C,C+1,C);v&&i.push(v)}if(this.isLineLoop){const C=Oc(this,t,Zo,m,E-1,M,E-1);C&&i.push(C)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}}function Oc(o,t,i,r,l,c,d){const p=o.geometry.attributes.position;if(nu.fromBufferAttribute(p,l),iu.fromBufferAttribute(p,c),i.distanceSqToSegment(nu,iu,jd,R_)>r)return;jd.applyMatrix4(o.matrixWorld);const h=t.ray.origin.distanceTo(jd);if(!(h<t.near||h>t.far))return{distance:h,point:R_.clone().applyMatrix4(o.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:o}}const C_=new ee,w_=new ee;class Wd extends lM{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,r=[];for(let l=0,c=i.count;l<c;l+=2)C_.fromBufferAttribute(i,l),w_.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+C_.distanceTo(w_);t.setAttribute("lineDistance",new Rn(r,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Cx extends qn{constructor(t=[],i=Wr,r,l,c,d,p,m,h,S){super(t,i,r,l,c,d,p,m,h,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qs extends qn{constructor(t,i,r=ta,l,c,d,p=On,m=On,h,S=Na,x=1){if(S!==Na&&S!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:t,height:i,depth:x};super(g,l,c,d,p,m,S,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sp(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class cM extends qs{constructor(t,i=ta,r=Wr,l,c,d=On,p=On,m,h=Na){const S={width:t,height:t,depth:1},x=[S,S,S,S,S,S];super(t,t,i,r,l,c,d,p,m,h),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class wx extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Zi extends xi{constructor(t=1,i=1,r=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:d};const p=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const m=[],h=[],S=[],x=[];let g=0,M=0;E("z","y","x",-1,-1,r,i,t,d,c,0),E("z","y","x",1,-1,r,i,-t,d,c,1),E("x","z","y",1,1,t,r,i,l,d,2),E("x","z","y",1,-1,t,r,-i,l,d,3),E("x","y","z",1,-1,t,i,r,l,c,4),E("x","y","z",-1,-1,t,i,-r,l,c,5),this.setIndex(m),this.setAttribute("position",new Rn(h,3)),this.setAttribute("normal",new Rn(S,3)),this.setAttribute("uv",new Rn(x,2));function E(C,y,v,w,P,L,V,I,z,T,F){const Q=L/z,G=V/T,Z=L/2,he=V/2,_e=I/2,W=z+1,N=T+1;let B=0,Y=0;const fe=new ee;for(let be=0;be<N;be++){const O=be*G-he;for(let J=0;J<W;J++){const Me=J*Q-Z;fe[C]=Me*w,fe[y]=O*P,fe[v]=_e,h.push(fe.x,fe.y,fe.z),fe[C]=0,fe[y]=0,fe[v]=I>0?1:-1,S.push(fe.x,fe.y,fe.z),x.push(J/z),x.push(1-be/T),B+=1}}for(let be=0;be<T;be++)for(let O=0;O<z;O++){const J=g+O+W*be,Me=g+O+W*(be+1),Ce=g+(O+1)+W*(be+1),Ne=g+(O+1)+W*be;m.push(J,Me,Ne),m.push(Me,Ce,Ne),Y+=6}p.addGroup(M,Y,F),M+=Y,g+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class lp extends xi{constructor(t=1,i=32,r=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:l},i=Math.max(3,i);const c=[],d=[],p=[],m=[],h=new ee,S=new At;d.push(0,0,0),p.push(0,0,1),m.push(.5,.5);for(let x=0,g=3;x<=i;x++,g+=3){const M=r+x/i*l;h.x=t*Math.cos(M),h.y=t*Math.sin(M),d.push(h.x,h.y,h.z),p.push(0,0,1),S.x=(d[g]/t+1)/2,S.y=(d[g+1]/t+1)/2,m.push(S.x,S.y)}for(let x=1;x<=i;x++)c.push(x,x+1,0);this.setIndex(c),this.setAttribute("position",new Rn(d,3)),this.setAttribute("normal",new Rn(p,3)),this.setAttribute("uv",new Rn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lp(t.radius,t.segments,t.thetaStart,t.thetaLength)}}const Pc=new ee,Ic=new ee,qd=new ee,Bc=new wi;class Yd extends xi{constructor(t=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:i},t!==null){const l=Math.pow(10,4),c=Math.cos(Yc*i),d=t.getIndex(),p=t.getAttribute("position"),m=d?d.count:p.count,h=[0,0,0],S=["a","b","c"],x=new Array(3),g={},M=[];for(let E=0;E<m;E+=3){d?(h[0]=d.getX(E),h[1]=d.getX(E+1),h[2]=d.getX(E+2)):(h[0]=E,h[1]=E+1,h[2]=E+2);const{a:C,b:y,c:v}=Bc;if(C.fromBufferAttribute(p,h[0]),y.fromBufferAttribute(p,h[1]),v.fromBufferAttribute(p,h[2]),Bc.getNormal(qd),x[0]=`${Math.round(C.x*l)},${Math.round(C.y*l)},${Math.round(C.z*l)}`,x[1]=`${Math.round(y.x*l)},${Math.round(y.y*l)},${Math.round(y.z*l)}`,x[2]=`${Math.round(v.x*l)},${Math.round(v.y*l)},${Math.round(v.z*l)}`,!(x[0]===x[1]||x[1]===x[2]||x[2]===x[0]))for(let w=0;w<3;w++){const P=(w+1)%3,L=x[w],V=x[P],I=Bc[S[w]],z=Bc[S[P]],T=`${L}_${V}`,F=`${V}_${L}`;F in g&&g[F]?(qd.dot(g[F].normal)<=c&&(M.push(I.x,I.y,I.z),M.push(z.x,z.y,z.z)),g[F]=null):T in g||(g[T]={index0:h[w],index1:h[P],normal:qd.clone()})}}for(const E in g)if(g[E]){const{index0:C,index1:y}=g[E];Pc.fromBufferAttribute(p,C),Ic.fromBufferAttribute(p,y),M.push(Pc.x,Pc.y,Pc.z),M.push(Ic.x,Ic.y,Ic.z)}this.setAttribute("position",new Rn(M,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Ys extends xi{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const c=t/2,d=i/2,p=Math.floor(r),m=Math.floor(l),h=p+1,S=m+1,x=t/p,g=i/m,M=[],E=[],C=[],y=[];for(let v=0;v<S;v++){const w=v*g-d;for(let P=0;P<h;P++){const L=P*x-c;E.push(L,-w,0),C.push(0,0,1),y.push(P/p),y.push(1-v/m)}}for(let v=0;v<m;v++)for(let w=0;w<p;w++){const P=w+h*v,L=w+h*(v+1),V=w+1+h*(v+1),I=w+1+h*v;M.push(P,L,I),M.push(L,V,I)}this.setIndex(M),this.setAttribute("position",new Rn(E,3)),this.setAttribute("normal",new Rn(C,3)),this.setAttribute("uv",new Rn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.width,t.height,t.widthSegments,t.heightSegments)}}class cp extends xi{constructor(t=.5,i=1,r=32,l=1,c=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:l,thetaStart:c,thetaLength:d},r=Math.max(3,r),l=Math.max(1,l);const p=[],m=[],h=[],S=[];let x=t;const g=(i-t)/l,M=new ee,E=new At;for(let C=0;C<=l;C++){for(let y=0;y<=r;y++){const v=c+y/r*d;M.x=x*Math.cos(v),M.y=x*Math.sin(v),m.push(M.x,M.y,M.z),h.push(0,0,1),E.x=(M.x/i+1)/2,E.y=(M.y/i+1)/2,S.push(E.x,E.y)}x+=g}for(let C=0;C<l;C++){const y=C*(r+1);for(let v=0;v<r;v++){const w=v+y,P=w,L=w+r+1,V=w+r+2,I=w+1;p.push(P,L,I),p.push(L,V,I)}}this.setIndex(p),this.setAttribute("position",new Rn(m,3)),this.setAttribute("normal",new Rn(h,3)),this.setAttribute("uv",new Rn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cp(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}function Zs(o){const t={};for(const i in o){t[i]={};for(const r in o[i]){const l=o[i][r];if(D_(l))l.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone();else if(Array.isArray(l))if(D_(l[0])){const c=[];for(let d=0,p=l.length;d<p;d++)c[d]=l[d].clone();t[i][r]=c}else t[i][r]=l.slice();else t[i][r]=l}}return t}function Wn(o){const t={};for(let i=0;i<o.length;i++){const r=Zs(o[i]);for(const l in r)t[l]=r[l]}return t}function D_(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function uM(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function Dx(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bt.workingColorSpace}const fM={clone:Zs,merge:Wn};var dM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class na extends Zr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dM,this.fragmentShader=hM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=uM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class pM extends na{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mM extends Zr{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Tt(16777215),this.specular=new Tt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=Qh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gM extends Zr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ay,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _M extends Zr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Nx extends Yn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=i}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}const Zd=new ln,N_=new ee,U_=new ee;class xM{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new ln,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new op,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,r=this.matrix;N_.setFromMatrixPosition(t.matrixWorld),i.position.copy(N_),U_.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(U_),i.updateMatrixWorld(),Zd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zd,i.coordinateSystem,i.reversedDepth),i.coordinateSystem===nl||i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Zd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Fc=new ee,zc=new Ks,Wi=new ee;class Ux extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fc,zc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,zc,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorld.decompose(Fc,zc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,zc,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const hr=new ee,L_=new At,O_=new At;class gi extends Ux{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Wh*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Yc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wh*2*Math.atan(Math.tan(Yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,r){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-t/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(hr.x,hr.y).multiplyScalar(-t/hr.z)}getViewSize(t,i){return this.getViewBounds(t,L_,O_),i.subVectors(O_,L_)}setViewOffset(t,i,r,l,c,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Yc*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,h=d.fullHeight;c+=d.offsetX*l/m,i-=d.offsetY*r/h,l*=d.width/m,r*=d.height/h}const p=this.filmOffset;p!==0&&(c+=t*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class vM extends xM{constructor(){super(new gi(90,1,.5,500)),this.isPointLightShadow=!0}}class SM extends Nx{constructor(t,i,r=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=l,this.shadow=new vM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class Lx extends Ux{constructor(t=-1,i=1,r=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-t,d=r+t,p=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=h*this.view.offsetX,d=c+h*this.view.width,p-=S*this.view.offsetY,m=p-S*this.view.height}this.projectionMatrix.makeOrthographic(c,d,p,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class yM extends Nx{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const zs=-90,Hs=1;class MM extends Yn{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new gi(zs,Hs,t,i);l.layers=this.layers,this.add(l);const c=new gi(zs,Hs,t,i);c.layers=this.layers,this.add(c);const d=new gi(zs,Hs,t,i);d.layers=this.layers,this.add(d);const p=new gi(zs,Hs,t,i);p.layers=this.layers,this.add(p);const m=new gi(zs,Hs,t,i);m.layers=this.layers,this.add(m);const h=new gi(zs,Hs,t,i);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,c,d,p,m]=i;for(const h of i)this.remove(h);if(t===Qi)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===nl)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of i)this.add(h),h.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,d,p,m,h,S]=this.children,x=t.getRenderTarget(),g=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(r,0,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,c),t.setRenderTarget(r,1,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(r,2,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(r,3,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),t.setRenderTarget(r,4,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),r.texture.generateMipmaps=C,t.setRenderTarget(r,5,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,S),t.setRenderTarget(x,g,M),t.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class bM extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const pp=class pp{constructor(t,i,r,l){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,l)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,l){const c=this.elements;return c[0]=t,c[2]=i,c[1]=r,c[3]=l,this}};pp.prototype.isMatrix2=!0;let P_=pp;function I_(o,t,i,r){const l=EM(r);switch(i){case xx:return o*t;case Sx:return o*t/l.components*l.byteLength;case tp:return o*t/l.components*l.byteLength;case qr:return o*t*2/l.components*l.byteLength;case np:return o*t*2/l.components*l.byteLength;case vx:return o*t*3/l.components*l.byteLength;case zi:return o*t*4/l.components*l.byteLength;case ip:return o*t*4/l.components*l.byteLength;case Xc:case jc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Wc:case qc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case mh:case _h:return Math.max(o,16)*Math.max(t,8)/4;case ph:case gh:return Math.max(o,8)*Math.max(t,8)/2;case xh:case vh:case yh:case Mh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Sh:case Qc:case bh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Th:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case wh:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Uh:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Ph:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Bh:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Fh:case zh:case Hh:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Gh:case Vh:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Jc:case kh:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function EM(o){switch(o){case _i:case px:return{byteLength:1,components:1};case el:case mx:case Da:return{byteLength:2,components:1};case $h:case ep:return{byteLength:2,components:4};case ta:case Jh:case Ki:return{byteLength:4,components:1};case gx:case _x:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kh}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ox(){let o=null,t=!1,i=null,r=null;function l(c,d){i(c,d),r=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&o!==null&&(r=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function TM(o){const t=new WeakMap;function i(p,m){const h=p.array,S=p.usage,x=h.byteLength,g=o.createBuffer();o.bindBuffer(m,g),o.bufferData(m,h,S),p.onUploadCallback();let M;if(h instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)M=o.HALF_FLOAT;else if(h instanceof Uint16Array)p.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(h instanceof Int16Array)M=o.SHORT;else if(h instanceof Uint32Array)M=o.UNSIGNED_INT;else if(h instanceof Int32Array)M=o.INT;else if(h instanceof Int8Array)M=o.BYTE;else if(h instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:M,bytesPerElement:h.BYTES_PER_ELEMENT,version:p.version,size:x}}function r(p,m,h){const S=m.array,x=m.updateRanges;if(o.bindBuffer(h,p),x.length===0)o.bufferSubData(h,0,S);else{x.sort((M,E)=>M.start-E.start);let g=0;for(let M=1;M<x.length;M++){const E=x[g],C=x[M];C.start<=E.start+E.count+1?E.count=Math.max(E.count,C.start+C.count-E.start):(++g,x[g]=C)}x.length=g+1;for(let M=0,E=x.length;M<E;M++){const C=x[M];o.bufferSubData(h,C.start*S.BYTES_PER_ELEMENT,S,C.start,C.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),t.get(p)}function c(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=t.get(p);m&&(o.deleteBuffer(m.buffer),t.delete(p))}function d(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const S=t.get(p);(!S||S.version<p.version)&&t.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const h=t.get(p);if(h===void 0)t.set(p,i(p,m));else if(h.version<p.version){if(h.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,p,m),h.version=p.version}}return{get:l,remove:c,update:d}}var AM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,RM=`#ifdef USE_ALPHAHASH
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
#endif`,CM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,DM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,NM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,UM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,LM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,OM=`#ifdef USE_BATCHING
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
#endif`,PM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,IM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,BM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,FM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zM=`#ifdef USE_IRIDESCENCE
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
#endif`,HM=`#ifdef USE_BUMPMAP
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
#endif`,GM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,VM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,XM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,WM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,YM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ZM=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,KM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,QM=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,JM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$M=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nb="gl_FragColor = linearToOutputTexel( gl_FragColor );",ib=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ab=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,rb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sb=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ub=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,db=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_b=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,xb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Eb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tb=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ab=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cb=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,wb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ub=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ob=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ib=`#if defined( USE_POINTS_UV )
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
#endif`,Bb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vb=`#ifdef USE_MORPHTARGETS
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
#endif`,kb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zb=`#ifdef USE_NORMALMAP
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
#endif`,Kb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$b=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,uE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,fE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,dE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hE=`#ifdef USE_SKINNING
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
#endif`,pE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mE=`#ifdef USE_SKINNING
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
#endif`,gE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_E=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,SE=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yE=`#ifdef USE_TRANSMISSION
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
#endif`,ME=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const AE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RE=`uniform sampler2D t2D;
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
}`,CE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UE=`#include <common>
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
}`,LE=`#if DEPTH_PACKING == 3200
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
}`,OE=`#define DISTANCE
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
}`,PE=`#define DISTANCE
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
void main () {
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
}`,IE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FE=`uniform float scale;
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
}`,zE=`uniform vec3 diffuse;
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
}`,HE=`#include <common>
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
}`,GE=`uniform vec3 diffuse;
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
}`,VE=`#define LAMBERT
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
}`,kE=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,XE=`#define MATCAP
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
}`,jE=`#define MATCAP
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
}`,WE=`#define NORMAL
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
}`,qE=`#define NORMAL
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
}`,YE=`#define PHONG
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
}`,ZE=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,KE=`#define STANDARD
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
}`,QE=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,JE=`#define TOON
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
}`,$E=`#define TOON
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
}`,eT=`uniform float size;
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
}`,tT=`uniform vec3 diffuse;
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
}`,nT=`#include <common>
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
}`,iT=`uniform vec3 color;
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
}`,aT=`uniform float rotation;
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
}`,rT=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:AM,alphahash_pars_fragment:RM,alphamap_fragment:CM,alphamap_pars_fragment:wM,alphatest_fragment:DM,alphatest_pars_fragment:NM,aomap_fragment:UM,aomap_pars_fragment:LM,batching_pars_vertex:OM,batching_vertex:PM,begin_vertex:IM,beginnormal_vertex:BM,bsdfs:FM,iridescence_fragment:zM,bumpmap_pars_fragment:HM,clipping_planes_fragment:GM,clipping_planes_pars_fragment:VM,clipping_planes_pars_vertex:kM,clipping_planes_vertex:XM,color_fragment:jM,color_pars_fragment:WM,color_pars_vertex:qM,color_vertex:YM,common:ZM,cube_uv_reflection_fragment:KM,defaultnormal_vertex:QM,displacementmap_pars_vertex:JM,displacementmap_vertex:$M,emissivemap_fragment:eb,emissivemap_pars_fragment:tb,colorspace_fragment:nb,colorspace_pars_fragment:ib,envmap_fragment:ab,envmap_common_pars_fragment:rb,envmap_pars_fragment:sb,envmap_pars_vertex:ob,envmap_physical_pars_fragment:xb,envmap_vertex:lb,fog_vertex:cb,fog_pars_vertex:ub,fog_fragment:fb,fog_pars_fragment:db,gradientmap_pars_fragment:hb,lightmap_pars_fragment:pb,lights_lambert_fragment:mb,lights_lambert_pars_fragment:gb,lights_pars_begin:_b,lights_toon_fragment:vb,lights_toon_pars_fragment:Sb,lights_phong_fragment:yb,lights_phong_pars_fragment:Mb,lights_physical_fragment:bb,lights_physical_pars_fragment:Eb,lights_fragment_begin:Tb,lights_fragment_maps:Ab,lights_fragment_end:Rb,lightprobes_pars_fragment:Cb,logdepthbuf_fragment:wb,logdepthbuf_pars_fragment:Db,logdepthbuf_pars_vertex:Nb,logdepthbuf_vertex:Ub,map_fragment:Lb,map_pars_fragment:Ob,map_particle_fragment:Pb,map_particle_pars_fragment:Ib,metalnessmap_fragment:Bb,metalnessmap_pars_fragment:Fb,morphinstance_vertex:zb,morphcolor_vertex:Hb,morphnormal_vertex:Gb,morphtarget_pars_vertex:Vb,morphtarget_vertex:kb,normal_fragment_begin:Xb,normal_fragment_maps:jb,normal_pars_fragment:Wb,normal_pars_vertex:qb,normal_vertex:Yb,normalmap_pars_fragment:Zb,clearcoat_normal_fragment_begin:Kb,clearcoat_normal_fragment_maps:Qb,clearcoat_pars_fragment:Jb,iridescence_pars_fragment:$b,opaque_fragment:eE,packing:tE,premultiplied_alpha_fragment:nE,project_vertex:iE,dithering_fragment:aE,dithering_pars_fragment:rE,roughnessmap_fragment:sE,roughnessmap_pars_fragment:oE,shadowmap_pars_fragment:lE,shadowmap_pars_vertex:cE,shadowmap_vertex:uE,shadowmask_pars_fragment:fE,skinbase_vertex:dE,skinning_pars_vertex:hE,skinning_vertex:pE,skinnormal_vertex:mE,specularmap_fragment:gE,specularmap_pars_fragment:_E,tonemapping_fragment:xE,tonemapping_pars_fragment:vE,transmission_fragment:SE,transmission_pars_fragment:yE,uv_pars_fragment:ME,uv_pars_vertex:bE,uv_vertex:EE,worldpos_vertex:TE,background_vert:AE,background_frag:RE,backgroundCube_vert:CE,backgroundCube_frag:wE,cube_vert:DE,cube_frag:NE,depth_vert:UE,depth_frag:LE,distance_vert:OE,distance_frag:PE,equirect_vert:IE,equirect_frag:BE,linedashed_vert:FE,linedashed_frag:zE,meshbasic_vert:HE,meshbasic_frag:GE,meshlambert_vert:VE,meshlambert_frag:kE,meshmatcap_vert:XE,meshmatcap_frag:jE,meshnormal_vert:WE,meshnormal_frag:qE,meshphong_vert:YE,meshphong_frag:ZE,meshphysical_vert:KE,meshphysical_frag:QE,meshtoon_vert:JE,meshtoon_frag:$E,points_vert:eT,points_frag:tT,shadow_vert:nT,shadow_frag:iT,sprite_vert:aT,sprite_frag:rT},Ge={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ee},probesMax:{value:new ee},probesResolution:{value:new ee}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Yi={basic:{uniforms:Wn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Wn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Wn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Wn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Wn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Wn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Wn([Ge.points,Ge.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Wn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Wn([Ge.common,Ge.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Wn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Wn([Ge.sprite,Ge.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Wn([Ge.common,Ge.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Wn([Ge.lights,Ge.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Yi.physical={uniforms:Wn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const Hc={r:0,b:0,g:0},sT=new ln,Px=new st;Px.set(-1,0,0,0,1,0,0,0,1);function oT(o,t,i,r,l,c){const d=new Tt(0);let p=l===!0?0:1,m,h,S=null,x=0,g=null;function M(w){let P=w.isScene===!0?w.background:null;if(P&&P.isTexture){const L=w.backgroundBlurriness>0;P=t.get(P,L)}return P}function E(w){let P=!1;const L=M(w);L===null?y(d,p):L&&L.isColor&&(y(L,1),P=!0);const V=o.xr.getEnvironmentBlendMode();V==="additive"?i.buffers.color.setClear(0,0,0,1,c):V==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||P)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function C(w,P){const L=M(P);L&&(L.isCubeTexture||L.mapping===ru)?(h===void 0&&(h=new an(new Zi(1,1,1),new na({name:"BackgroundCubeMaterial",uniforms:Zs(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(V,I,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=L,h.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sT.makeRotationFromEuler(P.backgroundRotation)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Px),h.material.toneMapped=bt.getTransfer(L.colorSpace)!==Vt,(S!==L||x!==L.version||g!==o.toneMapping)&&(h.material.needsUpdate=!0,S=L,x=L.version,g=o.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(m===void 0&&(m=new an(new Ys(2,2),new na({name:"BackgroundMaterial",uniforms:Zs(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:_r,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(m)),m.material.uniforms.t2D.value=L,m.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,m.material.toneMapped=bt.getTransfer(L.colorSpace)!==Vt,L.matrixAutoUpdate===!0&&L.updateMatrix(),m.material.uniforms.uvTransform.value.copy(L.matrix),(S!==L||x!==L.version||g!==o.toneMapping)&&(m.material.needsUpdate=!0,S=L,x=L.version,g=o.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null))}function y(w,P){w.getRGB(Hc,Dx(o)),i.buffers.color.setClear(Hc.r,Hc.g,Hc.b,P,c)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(w,P=1){d.set(w),p=P,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(w){p=w,y(d,p)},render:E,addToRenderList:C,dispose:v}}function lT(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=g(null);let c=l,d=!1;function p(G,Z,he,_e,W){let N=!1;const B=x(G,_e,he,Z);c!==B&&(c=B,h(c.object)),N=M(G,_e,he,W),N&&E(G,_e,he,W),W!==null&&t.update(W,o.ELEMENT_ARRAY_BUFFER),(N||d)&&(d=!1,L(G,Z,he,_e),W!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function m(){return o.createVertexArray()}function h(G){return o.bindVertexArray(G)}function S(G){return o.deleteVertexArray(G)}function x(G,Z,he,_e){const W=_e.wireframe===!0;let N=r[Z.id];N===void 0&&(N={},r[Z.id]=N);const B=G.isInstancedMesh===!0?G.id:0;let Y=N[B];Y===void 0&&(Y={},N[B]=Y);let fe=Y[he.id];fe===void 0&&(fe={},Y[he.id]=fe);let be=fe[W];return be===void 0&&(be=g(m()),fe[W]=be),be}function g(G){const Z=[],he=[],_e=[];for(let W=0;W<i;W++)Z[W]=0,he[W]=0,_e[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:he,attributeDivisors:_e,object:G,attributes:{},index:null}}function M(G,Z,he,_e){const W=c.attributes,N=Z.attributes;let B=0;const Y=he.getAttributes();for(const fe in Y)if(Y[fe].location>=0){const O=W[fe];let J=N[fe];if(J===void 0&&(fe==="instanceMatrix"&&G.instanceMatrix&&(J=G.instanceMatrix),fe==="instanceColor"&&G.instanceColor&&(J=G.instanceColor)),O===void 0||O.attribute!==J||J&&O.data!==J.data)return!0;B++}return c.attributesNum!==B||c.index!==_e}function E(G,Z,he,_e){const W={},N=Z.attributes;let B=0;const Y=he.getAttributes();for(const fe in Y)if(Y[fe].location>=0){let O=N[fe];O===void 0&&(fe==="instanceMatrix"&&G.instanceMatrix&&(O=G.instanceMatrix),fe==="instanceColor"&&G.instanceColor&&(O=G.instanceColor));const J={};J.attribute=O,O&&O.data&&(J.data=O.data),W[fe]=J,B++}c.attributes=W,c.attributesNum=B,c.index=_e}function C(){const G=c.newAttributes;for(let Z=0,he=G.length;Z<he;Z++)G[Z]=0}function y(G){v(G,0)}function v(G,Z){const he=c.newAttributes,_e=c.enabledAttributes,W=c.attributeDivisors;he[G]=1,_e[G]===0&&(o.enableVertexAttribArray(G),_e[G]=1),W[G]!==Z&&(o.vertexAttribDivisor(G,Z),W[G]=Z)}function w(){const G=c.newAttributes,Z=c.enabledAttributes;for(let he=0,_e=Z.length;he<_e;he++)Z[he]!==G[he]&&(o.disableVertexAttribArray(he),Z[he]=0)}function P(G,Z,he,_e,W,N,B){B===!0?o.vertexAttribIPointer(G,Z,he,W,N):o.vertexAttribPointer(G,Z,he,_e,W,N)}function L(G,Z,he,_e){C();const W=_e.attributes,N=he.getAttributes(),B=Z.defaultAttributeValues;for(const Y in N){const fe=N[Y];if(fe.location>=0){let be=W[Y];if(be===void 0&&(Y==="instanceMatrix"&&G.instanceMatrix&&(be=G.instanceMatrix),Y==="instanceColor"&&G.instanceColor&&(be=G.instanceColor)),be!==void 0){const O=be.normalized,J=be.itemSize,Me=t.get(be);if(Me===void 0)continue;const Ce=Me.buffer,Ne=Me.type,oe=Me.bytesPerElement,Ee=Ne===o.INT||Ne===o.UNSIGNED_INT||be.gpuType===Jh;if(be.isInterleavedBufferAttribute){const Ae=be.data,ze=Ae.stride,Je=be.offset;if(Ae.isInstancedInterleavedBuffer){for(let Ze=0;Ze<fe.locationSize;Ze++)v(fe.location+Ze,Ae.meshPerAttribute);G.isInstancedMesh!==!0&&_e._maxInstanceCount===void 0&&(_e._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Ze=0;Ze<fe.locationSize;Ze++)y(fe.location+Ze);o.bindBuffer(o.ARRAY_BUFFER,Ce);for(let Ze=0;Ze<fe.locationSize;Ze++)P(fe.location+Ze,J/fe.locationSize,Ne,O,ze*oe,(Je+J/fe.locationSize*Ze)*oe,Ee)}else{if(be.isInstancedBufferAttribute){for(let Ae=0;Ae<fe.locationSize;Ae++)v(fe.location+Ae,be.meshPerAttribute);G.isInstancedMesh!==!0&&_e._maxInstanceCount===void 0&&(_e._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ae=0;Ae<fe.locationSize;Ae++)y(fe.location+Ae);o.bindBuffer(o.ARRAY_BUFFER,Ce);for(let Ae=0;Ae<fe.locationSize;Ae++)P(fe.location+Ae,J/fe.locationSize,Ne,O,J*oe,J/fe.locationSize*Ae*oe,Ee)}}else if(B!==void 0){const O=B[Y];if(O!==void 0)switch(O.length){case 2:o.vertexAttrib2fv(fe.location,O);break;case 3:o.vertexAttrib3fv(fe.location,O);break;case 4:o.vertexAttrib4fv(fe.location,O);break;default:o.vertexAttrib1fv(fe.location,O)}}}}w()}function V(){F();for(const G in r){const Z=r[G];for(const he in Z){const _e=Z[he];for(const W in _e){const N=_e[W];for(const B in N)S(N[B].object),delete N[B];delete _e[W]}}delete r[G]}}function I(G){if(r[G.id]===void 0)return;const Z=r[G.id];for(const he in Z){const _e=Z[he];for(const W in _e){const N=_e[W];for(const B in N)S(N[B].object),delete N[B];delete _e[W]}}delete r[G.id]}function z(G){for(const Z in r){const he=r[Z];for(const _e in he){const W=he[_e];if(W[G.id]===void 0)continue;const N=W[G.id];for(const B in N)S(N[B].object),delete N[B];delete W[G.id]}}}function T(G){for(const Z in r){const he=r[Z],_e=G.isInstancedMesh===!0?G.id:0,W=he[_e];if(W!==void 0){for(const N in W){const B=W[N];for(const Y in B)S(B[Y].object),delete B[Y];delete W[N]}delete he[_e],Object.keys(he).length===0&&delete r[Z]}}}function F(){Q(),d=!0,c!==l&&(c=l,h(c.object))}function Q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:F,resetDefaultState:Q,dispose:V,releaseStatesOfGeometry:I,releaseStatesOfObject:T,releaseStatesOfProgram:z,initAttributes:C,enableAttribute:y,disableUnusedAttributes:w}}function cT(o,t,i){let r;function l(m){r=m}function c(m,h){o.drawArrays(r,m,h),i.update(h,r,1)}function d(m,h,S){S!==0&&(o.drawArraysInstanced(r,m,h,S),i.update(h,r,S))}function p(m,h,S){if(S===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,h,0,S);let g=0;for(let M=0;M<S;M++)g+=h[M];i.update(g,r,1)}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=p}function uT(o,t,i,r){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(z){return!(z!==zi&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(z){const T=z===Da&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==_i&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Ki&&!T)}function m(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp";const S=m(h);S!==h&&(it("WebGLRenderer:",h,"not supported, using",S,"instead."),h=S);const x=i.logarithmicDepthBuffer===!0,g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control");i.reversedDepthBuffer===!0&&g===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),w=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),L=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=o.getParameter(o.MAX_SAMPLES),I=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:p,precision:h,logarithmicDepthBuffer:x,reversedDepthBuffer:g,maxTextures:M,maxVertexTextures:E,maxTextureSize:C,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:w,maxVaryings:P,maxFragmentUniforms:L,maxSamples:V,samples:I}}function fT(o){const t=this;let i=null,r=0,l=!1,c=!1;const d=new Gr,p=new st,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(x,g){const M=x.length!==0||g||r!==0||l;return l=g,r=x.length,M},this.beginShadows=function(){c=!0,S(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(x,g){i=S(x,g,0)},this.setState=function(x,g,M){const E=x.clippingPlanes,C=x.clipIntersection,y=x.clipShadows,v=o.get(x);if(!l||E===null||E.length===0||c&&!y)c?S(null):h();else{const w=c?0:r,P=w*4;let L=v.clippingState||null;m.value=L,L=S(E,g,P,M);for(let V=0;V!==P;++V)L[V]=i[V];v.clippingState=L,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=w}};function h(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function S(x,g,M,E){const C=x!==null?x.length:0;let y=null;if(C!==0){if(y=m.value,E!==!0||y===null){const v=M+C*4,w=g.matrixWorldInverse;p.getNormalMatrix(w),(y===null||y.length<v)&&(y=new Float32Array(v));for(let P=0,L=M;P!==C;++P,L+=4)d.copy(x[P]).applyMatrix4(w,p),d.normal.toArray(y,L),y[L+3]=d.constant}m.value=y,m.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,y}}const gr=4,B_=[.125,.215,.35,.446,.526,.582],kr=20,dT=256,Ko=new Lx,F_=new Tt;let Kd=null,Qd=0,Jd=0,$d=!1;const hT=new ee;class z_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,i=0,r=.1,l=100,c={}){const{size:d=256,position:p=hT}=c;Kd=this._renderer.getRenderTarget(),Qd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(t,r,l,m,p),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Kd,Qd,Jd),this._renderer.xr.enabled=$d,t.scissorTest=!1,Gs(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Wr||t.mapping===Ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kd=this._renderer.getRenderTarget(),Qd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Da,format:zi,colorSpace:$c,depthBuffer:!1},l=H_(t,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H_(t,i,r);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=pT(c)),this._blurMaterial=gT(c,t,i),this._ggxMaterial=mT(c,t,i)}return l}_compileMaterial(t){const i=new an(new xi,t);this._renderer.compile(i,Ko)}_sceneToCubeUV(t,i,r,l,c){const m=new gi(90,1,i,r),h=[1,-1,1,1,1,1],S=[1,1,1,-1,-1,-1],x=this._renderer,g=x.autoClear,M=x.toneMapping;x.getClearColor(F_),x.toneMapping=Ji,x.autoClear=!1,x.state.buffers.depth.getReversed()&&(x.setRenderTarget(l),x.clearDepth(),x.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new an(new Zi,new Fi({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,y=C.material;let v=!1;const w=t.background;w?w.isColor&&(y.color.copy(w),t.background=null,v=!0):(y.color.copy(F_),v=!0);for(let P=0;P<6;P++){const L=P%3;L===0?(m.up.set(0,h[P],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+S[P],c.y,c.z)):L===1?(m.up.set(0,0,h[P]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+S[P],c.z)):(m.up.set(0,h[P],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+S[P]));const V=this._cubeSize;Gs(l,L*V,P>2?V:0,V,V),x.setRenderTarget(l),v&&x.render(C,m),x.render(t,m)}x.toneMapping=M,x.autoClear=g,t.background=w}_textureToCubeUV(t,i){const r=this._renderer,l=t.mapping===Wr||t.mapping===Ws;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=V_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=G_());const c=l?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=c;const p=c.uniforms;p.envMap.value=t;const m=this._cubeSize;Gs(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(d,Ko)}_applyPMREM(t){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(t,c-1,c);i.autoClear=r}_applyGGXFilter(t,i,r){const l=this._renderer,c=this._pingPongRenderTarget,d=this._ggxMaterial,p=this._lodMeshes[r];p.material=d;const m=d.uniforms,h=r/(this._lodMeshes.length-1),S=i/(this._lodMeshes.length-1),x=Math.sqrt(h*h-S*S),g=0+h*1.25,M=x*g,{_lodMax:E}=this,C=this._sizeLods[r],y=3*C*(r>E-gr?r-E+gr:0),v=4*(this._cubeSize-C);m.envMap.value=t.texture,m.roughness.value=M,m.mipInt.value=E-i,Gs(c,y,v,3*C,2*C),l.setRenderTarget(c),l.render(p,Ko),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=E-r,Gs(t,y,v,3*C,2*C),l.setRenderTarget(t),l.render(p,Ko)}_blur(t,i,r,l,c){const d=this._pingPongRenderTarget;this._halfBlur(t,d,i,r,l,"latitudinal",c),this._halfBlur(d,t,r,r,l,"longitudinal",c)}_halfBlur(t,i,r,l,c,d,p){const m=this._renderer,h=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&Rt("blur direction must be either latitudinal or longitudinal!");const S=3,x=this._lodMeshes[l];x.material=h;const g=h.uniforms,M=this._sizeLods[r]-1,E=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*kr-1),C=c/E,y=isFinite(c)?1+Math.floor(S*C):kr;y>kr&&it(`sigmaRadians, ${c}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${kr}`);const v=[];let w=0;for(let z=0;z<kr;++z){const T=z/C,F=Math.exp(-T*T/2);v.push(F),z===0?w+=F:z<y&&(w+=2*F)}for(let z=0;z<v.length;z++)v[z]=v[z]/w;g.envMap.value=t.texture,g.samples.value=y,g.weights.value=v,g.latitudinal.value=d==="latitudinal",p&&(g.poleAxis.value=p);const{_lodMax:P}=this;g.dTheta.value=E,g.mipInt.value=P-r;const L=this._sizeLods[l],V=3*L*(l>P-gr?l-P+gr:0),I=4*(this._cubeSize-L);Gs(i,V,I,3*L,2*L),m.setRenderTarget(i),m.render(x,Ko)}}function pT(o){const t=[],i=[],r=[];let l=o;const c=o-gr+1+B_.length;for(let d=0;d<c;d++){const p=Math.pow(2,l);t.push(p);let m=1/p;d>o-gr?m=B_[d-o+gr-1]:d===0&&(m=0),i.push(m);const h=1/(p-2),S=-h,x=1+h,g=[S,S,x,S,x,x,S,S,x,x,S,x],M=6,E=6,C=3,y=2,v=1,w=new Float32Array(C*E*M),P=new Float32Array(y*E*M),L=new Float32Array(v*E*M);for(let I=0;I<M;I++){const z=I%3*2/3-1,T=I>2?0:-1,F=[z,T,0,z+2/3,T,0,z+2/3,T+1,0,z,T,0,z+2/3,T+1,0,z,T+1,0];w.set(F,C*E*I),P.set(g,y*E*I);const Q=[I,I,I,I,I,I];L.set(Q,v*E*I)}const V=new xi;V.setAttribute("position",new ea(w,C)),V.setAttribute("uv",new ea(P,y)),V.setAttribute("faceIndex",new ea(L,v)),r.push(new an(V,null)),l>gr&&l--}return{lodMeshes:r,sizeLods:t,sigmas:i}}function H_(o,t,i){const r=new $i(o,t,i);return r.texture.mapping=ru,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Gs(o,t,i,r,l){o.viewport.set(t,i,r,l),o.scissor.set(t,i,r,l)}function mT(o,t,i){return new na({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:dT,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ou(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ca,depthTest:!1,depthWrite:!1})}function gT(o,t,i){const r=new Float32Array(kr),l=new ee(0,1,0);return new na({name:"SphericalGaussianBlur",defines:{n:kr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ca,depthTest:!1,depthWrite:!1})}function G_(){return new na({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ca,depthTest:!1,depthWrite:!1})}function V_(){return new na({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ca,depthTest:!1,depthWrite:!1})}function ou(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class Ix extends $i{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];this.texture=new Cx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Zi(5,5,5),c=new na({name:"CubemapFromEquirect",uniforms:Zs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ai,blending:Ca});c.uniforms.tEquirect.value=i;const d=new an(l,c),p=i.minFilter;return i.minFilter===Xr&&(i.minFilter=Gn),new MM(1,10,this).update(t,d),i.minFilter=p,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,r=!0,l=!0){const c=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,r,l);t.setRenderTarget(c)}}function _T(o){let t=new WeakMap,i=new WeakMap,r=null;function l(g,M=!1){return g==null?null:M?d(g):c(g)}function c(g){if(g&&g.isTexture){const M=g.mapping;if(M===vd||M===Sd)if(t.has(g)){const E=t.get(g).texture;return p(E,g.mapping)}else{const E=g.image;if(E&&E.height>0){const C=new Ix(E.height);return C.fromEquirectangularTexture(o,g),t.set(g,C),g.addEventListener("dispose",h),p(C.texture,g.mapping)}else return null}}return g}function d(g){if(g&&g.isTexture){const M=g.mapping,E=M===vd||M===Sd,C=M===Wr||M===Ws;if(E||C){let y=i.get(g);const v=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==v)return r===null&&(r=new z_(o)),y=E?r.fromEquirectangular(g,y):r.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),y.texture;if(y!==void 0)return y.texture;{const w=g.image;return E&&w&&w.height>0||C&&w&&m(w)?(r===null&&(r=new z_(o)),y=E?r.fromEquirectangular(g):r.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,i.set(g,y),g.addEventListener("dispose",S),y.texture):null}}}return g}function p(g,M){return M===vd?g.mapping=Wr:M===Sd&&(g.mapping=Ws),g}function m(g){let M=0;const E=6;for(let C=0;C<E;C++)g[C]!==void 0&&M++;return M===E}function h(g){const M=g.target;M.removeEventListener("dispose",h);const E=t.get(M);E!==void 0&&(t.delete(M),E.dispose())}function S(g){const M=g.target;M.removeEventListener("dispose",S);const E=i.get(M);E!==void 0&&(i.delete(M),E.dispose())}function x(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:x}}function xT(o){const t={};function i(r){if(t[r]!==void 0)return t[r];const l=o.getExtension(r);return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&jh("WebGLRenderer: "+r+" extension not supported."),l}}}function vT(o,t,i,r){const l={},c=new WeakMap;function d(x){const g=x.target;g.index!==null&&t.remove(g.index);for(const E in g.attributes)t.remove(g.attributes[E]);g.removeEventListener("dispose",d),delete l[g.id];const M=c.get(g);M&&(t.remove(M),c.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function p(x,g){return l[g.id]===!0||(g.addEventListener("dispose",d),l[g.id]=!0,i.memory.geometries++),g}function m(x){const g=x.attributes;for(const M in g)t.update(g[M],o.ARRAY_BUFFER)}function h(x){const g=[],M=x.index,E=x.attributes.position;let C=0;if(E===void 0)return;if(M!==null){const w=M.array;C=M.version;for(let P=0,L=w.length;P<L;P+=3){const V=w[P+0],I=w[P+1],z=w[P+2];g.push(V,I,I,z,z,V)}}else{const w=E.array;C=E.version;for(let P=0,L=w.length/3-1;P<L;P+=3){const V=P+0,I=P+1,z=P+2;g.push(V,I,I,z,z,V)}}const y=new(E.count>=65535?Ax:Tx)(g,1);y.version=C;const v=c.get(x);v&&t.remove(v),c.set(x,y)}function S(x){const g=c.get(x);if(g){const M=x.index;M!==null&&g.version<M.version&&h(x)}else h(x);return c.get(x)}return{get:p,update:m,getWireframeAttribute:S}}function ST(o,t,i){let r;function l(x){r=x}let c,d;function p(x){c=x.type,d=x.bytesPerElement}function m(x,g){o.drawElements(r,g,c,x*d),i.update(g,r,1)}function h(x,g,M){M!==0&&(o.drawElementsInstanced(r,g,c,x*d,M),i.update(g,r,M))}function S(x,g,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,c,x,0,M);let C=0;for(let y=0;y<M;y++)C+=g[y];i.update(C,r,1)}this.setMode=l,this.setIndex=p,this.render=m,this.renderInstances=h,this.renderMultiDraw=S}function yT(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,d,p){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=p*(c/3);break;case o.LINES:i.lines+=p*(c/2);break;case o.LINE_STRIP:i.lines+=p*(c-1);break;case o.LINE_LOOP:i.lines+=p*c;break;case o.POINTS:i.points+=p*c;break;default:Rt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function MT(o,t,i){const r=new WeakMap,l=new on;function c(d,p,m){const h=d.morphTargetInfluences,S=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,x=S!==void 0?S.length:0;let g=r.get(p);if(g===void 0||g.count!==x){let Q=function(){T.dispose(),r.delete(p),p.removeEventListener("dispose",Q)};var M=Q;g!==void 0&&g.texture.dispose();const E=p.morphAttributes.position!==void 0,C=p.morphAttributes.normal!==void 0,y=p.morphAttributes.color!==void 0,v=p.morphAttributes.position||[],w=p.morphAttributes.normal||[],P=p.morphAttributes.color||[];let L=0;E===!0&&(L=1),C===!0&&(L=2),y===!0&&(L=3);let V=p.attributes.position.count*L,I=1;V>t.maxTextureSize&&(I=Math.ceil(V/t.maxTextureSize),V=t.maxTextureSize);const z=new Float32Array(V*I*4*x),T=new Mx(z,V,I,x);T.type=Ki,T.needsUpdate=!0;const F=L*4;for(let G=0;G<x;G++){const Z=v[G],he=w[G],_e=P[G],W=V*I*4*G;for(let N=0;N<Z.count;N++){const B=N*F;E===!0&&(l.fromBufferAttribute(Z,N),z[W+B+0]=l.x,z[W+B+1]=l.y,z[W+B+2]=l.z,z[W+B+3]=0),C===!0&&(l.fromBufferAttribute(he,N),z[W+B+4]=l.x,z[W+B+5]=l.y,z[W+B+6]=l.z,z[W+B+7]=0),y===!0&&(l.fromBufferAttribute(_e,N),z[W+B+8]=l.x,z[W+B+9]=l.y,z[W+B+10]=l.z,z[W+B+11]=_e.itemSize===4?l.w:1)}}g={count:x,texture:T,size:new At(V,I)},r.set(p,g),p.addEventListener("dispose",Q)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let E=0;for(let y=0;y<h.length;y++)E+=h[y];const C=p.morphTargetsRelative?1:1-E;m.getUniforms().setValue(o,"morphTargetBaseInfluence",C),m.getUniforms().setValue(o,"morphTargetInfluences",h)}m.getUniforms().setValue(o,"morphTargetsTexture",g.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",g.size)}return{update:c}}function bT(o,t,i,r,l){let c=new WeakMap;function d(h){const S=l.render.frame,x=h.geometry,g=t.get(h,x);if(c.get(g)!==S&&(t.update(g),c.set(g,S)),h.isInstancedMesh&&(h.hasEventListener("dispose",m)===!1&&h.addEventListener("dispose",m),c.get(h)!==S&&(i.update(h.instanceMatrix,o.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,o.ARRAY_BUFFER),c.set(h,S))),h.isSkinnedMesh){const M=h.skeleton;c.get(M)!==S&&(M.update(),c.set(M,S))}return g}function p(){c=new WeakMap}function m(h){const S=h.target;S.removeEventListener("dispose",m),r.releaseStatesOfObject(S),i.remove(S.instanceMatrix),S.instanceColor!==null&&i.remove(S.instanceColor)}return{update:d,dispose:p}}const ET={[sx]:"LINEAR_TONE_MAPPING",[ox]:"REINHARD_TONE_MAPPING",[lx]:"CINEON_TONE_MAPPING",[cx]:"ACES_FILMIC_TONE_MAPPING",[fx]:"AGX_TONE_MAPPING",[dx]:"NEUTRAL_TONE_MAPPING",[ux]:"CUSTOM_TONE_MAPPING"};function TT(o,t,i,r,l){const c=new $i(t,i,{type:o,depthBuffer:r,stencilBuffer:l,depthTexture:r?new qs(t,i):void 0}),d=new $i(t,i,{type:Da,depthBuffer:!1,stencilBuffer:!1}),p=new xi;p.setAttribute("position",new Rn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Rn([0,2,0,0,2,0],2));const m=new pM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new an(p,m),S=new Lx(-1,1,1,-1,0,1);let x=null,g=null,M=!1,E,C=null,y=[],v=!1;this.setSize=function(w,P){c.setSize(w,P),d.setSize(w,P);for(let L=0;L<y.length;L++){const V=y[L];V.setSize&&V.setSize(w,P)}},this.setEffects=function(w){y=w,v=y.length>0&&y[0].isRenderPass===!0;const P=c.width,L=c.height;for(let V=0;V<y.length;V++){const I=y[V];I.setSize&&I.setSize(P,L)}},this.begin=function(w,P){if(M||w.toneMapping===Ji&&y.length===0)return!1;if(C=P,P!==null){const L=P.width,V=P.height;(c.width!==L||c.height!==V)&&this.setSize(L,V)}return v===!1&&w.setRenderTarget(c),E=w.toneMapping,w.toneMapping=Ji,!0},this.hasRenderPass=function(){return v},this.end=function(w,P){w.toneMapping=E,M=!0;let L=c,V=d;for(let I=0;I<y.length;I++){const z=y[I];if(z.enabled!==!1&&(z.render(w,V,L,P),z.needsSwap!==!1)){const T=L;L=V,V=T}}if(x!==w.outputColorSpace||g!==w.toneMapping){x=w.outputColorSpace,g=w.toneMapping,m.defines={},bt.getTransfer(x)===Vt&&(m.defines.SRGB_TRANSFER="");const I=ET[g];I&&(m.defines[I]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(C),w.render(h,S),C=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){c.depthTexture&&c.depthTexture.dispose(),c.dispose(),d.dispose(),p.dispose(),m.dispose()}}const Bx=new qn,qh=new qs(1,1),Fx=new Mx,zx=new Xy,Hx=new Cx,k_=[],X_=[],j_=new Float32Array(16),W_=new Float32Array(9),q_=new Float32Array(4);function Qs(o,t,i){const r=o[0];if(r<=0||r>0)return o;const l=t*i;let c=k_[l];if(c===void 0&&(c=new Float32Array(l),k_[l]=c),t!==0){r.toArray(c,0);for(let d=1,p=0;d!==t;++d)p+=i,o[d].toArray(c,p)}return c}function Mn(o,t){if(o.length!==t.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==t[i])return!1;return!0}function bn(o,t){for(let i=0,r=t.length;i<r;i++)o[i]=t[i]}function lu(o,t){let i=X_[t];i===void 0&&(i=new Int32Array(t),X_[t]=i);for(let r=0;r!==t;++r)i[r]=o.allocateTextureUnit();return i}function AT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function RT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Mn(i,t))return;o.uniform2fv(this.addr,t),bn(i,t)}}function CT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Mn(i,t))return;o.uniform3fv(this.addr,t),bn(i,t)}}function wT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Mn(i,t))return;o.uniform4fv(this.addr,t),bn(i,t)}}function DT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(Mn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),bn(i,t)}else{if(Mn(i,r))return;q_.set(r),o.uniformMatrix2fv(this.addr,!1,q_),bn(i,r)}}function NT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(Mn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),bn(i,t)}else{if(Mn(i,r))return;W_.set(r),o.uniformMatrix3fv(this.addr,!1,W_),bn(i,r)}}function UT(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(Mn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),bn(i,t)}else{if(Mn(i,r))return;j_.set(r),o.uniformMatrix4fv(this.addr,!1,j_),bn(i,r)}}function LT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function OT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Mn(i,t))return;o.uniform2iv(this.addr,t),bn(i,t)}}function PT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Mn(i,t))return;o.uniform3iv(this.addr,t),bn(i,t)}}function IT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Mn(i,t))return;o.uniform4iv(this.addr,t),bn(i,t)}}function BT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function FT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Mn(i,t))return;o.uniform2uiv(this.addr,t),bn(i,t)}}function zT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Mn(i,t))return;o.uniform3uiv(this.addr,t),bn(i,t)}}function HT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Mn(i,t))return;o.uniform4uiv(this.addr,t),bn(i,t)}}function GT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(qh.compareFunction=i.isReversedDepthBuffer()?rp:ap,c=qh):c=Bx,i.setTexture2D(t||c,l)}function VT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||zx,l)}function kT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(t||Hx,l)}function XT(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||Fx,l)}function jT(o){switch(o){case 5126:return AT;case 35664:return RT;case 35665:return CT;case 35666:return wT;case 35674:return DT;case 35675:return NT;case 35676:return UT;case 5124:case 35670:return LT;case 35667:case 35671:return OT;case 35668:case 35672:return PT;case 35669:case 35673:return IT;case 5125:return BT;case 36294:return FT;case 36295:return zT;case 36296:return HT;case 35678:case 36198:case 36298:case 36306:case 35682:return GT;case 35679:case 36299:case 36307:return VT;case 35680:case 36300:case 36308:case 36293:return kT;case 36289:case 36303:case 36311:case 36292:return XT}}function WT(o,t){o.uniform1fv(this.addr,t)}function qT(o,t){const i=Qs(t,this.size,2);o.uniform2fv(this.addr,i)}function YT(o,t){const i=Qs(t,this.size,3);o.uniform3fv(this.addr,i)}function ZT(o,t){const i=Qs(t,this.size,4);o.uniform4fv(this.addr,i)}function KT(o,t){const i=Qs(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function QT(o,t){const i=Qs(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function JT(o,t){const i=Qs(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function $T(o,t){o.uniform1iv(this.addr,t)}function e1(o,t){o.uniform2iv(this.addr,t)}function t1(o,t){o.uniform3iv(this.addr,t)}function n1(o,t){o.uniform4iv(this.addr,t)}function i1(o,t){o.uniform1uiv(this.addr,t)}function a1(o,t){o.uniform2uiv(this.addr,t)}function r1(o,t){o.uniform3uiv(this.addr,t)}function s1(o,t){o.uniform4uiv(this.addr,t)}function o1(o,t,i){const r=this.cache,l=t.length,c=lu(i,l);Mn(r,c)||(o.uniform1iv(this.addr,c),bn(r,c));let d;this.type===o.SAMPLER_2D_SHADOW?d=qh:d=Bx;for(let p=0;p!==l;++p)i.setTexture2D(t[p]||d,c[p])}function l1(o,t,i){const r=this.cache,l=t.length,c=lu(i,l);Mn(r,c)||(o.uniform1iv(this.addr,c),bn(r,c));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||zx,c[d])}function c1(o,t,i){const r=this.cache,l=t.length,c=lu(i,l);Mn(r,c)||(o.uniform1iv(this.addr,c),bn(r,c));for(let d=0;d!==l;++d)i.setTextureCube(t[d]||Hx,c[d])}function u1(o,t,i){const r=this.cache,l=t.length,c=lu(i,l);Mn(r,c)||(o.uniform1iv(this.addr,c),bn(r,c));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||Fx,c[d])}function f1(o){switch(o){case 5126:return WT;case 35664:return qT;case 35665:return YT;case 35666:return ZT;case 35674:return KT;case 35675:return QT;case 35676:return JT;case 5124:case 35670:return $T;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return a1;case 36295:return r1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return u1}}class d1{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=jT(i.type)}}class h1{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=f1(i.type)}}class p1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const p=l[c];p.setValue(t,i[p.id],r)}}}const eh=/(\w+)(\])?(\[|\.)?/g;function Y_(o,t){o.seq.push(t),o.map[t.id]=t}function m1(o,t,i){const r=o.name,l=r.length;for(eh.lastIndex=0;;){const c=eh.exec(r),d=eh.lastIndex;let p=c[1];const m=c[2]==="]",h=c[3];if(m&&(p=p|0),h===void 0||h==="["&&d+2===l){Y_(i,h===void 0?new d1(p,o,t):new h1(p,o,t));break}else{let x=i.map[p];x===void 0&&(x=new p1(p),Y_(i,x)),i=x}}}class Kc{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const p=t.getActiveUniform(i,d),m=t.getUniformLocation(i,p.name);m1(p,m,this)}const l=[],c=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):c.push(d);l.length>0&&(this.seq=l.concat(c))}setValue(t,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let c=0,d=i.length;c!==d;++c){const p=i[c],m=r[p.id];m.needsUpdate!==!1&&p.setValue(t,m.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,c=t.length;l!==c;++l){const d=t[l];d.id in i&&r.push(d)}return r}}function Z_(o,t,i){const r=o.createShader(t);return o.shaderSource(r,i),o.compileShader(r),r}const g1=37297;let _1=0;function x1(o,t){const i=o.split(`
`),r=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let d=l;d<c;d++){const p=d+1;r.push(`${p===t?">":" "} ${p}: ${i[d]}`)}return r.join(`
`)}const K_=new st;function v1(o){bt._getMatrix(K_,bt.workingColorSpace,o);const t=`mat3( ${K_.elements.map(i=>i.toFixed(4))} )`;switch(bt.getTransfer(o)){case eu:return[t,"LinearTransferOETF"];case Vt:return[t,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Q_(o,t,i){const r=o.getShaderParameter(t,o.COMPILE_STATUS),c=(o.getShaderInfoLog(t)||"").trim();if(r&&c==="")return"";const d=/ERROR: 0:(\d+)/.exec(c);if(d){const p=parseInt(d[1]);return i.toUpperCase()+`

`+c+`

`+x1(o.getShaderSource(t),p)}else return c}function S1(o,t){const i=v1(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const y1={[sx]:"Linear",[ox]:"Reinhard",[lx]:"Cineon",[cx]:"ACESFilmic",[fx]:"AgX",[dx]:"Neutral",[ux]:"Custom"};function M1(o,t){const i=y1[t];return i===void 0?(it("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Gc=new ee;function b1(){bt.getLuminanceCoefficients(Gc);const o=Gc.x.toFixed(4),t=Gc.y.toFixed(4),i=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function T1(o){const t=[];for(const i in o){const r=o[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function A1(o,t){const i={},r=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(t,l),d=c.name;let p=1;c.type===o.FLOAT_MAT2&&(p=2),c.type===o.FLOAT_MAT3&&(p=3),c.type===o.FLOAT_MAT4&&(p=4),i[d]={type:c.type,location:o.getAttribLocation(t,d),locationSize:p}}return i}function $o(o){return o!==""}function J_(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $_(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const R1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(o){return o.replace(R1,w1)}const C1=new Map;function w1(o,t){let i=ht[t];if(i===void 0){const r=C1.get(t);if(r!==void 0)i=ht[r],it('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Yh(i)}const D1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ex(o){return o.replace(D1,N1)}function N1(o,t,i,r){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function tx(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const U1={[kc]:"SHADOWMAP_TYPE_PCF",[Jo]:"SHADOWMAP_TYPE_VSM"};function L1(o){return U1[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const O1={[Wr]:"ENVMAP_TYPE_CUBE",[Ws]:"ENVMAP_TYPE_CUBE",[ru]:"ENVMAP_TYPE_CUBE_UV"};function P1(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":O1[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const I1={[Ws]:"ENVMAP_MODE_REFRACTION"};function B1(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":I1[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const F1={[Qh]:"ENVMAP_BLENDING_MULTIPLY",[by]:"ENVMAP_BLENDING_MIX",[Ey]:"ENVMAP_BLENDING_ADD"};function z1(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":F1[o.combine]||"ENVMAP_BLENDING_NONE"}function H1(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function G1(o,t,i,r){const l=o.getContext(),c=i.defines;let d=i.vertexShader,p=i.fragmentShader;const m=L1(i),h=P1(i),S=B1(i),x=z1(i),g=H1(i),M=E1(i),E=T1(c),C=l.createProgram();let y,v,w=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter($o).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter($o).join(`
`),v.length>0&&(v+=`
`)):(y=[tx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+S:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),v=[tx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+S:"",i.envMap?"#define "+x:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ji?"#define TONE_MAPPING":"",i.toneMapping!==Ji?ht.tonemapping_pars_fragment:"",i.toneMapping!==Ji?M1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,S1("linearToOutputTexel",i.outputColorSpace),b1(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter($o).join(`
`)),d=Yh(d),d=J_(d,i),d=$_(d,i),p=Yh(p),p=J_(p,i),p=$_(p,i),d=ex(d),p=ex(p),i.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",i.glslVersion===c_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===c_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const P=w+y+d,L=w+v+p,V=Z_(l,l.VERTEX_SHADER,P),I=Z_(l,l.FRAGMENT_SHADER,L);l.attachShader(C,V),l.attachShader(C,I),i.index0AttributeName!==void 0?l.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function z(G){if(o.debug.checkShaderErrors){const Z=l.getProgramInfoLog(C)||"",he=l.getShaderInfoLog(V)||"",_e=l.getShaderInfoLog(I)||"",W=Z.trim(),N=he.trim(),B=_e.trim();let Y=!0,fe=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(Y=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,C,V,I);else{const be=Q_(l,V,"vertex"),O=Q_(l,I,"fragment");Rt("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+W+`
`+be+`
`+O)}else W!==""?it("WebGLProgram: Program Info Log:",W):(N===""||B==="")&&(fe=!1);fe&&(G.diagnostics={runnable:Y,programLog:W,vertexShader:{log:N,prefix:y},fragmentShader:{log:B,prefix:v}})}l.deleteShader(V),l.deleteShader(I),T=new Kc(l,C),F=A1(l,C)}let T;this.getUniforms=function(){return T===void 0&&z(this),T};let F;this.getAttributes=function(){return F===void 0&&z(this),F};let Q=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=l.getProgramParameter(C,g1)),Q},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=_1++,this.cacheKey=t,this.usedTimes=1,this.program=C,this.vertexShader=V,this.fragmentShader=I,this}let V1=0;class k1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,r=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),d=this._getShaderCacheForMaterial(t);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new X1(t),i.set(t,r)),r}}class X1{constructor(t){this.id=V1++,this.code=t,this.usedTimes=0}}function j1(o){return o===qr||o===Qc||o===Jc}function W1(o,t,i,r,l,c){const d=new bx,p=new k1,m=new Set,h=[],S=new Map,x=r.logarithmicDepthBuffer;let g=r.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(T){return m.add(T),T===0?"uv":`uv${T}`}function C(T,F,Q,G,Z,he){const _e=G.fog,W=Z.geometry,N=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,B=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,Y=t.get(T.envMap||N,B),fe=Y&&Y.mapping===ru?Y.image.height:null,be=M[T.type];T.precision!==null&&(g=r.getMaxPrecision(T.precision),g!==T.precision&&it("WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead."));const O=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,J=O!==void 0?O.length:0;let Me=0;W.morphAttributes.position!==void 0&&(Me=1),W.morphAttributes.normal!==void 0&&(Me=2),W.morphAttributes.color!==void 0&&(Me=3);let Ce,Ne,oe,Ee;if(be){const tt=Yi[be];Ce=tt.vertexShader,Ne=tt.fragmentShader}else Ce=T.vertexShader,Ne=T.fragmentShader,p.update(T),oe=p.getVertexShaderID(T),Ee=p.getFragmentShaderID(T);const Ae=o.getRenderTarget(),ze=o.state.buffers.depth.getReversed(),Je=Z.isInstancedMesh===!0,Ze=Z.isBatchedMesh===!0,Ot=!!T.map,ot=!!T.matcap,pt=!!Y,Ct=!!T.aoMap,at=!!T.lightMap,$t=!!T.bumpMap,It=!!T.normalMap,dn=!!T.displacementMap,j=!!T.emissiveMap,Zt=!!T.metalnessMap,ut=!!T.roughnessMap,wt=T.anisotropy>0,we=T.clearcoat>0,Wt=T.dispersion>0,D=T.iridescence>0,b=T.sheen>0,$=T.transmission>0,xe=wt&&!!T.anisotropyMap,Te=we&&!!T.clearcoatMap,Re=we&&!!T.clearcoatNormalMap,Oe=we&&!!T.clearcoatRoughnessMap,ce=D&&!!T.iridescenceMap,de=D&&!!T.iridescenceThicknessMap,Pe=b&&!!T.sheenColorMap,Ue=b&&!!T.sheenRoughnessMap,Le=!!T.specularMap,De=!!T.specularColorMap,et=!!T.specularIntensityMap,nt=$&&!!T.transmissionMap,dt=$&&!!T.thicknessMap,k=!!T.gradientMap,me=!!T.alphaMap,ue=T.alphaTest>0,Ie=!!T.alphaHash,ve=!!T.extensions;let pe=Ji;T.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(pe=o.toneMapping);const He={shaderID:be,shaderType:T.type,shaderName:T.name,vertexShader:Ce,fragmentShader:Ne,defines:T.defines,customVertexShaderID:oe,customFragmentShaderID:Ee,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:Ze,batchingColor:Ze&&Z._colorsTexture!==null,instancing:Je,instancingColor:Je&&Z.instanceColor!==null,instancingMorph:Je&&Z.morphTexture!==null,outputColorSpace:Ae===null?o.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:Ot,matcap:ot,envMap:pt,envMapMode:pt&&Y.mapping,envMapCubeUVHeight:fe,aoMap:Ct,lightMap:at,bumpMap:$t,normalMap:It,displacementMap:dn,emissiveMap:j,normalMapObjectSpace:It&&T.normalMapType===Ry,normalMapTangentSpace:It&&T.normalMapType===Xh,packedNormalMap:It&&T.normalMapType===Xh&&j1(T.normalMap.format),metalnessMap:Zt,roughnessMap:ut,anisotropy:wt,anisotropyMap:xe,clearcoat:we,clearcoatMap:Te,clearcoatNormalMap:Re,clearcoatRoughnessMap:Oe,dispersion:Wt,iridescence:D,iridescenceMap:ce,iridescenceThicknessMap:de,sheen:b,sheenColorMap:Pe,sheenRoughnessMap:Ue,specularMap:Le,specularColorMap:De,specularIntensityMap:et,transmission:$,transmissionMap:nt,thicknessMap:dt,gradientMap:k,opaque:T.transparent===!1&&T.blending===ks&&T.alphaToCoverage===!1,alphaMap:me,alphaTest:ue,alphaHash:Ie,combine:T.combine,mapUv:Ot&&E(T.map.channel),aoMapUv:Ct&&E(T.aoMap.channel),lightMapUv:at&&E(T.lightMap.channel),bumpMapUv:$t&&E(T.bumpMap.channel),normalMapUv:It&&E(T.normalMap.channel),displacementMapUv:dn&&E(T.displacementMap.channel),emissiveMapUv:j&&E(T.emissiveMap.channel),metalnessMapUv:Zt&&E(T.metalnessMap.channel),roughnessMapUv:ut&&E(T.roughnessMap.channel),anisotropyMapUv:xe&&E(T.anisotropyMap.channel),clearcoatMapUv:Te&&E(T.clearcoatMap.channel),clearcoatNormalMapUv:Re&&E(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&E(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&E(T.iridescenceMap.channel),iridescenceThicknessMapUv:de&&E(T.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&E(T.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&E(T.sheenRoughnessMap.channel),specularMapUv:Le&&E(T.specularMap.channel),specularColorMapUv:De&&E(T.specularColorMap.channel),specularIntensityMapUv:et&&E(T.specularIntensityMap.channel),transmissionMapUv:nt&&E(T.transmissionMap.channel),thicknessMapUv:dt&&E(T.thicknessMap.channel),alphaMapUv:me&&E(T.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(It||wt),vertexNormals:!!W.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!W.attributes.uv&&(Ot||me),fog:!!_e,useFog:T.fog===!0,fogExp2:!!_e&&_e.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||W.attributes.normal===void 0&&It===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:ze,skinning:Z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Me,numDirLights:F.directional.length,numPointLights:F.point.length,numSpotLights:F.spot.length,numSpotLightMaps:F.spotLightMap.length,numRectAreaLights:F.rectArea.length,numHemiLights:F.hemi.length,numDirLightShadows:F.directionalShadowMap.length,numPointLightShadows:F.pointShadowMap.length,numSpotLightShadows:F.spotShadowMap.length,numSpotLightShadowsWithMaps:F.numSpotLightShadowsWithMaps,numLightProbes:F.numLightProbes,numLightProbeGrids:he.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:o.shadowMap.enabled&&Q.length>0,shadowMapType:o.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ot&&T.map.isVideoTexture===!0&&bt.getTransfer(T.map.colorSpace)===Vt,decodeVideoTextureEmissive:j&&T.emissiveMap.isVideoTexture===!0&&bt.getTransfer(T.emissiveMap.colorSpace)===Vt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ii,flipSided:T.side===ai,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ve&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&T.extensions.multiDraw===!0||Ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return He.vertexUv1s=m.has(1),He.vertexUv2s=m.has(2),He.vertexUv3s=m.has(3),m.clear(),He}function y(T){const F=[];if(T.shaderID?F.push(T.shaderID):(F.push(T.customVertexShaderID),F.push(T.customFragmentShaderID)),T.defines!==void 0)for(const Q in T.defines)F.push(Q),F.push(T.defines[Q]);return T.isRawShaderMaterial===!1&&(v(F,T),w(F,T),F.push(o.outputColorSpace)),F.push(T.customProgramCacheKey),F.join()}function v(T,F){T.push(F.precision),T.push(F.outputColorSpace),T.push(F.envMapMode),T.push(F.envMapCubeUVHeight),T.push(F.mapUv),T.push(F.alphaMapUv),T.push(F.lightMapUv),T.push(F.aoMapUv),T.push(F.bumpMapUv),T.push(F.normalMapUv),T.push(F.displacementMapUv),T.push(F.emissiveMapUv),T.push(F.metalnessMapUv),T.push(F.roughnessMapUv),T.push(F.anisotropyMapUv),T.push(F.clearcoatMapUv),T.push(F.clearcoatNormalMapUv),T.push(F.clearcoatRoughnessMapUv),T.push(F.iridescenceMapUv),T.push(F.iridescenceThicknessMapUv),T.push(F.sheenColorMapUv),T.push(F.sheenRoughnessMapUv),T.push(F.specularMapUv),T.push(F.specularColorMapUv),T.push(F.specularIntensityMapUv),T.push(F.transmissionMapUv),T.push(F.thicknessMapUv),T.push(F.combine),T.push(F.fogExp2),T.push(F.sizeAttenuation),T.push(F.morphTargetsCount),T.push(F.morphAttributeCount),T.push(F.numDirLights),T.push(F.numPointLights),T.push(F.numSpotLights),T.push(F.numSpotLightMaps),T.push(F.numHemiLights),T.push(F.numRectAreaLights),T.push(F.numDirLightShadows),T.push(F.numPointLightShadows),T.push(F.numSpotLightShadows),T.push(F.numSpotLightShadowsWithMaps),T.push(F.numLightProbes),T.push(F.shadowMapType),T.push(F.toneMapping),T.push(F.numClippingPlanes),T.push(F.numClipIntersection),T.push(F.depthPacking)}function w(T,F){d.disableAll(),F.instancing&&d.enable(0),F.instancingColor&&d.enable(1),F.instancingMorph&&d.enable(2),F.matcap&&d.enable(3),F.envMap&&d.enable(4),F.normalMapObjectSpace&&d.enable(5),F.normalMapTangentSpace&&d.enable(6),F.clearcoat&&d.enable(7),F.iridescence&&d.enable(8),F.alphaTest&&d.enable(9),F.vertexColors&&d.enable(10),F.vertexAlphas&&d.enable(11),F.vertexUv1s&&d.enable(12),F.vertexUv2s&&d.enable(13),F.vertexUv3s&&d.enable(14),F.vertexTangents&&d.enable(15),F.anisotropy&&d.enable(16),F.alphaHash&&d.enable(17),F.batching&&d.enable(18),F.dispersion&&d.enable(19),F.batchingColor&&d.enable(20),F.gradientMap&&d.enable(21),F.packedNormalMap&&d.enable(22),F.vertexNormals&&d.enable(23),T.push(d.mask),d.disableAll(),F.fog&&d.enable(0),F.useFog&&d.enable(1),F.flatShading&&d.enable(2),F.logarithmicDepthBuffer&&d.enable(3),F.reversedDepthBuffer&&d.enable(4),F.skinning&&d.enable(5),F.morphTargets&&d.enable(6),F.morphNormals&&d.enable(7),F.morphColors&&d.enable(8),F.premultipliedAlpha&&d.enable(9),F.shadowMapEnabled&&d.enable(10),F.doubleSided&&d.enable(11),F.flipSided&&d.enable(12),F.useDepthPacking&&d.enable(13),F.dithering&&d.enable(14),F.transmission&&d.enable(15),F.sheen&&d.enable(16),F.opaque&&d.enable(17),F.pointsUvs&&d.enable(18),F.decodeVideoTexture&&d.enable(19),F.decodeVideoTextureEmissive&&d.enable(20),F.alphaToCoverage&&d.enable(21),F.numLightProbeGrids>0&&d.enable(22),T.push(d.mask)}function P(T){const F=M[T.type];let Q;if(F){const G=Yi[F];Q=fM.clone(G.uniforms)}else Q=T.uniforms;return Q}function L(T,F){let Q=S.get(F);return Q!==void 0?++Q.usedTimes:(Q=new G1(o,F,T,l),h.push(Q),S.set(F,Q)),Q}function V(T){if(--T.usedTimes===0){const F=h.indexOf(T);h[F]=h[h.length-1],h.pop(),S.delete(T.cacheKey),T.destroy()}}function I(T){p.remove(T)}function z(){p.dispose()}return{getParameters:C,getProgramCacheKey:y,getUniforms:P,acquireProgram:L,releaseProgram:V,releaseShaderCache:I,programs:h,dispose:z}}function q1(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let p=o.get(d);return p===void 0&&(p={},o.set(d,p)),p}function r(d){o.delete(d)}function l(d,p,m){o.get(d)[p]=m}function c(){o=new WeakMap}return{has:t,get:i,remove:r,update:l,dispose:c}}function Y1(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function nx(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function ix(){const o=[];let t=0;const i=[],r=[],l=[];function c(){t=0,i.length=0,r.length=0,l.length=0}function d(g){let M=0;return g.isInstancedMesh&&(M+=2),g.isSkinnedMesh&&(M+=1),M}function p(g,M,E,C,y,v){let w=o[t];return w===void 0?(w={id:g.id,object:g,geometry:M,material:E,materialVariant:d(g),groupOrder:C,renderOrder:g.renderOrder,z:y,group:v},o[t]=w):(w.id=g.id,w.object=g,w.geometry=M,w.material=E,w.materialVariant=d(g),w.groupOrder=C,w.renderOrder=g.renderOrder,w.z=y,w.group=v),t++,w}function m(g,M,E,C,y,v){const w=p(g,M,E,C,y,v);E.transmission>0?r.push(w):E.transparent===!0?l.push(w):i.push(w)}function h(g,M,E,C,y,v){const w=p(g,M,E,C,y,v);E.transmission>0?r.unshift(w):E.transparent===!0?l.unshift(w):i.unshift(w)}function S(g,M){i.length>1&&i.sort(g||Y1),r.length>1&&r.sort(M||nx),l.length>1&&l.sort(M||nx)}function x(){for(let g=t,M=o.length;g<M;g++){const E=o[g];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:m,unshift:h,finish:x,sort:S}}function Z1(){let o=new WeakMap;function t(r,l){const c=o.get(r);let d;return c===void 0?(d=new ix,o.set(r,[d])):l>=c.length?(d=new ix,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function K1(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new ee,color:new Tt};break;case"SpotLight":i={position:new ee,direction:new ee,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ee,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ee,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":i={color:new Tt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return o[t.id]=i,i}}}function Q1(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let J1=0;function $1(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function eA(o){const t=new K1,i=Q1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new ee);const l=new ee,c=new ln,d=new ln;function p(h){let S=0,x=0,g=0;for(let F=0;F<9;F++)r.probe[F].set(0,0,0);let M=0,E=0,C=0,y=0,v=0,w=0,P=0,L=0,V=0,I=0,z=0;h.sort($1);for(let F=0,Q=h.length;F<Q;F++){const G=h[F],Z=G.color,he=G.intensity,_e=G.distance;let W=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===qr?W=G.shadow.map.texture:W=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)S+=Z.r*he,x+=Z.g*he,g+=Z.b*he;else if(G.isLightProbe){for(let N=0;N<9;N++)r.probe[N].addScaledVector(G.sh.coefficients[N],he);z++}else if(G.isDirectionalLight){const N=t.get(G);if(N.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const B=G.shadow,Y=i.get(G);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,r.directionalShadow[M]=Y,r.directionalShadowMap[M]=W,r.directionalShadowMatrix[M]=G.shadow.matrix,w++}r.directional[M]=N,M++}else if(G.isSpotLight){const N=t.get(G);N.position.setFromMatrixPosition(G.matrixWorld),N.color.copy(Z).multiplyScalar(he),N.distance=_e,N.coneCos=Math.cos(G.angle),N.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),N.decay=G.decay,r.spot[C]=N;const B=G.shadow;if(G.map&&(r.spotLightMap[V]=G.map,V++,B.updateMatrices(G),G.castShadow&&I++),r.spotLightMatrix[C]=B.matrix,G.castShadow){const Y=i.get(G);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,r.spotShadow[C]=Y,r.spotShadowMap[C]=W,L++}C++}else if(G.isRectAreaLight){const N=t.get(G);N.color.copy(Z).multiplyScalar(he),N.halfWidth.set(G.width*.5,0,0),N.halfHeight.set(0,G.height*.5,0),r.rectArea[y]=N,y++}else if(G.isPointLight){const N=t.get(G);if(N.color.copy(G.color).multiplyScalar(G.intensity),N.distance=G.distance,N.decay=G.decay,G.castShadow){const B=G.shadow,Y=i.get(G);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,Y.shadowCameraNear=B.camera.near,Y.shadowCameraFar=B.camera.far,r.pointShadow[E]=Y,r.pointShadowMap[E]=W,r.pointShadowMatrix[E]=G.shadow.matrix,P++}r.point[E]=N,E++}else if(G.isHemisphereLight){const N=t.get(G);N.skyColor.copy(G.color).multiplyScalar(he),N.groundColor.copy(G.groundColor).multiplyScalar(he),r.hemi[v]=N,v++}}y>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ge.LTC_FLOAT_1,r.rectAreaLTC2=Ge.LTC_FLOAT_2):(r.rectAreaLTC1=Ge.LTC_HALF_1,r.rectAreaLTC2=Ge.LTC_HALF_2)),r.ambient[0]=S,r.ambient[1]=x,r.ambient[2]=g;const T=r.hash;(T.directionalLength!==M||T.pointLength!==E||T.spotLength!==C||T.rectAreaLength!==y||T.hemiLength!==v||T.numDirectionalShadows!==w||T.numPointShadows!==P||T.numSpotShadows!==L||T.numSpotMaps!==V||T.numLightProbes!==z)&&(r.directional.length=M,r.spot.length=C,r.rectArea.length=y,r.point.length=E,r.hemi.length=v,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=L,r.spotShadowMap.length=L,r.directionalShadowMatrix.length=w,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=L+V-I,r.spotLightMap.length=V,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=z,T.directionalLength=M,T.pointLength=E,T.spotLength=C,T.rectAreaLength=y,T.hemiLength=v,T.numDirectionalShadows=w,T.numPointShadows=P,T.numSpotShadows=L,T.numSpotMaps=V,T.numLightProbes=z,r.version=J1++)}function m(h,S){let x=0,g=0,M=0,E=0,C=0;const y=S.matrixWorldInverse;for(let v=0,w=h.length;v<w;v++){const P=h[v];if(P.isDirectionalLight){const L=r.directional[x];L.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(y),x++}else if(P.isSpotLight){const L=r.spot[M];L.position.setFromMatrixPosition(P.matrixWorld),L.position.applyMatrix4(y),L.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),L.direction.sub(l),L.direction.transformDirection(y),M++}else if(P.isRectAreaLight){const L=r.rectArea[E];L.position.setFromMatrixPosition(P.matrixWorld),L.position.applyMatrix4(y),d.identity(),c.copy(P.matrixWorld),c.premultiply(y),d.extractRotation(c),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),L.halfWidth.applyMatrix4(d),L.halfHeight.applyMatrix4(d),E++}else if(P.isPointLight){const L=r.point[g];L.position.setFromMatrixPosition(P.matrixWorld),L.position.applyMatrix4(y),g++}else if(P.isHemisphereLight){const L=r.hemi[C];L.direction.setFromMatrixPosition(P.matrixWorld),L.direction.transformDirection(y),C++}}}return{setup:p,setupView:m,state:r}}function ax(o){const t=new eA(o),i=[],r=[],l=[];function c(g){x.camera=g,i.length=0,r.length=0,l.length=0}function d(g){i.push(g)}function p(g){r.push(g)}function m(g){l.push(g)}function h(){t.setup(i)}function S(g){t.setupView(i,g)}const x={lightsArray:i,shadowsArray:r,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:x,setupLights:h,setupLightsView:S,pushLight:d,pushShadow:p,pushLightProbeGrid:m}}function tA(o){let t=new WeakMap;function i(l,c=0){const d=t.get(l);let p;return d===void 0?(p=new ax(o),t.set(l,[p])):c>=d.length?(p=new ax(o),d.push(p)):p=d[c],p}function r(){t=new WeakMap}return{get:i,dispose:r}}const nA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iA=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,aA=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],rA=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],rx=new ln,Qo=new ee,th=new ee;function sA(o,t,i){let r=new op;const l=new At,c=new At,d=new on,p=new gM,m=new _M,h={},S=i.maxTextureSize,x={[_r]:ai,[ai]:_r,[ii]:ii},g=new na({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:nA,fragmentShader:iA}),M=g.clone();M.defines.HORIZONTAL_PASS=1;const E=new xi;E.setAttribute("position",new ea(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new an(E,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let v=this.type;this.render=function(I,z,T){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;this.type===ay&&(it("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=kc);const F=o.getRenderTarget(),Q=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),Z=o.state;Z.setBlending(Ca),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const he=v!==this.type;he&&z.traverse(function(_e){_e.material&&(Array.isArray(_e.material)?_e.material.forEach(W=>W.needsUpdate=!0):_e.material.needsUpdate=!0)});for(let _e=0,W=I.length;_e<W;_e++){const N=I[_e],B=N.shadow;if(B===void 0){it("WebGLShadowMap:",N,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;l.copy(B.mapSize);const Y=B.getFrameExtents();l.multiply(Y),c.copy(B.mapSize),(l.x>S||l.y>S)&&(l.x>S&&(c.x=Math.floor(S/Y.x),l.x=c.x*Y.x,B.mapSize.x=c.x),l.y>S&&(c.y=Math.floor(S/Y.y),l.y=c.y*Y.y,B.mapSize.y=c.y));const fe=o.state.buffers.depth.getReversed();if(B.camera._reversedDepth=fe,B.map===null||he===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Jo){if(N.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new $i(l.x,l.y,{format:qr,type:Da,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),B.map.texture.name=N.name+".shadowMap",B.map.depthTexture=new qs(l.x,l.y,Ki),B.map.depthTexture.name=N.name+".shadowMapDepth",B.map.depthTexture.format=Na,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=On,B.map.depthTexture.magFilter=On}else N.isPointLight?(B.map=new Ix(l.x),B.map.depthTexture=new cM(l.x,ta)):(B.map=new $i(l.x,l.y),B.map.depthTexture=new qs(l.x,l.y,ta)),B.map.depthTexture.name=N.name+".shadowMap",B.map.depthTexture.format=Na,this.type===kc?(B.map.depthTexture.compareFunction=fe?rp:ap,B.map.depthTexture.minFilter=Gn,B.map.depthTexture.magFilter=Gn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=On,B.map.depthTexture.magFilter=On);B.camera.updateProjectionMatrix()}const be=B.map.isWebGLCubeRenderTarget?6:1;for(let O=0;O<be;O++){if(B.map.isWebGLCubeRenderTarget)o.setRenderTarget(B.map,O),o.clear();else{O===0&&(o.setRenderTarget(B.map),o.clear());const J=B.getViewport(O);d.set(c.x*J.x,c.y*J.y,c.x*J.z,c.y*J.w),Z.viewport(d)}if(N.isPointLight){const J=B.camera,Me=B.matrix,Ce=N.distance||J.far;Ce!==J.far&&(J.far=Ce,J.updateProjectionMatrix()),Qo.setFromMatrixPosition(N.matrixWorld),J.position.copy(Qo),th.copy(J.position),th.add(aA[O]),J.up.copy(rA[O]),J.lookAt(th),J.updateMatrixWorld(),Me.makeTranslation(-Qo.x,-Qo.y,-Qo.z),rx.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(rx,J.coordinateSystem,J.reversedDepth)}else B.updateMatrices(N);r=B.getFrustum(),L(z,T,B.camera,N,this.type)}B.isPointLightShadow!==!0&&this.type===Jo&&w(B,T),B.needsUpdate=!1}v=this.type,y.needsUpdate=!1,o.setRenderTarget(F,Q,G)};function w(I,z){const T=t.update(C);g.defines.VSM_SAMPLES!==I.blurSamples&&(g.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new $i(l.x,l.y,{format:qr,type:Da})),g.uniforms.shadow_pass.value=I.map.depthTexture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(z,null,T,g,C,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value=I.mapSize,M.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(z,null,T,M,C,null)}function P(I,z,T,F){let Q=null;const G=T.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(G!==void 0)Q=G;else if(Q=T.isPointLight===!0?m:p,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const Z=Q.uuid,he=z.uuid;let _e=h[Z];_e===void 0&&(_e={},h[Z]=_e);let W=_e[he];W===void 0&&(W=Q.clone(),_e[he]=W,z.addEventListener("dispose",V)),Q=W}if(Q.visible=z.visible,Q.wireframe=z.wireframe,F===Jo?Q.side=z.shadowSide!==null?z.shadowSide:z.side:Q.side=z.shadowSide!==null?z.shadowSide:x[z.side],Q.alphaMap=z.alphaMap,Q.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,Q.map=z.map,Q.clipShadows=z.clipShadows,Q.clippingPlanes=z.clippingPlanes,Q.clipIntersection=z.clipIntersection,Q.displacementMap=z.displacementMap,Q.displacementScale=z.displacementScale,Q.displacementBias=z.displacementBias,Q.wireframeLinewidth=z.wireframeLinewidth,Q.linewidth=z.linewidth,T.isPointLight===!0&&Q.isMeshDistanceMaterial===!0){const Z=o.properties.get(Q);Z.light=T}return Q}function L(I,z,T,F,Q){if(I.visible===!1)return;if(I.layers.test(z.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&Q===Jo)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,I.matrixWorld);const he=t.update(I),_e=I.material;if(Array.isArray(_e)){const W=he.groups;for(let N=0,B=W.length;N<B;N++){const Y=W[N],fe=_e[Y.materialIndex];if(fe&&fe.visible){const be=P(I,fe,F,Q);I.onBeforeShadow(o,I,z,T,he,be,Y),o.renderBufferDirect(T,null,he,be,I,Y),I.onAfterShadow(o,I,z,T,he,be,Y)}}}else if(_e.visible){const W=P(I,_e,F,Q);I.onBeforeShadow(o,I,z,T,he,W,null),o.renderBufferDirect(T,null,he,W,I,null),I.onAfterShadow(o,I,z,T,he,W,null)}}const Z=I.children;for(let he=0,_e=Z.length;he<_e;he++)L(Z[he],z,T,F,Q)}function V(I){I.target.removeEventListener("dispose",V);for(const T in h){const F=h[T],Q=I.target.uuid;Q in F&&(F[Q].dispose(),delete F[Q])}}}function oA(o,t){function i(){let k=!1;const me=new on;let ue=null;const Ie=new on(0,0,0,0);return{setMask:function(ve){ue!==ve&&!k&&(o.colorMask(ve,ve,ve,ve),ue=ve)},setLocked:function(ve){k=ve},setClear:function(ve,pe,He,tt,Kt){Kt===!0&&(ve*=tt,pe*=tt,He*=tt),me.set(ve,pe,He,tt),Ie.equals(me)===!1&&(o.clearColor(ve,pe,He,tt),Ie.copy(me))},reset:function(){k=!1,ue=null,Ie.set(-1,0,0,0)}}}function r(){let k=!1,me=!1,ue=null,Ie=null,ve=null;return{setReversed:function(pe){if(me!==pe){const He=t.get("EXT_clip_control");pe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),me=pe;const tt=ve;ve=null,this.setClear(tt)}},getReversed:function(){return me},setTest:function(pe){pe?Ae(o.DEPTH_TEST):ze(o.DEPTH_TEST)},setMask:function(pe){ue!==pe&&!k&&(o.depthMask(pe),ue=pe)},setFunc:function(pe){if(me&&(pe=By[pe]),Ie!==pe){switch(pe){case rh:o.depthFunc(o.NEVER);break;case sh:o.depthFunc(o.ALWAYS);break;case oh:o.depthFunc(o.LESS);break;case js:o.depthFunc(o.LEQUAL);break;case lh:o.depthFunc(o.EQUAL);break;case ch:o.depthFunc(o.GEQUAL);break;case uh:o.depthFunc(o.GREATER);break;case fh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ie=pe}},setLocked:function(pe){k=pe},setClear:function(pe){ve!==pe&&(ve=pe,me&&(pe=1-pe),o.clearDepth(pe))},reset:function(){k=!1,ue=null,Ie=null,ve=null,me=!1}}}function l(){let k=!1,me=null,ue=null,Ie=null,ve=null,pe=null,He=null,tt=null,Kt=null;return{setTest:function(mt){k||(mt?Ae(o.STENCIL_TEST):ze(o.STENCIL_TEST))},setMask:function(mt){me!==mt&&!k&&(o.stencilMask(mt),me=mt)},setFunc:function(mt,Cn,Pn){(ue!==mt||Ie!==Cn||ve!==Pn)&&(o.stencilFunc(mt,Cn,Pn),ue=mt,Ie=Cn,ve=Pn)},setOp:function(mt,Cn,Pn){(pe!==mt||He!==Cn||tt!==Pn)&&(o.stencilOp(mt,Cn,Pn),pe=mt,He=Cn,tt=Pn)},setLocked:function(mt){k=mt},setClear:function(mt){Kt!==mt&&(o.clearStencil(mt),Kt=mt)},reset:function(){k=!1,me=null,ue=null,Ie=null,ve=null,pe=null,He=null,tt=null,Kt=null}}}const c=new i,d=new r,p=new l,m=new WeakMap,h=new WeakMap;let S={},x={},g={},M=new WeakMap,E=[],C=null,y=!1,v=null,w=null,P=null,L=null,V=null,I=null,z=null,T=new Tt(0,0,0),F=0,Q=!1,G=null,Z=null,he=null,_e=null,W=null;const N=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Y=0;const fe=o.getParameter(o.VERSION);fe.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(fe)[1]),B=Y>=1):fe.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),B=Y>=2);let be=null,O={};const J=o.getParameter(o.SCISSOR_BOX),Me=o.getParameter(o.VIEWPORT),Ce=new on().fromArray(J),Ne=new on().fromArray(Me);function oe(k,me,ue,Ie){const ve=new Uint8Array(4),pe=o.createTexture();o.bindTexture(k,pe),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let He=0;He<ue;He++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(me,0,o.RGBA,1,1,Ie,0,o.RGBA,o.UNSIGNED_BYTE,ve):o.texImage2D(me+He,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,ve);return pe}const Ee={};Ee[o.TEXTURE_2D]=oe(o.TEXTURE_2D,o.TEXTURE_2D,1),Ee[o.TEXTURE_CUBE_MAP]=oe(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[o.TEXTURE_2D_ARRAY]=oe(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Ee[o.TEXTURE_3D]=oe(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),p.setClear(0),Ae(o.DEPTH_TEST),d.setFunc(js),$t(!1),It(i_),Ae(o.CULL_FACE),Ct(Ca);function Ae(k){S[k]!==!0&&(o.enable(k),S[k]=!0)}function ze(k){S[k]!==!1&&(o.disable(k),S[k]=!1)}function Je(k,me){return g[k]!==me?(o.bindFramebuffer(k,me),g[k]=me,k===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=me),k===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=me),!0):!1}function Ze(k,me){let ue=E,Ie=!1;if(k){ue=M.get(me),ue===void 0&&(ue=[],M.set(me,ue));const ve=k.textures;if(ue.length!==ve.length||ue[0]!==o.COLOR_ATTACHMENT0){for(let pe=0,He=ve.length;pe<He;pe++)ue[pe]=o.COLOR_ATTACHMENT0+pe;ue.length=ve.length,Ie=!0}}else ue[0]!==o.BACK&&(ue[0]=o.BACK,Ie=!0);Ie&&o.drawBuffers(ue)}function Ot(k){return C!==k?(o.useProgram(k),C=k,!0):!1}const ot={[Vr]:o.FUNC_ADD,[sy]:o.FUNC_SUBTRACT,[oy]:o.FUNC_REVERSE_SUBTRACT};ot[ly]=o.MIN,ot[cy]=o.MAX;const pt={[uy]:o.ZERO,[fy]:o.ONE,[dy]:o.SRC_COLOR,[ih]:o.SRC_ALPHA,[xy]:o.SRC_ALPHA_SATURATE,[gy]:o.DST_COLOR,[py]:o.DST_ALPHA,[hy]:o.ONE_MINUS_SRC_COLOR,[ah]:o.ONE_MINUS_SRC_ALPHA,[_y]:o.ONE_MINUS_DST_COLOR,[my]:o.ONE_MINUS_DST_ALPHA,[vy]:o.CONSTANT_COLOR,[Sy]:o.ONE_MINUS_CONSTANT_COLOR,[yy]:o.CONSTANT_ALPHA,[My]:o.ONE_MINUS_CONSTANT_ALPHA};function Ct(k,me,ue,Ie,ve,pe,He,tt,Kt,mt){if(k===Ca){y===!0&&(ze(o.BLEND),y=!1);return}if(y===!1&&(Ae(o.BLEND),y=!0),k!==ry){if(k!==v||mt!==Q){if((w!==Vr||V!==Vr)&&(o.blendEquation(o.FUNC_ADD),w=Vr,V=Vr),mt)switch(k){case ks:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case a_:o.blendFunc(o.ONE,o.ONE);break;case r_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case s_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Rt("WebGLState: Invalid blending: ",k);break}else switch(k){case ks:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case a_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case r_:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case s_:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",k);break}P=null,L=null,I=null,z=null,T.set(0,0,0),F=0,v=k,Q=mt}return}ve=ve||me,pe=pe||ue,He=He||Ie,(me!==w||ve!==V)&&(o.blendEquationSeparate(ot[me],ot[ve]),w=me,V=ve),(ue!==P||Ie!==L||pe!==I||He!==z)&&(o.blendFuncSeparate(pt[ue],pt[Ie],pt[pe],pt[He]),P=ue,L=Ie,I=pe,z=He),(tt.equals(T)===!1||Kt!==F)&&(o.blendColor(tt.r,tt.g,tt.b,Kt),T.copy(tt),F=Kt),v=k,Q=!1}function at(k,me){k.side===ii?ze(o.CULL_FACE):Ae(o.CULL_FACE);let ue=k.side===ai;me&&(ue=!ue),$t(ue),k.blending===ks&&k.transparent===!1?Ct(Ca):Ct(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),d.setFunc(k.depthFunc),d.setTest(k.depthTest),d.setMask(k.depthWrite),c.setMask(k.colorWrite);const Ie=k.stencilWrite;p.setTest(Ie),Ie&&(p.setMask(k.stencilWriteMask),p.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),p.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),j(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Ae(o.SAMPLE_ALPHA_TO_COVERAGE):ze(o.SAMPLE_ALPHA_TO_COVERAGE)}function $t(k){G!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),G=k)}function It(k){k!==ny?(Ae(o.CULL_FACE),k!==Z&&(k===i_?o.cullFace(o.BACK):k===iy?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):ze(o.CULL_FACE),Z=k}function dn(k){k!==he&&(B&&o.lineWidth(k),he=k)}function j(k,me,ue){k?(Ae(o.POLYGON_OFFSET_FILL),(_e!==me||W!==ue)&&(_e=me,W=ue,d.getReversed()&&(me=-me),o.polygonOffset(me,ue))):ze(o.POLYGON_OFFSET_FILL)}function Zt(k){k?Ae(o.SCISSOR_TEST):ze(o.SCISSOR_TEST)}function ut(k){k===void 0&&(k=o.TEXTURE0+N-1),be!==k&&(o.activeTexture(k),be=k)}function wt(k,me,ue){ue===void 0&&(be===null?ue=o.TEXTURE0+N-1:ue=be);let Ie=O[ue];Ie===void 0&&(Ie={type:void 0,texture:void 0},O[ue]=Ie),(Ie.type!==k||Ie.texture!==me)&&(be!==ue&&(o.activeTexture(ue),be=ue),o.bindTexture(k,me||Ee[k]),Ie.type=k,Ie.texture=me)}function we(){const k=O[be];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Wt(){try{o.compressedTexImage2D(...arguments)}catch(k){Rt("WebGLState:",k)}}function D(){try{o.compressedTexImage3D(...arguments)}catch(k){Rt("WebGLState:",k)}}function b(){try{o.texSubImage2D(...arguments)}catch(k){Rt("WebGLState:",k)}}function $(){try{o.texSubImage3D(...arguments)}catch(k){Rt("WebGLState:",k)}}function xe(){try{o.compressedTexSubImage2D(...arguments)}catch(k){Rt("WebGLState:",k)}}function Te(){try{o.compressedTexSubImage3D(...arguments)}catch(k){Rt("WebGLState:",k)}}function Re(){try{o.texStorage2D(...arguments)}catch(k){Rt("WebGLState:",k)}}function Oe(){try{o.texStorage3D(...arguments)}catch(k){Rt("WebGLState:",k)}}function ce(){try{o.texImage2D(...arguments)}catch(k){Rt("WebGLState:",k)}}function de(){try{o.texImage3D(...arguments)}catch(k){Rt("WebGLState:",k)}}function Pe(k){return x[k]!==void 0?x[k]:o.getParameter(k)}function Ue(k,me){x[k]!==me&&(o.pixelStorei(k,me),x[k]=me)}function Le(k){Ce.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),Ce.copy(k))}function De(k){Ne.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),Ne.copy(k))}function et(k,me){let ue=h.get(me);ue===void 0&&(ue=new WeakMap,h.set(me,ue));let Ie=ue.get(k);Ie===void 0&&(Ie=o.getUniformBlockIndex(me,k.name),ue.set(k,Ie))}function nt(k,me){const Ie=h.get(me).get(k);m.get(me)!==Ie&&(o.uniformBlockBinding(me,Ie,k.__bindingPointIndex),m.set(me,Ie))}function dt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),S={},x={},be=null,O={},g={},M=new WeakMap,E=[],C=null,y=!1,v=null,w=null,P=null,L=null,V=null,I=null,z=null,T=new Tt(0,0,0),F=0,Q=!1,G=null,Z=null,he=null,_e=null,W=null,Ce.set(0,0,o.canvas.width,o.canvas.height),Ne.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),p.reset()}return{buffers:{color:c,depth:d,stencil:p},enable:Ae,disable:ze,bindFramebuffer:Je,drawBuffers:Ze,useProgram:Ot,setBlending:Ct,setMaterial:at,setFlipSided:$t,setCullFace:It,setLineWidth:dn,setPolygonOffset:j,setScissorTest:Zt,activeTexture:ut,bindTexture:wt,unbindTexture:we,compressedTexImage2D:Wt,compressedTexImage3D:D,texImage2D:ce,texImage3D:de,pixelStorei:Ue,getParameter:Pe,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:Re,texStorage3D:Oe,texSubImage2D:b,texSubImage3D:$,compressedTexSubImage2D:xe,compressedTexSubImage3D:Te,scissor:Le,viewport:De,reset:dt}}function lA(o,t,i,r,l,c,d){const p=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new At,S=new WeakMap,x=new Set;let g;const M=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function C(D,b){return E?new OffscreenCanvas(D,b):tu("canvas")}function y(D,b,$){let xe=1;const Te=Wt(D);if((Te.width>$||Te.height>$)&&(xe=$/Math.max(Te.width,Te.height)),xe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Re=Math.floor(xe*Te.width),Oe=Math.floor(xe*Te.height);g===void 0&&(g=C(Re,Oe));const ce=b?C(Re,Oe):g;return ce.width=Re,ce.height=Oe,ce.getContext("2d").drawImage(D,0,0,Re,Oe),it("WebGLRenderer: Texture has been resized from ("+Te.width+"x"+Te.height+") to ("+Re+"x"+Oe+")."),ce}else return"data"in D&&it("WebGLRenderer: Image in DataTexture is too big ("+Te.width+"x"+Te.height+")."),D;return D}function v(D){return D.generateMipmaps}function w(D){o.generateMipmap(D)}function P(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(D,b,$,xe,Te,Re=!1){if(D!==null){if(o[D]!==void 0)return o[D];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Oe;xe&&(Oe=t.get("EXT_texture_norm16"),Oe||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=b;if(b===o.RED&&($===o.FLOAT&&(ce=o.R32F),$===o.HALF_FLOAT&&(ce=o.R16F),$===o.UNSIGNED_BYTE&&(ce=o.R8),$===o.UNSIGNED_SHORT&&Oe&&(ce=Oe.R16_EXT),$===o.SHORT&&Oe&&(ce=Oe.R16_SNORM_EXT)),b===o.RED_INTEGER&&($===o.UNSIGNED_BYTE&&(ce=o.R8UI),$===o.UNSIGNED_SHORT&&(ce=o.R16UI),$===o.UNSIGNED_INT&&(ce=o.R32UI),$===o.BYTE&&(ce=o.R8I),$===o.SHORT&&(ce=o.R16I),$===o.INT&&(ce=o.R32I)),b===o.RG&&($===o.FLOAT&&(ce=o.RG32F),$===o.HALF_FLOAT&&(ce=o.RG16F),$===o.UNSIGNED_BYTE&&(ce=o.RG8),$===o.UNSIGNED_SHORT&&Oe&&(ce=Oe.RG16_EXT),$===o.SHORT&&Oe&&(ce=Oe.RG16_SNORM_EXT)),b===o.RG_INTEGER&&($===o.UNSIGNED_BYTE&&(ce=o.RG8UI),$===o.UNSIGNED_SHORT&&(ce=o.RG16UI),$===o.UNSIGNED_INT&&(ce=o.RG32UI),$===o.BYTE&&(ce=o.RG8I),$===o.SHORT&&(ce=o.RG16I),$===o.INT&&(ce=o.RG32I)),b===o.RGB_INTEGER&&($===o.UNSIGNED_BYTE&&(ce=o.RGB8UI),$===o.UNSIGNED_SHORT&&(ce=o.RGB16UI),$===o.UNSIGNED_INT&&(ce=o.RGB32UI),$===o.BYTE&&(ce=o.RGB8I),$===o.SHORT&&(ce=o.RGB16I),$===o.INT&&(ce=o.RGB32I)),b===o.RGBA_INTEGER&&($===o.UNSIGNED_BYTE&&(ce=o.RGBA8UI),$===o.UNSIGNED_SHORT&&(ce=o.RGBA16UI),$===o.UNSIGNED_INT&&(ce=o.RGBA32UI),$===o.BYTE&&(ce=o.RGBA8I),$===o.SHORT&&(ce=o.RGBA16I),$===o.INT&&(ce=o.RGBA32I)),b===o.RGB&&($===o.UNSIGNED_SHORT&&Oe&&(ce=Oe.RGB16_EXT),$===o.SHORT&&Oe&&(ce=Oe.RGB16_SNORM_EXT),$===o.UNSIGNED_INT_5_9_9_9_REV&&(ce=o.RGB9_E5),$===o.UNSIGNED_INT_10F_11F_11F_REV&&(ce=o.R11F_G11F_B10F)),b===o.RGBA){const de=Re?eu:bt.getTransfer(Te);$===o.FLOAT&&(ce=o.RGBA32F),$===o.HALF_FLOAT&&(ce=o.RGBA16F),$===o.UNSIGNED_BYTE&&(ce=de===Vt?o.SRGB8_ALPHA8:o.RGBA8),$===o.UNSIGNED_SHORT&&Oe&&(ce=Oe.RGBA16_EXT),$===o.SHORT&&Oe&&(ce=Oe.RGBA16_SNORM_EXT),$===o.UNSIGNED_SHORT_4_4_4_4&&(ce=o.RGBA4),$===o.UNSIGNED_SHORT_5_5_5_1&&(ce=o.RGB5_A1)}return(ce===o.R16F||ce===o.R32F||ce===o.RG16F||ce===o.RG32F||ce===o.RGBA16F||ce===o.RGBA32F)&&t.get("EXT_color_buffer_float"),ce}function V(D,b){let $;return D?b===null||b===ta||b===tl?$=o.DEPTH24_STENCIL8:b===Ki?$=o.DEPTH32F_STENCIL8:b===el&&($=o.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ta||b===tl?$=o.DEPTH_COMPONENT24:b===Ki?$=o.DEPTH_COMPONENT32F:b===el&&($=o.DEPTH_COMPONENT16),$}function I(D,b){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==On&&D.minFilter!==Gn?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function z(D){const b=D.target;b.removeEventListener("dispose",z),F(b),b.isVideoTexture&&S.delete(b),b.isHTMLTexture&&x.delete(b)}function T(D){const b=D.target;b.removeEventListener("dispose",T),G(b)}function F(D){const b=r.get(D);if(b.__webglInit===void 0)return;const $=D.source,xe=M.get($);if(xe){const Te=xe[b.__cacheKey];Te.usedTimes--,Te.usedTimes===0&&Q(D),Object.keys(xe).length===0&&M.delete($)}r.remove(D)}function Q(D){const b=r.get(D);o.deleteTexture(b.__webglTexture);const $=D.source,xe=M.get($);delete xe[b.__cacheKey],d.memory.textures--}function G(D){const b=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(b.__webglFramebuffer[xe]))for(let Te=0;Te<b.__webglFramebuffer[xe].length;Te++)o.deleteFramebuffer(b.__webglFramebuffer[xe][Te]);else o.deleteFramebuffer(b.__webglFramebuffer[xe]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[xe])}else{if(Array.isArray(b.__webglFramebuffer))for(let xe=0;xe<b.__webglFramebuffer.length;xe++)o.deleteFramebuffer(b.__webglFramebuffer[xe]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let xe=0;xe<b.__webglColorRenderbuffer.length;xe++)b.__webglColorRenderbuffer[xe]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[xe]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const $=D.textures;for(let xe=0,Te=$.length;xe<Te;xe++){const Re=r.get($[xe]);Re.__webglTexture&&(o.deleteTexture(Re.__webglTexture),d.memory.textures--),r.remove($[xe])}r.remove(D)}let Z=0;function he(){Z=0}function _e(){return Z}function W(D){Z=D}function N(){const D=Z;return D>=l.maxTextures&&it("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+l.maxTextures),Z+=1,D}function B(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function Y(D,b){const $=r.get(D);if(D.isVideoTexture&&wt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){const xe=D.image;if(xe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{ze($,D,b);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,$.__webglTexture,o.TEXTURE0+b)}function fe(D,b){const $=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){ze($,D,b);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,$.__webglTexture,o.TEXTURE0+b)}function be(D,b){const $=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){ze($,D,b);return}i.bindTexture(o.TEXTURE_3D,$.__webglTexture,o.TEXTURE0+b)}function O(D,b){const $=r.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&$.__version!==D.version){Je($,D,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,$.__webglTexture,o.TEXTURE0+b)}const J={[dh]:o.REPEAT,[Ra]:o.CLAMP_TO_EDGE,[hh]:o.MIRRORED_REPEAT},Me={[On]:o.NEAREST,[Ty]:o.NEAREST_MIPMAP_NEAREST,[mc]:o.NEAREST_MIPMAP_LINEAR,[Gn]:o.LINEAR,[yd]:o.LINEAR_MIPMAP_NEAREST,[Xr]:o.LINEAR_MIPMAP_LINEAR},Ce={[Cy]:o.NEVER,[Ly]:o.ALWAYS,[wy]:o.LESS,[ap]:o.LEQUAL,[Dy]:o.EQUAL,[rp]:o.GEQUAL,[Ny]:o.GREATER,[Uy]:o.NOTEQUAL};function Ne(D,b){if(b.type===Ki&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Gn||b.magFilter===yd||b.magFilter===mc||b.magFilter===Xr||b.minFilter===Gn||b.minFilter===yd||b.minFilter===mc||b.minFilter===Xr)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,J[b.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,J[b.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,J[b.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,Me[b.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,Me[b.minFilter]),b.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===On||b.minFilter!==mc&&b.minFilter!==Xr||b.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");o.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function oe(D,b){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",z));const xe=b.source;let Te=M.get(xe);Te===void 0&&(Te={},M.set(xe,Te));const Re=B(b);if(Re!==D.__cacheKey){Te[Re]===void 0&&(Te[Re]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,$=!0),Te[Re].usedTimes++;const Oe=Te[D.__cacheKey];Oe!==void 0&&(Te[D.__cacheKey].usedTimes--,Oe.usedTimes===0&&Q(b)),D.__cacheKey=Re,D.__webglTexture=Te[Re].texture}return $}function Ee(D,b,$){return Math.floor(Math.floor(D/$)/b)}function Ae(D,b,$,xe){const Re=D.updateRanges;if(Re.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,b.width,b.height,$,xe,b.data);else{Re.sort((Ue,Le)=>Ue.start-Le.start);let Oe=0;for(let Ue=1;Ue<Re.length;Ue++){const Le=Re[Oe],De=Re[Ue],et=Le.start+Le.count,nt=Ee(De.start,b.width,4),dt=Ee(Le.start,b.width,4);De.start<=et+1&&nt===dt&&Ee(De.start+De.count-1,b.width,4)===nt?Le.count=Math.max(Le.count,De.start+De.count-Le.start):(++Oe,Re[Oe]=De)}Re.length=Oe+1;const ce=i.getParameter(o.UNPACK_ROW_LENGTH),de=i.getParameter(o.UNPACK_SKIP_PIXELS),Pe=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,b.width);for(let Ue=0,Le=Re.length;Ue<Le;Ue++){const De=Re[Ue],et=Math.floor(De.start/4),nt=Math.ceil(De.count/4),dt=et%b.width,k=Math.floor(et/b.width),me=nt,ue=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,dt),i.pixelStorei(o.UNPACK_SKIP_ROWS,k),i.texSubImage2D(o.TEXTURE_2D,0,dt,k,me,ue,$,xe,b.data)}D.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ce),i.pixelStorei(o.UNPACK_SKIP_PIXELS,de),i.pixelStorei(o.UNPACK_SKIP_ROWS,Pe)}}function ze(D,b,$){let xe=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(xe=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(xe=o.TEXTURE_3D);const Te=oe(D,b),Re=b.source;i.bindTexture(xe,D.__webglTexture,o.TEXTURE0+$);const Oe=r.get(Re);if(Re.version!==Oe.__version||Te===!0){if(i.activeTexture(o.TEXTURE0+$),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ue=bt.getPrimaries(bt.workingColorSpace),Ie=b.colorSpace===mr?null:bt.getPrimaries(b.colorSpace),ve=b.colorSpace===mr||ue===Ie?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment);let de=y(b.image,!1,l.maxTextureSize);de=we(b,de);const Pe=c.convert(b.format,b.colorSpace),Ue=c.convert(b.type);let Le=L(b.internalFormat,Pe,Ue,b.normalized,b.colorSpace,b.isVideoTexture);Ne(xe,b);let De;const et=b.mipmaps,nt=b.isVideoTexture!==!0,dt=Oe.__version===void 0||Te===!0,k=Re.dataReady,me=I(b,de);if(b.isDepthTexture)Le=V(b.format===jr,b.type),dt&&(nt?i.texStorage2D(o.TEXTURE_2D,1,Le,de.width,de.height):i.texImage2D(o.TEXTURE_2D,0,Le,de.width,de.height,0,Pe,Ue,null));else if(b.isDataTexture)if(et.length>0){nt&&dt&&i.texStorage2D(o.TEXTURE_2D,me,Le,et[0].width,et[0].height);for(let ue=0,Ie=et.length;ue<Ie;ue++)De=et[ue],nt?k&&i.texSubImage2D(o.TEXTURE_2D,ue,0,0,De.width,De.height,Pe,Ue,De.data):i.texImage2D(o.TEXTURE_2D,ue,Le,De.width,De.height,0,Pe,Ue,De.data);b.generateMipmaps=!1}else nt?(dt&&i.texStorage2D(o.TEXTURE_2D,me,Le,de.width,de.height),k&&Ae(b,de,Pe,Ue)):i.texImage2D(o.TEXTURE_2D,0,Le,de.width,de.height,0,Pe,Ue,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){nt&&dt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,me,Le,et[0].width,et[0].height,de.depth);for(let ue=0,Ie=et.length;ue<Ie;ue++)if(De=et[ue],b.format!==zi)if(Pe!==null)if(nt){if(k)if(b.layerUpdates.size>0){const ve=I_(De.width,De.height,b.format,b.type);for(const pe of b.layerUpdates){const He=De.data.subarray(pe*ve/De.data.BYTES_PER_ELEMENT,(pe+1)*ve/De.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ue,0,0,pe,De.width,De.height,1,Pe,He)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ue,0,0,0,De.width,De.height,de.depth,Pe,De.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ue,Le,De.width,De.height,de.depth,0,De.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?k&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ue,0,0,0,De.width,De.height,de.depth,Pe,Ue,De.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ue,Le,De.width,De.height,de.depth,0,Pe,Ue,De.data)}else{nt&&dt&&i.texStorage2D(o.TEXTURE_2D,me,Le,et[0].width,et[0].height);for(let ue=0,Ie=et.length;ue<Ie;ue++)De=et[ue],b.format!==zi?Pe!==null?nt?k&&i.compressedTexSubImage2D(o.TEXTURE_2D,ue,0,0,De.width,De.height,Pe,De.data):i.compressedTexImage2D(o.TEXTURE_2D,ue,Le,De.width,De.height,0,De.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?k&&i.texSubImage2D(o.TEXTURE_2D,ue,0,0,De.width,De.height,Pe,Ue,De.data):i.texImage2D(o.TEXTURE_2D,ue,Le,De.width,De.height,0,Pe,Ue,De.data)}else if(b.isDataArrayTexture)if(nt){if(dt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,me,Le,de.width,de.height,de.depth),k)if(b.layerUpdates.size>0){const ue=I_(de.width,de.height,b.format,b.type);for(const Ie of b.layerUpdates){const ve=de.data.subarray(Ie*ue/de.data.BYTES_PER_ELEMENT,(Ie+1)*ue/de.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Ie,de.width,de.height,1,Pe,Ue,ve)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Pe,Ue,de.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Le,de.width,de.height,de.depth,0,Pe,Ue,de.data);else if(b.isData3DTexture)nt?(dt&&i.texStorage3D(o.TEXTURE_3D,me,Le,de.width,de.height,de.depth),k&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Pe,Ue,de.data)):i.texImage3D(o.TEXTURE_3D,0,Le,de.width,de.height,de.depth,0,Pe,Ue,de.data);else if(b.isFramebufferTexture){if(dt)if(nt)i.texStorage2D(o.TEXTURE_2D,me,Le,de.width,de.height);else{let ue=de.width,Ie=de.height;for(let ve=0;ve<me;ve++)i.texImage2D(o.TEXTURE_2D,ve,Le,ue,Ie,0,Pe,Ue,null),ue>>=1,Ie>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in o){const ue=o.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),de.parentNode!==ue){ue.appendChild(de),x.add(b),ue.onpaint=tt=>{const Kt=tt.changedElements;for(const mt of x)Kt.includes(mt.image)&&(mt.needsUpdate=!0)},ue.requestPaint();return}const Ie=0,ve=o.RGBA,pe=o.RGBA,He=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,Ie,ve,pe,He,de),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(et.length>0){if(nt&&dt){const ue=Wt(et[0]);i.texStorage2D(o.TEXTURE_2D,me,Le,ue.width,ue.height)}for(let ue=0,Ie=et.length;ue<Ie;ue++)De=et[ue],nt?k&&i.texSubImage2D(o.TEXTURE_2D,ue,0,0,Pe,Ue,De):i.texImage2D(o.TEXTURE_2D,ue,Le,Pe,Ue,De);b.generateMipmaps=!1}else if(nt){if(dt){const ue=Wt(de);i.texStorage2D(o.TEXTURE_2D,me,Le,ue.width,ue.height)}k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pe,Ue,de)}else i.texImage2D(o.TEXTURE_2D,0,Le,Pe,Ue,de);v(b)&&w(xe),Oe.__version=Re.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Je(D,b,$){if(b.image.length!==6)return;const xe=oe(D,b),Te=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+$);const Re=r.get(Te);if(Te.version!==Re.__version||xe===!0){i.activeTexture(o.TEXTURE0+$);const Oe=bt.getPrimaries(bt.workingColorSpace),ce=b.colorSpace===mr?null:bt.getPrimaries(b.colorSpace),de=b.colorSpace===mr||Oe===ce?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Pe=b.isCompressedTexture||b.image[0].isCompressedTexture,Ue=b.image[0]&&b.image[0].isDataTexture,Le=[];for(let pe=0;pe<6;pe++)!Pe&&!Ue?Le[pe]=y(b.image[pe],!0,l.maxCubemapSize):Le[pe]=Ue?b.image[pe].image:b.image[pe],Le[pe]=we(b,Le[pe]);const De=Le[0],et=c.convert(b.format,b.colorSpace),nt=c.convert(b.type),dt=L(b.internalFormat,et,nt,b.normalized,b.colorSpace),k=b.isVideoTexture!==!0,me=Re.__version===void 0||xe===!0,ue=Te.dataReady;let Ie=I(b,De);Ne(o.TEXTURE_CUBE_MAP,b);let ve;if(Pe){k&&me&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ie,dt,De.width,De.height);for(let pe=0;pe<6;pe++){ve=Le[pe].mipmaps;for(let He=0;He<ve.length;He++){const tt=ve[He];b.format!==zi?et!==null?k?ue&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,0,0,tt.width,tt.height,et,tt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,dt,tt.width,tt.height,0,tt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ue&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,0,0,tt.width,tt.height,et,nt,tt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,dt,tt.width,tt.height,0,et,nt,tt.data)}}}else{if(ve=b.mipmaps,k&&me){ve.length>0&&Ie++;const pe=Wt(Le[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ie,dt,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Ue){k?ue&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Le[pe].width,Le[pe].height,et,nt,Le[pe].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,dt,Le[pe].width,Le[pe].height,0,et,nt,Le[pe].data);for(let He=0;He<ve.length;He++){const Kt=ve[He].image[pe].image;k?ue&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,0,0,Kt.width,Kt.height,et,nt,Kt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,dt,Kt.width,Kt.height,0,et,nt,Kt.data)}}else{k?ue&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,et,nt,Le[pe]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,dt,et,nt,Le[pe]);for(let He=0;He<ve.length;He++){const tt=ve[He];k?ue&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,0,0,et,nt,tt.image[pe]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,dt,et,nt,tt.image[pe])}}}v(b)&&w(o.TEXTURE_CUBE_MAP),Re.__version=Te.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Ze(D,b,$,xe,Te,Re){const Oe=c.convert($.format,$.colorSpace),ce=c.convert($.type),de=L($.internalFormat,Oe,ce,$.normalized,$.colorSpace),Pe=r.get(b),Ue=r.get($);if(Ue.__renderTarget=b,!Pe.__hasExternalTextures){const Le=Math.max(1,b.width>>Re),De=Math.max(1,b.height>>Re);Te===o.TEXTURE_3D||Te===o.TEXTURE_2D_ARRAY?i.texImage3D(Te,Re,de,Le,De,b.depth,0,Oe,ce,null):i.texImage2D(Te,Re,de,Le,De,0,Oe,ce,null)}i.bindFramebuffer(o.FRAMEBUFFER,D),ut(b)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xe,Te,Ue.__webglTexture,0,Zt(b)):(Te===o.TEXTURE_2D||Te>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Te<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xe,Te,Ue.__webglTexture,Re),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ot(D,b,$){if(o.bindRenderbuffer(o.RENDERBUFFER,D),b.depthBuffer){const xe=b.depthTexture,Te=xe&&xe.isDepthTexture?xe.type:null,Re=V(b.stencilBuffer,Te),Oe=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;ut(b)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Zt(b),Re,b.width,b.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,Zt(b),Re,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Re,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Oe,o.RENDERBUFFER,D)}else{const xe=b.textures;for(let Te=0;Te<xe.length;Te++){const Re=xe[Te],Oe=c.convert(Re.format,Re.colorSpace),ce=c.convert(Re.type),de=L(Re.internalFormat,Oe,ce,Re.normalized,Re.colorSpace);ut(b)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Zt(b),de,b.width,b.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,Zt(b),de,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,de,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ot(D,b,$){const xe=b.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Te=r.get(b.depthTexture);if(Te.__renderTarget=b,(!Te.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),xe){if(Te.__webglInit===void 0&&(Te.__webglInit=!0,b.depthTexture.addEventListener("dispose",z)),Te.__webglTexture===void 0){Te.__webglTexture=o.createTexture(),i.bindTexture(o.TEXTURE_CUBE_MAP,Te.__webglTexture),Ne(o.TEXTURE_CUBE_MAP,b.depthTexture);const Pe=c.convert(b.depthTexture.format),Ue=c.convert(b.depthTexture.type);let Le;b.depthTexture.format===Na?Le=o.DEPTH_COMPONENT24:b.depthTexture.format===jr&&(Le=o.DEPTH24_STENCIL8);for(let De=0;De<6;De++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Le,b.width,b.height,0,Pe,Ue,null)}}else Y(b.depthTexture,0);const Re=Te.__webglTexture,Oe=Zt(b),ce=xe?o.TEXTURE_CUBE_MAP_POSITIVE_X+$:o.TEXTURE_2D,de=b.depthTexture.format===jr?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(b.depthTexture.format===Na)ut(b)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,de,ce,Re,0,Oe):o.framebufferTexture2D(o.FRAMEBUFFER,de,ce,Re,0);else if(b.depthTexture.format===jr)ut(b)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,de,ce,Re,0,Oe):o.framebufferTexture2D(o.FRAMEBUFFER,de,ce,Re,0);else throw new Error("Unknown depthTexture format")}function pt(D){const b=r.get(D),$=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){const xe=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),xe){const Te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,xe.removeEventListener("dispose",Te)};xe.addEventListener("dispose",Te),b.__depthDisposeCallback=Te}b.__boundDepthTexture=xe}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if($)for(let xe=0;xe<6;xe++)ot(b.__webglFramebuffer[xe],D,xe);else{const xe=D.texture.mipmaps;xe&&xe.length>0?ot(b.__webglFramebuffer[0],D,0):ot(b.__webglFramebuffer,D,0)}else if($){b.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[xe]),b.__webglDepthbuffer[xe]===void 0)b.__webglDepthbuffer[xe]=o.createRenderbuffer(),Ot(b.__webglDepthbuffer[xe],D,!1);else{const Te=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Re=b.__webglDepthbuffer[xe];o.bindRenderbuffer(o.RENDERBUFFER,Re),o.framebufferRenderbuffer(o.FRAMEBUFFER,Te,o.RENDERBUFFER,Re)}}else{const xe=D.texture.mipmaps;if(xe&&xe.length>0?i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),Ot(b.__webglDepthbuffer,D,!1);else{const Te=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Re=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Re),o.framebufferRenderbuffer(o.FRAMEBUFFER,Te,o.RENDERBUFFER,Re)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ct(D,b,$){const xe=r.get(D);b!==void 0&&Ze(xe.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),$!==void 0&&pt(D)}function at(D){const b=D.texture,$=r.get(D),xe=r.get(b);D.addEventListener("dispose",T);const Te=D.textures,Re=D.isWebGLCubeRenderTarget===!0,Oe=Te.length>1;if(Oe||(xe.__webglTexture===void 0&&(xe.__webglTexture=o.createTexture()),xe.__version=b.version,d.memory.textures++),Re){$.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer[ce]=[];for(let de=0;de<b.mipmaps.length;de++)$.__webglFramebuffer[ce][de]=o.createFramebuffer()}else $.__webglFramebuffer[ce]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer=[];for(let ce=0;ce<b.mipmaps.length;ce++)$.__webglFramebuffer[ce]=o.createFramebuffer()}else $.__webglFramebuffer=o.createFramebuffer();if(Oe)for(let ce=0,de=Te.length;ce<de;ce++){const Pe=r.get(Te[ce]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=o.createTexture(),d.memory.textures++)}if(D.samples>0&&ut(D)===!1){$.__webglMultisampledFramebuffer=o.createFramebuffer(),$.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ce=0;ce<Te.length;ce++){const de=Te[ce];$.__webglColorRenderbuffer[ce]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,$.__webglColorRenderbuffer[ce]);const Pe=c.convert(de.format,de.colorSpace),Ue=c.convert(de.type),Le=L(de.internalFormat,Pe,Ue,de.normalized,de.colorSpace,D.isXRRenderTarget===!0),De=Zt(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,De,Le,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ce,o.RENDERBUFFER,$.__webglColorRenderbuffer[ce])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=o.createRenderbuffer(),Ot($.__webglDepthRenderbuffer,D,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Re){i.bindTexture(o.TEXTURE_CUBE_MAP,xe.__webglTexture),Ne(o.TEXTURE_CUBE_MAP,b);for(let ce=0;ce<6;ce++)if(b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)Ze($.__webglFramebuffer[ce][de],D,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,de);else Ze($.__webglFramebuffer[ce],D,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);v(b)&&w(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Oe){for(let ce=0,de=Te.length;ce<de;ce++){const Pe=Te[ce],Ue=r.get(Pe);let Le=o.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Le=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Le,Ue.__webglTexture),Ne(Le,Pe),Ze($.__webglFramebuffer,D,Pe,o.COLOR_ATTACHMENT0+ce,Le,0),v(Pe)&&w(Le)}i.unbindTexture()}else{let ce=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ce=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ce,xe.__webglTexture),Ne(ce,b),b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)Ze($.__webglFramebuffer[de],D,b,o.COLOR_ATTACHMENT0,ce,de);else Ze($.__webglFramebuffer,D,b,o.COLOR_ATTACHMENT0,ce,0);v(b)&&w(ce),i.unbindTexture()}D.depthBuffer&&pt(D)}function $t(D){const b=D.textures;for(let $=0,xe=b.length;$<xe;$++){const Te=b[$];if(v(Te)){const Re=P(D),Oe=r.get(Te).__webglTexture;i.bindTexture(Re,Oe),w(Re),i.unbindTexture()}}}const It=[],dn=[];function j(D){if(D.samples>0){if(ut(D)===!1){const b=D.textures,$=D.width,xe=D.height;let Te=o.COLOR_BUFFER_BIT;const Re=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Oe=r.get(D),ce=b.length>1;if(ce)for(let Pe=0;Pe<b.length;Pe++)i.bindFramebuffer(o.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pe,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Oe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pe,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const de=D.texture.mipmaps;de&&de.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Pe=0;Pe<b.length;Pe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Te|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Te|=o.STENCIL_BUFFER_BIT)),ce){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Oe.__webglColorRenderbuffer[Pe]);const Ue=r.get(b[Pe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ue,0)}o.blitFramebuffer(0,0,$,xe,0,0,$,xe,Te,o.NEAREST),m===!0&&(It.length=0,dn.length=0,It.push(o.COLOR_ATTACHMENT0+Pe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(It.push(Re),dn.push(Re),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,dn)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,It))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ce)for(let Pe=0;Pe<b.length;Pe++){i.bindFramebuffer(o.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pe,o.RENDERBUFFER,Oe.__webglColorRenderbuffer[Pe]);const Ue=r.get(b[Pe]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Oe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pe,o.TEXTURE_2D,Ue,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&m){const b=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function Zt(D){return Math.min(l.maxSamples,D.samples)}function ut(D){const b=r.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(D){const b=d.render.frame;S.get(D)!==b&&(S.set(D,b),D.update())}function we(D,b){const $=D.colorSpace,xe=D.format,Te=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==$c&&$!==mr&&(bt.getTransfer($)===Vt?(xe!==zi||Te!==_i)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",$)),b}function Wt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=he,this.getTextureUnits=_e,this.setTextureUnits=W,this.setTexture2D=Y,this.setTexture2DArray=fe,this.setTexture3D=be,this.setTextureCube=O,this.rebindTextures=Ct,this.setupRenderTarget=at,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=ut,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function cA(o,t){function i(r,l=mr){let c;const d=bt.getTransfer(l);if(r===_i)return o.UNSIGNED_BYTE;if(r===$h)return o.UNSIGNED_SHORT_4_4_4_4;if(r===ep)return o.UNSIGNED_SHORT_5_5_5_1;if(r===gx)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===_x)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===px)return o.BYTE;if(r===mx)return o.SHORT;if(r===el)return o.UNSIGNED_SHORT;if(r===Jh)return o.INT;if(r===ta)return o.UNSIGNED_INT;if(r===Ki)return o.FLOAT;if(r===Da)return o.HALF_FLOAT;if(r===xx)return o.ALPHA;if(r===vx)return o.RGB;if(r===zi)return o.RGBA;if(r===Na)return o.DEPTH_COMPONENT;if(r===jr)return o.DEPTH_STENCIL;if(r===Sx)return o.RED;if(r===tp)return o.RED_INTEGER;if(r===qr)return o.RG;if(r===np)return o.RG_INTEGER;if(r===ip)return o.RGBA_INTEGER;if(r===Xc||r===jc||r===Wc||r===qc)if(d===Vt)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Xc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===jc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Wc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===qc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Xc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===jc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Wc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===qc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ph||r===mh||r===gh||r===_h)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===ph)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===mh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===gh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_h)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xh||r===vh||r===Sh||r===yh||r===Mh||r===Qc||r===bh)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(r===xh||r===vh)return d===Vt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Sh)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===yh)return c.COMPRESSED_R11_EAC;if(r===Mh)return c.COMPRESSED_SIGNED_R11_EAC;if(r===Qc)return c.COMPRESSED_RG11_EAC;if(r===bh)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Eh||r===Th||r===Ah||r===Rh||r===Ch||r===wh||r===Dh||r===Nh||r===Uh||r===Lh||r===Oh||r===Ph||r===Ih||r===Bh)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Eh)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Th)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ah)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Rh)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ch)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===wh)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dh)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Nh)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Uh)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Lh)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Oh)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ph)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ih)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bh)return d===Vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Fh||r===zh||r===Hh)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(r===Fh)return d===Vt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===zh)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Hh)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Gh||r===Vh||r===Jc||r===kh)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(r===Gh)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Vh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Jc)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===kh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===tl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const uA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fA=`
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

}`;class dA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const r=new wx(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,r=new na({vertexShader:uA,fragmentShader:fA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new an(new Ys(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hA extends Yr{constructor(t,i){super();const r=this;let l=null,c=1,d=null,p="local-floor",m=1,h=null,S=null,x=null,g=null,M=null,E=null;const C=typeof XRWebGLBinding<"u",y=new dA,v={},w=i.getContextAttributes();let P=null,L=null;const V=[],I=[],z=new At;let T=null;const F=new gi;F.viewport=new on;const Q=new gi;Q.viewport=new on;const G=[F,Q],Z=new bM;let he=null,_e=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Ee=V[oe];return Ee===void 0&&(Ee=new Cd,V[oe]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(oe){let Ee=V[oe];return Ee===void 0&&(Ee=new Cd,V[oe]=Ee),Ee.getGripSpace()},this.getHand=function(oe){let Ee=V[oe];return Ee===void 0&&(Ee=new Cd,V[oe]=Ee),Ee.getHandSpace()};function W(oe){const Ee=I.indexOf(oe.inputSource);if(Ee===-1)return;const Ae=V[Ee];Ae!==void 0&&(Ae.update(oe.inputSource,oe.frame,h||d),Ae.dispatchEvent({type:oe.type,data:oe.inputSource}))}function N(){l.removeEventListener("select",W),l.removeEventListener("selectstart",W),l.removeEventListener("selectend",W),l.removeEventListener("squeeze",W),l.removeEventListener("squeezestart",W),l.removeEventListener("squeezeend",W),l.removeEventListener("end",N),l.removeEventListener("inputsourceschange",B);for(let oe=0;oe<V.length;oe++){const Ee=I[oe];Ee!==null&&(I[oe]=null,V[oe].disconnect(Ee))}he=null,_e=null,y.reset();for(const oe in v)delete v[oe];t.setRenderTarget(P),M=null,g=null,x=null,l=null,L=null,Ne.stop(),r.isPresenting=!1,t.setPixelRatio(T),t.setSize(z.width,z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){c=oe,r.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){p=oe,r.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||d},this.setReferenceSpace=function(oe){h=oe},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return x===null&&C&&(x=new XRWebGLBinding(l,i)),x},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(oe){if(l=oe,l!==null){if(P=t.getRenderTarget(),l.addEventListener("select",W),l.addEventListener("selectstart",W),l.addEventListener("selectend",W),l.addEventListener("squeeze",W),l.addEventListener("squeezestart",W),l.addEventListener("squeezeend",W),l.addEventListener("end",N),l.addEventListener("inputsourceschange",B),w.xrCompatible!==!0&&await i.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(z),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,ze=null,Je=null;w.depth&&(Je=w.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Ae=w.stencil?jr:Na,ze=w.stencil?tl:ta);const Ze={colorFormat:i.RGBA8,depthFormat:Je,scaleFactor:c};x=this.getBinding(),g=x.createProjectionLayer(Ze),l.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),L=new $i(g.textureWidth,g.textureHeight,{format:zi,type:_i,depthTexture:new qs(g.textureWidth,g.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const Ae={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,Ae),l.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new $i(M.framebufferWidth,M.framebufferHeight,{format:zi,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(m),h=null,d=await l.requestReferenceSpace(p),Ne.setContext(l),Ne.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function B(oe){for(let Ee=0;Ee<oe.removed.length;Ee++){const Ae=oe.removed[Ee],ze=I.indexOf(Ae);ze>=0&&(I[ze]=null,V[ze].disconnect(Ae))}for(let Ee=0;Ee<oe.added.length;Ee++){const Ae=oe.added[Ee];let ze=I.indexOf(Ae);if(ze===-1){for(let Ze=0;Ze<V.length;Ze++)if(Ze>=I.length){I.push(Ae),ze=Ze;break}else if(I[Ze]===null){I[Ze]=Ae,ze=Ze;break}if(ze===-1)break}const Je=V[ze];Je&&Je.connect(Ae)}}const Y=new ee,fe=new ee;function be(oe,Ee,Ae){Y.setFromMatrixPosition(Ee.matrixWorld),fe.setFromMatrixPosition(Ae.matrixWorld);const ze=Y.distanceTo(fe),Je=Ee.projectionMatrix.elements,Ze=Ae.projectionMatrix.elements,Ot=Je[14]/(Je[10]-1),ot=Je[14]/(Je[10]+1),pt=(Je[9]+1)/Je[5],Ct=(Je[9]-1)/Je[5],at=(Je[8]-1)/Je[0],$t=(Ze[8]+1)/Ze[0],It=Ot*at,dn=Ot*$t,j=ze/(-at+$t),Zt=j*-at;if(Ee.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(Zt),oe.translateZ(j),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),Je[10]===-1)oe.projectionMatrix.copy(Ee.projectionMatrix),oe.projectionMatrixInverse.copy(Ee.projectionMatrixInverse);else{const ut=Ot+j,wt=ot+j,we=It-Zt,Wt=dn+(ze-Zt),D=pt*ot/wt*ut,b=Ct*ot/wt*ut;oe.projectionMatrix.makePerspective(we,Wt,D,b,ut,wt),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function O(oe,Ee){Ee===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Ee.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(l===null)return;let Ee=oe.near,Ae=oe.far;y.texture!==null&&(y.depthNear>0&&(Ee=y.depthNear),y.depthFar>0&&(Ae=y.depthFar)),Z.near=Q.near=F.near=Ee,Z.far=Q.far=F.far=Ae,(he!==Z.near||_e!==Z.far)&&(l.updateRenderState({depthNear:Z.near,depthFar:Z.far}),he=Z.near,_e=Z.far),Z.layers.mask=oe.layers.mask|6,F.layers.mask=Z.layers.mask&-5,Q.layers.mask=Z.layers.mask&-3;const ze=oe.parent,Je=Z.cameras;O(Z,ze);for(let Ze=0;Ze<Je.length;Ze++)O(Je[Ze],ze);Je.length===2?be(Z,F,Q):Z.projectionMatrix.copy(F.projectionMatrix),J(oe,Z,ze)};function J(oe,Ee,Ae){Ae===null?oe.matrix.copy(Ee.matrixWorld):(oe.matrix.copy(Ae.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Ee.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Ee.projectionMatrix),oe.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Wh*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(g===null&&M===null))return m},this.setFoveation=function(oe){m=oe,g!==null&&(g.fixedFoveation=oe),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=oe)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Z)},this.getCameraTexture=function(oe){return v[oe]};let Me=null;function Ce(oe,Ee){if(S=Ee.getViewerPose(h||d),E=Ee,S!==null){const Ae=S.views;M!==null&&(t.setRenderTargetFramebuffer(L,M.framebuffer),t.setRenderTarget(L));let ze=!1;Ae.length!==Z.cameras.length&&(Z.cameras.length=0,ze=!0);for(let ot=0;ot<Ae.length;ot++){const pt=Ae[ot];let Ct=null;if(M!==null)Ct=M.getViewport(pt);else{const $t=x.getViewSubImage(g,pt);Ct=$t.viewport,ot===0&&(t.setRenderTargetTextures(L,$t.colorTexture,$t.depthStencilTexture),t.setRenderTarget(L))}let at=G[ot];at===void 0&&(at=new gi,at.layers.enable(ot),at.viewport=new on,G[ot]=at),at.matrix.fromArray(pt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(pt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),ot===0&&(Z.matrix.copy(at.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),ze===!0&&Z.cameras.push(at)}const Je=l.enabledFeatures;if(Je&&Je.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){x=r.getBinding();const ot=x.getDepthInformation(Ae[0]);ot&&ot.isValid&&ot.texture&&y.init(ot,l.renderState)}if(Je&&Je.includes("camera-access")&&C){t.state.unbindTexture(),x=r.getBinding();for(let ot=0;ot<Ae.length;ot++){const pt=Ae[ot].camera;if(pt){let Ct=v[pt];Ct||(Ct=new wx,v[pt]=Ct);const at=x.getCameraImage(pt);Ct.sourceTexture=at}}}}for(let Ae=0;Ae<V.length;Ae++){const ze=I[Ae],Je=V[Ae];ze!==null&&Je!==void 0&&Je.update(ze,Ee,h||d)}Me&&Me(oe,Ee),Ee.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Ee}),E=null}const Ne=new Ox;Ne.setAnimationLoop(Ce),this.setAnimationLoop=function(oe){Me=oe},this.dispose=function(){}}}const pA=new ln,Gx=new st;Gx.set(-1,0,0,0,1,0,0,0,1);function mA(o,t){function i(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function r(y,v){v.color.getRGB(y.fogColor.value,Dx(o)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function l(y,v,w,P,L){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?c(y,v):v.isMeshLambertMaterial?(c(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(c(y,v),x(y,v)):v.isMeshPhongMaterial?(c(y,v),S(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(c(y,v),g(y,v),v.isMeshPhysicalMaterial&&M(y,v,L)):v.isMeshMatcapMaterial?(c(y,v),E(y,v)):v.isMeshDepthMaterial?c(y,v):v.isMeshDistanceMaterial?(c(y,v),C(y,v)):v.isMeshNormalMaterial?c(y,v):v.isLineBasicMaterial?(d(y,v),v.isLineDashedMaterial&&p(y,v)):v.isPointsMaterial?m(y,v,w,P):v.isSpriteMaterial?h(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function c(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,i(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,i(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===ai&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,i(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===ai&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,i(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,i(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const w=t.get(v),P=w.envMap,L=w.envMapRotation;P&&(y.envMap.value=P,y.envMapRotation.value.setFromMatrix4(pA.makeRotationFromEuler(L)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Gx),y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,y.aoMapTransform))}function d(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,i(v.map,y.mapTransform))}function p(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function m(y,v,w,P){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*w,y.scale.value=P*.5,v.map&&(y.map.value=v.map,i(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,i(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,i(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function S(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function x(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function g(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function M(y,v,w){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===ai&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=w.texture,y.transmissionSamplerSize.value.set(w.width,w.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,v){v.matcap&&(y.matcap.value=v.matcap)}function C(y,v){const w=t.get(v).light;y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),y.nearDistance.value=w.shadow.camera.near,y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function gA(o,t,i,r){let l={},c={},d=[];const p=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(w,P){const L=P.program;r.uniformBlockBinding(w,L)}function h(w,P){let L=l[w.id];L===void 0&&(E(w),L=S(w),l[w.id]=L,w.addEventListener("dispose",y));const V=P.program;r.updateUBOMapping(w,V);const I=t.render.frame;c[w.id]!==I&&(g(w),c[w.id]=I)}function S(w){const P=x();w.__bindingPointIndex=P;const L=o.createBuffer(),V=w.__size,I=w.usage;return o.bindBuffer(o.UNIFORM_BUFFER,L),o.bufferData(o.UNIFORM_BUFFER,V,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,L),L}function x(){for(let w=0;w<p;w++)if(d.indexOf(w)===-1)return d.push(w),w;return Rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(w){const P=l[w.id],L=w.uniforms,V=w.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let I=0,z=L.length;I<z;I++){const T=Array.isArray(L[I])?L[I]:[L[I]];for(let F=0,Q=T.length;F<Q;F++){const G=T[F];if(M(G,I,F,V)===!0){const Z=G.__offset,he=Array.isArray(G.value)?G.value:[G.value];let _e=0;for(let W=0;W<he.length;W++){const N=he[W],B=C(N);typeof N=="number"||typeof N=="boolean"?(G.__data[0]=N,o.bufferSubData(o.UNIFORM_BUFFER,Z+_e,G.__data)):N.isMatrix3?(G.__data[0]=N.elements[0],G.__data[1]=N.elements[1],G.__data[2]=N.elements[2],G.__data[3]=0,G.__data[4]=N.elements[3],G.__data[5]=N.elements[4],G.__data[6]=N.elements[5],G.__data[7]=0,G.__data[8]=N.elements[6],G.__data[9]=N.elements[7],G.__data[10]=N.elements[8],G.__data[11]=0):ArrayBuffer.isView(N)?G.__data.set(new N.constructor(N.buffer,N.byteOffset,G.__data.length)):(N.toArray(G.__data,_e),_e+=B.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Z,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(w,P,L,V){const I=w.value,z=P+"_"+L;if(V[z]===void 0)return typeof I=="number"||typeof I=="boolean"?V[z]=I:ArrayBuffer.isView(I)?V[z]=I.slice():V[z]=I.clone(),!0;{const T=V[z];if(typeof I=="number"||typeof I=="boolean"){if(T!==I)return V[z]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(T.equals(I)===!1)return T.copy(I),!0}}return!1}function E(w){const P=w.uniforms;let L=0;const V=16;for(let z=0,T=P.length;z<T;z++){const F=Array.isArray(P[z])?P[z]:[P[z]];for(let Q=0,G=F.length;Q<G;Q++){const Z=F[Q],he=Array.isArray(Z.value)?Z.value:[Z.value];for(let _e=0,W=he.length;_e<W;_e++){const N=he[_e],B=C(N),Y=L%V,fe=Y%B.boundary,be=Y+fe;L+=fe,be!==0&&V-be<B.storage&&(L+=V-be),Z.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=L,L+=B.storage}}}const I=L%V;return I>0&&(L+=V-I),w.__size=L,w.__cache={},this}function C(w){const P={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(P.boundary=4,P.storage=4):w.isVector2?(P.boundary=8,P.storage=8):w.isVector3||w.isColor?(P.boundary=16,P.storage=12):w.isVector4?(P.boundary=16,P.storage=16):w.isMatrix3?(P.boundary=48,P.storage=48):w.isMatrix4?(P.boundary=64,P.storage=64):w.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(P.boundary=16,P.storage=w.byteLength):it("WebGLRenderer: Unsupported uniform value type.",w),P}function y(w){const P=w.target;P.removeEventListener("dispose",y);const L=d.indexOf(P.__bindingPointIndex);d.splice(L,1),o.deleteBuffer(l[P.id]),delete l[P.id],delete c[P.id]}function v(){for(const w in l)o.deleteBuffer(l[w]);d=[],l={},c={}}return{bind:m,update:h,dispose:v}}const _A=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let qi=null;function xA(){return qi===null&&(qi=new aM(_A,16,16,qr,Da),qi.name="DFG_LUT",qi.minFilter=Gn,qi.magFilter=Gn,qi.wrapS=Ra,qi.wrapT=Ra,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}class vA{constructor(t={}){const{canvas:i=Py(),context:r=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:h=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:g=!1,outputBufferType:M=_i}=t;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=d;const C=M,y=new Set([ip,np,tp]),v=new Set([_i,ta,el,tl,$h,ep]),w=new Uint32Array(4),P=new Int32Array(4),L=new ee;let V=null,I=null;const z=[],T=[];let F=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const Q=this;let G=!1,Z=null;this._outputColorSpace=Ci;let he=0,_e=0,W=null,N=-1,B=null;const Y=new on,fe=new on;let be=null;const O=new Tt(0);let J=0,Me=i.width,Ce=i.height,Ne=1,oe=null,Ee=null;const Ae=new on(0,0,Me,Ce),ze=new on(0,0,Me,Ce);let Je=!1;const Ze=new op;let Ot=!1,ot=!1;const pt=new ln,Ct=new ee,at=new on,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function dn(){return W===null?Ne:1}let j=r;function Zt(A,q){return i.getContext(A,q)}try{const A={alpha:!0,depth:l,stencil:c,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:h,powerPreference:S,failIfMajorPerformanceCaveat:x};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Kh}`),i.addEventListener("webglcontextlost",pe,!1),i.addEventListener("webglcontextrestored",He,!1),i.addEventListener("webglcontextcreationerror",tt,!1),j===null){const q="webgl2";if(j=Zt(q,A),j===null)throw Zt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw Rt("WebGLRenderer: "+A.message),A}let ut,wt,we,Wt,D,b,$,xe,Te,Re,Oe,ce,de,Pe,Ue,Le,De,et,nt,dt,k,me,ue;function Ie(){ut=new xT(j),ut.init(),k=new cA(j,ut),wt=new uT(j,ut,t,k),we=new oA(j,ut),wt.reversedDepthBuffer&&g&&we.buffers.depth.setReversed(!0),Wt=new yT(j),D=new q1,b=new lA(j,ut,we,D,wt,k,Wt),$=new _T(Q),xe=new TM(j),me=new lT(j,xe),Te=new vT(j,xe,Wt,me),Re=new bT(j,Te,xe,me,Wt),et=new MT(j,wt,b),Ue=new fT(D),Oe=new W1(Q,$,ut,wt,me,Ue),ce=new mA(Q,D),de=new Z1,Pe=new tA(ut),De=new oT(Q,$,we,Re,E,m),Le=new sA(Q,Re,wt),ue=new gA(j,Wt,wt,we),nt=new cT(j,ut,Wt),dt=new ST(j,ut,Wt),Wt.programs=Oe.programs,Q.capabilities=wt,Q.extensions=ut,Q.properties=D,Q.renderLists=de,Q.shadowMap=Le,Q.state=we,Q.info=Wt}Ie(),C!==_i&&(F=new TT(C,i.width,i.height,l,c));const ve=new hA(Q,j);this.xr=ve,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ne},this.setPixelRatio=function(A){A!==void 0&&(Ne=A,this.setSize(Me,Ce,!1))},this.getSize=function(A){return A.set(Me,Ce)},this.setSize=function(A,q,re=!0){if(ve.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=A,Ce=q,i.width=Math.floor(A*Ne),i.height=Math.floor(q*Ne),re===!0&&(i.style.width=A+"px",i.style.height=q+"px"),F!==null&&F.setSize(i.width,i.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(Me*Ne,Ce*Ne).floor()},this.setDrawingBufferSize=function(A,q,re){Me=A,Ce=q,Ne=re,i.width=Math.floor(A*re),i.height=Math.floor(q*re),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(C===_i){Rt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){it("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(Ae)},this.setViewport=function(A,q,re,ie){A.isVector4?Ae.set(A.x,A.y,A.z,A.w):Ae.set(A,q,re,ie),we.viewport(Y.copy(Ae).multiplyScalar(Ne).round())},this.getScissor=function(A){return A.copy(ze)},this.setScissor=function(A,q,re,ie){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,q,re,ie),we.scissor(fe.copy(ze).multiplyScalar(Ne).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(A){we.setScissorTest(Je=A)},this.setOpaqueSort=function(A){oe=A},this.setTransparentSort=function(A){Ee=A},this.getClearColor=function(A){return A.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,re=!0){let ie=0;if(A){let ae=!1;if(W!==null){const Fe=W.texture.format;ae=y.has(Fe)}if(ae){const Fe=W.texture.type,ke=v.has(Fe),Be=De.getClearColor(),je=De.getClearAlpha(),Xe=Be.r,Ke=Be.g,lt=Be.b;ke?(w[0]=Xe,w[1]=Ke,w[2]=lt,w[3]=je,j.clearBufferuiv(j.COLOR,0,w)):(P[0]=Xe,P[1]=Ke,P[2]=lt,P[3]=je,j.clearBufferiv(j.COLOR,0,P))}else ie|=j.COLOR_BUFFER_BIT}q&&(ie|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ie|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&j.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),Z=A},this.dispose=function(){i.removeEventListener("webglcontextlost",pe,!1),i.removeEventListener("webglcontextrestored",He,!1),i.removeEventListener("webglcontextcreationerror",tt,!1),De.dispose(),de.dispose(),Pe.dispose(),D.dispose(),$.dispose(),Re.dispose(),me.dispose(),ue.dispose(),Oe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Vn),ve.removeEventListener("sessionend",kn),En.stop()};function pe(A){A.preventDefault(),f_("WebGLRenderer: Context Lost."),G=!0}function He(){f_("WebGLRenderer: Context Restored."),G=!1;const A=Wt.autoReset,q=Le.enabled,re=Le.autoUpdate,ie=Le.needsUpdate,ae=Le.type;Ie(),Wt.autoReset=A,Le.enabled=q,Le.autoUpdate=re,Le.needsUpdate=ie,Le.type=ae}function tt(A){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kt(A){const q=A.target;q.removeEventListener("dispose",Kt),mt(q)}function mt(A){Cn(A),D.remove(A)}function Cn(A){const q=D.get(A).programs;q!==void 0&&(q.forEach(function(re){Oe.releaseProgram(re)}),A.isShaderMaterial&&Oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,re,ie,ae,Fe){q===null&&(q=$t);const ke=ae.isMesh&&ae.matrixWorld.determinant()<0,Be=Pa(A,q,re,ie,ae);we.setMaterial(ie,ke);let je=re.index,Xe=1;if(ie.wireframe===!0){if(je=Te.getWireframeAttribute(re),je===void 0)return;Xe=2}const Ke=re.drawRange,lt=re.attributes.position;let Ye=Ke.start*Xe,Dt=(Ke.start+Ke.count)*Xe;Fe!==null&&(Ye=Math.max(Ye,Fe.start*Xe),Dt=Math.min(Dt,(Fe.start+Fe.count)*Xe)),je!==null?(Ye=Math.max(Ye,0),Dt=Math.min(Dt,je.count)):lt!=null&&(Ye=Math.max(Ye,0),Dt=Math.min(Dt,lt.count));const en=Dt-Ye;if(en<0||en===1/0)return;me.setup(ae,ie,Be,re,je);let qt,Bt=nt;if(je!==null&&(qt=xe.get(je),Bt=dt,Bt.setIndex(qt)),ae.isMesh)ie.wireframe===!0?(we.setLineWidth(ie.wireframeLinewidth*dn()),Bt.setMode(j.LINES)):Bt.setMode(j.TRIANGLES);else if(ae.isLine){let Ft=ie.linewidth;Ft===void 0&&(Ft=1),we.setLineWidth(Ft*dn()),ae.isLineSegments?Bt.setMode(j.LINES):ae.isLineLoop?Bt.setMode(j.LINE_LOOP):Bt.setMode(j.LINE_STRIP)}else ae.isPoints?Bt.setMode(j.POINTS):ae.isSprite&&Bt.setMode(j.TRIANGLES);if(ae.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Bt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const Ft=ae._multiDrawStarts,Ve=ae._multiDrawCounts,In=ae._multiDrawCount,gt=je?xe.get(je).bytesPerElement:1,vn=D.get(ie).currentProgram.getUniforms();for(let ri=0;ri<In;ri++)vn.setValue(j,"_gl_DrawID",ri),Bt.render(Ft[ri]/gt,Ve[ri])}else if(ae.isInstancedMesh)Bt.renderInstances(Ye,en,ae.count);else if(re.isInstancedBufferGeometry){const Ft=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ve=Math.min(re.instanceCount,Ft);Bt.renderInstances(Ye,en,Ve)}else Bt.render(Ye,en)};function Pn(A,q,re){A.transparent===!0&&A.side===ii&&A.forceSinglePass===!1?(A.side=ai,A.needsUpdate=!0,Kr(A,q,re),A.side=_r,A.needsUpdate=!0,Kr(A,q,re),A.side=ii):Kr(A,q,re)}this.compile=function(A,q,re=null){re===null&&(re=A),I=Pe.get(re),I.init(q),T.push(I),re.traverseVisible(function(ae){ae.isLight&&ae.layers.test(q.layers)&&(I.pushLight(ae),ae.castShadow&&I.pushShadow(ae))}),A!==re&&A.traverseVisible(function(ae){ae.isLight&&ae.layers.test(q.layers)&&(I.pushLight(ae),ae.castShadow&&I.pushShadow(ae))}),I.setupLights();const ie=new Set;return A.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const Fe=ae.material;if(Fe)if(Array.isArray(Fe))for(let ke=0;ke<Fe.length;ke++){const Be=Fe[ke];Pn(Be,re,ae),ie.add(Be)}else Pn(Fe,re,ae),ie.add(Fe)}),I=T.pop(),ie},this.compileAsync=function(A,q,re=null){const ie=this.compile(A,q,re);return new Promise(ae=>{function Fe(){if(ie.forEach(function(ke){D.get(ke).currentProgram.isReady()&&ie.delete(ke)}),ie.size===0){ae(A);return}setTimeout(Fe,10)}ut.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Hi=null;function Ua(A){Hi&&Hi(A)}function Vn(){En.stop()}function kn(){En.start()}const En=new Ox;En.setAnimationLoop(Ua),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(A){Hi=A,ve.setAnimationLoop(A),A===null?En.stop():En.start()},ve.addEventListener("sessionstart",Vn),ve.addEventListener("sessionend",kn),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;Z!==null&&Z.renderStart(A,q);const re=ve.enabled===!0&&ve.isPresenting===!0,ie=F!==null&&(W===null||re)&&F.begin(Q,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(q),q=ve.getCamera()),A.isScene===!0&&A.onBeforeRender(Q,A,q,W),I=Pe.get(A,T.length),I.init(q),I.state.textureUnits=b.getTextureUnits(),T.push(I),pt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Ze.setFromProjectionMatrix(pt,Qi,q.reversedDepth),ot=this.localClippingEnabled,Ot=Ue.init(this.clippingPlanes,ot),V=de.get(A,z.length),V.init(),z.push(V),ve.enabled===!0&&ve.isPresenting===!0){const ke=Q.xr.getDepthSensingMesh();ke!==null&&cn(ke,q,-1/0,Q.sortObjects)}cn(A,q,0,Q.sortObjects),V.finish(),Q.sortObjects===!0&&V.sort(oe,Ee),It=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,It&&De.addToRenderList(V,A),this.info.render.frame++,Ot===!0&&Ue.beginShadows();const ae=I.state.shadowsArray;if(Le.render(ae,A,q),Ot===!0&&Ue.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ie&&F.hasRenderPass())===!1){const ke=V.opaque,Be=V.transmissive;if(I.setupLights(),q.isArrayCamera){const je=q.cameras;if(Be.length>0)for(let Xe=0,Ke=je.length;Xe<Ke;Xe++){const lt=je[Xe];ia(ke,Be,A,lt)}It&&De.render(A);for(let Xe=0,Ke=je.length;Xe<Ke;Xe++){const lt=je[Xe];wn(V,A,lt,lt.viewport)}}else Be.length>0&&ia(ke,Be,A,q),It&&De.render(A),wn(V,A,q)}W!==null&&_e===0&&(b.updateMultisampleRenderTarget(W),b.updateRenderTargetMipmap(W)),ie&&F.end(Q),A.isScene===!0&&A.onAfterRender(Q,A,q),me.resetDefaultState(),N=-1,B=null,T.pop(),T.length>0?(I=T[T.length-1],b.setTextureUnits(I.state.textureUnits),Ot===!0&&Ue.setGlobalState(Q.clippingPlanes,I.state.camera)):I=null,z.pop(),z.length>0?V=z[z.length-1]:V=null,Z!==null&&Z.renderEnd()};function cn(A,q,re,ie){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLightProbeGrid)I.pushLightProbeGrid(A);else if(A.isLight)I.pushLight(A),A.castShadow&&I.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ze.intersectsSprite(A)){ie&&at.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pt);const ke=Re.update(A),Be=A.material;Be.visible&&V.push(A,ke,Be,re,at.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ze.intersectsObject(A))){const ke=Re.update(A),Be=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),at.copy(A.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),at.copy(ke.boundingSphere.center)),at.applyMatrix4(A.matrixWorld).applyMatrix4(pt)),Array.isArray(Be)){const je=ke.groups;for(let Xe=0,Ke=je.length;Xe<Ke;Xe++){const lt=je[Xe],Ye=Be[lt.materialIndex];Ye&&Ye.visible&&V.push(A,ke,Ye,re,at.z,lt)}}else Be.visible&&V.push(A,ke,Be,re,at.z,null)}}const Fe=A.children;for(let ke=0,Be=Fe.length;ke<Be;ke++)cn(Fe[ke],q,re,ie)}function wn(A,q,re,ie){const{opaque:ae,transmissive:Fe,transparent:ke}=A;I.setupLightsView(re),Ot===!0&&Ue.setGlobalState(Q.clippingPlanes,re),ie&&we.viewport(Y.copy(ie)),ae.length>0&&La(ae,q,re),Fe.length>0&&La(Fe,q,re),ke.length>0&&La(ke,q,re),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function ia(A,q,re,ie){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[ie.id]===void 0){const Ye=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[ie.id]=new $i(1,1,{generateMipmaps:!0,type:Ye?Da:_i,minFilter:Xr,samples:Math.max(4,wt.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace})}const Fe=I.state.transmissionRenderTarget[ie.id],ke=ie.viewport||Y;Fe.setSize(ke.z*Q.transmissionResolutionScale,ke.w*Q.transmissionResolutionScale);const Be=Q.getRenderTarget(),je=Q.getActiveCubeFace(),Xe=Q.getActiveMipmapLevel();Q.setRenderTarget(Fe),Q.getClearColor(O),J=Q.getClearAlpha(),J<1&&Q.setClearColor(16777215,.5),Q.clear(),It&&De.render(re);const Ke=Q.toneMapping;Q.toneMapping=Ji;const lt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),I.setupLightsView(ie),Ot===!0&&Ue.setGlobalState(Q.clippingPlanes,ie),La(A,re,ie),b.updateMultisampleRenderTarget(Fe),b.updateRenderTargetMipmap(Fe),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Dt=0,en=q.length;Dt<en;Dt++){const qt=q[Dt],{object:Bt,geometry:Ft,material:Ve,group:In}=qt;if(Ve.side===ii&&Bt.layers.test(ie.layers)){const gt=Ve.side;Ve.side=ai,Ve.needsUpdate=!0,rl(Bt,re,ie,Ft,Ve,In),Ve.side=gt,Ve.needsUpdate=!0,Ye=!0}}Ye===!0&&(b.updateMultisampleRenderTarget(Fe),b.updateRenderTargetMipmap(Fe))}Q.setRenderTarget(Be,je,Xe),Q.setClearColor(O,J),lt!==void 0&&(ie.viewport=lt),Q.toneMapping=Ke}function La(A,q,re){const ie=q.isScene===!0?q.overrideMaterial:null;for(let ae=0,Fe=A.length;ae<Fe;ae++){const ke=A[ae],{object:Be,geometry:je,group:Xe}=ke;let Ke=ke.material;Ke.allowOverride===!0&&ie!==null&&(Ke=ie),Be.layers.test(re.layers)&&rl(Be,q,re,je,Ke,Xe)}}function rl(A,q,re,ie,ae,Fe){A.onBeforeRender(Q,q,re,ie,ae,Fe),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ae.onBeforeRender(Q,q,re,ie,A,Fe),ae.transparent===!0&&ae.side===ii&&ae.forceSinglePass===!1?(ae.side=ai,ae.needsUpdate=!0,Q.renderBufferDirect(re,q,ie,ae,A,Fe),ae.side=_r,ae.needsUpdate=!0,Q.renderBufferDirect(re,q,ie,ae,A,Fe),ae.side=ii):Q.renderBufferDirect(re,q,ie,ae,A,Fe),A.onAfterRender(Q,q,re,ie,ae,Fe)}function Kr(A,q,re){q.isScene!==!0&&(q=$t);const ie=D.get(A),ae=I.state.lights,Fe=I.state.shadowsArray,ke=ae.state.version,Be=Oe.getParameters(A,ae.state,Fe,q,re,I.state.lightProbeGridArray),je=Oe.getProgramCacheKey(Be);let Xe=ie.programs;ie.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,ie.fog=q.fog;const Ke=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ie.envMap=$.get(A.envMap||ie.environment,Ke),ie.envMapRotation=ie.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",Kt),Xe=new Map,ie.programs=Xe);let lt=Xe.get(je);if(lt!==void 0){if(ie.currentProgram===lt&&ie.lightsStateVersion===ke)return Oa(A,Be),lt}else Be.uniforms=Oe.getUniforms(A),Z!==null&&A.isNodeMaterial&&Z.build(A,re,Be),A.onBeforeCompile(Be,Q),lt=Oe.acquireProgram(Be,je),Xe.set(je,lt),ie.uniforms=Be.uniforms;const Ye=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ye.clippingPlanes=Ue.uniform),Oa(A,Be),ie.needsLights=vr(A),ie.lightsStateVersion=ke,ie.needsLights&&(Ye.ambientLightColor.value=ae.state.ambient,Ye.lightProbe.value=ae.state.probe,Ye.directionalLights.value=ae.state.directional,Ye.directionalLightShadows.value=ae.state.directionalShadow,Ye.spotLights.value=ae.state.spot,Ye.spotLightShadows.value=ae.state.spotShadow,Ye.rectAreaLights.value=ae.state.rectArea,Ye.ltc_1.value=ae.state.rectAreaLTC1,Ye.ltc_2.value=ae.state.rectAreaLTC2,Ye.pointLights.value=ae.state.point,Ye.pointLightShadows.value=ae.state.pointShadow,Ye.hemisphereLights.value=ae.state.hemi,Ye.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ae.state.spotLightMatrix,Ye.spotLightMap.value=ae.state.spotLightMap,Ye.pointShadowMatrix.value=ae.state.pointShadowMatrix),ie.lightProbeGrid=I.state.lightProbeGridArray.length>0,ie.currentProgram=lt,ie.uniformsList=null,lt}function Js(A){if(A.uniformsList===null){const q=A.currentProgram.getUniforms();A.uniformsList=Kc.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Oa(A,q){const re=D.get(A);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function $s(A,q){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;L.setFromMatrixPosition(q.matrixWorld);for(let re=0,ie=A.length;re<ie;re++){const ae=A[re];if(ae.texture!==null&&ae.boundingBox.containsPoint(L))return ae}return null}function Pa(A,q,re,ie,ae){q.isScene!==!0&&(q=$t),b.resetTextureUnits();const Fe=q.fog,ke=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?q.environment:null,Be=W===null?Q.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:bt.workingColorSpace,je=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Xe=$.get(ie.envMap||ke,je),Ke=ie.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,lt=!!re.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ye=!!re.morphAttributes.position,Dt=!!re.morphAttributes.normal,en=!!re.morphAttributes.color;let qt=Ji;ie.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(qt=Q.toneMapping);const Bt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Ft=Bt!==void 0?Bt.length:0,Ve=D.get(ie),In=I.state.lights;if(Ot===!0&&(ot===!0||A!==B)){const Pt=A===B&&ie.id===N;Ue.setState(ie,A,Pt)}let gt=!1;ie.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==In.state.version||Ve.outputColorSpace!==Be||ae.isBatchedMesh&&Ve.batching===!1||!ae.isBatchedMesh&&Ve.batching===!0||ae.isBatchedMesh&&Ve.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&Ve.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&Ve.instancing===!1||!ae.isInstancedMesh&&Ve.instancing===!0||ae.isSkinnedMesh&&Ve.skinning===!1||!ae.isSkinnedMesh&&Ve.skinning===!0||ae.isInstancedMesh&&Ve.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Ve.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Ve.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Ve.instancingMorph===!1&&ae.morphTexture!==null||Ve.envMap!==Xe||ie.fog===!0&&Ve.fog!==Fe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==Ue.numPlanes||Ve.numIntersection!==Ue.numIntersection)||Ve.vertexAlphas!==Ke||Ve.vertexTangents!==lt||Ve.morphTargets!==Ye||Ve.morphNormals!==Dt||Ve.morphColors!==en||Ve.toneMapping!==qt||Ve.morphTargetsCount!==Ft||!!Ve.lightProbeGrid!=I.state.lightProbeGridArray.length>0)&&(gt=!0):(gt=!0,Ve.__version=ie.version);let vn=Ve.currentProgram;gt===!0&&(vn=Kr(ie,q,ae),Z&&ie.isNodeMaterial&&Z.onUpdateProgram(ie,vn,Ve));let ri=!1,Di=!1,si=!1;const zt=vn.getUniforms(),tn=Ve.uniforms;if(we.useProgram(vn.program)&&(ri=!0,Di=!0,si=!0),ie.id!==N&&(N=ie.id,Di=!0),Ve.needsLights){const Pt=$s(I.state.lightProbeGridArray,ae);Ve.lightProbeGrid!==Pt&&(Ve.lightProbeGrid=Pt,Di=!0)}if(ri||B!==A){we.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),zt.setValue(j,"projectionMatrix",A.projectionMatrix),zt.setValue(j,"viewMatrix",A.matrixWorldInverse);const Gi=zt.map.cameraPosition;Gi!==void 0&&Gi.setValue(j,Ct.setFromMatrixPosition(A.matrixWorld)),wt.logarithmicDepthBuffer&&zt.setValue(j,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&zt.setValue(j,"isOrthographic",A.isOrthographicCamera===!0),B!==A&&(B=A,Di=!0,si=!0)}if(Ve.needsLights&&(In.state.directionalShadowMap.length>0&&zt.setValue(j,"directionalShadowMap",In.state.directionalShadowMap,b),In.state.spotShadowMap.length>0&&zt.setValue(j,"spotShadowMap",In.state.spotShadowMap,b),In.state.pointShadowMap.length>0&&zt.setValue(j,"pointShadowMap",In.state.pointShadowMap,b)),ae.isSkinnedMesh){zt.setOptional(j,ae,"bindMatrix"),zt.setOptional(j,ae,"bindMatrixInverse");const Pt=ae.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),zt.setValue(j,"boneTexture",Pt.boneTexture,b))}ae.isBatchedMesh&&(zt.setOptional(j,ae,"batchingTexture"),zt.setValue(j,"batchingTexture",ae._matricesTexture,b),zt.setOptional(j,ae,"batchingIdTexture"),zt.setValue(j,"batchingIdTexture",ae._indirectTexture,b),zt.setOptional(j,ae,"batchingColorTexture"),ae._colorsTexture!==null&&zt.setValue(j,"batchingColorTexture",ae._colorsTexture,b));const Ni=re.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&et.update(ae,re,vn),(Di||Ve.receiveShadow!==ae.receiveShadow)&&(Ve.receiveShadow=ae.receiveShadow,zt.setValue(j,"receiveShadow",ae.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&q.environment!==null&&(tn.envMapIntensity.value=q.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=xA()),Di){if(zt.setValue(j,"toneMappingExposure",Q.toneMappingExposure),Ve.needsLights&&Ia(tn,si),Fe&&ie.fog===!0&&ce.refreshFogUniforms(tn,Fe),ce.refreshMaterialUniforms(tn,ie,Ne,Ce,I.state.transmissionRenderTarget[A.id]),Ve.needsLights&&Ve.lightProbeGrid){const Pt=Ve.lightProbeGrid;tn.probesSH.value=Pt.texture,tn.probesMin.value.copy(Pt.boundingBox.min),tn.probesMax.value.copy(Pt.boundingBox.max),tn.probesResolution.value.copy(Pt.resolution)}Kc.upload(j,Js(Ve),tn,b)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Kc.upload(j,Js(Ve),tn,b),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&zt.setValue(j,"center",ae.center),zt.setValue(j,"modelViewMatrix",ae.modelViewMatrix),zt.setValue(j,"normalMatrix",ae.normalMatrix),zt.setValue(j,"modelMatrix",ae.matrixWorld),ie.uniformsGroups!==void 0){const Pt=ie.uniformsGroups;for(let Gi=0,Fa=Pt.length;Gi<Fa;Gi++){const Sr=Pt[Gi];ue.update(Sr,vn),ue.bind(Sr,vn)}}return vn}function Ia(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function vr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return he},this.getActiveMipmapLevel=function(){return _e},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,q,re){const ie=D.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),D.get(A.texture).__webglTexture=q,D.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:re,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){const re=D.get(A);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0};const Ba=j.createFramebuffer();this.setRenderTarget=function(A,q=0,re=0){W=A,he=q,_e=re;let ie=null,ae=!1,Fe=!1;if(A){const Be=D.get(A);if(Be.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(j.FRAMEBUFFER,Be.__webglFramebuffer),Y.copy(A.viewport),fe.copy(A.scissor),be=A.scissorTest,we.viewport(Y),we.scissor(fe),we.setScissorTest(be),N=-1;return}else if(Be.__webglFramebuffer===void 0)b.setupRenderTarget(A);else if(Be.__hasExternalTextures)b.rebindTextures(A,D.get(A.texture).__webglTexture,D.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ke=A.depthTexture;if(Be.__boundDepthTexture!==Ke){if(Ke!==null&&D.has(Ke)&&(A.width!==Ke.image.width||A.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(A)}}const je=A.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Fe=!0);const Xe=D.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[q])?ie=Xe[q][re]:ie=Xe[q],ae=!0):A.samples>0&&b.useMultisampledRTT(A)===!1?ie=D.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?ie=Xe[re]:ie=Xe,Y.copy(A.viewport),fe.copy(A.scissor),be=A.scissorTest}else Y.copy(Ae).multiplyScalar(Ne).floor(),fe.copy(ze).multiplyScalar(Ne).floor(),be=Je;if(re!==0&&(ie=Ba),we.bindFramebuffer(j.FRAMEBUFFER,ie)&&we.drawBuffers(A,ie),we.viewport(Y),we.scissor(fe),we.setScissorTest(be),ae){const Be=D.get(A.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,Be.__webglTexture,re)}else if(Fe){const Be=q;for(let je=0;je<A.textures.length;je++){const Xe=D.get(A.textures[je]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+je,Xe.__webglTexture,re,Be)}}else if(A!==null&&re!==0){const Be=D.get(A.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Be.__webglTexture,re)}N=-1},this.readRenderTargetPixels=function(A,q,re,ie,ae,Fe,ke,Be=0){if(!(A&&A.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=D.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(je=je[ke]),je){we.bindFramebuffer(j.FRAMEBUFFER,je);try{const Xe=A.textures[Be],Ke=Xe.format,lt=Xe.type;if(A.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Be),!wt.textureFormatReadable(Ke)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(lt)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-ie&&re>=0&&re<=A.height-ae&&j.readPixels(q,re,ie,ae,k.convert(Ke),k.convert(lt),Fe)}finally{const Xe=W!==null?D.get(W).__webglFramebuffer:null;we.bindFramebuffer(j.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(A,q,re,ie,ae,Fe,ke,Be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=D.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(je=je[ke]),je)if(q>=0&&q<=A.width-ie&&re>=0&&re<=A.height-ae){we.bindFramebuffer(j.FRAMEBUFFER,je);const Xe=A.textures[Be],Ke=Xe.format,lt=Xe.type;if(A.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Be),!wt.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Ye),j.bufferData(j.PIXEL_PACK_BUFFER,Fe.byteLength,j.STREAM_READ),j.readPixels(q,re,ie,ae,k.convert(Ke),k.convert(lt),0);const Dt=W!==null?D.get(W).__webglFramebuffer:null;we.bindFramebuffer(j.FRAMEBUFFER,Dt);const en=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Iy(j,en,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Ye),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Fe),j.deleteBuffer(Ye),j.deleteSync(en),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,re=0){const ie=Math.pow(2,-re),ae=Math.floor(A.image.width*ie),Fe=Math.floor(A.image.height*ie),ke=q!==null?q.x:0,Be=q!==null?q.y:0;b.setTexture2D(A,0),j.copyTexSubImage2D(j.TEXTURE_2D,re,0,0,ke,Be,ae,Fe),we.unbindTexture()};const hn=j.createFramebuffer(),sl=j.createFramebuffer();this.copyTextureToTexture=function(A,q,re=null,ie=null,ae=0,Fe=0){let ke,Be,je,Xe,Ke,lt,Ye,Dt,en;const qt=A.isCompressedTexture?A.mipmaps[Fe]:A.image;if(re!==null)ke=re.max.x-re.min.x,Be=re.max.y-re.min.y,je=re.isBox3?re.max.z-re.min.z:1,Xe=re.min.x,Ke=re.min.y,lt=re.isBox3?re.min.z:0;else{const tn=Math.pow(2,-ae);ke=Math.floor(qt.width*tn),Be=Math.floor(qt.height*tn),A.isDataArrayTexture?je=qt.depth:A.isData3DTexture?je=Math.floor(qt.depth*tn):je=1,Xe=0,Ke=0,lt=0}ie!==null?(Ye=ie.x,Dt=ie.y,en=ie.z):(Ye=0,Dt=0,en=0);const Bt=k.convert(q.format),Ft=k.convert(q.type);let Ve;q.isData3DTexture?(b.setTexture3D(q,0),Ve=j.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(b.setTexture2DArray(q,0),Ve=j.TEXTURE_2D_ARRAY):(b.setTexture2D(q,0),Ve=j.TEXTURE_2D),we.activeTexture(j.TEXTURE0),we.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,q.flipY),we.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),we.pixelStorei(j.UNPACK_ALIGNMENT,q.unpackAlignment);const In=we.getParameter(j.UNPACK_ROW_LENGTH),gt=we.getParameter(j.UNPACK_IMAGE_HEIGHT),vn=we.getParameter(j.UNPACK_SKIP_PIXELS),ri=we.getParameter(j.UNPACK_SKIP_ROWS),Di=we.getParameter(j.UNPACK_SKIP_IMAGES);we.pixelStorei(j.UNPACK_ROW_LENGTH,qt.width),we.pixelStorei(j.UNPACK_IMAGE_HEIGHT,qt.height),we.pixelStorei(j.UNPACK_SKIP_PIXELS,Xe),we.pixelStorei(j.UNPACK_SKIP_ROWS,Ke),we.pixelStorei(j.UNPACK_SKIP_IMAGES,lt);const si=A.isDataArrayTexture||A.isData3DTexture,zt=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){const tn=D.get(A),Ni=D.get(q),Pt=D.get(tn.__renderTarget),Gi=D.get(Ni.__renderTarget);we.bindFramebuffer(j.READ_FRAMEBUFFER,Pt.__webglFramebuffer),we.bindFramebuffer(j.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let Fa=0;Fa<je;Fa++)si&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,D.get(A).__webglTexture,ae,lt+Fa),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,D.get(q).__webglTexture,Fe,en+Fa)),j.blitFramebuffer(Xe,Ke,ke,Be,Ye,Dt,ke,Be,j.DEPTH_BUFFER_BIT,j.NEAREST);we.bindFramebuffer(j.READ_FRAMEBUFFER,null),we.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(ae!==0||A.isRenderTargetTexture||D.has(A)){const tn=D.get(A),Ni=D.get(q);we.bindFramebuffer(j.READ_FRAMEBUFFER,hn),we.bindFramebuffer(j.DRAW_FRAMEBUFFER,sl);for(let Pt=0;Pt<je;Pt++)si?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,tn.__webglTexture,ae,lt+Pt):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,tn.__webglTexture,ae),zt?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ni.__webglTexture,Fe,en+Pt):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ni.__webglTexture,Fe),ae!==0?j.blitFramebuffer(Xe,Ke,ke,Be,Ye,Dt,ke,Be,j.COLOR_BUFFER_BIT,j.NEAREST):zt?j.copyTexSubImage3D(Ve,Fe,Ye,Dt,en+Pt,Xe,Ke,ke,Be):j.copyTexSubImage2D(Ve,Fe,Ye,Dt,Xe,Ke,ke,Be);we.bindFramebuffer(j.READ_FRAMEBUFFER,null),we.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else zt?A.isDataTexture||A.isData3DTexture?j.texSubImage3D(Ve,Fe,Ye,Dt,en,ke,Be,je,Bt,Ft,qt.data):q.isCompressedArrayTexture?j.compressedTexSubImage3D(Ve,Fe,Ye,Dt,en,ke,Be,je,Bt,qt.data):j.texSubImage3D(Ve,Fe,Ye,Dt,en,ke,Be,je,Bt,Ft,qt):A.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Fe,Ye,Dt,ke,Be,Bt,Ft,qt.data):A.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Fe,Ye,Dt,qt.width,qt.height,Bt,qt.data):j.texSubImage2D(j.TEXTURE_2D,Fe,Ye,Dt,ke,Be,Bt,Ft,qt);we.pixelStorei(j.UNPACK_ROW_LENGTH,In),we.pixelStorei(j.UNPACK_IMAGE_HEIGHT,gt),we.pixelStorei(j.UNPACK_SKIP_PIXELS,vn),we.pixelStorei(j.UNPACK_SKIP_ROWS,ri),we.pixelStorei(j.UNPACK_SKIP_IMAGES,Di),Fe===0&&q.generateMipmaps&&j.generateMipmap(Ve),we.unbindTexture()},this.initRenderTarget=function(A){D.get(A).__webglFramebuffer===void 0&&b.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?b.setTextureCube(A,0):A.isData3DTexture?b.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?b.setTexture2DArray(A,0):b.setTexture2D(A,0),we.unbindTexture()},this.resetState=function(){he=0,_e=0,W=null,we.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(t),i.unpackColorSpace=bt._getUnpackColorSpace()}}/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */class SA{constructor(){this.ctx=null,this.isMuted=!1}init(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.isMuted=t}playOscillator(t,i,r,l,c=0,d=0){if(!this.isMuted&&(this.init(),!!this.ctx))try{const p=this.ctx.createOscillator(),m=this.ctx.createGain();p.type=t,p.frequency.setValueAtTime(i,this.ctx.currentTime),d!==0&&p.frequency.exponentialRampToValueAtTime(i+d,this.ctx.currentTime+r),m.gain.setValueAtTime(l,this.ctx.currentTime),m.gain.exponentialRampToValueAtTime(Math.max(c,1e-4),this.ctx.currentTime+r),p.connect(m),m.connect(this.ctx.destination),p.start(),p.stop(this.ctx.currentTime+r)}catch(p){console.warn("Retro audio playback failed",p)}}playBounce(){this.playOscillator("square",180,.08,.15,.001)}playPlayerHit(){this.playOscillator("square",320,.12,.2,.01,150)}playCpuHit(){this.playOscillator("square",440,.1,.15,.01,-100)}playPlayerScore(){setTimeout(()=>this.playOscillator("triangle",523.25,.12,.25,.01,200),0),setTimeout(()=>this.playOscillator("triangle",659.25,.16,.25,.01,300),80)}playCpuScore(){this.playOscillator("sawtooth",220,.35,.2,.001,-120)}playVictory(){[261.63,329.63,392,523.25,659.25,783.99,1046.5].forEach((i,r)=>{setTimeout(()=>{this.playOscillator("square",i,.2,.15,.01,50)},r*100)})}playFailure(){[220,207.65,196,174.61].forEach((i,r)=>{setTimeout(()=>{this.playOscillator("sawtooth",i,.25,.2,.01,-50)},r*180)})}}const pr=new SA,ni=44,yn=28,Aa=85,Hn=.9,jn=3.6,yA=.72;function MA({settings:o,onScoreChange:t,isSidebarOpen:i}){const r=Mt.useRef(null),l=Mt.useRef({playerScore:0,cpuScore:0,gameRunning:!1,isPaused:!1,ballSpeed:new ee(0,0,0),mousePos:new At(0,0),cameraShakeIntensity:0}),[c,d]=Mt.useState({player:0,cpu:0}),[p,m]=Mt.useState("splash"),[h,S]=Mt.useState(""),[x,g]=Mt.useState(""),[M,E]=Mt.useState(!1),C=Mt.useRef(o);Mt.useEffect(()=>{C.current=o,pr.setMuted(!o.soundEnabled)},[o]);const y=Mt.useRef(null),v=Mt.useRef(null),w=Mt.useRef(null),P=Mt.useRef(null),L=Mt.useRef(null),V=Mt.useRef(null),I=Mt.useRef(null),z=Mt.useRef([]),T=Mt.useRef(null),F=()=>{l.current.playerScore=0,l.current.cpuScore=0,d({player:0,cpu:0}),t(0,0),E(!1),g(""),m("playing"),l.current.gameRunning=!0,l.current.isPaused=!1,Q(1)},Q=N=>{if(!P.current)return;P.current.position.set(0,yn/2,0);let B=N*yA;C.current.difficulty==="hard"&&(B*=1.2),C.current.difficulty==="nightmare"&&(B*=1.35),l.current.ballSpeed.set((Math.random()-.5)*.35,(Math.random()-.5)*.22,B)},G=N=>{if(C.current.soundEnabled)switch(N){case"bounce":pr.playBounce();break;case"playerHit":pr.playPlayerHit();break;case"cpuHit":pr.playCpuHit();break;case"playerScore":pr.playPlayerScore();break;case"cpuScore":pr.playCpuScore();break;case"victory":pr.playVictory();break;case"failure":pr.playFailure();break}},Z=(N,B=16777215,Y=10)=>{if(y.current)for(let fe=0;fe<Y;fe++){const be=new Zi(.35,.35,.35),O=new Fi({color:B,transparent:!0,opacity:.95}),J=new an(be,O);J.position.copy(N),y.current.add(J);const Me=new ee((Math.random()-.5)*.8,(Math.random()-.3)*.7,(Math.random()-.5)*.8);z.current.push({mesh:J,velocity:Me,life:1,decay:.02+Math.random()*.035})}},he=N=>{const B=l.current;if(B.isPaused=!0,B.cameraShakeIntensity=.8,P.current&&Z(P.current.position,N==="player"?7536496:16726832,28),N==="player"?(B.playerScore++,d(Y=>({...Y,player:B.playerScore})),t(B.playerScore,B.cpuScore),G("playerScore")):(B.cpuScore++,d(Y=>({...Y,cpu:B.cpuScore})),t(B.playerScore,B.cpuScore),G("cpuScore")),B.playerScore>=C.current.winningScore){setTimeout(()=>{m("gameover"),S("VICTORY // OS_UPLOAD"),B.gameRunning=!1,G("victory")},700);return}else if(B.cpuScore>=C.current.winningScore){setTimeout(()=>{m("gameover"),S("SYSTEM CORE FAILURE"),B.gameRunning=!1,G("failure")},700);return}setTimeout(()=>{B.isPaused=!1,Q(N==="player"?-1:1)},1300)},_e=(N,B)=>{if(!r.current||!l.current.gameRunning||l.current.isPaused)return;const Y=r.current.getBoundingClientRect(),fe=(N-Y.left)/Y.width*2-1,be=-((B-Y.top)/Y.height)*2+1,O=C.current.mouseSensitivity;l.current.mousePos.set(fe*(ni/1.5)*O,Math.max(Hn+1,(be*(yn/1.5)+yn/2)*O))};Mt.useEffect(()=>{const N=Y=>{_e(Y.clientX,Y.clientY)},B=Y=>{Y.touches[0]&&_e(Y.touches[0].clientX,Y.touches[0].clientY)};return window.addEventListener("mousemove",N),window.addEventListener("touchmove",B),()=>{window.removeEventListener("mousemove",N),window.removeEventListener("touchmove",B)}},[]),Mt.useEffect(()=>{if(!r.current)return;const N=r.current.clientWidth,B=r.current.clientHeight,Y=new Jy;Y.background=new Tt(921102),y.current=Y;const fe=new gi(58,N/B,.1,1e3);fe.position.set(0,7.5,Aa/2+14),fe.lookAt(0,yn/3,-Aa/12),v.current=fe;const be=new vA({antialias:!1,alpha:!1});be.setSize(N,B),w.current=be,r.current.innerHTML="",r.current.appendChild(be.domElement);const O=new yM(16777215,.22);Y.add(O);const J=new SM(16777215,1.1,280);J.position.set(0,yn+15,-10),Y.add(J);const Me=new Zi(ni,1,Aa),Ce=new mM({color:1315860,emissive:328965,shininess:3}),Ne=new an(Me,Ce);Ne.position.y=-.5,Y.add(Ne),I.current=Ne;const oe=new Yd(Me),Ee=new Wd(oe,new Zc({color:16777215,linewidth:2}));Ee.position.y=-.5,Y.add(Ee);const Ae=new Zi(.3,yn,Aa),ze=new Fi({color:2236962,transparent:!0,opacity:.35}),Je=new an(Ae,ze);Je.position.set(-ni/2,yn/2,0),Y.add(Je);const Ze=new an(Ae,ze);Ze.position.set(ni/2,yn/2,0),Y.add(Ze);const Ot=new Wd(new Yd(Ae),new Zc({color:4473924}));Ot.position.copy(Je.position),Y.add(Ot);const ot=new Wd(new Yd(Ae),new Zc({color:4473924}));ot.position.copy(Ze.position),Y.add(ot);const pt=new Zi(ni,yn,.3),Ct=new Fi({color:16777215,wireframe:!0,transparent:!0,opacity:.12}),at=new an(pt,Ct);at.position.set(0,yn/2,0),Y.add(at);const $t=new Zi(Hn*2,Hn*2,Hn*2),It=new Fi({color:16777215}),dn=new an($t,It);Y.add(dn),P.current=dn;const j=new lp(jn,24),Zt=new Fi({color:13373696,side:ii,transparent:!0,opacity:.82}),ut=new Fi({color:2368548,side:ii,transparent:!0,opacity:.85}),wt=new cp(jn-.35,jn,24),we=new Fi({color:16777215,side:ii,transparent:!0,opacity:.95}),Wt=.95,D=3.6,b=new Ys(Wt,D),$=new Fi({color:13935475,side:ii,transparent:!0,opacity:.9}),xe=new Ys(Wt+.15,.4),Te=new Fi({color:16777215,side:ii}),Re=new Vs,Oe=new an(j,Zt),ce=new an(wt,we),de=new an(b,$);de.position.y=-jn-D/2+.65;const Pe=new an(xe,Te);Pe.position.y=de.position.y+1.1,Re.add(Oe),Re.add(ce),Re.add(de),Re.add(Pe),Re.position.set(0,yn/2,Aa/2-2),Y.add(Re),L.current=Re;const Ue=new Vs,Le=new an(j,ut),De=new an(wt,we),et=new an(b,$);et.position.y=-jn-D/2+.65;const nt=new an(xe,Te);nt.position.y=et.position.y+1.1,Ue.add(Le),Ue.add(De),Ue.add(et),Ue.add(nt),Ue.position.set(0,yn/2,-42.5+2),Y.add(Ue),V.current=Ue,Q(1);const dt=new ResizeObserver(me=>{if(!me[0]||!v.current||!w.current)return;const{width:ue,height:Ie}=me[0].contentRect;v.current.aspect=ue/Ie,v.current.updateProjectionMatrix(),w.current.setSize(ue,Ie)});dt.observe(r.current);const k=()=>{const me=l.current;me.cameraShakeIntensity>.01&&v.current?(v.current.position.x=(Math.random()-.5)*me.cameraShakeIntensity,v.current.position.y=7.5+(Math.random()-.5)*me.cameraShakeIntensity,v.current.position.z=Aa/2+14+(Math.random()-.5)*me.cameraShakeIntensity,me.cameraShakeIntensity*=.9):v.current&&v.current.position.set(0,7.5,Aa/2+14);const ue=z.current;for(let ve=ue.length-1;ve>=0;ve--){const pe=ue[ve];pe.mesh.position.add(pe.velocity),pe.velocity.y-=.012,pe.life-=pe.decay,pe.mesh.material instanceof Zr&&(pe.mesh.material.opacity=pe.life),pe.mesh.scale.setScalar(pe.life),pe.life<=0&&(Y.remove(pe.mesh),pe.mesh.geometry.dispose(),Array.isArray(pe.mesh.material)?pe.mesh.material.forEach(He=>He.dispose()):pe.mesh.material.dispose(),ue.splice(ve,1))}const Ie=C.current.difficulty;if(me.gameRunning&&!me.isPaused&&P.current&&L.current&&V.current){const ve=P.current,pe=L.current,He=V.current;pe.position.x+=(me.mousePos.x-pe.position.x)*.26,pe.position.y+=(me.mousePos.y-pe.position.y)*.26,pe.position.x=Math.max(-ni/2+jn,Math.min(ni/2-jn,pe.position.x)),pe.position.y=Math.max(jn,Math.min(yn-jn,pe.position.y));const tt=ve.position.x,Kt=ve.position.y;let mt=.06;Ie==="medium"&&(mt=.09),Ie==="hard"&&(mt=.14),Ie==="nightmare"&&(mt=.23),He.position.x+=(tt-He.position.x)*mt,He.position.y+=(Kt-He.position.y)*mt,He.position.x=Math.max(-ni/2+jn,Math.min(ni/2-jn,He.position.x)),He.position.y=Math.max(jn,Math.min(yn-jn,He.position.y)),ve.position.add(me.ballSpeed),ve.position.x=Math.max(-ni/2,Math.min(ni/2,ve.position.x)),ve.position.y=Math.max(0,Math.min(yn,ve.position.y)),ve.position.y>yn-Hn?(ve.position.y=yn-Hn,me.ballSpeed.y*=-1,G("bounce"),Z(ve.position,16777215,4)):ve.position.y<Hn&&(ve.position.y=Hn,me.ballSpeed.y*=-1,G("bounce"),Z(ve.position,16777215,4)),Math.abs(ve.position.x)>ni/2-Hn&&(ve.position.x=Math.sign(ve.position.x)*(ni/2-Hn),me.ballSpeed.x*=-1,G("bounce"),Z(ve.position,16777215,4));const Cn=ve.position.z,Pn=Aa/2-2;if(Cn>=Pn-Hn&&Cn<=Pn+Hn&&me.ballSpeed.z>0){const Vn=ve.position.x-pe.position.x,kn=ve.position.y-pe.position.y;Math.sqrt(Vn*Vn+kn*kn)<=jn+Hn+.3&&(me.ballSpeed.z=-Math.abs(me.ballSpeed.z)-.012,me.ballSpeed.x+=Vn*.12,me.ballSpeed.y+=kn*.12,G("playerHit"),Z(ve.position,7536496,12),me.cameraShakeIntensity=.25)}const Hi=-42.5+2;if(Cn<=Hi+Hn&&Cn>=Hi-Hn&&me.ballSpeed.z<0){const Vn=ve.position.x-He.position.x,kn=ve.position.y-He.position.y;Math.sqrt(Vn*Vn+kn*kn)<=jn+Hn+.3&&(me.ballSpeed.z=Math.abs(me.ballSpeed.z)+.012,me.ballSpeed.x+=Vn*.12,me.ballSpeed.y+=kn*.12,G("cpuHit"),Z(ve.position,16726832,12),me.cameraShakeIntensity=.25)}const Ua=Aa/2-1;if(ve.position.z>Ua?he("cpu"):ve.position.z<-Ua&&he("player"),C.current.dynamicCamera&&v.current){const Vn=ve.position.x*.14,kn=7.5+ve.position.y*.06;v.current.position.x+=(Vn-v.current.position.x)*.04,v.current.position.y+=(kn-v.current.position.y)*.04,v.current.lookAt(ve.position.x*.34,yn/3.2,ve.position.z*.1)}}w.current&&y.current&&v.current&&w.current.render(y.current,v.current),T.current=requestAnimationFrame(k)};return k(),()=>{dt.disconnect(),T.current&&cancelAnimationFrame(T.current),Me.dispose(),Ce.dispose(),Ae.dispose(),ze.dispose(),pt.dispose(),Ct.dispose(),$t.dispose(),It.dispose(),j.dispose(),Zt.dispose(),ut.dispose(),wt.dispose(),we.dispose(),b.dispose(),$.dispose(),xe.dispose(),Te.dispose(),z.current.forEach(me=>{Y.remove(me.mesh),me.mesh.geometry.dispose(),Array.isArray(me.mesh.material)?me.mesh.material.forEach(ue=>ue.dispose()):me.mesh.material.dispose()}),z.current=[],w.current&&w.current.domElement&&w.current.dispose()}},[]);const W=N=>{if(N.preventDefault(),!x.trim())return;const B={id:Math.random().toString(),name:x.trim().toUpperCase(),playerScore:c.player,cpuScore:c.cpu,difficulty:o.difficulty,date:new Date().toISOString().split("T")[0]},Y=localStorage.getItem("pong3d_highscores");let fe=[];if(Y)try{fe=JSON.parse(Y)}catch{fe=[]}fe.push(B),localStorage.setItem("pong3d_highscores",JSON.stringify(fe)),E(!0)};return U.jsxs("div",{className:`relative w-full max-w-[900px] aspect-[16/10] bg-black pixel-border overflow-hidden m-4 select-none ${o.crtEnabled?"flicker-effect":""}`,id:"game-viewport",children:[U.jsx("div",{ref:r,className:"w-full h-full",id:"canvas-container"}),o.crtEnabled&&U.jsxs(U.Fragment,{children:[U.jsx("div",{className:"crt-overlay"}),U.jsx("div",{className:"scanline-effect"})]}),p==="splash"&&U.jsxs("div",{className:"absolute inset-0 bg-black/85 z-20 flex flex-col items-center justify-center p-6 text-center",id:"start-screen",children:[U.jsx("span",{className:"font-courier text-[11px] text-secondary-fixed tracking-[0.3em] font-bold uppercase mb-2 animate-pulse",children:"GL_ENGINE LOADED // SYSTEM READY"}),U.jsx("h2",{className:"font-space text-4xl md:text-6xl font-black text-primary-retro mb-4 tracking-[0.2em] phosphor-active",children:"PONG 3D"}),U.jsx("p",{className:"max-w-md text-[11px] text-outline-retro leading-relaxed mb-8 font-mono",children:"A real-time third-perspective vector simulation. Control your circular paddle by moving your pointer target. Bounce the ball past AI processors."}),U.jsx("button",{onClick:F,className:"w-full max-w-xs bg-transparent border-2 border-primary-retro text-primary-retro px-6 py-4 font-space font-bold hover:bg-primary-retro hover:text-background-retro transition-all cursor-pointer active:translate-x-[2px] active:translate-y-[2px]",id:"start-btn",children:"INITIATE POV MATCH"}),U.jsx("p",{className:"mt-4 font-courier text-[10px] text-outline-retro tracking-widest uppercase",children:"CONTROL MATRIX: MOUSE MOTION"})]}),p==="gameover"&&U.jsxs("div",{className:"absolute inset-0 bg-black/92 z-20 flex flex-col items-center justify-center p-6 text-center",id:"game-over-screen",children:[U.jsx("span",{className:"font-courier text-xs text-outline-retro tracking-widest uppercase mb-1",children:"SESSION COMPLETED"}),U.jsx("h2",{className:`font-space text-3xl md:text-5xl font-black mb-6 tracking-normal uppercase ${c.player>=o.winningScore?"text-secondary-fixed phosphor-active":"text-tertiary-retro"}`,id:"winner-text",children:h}),U.jsxs("div",{className:"bg-surface-container-lowest border border-surface-container-high p-4 w-full max-w-xs mb-6 font-mono text-xs space-y-1 text-left",children:[U.jsxs("div",{className:"flex justify-between",children:[U.jsx("span",{children:"ACCELERATION:"}),U.jsx("span",{className:"uppercase font-bold text-secondary-fixed",children:o.difficulty})]}),U.jsxs("div",{className:"flex justify-between border-t border-surface-container-highest pt-1 mt-1 font-bold",children:[U.jsx("span",{children:"FINAL RESOLVE:"}),U.jsxs("span",{children:[U.jsx("span",{className:"text-secondary-fixed",children:c.player})," - ",U.jsx("span",{className:"text-tertiary-retro",children:c.cpu})]})]})]}),M?U.jsx("p",{className:"text-xs text-secondary-fixed font-bold mb-6 uppercase tracking-wider",children:"✓ RECORD REGISTERED SUCCESSFULLY"}):U.jsxs("form",{onSubmit:W,className:"w-full max-w-xs space-y-3 mb-6",children:[U.jsx("span",{className:"block text-[10px] text-outline-retro uppercase font-bold text-left",children:"REGISTER MATCH ON LEADERS REGISTRY"}),U.jsxs("div",{className:"flex gap-2",children:[U.jsx("input",{type:"text",placeholder:"ENTER TAG (E.G. PIL)",maxLength:10,value:x,onChange:N=>g(N.target.value),className:"flex-1 bg-surface-container text-primary-retro border border-primary-retro px-3 py-2 text-xs font-mono rounded-none uppercase focus:outline-none focus:border-secondary-fixed",required:!0}),U.jsx("button",{type:"submit",className:"px-4 bg-primary-retro text-background-retro text-xs font-bold uppercase hover:bg-secondary-fixed-dim",children:"SAVE"})]})]}),U.jsxs("div",{className:"flex gap-3 justify-center w-full max-w-xs",children:[U.jsx("button",{onClick:()=>m("splash"),className:"flex-1 border border-surface-container-highest text-outline-retro hover:border-primary-retro hover:text-primary-retro py-3 text-xs font-bold uppercase transition-all",children:"Main Menu"}),U.jsx("button",{onClick:F,className:"flex-1 bg-primary-retro text-background-retro hover:bg-secondary-fixed-dim py-3 text-xs font-bold uppercase transition-all",id:"restart-btn",children:"REBOOT MATCH"})]})]}),p==="playing"&&U.jsxs("div",{className:"absolute top-6 inset-x-0 flex justify-around pointer-events-none z-10 font-space",id:"score-hud",children:[U.jsxs("div",{className:"flex flex-col items-center",children:[U.jsx("span",{className:"font-courier text-[9px] text-outline-retro tracking-widest uppercase mb-0.5",children:"PLAYER"}),U.jsx("div",{className:`text-4xl md:text-6xl font-black text-primary-retro opacity-45 transition-all select-none ${l.current.isPaused?"score-active opacity-100":""}`,id:"p1-score-display",children:c.player})]}),U.jsx("div",{className:"flex flex-col items-center justify-center",children:U.jsxs("div",{className:"px-2 py-0.5 border border-surface-container text-[8px] text-outline-retro bg-black/60 font-mono",children:["TARGET: ",o.winningScore]})}),U.jsxs("div",{className:"flex flex-col items-center",children:[U.jsx("span",{className:"font-courier text-[9px] text-outline-retro tracking-widest uppercase mb-0.5",children:"CPU PROCESSOR"}),U.jsx("div",{className:`text-4xl md:text-6xl font-black text-primary-retro opacity-45 transition-all select-none ${l.current.isPaused?"score-active opacity-100":""}`,id:"ai-score-display",children:c.cpu})]})]}),U.jsxs("div",{className:"absolute bottom-4 left-4 pointer-events-none text-[8px] text-outline-retro/50 font-mono space-y-0.5",children:[U.jsxs("div",{children:["AUDIO: ",o.soundEnabled?"SINE_OSC // OK":"MUTED"]}),U.jsxs("div",{children:["FIELD_BOUNDS: ",ni,"x",yn]})]})]})}const nh=[{id:"1",name:"SYS_ADMIN",playerScore:11,cpuScore:2,difficulty:"nightmare",date:"1972-11-29"},{id:"2",name:"ATARI_REV",playerScore:11,cpuScore:4,difficulty:"hard",date:"1972-11-30"},{id:"3",name:"USER_ZERO",playerScore:11,cpuScore:7,difficulty:"medium",date:"2026-05-15"},{id:"4",name:"CPU_LOGIC",playerScore:11,cpuScore:9,difficulty:"easy",date:"2026-05-18"}];function bA({onBackToMatch:o}){const[t,i]=Mt.useState([]);Mt.useEffect(()=>{const c=localStorage.getItem("pong3d_highscores");if(c)try{i(JSON.parse(c))}catch{i(nh)}else i(nh),localStorage.setItem("pong3d_highscores",JSON.stringify(nh))},[]);const r=()=>{confirm("REALLY PURGE TERMINAL SCORE REGISTERS?")&&(localStorage.setItem("pong3d_highscores",JSON.stringify([])),i([]))},l=c=>{switch(c){case"easy":return"text-secondary-fixed";case"medium":return"text-primary-retro";case"hard":return"text-orange-500";case"nightmare":return"text-tertiary-retro font-black animate-pulse";default:return"text-outline-retro"}};return U.jsx("div",{className:"w-full max-w-[850px] mx-auto p-4 md:p-8 font-mono space-y-6",children:U.jsxs("div",{className:"bg-surface-container-low border-2 border-primary-retro p-6 flicker-effect shadow-[0_0_15px_rgba(255,255,255,0.1)]",children:[U.jsxs("div",{className:"flex justify-between items-center border-b border-surface-container-highest pb-3 mb-6",children:[U.jsxs("div",{children:[U.jsx("span",{className:"text-xs uppercase text-secondary-fixed-dim tracking-[0.2em] font-bold block mb-1",children:"RECORD REGISTER"}),U.jsx("h2",{className:"font-space text-lg md:text-2xl font-bold text-primary-retro leading-none",children:"TERMINAL HALL OF HEROES"})]}),U.jsx("span",{className:"material-symbols-outlined text-outline-retro text-2xl select-none",children:"military_tech"})]}),t.length===0?U.jsxs("div",{className:"text-center py-12 border border-dashed border-surface-container-highest",children:[U.jsx("p",{className:"text-outline-retro text-sm uppercase font-bold mb-4",children:"NO HISTORIC SESSIONS PERSISTING"}),U.jsx("button",{onClick:o,className:"px-4 py-2 border border-primary-retro text-primary-retro hover:bg-primary-retro hover:text-background-retro text-xs transition-all tracking-wider uppercase",children:"Start First Match"})]}):U.jsxs("div",{className:"space-y-3.5 mb-8",children:[U.jsxs("div",{className:"hidden sm:flex text-[10px] text-outline-retro font-bold uppercase tracking-wider pb-1 border-b border-surface-container-highest",children:[U.jsx("span",{className:"w-12 text-center",children:"RANK"}),U.jsx("span",{className:"flex-1",children:"ID TAG"}),U.jsx("span",{className:"w-36",children:"ACCELERATION"}),U.jsx("span",{className:"w-24 text-center",children:"FINAL RESOLVE"}),U.jsx("span",{className:"w-28 text-right",children:"TIMESTAMP"})]}),t.sort((c,d)=>d.playerScore!==c.playerScore?d.playerScore-c.playerScore:c.cpuScore-d.cpuScore).map((c,d)=>U.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center text-xs text-primary-retro py-2 sm:py-0 border-b border-surface-container-highest/50 sm:border-0 hover:bg-surface-container-high/40 px-1",children:[U.jsxs("span",{className:"sm:w-12 text-orange-400 sm:text-center font-bold text-sm sm:text-xs mb-1 sm:mb-0",children:["#",d+1]}),U.jsx("span",{className:"flex-1 font-space text-sm sm:text-xs font-bold uppercase truncate",children:c.name}),U.jsx("span",{className:"hidden sm:inline text-outline-retro/20 mx-2 flex-grow select-none",children:"...................................................................."}),U.jsx("span",{className:`w-36 uppercase text-[11px] mb-1 sm:mb-0 ${l(c.difficulty)}`,children:c.difficulty}),U.jsxs("span",{className:"w-24 sm:text-center text-xs font-space bg-surface-container-high px-2 py-0.5 border border-surface-container-highest sm:border-0 inline-block rounded-none font-bold mb-1.5 sm:mb-0",children:[U.jsx("span",{className:"text-secondary-fixed",children:c.playerScore})," - ",U.jsx("span",{className:"text-tertiary-retro",children:c.cpuScore})]}),U.jsx("span",{className:"w-28 text-right font-courier text-[10px] text-outline-retro",children:c.date})]},c.id))]}),U.jsxs("div",{className:"flex flex-wrap gap-3 items-center justify-between border-t border-surface-container-highest pt-4",children:[U.jsxs("button",{onClick:o,className:"px-5 py-3 border-2 border-primary-retro text-primary-retro hover:bg-primary-retro hover:text-background-retro text-sm font-bold transition-all flex items-center gap-2",children:[U.jsx("span",{className:"material-symbols-outlined text-sm",children:"arrow_back"}),"BACK TO PLAYFIELD"]}),t.length>0&&U.jsx("button",{onClick:r,className:"px-3 py-1.5 border border-dashed border-tertiary-retro text-tertiary-retro hover:bg-tertiary-retro hover:text-white text-xs font-bold transition-all uppercase",children:"PURGE HALL DATA"})]})]})})}const Vc=5;function EA({onApplyCalibration:o,onCancel:t,currentSensitivity:i}){const[r,l]=Mt.useState("intro"),[c,d]=Mt.useState([]),[p,m]=Mt.useState(0),[h,S]=Mt.useState(0),[x,g]=Mt.useState([]),[M,E]=Mt.useState([]),[C,y]=Mt.useState(1),v=()=>{const V=[{x:20,y:30},{x:80,y:25},{x:50,y:50},{x:25,y:75},{x:75,y:70}].map((I,z)=>({id:`target-${z}`,x:I.x,y:I.y,clicked:!1}));d(V),m(0),g([]),E([]),l("calibrating"),S(Date.now())},w=(L,V)=>{if(V!==p)return;const I=Date.now();g(Z=>[...Z,I]);const T=L.currentTarget.getBoundingClientRect(),F=L.clientX-(T.left+T.width/2),Q=L.clientY-(T.top+T.height/2),G=Math.sqrt(F*F+Q*Q);if(E(Z=>[...Z,G]),V===Vc-1){const _e=(I-h)/Vc/1e3;let W=1;_e<.6?W=.8:_e<1?W=1.1:W=1.5,y(parseFloat(W.toFixed(2))),l("success")}else m(Z=>Z+1)},P=()=>{o(C)};return U.jsx("div",{className:"w-full max-w-[850px] mx-auto p-4 md:p-8 font-mono space-y-6",children:U.jsxs("div",{className:"bg-surface-container-low border-2 border-primary-retro p-6 flicker-effect shadow-[0_0_15px_rgba(255,255,255,0.1)]",children:[U.jsxs("div",{className:"flex justify-between items-center border-b border-surface-container-highest pb-3 mb-6",children:[U.jsxs("div",{children:[U.jsx("span",{className:"text-xs uppercase text-secondary-fixed-dim tracking-[0.2em] font-bold block mb-1",children:"ALIGNMENT REGISTER // CR200"}),U.jsx("h2",{className:"font-space text-lg md:text-2xl font-bold text-primary-retro leading-none",children:"COORDINATE MOUSE CALIBRATOR"})]}),U.jsx("span",{className:"material-symbols-outlined text-outline-retro text-2xl select-none",children:"mouse"})]}),r==="intro"&&U.jsxs("div",{className:"space-y-6 py-6 text-center max-w-lg mx-auto",children:[U.jsx("div",{className:"w-16 h-16 border-2 border-dashed border-outline-retro mx-auto flex items-center justify-center",children:U.jsx("span",{className:"material-symbols-outlined text-primary-retro text-3xl animate-bounce",children:"radar"})}),U.jsxs("div",{className:"space-y-2",children:[U.jsx("h3",{className:"font-space font-bold text-primary-retro text-sm uppercase",children:"ARM COORDINATION DIAGNOSTIC"}),U.jsxs("p",{className:"text-xs text-outline-retro leading-relaxed text-center",children:["This diagnostic procedure scales the Vector coordinate sensitivity ratio to align with your personal physical acceleration pace. You will be prompted to target and select ",Vc," phosphor crosshair targets on a digital grid matrix."]}),U.jsxs("p",{className:"text-xs text-secondary-fixed font-bold leading-relaxed text-center",children:["Current scale coef: ",i.toFixed(2),"x"]})]}),U.jsxs("div",{className:"flex justify-center gap-3",children:[U.jsx("button",{onClick:t,className:"px-4 py-2 border border-surface-container-highest text-outline-retro hover:border-primary-retro hover:text-primary-retro text-xs uppercase",children:"Cancel"}),U.jsx("button",{onClick:v,className:"px-6 py-3 bg-primary-retro text-background-retro font-bold text-xs hover:bg-secondary-fixed-dim uppercase",children:"BEGIN CALIBRATION SEQUENCE"})]})]}),r==="calibrating"&&U.jsxs("div",{className:"relative w-full aspect-[16/10] bg-surface-container-lowest border border-surface-container-highest overflow-hidden select-none",children:[U.jsx("div",{className:"absolute inset-0 grid grid-cols-6 grid-rows-4 pointer-events-none opacity-10",children:Array.from({length:24}).map((L,V)=>U.jsx("div",{className:"border border-primary-retro"},V))}),U.jsxs("div",{className:"absolute top-3 left-3 font-mono text-[9px] text-outline-retro space-y-0.5 pointer-events-none",children:[U.jsx("div",{children:"REGISTER: MOUSE_INP_01"}),U.jsxs("div",{children:["SAMPLE: ",p+1," / ",Vc]})]}),U.jsx("div",{className:"absolute top-3 right-3 font-mono text-[9px] text-semibold text-secondary-fixed-dim tracking-widest pointer-events-none animate-pulse",children:"CALIBRATING..."}),c.map((L,V)=>V===p?U.jsxs("button",{onClick:z=>w(z,V),style:{left:`${L.x}%`,top:`${L.y}%`,transform:"translate(-50%, -50%)"},className:"absolute group w-12 h-12 flex items-center justify-center focus:outline-none focus:border-0 cursor-crosshair",children:[U.jsx("div",{className:"absolute w-10 h-10 border border-double border-secondary-fixed animate-spin rounded-full opacity-40 group-hover:scale-110 transition-transform"}),U.jsx("div",{className:"w-4 h-4 rounded-full border border-secondary-fixed bg-background-retro flex items-center justify-center p-0.5",children:U.jsx("div",{className:"w-1.5 h-1.5 bg-secondary-fixed rounded-full"})}),U.jsx("div",{className:"absolute w-0.5 h-8 bg-secondary-fixed/50"}),U.jsx("div",{className:"absolute h-0.5 w-8 bg-secondary-fixed/50"})]},L.id):null),U.jsx("div",{className:"absolute bottom-3 inset-x-0 text-center font-mono text-[10px] text-outline-retro tracking-wider pointer-events-none",children:"STRIKE THE GLOWING COORDINATE RETICLE"})]}),r==="success"&&U.jsxs("div",{className:"space-y-6 py-6 text-center max-w-lg mx-auto",children:[U.jsx("div",{className:"w-12 h-12 bg-secondary-fixed-dim text-background-retro mx-auto flex items-center justify-center p-2",children:U.jsx("span",{className:"material-symbols-outlined text-2xl font-black",children:"done_all"})}),U.jsxs("div",{className:"space-y-3",children:[U.jsx("h3",{className:"font-space font-bold text-secondary-fixed text-sm uppercase",children:"CALIBRATION METRICS RESOLVED"}),U.jsxs("div",{className:"bg-surface-container-lowest border border-surface-container-high p-4 text-left font-mono space-y-2 text-xs",children:[U.jsxs("div",{className:"flex justify-between",children:[U.jsx("span",{className:"text-outline-retro",children:"REGISTER SEQUENCE:"}),U.jsx("span",{className:"text-primary-retro font-semibold",children:"SUCCESS // COMPLETE"})]}),U.jsxs("div",{className:"flex justify-between",children:[U.jsx("span",{className:"text-outline-retro",children:"TOTAL DRIFT CORRECTION:"}),U.jsx("span",{className:"text-primary-retro font-medium",children:"MINIMAL"})]}),U.jsxs("div",{className:"flex justify-between border-t border-surface-container-highest pt-2 text-sm font-bold mt-1",children:[U.jsx("span",{className:"text-primary-retro",children:"OPTIMAL COEFFICIENT:"}),U.jsxs("span",{className:"text-secondary-fixed",children:[C.toFixed(2),"x"]})]})]}),U.jsx("p",{className:"text-[11px] text-outline-retro leading-relaxed",children:"Applying this calibration coefficient scales the pointing sensitivity of your vector paddle device automatically inside 3D space to match physical precision."})]}),U.jsxs("div",{className:"flex justify-center gap-3",children:[U.jsx("button",{onClick:v,className:"px-4 py-2 border border-surface-container-highest text-outline-retro hover:border-primary-retro hover:text-primary-retro text-xs uppercase",children:"Recalibrate"}),U.jsx("button",{onClick:P,className:"px-6 py-3 bg-secondary-fixed-dim text-on-secondary-fixed font-bold text-xs hover:bg-secondary-fixed uppercase",children:"APPLY COEFFICIENT"})]})]})]})})}/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */function TA({isOpen:o,onClose:t}){return o?U.jsx("div",{className:"fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 font-mono",children:U.jsxs("div",{className:"w-full max-w-lg bg-surface-container-low border-2 border-primary-retro p-6 relative flicker-effect shadow-[0_0_20px_rgba(255,255,255,0.2)]",children:[U.jsx("button",{onClick:t,className:"absolute top-4 right-4 border border-outline-retro hover:border-primary-retro text-outline-retro hover:text-primary-retro px-2 py-1 text-xs select-none",children:"[ESC] CLOSE"}),U.jsxs("h2",{className:"font-space text-lg md:text-xl font-bold text-primary-retro mb-4 border-b border-surface-container-highest pb-2 flex items-center gap-2",children:[U.jsx("span",{className:"material-symbols-outlined text-secondary-fixed-dim",children:"help_outline"}),"OPERATIONAL DIRECTIVE // PONG 3D"]}),U.jsxs("div",{className:"space-y-4 my-2 text-xs text-outline-retro max-h-[70vh] overflow-y-auto pr-1",children:[U.jsxs("div",{className:"space-y-2",children:[U.jsx("span",{className:"font-bold text-primary-retro uppercase tracking-wider block border-l-2 border-secondary-fixed-dim pl-2",children:"1. BASIC MECHANICS"}),U.jsxs("p",{className:"leading-relaxed",children:["Launch the ball by pressing ",U.jsx("span",{className:"text-secondary-fixed font-bold",children:"INITIATE POV"}),". You take commands from behind your 3D vector paddle. Your objective is to bounce the ball past the CPU computer opponent while preventing the ball from escaping behind your own vector boundary."]})]}),U.jsxs("div",{className:"space-y-2",children:[U.jsx("span",{className:"font-bold text-primary-retro uppercase tracking-wider block border-l-2 border-secondary-fixed-dim pl-2",children:"2. CONTROLS & COORDINATES"}),U.jsxs("div",{className:"bg-surface-container-lowest p-3 border border-surface-container-high space-y-1.5 leading-relaxed",children:[U.jsxs("div",{className:"flex justify-between border-b border-surface-container-highest pb-1",children:[U.jsx("span",{className:"text-primary-retro font-bold",children:"MOUSE MOTION"}),U.jsx("span",{className:"text-secondary-fixed",children:"[X, Y] GRID POSITION"})]}),U.jsx("p",{className:"text-[11px] mt-1 text-outline-retro",children:"As you move your pointing mouse inside the viewport screen, your translucent circular paddle will mimic your positions inside 3D space."}),U.jsxs("p",{className:"text-[11px] text-outline-retro",children:[U.jsx("strong",{className:"text-primary-retro",children:"Mobile Option:"})," Tap and drag your finger on the display to reposition the paddle."]})]})]}),U.jsxs("div",{className:"space-y-2",children:[U.jsx("span",{className:"font-bold text-primary-retro uppercase tracking-wider block border-l-2 border-secondary-fixed-dim pl-2",children:"3. BALL ROTATIONAL MOMENTUM"}),U.jsxs("p",{className:"leading-relaxed",children:["When striking the ball, you can apply ",U.jsx("span",{className:"text-primary-retro font-bold",children:"SPIN-ANGLE momentum"})," by hitting the ball while your paddle is moving actively. Striking the ball near the edges of your circular paddle will produce sharp deflection angles."]}),U.jsx("p",{className:"leading-relaxed text-[11px]",children:"The CPU computer mimics these calculations based on the chosen CPU acceleration level (Easy, Medium, Hard, or Nightmare)."})]}),U.jsxs("div",{className:"space-y-2",children:[U.jsx("span",{className:"font-bold text-primary-retro uppercase tracking-wider block border-l-2 border-secondary-fixed-dim pl-2",children:"4. FLUIDITY RECALIBRATION"}),U.jsxs("p",{className:"leading-relaxed",children:["If your mouse feels unstable or out of sync, trigger ",U.jsx("span",{className:"text-secondary-fixed font-bold",children:"CALIBRATE MOUSE"})," in the sidebar menu. Complete the brief clicking calibration sequence to optimize your fluid hand-to-cursor scaling ratio."]})]})]}),U.jsx("div",{className:"border-t border-surface-container-highest pt-3 mt-4 text-[9px] text-outline-retro text-right",children:"INTELLIGENT TELEMETRY V1.972 // OK"})]})}):null}/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */function AA({isOpen:o,onClose:t,settings:i,setSettings:r}){if(!o)return null;const l=[{value:"easy",label:"EASY",desc:"Slow response pace. Ideal for quick warming."},{value:"medium",label:"MEDIUM",desc:"Capable automation. Approximates human reaction."},{value:"hard",label:"HARD",desc:"Swift coordination. Challenging precision."},{value:"nightmare",label:"NIGHTMARE",desc:"Zero latency predictions. Absolute simulation."}],c=x=>{r({...i,difficulty:x})},d=()=>{r({...i,soundEnabled:!i.soundEnabled})},p=()=>{r({...i,crtEnabled:!i.crtEnabled})},m=()=>{r({...i,dynamicCamera:!i.dynamicCamera})},h=x=>{r({...i,mouseSensitivity:parseFloat(x.target.value)})},S=x=>{r({...i,winningScore:x})};return U.jsx("div",{className:"fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 font-mono",children:U.jsxs("div",{className:"w-full max-w-lg bg-surface-container-low border-2 border-primary-retro p-6 relative flicker-effect shadow-[0_0_20px_rgba(255,255,255,0.2)]",children:[U.jsx("button",{onClick:t,className:"absolute top-4 right-4 border border-outline-retro hover:border-primary-retro text-outline-retro hover:text-primary-retro px-2 py-1 text-xs select-none",children:"[ESC] CLOSE"}),U.jsxs("h2",{className:"font-space text-lg md:text-xl font-bold text-primary-retro mb-4 border-b border-surface-container-highest pb-2 flex items-center gap-2",children:[U.jsx("span",{className:"material-symbols-outlined text-secondary-fixed-dim",children:"settings"}),"SYSTEM CONFIGURATION"]}),U.jsxs("div",{className:"space-y-5 my-4 pr-1 max-h-[70vh] overflow-y-auto",children:[U.jsxs("div",{className:"space-y-2",children:[U.jsx("span",{className:"text-[11px] font-bold text-outline-retro tracking-widest uppercase block",children:"CPU PROCESSOR ACCELERATION"}),U.jsx("div",{className:"grid grid-cols-2 gap-2",children:l.map(x=>U.jsxs("button",{onClick:()=>c(x.value),className:`border p-2.5 text-left text-xs transition-all relative ${i.difficulty===x.value?"border-secondary-fixed text-secondary-fixed bg-surface-container-high":"border-surface-container-highest text-outline-retro hover:border-primary-retro hover:text-primary-retro"}`,children:[U.jsx("div",{className:"font-bold tracking-wider",children:x.label}),U.jsx("div",{className:"text-[9px] text-outline-retro mt-0.5 leading-tight",children:x.desc}),i.difficulty===x.value&&U.jsx("div",{className:"absolute right-2 top-2 w-1.5 h-1.5 bg-secondary-fixed"})]},x.value))})]}),U.jsxs("div",{className:"space-y-1",children:[U.jsxs("div",{className:"flex justify-between text-xs font-bold text-outline-retro",children:[U.jsx("span",{className:"tracking-widest uppercase",children:"MOUSE SENSITIVITY SCAN"}),U.jsxs("span",{className:"text-secondary-fixed font-space",children:[i.mouseSensitivity.toFixed(1),"x"]})]}),U.jsx("input",{type:"range",min:"0.3",max:"2.5",step:"0.1",value:i.mouseSensitivity,onChange:h,className:"w-full h-1 bg-surface-container-highest appearance-none cursor-pointer accent-primary-retro my-2 border-0 focus:outline-none"}),U.jsx("span",{className:"text-[9px] text-outline-retro leading-tight block",children:"Adjusts paddle motion scale based on mouse coordinates. Calibrate is recommended."})]}),U.jsxs("div",{className:"space-y-1.5",children:[U.jsx("span",{className:"text-[11px] font-bold text-outline-retro tracking-widest uppercase block",children:"TARGET VALUE OF SUCCESS (WINNING SCORE)"}),U.jsx("div",{className:"flex gap-3",children:[5,11,21].map(x=>U.jsxs("button",{onClick:()=>S(x),className:`flex-1 py-1 px-3 border text-xs font-bold ${i.winningScore===x?"border-primary-retro bg-primary-retro text-background-retro font-black":"border-surface-container-highest text-outline-retro hover:border-primary-retro"}`,children:[x," PTS"]},x))})]}),U.jsxs("div",{className:"flex items-center justify-between border-t border-surface-container-highest pt-3",children:[U.jsxs("div",{children:[U.jsx("span",{className:"text-xs font-bold text-primary-retro block",children:"SOUND FREQUENCY SYNTH"}),U.jsx("span",{className:"text-[10px] text-outline-retro",children:"Oscillator waves for retro bleeps."})]}),U.jsx("button",{onClick:d,className:`border px-3 py-1 text-xs font-bold tracking-widest ${i.soundEnabled?"border-secondary-fixed-dim text-secondary-fixed bg-surface-container shadow-[0_0_4px_rgba(0,230,57,0.3)]":"border-surface-container-highest text-outline-retro"}`,children:i.soundEnabled?"ENABLED":"MUTED"})]}),U.jsxs("div",{className:"flex items-center justify-between border-t border-surface-container-highest pt-3",children:[U.jsxs("div",{children:[U.jsx("span",{className:"text-xs font-bold text-primary-retro block",children:"CRT MONITOR SHADER"}),U.jsx("span",{className:"text-[10px] text-outline-retro",children:"Scanline simulation and micro-flickering."})]}),U.jsx("button",{onClick:p,className:`border px-3 py-1 text-xs font-bold tracking-widest ${i.crtEnabled?"border-secondary-fixed-dim text-secondary-fixed bg-surface-container shadow-[0_0_4px_rgba(0,230,57,0.3)]":"border-surface-container-highest text-outline-retro"}`,children:i.crtEnabled?"ACTIVE":"OFF"})]}),U.jsxs("div",{className:"flex items-center justify-between border-t border-surface-container-highest pt-3",children:[U.jsxs("div",{children:[U.jsx("span",{className:"text-xs font-bold text-primary-retro block",children:"DYNAMIC POV CAMERA"}),U.jsx("span",{className:"text-[10px] text-outline-retro",children:"Camera lens tracking for dramatic ball perspective."})]}),U.jsx("button",{onClick:m,className:`border px-3 py-1 text-xs font-bold tracking-widest ${i.dynamicCamera?"border-secondary-fixed-dim text-secondary-fixed bg-surface-container shadow-[0_0_4px_rgba(0,230,57,0.3)]":"border-surface-container-highest text-outline-retro"}`,children:i.dynamicCamera?"ON":"FIXED"})]})]}),U.jsx("div",{className:"border-t border-surface-container-highest pt-3 mt-2 text-[9px] text-outline-retro text-right",children:"SYS_SET_REV: C200 // OK"})]})})}function RA(){const[o,t]=Mt.useState("game"),[i,r]=Mt.useState({difficulty:"medium",soundEnabled:!0,crtEnabled:!0,dynamicCamera:!0,mouseSensitivity:1,winningScore:11}),[l,c]=Mt.useState(!1),[d,p]=Mt.useState(!1),[m,h]=Mt.useState({player:0,cpu:0}),S=(g,M)=>{h({player:g,cpu:M})},x=g=>{r(M=>({...M,mouseSensitivity:g})),t("game")};return U.jsxs("div",{className:"bg-background-retro text-primary-retro min-h-screen flex overflow-hidden font-mono select-none",children:[i.crtEnabled&&U.jsxs(U.Fragment,{children:[U.jsx("div",{className:"crt-overlay"}),U.jsx("div",{className:"scanline-effect"})]}),U.jsx(ey,{currentView:o,setView:t,playerScore:m.player,cpuScore:m.cpu,isGameActive:o==="game"}),U.jsxs("main",{className:"flex-grow md:ml-64 relative flex flex-col items-center justify-center min-h-screen",children:[U.jsx(ty,{currentView:o,setView:t,onHelpClick:()=>c(!0),onSettingsClick:()=>p(!0)}),U.jsxs("div",{className:"w-full h-full flex items-center justify-center py-20 px-4",children:[o==="game"&&U.jsx(MA,{settings:i,onScoreChange:S,isSidebarOpen:!0}),o==="high-scores"&&U.jsx(bA,{onBackToMatch:()=>t("game")}),o==="mouse-calibration"&&U.jsx(EA,{currentSensitivity:i.mouseSensitivity,onApplyCalibration:x,onCancel:()=>t("game")})]}),U.jsxs("footer",{className:"fixed bottom-0 right-0 left-0 md:left-64 bg-background-retro border-t-2 border-primary-retro py-3 px-4 md:px-8 flex flex-col sm:flex-row justify-between items-center z-30 select-none text-[10px]",children:[U.jsx("div",{className:"font-mono text-outline-retro uppercase tracking-wider",children:"© 1972 ATARI REVIVAL // 3D-ENG V1.0"}),U.jsxs("div",{className:"flex gap-4 mt-1 sm:mt-0 font-mono text-[9px] text-outline-retro tracking-widest uppercase",children:[U.jsx("button",{onClick:()=>c(!0),className:"hover:text-primary-retro transition-colors cursor-pointer",children:"[DIAGNOSTICS]"}),U.jsx("button",{onClick:()=>p(!0),className:"hover:text-primary-retro transition-colors cursor-pointer",children:"[PROTOCOL]"})]})]})]}),U.jsx(TA,{isOpen:l,onClose:()=>c(!1)}),U.jsx(AA,{isOpen:d,onClose:()=>p(!1),settings:i,setSettings:r})]})}$S.createRoot(document.getElementById("root")).render(U.jsx(Mt.StrictMode,{children:U.jsx(RA,{})}));
