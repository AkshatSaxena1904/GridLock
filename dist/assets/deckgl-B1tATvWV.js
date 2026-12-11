var Yd=Object.defineProperty;var qd=(n,e,t)=>e in n?Yd(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var h=(n,e,t)=>qd(n,typeof e!="symbol"?e+"":e,t);const Xd="modulepreload",Zd=function(n){return"/"+n},fc={},Fi=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){let o=function(l){return Promise.all(l.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),c=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));r=o(t.map(l=>{if(l=Zd(l),l in fc)return;fc[l]=!0;const u=l.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":Xd,u||(d.as="script"),d.crossOrigin="",d.href=l,c&&d.setAttribute("nonce",c),document.head.appendChild(d),u)return new Promise((g,p)=>{d.addEventListener("load",g),d.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${l}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return r.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return e().catch(s)})};function Ni(n,e){if(!n)throw new Error(e||"loader assertion failed.")}const ca=!!(typeof process!="object"||String(process)!=="[object process]"||process.browser),hc=typeof process<"u"&&process.version&&/v([0-9]*)/.exec(process.version);hc&&parseFloat(hc[1]);const Je=globalThis,St=globalThis.process||{},Kd=globalThis.navigator||{};function Zu(n){var i,r;if(typeof window<"u"&&((i=window.process)==null?void 0:i.type)==="renderer"||typeof process<"u"&&((r=process.versions)!=null&&r.electron))return!0;const t=typeof navigator<"u"&&navigator.userAgent;return!!(t&&t.indexOf("Electron")>=0)}function Zt(){return!(typeof process=="object"&&String(process)==="[object process]"&&!(process!=null&&process.browser))||Zu()}function Qd(n){return Zt()?Zu()?"Electron":(Kd.userAgent||"").indexOf("Edge")>-1?"Edge":globalThis.chrome?"Chrome":globalThis.safari?"Safari":globalThis.mozInnerScreenX?"Firefox":"Unknown":"Node"}const Ku="4.1.2";function la(n,e){if(!n)throw new Error("Assertion failed")}function Qu(n){if(!n)return 0;let e;switch(typeof n){case"number":e=n;break;case"object":e=n.logLevel||n.priority||0;break;default:return 0}return la(Number.isFinite(e)&&e>=0),e}function Jd(n){const{logLevel:e,message:t}=n;n.logLevel=Qu(e);const i=n.args?Array.from(n.args):[];for(;i.length&&i.shift()!==t;);switch(typeof e){case"string":case"function":t!==void 0&&i.unshift(t),n.message=e;break;case"object":Object.assign(n,e);break}typeof n.message=="function"&&(n.message=n.message());const r=typeof n.message;return la(r==="string"||r==="object"),Object.assign(n,{args:i},n.opts)}const Bt=()=>{};class eg{constructor({level:e=0}={}){this.userData={},this._onceCache=new Set,this._level=e}set level(e){this.setLevel(e)}get level(){return this.getLevel()}setLevel(e){return this._level=e,this}getLevel(){return this._level}warn(e,...t){return this._log("warn",0,e,t,{once:!0})}error(e,...t){return this._log("error",0,e,t)}log(e,t,...i){return this._log("log",e,t,i)}info(e,t,...i){return this._log("info",e,t,i)}once(e,t,...i){return this._log("once",e,t,i,{once:!0})}_log(e,t,i,r,s={}){const o=Jd({logLevel:t,message:i,args:this._buildArgs(t,i,r),opts:s});return this._createLogFunction(e,o,s)}_buildArgs(e,t,i){return[e,t,...i]}_createLogFunction(e,t,i){if(!this._shouldLog(t.logLevel))return Bt;const r=this._getOnceTag(i.tag??t.tag??t.message);if((i.once||t.once)&&r!==void 0){if(this._onceCache.has(r))return Bt;this._onceCache.add(r)}return this._emit(e,t)}_shouldLog(e){return this.getLevel()>=Qu(e)}_getOnceTag(e){if(e!==void 0)try{return typeof e=="string"?e:String(e)}catch{return}}}function tg(n){try{const e=window[n],t="__storage_test__";return e.setItem(t,t),e.removeItem(t),e}catch{return null}}class ng{constructor(e,t,i="sessionStorage"){this.storage=tg(i),this.id=e,this.config=t,this._loadConfiguration()}getConfiguration(){return this.config}setConfiguration(e){if(Object.assign(this.config,e),this.storage){const t=JSON.stringify(this.config);this.storage.setItem(this.id,t)}}_loadConfiguration(){let e={};if(this.storage){const t=this.storage.getItem(this.id);e=t?JSON.parse(t):{}}return Object.assign(this.config,e),this}}function ig(n){let e;return n<10?e=`${n.toFixed(2)}ms`:n<100?e=`${n.toFixed(1)}ms`:n<1e3?e=`${n.toFixed(0)}ms`:e=`${(n/1e3).toFixed(2)}s`,e}function rg(n,e=8){const t=Math.max(e-n.length,0);return`${" ".repeat(t)}${n}`}var $i;(function(n){n[n.BLACK=30]="BLACK",n[n.RED=31]="RED",n[n.GREEN=32]="GREEN",n[n.YELLOW=33]="YELLOW",n[n.BLUE=34]="BLUE",n[n.MAGENTA=35]="MAGENTA",n[n.CYAN=36]="CYAN",n[n.WHITE=37]="WHITE",n[n.BRIGHT_BLACK=90]="BRIGHT_BLACK",n[n.BRIGHT_RED=91]="BRIGHT_RED",n[n.BRIGHT_GREEN=92]="BRIGHT_GREEN",n[n.BRIGHT_YELLOW=93]="BRIGHT_YELLOW",n[n.BRIGHT_BLUE=94]="BRIGHT_BLUE",n[n.BRIGHT_MAGENTA=95]="BRIGHT_MAGENTA",n[n.BRIGHT_CYAN=96]="BRIGHT_CYAN",n[n.BRIGHT_WHITE=97]="BRIGHT_WHITE"})($i||($i={}));const sg=10;function dc(n){return typeof n!="string"?n:(n=n.toUpperCase(),$i[n]||$i.WHITE)}function og(n,e,t){return!Zt&&typeof n=="string"&&(e&&(n=`\x1B[${dc(e)}m${n}\x1B[39m`),t&&(n=`\x1B[${dc(t)+sg}m${n}\x1B[49m`)),n}function ag(n,e=["constructor"]){const t=Object.getPrototypeOf(n),i=Object.getOwnPropertyNames(t),r=n;for(const s of i){const o=r[s];typeof o=="function"&&(e.find(a=>s===a)||(r[s]=o.bind(n)))}}class Ju{getHighResolutionTimer(){var t,i,r;let e;if(Zt()&&Je.performance)e=(i=(t=Je==null?void 0:Je.performance)==null?void 0:t.now)==null?void 0:i.call(t);else if("hrtime"in St){const s=(r=St==null?void 0:St.hrtime)==null?void 0:r.call(St);e=s[0]*1e3+s[1]/1e6}else e=Date.now();return e}getMemoryUsageMB(){var i;const e=Je==null?void 0:Je.performance,t=(i=e==null?void 0:e.memory)==null?void 0:i.usedJSHeapSize;return t==null?null:Math.trunc(t/1024/1024)}}const it=new Ju;globalThis.Probe=Ju;globalThis.probe=it;const Pt={debug:Zt()&&console.debug||console.log,log:console.log,info:console.info,warn:console.warn,error:console.error},Xr={enabled:!0,level:0};class Yn extends eg{constructor({id:e}={id:""}){super({level:0}),this.VERSION=Ku,this._startTs=it.getHighResolutionTimer(),this._deltaTs=it.getHighResolutionTimer(),this.userData={},this.LOG_THROTTLE_TIMEOUT=0,this.id=e,this.userData={},this._storage=new ng(`__probe-${this.id}__`,{[this.id]:Xr}),this.timeStamp(`${this.id} started`),ag(this),Object.seal(this)}isEnabled(){return this._getConfiguration().enabled}getLevel(){return this._getConfiguration().level}getTotal(){return Number((it.getHighResolutionTimer()-this._startTs).toPrecision(10))}getDelta(){return Number((it.getHighResolutionTimer()-this._deltaTs).toPrecision(10))}set priority(e){this.level=e}get priority(){return this.level}getPriority(){return this.level}enable(e=!0){return this._updateConfiguration({enabled:e}),this}setLevel(e){return this._updateConfiguration({level:e}),this}get(e){return this._getConfiguration()[e]}set(e,t){this._updateConfiguration({[e]:t})}settings(){console.table?console.table(this._storage.config):console.log(this._storage.config)}assert(e,t){if(!e)throw new Error(t||"Assertion failed")}warn(e,...t){return this._log("warn",0,e,t,{method:Pt.warn,once:!0})}error(e,...t){return this._log("error",0,e,t,{method:Pt.error})}deprecated(e,t){return this.warn(`\`${e}\` is deprecated and will be removed in a later version. Use \`${t}\` instead`)}removed(e,t){return this.error(`\`${e}\` has been removed. Use \`${t}\` instead`)}probe(e,t,...i){const r=it.getMemoryUsageMB();if(r!==null){const s=`${r}MB `;typeof t=="function"?t=()=>`${s}${t()}`:typeof t=="string"&&(t=`${s}${t}`)}return this._log("log",e,t,i,{method:Pt.log,time:!0,once:!0})}log(e,t,...i){return this._log("log",e,t,i,{method:Pt.debug})}info(e,t,...i){return this._log("info",e,t,i,{method:console.info})}once(e,t,...i){return this._log("once",e,t,i,{method:Pt.debug||Pt.info,once:!0})}table(e,t,i){return t?this._log("table",e,t,i&&[i]||[],{method:console.table||Bt,tag:lg(t)}):Bt}time(e,t){return this._log("time",e,t,[],{method:console.time?console.time:console.info})}timeEnd(e,t){return this._log("time",e,t,[],{method:console.timeEnd?console.timeEnd:console.info})}timeStamp(e,t){return this._log("time",e,t,[],{method:console.timeStamp||Bt})}group(e,t,i={collapsed:!1}){const r=(i.collapsed?console.groupCollapsed:console.group)||console.info;return this._log("group",e,t,[],{method:r})}groupCollapsed(e,t,i={}){return this.group(e,t,Object.assign({},i,{collapsed:!0}))}groupEnd(e){return this._log("groupEnd",e,"",[],{method:console.groupEnd||Bt})}withGroup(e,t,i){this.group(e,t)();try{i()}finally{this.groupEnd(e)()}}trace(){console.trace&&console.trace()}_shouldLog(e){return this.isEnabled()&&super._shouldLog(e)}_emit(e,t){const i=t.method;la(i),t.total=this.getTotal(),t.delta=this.getDelta(),this._deltaTs=it.getHighResolutionTimer();const r=cg(this.id,t.message,t);return i.bind(console,r,...t.args)}_getConfiguration(){return this._storage.config[this.id]||this._updateConfiguration(Xr),this._storage.config[this.id]}_updateConfiguration(e){const t=this._storage.config[this.id]||{...Xr};this._storage.setConfiguration({[this.id]:{...t,...e}})}}Yn.VERSION=Ku;function cg(n,e,t){if(typeof e=="string"){const i=t.time?rg(ig(t.total)):"";e=t.time?`${n}: ${i}  ${e}`:`${n}: ${e}`,e=og(e,t.color,t.background)}return e}function lg(n){for(const e in n)for(const t in n[e])return t||"untitled";return"empty"}const Zr="4.5.5",ug=Zr[0]>="0"&&Zr[0]<="9"?`v${Zr}`:"";function fg(){const n=new Yn({id:"loaders.gl"});return globalThis.loaders||(globalThis.loaders={}),globalThis.loaders.log=n,globalThis.loaders.version=ug,globalThis.probe||(globalThis.probe={}),globalThis.probe.loaders=n,n}const hg=fg(),dg=n=>typeof n=="boolean",Be=n=>typeof n=="function",wt=n=>n!==null&&typeof n=="object",gc=n=>wt(n)&&n.constructor==={}.constructor,ef=n=>typeof SharedArrayBuffer<"u"&&n instanceof SharedArrayBuffer,ua=n=>wt(n)&&typeof n.byteLength=="number"&&typeof n.slice=="function",gg=n=>!!n&&Be(n[Symbol.iterator]),pg=n=>!!n&&Be(n[Symbol.asyncIterator]),vt=n=>typeof Response<"u"&&n instanceof Response||wt(n)&&Be(n.arrayBuffer)&&Be(n.text)&&Be(n.json),xt=n=>typeof Blob<"u"&&n instanceof Blob,mg=n=>typeof ReadableStream<"u"&&n instanceof ReadableStream||wt(n)&&Be(n.tee)&&Be(n.cancel)&&Be(n.getReader),_g=n=>wt(n)&&Be(n.read)&&Be(n.pipe)&&dg(n.readable),tf=n=>mg(n)||_g(n);function bg(n,e){return nf(n||{},e)}function nf(n,e,t=0){if(t>3)return e;const i={...n};for(const[r,s]of Object.entries(e))s&&typeof s=="object"&&!Array.isArray(s)?i[r]=nf(i[r]||{},e[r],t+1):i[r]=e[r];return i}const yg="latest";function wg(){var n;return(n=globalThis._loadersgl_)!=null&&n.version||(globalThis._loadersgl_=globalThis._loadersgl_||{},globalThis._loadersgl_.version="4.5.5"),globalThis._loadersgl_.version}const vg=wg();function Xe(n,e){if(!n)throw new Error(e||"loaders.gl assertion failed.")}const at=typeof process!="object"||String(process)!=="[object process]"||process.browser,xg=typeof window<"u"&&typeof window.orientation<"u",pc=typeof process<"u"&&process.version&&/v([0-9]*)/.exec(process.version);pc&&parseFloat(pc[1]);class Eg{constructor(e,t){h(this,"name");h(this,"workerThread");h(this,"isRunning",!0);h(this,"result");h(this,"_resolve",()=>{});h(this,"_reject",()=>{});this.name=e,this.workerThread=t,this.result=new Promise((i,r)=>{this._resolve=i,this._reject=r})}postMessage(e,t){this.workerThread.postMessage({source:"loaders.gl",type:e,payload:t})}done(e){Xe(this.isRunning),this.isRunning=!1,this._resolve(e)}error(e){Xe(this.isRunning),this.isRunning=!1,this._reject(e)}}class Kr{terminate(){}}const Qr=new Map;function Sg(n){Xe(n.source&&!n.url||!n.source&&n.url);let e=Qr.get(n.source||n.url);return e||(n.url&&(e=Pg(n.url),Qr.set(n.url,e)),n.source&&(e=rf(n.source),Qr.set(n.source,e))),Xe(e),e}function Pg(n){if(!n.startsWith("http"))return n;const e=Tg(n);return rf(e)}function rf(n){const e=new Blob([n],{type:"application/javascript"});return URL.createObjectURL(e)}function Tg(n){return`try {
  importScripts('${n}');
} catch (error) {
  console.error(error);
  throw error;
}`}function sf(n,e=!0,t){const i=t||new Set;if(n){if(mc(n))i.add(n);else if(mc(n.buffer))i.add(n.buffer);else if(!ArrayBuffer.isView(n)){if(e&&typeof n=="object")for(const r in n)sf(n[r],e,i)}}return t===void 0?Array.from(i):[]}function mc(n){return n?n instanceof ArrayBuffer||typeof MessagePort<"u"&&n instanceof MessagePort||typeof ImageBitmap<"u"&&n instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas:!1}const Jr=()=>{};class eo{constructor(e){h(this,"name");h(this,"source");h(this,"url");h(this,"terminated",!1);h(this,"worker");h(this,"onMessage");h(this,"onError");h(this,"_loadableURL","");const{name:t,source:i,url:r}=e;Xe(i||r),this.name=t,this.source=i,this.url=r,this.onMessage=Jr,this.onError=s=>console.log(s),this.worker=at?this._createBrowserWorker():this._createNodeWorker()}static isSupported(){return typeof Worker<"u"&&at||typeof Kr<"u"&&!at}destroy(){this.onMessage=Jr,this.onError=Jr,this.worker.terminate(),this.terminated=!0}get isRunning(){return!!this.onMessage}postMessage(e,t){t=t||sf(e),this.worker.postMessage(e,t)}_getErrorFromErrorEvent(e){let t="Failed to load ";return t+=`worker ${this.name} from ${this.url}. `,e.message&&(t+=`${e.message} in `),e.lineno&&(t+=`:${e.lineno}:${e.colno}`),new Error(t)}_createBrowserWorker(){this._loadableURL=Sg({source:this.source,url:this.url});const e=new Worker(this._loadableURL,{name:this.name});return e.onmessage=t=>{t.data?this.onMessage(t.data):this.onError(new Error("No data received"))},e.onerror=t=>{this.onError(this._getErrorFromErrorEvent(t)),this.terminated=!0},e.onmessageerror=t=>console.error(t),e}_createNodeWorker(){let e;if(this.url){const i=this.url.includes(":/")||this.url.startsWith("/")?this.url:`./${this.url}`,r=this.url.endsWith(".ts")||this.url.endsWith(".mjs")?"module":"commonjs";e=new Kr(i,{eval:!1,type:r})}else if(this.source)e=new Kr(this.source,{eval:!0});else throw new Error("no worker");return e.on("message",t=>{this.onMessage(t)}),e.on("error",t=>{this.onError(t)}),e.on("exit",t=>{}),e}}class Ag{constructor(e){h(this,"name","unnamed");h(this,"source");h(this,"url");h(this,"maxConcurrency",1);h(this,"maxMobileConcurrency",1);h(this,"onDebug",()=>{});h(this,"reuseWorkers",!0);h(this,"props",{});h(this,"jobQueue",[]);h(this,"idleQueue",[]);h(this,"count",0);h(this,"isDestroyed",!1);this.source=e.source,this.url=e.url,this.setProps(e)}static isSupported(){return eo.isSupported()}destroy(){this.idleQueue.forEach(e=>e.destroy()),this.isDestroyed=!0}setProps(e){this.props={...this.props,...e},e.name!==void 0&&(this.name=e.name),e.maxConcurrency!==void 0&&(this.maxConcurrency=e.maxConcurrency),e.maxMobileConcurrency!==void 0&&(this.maxMobileConcurrency=e.maxMobileConcurrency),e.reuseWorkers!==void 0&&(this.reuseWorkers=e.reuseWorkers),e.onDebug!==void 0&&(this.onDebug=e.onDebug)}async startJob(e,t=(r,s,o)=>r.done(o),i=(r,s)=>r.error(s)){const r=new Promise(s=>(this.jobQueue.push({name:e,onMessage:t,onError:i,onStart:s}),this));return this._startQueuedJob(),await r}async _startQueuedJob(){if(!this.jobQueue.length)return;const e=this._getAvailableWorker();if(!e)return;const t=this.jobQueue.shift();if(t){this.onDebug({message:"Starting job",name:t.name,workerThread:e,backlog:this.jobQueue.length});const i=new Eg(t.name,e);e.onMessage=r=>t.onMessage(i,r.type,r.payload),e.onError=r=>t.onError(i,r),t.onStart(i);try{await i.result}catch(r){console.error(`Worker exception: ${r}`)}finally{this.returnWorkerToQueue(e)}}}returnWorkerToQueue(e){!at||this.isDestroyed||!this.reuseWorkers||this.count>this._getMaxConcurrency()?(e.destroy(),this.count--):this.idleQueue.push(e),this.isDestroyed||this._startQueuedJob()}_getAvailableWorker(){if(this.idleQueue.length>0)return this.idleQueue.shift()||null;if(this.count<this._getMaxConcurrency()){this.count++;const e=`${this.name.toLowerCase()} (#${this.count} of ${this.maxConcurrency})`;return new eo({name:e,source:this.source,url:this.url})}return null}_getMaxConcurrency(){return xg?this.maxMobileConcurrency:this.maxConcurrency}}const Lg={maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:!0,onDebug:()=>{}},Ve=class Ve{constructor(e){h(this,"props");h(this,"workerPools",new Map);this.props={...Lg},this.setProps(e),this.workerPools=new Map}static isSupported(){return eo.isSupported()}static getWorkerFarm(e={}){return Ve._workerFarm=Ve._workerFarm||new Ve({}),Ve._workerFarm.setProps(e),Ve._workerFarm}destroy(){for(const e of this.workerPools.values())e.destroy();this.workerPools=new Map}setProps(e){this.props={...this.props,...e};for(const t of this.workerPools.values())t.setProps(this._getWorkerPoolProps())}getWorkerPool(e){const{name:t,source:i,url:r}=e;let s=this.workerPools.get(t);return s||(s=new Ag({name:t,source:i,url:r}),s.setProps(this._getWorkerPoolProps()),this.workerPools.set(t,s)),s}_getWorkerPoolProps(){return{maxConcurrency:this.props.maxConcurrency,maxMobileConcurrency:this.props.maxMobileConcurrency,reuseWorkers:this.props.reuseWorkers,onDebug:this.props.onDebug}}};h(Ve,"_workerFarm");let Ui=Ve;function Cg(n,e={}){var o;const t=e[n.id]||{},i=at?n.workerFile||`${n.id}-worker.js`:`${n.id}-worker-node.js`;let r=t.workerUrl;if(!r&&n.id==="compression"&&(r=e.workerUrl),(e._workerType||((o=e==null?void 0:e.core)==null?void 0:o._workerType))==="test"&&(at?r=`modules/${n.module}/dist/${i}`:r=`modules/${n.module}/src/workers/${n.id}-worker-node.ts`),!r){let a=n.version;a==="latest"&&(a=yg);const c=a?`@${a}`:"";r=`https://unpkg.com/@loaders.gl/${n.module}${c}/dist/${i}`}return Xe(r),r}function Mg(n,e=vg){Xe(n,"no worker provided");const t=n.version;return!(!e||!t)}function Ig(n,e){var r,s;if(!Ui.isSupported())return!1;const t=(e==null?void 0:e._nodeWorkers)??((r=e==null?void 0:e.core)==null?void 0:r._nodeWorkers);if(!at&&!t)return!1;const i=(e==null?void 0:e.worker)??((s=e==null?void 0:e.core)==null?void 0:s.worker);return!!(n.worker&&i)}async function Rg(n,e,t,i,r){const s=n.id,o=Cg(n,t),c=Ui.getWorkerFarm(t==null?void 0:t.core).getWorkerPool({name:s,url:o});t=JSON.parse(JSON.stringify(t||{})),t._workerLoaderId=n.id,i=JSON.parse(JSON.stringify(i||{}));const l=await c.startJob("process-on-worker",Bg.bind(null,r));return l.postMessage("process",{input:e,options:t,context:i}),await(await l.result).result}async function Bg(n,e,t,i){switch(t){case"done":e.done(i);break;case"error":e.error(new Error(i.error));break;case"process":const{id:r,input:s,options:o}=i;try{const a=await n(s,o);e.postMessage("done",{id:r,result:a})}catch(a){const c=a instanceof Error?a.message:"unknown error";e.postMessage("error",{id:r,error:c})}break;default:console.warn(`parse-with-worker unknown message ${t}`)}}function Og(n,e,t){if(t=t||n.byteLength,n.byteLength<t||e.byteLength<t)return!1;const i=new Uint8Array(n),r=new Uint8Array(e);for(let s=0;s<i.length;++s)if(i[s]!==r[s])return!1;return!0}function kg(...n){return Dg(n)}function Dg(n){const e=n.map(s=>s instanceof ArrayBuffer?new Uint8Array(s):s),t=e.reduce((s,o)=>s+o.byteLength,0),i=new Uint8Array(t);let r=0;for(const s of e)i.set(s,r),r+=s.byteLength;return i.buffer}async function Fg(n){const e=[];for await(const t of n)e.push(Ng(t));return kg(...e)}function Ng(n){if(n instanceof ArrayBuffer)return n;if(ArrayBuffer.isView(n)){const{buffer:e,byteOffset:t,byteLength:i}=n;return _c(e,t,i)}return _c(n)}function _c(n,e=0,t=n.byteLength-e){const i=new Uint8Array(n,e,t),r=new Uint8Array(i.length);return r.set(i),r.buffer}function bc(){let n;if(typeof window<"u"&&window.performance)n=window.performance.now();else if(typeof process<"u"&&process.hrtime){const e=process.hrtime();n=e[0]*1e3+e[1]/1e6}else n=Date.now();return n}class yc{constructor(e,t){this.sampleSize=1,this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this.name=e,this.type=t,this.reset()}reset(){return this.time=0,this.count=0,this.samples=0,this.lastTiming=0,this.lastSampleTime=0,this.lastSampleCount=0,this._count=0,this._time=0,this._samples=0,this._startTime=0,this._timerPending=!1,this}setSampleSize(e){return this.sampleSize=e,this}incrementCount(){return this.addCount(1),this}decrementCount(){return this.subtractCount(1),this}addCount(e){return this._count+=e,this._samples++,this._checkSampling(),this}subtractCount(e){return this._count-=e,this._samples++,this._checkSampling(),this}addTime(e){return this._time+=e,this.lastTiming=e,this._samples++,this._checkSampling(),this}timeStart(){return this._startTime=bc(),this._timerPending=!0,this}timeEnd(){return this._timerPending?(this.addTime(bc()-this._startTime),this._timerPending=!1,this._checkSampling(),this):this}getSampleAverageCount(){return this.sampleSize>0?this.lastSampleCount/this.sampleSize:0}getSampleAverageTime(){return this.sampleSize>0?this.lastSampleTime/this.sampleSize:0}getSampleHz(){return this.lastSampleTime>0?this.sampleSize/(this.lastSampleTime/1e3):0}getAverageCount(){return this.samples>0?this.count/this.samples:0}getAverageTime(){return this.samples>0?this.time/this.samples:0}getHz(){return this.time>0?this.samples/(this.time/1e3):0}_checkSampling(){this._samples===this.sampleSize&&(this.lastSampleTime=this._time,this.lastSampleCount=this._count,this.count+=this._count,this.time+=this._time,this.samples+=this._samples,this._time=0,this._count=0,this._samples=0)}}class Rr{constructor(e){this.stats={},this.id=e.id,this.stats={},this._initializeStats(e.stats),Object.seal(this)}get(e,t="count"){return this._getOrCreate({name:e,type:t})}get size(){return Object.keys(this.stats).length}reset(){for(const e of Object.values(this.stats))e.reset();return this}forEach(e){for(const t of Object.values(this.stats))e(t)}getTable(){const e={};return this.forEach(t=>{e[t.name]={time:t.time||0,count:t.count||0,average:t.getAverageTime()||0,hz:t.getHz()||0}}),e}_initializeStats(e=[]){e.forEach(t=>this._getOrCreate(t))}_getOrCreate(e){const{name:t,type:i}=e;let r=this.stats[t];return r||(e instanceof yc?r=e:r=new yc(t,i),this.stats[t]=r),r}}let $g="";const wc={};function Ug(n){for(const e in wc)if(n.startsWith(e)){const t=wc[e];n=n.replace(e,t)}return!n.startsWith("http://")&&!n.startsWith("https://")&&(n=`${$g}${n}`),n}function of(n){return n&&typeof n=="object"&&n.isBuffer}function fa(n){if(of(n))return n;if(n instanceof ArrayBuffer)return n;if(ef(n))return to(n);if(ArrayBuffer.isView(n)){const e=n.buffer;return n.byteOffset===0&&n.byteLength===n.buffer.byteLength?e:e.slice(n.byteOffset,n.byteOffset+n.byteLength)}if(typeof n=="string"){const e=n;return new TextEncoder().encode(e).buffer}if(n&&typeof n=="object"&&n._toArrayBuffer)return n._toArrayBuffer();throw new Error("toArrayBuffer")}function af(n){if(n instanceof ArrayBuffer)return n;if(ef(n))return to(n);const{buffer:e,byteOffset:t,byteLength:i}=n;return e instanceof ArrayBuffer&&t===0&&i===e.byteLength?e:to(e,t,i)}function to(n,e=0,t=n.byteLength-e){const i=new Uint8Array(n,e,t),r=new Uint8Array(i.length);return r.set(i),r.buffer}function zg(n){return ArrayBuffer.isView(n)?n:new Uint8Array(n)}function cf(n){const e=n?n.lastIndexOf("/"):-1;return e>=0?n.substr(e+1):n}function lf(n){const e=n?n.lastIndexOf("/"):-1;return e>=0?n.substr(0,e):""}class Gg extends Error{constructor(t,i){super(t);h(this,"reason");h(this,"url");h(this,"response");this.reason=i.reason,this.url=i.url,this.response=i.response}}const Vg=/^data:([-\w.]+\/[-\w.+]+)(;|,)/,jg=/^([-\w.]+\/[-\w.+]+)/;function vc(n,e){return n.toLowerCase()===e.toLowerCase()}function Wg(n){const e=jg.exec(n);return e?e[1]:n}function xc(n){const e=Vg.exec(n);return e?e[1]:""}const uf=/\?.*/;function Hg(n){const e=n.match(uf);return e&&e[0]}function Br(n){return n.replace(uf,"")}function Yg(n){if(n.length<50)return n;const e=n.slice(n.length-15);return`${n.substr(0,32)}...${e}`}function Or(n){return vt(n)?n.url:xt(n)?("name"in n?n.name:"")||"":typeof n=="string"?n:""}function kr(n){if(vt(n)){const e=n.headers.get("content-type")||"",t=Br(n.url);return Wg(e)||xc(t)}return xt(n)?n.type||"":typeof n=="string"?xc(n):""}function qg(n){return vt(n)?n.headers["content-length"]||-1:xt(n)?n.size:typeof n=="string"?n.length:n instanceof ArrayBuffer||ArrayBuffer.isView(n)?n.byteLength:-1}async function ff(n){if(vt(n))return n;const e={},t=qg(n);t>=0&&(e["content-length"]=String(t));const i=Or(n),r=kr(n);r&&(e["content-type"]=r);const s=await Kg(n);s&&(e["x-first-bytes"]=s),typeof n=="string"&&(n=new TextEncoder().encode(n));const o=new Response(n,{headers:e});return Object.defineProperty(o,"url",{value:i}),o}async function Xg(n){if(!n.ok)throw await Zg(n)}async function Zg(n){const e=Yg(n.url);let t=`Failed to fetch resource (${n.status}) ${n.statusText}: ${e}`;t=t.length>100?`${t.slice(0,100)}...`:t;const i={reason:n.statusText,url:n.url,response:n};try{const r=n.headers.get("Content-Type");i.reason=!n.bodyUsed&&(r!=null&&r.includes("application/json"))?await n.json():await n.text()}catch{}return new Gg(t,i)}async function Kg(n){if(typeof n=="string")return`data:,${n.slice(0,5)}`;if(n instanceof Blob){const t=n.slice(0,5);return await new Promise(i=>{const r=new FileReader;r.onload=s=>{var o;return i((o=s==null?void 0:s.target)==null?void 0:o.result)},r.readAsDataURL(t)})}if(n instanceof ArrayBuffer){const t=n.slice(0,5);return`data:base64,${Qg(t)}`}return null}function Qg(n){let e="";const t=new Uint8Array(n);for(let i=0;i<t.byteLength;i++)e+=String.fromCharCode(t[i]);return btoa(e)}function Jg(n){return!ep(n)&&!tp(n)}function ep(n){return n.startsWith("http:")||n.startsWith("https:")}function tp(n){return n.startsWith("data:")}async function Ec(n,e){var t,i;if(typeof n=="string"){const r=Ug(n);return Jg(r)&&(t=globalThis.loaders)!=null&&t.fetchNode?(i=globalThis.loaders)==null?void 0:i.fetchNode(r,e):await fetch(r,e)}return await ff(n)}const ri=new Yn({id:"loaders.gl"});class np{log(){return()=>{}}info(){return()=>{}}warn(){return()=>{}}error(){return()=>{}}}class ip{constructor(){h(this,"console");this.console=console}log(...e){return this.console.log.bind(this.console,...e)}info(...e){return this.console.info.bind(this.console,...e)}warn(...e){return this.console.warn.bind(this.console,...e)}error(...e){return this.console.error.bind(this.console,...e)}}const no={core:{baseUrl:void 0,fetch:null,mimeType:void 0,fallbackMimeType:void 0,ignoreRegisteredLoaders:void 0,nothrow:!1,log:new ip,useLocalLibraries:!1,CDN:"https://unpkg.com/@loaders.gl",worker:!0,maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:ca,_nodeWorkers:!1,_workerType:"",limit:0,_limitMB:0,batchSize:"auto",batchDebounceMs:0,metadata:!1,transforms:[]}},rp={baseUri:"core.baseUrl",fetch:"core.fetch",mimeType:"core.mimeType",fallbackMimeType:"core.fallbackMimeType",ignoreRegisteredLoaders:"core.ignoreRegisteredLoaders",nothrow:"core.nothrow",log:"core.log",useLocalLibraries:"core.useLocalLibraries",CDN:"core.CDN",worker:"core.worker",maxConcurrency:"core.maxConcurrency",maxMobileConcurrency:"core.maxMobileConcurrency",reuseWorkers:"core.reuseWorkers",_nodeWorkers:"core.nodeWorkers",_workerType:"core._workerType",_worker:"core._workerType",limit:"core.limit",_limitMB:"core._limitMB",batchSize:"core.batchSize",batchDebounceMs:"core.batchDebounceMs",metadata:"core.metadata",transforms:"core.transforms",throws:"nothrow",dataType:"(no longer used)",uri:"core.baseUrl",method:"core.fetch.method",headers:"core.fetch.headers",body:"core.fetch.body",mode:"core.fetch.mode",credentials:"core.fetch.credentials",cache:"core.fetch.cache",redirect:"core.fetch.redirect",referrer:"core.fetch.referrer",referrerPolicy:"core.fetch.referrerPolicy",integrity:"core.fetch.integrity",keepalive:"core.fetch.keepalive",signal:"core.fetch.signal"},ha=["baseUrl","fetch","mimeType","fallbackMimeType","ignoreRegisteredLoaders","nothrow","log","useLocalLibraries","CDN","worker","maxConcurrency","maxMobileConcurrency","reuseWorkers","_nodeWorkers","_workerType","limit","_limitMB","batchSize","batchDebounceMs","metadata","transforms"];function hf(){globalThis.loaders=globalThis.loaders||{};const{loaders:n}=globalThis;return n._state||(n._state={}),n._state}function df(){const n=hf();return n.globalOptions=n.globalOptions||{...no,core:{...no.core}},gt(n.globalOptions)}function sp(n,e,t,i){return t=t||[],t=Array.isArray(t)?t:[t],op(n,t),gt(cp(e,n,i))}function gt(n){const e=up(n);gf(e);for(const t of ha)e.core&&e.core[t]!==void 0&&delete e[t];return e.core&&e.core._workerType!==void 0&&delete e._worker,e}function op(n,e){Sc(n,null,no,rp,e);for(const t of e){const i=n&&n[t.id]||{},r=t.options&&t.options[t.id]||{},s=t.deprecatedOptions&&t.deprecatedOptions[t.id]||{};Sc(i,t.id,r,s,e)}}function Sc(n,e,t,i,r){const s=e||"Top level",o=e?`${e}.`:"";for(const a in n){const c=!e&&wt(n[a]),l=a==="baseUri"&&!e,u=a==="workerUrl"&&e;if(!(a in t)&&!l&&!u){if(a in i)ri.level>0&&ri.warn(`${s} loader option '${o}${a}' no longer supported, use '${i[a]}'`)();else if(!c&&ri.level>0){const f=ap(a,r);ri.warn(`${s} loader option '${o}${a}' not recognized. ${f}`)()}}}}function ap(n,e){const t=n.toLowerCase();let i="";for(const r of e)for(const s in r.options){if(n===s)return`Did you mean '${r.id}.${s}'?`;const o=s.toLowerCase();(t.startsWith(o)||o.startsWith(t))&&(i=i||`Did you mean '${r.id}.${s}'?`)}return i}function cp(n,e,t){var o;const i=n.options||{},r={...i};i.core&&(r.core={...i.core}),gf(r),((o=r.core)==null?void 0:o.log)===null&&(r.core={...r.core,log:new np}),Pc(r,gt(df()));const s=gt(e);return Pc(r,s),lp(r,t),fp(r),r}function Pc(n,e){for(const t in e)if(t in e){const i=e[t];gc(i)&&gc(n[t])?n[t]={...n[t],...e[t]}:n[t]=e[t]}}function lp(n,e){var i;if(!e)return;((i=n.core)==null?void 0:i.baseUrl)!==void 0||(n.core||(n.core={}),n.core.baseUrl=lf(Br(e)))}function up(n){const e={...n};return n.core&&(e.core={...n.core}),e}function gf(n){n.baseUri!==void 0&&(n.core||(n.core={}),n.core.baseUrl===void 0&&(n.core.baseUrl=n.baseUri));for(const t of ha)if(n[t]!==void 0){const r=n.core=n.core||{};r[t]===void 0&&(r[t]=n[t])}const e=n._worker;e!==void 0&&(n.core||(n.core={}),n.core._workerType===void 0&&(n.core._workerType=e))}function fp(n){const e=n.core;if(e)for(const t of ha)e[t]!==void 0&&(n[t]=e[t])}function da(n){return n?(Array.isArray(n)&&(n=n[0]),Array.isArray(n==null?void 0:n.extensions)):!1}function ga(n){Ni(n,"null loader"),Ni(da(n),"invalid loader");let e;return Array.isArray(n)&&(e=n[1],n=n[0],n={...n,options:{...n.options,...e}}),(n!=null&&n.parseTextSync||n!=null&&n.parseText)&&(n.text=!0),n.text||(n.binary=!0),n}const pf=()=>{const n=hf();return n.loaderRegistry=n.loaderRegistry||[],n.loaderRegistry};function hp(n){const e=pf();n=Array.isArray(n)?n:[n];for(const t of n){const i=ga(t);e.find(r=>i===r)||e.unshift(i)}}function dp(){return pf()}const gp=/\.([^.]+)$/;async function pp(n,e=[],t,i){if(!mf(n))return null;const r=gt(t||{});if(r.core||(r.core={}),n instanceof Response&&Tc(n)){const o=await n.clone().text(),a=si(o,e,{...r,core:{...r.core,nothrow:!0}},i);if(a)return a}let s=si(n,e,{...r,core:{...r.core,nothrow:!0}},i);if(s)return s;if(xt(n)&&(n=await n.slice(0,10).arrayBuffer(),s=si(n,e,r,i)),!s&&n instanceof Response&&Tc(n)){const o=await n.clone().text();s=si(o,e,r,i)}if(!s&&!r.core.nothrow)throw new Error(_f(n));return s}function Tc(n){const e=kr(n);return!!(e&&(e.startsWith("text/")||e==="application/json"||e.endsWith("+json")))}function si(n,e=[],t,i){if(!mf(n))return null;const r=gt(t||{});if(r.core||(r.core={}),e&&!Array.isArray(e))return ga(e);let s=[];e&&(s=s.concat(e)),r.core.ignoreRegisteredLoaders||s.push(...dp()),_p(s);const o=mp(n,s,r,i);if(!o&&!r.core.nothrow)throw new Error(_f(n));return o}function mp(n,e,t,i){var l,u,f,d,g;const r=Or(n),s=kr(n),o=Br(r)||(i==null?void 0:i.url);let a=null,c="";return(l=t==null?void 0:t.core)!=null&&l.mimeType&&(a=es(e,(u=t==null?void 0:t.core)==null?void 0:u.mimeType),c=`match forced by supplied MIME type ${(f=t==null?void 0:t.core)==null?void 0:f.mimeType}`),a=a||bp(e,o),c=c||(a?`matched url ${o}`:""),a=a||es(e,s),c=c||(a?`matched MIME type ${s}`:""),a=a||wp(e,n),c=c||(a?`matched initial data ${bf(n)}`:""),(d=t==null?void 0:t.core)!=null&&d.fallbackMimeType&&(a=a||es(e,(g=t==null?void 0:t.core)==null?void 0:g.fallbackMimeType),c=c||(a?`matched fallback MIME type ${s}`:"")),c&&hg.log(1,`selectLoader selected ${a==null?void 0:a.name}: ${c}.`),a}function mf(n){return!(n instanceof Response&&n.status===204)}function _f(n){const e=Or(n),t=kr(n);let i="No valid loader found (";i+=e?`${cf(e)}, `:"no url provided, ",i+=`MIME type: ${t?`"${t}"`:"not provided"}, `;const r=n?bf(n):"";return i+=r?` first bytes: "${r}"`:"first bytes: not available",i+=")",i}function _p(n){for(const e of n)ga(e)}function bp(n,e){const t=e&&gp.exec(e),i=t&&t[1];return i?yp(n,i):null}function yp(n,e){e=e.toLowerCase();for(const t of n)for(const i of t.extensions)if(i.toLowerCase()===e)return t;return null}function es(n,e){var t;for(const i of n)if((t=i.mimeTypes)!=null&&t.some(r=>vc(e,r))||vc(e,`application/x.${i.id}`))return i;return null}function wp(n,e){if(!e)return null;for(const t of n)if(typeof e=="string"){if(vp(e,t))return t}else if(ArrayBuffer.isView(e)){if(Ac(e.buffer,e.byteOffset,t))return t}else if(e instanceof ArrayBuffer&&Ac(e,0,t))return t;return null}function vp(n,e){return e.testText?e.testText(n):(Array.isArray(e.tests)?e.tests:[e.tests]).some(i=>n.startsWith(i))}function Ac(n,e,t){return(Array.isArray(t.tests)?t.tests:[t.tests]).some(r=>xp(n,e,t,r))}function xp(n,e,t,i){if(ua(i))return Og(i,n,i.byteLength);switch(typeof i){case"function":return i(af(n));case"string":const r=io(n,e,i.length);return i===r;default:return!1}}function bf(n,e=5){return typeof n=="string"?n.slice(0,e):ArrayBuffer.isView(n)?io(n.buffer,n.byteOffset,e):n instanceof ArrayBuffer?io(n,0,e):""}function io(n,e,t){if(n.byteLength<e+t)return"";const i=new DataView(n);let r="";for(let s=0;s<t;s++)r+=String.fromCharCode(i.getUint8(e+s));return r}const Ep=256*1024;function*Sp(n,e){const t=(e==null?void 0:e.chunkSize)||Ep;let i=0;const r=new TextEncoder;for(;i<n.length;){const s=Math.min(n.length-i,t),o=n.slice(i,i+s);i+=s,yield af(r.encode(o))}}const Pp=256*1024;function*Tp(n,e={}){const{chunkSize:t=Pp}=e;let i=0;for(;i<n.byteLength;){const r=Math.min(n.byteLength-i,t),s=new ArrayBuffer(r),o=new Uint8Array(n,i,r);new Uint8Array(s).set(o),i+=r,yield s}}const Ap=1024*1024;async function*Lp(n,e){const t=(e==null?void 0:e.chunkSize)||Ap;let i=0;for(;i<n.size;){const r=i+t,s=await n.slice(i,r).arrayBuffer();i=r,yield s}}function Lc(n,e){return ca?Cp(n,e):Mp(n)}async function*Cp(n,e){const t=n.getReader();let i;try{for(;;){const r=i||t.read();e!=null&&e._streamReadAhead&&(i=t.read());const{done:s,value:o}=await r;if(s)return;yield fa(o)}}catch{t.releaseLock()}}async function*Mp(n,e){for await(const t of n)yield fa(t)}function Ip(n,e){if(typeof n=="string")return Sp(n,e);if(n instanceof ArrayBuffer)return Tp(n,e);if(xt(n))return Lp(n,e);if(tf(n))return Lc(n,e);if(vt(n)){const t=n.body;if(!t)throw new Error("Readable stream not available on Response");return Lc(t,e)}throw new Error("makeIterator")}const yf="Cannot convert supplied data type";function Rp(n,e,t){if(e.text&&typeof n=="string")return n;if(of(n)&&(n=n.buffer),ua(n)){const i=zg(n);return e.text&&!e.binary?new TextDecoder("utf8").decode(i):fa(i)}throw new Error(yf)}async function Bp(n,e,t){if(typeof n=="string"||ua(n))return Rp(n,e);if(xt(n)&&(n=await ff(n)),vt(n))return await Xg(n),e.binary?await n.arrayBuffer():await n.text();if(tf(n)&&(n=Ip(n,t)),gg(n)||pg(n))return Fg(n);throw new Error(yf)}function wf(n,e){var s;const t=df(),i=n||t,r=i.fetch??((s=i.core)==null?void 0:s.fetch);return typeof r=="function"?r:wt(r)?o=>Ec(o,r):e!=null&&e.fetch?e==null?void 0:e.fetch:Ec}function Op(n,e,t){if(t)return t;const i={fetch:wf(e,n),...n};if(i.url){const r=Br(i.url);i.baseUrl=r,i.queryString=Hg(i.url),i.filename=cf(r),i.baseUrl=lf(r)}return Array.isArray(i.loaders)||(i.loaders=null),i}function kp(n,e){if(n&&!Array.isArray(n))return n;let t;if(n&&(t=Array.isArray(n)?n:[n]),e&&e.loaders){const i=Array.isArray(e.loaders)?e.loaders:[e.loaders];t=t?[...t,...i]:i}return t&&t.length?t:void 0}async function zi(n,e,t,i){e&&!Array.isArray(e)&&!da(e)&&(i=void 0,t=e,e=void 0),n=await n,t=t||{};const r=Or(n),o=kp(e,i),a=await pp(n,o,t);if(!a)return null;const c=sp(t,a,o,r);return i=Op({url:r,_parse:zi,loaders:o},c,i||null),await Dp(a,n,c,i)}async function Dp(n,e,t,i){if(Mg(n),t=bg(n.options,t),vt(e)){const{ok:s,redirected:o,status:a,statusText:c,type:l,url:u}=e,f=Object.fromEntries(e.headers.entries());i.response={headers:f,ok:s,redirected:o,status:a,statusText:c,type:l,url:u}}e=await Bp(e,n,t);const r=n;if(r.parseTextSync&&typeof e=="string")return r.parseTextSync(e,t,i);if(Ig(n,t))return await Rg(n,e,t,i,zi);if(r.parseText&&typeof e=="string")return await r.parseText(e,t,i);if(r.parse)return await r.parse(e,t,i);throw Xe(!r.parseSync),new Error(`${n.id} loader - no parser found and worker is disabled`)}function Fp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Np(n){return Array.isArray(n)?n.length===0||typeof n[0]=="number":!1}function vf(n){return Fp(n)||Np(n)}async function ro(n,e,t,i){var c;let r,s;!Array.isArray(e)&&!da(e)?(r=[],s=e):(r=e,s=t);const o=wf(s);let a=n;return typeof n=="string"&&(a=await o(n)),xt(n)&&(a=await o(n)),typeof n=="string"&&((c=gt(s||{}).core)!=null&&c.baseUrl||(s={...s,core:{...s==null?void 0:s.core,baseUrl:n}})),Array.isArray(r)?await zi(a,r,s):await zi(a,r,s)}const $p="4.5.5";var Xu;const Up=(Xu=globalThis.loaders)==null?void 0:Xu.parseImageNode,so=typeof Image<"u",oo=typeof ImageBitmap<"u",zp=!!Up,ao=ca?!0:zp;function Gp(n){switch(n){case"auto":return oo||so||ao;case"imagebitmap":return oo;case"image":return so;case"data":return ao;default:throw new Error(`@loaders.gl/images: image ${n} not supported in this environment`)}}function Vp(){if(oo)return"imagebitmap";if(so)return"image";if(ao)return"data";throw new Error("Install '@loaders.gl/polyfills' to parse images under Node.js")}function jp(n){const e=Hp(n);if(!e)throw new Error("Not an image");return e}function Wp(n){switch(jp(n)){case"data":return n;case"image":case"imagebitmap":const e=document.createElement("canvas"),t=e.getContext("2d");if(!t)throw new Error("getImageData");return e.width=n.width,e.height=n.height,t.drawImage(n,0,0),t.getImageData(0,0,n.width,n.height);default:throw new Error("getImageData")}}function Hp(n){return typeof ImageBitmap<"u"&&n instanceof ImageBitmap?"imagebitmap":typeof Image<"u"&&n instanceof Image?"image":n&&typeof n=="object"&&n.data&&n.width&&n.height?"data":null}const Yp=/^data:image\/svg\+xml/,qp=/\.svg((\?|#).*)?$/;function pa(n){return n&&(Yp.test(n)||qp.test(n))}function Xp(n,e){if(pa(e)){let i=new TextDecoder().decode(n);try{typeof unescape=="function"&&typeof encodeURIComponent=="function"&&(i=unescape(encodeURIComponent(i)))}catch(s){throw new Error(s.message)}return`data:image/svg+xml;base64,${btoa(i)}`}return xf(n,e)}function xf(n,e){if(pa(e))throw new Error("SVG cannot be parsed directly to imagebitmap");return new Blob([new Uint8Array(n)])}async function Ef(n,e,t){const i=Xp(n,t),r=self.URL||self.webkitURL,s=typeof i!="string"&&r.createObjectURL(i);try{return await Zp(s||i,e)}finally{s&&r.revokeObjectURL(s)}}async function Zp(n,e){const t=new Image;return t.src=n,e.image&&e.image.decode&&t.decode?(await t.decode(),t):await new Promise((i,r)=>{try{t.onload=()=>i(t),t.onerror=s=>{const o=s instanceof Error?s.message:"error";r(new Error(o))}}catch(s){r(s)}})}let Cc=!0;async function Kp(n,e,t){let i;pa(t)?i=await Ef(n,e,t):i=xf(n,t);const r=e&&e.imagebitmap;return await Qp(i,r)}async function Qp(n,e=null){if((Jp(e)||!Cc)&&(e=null),e)try{return await createImageBitmap(n,e)}catch(t){console.warn(t),Cc=!1}return await createImageBitmap(n)}function Jp(n){if(!n)return!0;for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function em(n){return!rm(n,"ftyp",4)||(n[8]&96)===0?null:tm(n)}function tm(n){switch(nm(n,8,12).replace("\0"," ").trim()){case"avif":case"avis":return{extension:"avif",mimeType:"image/avif"};default:return null}}function nm(n,e,t){return String.fromCharCode(...n.slice(e,t))}function im(n){return[...n].map(e=>e.charCodeAt(0))}function rm(n,e,t=0){const i=im(e);for(let r=0;r<i.length;++r)if(i[r]!==n[r+t])return!1;return!0}const Ce=!1,_n=!0;function Sf(n){const e=qn(n);return om(e)||lm(e)||am(e)||cm(e)||sm(e)}function sm(n){const e=new Uint8Array(n instanceof DataView?n.buffer:n),t=em(e);return t?{mimeType:t.mimeType,width:0,height:0}:null}function om(n){const e=qn(n);return e.byteLength>=24&&e.getUint32(0,Ce)===2303741511?{mimeType:"image/png",width:e.getUint32(16,Ce),height:e.getUint32(20,Ce)}:null}function am(n){const e=qn(n);return e.byteLength>=10&&e.getUint32(0,Ce)===1195984440?{mimeType:"image/gif",width:e.getUint16(6,_n),height:e.getUint16(8,_n)}:null}function cm(n){const e=qn(n);return e.byteLength>=14&&e.getUint16(0,Ce)===16973&&e.getUint32(2,_n)===e.byteLength?{mimeType:"image/bmp",width:e.getUint32(18,_n),height:e.getUint32(22,_n)}:null}function lm(n){const e=qn(n);if(!(e.byteLength>=3&&e.getUint16(0,Ce)===65496&&e.getUint8(2)===255))return null;const{tableMarkers:i,sofMarkers:r}=um();let s=2;for(;s+9<e.byteLength;){const o=e.getUint16(s,Ce);if(r.has(o))return{mimeType:"image/jpeg",height:e.getUint16(s+5,Ce),width:e.getUint16(s+7,Ce)};if(!i.has(o))return null;s+=2,s+=e.getUint16(s,Ce)}return null}function um(){const n=new Set([65499,65476,65484,65501,65534]);for(let t=65504;t<65520;++t)n.add(t);return{tableMarkers:n,sofMarkers:new Set([65472,65473,65474,65475,65477,65478,65479,65481,65482,65483,65485,65486,65487,65502])}}function qn(n){if(n instanceof DataView)return n;if(ArrayBuffer.isView(n))return new DataView(n.buffer);if(n instanceof ArrayBuffer)return new DataView(n);throw new Error("toDataView")}async function fm(n,e){var r;const{mimeType:t}=Sf(n)||{},i=(r=globalThis.loaders)==null?void 0:r.parseImageNode;return Ni(i),await i(n,t)}async function hm(n,e,t){e=e||{};const r=(e.image||{}).type||"auto",{url:s}=t||{},o=dm(r);let a;switch(o){case"imagebitmap":a=await Kp(n,e,s);break;case"image":a=await Ef(n,e,s);break;case"data":a=await fm(n);break;default:Ni(!1)}return r==="data"&&(a=Wp(a)),a}function dm(n){switch(n){case"auto":case"data":return Vp();default:return Gp(n),n}}const gm=["png","jpg","jpeg","gif","webp","bmp","ico","svg","avif"],pm=["image/png","image/jpeg","image/gif","image/webp","image/avif","image/bmp","image/vnd.microsoft.icon","image/svg+xml"],mm={image:{type:"auto",decode:!0}},_m={dataType:null,batchType:null,id:"image",module:"images",name:"Images",version:$p,mimeTypes:pm,extensions:gm,parse:hm,tests:[n=>!!Sf(new DataView(n))],options:mm},F=new Yn({id:"deck"});let co={};function bm(n){co=n}function ie(n,e,t,i){F.level>0&&co[n]&&co[n].call(null,e,t,i)}function ym(n){const e=n[0],t=n[n.length-1];return e==="{"&&t==="}"||e==="["&&t==="]"}const wm={dataType:null,batchType:null,id:"JSON",name:"JSON",module:"",version:"",options:{},extensions:["json","geojson"],mimeTypes:["application/json","application/geo+json"],testText:ym,parseTextSync:JSON.parse};function vm(){const n="9.4.2",e=globalThis.deck&&globalThis.deck.VERSION;if(e&&e!==n)throw new Error(`deck.gl - multiple versions detected: ${e} vs ${n}`);return e||(F.log(1,`deck.gl ${n}`)(),globalThis.deck={...globalThis.deck,VERSION:n,version:n,log:F,_registerLoggers:bm},hp([wm,[_m,{imagebitmap:{premultiplyAlpha:"none"}}]])),n}const xm=vm(),pe="(?:var<\\s*(uniform|storage(?:\\s*,\\s*[A-Za-z_][A-Za-z0-9_]*)?)\\s*>|var)\\s+([A-Za-z_][A-Za-z0-9_]*)",me="\\s*",Bn=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${me}@group\\(\\s*(\\d+)\\s*\\)${me}${pe}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${me}@binding\\(\\s*(auto|\\d+)\\s*\\)${me}${pe}`,"g")],lo=[new RegExp(`@binding\\(\\s*(auto|\\d+)\\s*\\)${me}@group\\(\\s*(\\d+)\\s*\\)${me}${pe}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${me}@binding\\(\\s*(auto|\\d+)\\s*\\)${me}${pe}`,"g")],Em=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)${me}@group\\(\\s*(\\d+)\\s*\\)${me}${pe}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)${me}@binding\\(\\s*(\\d+)\\s*\\)${me}${pe}`,"g")],Sm=[new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${pe}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)\\s*${pe}`,"g"),new RegExp(`@binding\\(\\s*(auto)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${pe}`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(auto)\\s*\\)(?:[\\s\\n\\r]*@[A-Za-z_][^\\n\\r]*)*[\\s\\n\\r]*${pe}`,"g")];function Dr(n){const e=n.split("");let t=0,i=0,r=!1,s=!1,o=!1;for(;t<n.length;){const a=n[t],c=n[t+1];if(s){o?o=!1:a==="\\"?o=!0:a==='"'&&(s=!1),t++;continue}if(r){a===`
`||a==="\r"?r=!1:e[t]=" ",t++;continue}if(i>0){if(a==="/"&&c==="*"){e[t]=" ",e[t+1]=" ",i++,t+=2;continue}if(a==="*"&&c==="/"){e[t]=" ",e[t+1]=" ",i--,t+=2;continue}a!==`
`&&a!=="\r"&&(e[t]=" "),t++;continue}if(a==='"'){s=!0,t++;continue}if(a==="/"&&c==="/"){e[t]=" ",e[t+1]=" ",r=!0,t+=2;continue}if(a==="/"&&c==="*"){e[t]=" ",e[t+1]=" ",i=1,t+=2;continue}t++}return e.join("")}function Kt(n,e){var r;const t=Dr(n),i=[];for(const s of e){s.lastIndex=0;let o;for(o=s.exec(t);o;){const a=s===e[0],c=o.index,l=o[0].length;i.push({match:n.slice(c,c+l),index:c,length:l,bindingToken:o[a?1:2],groupToken:o[a?2:1],accessDeclaration:(r=o[3])==null?void 0:r.trim(),name:o[4]}),o=s.exec(t)}}return i.sort((s,o)=>s.index-o.index)}function Pf(n,e,t){const i=Kt(n,e);if(!i.length)return n;let r="",s=0;for(const o of i)r+=n.slice(s,o.index),r+=t(o),s=o.index+o.length;return r+=n.slice(s),r}function Tf(n){return/@binding\(\s*auto\s*\)/.test(Dr(n))}function Pm(n,e){return Kt(n,e===Bn||e===lo?Sm:e).find(i=>i.bindingToken==="auto")}function Af(n,e={}){const t=Lf(n),i=Tm(t);if(!i)return null;const r=Am(t,i);if(!r)return null;const s=Cm(t,i,r);if(!s)return null;if(e.scanVertexAttributes===!1)return{attributes:[],bindings:s};const o=Lm(t,i);if(!o)return null;const a=Om(t,i,r,o,e.vertexEntryPoint);return a?{attributes:a,bindings:s}:null}function Lf(n){const e=Dr(n),t=/[A-Za-z_][A-Za-z0-9_]*|(?:0[xX][0-9A-Fa-f]+|\d+)|[@(){}<>\[\]:,;=]/g,i=[];let r=t.exec(e);for(;r;)i.push({value:r[0],index:r.index}),r=t.exec(e);return i}function Tm(n){const e=[];let t=0;for(const i of n){if(i.value==="}"&&t===0)return null;e.push(t),i.value==="{"?t++:i.value==="}"&&t--}return t===0?e:null}function Am(n,e){var i,r;const t=new Map;for(let s=0;s<n.length;s++){if(e[s]!==0||n[s].value!=="alias")continue;const o=(i=n[s+1])==null?void 0:i.value;if(!Xn(o)||((r=n[s+2])==null?void 0:r.value)!=="="||t.has(o))return null;const a=If(n,e,s+3,";");if(a<0||a===s+3)return null;t.set(o,Gi(n.slice(s+3,a))),s=a}return t}function Lm(n,e){var i,r;const t=new Map;for(let s=0;s<n.length;s++){if(e[s]!==0||n[s].value!=="struct")continue;const o=(i=n[s+1])==null?void 0:i.value,a=s+2;if(!Xn(o)||t.has(o)||((r=n[a])==null?void 0:r.value)!=="{")return null;const c=_a(n,a,"{","}");if(c<0)return null;t.set(o,n.slice(a+1,c)),s=c}return t}function Cm(n,e,t){var o,a,c;const i=[],r=new Set,s=new Set;for(let l=0;l<n.length;l++){if(e[l]!==0||n[l].value!=="var")continue;const u=Rf(n,e,l),f=n.slice(u,l),d=uo(f,"group"),g=uo(f,"binding");if(d===null||g===null||d===void 0!=(g===void 0))return null;if(d===void 0||g===void 0)continue;let p=l+1,m=[];if(((o=n[p])==null?void 0:o.value)==="<"){const x=_a(n,p,"<",">");if(x<0)return null;const E=Fr(n.slice(p+1,x),",");if(!E)return null;m=E.map(Gi),p=x+1}const _=(a=n[p])==null?void 0:a.value;if(!Xn(_)||((c=n[p+1])==null?void 0:c.value)!==":")return null;const w=If(n,e,p+2,";");if(w<0||w===p+2)return null;const b=ma(Gi(n.slice(p+2,w)),t);if(!b)return null;const y=Mm({name:_,group:d,location:g,addressSpace:m,resourceType:b}),v=`${d}:${g}`;if(!y||r.has(v)||s.has(_))return null;i.push(y),r.add(v),s.add(_),l=w}return Bm(i),i.sort((l,u)=>l.group-u.group||l.location-u.location||l.name.localeCompare(u.name))}function Mm(n){const{name:e,group:t,location:i,addressSpace:r,resourceType:s}=n,o={name:e,group:t,location:i};if(r[0]==="uniform"&&r.length===1)return{...o,type:"uniform"};if(r[0]==="storage"&&r.length<=2){const a=r[1]||"read";return a==="read"?{...o,type:"read-only-storage"}:a==="read_write"?{...o,type:"storage"}:null}return r.length>0?null:s==="sampler"||s==="sampler_comparison"?{...o,type:"sampler",...s==="sampler_comparison"?{samplerType:"comparison"}:{}}:s==="texture_external"?{...o,type:"external-texture"}:Im(o,s)||Rm(o,s)}function Im(n,e){const t=/^texture_storage_(1d|2d|2d_array|3d)<([A-Za-z0-9_]+),(read|write|read_write)>$/.exec(e);if(!t)return null;const i={read:"read-only",write:"write-only",read_write:"read-write"}[t[3]];return{...n,type:"storage",format:t[2],access:i,viewDimension:fo(t[1])}}function Rm(n,e){const t=/^texture_(multisampled_)?(1d|2d|2d_array|cube|cube_array|3d)<(f32|i32|u32)>$/.exec(e);if(t){if(t[1]&&t[2]!=="2d")return null;const r={f32:"float",i32:"sint",u32:"uint"}[t[3]];return{...n,type:"texture",viewDimension:fo(t[2]),sampleType:r,multisampled:!!t[1]}}const i=/^texture_depth_(multisampled_)?(2d|2d_array|cube|cube_array)$/.exec(e);return!i||i[1]&&i[2]!=="2d"?null:{...n,type:"texture",viewDimension:fo(i[2]),sampleType:"depth",multisampled:!!i[1]}}function Bm(n){for(const e of n){if(e.type!=="sampler"||e.samplerType||!e.name.endsWith("Sampler"))continue;const t=e.name.slice(0,-7),i=n.find(r=>r.type==="texture"&&r.name===t&&r.group===e.group);(i==null?void 0:i.sampleType)==="depth"&&(e.samplerType="non-filtering")}}function Om(n,e,t,i,r){const s=km(n,e);if(!s)return null;const o=s.filter(g=>g.vertex),a=r?o.find(g=>g.name===r):o.length===1?o[0]:void 0;if(!a)return o.length===0&&!r?[]:null;const c=Fr(a.parameters,",");if(!c)return null;const l=[],u=new Set,f=new Set,d=new Set;for(const g of c)if(g.length>0&&!Cf({declaration:g,aliases:t,structures:i,attributes:l,attributeLocations:u,attributeNames:f,visitedStructures:d}))return null;return l.sort((g,p)=>g.location-p.location||g.name.localeCompare(p.name))}function km(n,e){var r,s;const t=[],i=new Set;for(let o=0;o<n.length;o++){if(e[o]!==0||n[o].value!=="fn")continue;const a=(r=n[o+1])==null?void 0:r.value,c=o+2;if(!Xn(a)||i.has(a)||((s=n[c])==null?void 0:s.value)!=="(")return null;const l=_a(n,c,"(",")");if(l<0)return null;const u=Rf(n,e,o);t.push({name:a,vertex:Mf(n.slice(u,o),"vertex"),parameters:n.slice(c+1,l)}),i.add(a),o=l}return t}function Cf(n){const{declaration:e,aliases:t,structures:i,attributes:r,attributeLocations:s,attributeNames:o,visitedStructures:a}=n,c=Nm(e,":");if(c<1||c===e.length-1)return!1;const l=$m(e.slice(0,c)),u=uo(e.slice(0,c),"location"),f=Mf(e.slice(0,c),"builtin"),d=ma(Gi(e.slice(c+1)),t);if(!l||u===null||!d||u!==void 0&&f)return!1;if(u!==void 0){const m=Fm(d);return!m||s.has(u)||o.has(l)?!1:(r.push({name:l,location:u,type:m}),s.add(u),o.add(l),!0)}if(f)return!0;const g=i.get(d);if(!g||a.has(d))return!1;const p=Fr(g,",");if(!p)return!1;a.add(d);for(const m of p)if(m.length>0&&!Cf({...n,declaration:m}))return!1;return a.delete(d),!0}function ma(n,e,t=new Set){const i=Lf(n);let r="";for(const s of i){const o=e.get(s.value);if(!o){r+=Dm(s.value);continue}if(t.has(s.value))return null;const a=new Set(t);a.add(s.value);const c=ma(o,e,a);if(!c)return null;r+=c}return r}function Dm(n){const e=/^(vec[234]|mat[234]x[234])([fiuh])$/.exec(n);if(!e)return n;const t={f:"f32",i:"i32",u:"u32",h:"f16"}[e[2]];return`${e[1]}<${t}>`}function Fm(n){return/^(?:i32|u32|f32|f16|vec[234]<(?:i32|u32|f32|f16)>)$/.test(n)?n:null}function uo(n,e){var i,r,s,o;let t;for(let a=0;a<n.length;a++)if(!(n[a].value!=="@"||((i=n[a+1])==null?void 0:i.value)!==e)){if(t!==void 0||((r=n[a+2])==null?void 0:r.value)!=="("||!/^\d+$/.test(((s=n[a+3])==null?void 0:s.value)||"")||((o=n[a+4])==null?void 0:o.value)!==")")return null;t=Number(n[a+3].value)}return t}function Mf(n,e){return n.some((t,i)=>{var r;return t.value==="@"&&((r=n[i+1])==null?void 0:r.value)===e})}function fo(n){return n.replace("_","-")}function _a(n,e,t,i){let r=0;for(let s=e;s<n.length;s++)if(n[s].value===t)r++;else if(n[s].value===i&&--r===0)return s;return-1}function Fr(n,e){const t=[];let i=0;const r={"(":0,"<":0,"[":0,"{":0},s=Object.keys(r),o={")":"(",">":"<","]":"[","}":"{"};for(let a=0;a<n.length;a++){const c=n[a].value;if(c===e&&s.every(l=>r[l]===0)){t.push(n.slice(i,a)),i=a+1;continue}if(c in r)r[c]++;else if(c in o){const l=o[c];if(r[l]--,r[l]<0)return null}}return s.every(a=>r[a]===0)?(t.push(n.slice(i)),t):null}function Nm(n,e){const t=Fr(n,e);return t&&t.length===2?t[0].length:-1}function If(n,e,t,i){for(let r=t;r<n.length;r++)if(e[r]===0&&n[r].value===i)return r;return-1}function Rf(n,e,t){for(let i=t-1;i>=0;i--)if(n[i].value===";"&&e[i]===0||n[i].value==="}"&&e[i]===1)return i+1;return 0}function $m(n){for(let e=n.length-1;e>=0;e--)if(Xn(n[e].value))return n[e].value;return null}function Gi(n){return n.map(e=>e.value).join("")}function Xn(n){return!!(n&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(n))}function Qt(n,e){var t;if(!n){const i=new Error(e||"shadertools: assertion failed.");throw(t=Error.captureStackTrace)==null||t.call(Error,i,Qt),i}}const ts={number:{type:"number",validate(n,e){return Number.isFinite(n)&&typeof e=="object"&&(e.max===void 0||n<=e.max)&&(e.min===void 0||n>=e.min)}},array:{type:"array",validate(n,e){return Array.isArray(n)||ArrayBuffer.isView(n)}}};function Um(n){const e={};for(const[t,i]of Object.entries(n))e[t]=zm(i);return e}function zm(n){let e=Mc(n);if(e!=="object")return{value:n,...ts[e],type:e};if(typeof n=="object")return n?n.type!==void 0?{...n,...ts[n.type],type:n.type}:n.value===void 0?{type:"object",value:n}:(e=Mc(n.value),{...n,...ts[e],type:e}):{type:"object",value:null};throw new Error("props")}function Mc(n){return Array.isArray(n)||ArrayBuffer.isView(n)?"array":typeof n}const Gm=`#ifdef MODULE_LOGDEPTH
  logdepth_adjustPosition(gl_Position);
#endif
`,Vm=`#ifdef MODULE_MATERIAL
  fragColor = material_filterColor(fragColor);
#endif

#ifdef MODULE_LIGHTING
  fragColor = lighting_filterColor(fragColor);
#endif

#ifdef MODULE_FOG
  fragColor = fog_filterColor(fragColor);
#endif

#ifdef MODULE_PICKING
  fragColor = picking_filterHighlightColor(fragColor);
  fragColor = picking_filterPickingColor(fragColor);
#endif

#ifdef MODULE_LOGDEPTH
  logdepth_setFragDepth();
#endif
`,jm={vertex:Gm,fragment:Vm},Ic=/void\s+main\s*\([^)]*\)\s*\{\n?/,Rc=/}\n?[^{}]*$/,ns=[],Ti="__LUMA_INJECT_DECLARATIONS__";function Wm(n){const e={vertex:{},fragment:{}};for(const t in n){let i=n[t];const r=Hm(t);typeof i=="string"&&(i={order:0,injection:i}),e[r][t]=i}return e}function Hm(n){const e=n.slice(0,2);switch(e){case"vs":return"vertex";case"fs":return"fragment";default:throw new Error(e)}}function Vi(n,e,t,i=!1,r="glsl",s={}){const o=e==="vertex";for(const a in t){const c=t[a];c.sort((u,f)=>u.order-f.order),ns.length=c.length;for(let u=0,f=c.length;u<f;++u)ns[u]=c[u].injection;const l=`${ns.join(`
`)}
`;switch(a){case"vs:#decl":(r==="wgsl"||o)&&(n=n.replace(Ti,l));break;case"vs:#main-start":(r==="wgsl"||o)&&(n=r==="wgsl"?oi(n,"vertex",l,"start",s.vertex):n.replace(Ic,u=>u+l));break;case"vs:#main-end":(r==="wgsl"||o)&&(n=r==="wgsl"?oi(n,"vertex",l,"end",s.vertex):n.replace(Rc,u=>l+u));break;case"fs:#decl":(r==="wgsl"||!o)&&(n=n.replace(Ti,l));break;case"fs:#main-start":(r==="wgsl"||!o)&&(n=r==="wgsl"?oi(n,"fragment",l,"start",s.fragment):n.replace(Ic,u=>u+l));break;case"fs:#main-end":(r==="wgsl"||!o)&&(n=r==="wgsl"?oi(n,"fragment",l,"end",s.fragment):n.replace(Rc,u=>l+u));break;default:n=n.replace(a,u=>u+l)}}return n=n.replace(Ti,""),i&&(n=n.replace(/\}\s*$/,a=>a+jm[e])),n}function oi(n,e,t,i,r){const s=Ym(n,e,r);if(!s)return n;if(i==="start"){const o=s.openBraceIndex+1;return`${n.slice(0,o)}
${t}${n.slice(o)}`}return`${n.slice(0,s.closeBraceIndex)}${t}${n.slice(s.closeBraceIndex)}`}function Ym(n,e,t){const i=e==="vertex"?"@vertex":"@fragment",r=n.indexOf(i);if(r<0)return null;const s=t?n.search(new RegExp(`\\bfn\\s+${qm(t)}\\s*\\(`)):n.indexOf("fn",r);if(s<0)return null;const o=n.indexOf("{",s);if(o<0)return null;let a=0;for(let c=o;c<n.length;c++){const l=n[c];if(l==="{")a++;else if(l==="}"&&(a--,a===0))return{openBraceIndex:o,closeBraceIndex:c}}return null}function qm(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function ji(n){n.map(e=>Xm(e))}function Xm(n){if(n.instance)return;ji(n.dependencies||[]);const{propTypes:e={},deprecations:t=[],inject:i={}}=n,r={normalizedInjections:Wm(i),parsedDeprecations:Zm(t)};e&&(r.propValidators=Um(e)),n.instance=r;let s={};e&&(s=Object.entries(e).reduce((o,[a,c])=>{const l=c==null?void 0:c.value;return l&&(o[a]=l),o},{})),n.defaultUniforms={...n.defaultUniforms,...s}}function Bf(n,e,t){var i;(i=n.deprecations)==null||i.forEach(r=>{var s;(s=r.regex)!=null&&s.test(e)&&(r.deprecated?t.deprecated(r.old,r.new)():t.removed(r.old,r.new)())})}function Zm(n){return n.forEach(e=>{switch(e.type){case"function":e.regex=new RegExp(`\\b${e.old}\\(`);break;default:e.regex=new RegExp(`${e.type} ${e.old};`)}}),n}function Wi(n){ji(n);const e={},t={};Of({modules:n,level:0,moduleMap:e,moduleDepth:t});const i=Object.keys(t).sort((r,s)=>t[s]-t[r]).map(r=>e[r]);return ji(i),i}function Of(n){const{modules:e,level:t,moduleMap:i,moduleDepth:r}=n;if(t>=5)throw new Error("Possible loop in shader dependency graph");for(const s of e)i[s.name]=s,(r[s.name]===void 0||r[s.name]<t)&&(r[s.name]=t);for(const s of e)s.dependencies&&Of({modules:s.dependencies,level:t+1,moduleMap:i,moduleDepth:r})}const S=new Yn({id:"luma.gl"}),kf={id:null,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1,featureLevel:void 0,optionalFeatures:[],xrCompatible:!1,createCanvasContext:void 0,webgl:{},onError:(n,e)=>{},onResize:(n,e)=>{const[t,i]=n.getDevicePixelSize();S.log(1,`${n} resized => ${t}x${i}px`)()},onPositionChange:(n,e)=>{const[t,i]=n.getPosition();S.log(1,`${n} repositioned => ${t},${i}`)()},onVisibilityChange:n=>S.log(1,`${n} Visibility changed ${n.isVisible}`)(),onDevicePixelRatioChange:(n,e)=>S.log(1,`${n} DPR changed ${e.oldRatio} => ${n.devicePixelRatio}`)(),debug:Qm(),debugGPUTime:!1,debugShaders:S.get("debug-shaders")||void 0,debugFramebuffers:!!S.get("debug-framebuffers"),debugFactories:!!S.get("debug-factories"),debugWebGL:!!S.get("debug-webgl"),debugSpectorJS:void 0,debugSpectorJSUrl:void 0,_reuseDevices:!1,_cacheShaders:!0,_destroyShaders:!1,_cachePipelines:!0,_sharePipelines:!0,_destroyPipelines:!1,_initializeFeatures:!0,_disabledFeatures:{"compilation-status-async-webgl":!0},_handle:void 0};function Km(n,e){return n!=null?!!n:e!==void 0?e!=="production":!1}function Qm(){return Km(S.get("debug"),Jm())}function Jm(){const n=globalThis.process;if(n!=null&&n.env)return n.env.NODE_ENV}const e_="GPU Time and Memory",t_=["Adapter","GPU","GPU Type","GPU Backend","Frame Rate","CPU Time","GPU Time","GPU Memory","Buffer Memory","Texture Memory","External Buffer Memory","External Texture Memory","Swap Chain Texture"],Bc=new WeakMap,Oc=new WeakMap;class n_{constructor(){h(this,"stats",new Map)}getStats(e){return this.get(e)}get(e){this.stats.has(e)||this.stats.set(e,new Rr({id:e}));const t=this.stats.get(e);return e===e_&&i_(t,t_),t}}const Df=new n_;function i_(n,e){const t=n.stats;let i=!1;for(const c of e)t[c]||(n.get(c),i=!0);const r=Object.keys(t).length,s=Bc.get(n);if(!i&&(s==null?void 0:s.orderedStatNames)===e&&s.statCount===r)return;const o={};let a=Oc.get(e);a||(a=new Set(e),Oc.set(e,a));for(const c of e)t[c]&&(o[c]=t[c]);for(const[c,l]of Object.entries(t))a.has(c)||(o[c]=l);for(const c of Object.keys(t))delete t[c];Object.assign(t,o),Bc.set(n,{orderedStatNames:e,statCount:r})}const r_="set luma.log.level=1 (or higher) to trace rendering",kc="No matching device found. Ensure `@luma.gl/webgl` and/or `@luma.gl/webgpu` modules are imported.",Ln=class Ln{constructor(){h(this,"stats",Df);h(this,"log",S);h(this,"VERSION","9.4.3");h(this,"spector");h(this,"preregisteredAdapters",new Map);if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw S.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),S.error("'yarn why @luma.gl/core' can help identify the source of the conflict")(),new Error("luma.gl - multiple versions detected: see console log");S.error("This version of luma.gl has already been initialized")()}S.log(1,`${this.VERSION} - ${r_}`)(),globalThis.luma=this}async createDevice(e={}){const t={...Ln.defaultProps,...e},i=this.selectAdapter(t.type,t.adapters);if(!i)throw new Error(kc);return t.waitForPageLoad&&await i.pageLoaded,await i.create(t)}async attachDevice(e,t){var s;const i=this._getTypeFromHandle(e,t.adapters),r=i&&this.selectAdapter(i,t.adapters);if(!r)throw new Error(kc);return await((s=r==null?void 0:r.attach)==null?void 0:s.call(r,e,t))}registerAdapters(e){for(const t of e)this.preregisteredAdapters.set(t.type,t)}getSupportedAdapters(e=[]){const t=this._getAdapterMap(e);return Array.from(t).map(([,i])=>i).filter(i=>{var r;return(r=i.isSupported)==null?void 0:r.call(i)}).map(i=>i.type)}getBestAvailableAdapterType(e=[]){var r,s;const t=["webgpu","webgl","null"],i=this._getAdapterMap(e);for(const o of t)if((s=(r=i.get(o))==null?void 0:r.isSupported)!=null&&s.call(r))return o;return null}selectAdapter(e,t=[]){let i=e;e==="best-available"&&(i=this.getBestAvailableAdapterType(t));const r=this._getAdapterMap(t);return i&&r.get(i)||null}enforceWebGL2(e=!0,t=[]){var s;const r=this._getAdapterMap(t).get("webgl");r||S.warn("enforceWebGL2: webgl adapter not found")(),(s=r==null?void 0:r.enforceWebGL2)==null||s.call(r,e)}setDefaultDeviceProps(e){Object.assign(Ln.defaultProps,e)}_getAdapterMap(e=[]){const t=new Map(this.preregisteredAdapters);for(const i of e)t.set(i.type,i);return t}_getTypeFromHandle(e,t=[]){return e instanceof WebGL2RenderingContext?"webgl":typeof GPUDevice<"u"&&e instanceof GPUDevice||e!=null&&e.queue?"webgpu":e===null?"null":(e instanceof WebGLRenderingContext?S.warn("WebGL1 is not supported",e)():S.warn("Unknown handle type",e)(),null)}};h(Ln,"defaultProps",{...kf,type:"best-available",adapters:void 0,waitForPageLoad:!0});let ho=Ln;const go=new ho;class s_{get pageLoaded(){return c_()}}const o_=Zt()&&typeof document<"u",a_=()=>o_&&document.readyState==="complete";let ai=null;function c_(){return ai||(a_()||typeof window>"u"?ai=Promise.resolve():ai=new Promise(n=>window.addEventListener("load",()=>n()))),ai}const is={};function Zn(n="id"){is[n]=is[n]||1;const e=is[n]++;return`${n}-${e}`}const l_="cpu-hotspot-profiler",Dc="GPU Resource Counts",Fc="Resource Counts",Nc="GPU Time and Memory",u_=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],f_=["Resources","Buffers","Textures","Samplers","TextureViews","Framebuffers","QuerySets","Shaders","RenderPipelines","SharedRenderPipelines","ComputePipelines","PipelineLayouts","VertexArrays","RenderPasss","RenderBundleEncoders","RenderBundles","ComputePasss","CommandEncoders","CommandBuffers"],h_=u_.flatMap(n=>[`${n} Created`,`${n} Active`]),d_=f_.flatMap(n=>[`${n} Created`,`${n} Active`]),$c=new WeakMap,Uc=new WeakMap;var Js;let D=(Js=class{constructor(e,t,i){h(this,"id");h(this,"props");h(this,"userData",{});h(this,"_device");h(this,"destroyed",!1);h(this,"allocatedBytes",0);h(this,"allocatedBytesName",null);h(this,"_attachedResources",new Set);if(!e)throw new Error("no device");this._device=e,this.props=g_(t,i);const r=this.props.id!=="undefined"?this.props.id:Zn(this[Symbol.toStringTag]);this.props.id=r,this.id=r,this.userData=this.props.userData||{},this.addStats()}toString(){return`${this[Symbol.toStringTag]||this.constructor.name}:"${this.id}"`}toJSON(){return this.toString()}get ownsHandle(){return(this.props.handle===void 0||this.props.handle===null)&&!this.isHandleBorrowed}get isHandleBorrowed(){return!!this.props._isHandleBorrowed}destroy(){this.destroyed||this.destroyResource()}delete(){return this.destroy(),this}getProps(){return this.props}attachResource(e){this._attachedResources.add(e)}detachResource(e){this._attachedResources.delete(e)}destroyAttachedResource(e){this._attachedResources.delete(e)&&e.destroy()}destroyAttachedResources(){for(const e of this._attachedResources)e.destroy();this._attachedResources=new Set}destroyResource(){this.destroyed||(this.destroyAttachedResources(),this.removeStats(),this.destroyed=!0)}removeStats(){const e=dn(this._device),t=e?ze():0,i=[this._device.statsManager.getStats(Dc),this._device.statsManager.getStats(Fc)],r=Gc(this._device);for(const o of i)zc(o,r);const s=this.getStatsName();for(const o of i)o.get("Resources Active").decrementCount(),o.get(`${s}s Active`).decrementCount();e&&(e.statsBookkeepingCalls=(e.statsBookkeepingCalls||0)+1,e.statsBookkeepingTimeMs=(e.statsBookkeepingTimeMs||0)+(ze()-t))}trackAllocatedMemory(e,t=this.getStatsName()){const i=dn(this._device),r=i?ze():0,s=this._device.statsManager.getStats(Nc);this.allocatedBytes>0&&this.allocatedBytesName&&(s.get("GPU Memory").subtractCount(this.allocatedBytes),s.get(`${this.allocatedBytesName} Memory`).subtractCount(this.allocatedBytes)),s.get("GPU Memory").addCount(e),s.get(`${t} Memory`).addCount(e),i&&(i.statsBookkeepingCalls=(i.statsBookkeepingCalls||0)+1,i.statsBookkeepingTimeMs=(i.statsBookkeepingTimeMs||0)+(ze()-r)),this.allocatedBytes=e,this.allocatedBytesName=t}trackReferencedMemory(e,t=this.getStatsName()){this.trackAllocatedMemory(e,`External ${t}`)}trackDeallocatedMemory(e=this.getStatsName()){if(this.allocatedBytes===0){this.allocatedBytesName=null;return}const t=dn(this._device),i=t?ze():0,r=this._device.statsManager.getStats(Nc);r.get("GPU Memory").subtractCount(this.allocatedBytes),r.get(`${this.allocatedBytesName||e} Memory`).subtractCount(this.allocatedBytes),t&&(t.statsBookkeepingCalls=(t.statsBookkeepingCalls||0)+1,t.statsBookkeepingTimeMs=(t.statsBookkeepingTimeMs||0)+(ze()-i)),this.allocatedBytes=0,this.allocatedBytesName=null}trackDeallocatedReferencedMemory(e=this.getStatsName()){this.trackDeallocatedMemory(`Referenced ${e}`)}addStats(){const e=this.getStatsName(),t=dn(this._device),i=t?ze():0,r=[this._device.statsManager.getStats(Dc),this._device.statsManager.getStats(Fc)],s=Gc(this._device);for(const o of r)zc(o,s);for(const o of r)o.get("Resources Created").incrementCount(),o.get("Resources Active").incrementCount(),o.get(`${e}s Created`).incrementCount(),o.get(`${e}s Active`).incrementCount();t&&(t.statsBookkeepingCalls=(t.statsBookkeepingCalls||0)+1,t.statsBookkeepingTimeMs=(t.statsBookkeepingTimeMs||0)+(ze()-i)),p_(this._device,e)}getStatsName(){return m_(this)}},h(Js,"defaultProps",{id:"undefined",handle:void 0,_isHandleBorrowed:!1,userData:void 0}),Js);function g_(n,e){const t={...e};for(const i in n)n[i]!==void 0&&(t[i]=n[i]);return t}function zc(n,e){const t=n.stats;let i=!1;for(const c of e)t[c]||(n.get(c),i=!0);const r=Object.keys(t).length,s=$c.get(n);if(!i&&(s==null?void 0:s.orderedStatNames)===e&&s.statCount===r)return;const o={};let a=Uc.get(e);a||(a=new Set(e),Uc.set(e,a));for(const c of e)t[c]&&(o[c]=t[c]);for(const[c,l]of Object.entries(t))a.has(c)||(o[c]=l);for(const c of Object.keys(t))delete t[c];Object.assign(t,o),$c.set(n,{orderedStatNames:e,statCount:r})}function Gc(n){return n.type==="webgl"?d_:h_}function dn(n){const e=n.userData[l_];return e!=null&&e.enabled?e:null}function ze(){var n,e;return((e=(n=globalThis.performance)==null?void 0:n.now)==null?void 0:e.call(n))??Date.now()}function p_(n,e){const t=dn(n);if(!(!t||!t.activeDefaultFramebufferAcquireDepth))switch(t.transientCanvasResourceCreates=(t.transientCanvasResourceCreates||0)+1,e){case"Texture":t.transientCanvasTextureCreates=(t.transientCanvasTextureCreates||0)+1;break;case"TextureView":t.transientCanvasTextureViewCreates=(t.transientCanvasTextureViewCreates||0)+1;break;case"Sampler":t.transientCanvasSamplerCreates=(t.transientCanvasSamplerCreates||0)+1;break;case"Framebuffer":t.transientCanvasFramebufferCreates=(t.transientCanvasFramebufferCreates||0)+1;break}}function m_(n){let e=Object.getPrototypeOf(n);for(;e;){const t=Object.getPrototypeOf(e);if(!t||t===D.prototype)return __(e)||n[Symbol.toStringTag]||n.constructor.name;e=t}return n[Symbol.toStringTag]||n.constructor.name}function __(n){const e=Object.getOwnPropertyDescriptor(n,Symbol.toStringTag);return typeof(e==null?void 0:e.get)=="function"?e.get.call(n):typeof(e==null?void 0:e.value)=="string"?e.value:null}const Q=class Q extends D{constructor(t,i){const r={...i};(i.usage||0)&Q.INDEX&&!i.indexType&&(i.data instanceof Uint32Array?r.indexType="uint32":i.data instanceof Uint16Array?r.indexType="uint16":i.data instanceof Uint8Array&&(r.indexType="uint8")),delete r.data;super(t,r,Q.defaultProps);h(this,"usage");h(this,"indexType");h(this,"updateTimestamp");h(this,"debugData",new ArrayBuffer(0));this.usage=r.usage||0,this.indexType=r.indexType,this.updateTimestamp=t.incrementTimestamp()}get[Symbol.toStringTag](){return"Buffer"}clone(t){return this.device.createBuffer({...this.props,...t})}_setDebugData(t,i,r){if(!this.device.props.debug)return;let s=null,o;ArrayBuffer.isView(t)?(s=t,o=t.buffer):o=t;const a=Math.min(t?t.byteLength:r,Q.DEBUG_DATA_MAX_LENGTH);if(o===null)this.debugData=new ArrayBuffer(a);else{const c=Math.min((s==null?void 0:s.byteOffset)||0,o.byteLength),l=Math.max(0,o.byteLength-c),u=Math.min(a,l);this.debugData=new Uint8Array(o,c,u).slice().buffer}}};h(Q,"INDEX",16),h(Q,"VERTEX",32),h(Q,"UNIFORM",64),h(Q,"STORAGE",128),h(Q,"INDIRECT",256),h(Q,"QUERY_RESOLVE",512),h(Q,"MAP_READ",1),h(Q,"MAP_WRITE",2),h(Q,"COPY_SRC",4),h(Q,"COPY_DST",8),h(Q,"DEBUG_DATA_MAX_LENGTH",32),h(Q,"defaultProps",{...D.defaultProps,handle:void 0,usage:0,byteLength:0,byteOffset:0,data:null,indexType:"uint16",onMapped:void 0});let k=Q;const po=globalThis.Float16Array;function b_(){return po??Uint16Array}function y_(n){return!!(po&&n===po)}function w_(n){const e=n.includes("norm"),t=!e&&!n.startsWith("float"),i=n.startsWith("s"),r=ya[n],[s,o,a]=r||["uint8 ","i32",1];return{signedType:s,primitiveType:o,byteLength:a,normalized:e,integer:t,signed:i}}function v_(n){const e=n;switch(e){case"uint8":return"unorm8";case"sint8":return"snorm8";case"uint16":return"unorm16";case"sint16":return"snorm16";default:return e}}function Me(n,e){switch(e){case 1:return n;case 2:return n+n%2;default:return n+(4-n%4)%4}}function Ff(n){const e=ArrayBuffer.isView(n)?n.constructor:n;if(y_(e))return"float16";if(e===Uint8ClampedArray)return"uint8";const t=Object.values(ya).find(i=>e===i[4]);if(!t)throw new Error(e.name);return t[0]}function x_(n){return Ff(n)}function bn(n){if(n==="float16")return b_();const e=ya[n];if(!e)throw new Error(n);const[,,,,t]=e;return t}function ba(n){return bn(n)}const ya={uint8:["uint8","u32",1,!1,Uint8Array],sint8:["sint8","i32",1,!1,Int8Array],unorm8:["uint8","f32",1,!0,Uint8Array],snorm8:["sint8","f32",1,!0,Int8Array],uint16:["uint16","u32",2,!1,Uint16Array],sint16:["sint16","i32",2,!1,Int16Array],unorm16:["uint16","u32",2,!0,Uint16Array],snorm16:["sint16","i32",2,!0,Int16Array],float16:["float16","f16",2,!1,Uint16Array],float32:["float32","f32",4,!1,Float32Array],uint32:["uint32","u32",4,!1,Uint32Array],sint32:["sint32","i32",4,!1,Int32Array]};class E_{getDataTypeInfo(e){return w_(e)}getNormalizedDataType(e){return v_(e)}alignTo(e,t){return Me(e,t)}getDataType(e){return x_(e)}getTypedArrayConstructor(e){return ba(e)}}const Oe=new E_;class S_{getVertexFormatInfo(e){if(e==="unorm10-10-10-2")return{type:"unorm8",components:4,byteLength:4,integer:!1,signed:!1,normalized:!0};let t=e==="unorm8x4-bgra"?"unorm8x4":e,i;t.endsWith("-webgl")&&(t=t.slice(0,-6),i=!0);const r=t.split("x");if(r.length>2)throw new Error(`Unsupported vertex format: ${e}`);const[s,o]=r,a=s,c=T_(e,o),l=P_(e,a);let u;try{u=i?A_(e,a,c):this.makeVertexFormat(l.signedType,c,l.normalized)}catch{throw new Error(`Unsupported vertex format: ${e}`)}if(u!==(i?e:t))throw new Error(`Unsupported vertex format: ${e}`);const f={type:a,components:c,byteLength:l.byteLength*c,integer:l.integer,signed:l.signed,normalized:l.normalized};return i&&(f.webglOnly=!0),f}makeVertexFormat(e,t,i){const r=i?Oe.getNormalizedDataType(e):e;switch(r){case"unorm8":return t===1?"unorm8":t===3?"unorm8x3-webgl":`${r}x${t}`;case"snorm8":return t===1?"snorm8":t===3?"snorm8x3-webgl":`${r}x${t}`;case"uint8":case"sint8":if(t===3)throw new Error(`size: ${t}`);return t===1?r:`${r}x${t}`;case"uint16":return t===1?"uint16":t===3?"uint16x3-webgl":`${r}x${t}`;case"sint16":return t===1?"sint16":t===3?"sint16x3-webgl":`${r}x${t}`;case"unorm16":return t===1?"unorm16":t===3?"unorm16x3-webgl":`${r}x${t}`;case"snorm16":return t===1?"snorm16":t===3?"snorm16x3-webgl":`${r}x${t}`;case"float16":if(t===3)throw new Error(`size: ${t}`);return t===1?r:`${r}x${t}`;default:return t===1?r:`${r}x${t}`}}getVertexFormatFromAttribute(e,t,i){if(!t||t>4)throw new Error(`size ${t}`);const r=t,s=Oe.getDataType(e);return this.makeVertexFormat(s,r,i)}getCompatibleVertexFormat(e){let t;switch(e.primitiveType){case"f32":t="float32";break;case"i32":t="sint32";break;case"u32":t="uint32";break;case"f16":return e.components<=2?"float16x2":"float16x4"}return e.components===1?t:`${t}x${e.components}`}}const te=new S_;function P_(n,e){try{return Oe.getDataTypeInfo(e)}catch{throw new Error(`Unsupported vertex format: ${n}`)}}function T_(n,e){if(!e)return 1;const t=Number(e);if(t===2||t===3||t===4)return t;throw new Error(`Unsupported vertex format: ${n}`)}function A_(n,e,t){if(t!==3)throw new Error(`Unsupported vertex format: ${n}`);switch(e){case"uint8":case"sint8":case"unorm8":case"snorm8":case"uint16":case"sint16":case"unorm16":case"snorm16":return`${e}x3-webgl`;default:throw new Error(`Unsupported vertex format: ${n}`)}}const ee="texture-compression-bc",N="texture-compression-astc",Ee="texture-compression-etc2",L_="texture-compression-etc1-webgl",ci="texture-compression-pvrtc-webgl",rs="texture-compression-atc-webgl",li="float32-renderable-webgl",ss="float16-renderable-webgl",C_="rgb9e5ufloat-renderable-webgl",os="snorm8-renderable-webgl",Ge="norm16-webgl",as="norm16-renderable-webgl",cs="snorm16-renderable-webgl",ui="float32-filterable",Vc="float16-filterable-webgl",Kn=1,Qn=2,wa=4,va=8,Jt=16,Nr=5,Nf=10,X=Kn|Qn,fi=Kn|wa,Ne=Kn|Qn|wa|va,Se=Kn|Qn|Jt,M_=Kn|wa|Jt,mo=Ne|Jt,jc=(Qn|va|Jt)<<Nr,I_=(Qn|va)<<Nr,ne=Jt<<Nr,Tt=mo<<Nr,R_=Ne<<Nf,ls=Jt<<Nf;function xa(n){const e=$f[n];if(!e)throw new Error(`Unsupported texture format ${n}`);return e}function B_(){return $f}const O_={r8unorm:{webgpu:Ne|ne},rg8unorm:{webgpu:Ne|ne},"rgb8unorm-webgl":{},rgba8unorm:{webgpu:mo},"rgba8unorm-srgb":{webgpu:Ne},r8snorm:{render:os,webgpu:fi|jc},rg8snorm:{render:os,webgpu:fi|jc},"rgb8snorm-webgl":{},rgba8snorm:{render:os,webgpu:M_|I_},r8uint:{webgpu:X|ne},rg8uint:{webgpu:X|ne},rgba8uint:{webgpu:Se},r8sint:{webgpu:X|ne},rg8sint:{webgpu:X|ne},rgba8sint:{webgpu:Se},bgra8unorm:{webgpu:Ne},"bgra8unorm-srgb":{webgpu:R_},r16unorm:{f:Ge,render:as,webgpu:Tt},rg16unorm:{f:Ge,render:as,webgpu:Tt},"rgb16unorm-webgl":{f:Ge,render:!1},rgba16unorm:{f:Ge,render:as,webgpu:Tt},r16snorm:{f:Ge,render:cs,webgpu:Tt},rg16snorm:{f:Ge,render:cs,webgpu:Tt},"rgb16snorm-webgl":{f:Ge,render:!1},rgba16snorm:{f:Ge,render:cs,webgpu:Tt},r16uint:{webgpu:X|ne},rg16uint:{webgpu:X|ne},rgba16uint:{webgpu:Se},r16sint:{webgpu:X|ne},rg16sint:{webgpu:X|ne},rgba16sint:{webgpu:Se},r16float:{render:ss,filter:"float16-filterable-webgl",webgpu:Ne|ne},rg16float:{render:ss,filter:Vc,webgpu:Ne|ne},rgba16float:{render:ss,filter:Vc,webgpu:mo},r32uint:{webgpu:Se},rg32uint:{webgpu:X|ls},rgba32uint:{webgpu:Se},r32sint:{webgpu:Se},rg32sint:{webgpu:X|ls},rgba32sint:{webgpu:Se},r32float:{render:li,filter:ui,webgpu:Se},rg32float:{render:!1,filter:ui,webgpu:X|ls},"rgb32float-webgl":{render:li,filter:ui},rgba32float:{render:li,filter:ui,webgpu:Se},"rgba4unorm-webgl":{channels:"rgba",bitsPerChannel:[4,4,4,4],packed:!0},"rgb565unorm-webgl":{channels:"rgb",bitsPerChannel:[5,6,5,0],packed:!0},"rgb5a1unorm-webgl":{channels:"rgba",bitsPerChannel:[5,5,5,1],packed:!0},rgb9e5ufloat:{channels:"rgb",packed:!0,render:C_,webgpu:fi},rg11b10ufloat:{channels:"rgb",bitsPerChannel:[11,11,10,0],packed:!0,p:1,render:li,webgpu:fi|ne},rgb10a2unorm:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:Ne|ne},rgb10a2uint:{channels:"rgba",bitsPerChannel:[10,10,10,2],packed:!0,p:1,webgpu:X|ne},stencil8:{attachment:"stencil",bitsPerChannel:[8,0,0,0],dataType:"uint8",webgpu:X},depth16unorm:{attachment:"depth",bitsPerChannel:[16,0,0,0],dataType:"uint16",webgpu:X},depth24plus:{attachment:"depth",bitsPerChannel:[24,0,0,0],dataType:"uint32",webgpu:X},depth32float:{attachment:"depth",bitsPerChannel:[32,0,0,0],dataType:"float32",webgpu:X},"depth24plus-stencil8":{attachment:"depth-stencil",bitsPerChannel:[24,8,0,0],packed:!0,webgpu:X},"depth32float-stencil8":{attachment:"depth-stencil",bitsPerChannel:[32,8,0,0],packed:!0,f:"depth32float-stencil8",webgpu:X}},k_={"bc1-rgb-unorm-webgl":{f:ee},"bc1-rgb-unorm-srgb-webgl":{f:ee},"bc1-rgba-unorm":{f:ee},"bc1-rgba-unorm-srgb":{f:ee},"bc2-rgba-unorm":{f:ee},"bc2-rgba-unorm-srgb":{f:ee},"bc3-rgba-unorm":{f:ee},"bc3-rgba-unorm-srgb":{f:ee},"bc4-r-unorm":{f:ee},"bc4-r-snorm":{f:ee},"bc5-rg-unorm":{f:ee},"bc5-rg-snorm":{f:ee},"bc6h-rgb-ufloat":{f:ee},"bc6h-rgb-float":{f:ee},"bc7-rgba-unorm":{f:ee},"bc7-rgba-unorm-srgb":{f:ee},"etc2-rgb8unorm":{f:Ee},"etc2-rgb8unorm-srgb":{f:Ee},"etc2-rgb8a1unorm":{f:Ee},"etc2-rgb8a1unorm-srgb":{f:Ee},"etc2-rgba8unorm":{f:Ee},"etc2-rgba8unorm-srgb":{f:Ee},"eac-r11unorm":{f:Ee},"eac-r11snorm":{f:Ee},"eac-rg11unorm":{f:Ee},"eac-rg11snorm":{f:Ee},"astc-4x4-unorm":{f:N},"astc-4x4-unorm-srgb":{f:N},"astc-5x4-unorm":{f:N},"astc-5x4-unorm-srgb":{f:N},"astc-5x5-unorm":{f:N},"astc-5x5-unorm-srgb":{f:N},"astc-6x5-unorm":{f:N},"astc-6x5-unorm-srgb":{f:N},"astc-6x6-unorm":{f:N},"astc-6x6-unorm-srgb":{f:N},"astc-8x5-unorm":{f:N},"astc-8x5-unorm-srgb":{f:N},"astc-8x6-unorm":{f:N},"astc-8x6-unorm-srgb":{f:N},"astc-8x8-unorm":{f:N},"astc-8x8-unorm-srgb":{f:N},"astc-10x5-unorm":{f:N},"astc-10x5-unorm-srgb":{f:N},"astc-10x6-unorm":{f:N},"astc-10x6-unorm-srgb":{f:N},"astc-10x8-unorm":{f:N},"astc-10x8-unorm-srgb":{f:N},"astc-10x10-unorm":{f:N},"astc-10x10-unorm-srgb":{f:N},"astc-12x10-unorm":{f:N},"astc-12x10-unorm-srgb":{f:N},"astc-12x12-unorm":{f:N},"astc-12x12-unorm-srgb":{f:N},"pvrtc-rgb4unorm-webgl":{f:ci},"pvrtc-rgba4unorm-webgl":{f:ci},"pvrtc-rgb2unorm-webgl":{f:ci},"pvrtc-rgba2unorm-webgl":{f:ci},"etc1-rbg-unorm-webgl":{f:L_},"atc-rgb-unorm-webgl":{f:rs},"atc-rgba-unorm-webgl":{f:rs},"atc-rgbai-unorm-webgl":{f:rs}},$f={...O_,...k_},D_=/^(r|rg|rgb|rgba|bgra)([0-9]*)([a-z]*)(-srgb)?(-webgl)?$/,F_=["rgb","rgba","bgra"],N_=["depth","stencil"],$_=5,U_=["bc1","bc2","bc3","bc4","bc5","bc6","bc7","etc1","etc2","eac","atc","astc","pvrtc"];class z_{isColor(e){return F_.some(t=>e.startsWith(t))}isDepthStencil(e){return N_.some(t=>e.startsWith(t))}isCompressed(e){return U_.some(t=>e.startsWith(t))}getInfo(e){return Uf(e)}getCapabilities(e){return V_(e)}getWebGPUCapabilities(e){const t=xa(e);return t.webgpu!==void 0?t.webgpu:this.isCompressed(e)&&!e.endsWith("-webgl")?$_:0}computeMemoryLayout(e){return G_(e)}}const ye=new z_;function G_({format:n,width:e,height:t,depth:i,byteAlignment:r}){const s=ye.getInfo(n),{bytesPerPixel:o,bytesPerBlock:a=o,blockWidth:c=1,blockHeight:l=1,compressed:u=!1}=s,f=u?Math.ceil(e/c):e,d=u?Math.ceil(t/l):t,g=f*a,p=Math.ceil(g/r)*r,m=d,_=p*m*i;return{bytesPerPixel:o,bytesPerRow:p,rowsPerImage:m,depthOrArrayLayers:i,bytesPerImage:p*m,byteLength:_}}function V_(n){const e=xa(n),t={format:n,create:e.f??!0,render:e.render??!0,filter:e.filter??!0,blend:e.blend??!0,store:e.store??!0},i=Uf(n),r=n.startsWith("depth")||n.startsWith("stencil"),s=i==null?void 0:i.signed,o=i==null?void 0:i.integer,a=i==null?void 0:i.webgl,c=!!(i!=null&&i.compressed);return t.render&&(t.render=!r&&!c),t.filter&&(t.filter=!r&&!s&&!o&&!a),t}function Uf(n){let e=j_(n);if(ye.isCompressed(n)){e.channels="rgb",e.components=3,e.bytesPerPixel=1,e.srgb=!1,e.compressed=!0,e.bytesPerBlock=H_(n);const i=W_(n);i&&(e.blockWidth=i.blockWidth,e.blockHeight=i.blockHeight)}const t=e.packed?null:D_.exec(n);if(t){const[,i,r,s,o,a]=t,c=`${s}${r}`,l=Oe.getDataTypeInfo(c),u=l.byteLength*8,f=(i==null?void 0:i.length)??1,d=[u,f>=2?u:0,f>=3?u:0,f>=4?u:0];e={format:n,attachment:e.attachment,dataType:l.signedType,components:f,channels:i,integer:l.integer,signed:l.signed,normalized:l.normalized,bitsPerChannel:d,bytesPerPixel:l.byteLength*f,packed:e.packed,srgb:e.srgb},a==="-webgl"&&(e.webgl=!0),o==="-srgb"&&(e.srgb=!0)}return n.endsWith("-webgl")&&(e.webgl=!0),n.endsWith("-srgb")&&(e.srgb=!0),e}function j_(n){var s;const e={...xa(n)},t=e.bytesPerPixel||1,i=e.bitsPerChannel||[8,8,8,8];return delete e.bitsPerChannel,delete e.bytesPerPixel,delete e.f,delete e.render,delete e.filter,delete e.blend,delete e.store,delete e.webgpu,{...e,format:n,attachment:e.attachment||"color",channels:e.channels||"r",components:e.components||((s=e.channels)==null?void 0:s.length)||1,bytesPerPixel:t,bitsPerChannel:i,dataType:e.dataType||"uint8",srgb:e.srgb??!1,packed:e.packed??!1,webgl:e.webgl??!1,integer:e.integer??!1,signed:e.signed??!1,normalized:e.normalized??!1,compressed:e.compressed??!1}}function W_(n){const t=/.*-(\d+)x(\d+)-.*/.exec(n);if(t){const[,i,r]=t;return{blockWidth:Number(i),blockHeight:Number(r)}}return n.startsWith("bc")||n.startsWith("etc1")||n.startsWith("etc2")||n.startsWith("eac")||n.startsWith("atc")?{blockWidth:4,blockHeight:4}:n.startsWith("pvrtc-rgb4")||n.startsWith("pvrtc-rgba4")?{blockWidth:4,blockHeight:4}:n.startsWith("pvrtc-rgb2")||n.startsWith("pvrtc-rgba2")?{blockWidth:8,blockHeight:4}:null}function H_(n){return n.startsWith("bc1")||n.startsWith("bc4")||n.startsWith("etc1")||n.startsWith("etc2-rgb8")||n.startsWith("etc2-rgb8a1")||n.startsWith("eac-r11")||n==="atc-rgb-unorm-webgl"?8:n.startsWith("bc2")||n.startsWith("bc3")||n.startsWith("bc5")||n.startsWith("bc6h")||n.startsWith("bc7")||n.startsWith("etc2-rgba8")||n.startsWith("eac-rg11")||n.startsWith("astc")||n==="atc-rgba-unorm-webgl"||n==="atc-rgbai-unorm-webgl"?16:n.startsWith("pvrtc")?8:16}function Y_(n){return typeof ImageData<"u"&&n instanceof ImageData||typeof ImageBitmap<"u"&&n instanceof ImageBitmap||typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement||typeof VideoFrame<"u"&&n instanceof VideoFrame||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas}function q_(n){if(typeof ImageData<"u"&&n instanceof ImageData||typeof ImageBitmap<"u"&&n instanceof ImageBitmap||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas)return{width:n.width,height:n.height};if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement)return{width:n.naturalWidth,height:n.naturalHeight};if(typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement)return{width:n.videoWidth,height:n.videoHeight};if(typeof VideoFrame<"u"&&n instanceof VideoFrame)return{width:n.displayWidth,height:n.displayHeight};throw new Error("Unknown image type")}class X_{}function Z_(n,e){const t=_o(n),i=e.map(_o).filter(r=>r!==void 0);return[t,...i].filter(r=>r!==void 0)}function _o(n){var e;if(n!==void 0){if(n===null||typeof n=="string"||typeof n=="number"||typeof n=="boolean")return n;if(n instanceof Error)return n.message;if(Array.isArray(n))return n.map(_o);if(typeof n=="object"){if(K_(n)){const t=String(n);if(t!=="[object Object]")return t}return Q_(n)?J_(n):((e=n.constructor)==null?void 0:e.name)||"Object"}return String(n)}}function K_(n){return"toString"in n&&typeof n.toString=="function"&&n.toString!==Object.prototype.toString}function Q_(n){return"message"in n&&"type"in n}function J_(n){const e=typeof n.type=="string"?n.type:"message",t=typeof n.message=="string"?n.message:"",i=typeof n.lineNum=="number"?n.lineNum:null,r=typeof n.linePos=="number"?n.linePos:null,s=i!==null&&r!==null?` @ ${i}:${r}`:i!==null?` @ ${i}`:"";return`${e}${s}: ${t}`.trim()}class eb{constructor(e=[],t){h(this,"features");h(this,"disabledFeatures");this.features=new Set(e),this.disabledFeatures=t||{}}*[Symbol.iterator](){yield*this.features}has(e){var t;return!((t=this.disabledFeatures)!=null&&t[e])&&this.features.has(e)}}function tb(){if(typeof HTMLCanvasElement>"u")return!1;const n=HTMLCanvasElement.prototype;return"layoutSubtree"in n&&typeof n.requestPaint=="function"}const mr=class mr{constructor(e){h(this,"id");h(this,"props");h(this,"userData",{});h(this,"statsManager",Df);h(this,"_factories",{});h(this,"timestamp",0);h(this,"_reused",!1);h(this,"_moduleData",{});h(this,"wgslLanguageFeatures",new Set);h(this,"_textureCaps",{});h(this,"_debugGPUTimeQuery",null);this.props={...mr.defaultProps,...e},this.id=this.props.id||Zn(this[Symbol.toStringTag].toLowerCase())}get[Symbol.toStringTag](){return"Device"}toString(){return`Device(${this.id})`}toJSON(){return this.toString()}getVertexFormatInfo(e){return te.getVertexFormatInfo(e)}isVertexFormatSupported(e){return!0}getTextureFormatInfo(e){return ye.getInfo(e)}getTextureFormatCapabilities(e){let t=this._textureCaps[e];if(!t){const i=this._getDeviceTextureFormatCapabilities(e);t=this._getDeviceSpecificTextureFormatCapabilities(i),this._textureCaps[e]=t}return t}getMipLevelCount(e,t,i=1){const r=Math.max(e,t,i);return 1+Math.floor(Math.log2(r))}isExternalImage(e){return Y_(e)}getExternalImageSize(e){return q_(e)}isTextureFormatSupported(e){return this.getTextureFormatCapabilities(e).create}isTextureFormatFilterable(e){return this.getTextureFormatCapabilities(e).filter}isTextureFormatRenderable(e){return this.getTextureFormatCapabilities(e).render}isTextureFormatCompressed(e){return ye.isCompressed(e)}getSupportedCompressedTextureFormats(){const e=[];for(const t of Object.keys(B_()))this.isTextureFormatCompressed(t)&&this.isTextureFormatSupported(t)&&e.push(t);return e}pushDebugGroup(e){this.commandEncoder.pushDebugGroup(e)}popDebugGroup(){var e;(e=this.commandEncoder)==null||e.popDebugGroup()}insertDebugMarker(e){var t;(t=this.commandEncoder)==null||t.insertDebugMarker(e)}loseDevice(){return!1}incrementTimestamp(){return this.timestamp++}reportError(e,t,...i){if(!this.props.onError(e,t)){const s=Z_(t,i);return S.error(this.type==="webgl"?"%cWebGL":"%cWebGPU","color: white; background: red; padding: 2px 6px; border-radius: 3px;",e.message,...s)}return()=>{}}debug(){if(this.props.debug)debugger;else S.once(0,`'Type luma.log.set({debug: true}) in console to enable debug breakpoints',
or create a device with the 'debug: true' prop.`)()}getDefaultCanvasContext(){if(!this.canvasContext)throw new Error("Device has no default CanvasContext. See props.createCanvasContext");return this.canvasContext}createFence(){throw new Error("createFence() not implemented")}beginRenderPass(e){return this.commandEncoder.beginRenderPass(e)}beginComputePass(e){return this.commandEncoder.beginComputePass(e)}writeBufferViaCommandEncoder(e,t,i,r=0){throw new Error("writeBufferViaCommandEncoder() not implemented")}generateMipmapsWebGPU(e){throw new Error("not implemented")}_createSharedRenderPipelineWebGL(e){throw new Error("_createSharedRenderPipelineWebGL() not implemented")}_createBindGroupLayoutWebGPU(e,t){throw new Error("_createBindGroupLayoutWebGPU() not implemented")}_createBindGroupWebGPU(e,t,i,r,s){throw new Error("_createBindGroupWebGPU() not implemented")}_supportsDebugGPUTime(){return this.features.has("timestamp-query")&&!!(this.props.debug||this.props.debugGPUTime)}_enableDebugGPUTime(e=256){if(!this._supportsDebugGPUTime())return null;if(this._debugGPUTimeQuery)return this._debugGPUTimeQuery;try{this._debugGPUTimeQuery=this.createQuerySet({type:"timestamp",count:e}),this.commandEncoder=this.createCommandEncoder({id:this.commandEncoder.props.id,timeProfilingQuerySet:this._debugGPUTimeQuery})}catch{this._debugGPUTimeQuery=null}return this._debugGPUTimeQuery}_disableDebugGPUTime(){this._debugGPUTimeQuery&&(this.commandEncoder.getTimeProfilingQuerySet()===this._debugGPUTimeQuery&&(this.commandEncoder=this.createCommandEncoder({id:this.commandEncoder.props.id})),this._debugGPUTimeQuery.destroy(),this._debugGPUTimeQuery=null)}_isDebugGPUTimeEnabled(){return this._debugGPUTimeQuery!==null}getCanvasContext(){return this.getDefaultCanvasContext()}readPixelsToArrayWebGL(e,t){throw new Error("not implemented")}readPixelsToBufferWebGL(e,t){throw new Error("not implemented")}setParametersWebGL(e){throw new Error("not implemented")}getParametersWebGL(e){throw new Error("not implemented")}withParametersWebGL(e,t){throw new Error("not implemented")}clearWebGL(e){throw new Error("not implemented")}resetWebGL(){throw new Error("not implemented")}getModuleData(e){var t;return(t=this._moduleData)[e]||(t[e]={}),this._moduleData[e]}static _getCanvasContextProps(e){return e.createCanvasContext===!0?{}:e.createCanvasContext}_getDeviceTextureFormatCapabilities(e){const t=ye.getCapabilities(e),i=s=>(typeof s=="string"?this.features.has(s):s)??!0,r=i(t.create);return{format:e,create:r,render:r&&i(t.render),filter:r&&i(t.filter),blend:r&&i(t.blend),store:r&&i(t.store)}}_normalizeBufferProps(e){(e instanceof ArrayBuffer||ArrayBuffer.isView(e))&&(e={data:e});const t={...e};if((e.usage||0)&k.INDEX&&(e.indexType||(e.data instanceof Uint32Array?t.indexType="uint32":e.data instanceof Uint16Array?t.indexType="uint16":e.data instanceof Uint8Array&&(t.data=new Uint16Array(e.data),t.indexType="uint16")),!t.indexType))throw new Error("indices buffer content must be of type uint16 or uint32");return t}};h(mr,"defaultProps",{...kf});let Vt=mr;class nb{constructor(e){h(this,"props");h(this,"_resizeObserver");h(this,"_intersectionObserver");h(this,"_observeDevicePixelRatioTimeout",null);h(this,"_observeDevicePixelRatioMediaQuery",null);h(this,"_handleDevicePixelRatioChange",()=>this._refreshDevicePixelRatio());h(this,"_trackPositionInterval",null);h(this,"_started",!1);this.props=e}get started(){return this._started}start(){if(this._started||!this.props.canvas)return;this._started=!0,this._intersectionObserver||(this._intersectionObserver=new IntersectionObserver(t=>this.props.onIntersection(t))),this._resizeObserver||(this._resizeObserver=new ResizeObserver(t=>this.props.onResize(t))),this._intersectionObserver.observe(this.props.canvas);const e=this.props.resizeObserverBox;try{this._resizeObserver.observe(this.props.canvas,{box:e})}catch{this._resizeObserver.observe(this.props.canvas,{box:"content-box"})}this._observeDevicePixelRatioTimeout=setTimeout(()=>this._refreshDevicePixelRatio(),0),this.props.trackPosition&&this._trackPosition()}stop(){var e,t;this._started&&(this._started=!1,this._observeDevicePixelRatioTimeout&&(clearTimeout(this._observeDevicePixelRatioTimeout),this._observeDevicePixelRatioTimeout=null),this._observeDevicePixelRatioMediaQuery&&(this._observeDevicePixelRatioMediaQuery.removeEventListener("change",this._handleDevicePixelRatioChange),this._observeDevicePixelRatioMediaQuery=null),this._trackPositionInterval&&(clearInterval(this._trackPositionInterval),this._trackPositionInterval=null),(e=this._resizeObserver)==null||e.disconnect(),(t=this._intersectionObserver)==null||t.disconnect())}_refreshDevicePixelRatio(){var e;this._started&&(this.props.onDevicePixelRatioChange(),(e=this._observeDevicePixelRatioMediaQuery)==null||e.removeEventListener("change",this._handleDevicePixelRatioChange),this._observeDevicePixelRatioMediaQuery=matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),this._observeDevicePixelRatioMediaQuery.addEventListener("change",this._handleDevicePixelRatioChange,{once:!0}))}_trackPosition(e=100){this._trackPositionInterval||(this._trackPositionInterval=setInterval(()=>{this._started?this.props.onPositionChange():this._trackPositionInterval&&(clearInterval(this._trackPositionInterval),this._trackPositionInterval=null)},e))}}function ib(){let n,e;return{promise:new Promise((i,r)=>{n=i,e=r}),resolve:n,reject:e}}function On(n,e){var t;if(!n){const i=new Error(e??"luma.gl assertion failed.");throw(t=Error.captureStackTrace)==null||t.call(Error,i,On),i}}function Hi(n,e){return On(n,e),n}const Ft=class Ft{constructor(e){h(this,"id");h(this,"props");h(this,"canvas");h(this,"htmlCanvas");h(this,"offscreenCanvas");h(this,"type");h(this,"initialized");h(this,"isInitialized",!1);h(this,"isVisible",!0);h(this,"cssWidth");h(this,"cssHeight");h(this,"devicePixelRatio");h(this,"devicePixelWidth");h(this,"devicePixelHeight");h(this,"drawingBufferWidth");h(this,"drawingBufferHeight");h(this,"_initializedResolvers",ib());h(this,"_canvasObserver");h(this,"_position",[0,0]);h(this,"destroyed",!1);h(this,"_needsDrawingBufferResize",!0);h(this,"_configuredDrawingBufferSize",[0,0]);h(this,"_canvasSizeAtResizeRequest",[0,0]);var t,i;this.props={...Ft.defaultProps,...e},e=this.props,this.initialized=this._initializedResolvers.promise,Zt()?e.canvas?typeof e.canvas=="string"?this.canvas=sb(e.canvas):this.canvas=e.canvas:this.canvas=ob(e):this.canvas={width:e.width||1,height:e.height||1},Ft.isHTMLCanvas(this.canvas)?(this.id=e.id||this.canvas.id,this.type="html-canvas",this.htmlCanvas=this.canvas):Ft.isOffscreenCanvas(this.canvas)?(this.id=e.id||"offscreen-canvas",this.type="offscreen-canvas",this.offscreenCanvas=this.canvas):(this.id=e.id||"node-canvas-context",this.type="node"),this.cssWidth=((t=this.htmlCanvas)==null?void 0:t.clientWidth)||this.canvas.width,this.cssHeight=((i=this.htmlCanvas)==null?void 0:i.clientHeight)||this.canvas.height,this.devicePixelWidth=this.canvas.width,this.devicePixelHeight=this.canvas.height,this.drawingBufferWidth=this.canvas.width,this.drawingBufferHeight=this.canvas.height,this._configuredDrawingBufferSize=[this.canvas.width,this.canvas.height],this._canvasSizeAtResizeRequest=[this.canvas.width,this.canvas.height],this.devicePixelRatio=globalThis.devicePixelRatio||1,this._position=[0,0],this._canvasObserver=new nb({canvas:this.htmlCanvas,trackPosition:this.props.trackPosition,resizeObserverBox:this.props.pixelSizeSource==="css-dpr"?"content-box":"device-pixel-content-box",onResize:r=>this._handleResize(r),onIntersection:r=>this._handleIntersection(r),onDevicePixelRatioChange:()=>this._observeDevicePixelRatio(),onPositionChange:()=>this.updatePosition()})}static isHTMLCanvas(e){return typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement}static isOffscreenCanvas(e){return typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas}toString(){return`${this[Symbol.toStringTag]}(${this.id})`}destroy(){this.destroyed||(this.destroyed=!0,this._stopObservers(),this.device=null)}setProps(e){return"useDevicePixels"in e&&(this.props.useDevicePixels=e.useDevicePixels||!1,this._updateDrawingBufferSize()),this}getCurrentFramebuffer(e){return this._resizeDrawingBufferIfNeeded(),this._getCurrentFramebuffer(e)}getCSSSize(){return[this.cssWidth,this.cssHeight]}getPosition(){return this._position}getDevicePixelSize(){return[this.devicePixelWidth,this.devicePixelHeight]}getDrawingBufferSize(){return[this.drawingBufferWidth,this.drawingBufferHeight]}getMaxDrawingBufferSize(){const e=this.device.limits.maxTextureDimension2D;return[e,e]}setDrawingBufferSize(e,t){if(e=Math.floor(e),t=Math.floor(t),this.drawingBufferWidth===e&&this.drawingBufferHeight===t){this._needsDrawingBufferResize&&(this._canvasSizeAtResizeRequest=[this.canvas.width,this.canvas.height]);return}this.drawingBufferWidth=e,this.drawingBufferHeight=t,this._canvasSizeAtResizeRequest=[this.canvas.width,this.canvas.height],this._needsDrawingBufferResize=!0}getDevicePixelRatio(){return typeof window<"u"&&window.devicePixelRatio||1}cssToDevicePixels(e,t=!0){const i=this.cssToDeviceRatio(),[r,s]=this.getDrawingBufferSize();return ab(e,i,r,s,t)}getPixelSize(){return this.getDevicePixelSize()}getAspect(){const[e,t]=this.getDrawingBufferSize();return e>0&&t>0?e/t:1}cssToDeviceRatio(){try{const[e]=this.getDrawingBufferSize(),[t]=this.getCSSSize();return t?e/t:1}catch{return 1}}resize(e){this.setDrawingBufferSize(e.width,e.height)}_setAutoCreatedCanvasId(e){var t;((t=this.htmlCanvas)==null?void 0:t.id)==="lumagl-auto-created-canvas"&&(this.htmlCanvas.id=e)}_startObservers(){this.destroyed||this._canvasObserver.start()}_stopObservers(){this._canvasObserver.stop()}_handleIntersection(e){if(this.destroyed)return;const t=e.find(r=>r.target===this.canvas);if(!t)return;const i=t.isIntersecting;this.isVisible!==i&&(this.isVisible=i,this.device.props.onVisibilityChange(this))}_handleResize(e){var s;if(this.destroyed)return;const t=e.find(o=>o.target===this.canvas);if(!t)return;const i=Hi((s=t.contentBoxSize)==null?void 0:s[0]);this.cssWidth=i.inlineSize,this.cssHeight=i.blockSize;const r=this.getDevicePixelSize();this._setDevicePixelSize(this._getDevicePixelSizeFromResizeEntry(t)),this._updateDrawingBufferSize(),this.device.props.onResize(this,{oldPixelSize:r})}_updateDrawingBufferSize(){if(this.props.autoResize)if(typeof this.props.useDevicePixels=="number"){const e=this.props.useDevicePixels;this.setDrawingBufferSize(this.cssWidth*e,this.cssHeight*e)}else this.props.useDevicePixels?this.setDrawingBufferSize(this.devicePixelWidth,this.devicePixelHeight):this.setDrawingBufferSize(this.cssWidth,this.cssHeight);this._initializedResolvers.resolve(),this.isInitialized=!0,this.updatePosition()}_getDevicePixelSizeFromResizeEntry(e){var i,r,s,o,a;const t=Hi((i=e.contentBoxSize)==null?void 0:i[0]);return this.props.pixelSizeSource==="css-dpr"?this._getDevicePixelSizeFromCSSSize(t.inlineSize,t.blockSize):{devicePixelWidth:((s=(r=e.devicePixelContentBoxSize)==null?void 0:r[0])==null?void 0:s.inlineSize)||t.inlineSize*devicePixelRatio,devicePixelHeight:((a=(o=e.devicePixelContentBoxSize)==null?void 0:o[0])==null?void 0:a.blockSize)||t.blockSize*devicePixelRatio}}_getDevicePixelSizeFromCSSSize(e,t){const i=this.getDevicePixelRatio();return{devicePixelWidth:Math.floor(e*i),devicePixelHeight:Math.floor(t*i)}}_setDevicePixelSize({devicePixelWidth:e,devicePixelHeight:t}){const[i,r]=this.getMaxDrawingBufferSize();this.devicePixelWidth=Math.max(1,Math.min(e,i)),this.devicePixelHeight=Math.max(1,Math.min(t,r))}_resizeDrawingBufferIfNeeded(){if(this._needsDrawingBufferResize){this._needsDrawingBufferResize=!1;const[e,t]=this._canvasSizeAtResizeRequest;(this.canvas.width!==e||this.canvas.height!==t)&&(this.drawingBufferWidth=this.canvas.width,this.drawingBufferHeight=this.canvas.height),(this.drawingBufferWidth!==this.canvas.width||this.drawingBufferHeight!==this.canvas.height)&&(this.canvas.width=this.drawingBufferWidth,this.canvas.height=this.drawingBufferHeight);const[r,s]=this._configuredDrawingBufferSize;(this.drawingBufferWidth!==r||this.drawingBufferHeight!==s)&&(this._configureDevice(),this._configuredDrawingBufferSize=[this.drawingBufferWidth,this.drawingBufferHeight])}}_observeDevicePixelRatio(){var t,i;if(this.destroyed||!this._canvasObserver.started)return;const e=this.devicePixelRatio;if(this.devicePixelRatio=window.devicePixelRatio,this.props.pixelSizeSource==="css-dpr"){const r=this.getDevicePixelSize();this._setDevicePixelSize(this._getDevicePixelSizeFromCSSSize(this.cssWidth,this.cssHeight)),this._updateDrawingBufferSize(),this.device.props.onResize(this,{oldPixelSize:r})}this.updatePosition(),(i=(t=this.device.props).onDevicePixelRatioChange)==null||i.call(t,this,{oldRatio:e})}updatePosition(){var t,i,r;if(this.destroyed)return;const e=(t=this.htmlCanvas)==null?void 0:t.getBoundingClientRect();if(e){const s=[e.left,e.top];if(this._position??(this._position=s),s[0]!==this._position[0]||s[1]!==this._position[1]){const a=this._position;this._position=s,(r=(i=this.device.props).onPositionChange)==null||r.call(i,this,{oldPosition:a})}}}};h(Ft,"defaultProps",{id:void 0,canvas:null,width:800,height:600,useDevicePixels:!0,pixelSizeSource:"exact",autoResize:!0,container:null,visible:!0,alphaMode:"opaque",colorSpace:"srgb",colorFormat:void 0,toneMapping:"standard",trackPosition:!1});let jt=Ft;function rb(n){if(typeof n=="string"){const e=document.getElementById(n);if(!e)throw new Error(`${n} is not an HTML element`);return e}return n||document.body}function sb(n){const e=document.getElementById(n);if(!jt.isHTMLCanvas(e))throw new Error("Object is not a canvas element");return e}function ob(n){const{width:e,height:t}=n,i=document.createElement("canvas");i.id=Zn("lumagl-auto-created-canvas"),i.width=e||1,i.height=t||1,i.style.width=Number.isFinite(e)?`${e}px`:"100%",i.style.height=Number.isFinite(t)?`${t}px`:"100%",n!=null&&n.visible||(i.style.visibility="hidden");const r=rb((n==null?void 0:n.container)||null);return r.insertBefore(i,r.firstChild),i}function ab(n,e,t,i,r){const s=n,o=Wc(s[0],e,t);let a=Hc(s[1],e,i,r),c=Wc(s[0]+1,e,t);const l=c===t-1?c:c-1;c=Hc(s[1]+1,e,i,r);let u;return r?(c=c===0?c:c+1,u=a,a=c):u=c===i-1?c:c-1,{x:o,y:a,width:Math.max(l-o+1,1),height:Math.max(u-a+1,1)}}function Wc(n,e,t){return Math.min(Math.round(n*e),t-1)}function Hc(n,e,t,i){return i?Math.max(0,t-1-Math.round(n*e)):Math.min(Math.round(n*e),t-1)}class zf extends jt{}h(zf,"defaultProps",jt.defaultProps);class cb extends jt{}const Cn=class Cn extends D{get[Symbol.toStringTag](){return"Sampler"}constructor(e,t){t=Cn.normalizeProps(e,t),super(e,t,Cn.defaultProps)}static normalizeProps(e,t){return t}};h(Cn,"defaultProps",{...D.defaultProps,type:"color-sampler",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge",magFilter:"nearest",minFilter:"nearest",mipmapFilter:"none",lodMinClamp:0,lodMaxClamp:32,compare:"less-equal",maxAnisotropy:1});let Yi=Cn;const lb={"1d":"1d","2d":"2d","2d-array":"2d",cube:"2d","cube-array":"2d","3d":"3d"},$=class $ extends D{constructor(t,i,r){i=$.normalizeProps(t,i);super(t,i,$.defaultProps);h(this,"dimension");h(this,"baseDimension");h(this,"format");h(this,"width");h(this,"height");h(this,"depth");h(this,"mipLevels");h(this,"samples");h(this,"byteAlignment");h(this,"ready",Promise.resolve(this));h(this,"isReady",!0);h(this,"updateTimestamp");if(this.dimension=this.props.dimension,this.baseDimension=lb[this.dimension],this.format=this.props.format,this.width=this.props.width,this.height=this.props.height,this.depth=this.props.depth,this.mipLevels=this.props.mipLevels,this.samples=this.props.samples||1,this.dimension==="cube"&&(this.depth=6),this.props.width===void 0||this.props.height===void 0)if(t.isExternalImage(i.data)){const s=t.getExternalImageSize(i.data);this.width=(s==null?void 0:s.width)||1,this.height=(s==null?void 0:s.height)||1}else this.width=1,this.height=1,(this.props.width===void 0||this.props.height===void 0)&&S.warn(`${this} created with undefined width or height. This is deprecated. Use DynamicTexture instead.`)();this.byteAlignment=(r==null?void 0:r.byteAlignment)||1,this.updateTimestamp=t.incrementTimestamp()}get[Symbol.toStringTag](){return"Texture"}toString(){return`Texture(${this.id},${this.format},${this.width}x${this.height})`}clone(t){return this.device.createTexture({...this.props,...t})}setSampler(t){this.sampler=t instanceof Yi?t:this.device.createSampler(t)}copyImageData(t){const{data:i,depth:r,...s}=t;this.writeData(i,{...s,depthOrArrayLayers:s.depthOrArrayLayers??r})}computeMemoryLayout(t={}){const i=this._normalizeTextureReadOptions(t),{width:r=this.width,height:s=this.height,depthOrArrayLayers:o=this.depth}=i,{format:a,byteAlignment:c}=this;return ye.computeMemoryLayout({format:a,width:r,height:s,depth:o,byteAlignment:c})}readBuffer(t,i){throw new Error("readBuffer not implemented")}readDataAsync(t){throw new Error("readBuffer not implemented")}writeBuffer(t,i){throw new Error("readBuffer not implemented")}writeData(t,i){throw new Error("readBuffer not implemented")}readDataSyncWebGL(t){throw new Error("readDataSyncWebGL not available")}generateMipmapsWebGL(){throw new Error("generateMipmapsWebGL not available")}static normalizeProps(t,i){const r={...i},{width:s,height:o}=r;return typeof s=="number"&&(r.width=Math.max(1,Math.ceil(s))),typeof o=="number"&&(r.height=Math.max(1,Math.ceil(o))),r}_initializeData(t){this.device.isExternalImage(t)?this.copyExternalImage({image:t,width:this.width,height:this.height,depth:this.depth,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1}):t&&this.copyImageData({data:t,mipLevel:0,x:0,y:0,z:0,aspect:"all"})}_normalizeCopyImageDataOptions(t){const{data:i,depth:r,...s}=t,o=this._normalizeTextureWriteOptions({...s,depthOrArrayLayers:s.depthOrArrayLayers??r});return{data:i,depth:o.depthOrArrayLayers,...o}}_normalizeCopyExternalImageOptions(t){const i=$._omitUndefined(t),r=i.mipLevel??0,s=this._getMipLevelSize(r),o=this.device.getExternalImageSize(t.image),a={...$.defaultCopyExternalImageOptions,...s,...o,...i};return a.width=Math.min(a.width,s.width-a.x),a.height=Math.min(a.height,s.height-a.y),a.depth=Math.min(a.depth,s.depthOrArrayLayers-a.z),a}_normalizeCopyElementImageOptions(t){const i=$._omitUndefined(t),r=i.mipLevel??0,s=this._getMipLevelSize(r),o={...$.defaultCopyElementImageOptions,...s,...i};return o.width=Math.min(o.width,s.width-o.x),o.height=Math.min(o.height,s.height-o.y),o.depth=Math.min(o.depth,s.depthOrArrayLayers-o.z),o}_normalizeTextureReadOptions(t){const i=$._omitUndefined(t),r=i.mipLevel??0,s=this._getMipLevelSize(r),o={...$.defaultTextureReadOptions,...s,...i};return o.width=Math.min(o.width,s.width-o.x),o.height=Math.min(o.height,s.height-o.y),o.depthOrArrayLayers=Math.min(o.depthOrArrayLayers,s.depthOrArrayLayers-o.z),o}_getSupportedColorReadOptions(t){const i=this._normalizeTextureReadOptions(t),r=ye.getInfo(this.format);switch(this._validateColorReadAspect(i),this._validateColorReadFormat(r),this.dimension){case"2d":case"cube":case"cube-array":case"2d-array":case"3d":return i;default:throw new Error(`${this} color readback does not support ${this.dimension} textures`)}}_validateColorReadAspect(t){if(t.aspect!=="all")throw new Error(`${this} color readback only supports aspect 'all'`)}_validateColorReadFormat(t){if(t.compressed)throw new Error(`${this} color readback does not support compressed formats (${this.format})`);switch(t.attachment){case"color":return;case"depth":throw new Error(`${this} color readback does not support depth formats (${this.format})`);case"stencil":throw new Error(`${this} color readback does not support stencil formats (${this.format})`);case"depth-stencil":throw new Error(`${this} color readback does not support depth-stencil formats (${this.format})`);default:throw new Error(`${this} color readback does not support format ${this.format}`)}}_normalizeTextureWriteOptions(t){const i=$._omitUndefined(t),r=i.mipLevel??0,s=this._getMipLevelSize(r),o={...$.defaultTextureWriteOptions,...s,...i};o.width=Math.min(o.width,s.width-o.x),o.height=Math.min(o.height,s.height-o.y),o.depthOrArrayLayers=Math.min(o.depthOrArrayLayers,s.depthOrArrayLayers-o.z);const a=ye.computeMemoryLayout({format:this.format,width:o.width,height:o.height,depth:o.depthOrArrayLayers,byteAlignment:this.byteAlignment}),c=a.bytesPerPixel*o.width;if(o.bytesPerRow=i.bytesPerRow??a.bytesPerRow,o.rowsPerImage=i.rowsPerImage??o.height,o.bytesPerRow<c)throw new Error(`bytesPerRow (${o.bytesPerRow}) must be at least ${c} for ${this.format}`);if(o.rowsPerImage<o.height)throw new Error(`rowsPerImage (${o.rowsPerImage}) must be at least ${o.height} for ${this.format}`);const l=this.device.getTextureFormatInfo(this.format).bytesPerPixel;if(l&&o.bytesPerRow%l!==0)throw new Error(`bytesPerRow (${o.bytesPerRow}) must be a multiple of bytesPerPixel (${l}) for ${this.format}`);return o}_getMipLevelSize(t){const i=Math.max(1,this.width>>t),r=this.baseDimension==="1d"?1:Math.max(1,this.height>>t),s=this.dimension==="3d"?Math.max(1,this.depth>>t):this.depth;return{width:i,height:r,depthOrArrayLayers:s}}getAllocatedByteLength(){let t=0;for(let i=0;i<this.mipLevels;i++){const{width:r,height:s,depthOrArrayLayers:o}=this._getMipLevelSize(i);t+=ye.computeMemoryLayout({format:this.format,width:r,height:s,depth:o,byteAlignment:1}).byteLength}return t*this.samples}static _omitUndefined(t){return Object.fromEntries(Object.entries(t).filter(([,i])=>i!==void 0))}};h($,"SAMPLE",4),h($,"STORAGE",8),h($,"RENDER",16),h($,"COPY_SRC",1),h($,"COPY_DST",2),h($,"TEXTURE",4),h($,"RENDER_ATTACHMENT",16),h($,"defaultProps",{...D.defaultProps,data:null,dimension:"2d",format:"rgba8unorm",usage:$.SAMPLE|$.RENDER|$.COPY_DST,width:void 0,height:void 0,depth:1,mipLevels:1,samples:void 0,sampler:{},view:void 0}),h($,"defaultCopyDataOptions",{data:void 0,byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,width:void 0,height:void 0,depthOrArrayLayers:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all"}),h($,"defaultCopyExternalImageOptions",{image:void 0,sourceX:0,sourceY:0,width:void 0,height:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1}),h($,"defaultCopyElementImageOptions",{element:void 0,width:void 0,height:void 0,sourceX:0,sourceY:0,sourceWidth:void 0,sourceHeight:void 0,depth:1,mipLevel:0,x:0,y:0,z:0,aspect:"all",colorSpace:"srgb",premultipliedAlpha:!1,flipY:!1}),h($,"defaultTextureReadOptions",{x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:"all"}),h($,"defaultTextureWriteOptions",{byteOffset:0,bytesPerRow:void 0,rowsPerImage:void 0,x:0,y:0,z:0,width:void 0,height:void 0,depthOrArrayLayers:1,mipLevel:0,aspect:"all"});let K=$;const _r=class _r extends D{get[Symbol.toStringTag](){return"TextureView"}constructor(e,t){super(e,t,_r.defaultProps)}};h(_r,"defaultProps",{...D.defaultProps,format:void 0,dimension:void 0,aspect:"all",baseMipLevel:0,mipLevelCount:void 0,baseArrayLayer:0,arrayLayerCount:void 0});let qi=_r;const br=class br extends D{constructor(t,i){super(t,i,br.defaultProps);h(this,"width");h(this,"height");h(this,"updateTimestamp");const r=this.props.source?t.getExternalImageSize(this.props.source):null;this.width=this.props.width||(r==null?void 0:r.width)||0,this.height=this.props.height||(r==null?void 0:r.height)||0,this.updateTimestamp=t.incrementTimestamp()}get[Symbol.toStringTag](){return"ExternalTexture"}};h(br,"defaultProps",{...D.defaultProps,source:void 0,width:0,height:0,colorSpace:"srgb",sampler:{}});let bo=br;function ub(n,e,t){let i="";const r=e.split(/\r?\n/),s=n.slice().sort((o,a)=>o.lineNum-a.lineNum);switch((t==null?void 0:t.showSourceCode)||"no"){case"all":let o=0;for(let a=1;a<=r.length;a++){const c=r[a-1],l=s[o];for(c&&l&&(i+=Gf(c,a,t));s.length>o&&l.lineNum===a;){const u=s[o++];u&&(i+=us(u,r,u.lineNum,{...t,inlineSource:!1}))}}for(;s.length>o;){const a=s[o++];a&&(i+=us(a,[],0,{...t,inlineSource:!1}))}return i;case"issues":case"no":for(const a of n)i+=us(a,r,a.lineNum,{inlineSource:(t==null?void 0:t.showSourceCode)!=="no"});return i}}function us(n,e,t,i){if(i!=null&&i.inlineSource){const s=fb(e,t),o=n.linePos>0?`${" ".repeat(n.linePos+5)}^^^
`:"";return`
${s}${o}${n.type.toUpperCase()}: ${n.message}

`}const r=n.type==="error"?"red":"orange";return i!=null&&i.html?`<div class='luma-compiler-log-${n.type}' style="color:${r};"><b> ${n.type.toUpperCase()}: ${n.message}</b></div>`:`${n.type.toUpperCase()}: ${n.message}`}function fb(n,e,t){let i="";for(let r=e-2;r<=e;r++){const s=n[r-1];s!==void 0&&(i+=Gf(s,e,t))}return i}function Gf(n,e,t){const i=t!=null&&t.html?db(n):n;return`${hb(String(e),4)}: ${i}${t!=null&&t.html?"<br/>":`
`}`}function hb(n,e){let t="";for(let i=n.length;i<e;++i)t+=" ";return t+n}function db(n){return n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}const yr=class yr extends D{constructor(t,i){i={...i,debugShaders:i.debugShaders||t.props.debugShaders||"errors"};super(t,{id:gb(i),...i},yr.defaultProps);h(this,"stage");h(this,"source");h(this,"compilationStatus","pending");this.stage=this.props.stage,this.source=this.props.source}get[Symbol.toStringTag](){return"Shader"}getCompilationInfoSync(){return null}getTranslatedSource(){return null}async debugShader(){const t=this.props.debugShaders;switch(t){case"never":return;case"errors":if(this.compilationStatus==="success")return;break}try{const i=await this.getCompilationInfo();if(t==="warnings"&&(i==null?void 0:i.length)===0)return;this._displayShaderLog(i,this.id)}catch(i){S.warn(`Shader ${this.id}: failed to fetch compilation info during debug logging`,i)()}}_displayShaderLog(t,i){if(typeof document>"u"||!(document!=null&&document.createElement))return;const r=i,s=`${this.stage} shader "${r}"`,o=ub(t,this.source,{showSourceCode:"all",html:!0}),a=this.getTranslatedSource(),c=document.createElement("div");c.innerHTML=`<h1>Compilation error in ${s}</h1>
<div style="display:flex;position:fixed;top:10px;right:20px;gap:2px;">
<button id="copy">Copy source</button><br/>
<button id="close">Close</button>
</div>
<code><pre>${o}</pre></code>`,a&&(c.innerHTML+=`<br /><h1>Translated Source</h1><br /><br /><code><pre>${a}</pre></code>`),c.style.top="0",c.style.left="0",c.style.background="white",c.style.position="fixed",c.style.zIndex="9999",c.style.maxWidth="100vw",c.style.maxHeight="100vh",c.style.overflowY="auto",document.body.appendChild(c);const l=c.querySelector(".luma-compiler-log-error");l==null||l.scrollIntoView(),c.querySelector("button#close").onclick=()=>{c.remove()},c.querySelector("button#copy").onclick=()=>{navigator.clipboard.writeText(this.source)}}};h(yr,"defaultProps",{...D.defaultProps,language:"auto",stage:void 0,source:"",sourceMap:null,entryPoint:"main",debugShaders:void 0});let Xi=yr;function gb(n){return pb(n.source)||n.id||Zn(`unnamed ${n.stage}-shader`)}function pb(n,e="unnamed"){const i=/#define[\s*]SHADER_NAME[\s*]([A-Za-z0-9_-]+)[\s*]/.exec(n);return(i==null?void 0:i[1])??e}const wr=class wr extends D{constructor(t,i={}){super(t,i,wr.defaultProps);h(this,"width");h(this,"height");this.width=this.props.width,this.height=this.props.height}get[Symbol.toStringTag](){return"Framebuffer"}clone(t){const i=this.colorAttachments.map(s=>s.texture.clone(t)),r=this.depthStencilAttachment&&this.depthStencilAttachment.texture.clone(t);return this.device.createFramebuffer({...this.props,...t,colorAttachments:i,depthStencilAttachment:r})}resize(t){let i=!t;if(t){const[r,s]=Array.isArray(t)?t:[t.width,t.height];i=i||s!==this.height||r!==this.width,this.width=r,this.height=s}i&&(S.log(2,`Resizing framebuffer ${this.id} to ${this.width}x${this.height}`)(),this.resizeAttachments(this.width,this.height))}autoCreateAttachmentTextures(){if(this.props.colorAttachments.length===0&&!this.props.depthStencilAttachment)throw new Error("Framebuffer has noattachments");this.colorAttachments=this.props.colorAttachments.map((i,r)=>{if(typeof i=="string"){const s=this.createColorTexture(i,r);return this.attachResource(s),s.view}return i instanceof K?i.view:i});const t=this.props.depthStencilAttachment;if(t)if(typeof t=="string"){const i=this.createDepthStencilTexture(t);this.attachResource(i),this.depthStencilAttachment=i.view}else t instanceof K?this.depthStencilAttachment=t.view:this.depthStencilAttachment=t}createColorTexture(t,i){return this.device.createTexture({id:`${this.id}-color-attachment-${i}`,usage:K.RENDER_ATTACHMENT,format:t,width:this.width,height:this.height,sampler:{magFilter:"linear",minFilter:"linear"}})}createDepthStencilTexture(t){return this.device.createTexture({id:`${this.id}-depth-stencil-attachment`,usage:K.RENDER_ATTACHMENT|K.SAMPLE,format:t,width:this.width,height:this.height})}resizeAttachments(t,i){if(this.colorAttachments.forEach((r,s)=>{const o=r.texture.clone({width:t,height:i});this.destroyAttachedResource(r),this.colorAttachments[s]=o.view,this.attachResource(o.view)}),this.depthStencilAttachment){const r=this.depthStencilAttachment.texture.clone({width:t,height:i});this.destroyAttachedResource(this.depthStencilAttachment),this.depthStencilAttachment=r.view,this.attachResource(r)}this.updateAttachments()}};h(wr,"defaultProps",{...D.defaultProps,width:1,height:1,colorAttachments:[],depthStencilAttachment:null});let Zi=wr;const vr=class vr extends D{constructor(t,i){super(t,i,vr.defaultProps);h(this,"shaderLayout");h(this,"bufferLayout");h(this,"linkStatus","pending");h(this,"hash","");h(this,"sharedRenderPipeline",null);this.shaderLayout=this.props.shaderLayout,this.bufferLayout=this.props.bufferLayout||[],this.sharedRenderPipeline=this.props._sharedRenderPipeline||null}get[Symbol.toStringTag](){return"RenderPipeline"}get isPending(){var t;return this.linkStatus==="pending"||this.vs.compilationStatus==="pending"||((t=this.fs)==null?void 0:t.compilationStatus)==="pending"}get isErrored(){var t;return this.linkStatus==="error"||this.vs.compilationStatus==="error"||((t=this.fs)==null?void 0:t.compilationStatus)==="error"}};h(vr,"defaultProps",{...D.defaultProps,vs:null,vertexEntryPoint:"vertexMain",vsConstants:{},fs:null,fragmentEntryPoint:"fragmentMain",fsConstants:{},shaderLayout:null,bufferLayout:[],topology:"triangle-list",colorAttachmentFormats:void 0,depthStencilAttachmentFormat:void 0,parameters:{},varyings:void 0,bufferMode:void 0,disableWarnings:!1,_sharedRenderPipeline:void 0,_uniformBlockLayouts:[],bindings:void 0,bindGroups:void 0});let We=vr;class mb extends D{get[Symbol.toStringTag](){return"SharedRenderPipeline"}constructor(e,t){super(e,t,{...D.defaultProps,handle:void 0,vs:void 0,fs:void 0,varyings:void 0,bufferMode:void 0})}}const xr=class xr extends D{constructor(t,i){super(t,i,xr.defaultProps);h(this,"hash","");h(this,"shaderLayout");this.shaderLayout=i.shaderLayout}get[Symbol.toStringTag](){return"ComputePipeline"}};h(xr,"defaultProps",{...D.defaultProps,shader:void 0,entryPoint:void 0,constants:{},shaderLayout:void 0});let kn=xr;const Er=class Er{constructor(e){h(this,"device");h(this,"_hashCounter",0);h(this,"_hashes",{});h(this,"_renderPipelineCache",{});h(this,"_computePipelineCache",{});h(this,"_sharedRenderPipelineCache",{});this.device=e}static getDefaultPipelineFactory(e){const t=e.getModuleData("@luma.gl/core");return t.defaultPipelineFactory||(t.defaultPipelineFactory=new Er(e)),t.defaultPipelineFactory}get[Symbol.toStringTag](){return"PipelineFactory"}toString(){return`PipelineFactory(${this.device.id})`}createRenderPipeline(e){var o;if(!this.device.props._cachePipelines)return this.device.createRenderPipeline(e);const t={...We.defaultProps,...e},i=this._renderPipelineCache,r=this._hashRenderPipeline(t);let s=(o=i[r])==null?void 0:o.resource;if(s)i[r].useCount++,this.device.props.debugFactories&&S.log(3,`${this}: ${i[r].resource} reused, count=${i[r].useCount}, (id=${e.id})`)();else{const a=this.device.type==="webgl"&&this.device.props._sharePipelines?this.createSharedRenderPipeline(t):void 0;s=this.device.createRenderPipeline({...t,id:t.id?`${t.id}-cached`:Zn("unnamed-cached"),_sharedRenderPipeline:a}),s.hash=r,i[r]={resource:s,useCount:1},this.device.props.debugFactories&&S.log(3,`${this}: ${s} created, count=${i[r].useCount}`)()}return s}createComputePipeline(e){var o;if(!this.device.props._cachePipelines)return this.device.createComputePipeline(e);const t={...kn.defaultProps,...e},i=this._computePipelineCache,r=this._hashComputePipeline(t);let s=(o=i[r])==null?void 0:o.resource;return s?(i[r].useCount++,this.device.props.debugFactories&&S.log(3,`${this}: ${i[r].resource} reused, count=${i[r].useCount}, (id=${e.id})`)()):(s=this.device.createComputePipeline({...t,id:t.id?`${t.id}-cached`:void 0}),s.hash=r,i[r]={resource:s,useCount:1},this.device.props.debugFactories&&S.log(3,`${this}: ${s} created, count=${i[r].useCount}`)()),s}release(e){if(!this.device.props._cachePipelines){e.destroy();return}const t=this._getCache(e),i=e.hash;t[i].useCount--,t[i].useCount===0?(this._destroyPipeline(e),this.device.props.debugFactories&&S.log(3,`${this}: ${e} released and destroyed`)()):t[i].useCount<0?(S.error(`${this}: ${e} released, useCount < 0, resetting`)(),t[i].useCount=0):this.device.props.debugFactories&&S.log(3,`${this}: ${e} released, count=${t[i].useCount}`)()}createSharedRenderPipeline(e){const t=this._hashSharedRenderPipeline(e);let i=this._sharedRenderPipelineCache[t];return i||(i={resource:this.device._createSharedRenderPipelineWebGL(e),useCount:0},this._sharedRenderPipelineCache[t]=i),i.useCount++,i.resource}releaseSharedRenderPipeline(e){if(!e.sharedRenderPipeline)return;const t=this._hashSharedRenderPipeline(e.sharedRenderPipeline.props),i=this._sharedRenderPipelineCache[t];i&&(i.useCount--,i.useCount===0&&(i.resource.destroy(),delete this._sharedRenderPipelineCache[t]))}_destroyPipeline(e){const t=this._getCache(e);return this.device.props._destroyPipelines?(delete t[e.hash],e.destroy(),e instanceof We&&this.releaseSharedRenderPipeline(e),!0):!1}_getCache(e){let t;if(e instanceof kn&&(t=this._computePipelineCache),e instanceof We&&(t=this._renderPipelineCache),!t)throw new Error(`${this}`);if(!t[e.hash])throw new Error(`${this}: ${e} matched incorrect entry`);return t}_hashComputePipeline(e){const{type:t}=this.device,i=this._getHash(e.shader.source),r=this._getHash(JSON.stringify(e.shaderLayout));return`${t}/C/${i}SL${r}`}_hashRenderPipeline(e){const t=e.vs?this._getHash(e.vs.source):0,i=e.fs?this._getHash(e.fs.source):0,r=this._getWebGLVaryingHash(e),s=this._getHash(JSON.stringify(e.shaderLayout)),o=this._getHash(JSON.stringify(e._uniformBlockLayouts)),a=this._getHash(JSON.stringify(e.bufferLayout)),{type:c}=this.device;switch(c){case"webgl":const l=this._getHash(JSON.stringify(e.parameters));return`${c}/R/${t}/${i}V${r}T${e.topology}P${l}SL${s}UBL${o}BL${a}`;case"webgpu":default:const u=this._getHash(JSON.stringify({vertexEntryPoint:e.vertexEntryPoint,fragmentEntryPoint:e.fragmentEntryPoint})),f=this._getHash(JSON.stringify(e.parameters)),d=this._getWebGPUAttachmentHash(e);return`${c}/R/${t}/${i}V${r}T${e.topology}EP${u}P${f}SL${s}BL${a}A${d}`}}_hashSharedRenderPipeline(e){const t=e.vs?this._getHash(e.vs.source):0,i=e.fs?this._getHash(e.fs.source):0,r=this._getWebGLVaryingHash(e);return`webgl/S/${t}/${i}V${r}`}_getHash(e){return this._hashes[e]===void 0&&(this._hashes[e]=this._hashCounter++),this._hashes[e]}_getWebGLVaryingHash(e){const{varyings:t=[],bufferMode:i=null}=e;return this._getHash(JSON.stringify({varyings:t,bufferMode:i}))}_getWebGPUAttachmentHash(e){var r;const t=e.colorAttachmentFormats??[this.device.preferredColorFormat],i=e.depthStencilAttachmentFormat??((r=e.parameters)!=null&&r.depthWriteEnabled?this.device.preferredDepthFormat:null);return this._getHash(JSON.stringify({colorAttachmentFormats:t,depthStencilAttachmentFormat:i}))}};h(Er,"defaultProps",{...We.defaultProps});let Ki=Er;const Sr=class Sr{constructor(e){h(this,"device");h(this,"_cache",{});this.device=e}static getDefaultShaderFactory(e){const t=e.getModuleData("@luma.gl/core");return t.defaultShaderFactory||(t.defaultShaderFactory=new Sr(e)),t.defaultShaderFactory}get[Symbol.toStringTag](){return"ShaderFactory"}toString(){return`${this[Symbol.toStringTag]}(${this.device.id})`}createShader(e){if(!this.device.props._cacheShaders)return this.device.createShader(e);const t=this._hashShader(e);let i=this._cache[t];if(i)i.useCount++,this.device.props.debugFactories&&S.log(3,`${this}: Reusing shader ${i.resource.id} count=${i.useCount}`)();else{const r=this.device.createShader({...e,id:e.id?`${e.id}-cached`:void 0});this._cache[t]=i={resource:r,useCount:1},this.device.props.debugFactories&&S.log(3,`${this}: Created new shader ${r.id}`)()}return i.resource}release(e){if(!this.device.props._cacheShaders){e.destroy();return}const t=this._hashShader(e),i=this._cache[t];if(i)if(i.useCount--,i.useCount===0)this.device.props._destroyShaders&&(delete this._cache[t],i.resource.destroy(),this.device.props.debugFactories&&S.log(3,`${this}: Releasing shader ${e.id}, destroyed`)());else{if(i.useCount<0)throw new Error(`ShaderFactory: Shader ${e.id} released too many times`);this.device.props.debugFactories&&S.log(3,`${this}: Releasing shader ${e.id} count=${i.useCount}`)()}}_hashShader(e){return`${e.stage}:${e.source}`}};h(Sr,"defaultProps",{...Xi.defaultProps});let Qi=Sr;function Vf(n,e,t){const i=n.bindings.find(r=>r.name===e||`${r.name.toLocaleLowerCase()}uniforms`===e.toLocaleLowerCase());return!i&&!(t!=null&&t.ignoreWarnings)&&S.warn(`Binding ${e} not set: Not found in shader layout.`)(),i||null}function Ea(n,e){if(!e)return{};if(_b(e))return Object.fromEntries(Object.entries(e).map(([r,s])=>[Number(r),{...s}]));const t={};for(const[i,r]of Object.entries(e)){const s=Vf(n,i),o=(s==null?void 0:s.group)??0;t[o]||(t[o]={}),t[o][i]=r}return t}function yo(n){const e={};for(const t of Object.values(n))Object.assign(e,t);return e}function _b(n){const e=Object.keys(n);return e.length>0&&e.every(t=>/^\d+$/.test(t))}const be=class be extends D{get[Symbol.toStringTag](){return"RenderPass"}constructor(e,t,i=be.defaultProps){t=be.normalizeProps(e,t),super(e,t,i)}static normalizeProps(e,t){return t}};h(be,"defaultClearColor",[0,0,0,1]),h(be,"defaultClearDepth",1),h(be,"defaultClearStencil",0),h(be,"defaultProps",{...D.defaultProps,framebuffer:null,resolveTargets:void 0,parameters:void 0,clearColor:be.defaultClearColor,clearColors:void 0,clearDepth:be.defaultClearDepth,clearStencil:be.defaultClearStencil,depthReadOnly:!1,stencilReadOnly:!1,discard:!1,occlusionQuerySet:void 0,timestampQuerySet:void 0,beginTimestampIndex:void 0,endTimestampIndex:void 0});let wo=be;const Pr=class Pr extends D{constructor(t,i){super(t,i,Pr.defaultProps);h(this,"_timeProfilingQuerySet",null);h(this,"_timeProfilingSlotCount",0);h(this,"_gpuTimeMs");this._timeProfilingQuerySet=i.timeProfilingQuerySet??null,this._timeProfilingSlotCount=0,this._gpuTimeMs=void 0}get[Symbol.toStringTag](){return"CommandEncoder"}async resolveTimeProfilingQuerySet(){if(this._gpuTimeMs=void 0,!this._timeProfilingQuerySet)return;const t=Math.floor(this._timeProfilingSlotCount/2);if(t<=0)return;const i=t*2,r=await this._timeProfilingQuerySet.readResults({firstQuery:0,queryCount:i});let s=0n;for(let o=0;o<i;o+=2)s+=r[o+1]-r[o];this._gpuTimeMs=Number(s)/1e6}getTimeProfilingSlotCount(){return this._timeProfilingSlotCount}getTimeProfilingQuerySet(){return this._timeProfilingQuerySet}_applyTimeProfilingToPassProps(t){const i=t||{};if(!this._supportsTimestampQueries()||!this._timeProfilingQuerySet||i.timestampQuerySet!==void 0||i.beginTimestampIndex!==void 0||i.endTimestampIndex!==void 0)return i;const r=this._timeProfilingSlotCount;return r+1>=this._timeProfilingQuerySet.props.count?i:(this._timeProfilingSlotCount+=2,{...i,timestampQuerySet:this._timeProfilingQuerySet,beginTimestampIndex:r,endTimestampIndex:r+1})}_supportsTimestampQueries(){return this.device.features.has("timestamp-query")}};h(Pr,"defaultProps",{...D.defaultProps,measureExecutionTime:void 0,timeProfilingQuerySet:void 0});let vo=Pr;const Tr=class Tr extends D{get[Symbol.toStringTag](){return"CommandBuffer"}constructor(e,t){super(e,t,Tr.defaultProps)}};h(Tr,"defaultProps",{...D.defaultProps});let xo=Tr;const Ar=class Ar extends D{constructor(t,i){super(t,i,Ar.defaultProps);h(this,"maxVertexAttributes");h(this,"indexBuffer",null);h(this,"attributes");this.maxVertexAttributes=t.limits.maxVertexAttributes,this.attributes=new Array(this.maxVertexAttributes).fill(null)}get[Symbol.toStringTag](){return"VertexArray"}getBufferSlot(t){return null}getDrawValidationError(){return null}setConstantWebGL(t,i){this.device.reportError(new Error("constant attributes not supported"),this)()}};h(Ar,"defaultProps",{...D.defaultProps,shaderLayout:void 0,bufferLayout:[]});let Eo=Ar;const Lr=class Lr extends D{get[Symbol.toStringTag](){return"TransformFeedback"}constructor(e,t){super(e,t,Lr.defaultProps)}};h(Lr,"defaultProps",{...D.defaultProps,layout:void 0,buffers:{}});let So=Lr;const Cr=class Cr extends D{get[Symbol.toStringTag](){return"QuerySet"}constructor(e,t){super(e,t,Cr.defaultProps)}};h(Cr,"defaultProps",{...D.defaultProps,type:void 0,count:void 0});let Po=Cr;const Mr=class Mr extends D{get[Symbol.toStringTag](){return"Fence"}constructor(e,t={}){super(e,t,Mr.defaultProps)}};h(Mr,"defaultProps",{...D.defaultProps});let To=Mr;function Sa(n){const e=Pa(n),t=Eb[e];if(!t)throw new Error(`Unsupported variable shader type: ${n}`);return t}function bb(n){const e=jf(n),t=xb[e];if(!t)throw new Error(`Unsupported attribute shader type: ${n}`);const[i,r]=t,s=i==="i32"||i==="u32",o=i!=="u32",a=vb[i]*r;return{primitiveType:i,components:r,byteLength:a,integer:s,signed:o}}class yb{getVariableShaderTypeInfo(e){return Sa(e)}getAttributeShaderTypeInfo(e){return bb(e)}makeShaderAttributeType(e,t){return wb(e,t)}resolveAttributeShaderTypeAlias(e){return jf(e)}resolveVariableShaderTypeAlias(e){return Pa(e)}}function wb(n,e){return e===1?n:`vec${e}<${n}>`}function jf(n){return Sb[n]||n}function Pa(n){return Pb[n]||n}const en=new yb,vb={f32:4,f16:2,i32:4,u32:4},xb={f32:["f32",1],"vec2<f32>":["f32",2],"vec3<f32>":["f32",3],"vec4<f32>":["f32",4],f16:["f16",1],"vec2<f16>":["f16",2],"vec3<f16>":["f16",3],"vec4<f16>":["f16",4],i32:["i32",1],"vec2<i32>":["i32",2],"vec3<i32>":["i32",3],"vec4<i32>":["i32",4],u32:["u32",1],"vec2<u32>":["u32",2],"vec3<u32>":["u32",3],"vec4<u32>":["u32",4]},Eb={f32:{type:"f32",components:1},f16:{type:"f16",components:1},i32:{type:"i32",components:1},u32:{type:"u32",components:1},"vec2<f32>":{type:"f32",components:2},"vec3<f32>":{type:"f32",components:3},"vec4<f32>":{type:"f32",components:4},"vec2<f16>":{type:"f16",components:2},"vec3<f16>":{type:"f16",components:3},"vec4<f16>":{type:"f16",components:4},"vec2<i32>":{type:"i32",components:2},"vec3<i32>":{type:"i32",components:3},"vec4<i32>":{type:"i32",components:4},"vec2<u32>":{type:"u32",components:2},"vec3<u32>":{type:"u32",components:3},"vec4<u32>":{type:"u32",components:4},"mat2x2<f32>":{type:"f32",components:4},"mat2x3<f32>":{type:"f32",components:6},"mat2x4<f32>":{type:"f32",components:8},"mat3x2<f32>":{type:"f32",components:6},"mat3x3<f32>":{type:"f32",components:9},"mat3x4<f32>":{type:"f32",components:12},"mat4x2<f32>":{type:"f32",components:8},"mat4x3<f32>":{type:"f32",components:12},"mat4x4<f32>":{type:"f32",components:16},"mat2x2<f16>":{type:"f16",components:4},"mat2x3<f16>":{type:"f16",components:6},"mat2x4<f16>":{type:"f16",components:8},"mat3x2<f16>":{type:"f16",components:6},"mat3x3<f16>":{type:"f16",components:9},"mat3x4<f16>":{type:"f16",components:12},"mat4x2<f16>":{type:"f16",components:8},"mat4x3<f16>":{type:"f16",components:12},"mat4x4<f16>":{type:"f16",components:16},"mat2x2<i32>":{type:"i32",components:4},"mat2x3<i32>":{type:"i32",components:6},"mat2x4<i32>":{type:"i32",components:8},"mat3x2<i32>":{type:"i32",components:6},"mat3x3<i32>":{type:"i32",components:9},"mat3x4<i32>":{type:"i32",components:12},"mat4x2<i32>":{type:"i32",components:8},"mat4x3<i32>":{type:"i32",components:12},"mat4x4<i32>":{type:"i32",components:16},"mat2x2<u32>":{type:"u32",components:4},"mat2x3<u32>":{type:"u32",components:6},"mat2x4<u32>":{type:"u32",components:8},"mat3x2<u32>":{type:"u32",components:6},"mat3x3<u32>":{type:"u32",components:9},"mat3x4<u32>":{type:"u32",components:12},"mat4x2<u32>":{type:"u32",components:8},"mat4x3<u32>":{type:"u32",components:12},"mat4x4<u32>":{type:"u32",components:16}},Sb={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>"},Pb={vec2i:"vec2<i32>",vec3i:"vec3<i32>",vec4i:"vec4<i32>",vec2u:"vec2<u32>",vec3u:"vec3<u32>",vec4u:"vec4<u32>",vec2f:"vec2<f32>",vec3f:"vec3<f32>",vec4f:"vec4<f32>",vec2h:"vec2<f16>",vec3h:"vec3<f16>",vec4h:"vec4<f16>",mat2x2f:"mat2x2<f32>",mat2x3f:"mat2x3<f32>",mat2x4f:"mat2x4<f32>",mat3x2f:"mat3x2<f32>",mat3x3f:"mat3x3<f32>",mat3x4f:"mat3x4<f32>",mat4x2f:"mat4x2<f32>",mat4x3f:"mat4x3<f32>",mat4x4f:"mat4x4<f32>",mat2x2i:"mat2x2<i32>",mat2x3i:"mat2x3<i32>",mat2x4i:"mat2x4<i32>",mat3x2i:"mat3x2<i32>",mat3x3i:"mat3x3<i32>",mat3x4i:"mat3x4<i32>",mat4x2i:"mat4x2<i32>",mat4x3i:"mat4x3<i32>",mat4x4i:"mat4x4<i32>",mat2x2u:"mat2x2<u32>",mat2x3u:"mat2x3<u32>",mat2x4u:"mat2x4<u32>",mat3x2u:"mat3x2<u32>",mat3x3u:"mat3x3<u32>",mat3x4u:"mat3x4<u32>",mat4x2u:"mat4x2<u32>",mat4x3u:"mat4x3<u32>",mat4x4u:"mat4x4<u32>",mat2x2h:"mat2x2<f16>",mat2x3h:"mat2x3<f16>",mat2x4h:"mat2x4<f16>",mat3x2h:"mat3x2<f16>",mat3x3h:"mat3x3<f16>",mat3x4h:"mat3x4<f16>",mat4x2h:"mat4x2<f16>",mat4x3h:"mat4x3<f16>",mat4x4h:"mat4x4<f16>"};function Ta(n,e={}){const t={...n},i=e.layout??"std140",r={};let s=0;for(const[o,a]of Object.entries(t))s=Ao(r,o,a,s,i);return s=Me(s,Ze(t,i)),{layout:i,byteLength:s*4,uniformTypes:t,fields:r}}function $r(n,e){const t=Pa(n),i=Sa(t),r=/^mat(\d)x(\d)<.+>$/.exec(t);if(r){const o=Number(r[1]),a=Number(r[2]),c=Yc(a,t,i.type),l=Ab(c.size,c.alignment,e);return{alignment:c.alignment,size:o*l,components:o*a,columns:o,rows:a,columnStride:l,shaderType:t,type:i.type}}const s=/^vec(\d)<.+>$/.exec(t);return s?Yc(Number(s[1]),t,i.type):{alignment:1,size:1,components:1,columns:1,rows:1,columnStride:1,shaderType:t,type:i.type}}function Wf(n){return!!n&&typeof n=="object"&&!Array.isArray(n)}function Ao(n,e,t,i,r){if(typeof t=="string"){const s=$r(t,r),o=Me(i,s.alignment);return n[e]={offset:o,...s},o+s.size}if(Array.isArray(t)){if(Array.isArray(t[0]))throw new Error(`Nested arrays are not supported for ${e}`);const s=t[0],o=t[1],a=Yf(s,r),c=Me(i,Ze(t,r));for(let l=0;l<o;l++)Ao(n,`${e}[${l}]`,s,c+l*a,r);return c+a*o}if(Wf(t)){const s=Ze(t,r);let o=Me(i,s);for(const[a,c]of Object.entries(t))o=Ao(n,`${e}.${a}`,c,o,r);return Me(o,s)}throw new Error(`Unsupported CompositeShaderType for ${e}`)}function Hf(n,e){if(typeof n=="string")return $r(n,e).size;if(Array.isArray(n)){const i=n[0],r=n[1];if(Array.isArray(i))throw new Error("Nested arrays are not supported");return Yf(i,e)*r}let t=0;for(const i of Object.values(n)){const r=i;t=Me(t,Ze(r,e)),t+=Hf(r,e)}return Me(t,Ze(n,e))}function Ze(n,e){if(typeof n=="string")return $r(n,e).alignment;if(Array.isArray(n)){const i=n[0],r=Ze(i,e);return qf(e)?Math.max(r,4):r}let t=1;for(const i of Object.values(n)){const r=Ze(i,e);t=Math.max(t,r)}return Lb(e)?Math.max(t,4):t}function Yc(n,e,t,i){return{alignment:n===2?2:4,size:n===3?3:n,components:n,columns:1,rows:n,columnStride:n===3?3:n,shaderType:e,type:t}}function Yf(n,e){const t=Hf(n,e),i=Ze(n,e);return Tb(t,i,e)}function Tb(n,e,t){return Me(n,qf(t)?4:e)}function Ab(n,e,t){return t==="std140"?4:Me(n,e)}function qf(n){return n==="std140"||n==="wgsl-uniform"}function Lb(n){return n==="std140"||n==="wgsl-uniform"}let hi;function Xf(n){return(!hi||hi.byteLength<n)&&(hi=new ArrayBuffer(n)),hi}function Cb(n,e){const t=Xf(n.BYTES_PER_ELEMENT*e);return new n(t,0,e)}function Mb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ji(n){return Array.isArray(n)?n.length===0||typeof n[0]=="number":Mb(n)}class Ib{constructor(e){h(this,"layout");this.layout=e}has(e){return!!this.layout.fields[e]}get(e){const t=this.layout.fields[e];return t?{offset:t.offset,size:t.size}:void 0}getFlatUniformValues(e){const t={};for(const[i,r]of Object.entries(e)){const s=this.layout.uniformTypes[i];s?this._flattenCompositeValue(t,i,s,r):this.layout.fields[i]&&(t[i]=r)}return t}getData(e){const t=Xf(this.layout.byteLength);new Uint8Array(t,0,this.layout.byteLength).fill(0);const i={i32:new Int32Array(t),u32:new Uint32Array(t),f32:new Float32Array(t),f16:new Uint16Array(t)},r=this.getFlatUniformValues(e);for(const[s,o]of Object.entries(r))this._writeLeafValue(i,s,o);return new Uint8Array(t,0,this.layout.byteLength)}_flattenCompositeValue(e,t,i,r){if(r!==void 0){if(typeof i=="string"||this.layout.fields[t]){e[t]=r;return}if(Array.isArray(i)){const s=i[0],o=i[1];if(Array.isArray(s))throw new Error(`Nested arrays are not supported for ${t}`);if(typeof s=="string"&&Ji(r)){this._flattenPackedArray(e,t,s,o,r);return}if(!Array.isArray(r)){S.warn(`Unsupported uniform array value for ${t}:`,r)();return}for(let a=0;a<Math.min(r.length,o);a++){const c=r[a];c!==void 0&&this._flattenCompositeValue(e,`${t}[${a}]`,s,c)}return}if(Wf(i)&&Rb(r)){for(const[s,o]of Object.entries(r)){if(o===void 0)continue;const a=`${t}.${s}`;this._flattenCompositeValue(e,a,i[s],o)}return}S.warn(`Unsupported uniform value for ${t}:`,r)()}}_flattenPackedArray(e,t,i,r,s){const o=s,c=$r(i,this.layout.layout).components;for(let l=0;l<r;l++){const u=l*c;if(u>=o.length)break;c===1?e[`${t}[${l}]`]=Number(o[u]):e[`${t}[${l}]`]=Bb(s,u,u+c)}}_writeLeafValue(e,t,i){const r=this.layout.fields[t];if(!r){S.warn(`Uniform ${t} not found in layout`)();return}const{type:s,components:o,columns:a,rows:c,offset:l,columnStride:u}=r,f=e[s];if(o===1){f[l]=Number(i);return}const d=i;if(a===1){for(let p=0;p<o;p++)f[l+p]=Number(d[p]??0);return}let g=0;for(let p=0;p<a;p++){const m=l+p*u;for(let _=0;_<c;_++)f[m+_]=Number(d[g++]??0)}}}function Rb(n){return!!n&&typeof n=="object"&&!Array.isArray(n)&&!ArrayBuffer.isView(n)}function Bb(n,e,t){return Array.prototype.slice.call(n,e,t)}const Ob=128;function kb(n,e,t=16){if(n===e)return!0;const i=n,r=e;if(!Ji(i)||!Ji(r)||i.length!==r.length)return!1;const s=Math.min(t,Ob);if(i.length>s)return!1;for(let o=0;o<i.length;++o)if(r[o]!==i[o])return!1;return!0}function Db(n){return Ji(n)?n.slice():n}class Fb{constructor(e){h(this,"name");h(this,"uniforms",{});h(this,"modifiedUniforms",{});h(this,"modified",!0);h(this,"bindingLayout",{});h(this,"needsRedraw","initialized");var t;if(this.name=(e==null?void 0:e.name)||"unnamed",e!=null&&e.name&&(e!=null&&e.shaderLayout)){const i=(t=e==null?void 0:e.shaderLayout.bindings)==null?void 0:t.find(s=>s.type==="uniform"&&s.name===(e==null?void 0:e.name));if(!i)throw new Error(e==null?void 0:e.name);const r=i;for(const s of r.uniforms||[])this.bindingLayout[s.name]=s}}setUniforms(e){for(const[t,i]of Object.entries(e))this._setUniform(t,i)&&!this.needsRedraw&&this.setNeedsRedraw(`${this.name}.${t}=${i}`)}setNeedsRedraw(e){this.needsRedraw=this.needsRedraw||e}getAllUniforms(){return this.modifiedUniforms={},this.needsRedraw=!1,this.uniforms||{}}_setUniform(e,t){return kb(this.uniforms[e],t)?!1:(this.uniforms[e]=Db(t),this.modifiedUniforms[e]=!0,this.modified=!0,!0)}}const Nb=1024;class Zf{constructor(e,t){h(this,"device");h(this,"uniformBlocks",new Map);h(this,"shaderBlockLayouts",new Map);h(this,"shaderBlockWriters",new Map);h(this,"uniformBuffers",new Map);this.device=e;for(const[i,r]of Object.entries(t)){const s=i,o=Ta(r.uniformTypes??{},{layout:r.layout??$b(e)}),a=new Ib(o);this.shaderBlockLayouts.set(s,o),this.shaderBlockWriters.set(s,a);const c=new Fb({name:i});c.setUniforms(a.getFlatUniformValues(r.defaultUniforms||{})),this.uniformBlocks.set(s,c)}}destroy(){for(const e of this.uniformBuffers.values())e.destroy()}setUniforms(e,t){var i;for(const[r,s]of Object.entries(e)){const o=r,a=this.shaderBlockWriters.get(o),c=a==null?void 0:a.getFlatUniformValues(s||{});(i=this.uniformBlocks.get(o))==null||i.setUniforms(c||{})}this.updateUniformBuffers(t)}getUniformBufferByteLength(e){var i;const t=((i=this.shaderBlockLayouts.get(e))==null?void 0:i.byteLength)||0;return Math.max(t,Nb)}getUniformBufferData(e){var r;const t=((r=this.uniformBlocks.get(e))==null?void 0:r.getAllUniforms())||{},i=this.shaderBlockWriters.get(e);return(i==null?void 0:i.getData(t))||new Uint8Array(0)}createUniformBuffer(e,t){t&&this.setUniforms(t);const i=this.getUniformBufferByteLength(e),r=this.device.createBuffer({usage:k.UNIFORM|k.COPY_DST,byteLength:i}),s=this.getUniformBufferData(e);return r.write(s),r}getManagedUniformBuffer(e){if(!this.uniformBuffers.get(e)){const t=this.getUniformBufferByteLength(e),i=this.device.createBuffer({usage:k.UNIFORM|k.COPY_DST,byteLength:t});this.uniformBuffers.set(e,i)}return this.uniformBuffers.get(e)}updateUniformBuffers(e){let t=!1;for(const i of this.uniformBlocks.keys()){const r=this.updateUniformBuffer(i,e);t||(t=r)}return t&&S.log(3,`UniformStore.updateUniformBuffers(): ${t}`)(),t}updateUniformBuffer(e,t){var o;const i=this.uniformBlocks.get(e);let r=this.uniformBuffers.get(e),s=!1;if(r&&(i!=null&&i.needsRedraw)){s||(s=i.needsRedraw);const a=this.getUniformBufferData(e);if(r=this.uniformBuffers.get(e),r&&(t?this.device.writeBufferViaCommandEncoder(t,r,a):r.write(a)),S.level>=4){const c=(o=this.uniformBlocks.get(e))==null?void 0:o.getAllUniforms();S.log(4,`Writing to uniform buffer ${String(e)}`,a,c)()}}return s}}function $b(n){return n.type==="webgpu"?"wgsl-uniform":"std140"}function Lo(n){return n.attributes?n.attributes.map(e=>e.attribute):[n.name]}function Ub(n){return Object.fromEntries(n.attributes.map(e=>[e.name,e.location]))}function qc(n){let e=1/0;for(const t of n)t!==void 0&&(e=Math.min(e,t));return e}function zb(n,e,t){Gb(e);const i=new Map;for(const r of e){const s=Vb(r);if(r.attributes)for(const o of r.attributes)i.has(o.attribute)||i.set(o.attribute,{bufferName:r.name,stepMode:r.stepMode,vertexFormat:o.format,byteOffset:o.byteOffset,byteStride:s});else r.format&&!i.has(r.name)&&i.set(r.name,{bufferName:r.name,stepMode:r.stepMode,vertexFormat:r.format,byteOffset:0,byteStride:s})}return n.attributes.map(r=>{const s=i.get(r.name);!s&&(t!=null&&t.warnOnMissingBufferLayout)&&S.warn(`layout for attribute "${r.name}" not present in buffer layout`)();const o=en.getAttributeShaderTypeInfo(r.type),a=(s==null?void 0:s.vertexFormat)||te.getCompatibleVertexFormat(o);return{attributeName:r.name,bufferName:(s==null?void 0:s.bufferName)||r.name,location:r.location,vertexFormat:a,byteOffset:(s==null?void 0:s.byteOffset)??0,byteStride:(s==null?void 0:s.byteStride)??te.getVertexFormatInfo(a).byteLength,stepMode:(s==null?void 0:s.stepMode)||r.stepMode||(r.name.startsWith("instance")?"instance":"vertex")}}).sort((r,s)=>r.location-s.location)}function Gb(n){for(const e of n)(e.attributes&&e.format||!e.attributes&&!e.format)&&S.warn(`BufferLayout ${e.name} must have either 'attributes' or 'format' field`)()}function Vb(n){if(typeof n.byteStride=="number")return n.byteStride;if(n.attributes){let e=0;for(const t of n.attributes)e+=te.getVertexFormatInfo(t.format).byteLength;return e}return te.getVertexFormatInfo(n.format).byteLength}function Kf(n,e){const t={},i=zb(n,e,{warnOnMissingBufferLayout:!0});for(const r of i){const s=jb(n,r);t[r.attributeName]=s}return t}function jb(n,e){const t=Wb(n,e.attributeName),i=en.getAttributeShaderTypeInfo(t.type),r=e.vertexFormat,s=te.getVertexFormatInfo(r);return{attributeName:e.attributeName,bufferName:e.bufferName,location:t.location,shaderType:t.type,primitiveType:i.primitiveType,shaderComponents:i.components,vertexFormat:r,bufferDataType:s.type,bufferComponents:s.components,normalized:s.normalized,integer:i.integer,stepMode:e.stepMode,byteOffset:e.byteOffset,byteStride:e.byteStride}}function Wb(n,e){const t=n.attributes.find(i=>i.name===e);return t||S.warn(`shader layout attribute "${e}" not present in shader`)(),t||null}const Hb=/^(vs|fs):(?:#(?:decl|main-start|main-end)|[A-Za-z_][\w-]*)$/;function Qf(n=[],e){const t=[],i={},r={},s={},o={};for(const a of n)Xc({modules:t,defines:i,injections:r,vertexInputs:s,varyings:o},a),Xc({modules:t,defines:i,injections:r,vertexInputs:s,varyings:o},a[e]);for(const a of Object.keys(o))if(s[a])throw new Error(`ShaderPlugin name "${a}" cannot be both a vertex input and a varying`);return{modules:t,defines:i,injections:r,vertexInputs:s,varyings:o}}function Jf(n=[],e=[]){const t=[...n],i=new Set(t.map(r=>r.name));for(const r of e)i.has(r.name)||(t.push(r),i.add(r.name));return t}function Xc(n,e){var t;if(e){(t=e.modules)!=null&&t.length&&n.modules.push(...e.modules),e.defines&&Object.assign(n.defines,e.defines);for(const[i,r]of Object.entries(e.vertexInputs||{})){Zc(i,"vertex input");const s=n.vertexInputs[i];if(s&&s!==r)throw new Error(`ShaderPlugin vertex input "${i}" has conflicting types "${s}" and "${r}"`);n.vertexInputs[i]=r}for(const[i,r]of Object.entries(e.varyings||{})){Zc(i,"varying");const s=Yb(i,r),o=n.varyings[i];if(o&&(o.type!==s.type||o.interpolation!==s.interpolation))throw new Error(`ShaderPlugin varying "${i}" has conflicting declarations "${o.type}/${o.interpolation}" and "${s.type}/${s.interpolation}"`);n.varyings[i]=s}for(const i of e.injections||[])qb(i.target),n.injections[i.target]||(n.injections[i.target]=[]),n.injections[i.target].push({injection:i.injection,order:i.order??0})}}function Zc(n,e){if(!/^[A-Za-z_][A-Za-z0-9_]*$/.test(n)||n.startsWith("_luma_"))throw new Error(`ShaderPlugin ${e} "${n}" must be a valid non-reserved identifier`)}function Yb(n,e){const{primitiveType:t}=en.getAttributeShaderTypeInfo(e.type),i=t==="i32"||t==="u32",r=e.interpolation||(i?"flat":"smooth");if(i&&r==="smooth")throw new Error(`ShaderPlugin integer varying "${n}" must use flat interpolation`);return{type:e.type,interpolation:r}}function qb(n){if(!Hb.test(n))throw new Error(`ShaderPlugin injection target "${n}" must be a named shader anchor or hook`)}const Xb=/^(?:uniform\s+)?(?:(?:lowp|mediump|highp)\s+)?[A-Za-z0-9_]+(?:<[^>]+>)?\s+([A-Za-z0-9_]+)(?:\s*\[[^\]]+\])?\s*;/,Zb=/((?:layout\s*\([^)]*\)\s*)*)uniform\s+([A-Za-z_][A-Za-z0-9_]*)\s*\{([\s\S]*?)\}\s*([A-Za-z_][A-Za-z0-9_]*)?\s*;/g;function Aa(n){return`${n.name}Uniforms`}function Kb(n,e){const t=e==="wgsl"?n.source:e==="vertex"?n.vs:n.fs;if(!t)return null;const i=Aa(n);return ty(t,e==="wgsl"?"wgsl":"glsl",i)}function Qb(n,e){const t=Object.keys(n.uniformTypes||{});if(!t.length)return null;const i=Kb(n,e);return i?{moduleName:n.name,uniformBlockName:Aa(n),stage:e,expectedUniformNames:t,actualUniformNames:i,matches:ry(t,i)}:null}function Jb(n,e,t={}){var s,o;const i=Qb(n,e);if(!i||i.matches)return i;const r=sy(i);return(o=(s=t.log)==null?void 0:s.error)==null||o.call(s,r,i)(),t.throwOnError!==!1&&Qt(!1,r),i}function La(n){var i;const e=[],t=oy(n);for(const r of t.matchAll(Zb)){const s=((i=r[1])==null?void 0:i.trim())||null;e.push({blockName:r[2],body:r[3],instanceName:r[4]||null,layoutQualifier:s,hasLayoutQualifier:!!s,isStd140:!!(s&&/\blayout\s*\([^)]*\bstd140\b[^)]*\)/.exec(s))})}return e}function ey(n,e,t,i){var o;const r=La(n).filter(a=>!a.isStd140),s=new Set;for(const a of r){if(s.has(a.blockName))continue;s.add(a.blockName);const c="",l=a.hasLayoutQualifier?`declares ${ay(a.layoutQualifier)} instead of layout(std140)`:"does not declare layout(std140)",u=`${c}${e} shader uniform block ${a.blockName} ${l}. luma.gl host-side shader block packing assumes explicit layout(std140) for GLSL uniform blocks. Add \`layout(std140)\` to the block declaration.`;(o=t==null?void 0:t.warn)==null||o.call(t,u,a)()}return r}function ty(n,e,t){const i=e==="wgsl"?ny(n,t):iy(n,t);if(!i)return null;const r=[];for(const s of i.split(`
`)){const o=s.replace(/\/\/.*$/,"").trim();if(!o||o.startsWith("#"))continue;const a=e==="wgsl"?o.match(/^([A-Za-z0-9_]+)\s*:/):o.match(Xb);a&&r.push(a[1])}return r}function ny(n,e){const t=new RegExp(`\\bstruct\\s+${e}\\b`,"m").exec(n);if(!t)return null;const i=n.indexOf("{",t.index);if(i<0)return null;let r=0;for(let s=i;s<n.length;s++){const o=n[s];if(o==="{"){r++;continue}if(o==="}"&&(r--,r===0))return n.slice(i+1,s)}return null}function iy(n,e){const t=La(n).find(i=>i.blockName===e);return(t==null?void 0:t.body)||null}function ry(n,e){if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0}function sy(n){const{expectedUniformNames:e,actualUniformNames:t}=n,i=e.filter(a=>!t.includes(a)),r=t.filter(a=>!e.includes(a)),s=[`Expected ${e.length} fields, found ${t.length}.`],o=cy(e,t);return o&&s.push(o),i.length&&s.push(`Missing from shader block (${i.length}): ${Kc(i)}.`),r.length&&s.push(`Unexpected in shader block (${r.length}): ${Kc(r)}.`),e.length<=12&&t.length<=12&&(i.length||r.length)&&(s.push(`Expected: ${e.join(", ")}.`),s.push(`Actual: ${t.join(", ")}.`)),`${n.moduleName}: ${n.stage} shader uniform block ${n.uniformBlockName} does not match module.uniformTypes. ${s.join(" ")}`}function oy(n){return n.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"")}function ay(n){return n.replace(/\s+/g," ").trim()}function cy(n,e){const t=Math.min(n.length,e.length);for(let i=0;i<t;i++)if(n[i]!==e[i])return`First mismatch at field ${i+1}: expected ${n[i]}, found ${e[i]}.`;return n.length>e.length?`Shader block ends after field ${e.length}; expected next field ${n[e.length]}.`:e.length>n.length?`Shader block has extra field ${e.length}: ${e[n.length]}.`:null}function Kc(n,e=8){if(n.length<=e)return n.join(", ");const t=n.length-e;return`${n.slice(0,e).join(", ")}, ... (${t} more)`}function ly(n){switch(n==null?void 0:n.gpu.toLowerCase()){case"apple":return`#define APPLE_GPU
// Apple optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"nvidia":return`#define NVIDIA_GPU
// Nvidia optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
`;case"intel":return`#define INTEL_GPU
// Intel optimizes away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Intel's built-in 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// Intel GPU doesn't have full 32 bits precision in same cases, causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`;case"amd":return`#define AMD_GPU
`;default:return`#define DEFAULT_GPU
// Prevent driver from optimizing away the calculation necessary for emulated fp64
#define LUMA_FP64_CODE_ELIMINATION_WORKAROUND 1
// Headless Chrome's software shader 'tan' function doesn't have acceptable precision
#define LUMA_FP32_TAN_PRECISION_WORKAROUND 1
// If the GPU doesn't have full 32 bits precision, will causes overflow
#define LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND 1
`}}function uy(n,e){var i;if(Number(((i=n.match(/^#version[ \t]+(\d+)/m))==null?void 0:i[1])||100)!==300)throw new Error("luma.gl v9 only supports GLSL 3.00 shader sources");switch(e){case"vertex":return n=Qc(n,fy),n;case"fragment":return n=Qc(n,hy),n;default:throw new Error(e)}}const eh=[[/^(#version[ \t]+(100|300[ \t]+es))?[ \t]*\n/,`#version 300 es
`],[/\btexture(2D|2DProj|Cube)Lod(EXT)?\(/g,"textureLod("],[/\btexture(2D|2DProj|Cube)(EXT)?\(/g,"texture("]],fy=[...eh,[Co("attribute"),"in $1"],[Co("varying"),"out $1"]],hy=[...eh,[Co("varying"),"in $1"]];function Qc(n,e){for(const[t,i]of e)n=n.replace(t,i);return n}function Co(n){return new RegExp(`\\b${n}[ \\t]+(\\w+[ \\t]+\\w+(\\[\\w+\\])?;)`,"g")}function Mo(n,e,t="glsl"){let i="";for(const r in n){const s=n[r];if(i+=`${t==="wgsl"?"fn":"void"} ${s.signature} {
`,s.header&&(i+=`  ${s.header}`),e[r]){const a=e[r];a.sort((c,l)=>c.order-l.order);for(const c of a)i+=`  ${c.injection}
`}s.footer&&(i+=`  ${s.footer}`),i+=`}
`}return i}function th(n){const e={vertex:{},fragment:{}};for(const t of n){let i,r;typeof t!="string"?(i=t,r=i.hook):(i={},r=t),r=r.trim();const s=r.indexOf(":"),o=r.slice(0,s),a=r.slice(s+1),c=r.replace(/\(.+/,""),l=Object.assign(i,{signature:a});switch(o){case"vs":e.vertex[c]=l;break;case"fs":e.fragment[c]=l;break;default:throw new Error(o)}}return e}function dy(n,e){return{name:gy(n,e),language:"glsl",version:py(n)}}function gy(n,e="unnamed"){const i=/#define[^\S\r\n]*SHADER_NAME[^\S\r\n]*([A-Za-z0-9_-]+)\s*/.exec(n);return i?i[1]:e}function py(n){let e=100;const t=n.match(/[^\s]+/g);if(t&&t.length>=2&&t[0]==="#version"){const i=parseInt(t[1],10);Number.isFinite(i)&&(e=i)}if(e!==100&&e!==300)throw new Error(`Invalid GLSL version ${e}`);return e}const Jc=[new RegExp(`@binding\\(\\s*(\\d+)\\s*\\)\\s*@group\\(\\s*(\\d+)\\s*\\)\\s*${pe}\\s*:\\s*([^;]+);`,"g"),new RegExp(`@group\\(\\s*(\\d+)\\s*\\)\\s*@binding\\(\\s*(\\d+)\\s*\\)\\s*${pe}\\s*:\\s*([^;]+);`,"g")];function nh(n,e=[]){var s;const t=Dr(n),i=new Map;for(const o of e)i.set(el(o.name,o.group,o.location),o.moduleName);const r=[];for(const o of Jc){o.lastIndex=0;let a;for(a=o.exec(t);a;){const c=o===Jc[0],l=Number(a[c?1:2]),u=Number(a[c?2:1]),f=(s=a[3])==null?void 0:s.trim(),d=a[4],g=a[5].trim(),p=i.get(el(d,u,l));r.push(my({name:d,group:u,binding:l,owner:p?"module":"application",moduleName:p,accessDeclaration:f,resourceType:g})),a=o.exec(t)}}return r.sort((o,a)=>o.group!==a.group?o.group-a.group:o.binding!==a.binding?o.binding-a.binding:o.name.localeCompare(a.name))}function my(n){const e={name:n.name,group:n.group,binding:n.binding,owner:n.owner,kind:"unknown",moduleName:n.moduleName,resourceType:n.resourceType};if(n.accessDeclaration){const t=n.accessDeclaration.split(",").map(i=>i.trim());if(t[0]==="uniform")return{...e,kind:"uniform",access:"uniform"};if(t[0]==="storage"){const i=t[1]||"read_write";return{...e,kind:i==="read"?"read-only-storage":"storage",access:i}}}return n.resourceType==="sampler"||n.resourceType==="sampler_comparison"?{...e,kind:"sampler",samplerKind:n.resourceType==="sampler_comparison"?"comparison":"filtering"}:n.resourceType.startsWith("texture_storage_")?{...e,kind:"storage-texture",access:by(n.resourceType),viewDimension:tl(n.resourceType)}:n.resourceType.startsWith("texture_")?{...e,kind:"texture",viewDimension:tl(n.resourceType),sampleType:_y(n.resourceType),multisampled:n.resourceType.startsWith("texture_multisampled_")}:e}function el(n,e,t){return`${e}:${t}:${n}`}function tl(n){if(n.includes("cube_array"))return"cube-array";if(n.includes("2d_array"))return"2d-array";if(n.includes("cube"))return"cube";if(n.includes("3d"))return"3d";if(n.includes("2d"))return"2d";if(n.includes("1d"))return"1d"}function _y(n){if(n.startsWith("texture_depth_"))return"depth";if(n.includes("<i32>"))return"sint";if(n.includes("<u32>"))return"uint";if(n.includes("<f32>"))return"float"}function by(n){const e=/,\s*([A-Za-z_][A-Za-z0-9_]*)\s*>$/.exec(n);return e==null?void 0:e[1]}const ot="([a-zA-Z_][a-zA-Z0-9_]*)",yy=/^\s*\#\s*if\s+(.+?)\s*(?:\/\/.*)?$/,wy=new RegExp(`^\\s*\\#\\s*ifdef\\s*${ot}\\s*$`),vy=new RegExp(`^\\s*\\#\\s*ifndef\\s*${ot}\\s*(?:\\/\\/.*)?$`),xy=/^\s*\#\s*else\s*(?:\/\/.*)?$/,Ey=/^\s*\#\s*endif\s*$/,Sy=new RegExp(`^\\s*\\#\\s*ifdef\\s*${ot}\\s*(?:\\/\\/.*)?$`),Py=/^\s*\#\s*endif\s*(?:\/\/.*)?$/;function Dn(n,e){var o,a;const t=n.split(`
`),i=[],r=[];let s=!0;for(const c of t){const l=c.match(yy),u=c.match(Sy)||c.match(wy),f=c.match(vy),d=c.match(xy),g=c.match(Py)||c.match(Ey);if(l){const p=Ty(l[1],(e==null?void 0:e.defines)||{}),m=s&&p;r.push({parentActive:s,branchTaken:p,active:m}),s=m}else if(u||f){const p=(o=u||f)==null?void 0:o[1],m=!!((a=e==null?void 0:e.defines)!=null&&a[p]),_=u?m:!m,w=s&&_;r.push({parentActive:s,branchTaken:_,active:w}),s=w}else if(d){const p=r[r.length-1];if(!p)throw new Error("Encountered #else without matching #if, #ifdef or #ifndef");p.active=p.parentActive&&!p.branchTaken,p.branchTaken=!0,s=p.active}else g?(r.pop(),s=r.length?r[r.length-1].active:!0):s&&i.push(c)}if(r.length>0)throw new Error("Unterminated conditional block in shader source");return i.join(`
`)}function Ty(n,e){const t=n.trim();if(/^[+-]?\d+(?:\.\d+)?$/.test(t))return Number(t)!==0;if(t==="true")return!0;if(t==="false")return!1;const i=t.match(new RegExp(`^!\\s*${ot}$`));if(i)return!e[i[1]];const r=t.match(new RegExp(`^${ot}$`));if(r)return!!e[r[1]];const s=t.match(new RegExp(`^defined\\s*\\(\\s*${ot}\\s*\\)$`));if(s)return e[s[1]]!==void 0;const o=t.match(new RegExp(`^!\\s*defined\\s*\\(\\s*${ot}\\s*\\)$`));if(o)return e[o[1]]===void 0;throw new Error(`Unsupported #if expression "${n}"`)}function Ay(n,e){const t=[];for(const[i,r]of Object.entries(e))Cy(n,i),t.push(`in ${Ca(r)} ${i};`);return t.join(`
`)}function Ly(n,e,t){const i=Object.entries(t);if(i.length===0)return{source:n,declarations:"",initialization:""};const r=My(n,e),s=n.slice(r.openParenthesis+1,r.closeParenthesis),o=Iy(n,s),a=new Set(o.locations),c=[],l=[],u=[];for(const[m,_]of i){if(o.names.has(m)||Oy(n,m))throw new Error(`ShaderPlugin vertex input "${m}" conflicts with an existing WGSL shader input or variable`);const w=ky(a);a.add(w);const b=`_luma_${m}`;c.push(`@location(${w}) ${b}: ${_}`),l.push(`var<private> ${m}: ${_};`),u.push(`${m} = ${b};`)}const f=s.trim()?`,
  `:`
  `,d=s.trim()?"":`
`,g=`${s}${f}${c.join(`,
  `)}${d}`;return{source:n.slice(0,r.openParenthesis+1)+g+n.slice(r.closeParenthesis),declarations:l.join(`
`),initialization:u.join(`
`)}}function Ca(n){const{primitiveType:e,components:t}=en.getAttributeShaderTypeInfo(n),i=e==="i32"?"int":e==="u32"?"uint":"float";return t===1?i:`${i==="int"?"i":i==="uint"?"u":""}vec${t}`}function Cy(n,e){const t=Ur(e);if(new RegExp(`\\b(?:in|attribute)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${t}\\s*(?:\\[|;)`).test(n))throw new Error(`ShaderPlugin vertex input "${e}" conflicts with an existing GLSL input`)}function My(n,e){const i=new RegExp(`\\bfn\\s+${Ur(e)}\\s*\\(`,"g").exec(n);if(!i)throw new Error(`ShaderPlugin vertex inputs require WGSL vertex entry point "${e}"`);const r=n.indexOf("(",i.index),s=ih(n,r,"(",")");if(s<0)throw new Error(`Unable to parse WGSL vertex entry point "${e}" parameters`);return{openParenthesis:r,closeParenthesis:s}}function Iy(n,e){const t=nl(e),i=new Set(il(e)),r=Ry(e);for(const s of r){const o=By(n,s);if(o!==null){t.push(...nl(o));for(const a of il(o))i.add(a)}}return{locations:t,names:i}}function nl(n){const e=[],t=/@location\s*\(\s*(\d+)\s*\)/g;let i=t.exec(n);for(;i;)e.push(Number(i[1])),i=t.exec(n);return e}function il(n){const e=[],t=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm;let i=t.exec(n);for(;i;)e.push(i[1]),i=t.exec(n);return e}function Ry(n){const e=[],t=/:\s*([A-Za-z_][\w]*)\b/g;let i=t.exec(n);for(;i;)e.push(i[1]),i=t.exec(n);return e}function By(n,e){const i=new RegExp(`\\bstruct\\s+${Ur(e)}\\s*\\{`,"g").exec(n);if(!i)return null;const r=n.indexOf("{",i.index),s=ih(n,r,"{","}");return s<0?null:n.slice(r+1,s)}function Oy(n,e){const t=Ur(e),i=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${t}\\b`,"g");let r=i.exec(n);for(;r;){if(Dy(n,r.index)===0)return!0;r=i.exec(n)}return!1}function ky(n){let e=0;for(;n.has(e);)e++;return e}function ih(n,e,t,i){let r=0,s=0,o=!1;for(let a=e;a<n.length;a++){const c=n[a],l=n[a+1];if(o){c===`
`&&(o=!1);continue}if(s>0){c==="/"&&l==="*"?(s++,a++):c==="*"&&l==="/"&&(s--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){s=1,a++;continue}if(c===t&&r++,c===i&&--r===0)return a}return-1}function Dy(n,e){let t=0,i=0,r=!1;for(let s=0;s<e;s++){const o=n[s],a=n[s+1];if(r){o===`
`&&(r=!1);continue}if(i>0){o==="/"&&a==="*"?(i++,s++):o==="*"&&a==="/"&&(i--,s++);continue}o==="/"&&a==="/"?(r=!0,s++):o==="/"&&a==="*"?(i=1,s++):o==="{"?t++:o==="}"&&t--}return t}function Ur(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Fy(n,e,t){const i=[],r=[];for(const[s,o]of Object.entries(t)){Ky(n,s);const a=o.interpolation==="flat"?"flat ":"",c=e==="vertex"?"out":"in";i.push(`${a}${c} ${Ca(o.type)} ${s};`),e==="vertex"&&r.push(`${s} = ${Xy(o.type)};`)}return{declarations:i.join(`
`),initialization:r.join(`
`)}}function Ny(n,e,t,i){const r=Object.entries(i);if(r.length===0)return{source:n,declarations:"",vertexInitialization:"",fragmentInitialization:""};let s=n,o=di(s,e,"vertex");const a=$y(s,o);let c=di(s,t,"fragment");const l=Uy(s,c),u=fs(s,a),f=fs(s,l.type),d=new Set([...gi(o.parameters),...gi(u.body),...gi(c.parameters),...gi(f.body)]),g=new Set([...rl(u.body),...rl(f.body)]),p=[],m=[],_=[],w=[];for(const[x,E]of r){if(d.has(x)||Yy(s,x))throw new Error(`ShaderPlugin varying "${x}" conflicts with existing WGSL stage I/O or a module variable`);const P=qy(g);g.add(P);const A=E.interpolation==="flat"?" @interpolate(flat)":"";p.push(`  @location(${P})${A} ${x}: ${E.type},`),m.push(`var<private> ${x}: ${E.type};`),_.push(`${x} = ${Zy(E.type)};`),w.push(`${x} = ${l.name}.${x};`)}zy(s,a,o.openBrace,o.closeBrace),s=Gy(s,a,o,r.map(([x])=>x)),o=di(s,e,"vertex"),s=Vy(s,o,r.map(([x])=>x));const y=(a===l.type?[a]:[a,l.type]).map(x=>fs(s,x).closeBrace).sort((x,E)=>E-x);for(const x of y)s=s.slice(0,x)+`${p.join(`
`)}
`+s.slice(x);if(c=di(s,t,"fragment"),!new RegExp(`\\b${Et(l.name)}\\s*:`).test(c.parameters))throw new Error(`Unable to preserve WGSL fragment input "${l.name}"`);return{source:s,declarations:m.join(`
`),vertexInitialization:_.join(`
`),fragmentInitialization:w.join(`
`)}}function di(n,e,t){const r=new RegExp(`\\bfn\\s+${Et(e)}\\s*\\(`,"g").exec(n);if(!r)throw new Error(`ShaderPlugin varyings require WGSL ${t} entry point "${e}"`);const s=n.indexOf("(",r.index),o=er(n,s,"(",")"),a=n.indexOf("{",o),c=er(n,a,"{","}");if(o<0||a<0||c<0)throw new Error(`Unable to parse WGSL ${t} entry point "${e}"`);return{openParenthesis:s,closeParenthesis:o,openBrace:a,closeBrace:c,parameters:n.slice(s+1,o)}}function $y(n,e){const t=n.slice(e.closeParenthesis+1,e.openBrace),i=/->\s*([A-Za-z_][\w]*)\s*$/.exec(t.trim());if(!i||Ma(n,i[1])===null)throw new Error("ShaderPlugin varyings require the WGSL vertex entry point to return a named struct");return i[1]}function Uy(n,e){const t=[];for(const i of Hy(e.parameters,",")){const r=/(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:\s*([A-Za-z_][\w]*)\s*$/.exec(i.trim());r&&Ma(n,r[2])&&t.push({name:r[1],type:r[2]})}if(t.length!==1)throw new Error(`ShaderPlugin varyings require exactly one named WGSL fragment input struct; found ${t.length}`);return t[0]}function fs(n,e){const t=Ma(n,e);if(!t)throw new Error(`Unable to find WGSL stage I/O struct "${e}"`);return t}function Ma(n,e){const i=new RegExp(`\\bstruct\\s+${Et(e)}\\s*\\{`,"g").exec(n);if(!i)return null;const r=n.indexOf("{",i.index),s=er(n,r,"{","}");return s<0?null:{openBrace:r,closeBrace:s,body:n.slice(r+1,s)}}function zy(n,e,t,i){const r=new RegExp(`\\b${Et(e)}\\s*\\(`,"g");let s=r.exec(n);for(;s;){if(s.index<t||s.index>i)throw new Error(`ShaderPlugin varying output struct "${e}" is constructed outside the selected vertex entry point`);s=r.exec(n)}}function Gy(n,e,t,i){const r=new RegExp(`\\b${Et(e)}\\s*\\(`,"g"),s=[];let o=r.exec(n);for(;o;){if(o.index>t.openBrace&&o.index<t.closeBrace){const a=n.indexOf("(",o.index),c=er(n,a,"(",")");if(c<0||c>t.closeBrace)throw new Error(`Unable to parse WGSL output constructor "${e}"`);s.push({openParenthesis:a,closeParenthesis:c})}o=r.exec(n)}for(const a of s.sort((c,l)=>l.closeParenthesis-c.closeParenthesis)){const l=n.slice(a.openParenthesis+1,a.closeParenthesis).trim()?", ":"";n=n.slice(0,a.closeParenthesis)+l+i.join(", ")+n.slice(a.closeParenthesis)}return n}function Vy(n,e,t){const i=jy(n,e.openBrace+1,e.closeBrace);for(let r=i.length-1;r>=0;r--){const s=i[r],o=n.slice(s.expressionStart,s.semicolon).trim();if(!o)throw new Error("ShaderPlugin varying vertex entry point cannot use an empty return");const a=`_luma_vertexOutput${r}`,c=t.map(u=>`${a}.${u} = ${u};`).join(`
`),l=`{
var ${a} = ${o};
${c}
return ${a};
}`;n=n.slice(0,s.start)+l+n.slice(s.semicolon+1)}return n}function jy(n,e,t){const i=[];let r=e;for(;r<t;)if(r=Ia(n,r,t),n.slice(r,r+6)==="return"&&!/[A-Za-z0-9_]/.test(n[r+6]||"")){const s=r+6,o=Wy(n,s,t);if(o<0)throw new Error("Unable to parse WGSL return statement in selected vertex entry point");i.push({start:r,expressionStart:s,semicolon:o}),r=o+1}else r++;return i}function Wy(n,e,t){let i=0,r=0;for(let s=e;s<t;s++){const o=Ia(n,s,t);if(o!==s){s=o-1;continue}const a=n[s];if(a==="("&&i++,a===")"&&i--,a==="["&&r++,a==="]"&&r--,a===";"&&i===0&&r===0)return s}return-1}function Ia(n,e,t){let i=e;if(n[i]==="/"&&n[i+1]==="/"){const r=n.indexOf(`
`,i+2);return r<0||r>t?t:r+1}if(n[i]==="/"&&n[i+1]==="*"){let r=1;for(i+=2;i<t&&r>0;)n[i]==="/"&&n[i+1]==="*"?(r++,i+=2):n[i]==="*"&&n[i+1]==="/"?(r--,i+=2):i++}return i}function Hy(n,e){const t=[];let i=0,r=0,s=0;for(let o=0;o<n.length;o++){const a=n[o];a==="("&&r++,a===")"&&r--,a==="<"&&s++,a===">"&&s--,a===e&&r===0&&s===0&&(t.push(n.slice(i,o)),i=o+1)}return t.push(n.slice(i)),t}function rl(n){const e=[],t=/@location\s*\(\s*(\d+)\s*\)/g;let i=t.exec(n);for(;i;)e.push(Number(i[1])),i=t.exec(n);return e}function gi(n){const e=[],t=/(?:^|,)\s*(?:@[A-Za-z_][\w]*(?:\([^)]*\))?\s*)*([A-Za-z_][\w]*)\s*:/gm;let i=t.exec(n);for(;i;)e.push(i[1]),i=t.exec(n);return e}function Yy(n,e){const t=new RegExp(`\\b(?:var(?:<[^>]+>)?|let|const)\\s+${Et(e)}\\b`,"g");let i=t.exec(n);for(;i;){if(Qy(n,i.index)===0)return!0;i=t.exec(n)}return!1}function qy(n){let e=0;for(;n.has(e);)e++;return e}function Xy(n){const{primitiveType:e,components:t}=en.getAttributeShaderTypeInfo(n),i=e==="u32"?"0u":e==="i32"?"0":"0.0";return t===1?i:`${Ca(n)}(${i})`}function Zy(n){const{primitiveType:e,components:t}=en.getAttributeShaderTypeInfo(n),i=`${e}(0)`;return t===1?i:`${n}(${i})`}function Ky(n,e){if(new RegExp(`\\b(?:flat\\s+|smooth\\s+)?(?:in|out|varying)\\s+(?:(?:lowp|mediump|highp)\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s+${Et(e)}\\s*(?:\\[|;)`).test(n))throw new Error(`ShaderPlugin varying "${e}" conflicts with existing GLSL stage I/O`)}function er(n,e,t,i){let r=0,s=0,o=!1;for(let a=e;a<n.length;a++){const c=n[a],l=n[a+1];if(o){c===`
`&&(o=!1);continue}if(s>0){c==="/"&&l==="*"?(s++,a++):c==="*"&&l==="/"&&(s--,a++);continue}if(c==="/"&&l==="/"){o=!0,a++;continue}if(c==="/"&&l==="*"){s=1,a++;continue}if(c===t&&r++,c===i&&--r===0)return a}return-1}function Qy(n,e){let t=0;for(let i=0;i<e;i++){const r=Ia(n,i,e);if(r!==i){i=r-1;continue}n[i]==="{"&&t++,n[i]==="}"&&t--}return t}function Et(n){return n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const Ra=`

${Ti}
`,Fn=100,Jy=`precision highp float;
`;function ew(n){const e=Wi(n.modules||[]),{source:t,bindingAssignments:i}=nw(n.platformInfo,{...n,source:n.source,stage:"vertex",modules:e});return{source:t,getUniforms:rh(e),bindingAssignments:i,bindingTable:nh(t,i),shaderLayout:Af(t,{vertexEntryPoint:n.vertexEntryPoint,scanVertexAttributes:n.scanVertexAttributes})}}function tw(n){const{vs:e,fs:t}=n,i=Wi(n.modules||[]);return{vs:sl(n.platformInfo,{...n,source:e,stage:"vertex",modules:i}),fs:sl(n.platformInfo,{...n,source:t,stage:"fragment",modules:i}),getUniforms:rh(i)}}function nw(n,e){const{source:t,stage:i,modules:r,defines:s={},hookFunctions:o=[],inject:a={},pluginInjections:c={},pluginVertexInputs:l={},pluginVaryings:u={},vertexEntryPoint:f="vertexMain",fragmentEntryPoint:d="fragmentMain",log:g}=e;Qt(typeof t=="string","shader source must be a string");const p=Dn(t,{defines:s}),m=Ly(p,f,l),_=Ny(m.source,f,d,u),w=_.source;let b="";const y=th(o),v={},x={},E={};sh(c,v,x,E);for(const B in a){const L=typeof a[B]=="string"?{injection:a[B],order:0}:a[B],R=/^(v|f)s:(#)?([\w-]+)$/.exec(B);if(R){const Y=R[2],ue=R[3];Y?ue==="decl"?x[B]=[L]:E[B]=[L]:v[B]=[L]}else E[B]=[L]}iw(m.declarations,m.initialization,x,E),rw(_,x,E);const P=r,A=uw(w),C=lw(A.source),M=gw(P,e._bindingRegistry,C,s),I=[];for(const B of P){g&&Bf(B,w,g);const L=Dn(oh(B,"wgsl",g),{defines:s}),R=fw(L,B,{usedBindingsByGroup:C,bindingRegistry:e._bindingRegistry,reservedBindingKeysByGroup:M});I.push(...R.bindingAssignments);const Y=R.source;b+=Y;const ue=sw(B);for(const ce in ue){const uc=/^(v|f)s:#([\w-]+)$/.exec(ce);if(uc){const qr=uc[2]==="decl"?x:E;qr[ce]=qr[ce]||[],qr[ce].push(ue[ce])}else v[ce]=v[ce]||[],v[ce].push(ue[ce])}}return b+=Ra,b=Vi(b,i,ow(x),!1,"wgsl",{vertex:f,fragment:d}),b+=aw(y,v),b+=ww(I),b+=A.source,b=Vi(b,i,E,!1,"wgsl",{vertex:f,fragment:d}),yw(b),{source:b,bindingAssignments:I}}function sl(n,e){var M;const{source:t,stage:i,language:r="glsl",modules:s,defines:o={},hookFunctions:a=[],inject:c={},pluginInjections:l={},pluginVertexInputs:u={},pluginVaryings:f={},prologue:d=!0,log:g}=e;Qt(typeof t=="string","shader source must be a string");const p=r==="glsl"?dy(t).version:-1,m=n.shaderLanguageVersion,_=p===100?"#version 100":"#version 300 es",b=t.split(`
`).slice(1).join(`
`),y={};s.forEach(I=>{Object.assign(y,I.defines)}),Object.assign(y,o);let v="";switch(r){case"wgsl":break;case"glsl":v=d?`${_}

// ----- PROLOGUE -------------------------
${`#define SHADER_TYPE_${i.toUpperCase()}`}

${ly(n)}
${i==="fragment"?Jy:""}

// ----- APPLICATION DEFINES -------------------------

${cw(y)}

`:`${_}
`;break}const x=th(a),E={},P={},A={};sh(l,E,P,A);for(const I in c){const B=typeof c[I]=="string"?{injection:c[I],order:0}:c[I],L=/^(v|f)s:(#)?([\w-]+)$/.exec(I);if(L){const R=L[2],Y=L[3];R?Y==="decl"?P[I]=[B]:A[I]=[B]:E[I]=[B]}else A[I]=[B]}if(i==="vertex"){const I=Ay(b,u);I&&(P["vs:#decl"]=P["vs:#decl"]||[],P["vs:#decl"].push({injection:I,order:Number.MIN_SAFE_INTEGER}))}const C=Fy(b,i,f);if(C.declarations){const I=i==="vertex"?"vs:#decl":"fs:#decl";P[I]=P[I]||[],P[I].push({injection:C.declarations,order:Number.MIN_SAFE_INTEGER})}C.initialization&&(A["vs:#main-start"]=A["vs:#main-start"]||[],A["vs:#main-start"].push({injection:C.initialization,order:Number.MIN_SAFE_INTEGER}));for(const I of s){g&&Bf(I,b,g);const B=oh(I,i,g);v+=B;const L=((M=I.instance)==null?void 0:M.normalizedInjections[i])||{};for(const R in L){const Y=/^(v|f)s:#([\w-]+)$/.exec(R);if(Y){const ce=Y[2]==="decl"?P:A;ce[R]=ce[R]||[],ce[R].push(L[R])}else E[R]=E[R]||[],E[R].push(L[R])}}return v+="// ----- MAIN SHADER SOURCE -------------------------",v+=Ra,v=Vi(v,i,P),v+=Mo(x[i],E),v+=b,v=Vi(v,i,A),r==="glsl"&&p!==m&&(v=uy(v,i)),r==="glsl"&&ey(v,i,g),v.trim()}function rh(n){return function(t){var r;const i={};for(const s of n){const o=(r=s.getUniforms)==null?void 0:r.call(s,t,i);Object.assign(i,o)}return i}}function sh(n,e,t,i){for(const r in n){const s=/^(v|f)s:(#)?([\w-]+)$/.exec(r);if(s){const o=s[2],a=s[3],c=o?a==="decl"?t:i:e;c[r]=c[r]||[],c[r].push(...n[r])}else i[r]=i[r]||[],i[r].push(...n[r])}}function iw(n,e,t,i){n&&(t["vs:#decl"]=t["vs:#decl"]||[],t["vs:#decl"].push({injection:n,order:Number.MIN_SAFE_INTEGER})),e&&(i["vs:#main-start"]=i["vs:#main-start"]||[],i["vs:#main-start"].push({injection:e,order:Number.MIN_SAFE_INTEGER}))}function rw(n,e,t){n.declarations&&(e["vs:#decl"]=e["vs:#decl"]||[],e["vs:#decl"].push({injection:n.declarations,order:Number.MIN_SAFE_INTEGER})),n.vertexInitialization&&(t["vs:#main-start"]=t["vs:#main-start"]||[],t["vs:#main-start"].push({injection:n.vertexInitialization,order:Number.MIN_SAFE_INTEGER})),n.fragmentInitialization&&(t["fs:#main-start"]=t["fs:#main-start"]||[],t["fs:#main-start"].push({injection:n.fragmentInitialization,order:Number.MIN_SAFE_INTEGER}))}function sw(n){var e,t;return{...((e=n.instance)==null?void 0:e.normalizedInjections.vertex)||{},...((t=n.instance)==null?void 0:t.normalizedInjections.fragment)||{}}}function ow(n){const e=[...n["vs:#decl"]||[],...n["fs:#decl"]||[]];return e.length?{"vs:#decl":e}:{}}function aw(n,e){return Mo(n.vertex,e,"wgsl")+Mo(n.fragment,e,"wgsl")}function cw(n={}){let e="";for(const t in n){const i=n[t];(i||Number.isFinite(i))&&(e+=`#define ${t.toUpperCase()} ${n[t]}
`)}return e}function oh(n,e,t){let i;switch(e){case"vertex":i=n.vs||"";break;case"fragment":i=n.fs||"";break;case"wgsl":i=n.source||"";break;default:Qt(!1)}if(!n.name)throw new Error("Shader module must have a name");Jb(n,e,{log:t});const r=n.name.toUpperCase().replace(/[^0-9a-z]/gi,"_");let s=`// ----- MODULE ${n.name} ---------------

`;return e!=="wgsl"&&(s+=`#define MODULE_${r}
`),s+=`${i}
`,s}function lw(n){const e=new Map;for(const t of Kt(n,Em)){const i=Number(t.bindingToken),r=Number(t.groupToken);Ba(r,i,t.name),Wt(e,r,i,`application binding "${t.name}"`)}return e}function uw(n){const e=Kt(n,lo),t=new Map;for(const s of e){if(s.bindingToken==="auto")continue;const o=Number(s.bindingToken),a=Number(s.groupToken);Ba(a,o,s.name),Wt(t,a,o,`application binding "${s.name}"`)}const i={sawSupportedBindingDeclaration:e.length>0},r=Pf(n,lo,s=>dw(s,t,i));if(Tf(n)&&!i.sawSupportedBindingDeclaration)throw new Error('Unsupported @binding(auto) declaration form in application WGSL. Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.');return{source:r}}function fw(n,e,t){const i=[],s={sawSupportedBindingDeclaration:Kt(n,Bn).length>0,nextHintedBindingLocation:typeof e.firstBindingSlot=="number"?e.firstBindingSlot:null},o=Pf(n,Bn,a=>hw(a,{module:e,context:t,bindingAssignments:i,relocationState:s}));if(Tf(n)&&!s.sawSupportedBindingDeclaration)throw new Error(`Unsupported @binding(auto) declaration form in module "${e.name}". Use adjacent "@group(N)" and "@binding(auto)" decorators followed by a bindable "var" declaration.`);return{source:o,bindingAssignments:i}}function hw(n,e){var d,g;const{module:t,context:i,bindingAssignments:r,relocationState:s}=e,{match:o,bindingToken:a,groupToken:c,name:l}=n,u=Number(c);if(a==="auto"){const p=ah(u,t.name,l),m=(d=i.bindingRegistry)==null?void 0:d.get(p),_=m!==void 0?m:_w(u,i.usedBindingsByGroup,t.name,s.nextHintedBindingLocation??void 0,i.bindingRegistry);return ol(t.name,u,_,l),m!==void 0&&pw(i.reservedBindingKeysByGroup,u,_,p)?(r.push({moduleName:t.name,name:l,group:u,location:_}),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${_})`)):(Wt(i.usedBindingsByGroup,u,_,`module "${t.name}" binding "${l}"`),(g=i.bindingRegistry)==null||g.set(p,_),r.push({moduleName:t.name,name:l,group:u,location:_}),s.nextHintedBindingLocation!==null&&m===void 0&&(s.nextHintedBindingLocation=_+1),o.replace(/@binding\(\s*auto\s*\)/,`@binding(${_})`))}const f=Number(a);return ol(t.name,u,f,l),Wt(i.usedBindingsByGroup,u,f,`module "${t.name}" binding "${l}"`),r.push({moduleName:t.name,name:l,group:u,location:f}),o}function dw(n,e,t){const{match:i,bindingToken:r,groupToken:s,name:o}=n,a=Number(s);if(r==="auto"){const c=bw(a,e);return Ba(a,c,o),Wt(e,a,c,`application binding "${o}"`),i.replace(/@binding\(\s*auto\s*\)/,`@binding(${c})`)}return t.sawSupportedBindingDeclaration=!0,i}function gw(n,e,t,i){const r=new Map;if(!e)return r;for(const s of n)for(const o of mw(s,i)){const a=ah(o.group,s.name,o.name),c=e.get(a);if(c!==void 0){const l=r.get(o.group)||new Map,u=l.get(c);if(u&&u!==a)throw new Error(`Duplicate WGSL binding reservation for modules "${u}" and "${a}": group ${o.group}, binding ${c}.`);Wt(t,o.group,c,`registered module binding "${a}"`),l.set(c,a),r.set(o.group,l)}}return r}function pw(n,e,t,i){const r=n.get(e);if(!r)return!1;const s=r.get(t);if(!s)return!1;if(s!==i)throw new Error(`Registered module binding "${i}" collided with "${s}": group ${e}, binding ${t}.`);return!0}function mw(n,e){const t=[],i=Dn(n.source||"",{defines:e});for(const r of Kt(i,Bn))t.push({name:r.name,group:Number(r.groupToken)});return t}function Ba(n,e,t){if(n===0&&e>=Fn)throw new Error(`Application binding "${t}" in group 0 uses reserved binding ${e}. Application-owned explicit group-0 bindings must stay below ${Fn}.`)}function ol(n,e,t,i){if(e===0&&t<Fn)throw new Error(`Module "${n}" binding "${i}" in group 0 uses reserved application binding ${t}. Module-owned explicit group-0 bindings must be ${Fn} or higher.`)}function Wt(n,e,t,i){const r=n.get(e)||new Set;if(r.has(t))throw new Error(`Duplicate WGSL binding assignment for ${i}: group ${e}, binding ${t}.`);r.add(t),n.set(e,r)}function _w(n,e,t,i,r){const s=e.get(n)||new Set,o=new Set,a=`${n}:`,c=`${a}${t}:`;for(const[u,f]of r||[])u.startsWith(c)&&o.add(f);let l=i??(n===0?Fn:s.size>0?Math.max(...s)+1:0);for(;s.has(l)||o.has(l);)l++;for(const[u,f]of r||[])f===l&&u.startsWith(a)&&(r==null||r.delete(u));return l}function bw(n,e){const t=e.get(n)||new Set;let i=0;for(;t.has(i);)i++;return i}function yw(n){const e=Pm(n,Bn);if(!e)return;const t=vw(n,e.index);throw t?new Error(`Unresolved @binding(auto) for module "${t}" binding "${e.name}" remained in assembled WGSL source.`):xw(n,e.index)?new Error(`Unresolved @binding(auto) for application binding "${e.name}" remained in assembled WGSL source.`):new Error(`Unresolved @binding(auto) remained in assembled WGSL source near "${Ew(e.match)}".`)}function ww(n){if(n.length===0)return"";let e=`// ----- MODULE WGSL BINDING ASSIGNMENTS ---------------
`;for(const t of n)e+=`// ${t.moduleName}.${t.name} -> @group(${t.group}) @binding(${t.location})
`;return e+=`
`,e}function ah(n,e,t){return`${n}:${e}:${t}`}function vw(n,e){const t=/^\/\/ ----- MODULE ([^\n]+) ---------------$/gm;let i,r;for(r=t.exec(n);r&&r.index<=e;)i=r[1],r=t.exec(n);return i}function xw(n,e){const t=n.indexOf(Ra);return t>=0?e>t:!0}function Ew(n){return n.replace(/\s+/g," ").trim()}const $e=class $e{constructor(){h(this,"_hookFunctions",[]);h(this,"_defaultModules",[])}static getDefaultShaderAssembler(e){return Qt(e==="glsl"||e==="wgsl"),e==="wgsl"?($e.defaultShaderAssemblers.wgsl=$e.defaultShaderAssemblers.wgsl||new Ht,$e.defaultShaderAssemblers.wgsl):($e.defaultShaderAssemblers.glsl=$e.defaultShaderAssemblers.glsl||new Sw,$e.defaultShaderAssemblers.glsl)}addDefaultModule(e){this._defaultModules.find(t=>t.name===(typeof e=="string"?e:e.name))||this._defaultModules.push(e)}removeDefaultModule(e){const t=typeof e=="string"?e:e.name;this._defaultModules=this._defaultModules.filter(i=>i.name!==t)}addShaderHook(e,t){t&&(e=Object.assign(t,{hook:e})),this._hookFunctions.push(e)}_getModuleList(e=[]){const t=new Array(this._defaultModules.length+e.length),i={};let r=0;for(let s=0,o=this._defaultModules.length;s<o;++s){const a=this._defaultModules[s],c=a.name;t[r++]=a,i[c]=!0}for(let s=0,o=e.length;s<o;++s){const a=e[s],c=a.name;i[c]||(t[r++]=a,i[c]=!0)}return t.length=r,ji(t),t}};h($e,"defaultShaderAssemblers",{});let Ke=$e;class Sw extends Ke{constructor(){super(...arguments);h(this,"shaderLanguage","glsl")}assembleGLSLShaderPair(t){const i=this._getModuleList(t.modules),r=this._hookFunctions;return{...tw({...t,vs:t.vs,fs:t.fs,modules:i,hookFunctions:r}),modules:i}}}class Ht extends Ke{constructor(){super(...arguments);h(this,"shaderLanguage","wgsl");h(this,"_wgslBindingRegistry",new Map)}assembleWGSLShader(t){const i=this._getModuleList(t.modules),r=this._hookFunctions,s=Ht.getShaderPreprocessorDefines(t,i),o=t.platformInfo.shaderLanguage==="wgsl"&&t.source?Dn(t.source,{defines:s}):t.source,{source:a,getUniforms:c,bindingAssignments:l}=ew({...t,source:o,defines:s,_bindingRegistry:this._wgslBindingRegistry,modules:i,hookFunctions:r}),u=t.platformInfo.shaderLanguage==="wgsl"?Dn(a,{defines:s}):a;return{source:u,getUniforms:c,modules:i,bindingAssignments:l,bindingTable:nh(u,l),shaderLayout:Af(u,{vertexEntryPoint:t.vertexEntryPoint,scanVertexAttributes:t.scanVertexAttributes})}}static getShaderPreprocessorDefines(t,i){return{...Ht.getPlatformPreprocessorDefines(t.platformInfo),...i.reduce((r,s)=>(Object.assign(r,s.defines),r),{}),...t.defines}}static getPlatformPreprocessorDefines(t){const i=t.limits||{};return{LUMA_SUPPORTS_VERTEX_STORAGE_BUFFERS:t.type==="webgpu"&&(i.maxStorageBuffersInVertexStage||0)>0,LUMA_FP32_TAN_PRECISION_WORKAROUND:t.type==="webgpu"&&t.gpu.toLowerCase()!=="nvidia"&&t.gpu.toLowerCase()!=="amd",LUMA_FP64_INTEGER_ARITHMETIC:t.type==="webgpu"&&t.gpu.toLowerCase()==="apple"}}}const Pw=`out vec4 transform_output;
void main() {
  transform_output = vec4(0);
}`,Tw=`#version 300 es
${Pw}`;function Aw(n){const{input:e,inputChannels:t,output:i}={};if(!e)return Tw;if(!t)throw new Error("inputChannels");const r=Lw(t),s=Cw(e,t);return`#version 300 es
in ${r} ${e};
out vec4 ${i};
void main() {
  ${i} = ${s};
}`}function Lw(n){switch(n){case 1:return"float";case 2:return"vec2";case 3:return"vec3";case 4:return"vec4";default:throw new Error(`invalid channels: ${n}`)}}function Cw(n,e){switch(e){case 1:return`vec4(${n}, 0.0, 0.0, 1.0)`;case 2:return`vec4(${n}, 0.0, 1.0)`;case 3:return`vec4(${n}, 1.0)`;case 4:return n;default:throw new Error(`invalid channels: ${e}`)}}const Mw={EPSILON:1e-12,debug:!1,precision:4,printTypes:!1,printDegrees:!1,printRowMajor:!0,_cartographicRadians:!1};globalThis.mathgl=globalThis.mathgl||{config:{...Mw}};const oe=globalThis.mathgl.config;function Iw(n,{precision:e=oe.precision}={}){return n=Rw(n),`${parseFloat(n.toPrecision(e))}`}function pt(n){return Array.isArray(n)||ArrayBuffer.isView(n)&&!(n instanceof DataView)}function j(n,e,t){return Ow(n,i=>Math.max(e,Math.min(t,i)))}function tr(n,e,t){return pt(n)?n.map((i,r)=>tr(i,e[r],t)):t*e+(1-t)*n}function Nt(n,e,t){const i=oe.EPSILON;try{if(n===e)return!0;if(pt(n)&&pt(e)){if(n.length!==e.length)return!1;for(let r=0;r<n.length;++r)if(!Nt(n[r],e[r]))return!1;return!0}return n&&n.equals?n.equals(e):e&&e.equals?e.equals(n):typeof n=="number"&&typeof e=="number"?Math.abs(n-e)<=oe.EPSILON*Math.max(1,Math.abs(n),Math.abs(e)):!1}finally{oe.EPSILON=i}}function Rw(n){return Math.round(n/oe.EPSILON)*oe.EPSILON}function Bw(n){return n.clone?n.clone():new Array(n.length)}function Ow(n,e,t){if(pt(n)){const i=n;t=t||Bw(i);for(let r=0;r<t.length&&r<i.length;++r){const s=typeof n=="number"?n:n[r];t[r]=e(s,r,t)}return t}return e(n)}class Oa extends Array{clone(){return new this.constructor().copy(this)}fromArray(e,t=0){for(let i=0;i<this.ELEMENTS;++i)this[i]=e[i+t];return this.check()}toArray(e=[],t=0){for(let i=0;i<this.ELEMENTS;++i)e[t+i]=this[i];return e}toObject(e){return e}from(e){return Array.isArray(e)?this.copy(e):this.fromObject(e)}to(e){return e===this?this:pt(e)?this.toArray(e):this.toObject(e)}toTarget(e){return e?this.to(e):this}toFloat32Array(){return new Float32Array(this)}toString(){return this.formatString(oe)}formatString(e){let t="";for(let i=0;i<this.ELEMENTS;++i)t+=(i>0?", ":"")+Iw(this[i],e);return`${e.printTypes?this.constructor.name:""}[${t}]`}equals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(!Nt(this[t],e[t]))return!1;return!0}exactEquals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(this[t]!==e[t])return!1;return!0}negate(){for(let e=0;e<this.ELEMENTS;++e)this[e]=-this[e];return this.check()}lerp(e,t,i){if(i===void 0)return this.lerp(this,e,t);for(let r=0;r<this.ELEMENTS;++r){const s=e[r],o=typeof t=="number"?t:t[r];this[r]=s+i*(o-s)}return this.check()}min(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.min(e[t],this[t]);return this.check()}max(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.max(e[t],this[t]);return this.check()}clamp(e,t){for(let i=0;i<this.ELEMENTS;++i)this[i]=Math.min(Math.max(this[i],e[i]),t[i]);return this.check()}add(...e){for(const t of e)for(let i=0;i<this.ELEMENTS;++i)this[i]+=t[i];return this.check()}subtract(...e){for(const t of e)for(let i=0;i<this.ELEMENTS;++i)this[i]-=t[i];return this.check()}scale(e){if(typeof e=="number")for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;else for(let t=0;t<this.ELEMENTS&&t<e.length;++t)this[t]*=e[t];return this.check()}multiplyByScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;return this.check()}check(){if(oe.debug&&!this.validate())throw new Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let e=this.length===this.ELEMENTS;for(let t=0;t<this.ELEMENTS;++t)e=e&&Number.isFinite(this[t]);return e}sub(e){return this.subtract(e)}setScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=e;return this.check()}addScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]+=e;return this.check()}subScalar(e){return this.addScalar(-e)}multiplyScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;return this.check()}divideScalar(e){return this.multiplyByScalar(1/e)}clampScalar(e,t){for(let i=0;i<this.ELEMENTS;++i)this[i]=Math.min(Math.max(this[i],e),t);return this.check()}get elements(){return this}}function kw(n,e){if(n.length!==e)return!1;for(let t=0;t<n.length;++t)if(!Number.isFinite(n[t]))return!1;return!0}function z(n){if(!Number.isFinite(n))throw new Error(`Invalid number ${JSON.stringify(n)}`);return n}function Ai(n,e,t=""){if(oe.debug&&!kw(n,e))throw new Error(`math.gl: ${t} some fields set to invalid numbers'`);return n}function al(n,e){if(!n)throw new Error(`math.gl assertion ${e}`)}class ch extends Oa{get x(){return this[0]}set x(e){this[0]=z(e)}get y(){return this[1]}set y(e){this[1]=z(e)}len(){return Math.sqrt(this.lengthSquared())}magnitude(){return this.len()}lengthSquared(){let e=0;for(let t=0;t<this.ELEMENTS;++t)e+=this[t]*this[t];return e}magnitudeSquared(){return this.lengthSquared()}distance(e){return Math.sqrt(this.distanceSquared(e))}distanceSquared(e){let t=0;for(let i=0;i<this.ELEMENTS;++i){const r=this[i]-e[i];t+=r*r}return z(t)}dot(e){let t=0;for(let i=0;i<this.ELEMENTS;++i)t+=this[i]*e[i];return z(t)}normalize(){const e=this.magnitude();if(e!==0)for(let t=0;t<this.ELEMENTS;++t)this[t]/=e;return this.check()}multiply(...e){for(const t of e)for(let i=0;i<this.ELEMENTS;++i)this[i]*=t[i];return this.check()}divide(...e){for(const t of e)for(let i=0;i<this.ELEMENTS;++i)this[i]/=t[i];return this.check()}lengthSq(){return this.lengthSquared()}distanceTo(e){return this.distance(e)}distanceToSquared(e){return this.distanceSquared(e)}getComponent(e){return al(e>=0&&e<this.ELEMENTS,"index is out of range"),z(this[e])}setComponent(e,t){return al(e>=0&&e<this.ELEMENTS,"index is out of range"),this[e]=t,this.check()}addVectors(e,t){return this.copy(e).add(t)}subVectors(e,t){return this.copy(e).subtract(t)}multiplyVectors(e,t){return this.copy(e).multiply(t)}addScaledVector(e,t){return this.add(new this.constructor(e).multiplyScalar(t))}}const yn=1e-6;let ve=typeof Float32Array<"u"?Float32Array:Array;function Dw(){const n=new ve(2);return ve!=Float32Array&&(n[0]=0,n[1]=0),n}function cl(n,e,t){return n[0]=e[0]+t[0],n[1]=e[1]+t[1],n}function Fw(n,e,t){return n[0]=e[0]-t[0],n[1]=e[1]-t[1],n}function Nw(n,e){return n[0]=-e[0],n[1]=-e[1],n}function lh(n,e,t,i){const r=e[0],s=e[1];return n[0]=r+i*(t[0]-r),n[1]=s+i*(t[1]-s),n}function $w(n,e,t){const i=e[0],r=e[1];return n[0]=t[0]*i+t[4]*r+t[12],n[1]=t[1]*i+t[5]*r+t[13],n}const Uw=Fw;(function(){const n=Dw();return function(e,t,i,r,s,o){let a,c;for(t||(t=2),i||(i=0),r?c=Math.min(r*t+i,e.length):c=e.length,a=i;a<c;a+=t)n[0]=e[a],n[1]=e[a+1],s(n,n,o),e[a]=n[0],e[a+1]=n[1];return e}})();function zw(n,e,t){const i=e[0],r=e[1],s=t[3]*i+t[7]*r||1;return n[0]=(t[0]*i+t[4]*r)/s,n[1]=(t[1]*i+t[5]*r)/s,n}function uh(n,e,t){const i=e[0],r=e[1],s=e[2],o=t[3]*i+t[7]*r+t[11]*s||1;return n[0]=(t[0]*i+t[4]*r+t[8]*s)/o,n[1]=(t[1]*i+t[5]*r+t[9]*s)/o,n[2]=(t[2]*i+t[6]*r+t[10]*s)/o,n}function Gw(n,e,t){const i=e[0],r=e[1];return n[0]=t[0]*i+t[2]*r,n[1]=t[1]*i+t[3]*r,n[2]=e[2],n}function Vw(n,e,t){const i=e[0],r=e[1];return n[0]=t[0]*i+t[2]*r,n[1]=t[1]*i+t[3]*r,n[2]=e[2],n[3]=e[3],n}function jw(n,e,t){const i=e[0],r=e[1],s=e[2];return n[0]=t[0]*i+t[3]*r+t[6]*s,n[1]=t[1]*i+t[4]*r+t[7]*s,n[2]=t[2]*i+t[5]*r+t[8]*s,n[3]=e[3],n}function fh(){const n=new ve(3);return ve!=Float32Array&&(n[0]=0,n[1]=0,n[2]=0),n}function Ww(n){const e=n[0],t=n[1],i=n[2];return Math.sqrt(e*e+t*t+i*i)}function ll(n,e,t){const i=new ve(3);return i[0]=n,i[1]=e,i[2]=t,i}function Hw(n,e,t){return n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n}function Yw(n){const e=n[0],t=n[1],i=n[2];return e*e+t*t+i*i}function qw(n,e){return n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n}function hh(n,e){const t=e[0],i=e[1],r=e[2];let s=t*t+i*i+r*r;return s>0&&(s=1/Math.sqrt(s)),n[0]=e[0]*s,n[1]=e[1]*s,n[2]=e[2]*s,n}function wn(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function ct(n,e,t){const i=e[0],r=e[1],s=e[2],o=t[0],a=t[1],c=t[2];return n[0]=r*c-s*a,n[1]=s*o-i*c,n[2]=i*a-r*o,n}function Xw(n,e,t,i){const r=e[0],s=e[1],o=e[2];return n[0]=r+i*(t[0]-r),n[1]=s+i*(t[1]-s),n[2]=o+i*(t[2]-o),n}function ka(n,e,t){const i=e[0],r=e[1],s=e[2];let o=t[3]*i+t[7]*r+t[11]*s+t[15];return o=o||1,n[0]=(t[0]*i+t[4]*r+t[8]*s+t[12])/o,n[1]=(t[1]*i+t[5]*r+t[9]*s+t[13])/o,n[2]=(t[2]*i+t[6]*r+t[10]*s+t[14])/o,n}function Zw(n,e,t){const i=e[0],r=e[1],s=e[2];return n[0]=i*t[0]+r*t[3]+s*t[6],n[1]=i*t[1]+r*t[4]+s*t[7],n[2]=i*t[2]+r*t[5]+s*t[8],n}function Da(n,e,t){const i=t[0],r=t[1],s=t[2],o=t[3],a=e[0],c=e[1],l=e[2];let u=r*l-s*c,f=s*a-i*l,d=i*c-r*a,g=r*d-s*f,p=s*u-i*d,m=i*f-r*u;const _=o*2;return u*=_,f*=_,d*=_,g*=2,p*=2,m*=2,n[0]=a+u+g,n[1]=c+f+p,n[2]=l+d+m,n}function Kw(n,e,t,i){const r=[],s=[];return r[0]=e[0]-t[0],r[1]=e[1]-t[1],r[2]=e[2]-t[2],s[0]=r[0],s[1]=r[1]*Math.cos(i)-r[2]*Math.sin(i),s[2]=r[1]*Math.sin(i)+r[2]*Math.cos(i),n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=s[2]+t[2],n}function Qw(n,e,t,i){const r=[],s=[];return r[0]=e[0]-t[0],r[1]=e[1]-t[1],r[2]=e[2]-t[2],s[0]=r[2]*Math.sin(i)+r[0]*Math.cos(i),s[1]=r[1],s[2]=r[2]*Math.cos(i)-r[0]*Math.sin(i),n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=s[2]+t[2],n}function Jw(n,e,t,i){const r=[],s=[];return r[0]=e[0]-t[0],r[1]=e[1]-t[1],r[2]=e[2]-t[2],s[0]=r[0]*Math.cos(i)-r[1]*Math.sin(i),s[1]=r[0]*Math.sin(i)+r[1]*Math.cos(i),s[2]=r[2],n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=s[2]+t[2],n}function e0(n,e){const t=n[0],i=n[1],r=n[2],s=e[0],o=e[1],a=e[2],c=Math.sqrt((t*t+i*i+r*r)*(s*s+o*o+a*a)),l=c&&wn(n,e)/c;return Math.acos(Math.min(Math.max(l,-1),1))}const dh=Hw,gh=Ww,hs=Yw;(function(){const n=fh();return function(e,t,i,r,s,o){let a,c;for(t||(t=3),i||(i=0),r?c=Math.min(r*t+i,e.length):c=e.length,a=i;a<c;a+=t)n[0]=e[a],n[1]=e[a+1],n[2]=e[a+2],s(n,n,o),e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2];return e}})();const ds=[0,0,0];let pi;class ke extends ch{static get ZERO(){return pi||(pi=new ke(0,0,0),Object.freeze(pi)),pi}constructor(e=0,t=0,i=0){super(-0,-0,-0),arguments.length===1&&pt(e)?this.copy(e):(oe.debug&&(z(e),z(t),z(i)),this[0]=e,this[1]=t,this[2]=i)}set(e,t,i){return this[0]=e,this[1]=t,this[2]=i,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this.check()}fromObject(e){return oe.debug&&(z(e.x),z(e.y),z(e.z)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this.check()}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e}get ELEMENTS(){return 3}get z(){return this[2]}set z(e){this[2]=z(e)}angle(e){return e0(this,e)}cross(e){return ct(this,this,e),this.check()}rotateX({radians:e,origin:t=ds}){return Kw(this,this,t,e),this.check()}rotateY({radians:e,origin:t=ds}){return Qw(this,this,t,e),this.check()}rotateZ({radians:e,origin:t=ds}){return Jw(this,this,t,e),this.check()}transform(e){return this.transformAsPoint(e)}transformAsPoint(e){return ka(this,this,e),this.check()}transformAsVector(e){return uh(this,this,e),this.check()}transformByMatrix3(e){return Zw(this,this,e),this.check()}transformByMatrix2(e){return Gw(this,this,e),this.check()}transformByQuaternion(e){return Da(this,this,e),this.check()}}let mi;class Fa extends ch{static get ZERO(){return mi||(mi=new Fa(0,0,0,0),Object.freeze(mi)),mi}constructor(e=0,t=0,i=0,r=0){super(-0,-0,-0,-0),pt(e)&&arguments.length===1?this.copy(e):(oe.debug&&(z(e),z(t),z(i),z(r)),this[0]=e,this[1]=t,this[2]=i,this[3]=r)}set(e,t,i,r){return this[0]=e,this[1]=t,this[2]=i,this[3]=r,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this.check()}fromObject(e){return oe.debug&&(z(e.x),z(e.y),z(e.z),z(e.w)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this[3]=e.w,this}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e.w=this[3],e}get ELEMENTS(){return 4}get z(){return this[2]}set z(e){this[2]=z(e)}get w(){return this[3]}set w(e){this[3]=z(e)}transform(e){return ka(this,this,e),this.check()}transformByMatrix3(e){return jw(this,this,e),this.check()}transformByMatrix2(e){return Vw(this,this,e),this.check()}transformByQuaternion(e){return Da(this,this,e),this.check()}applyMatrix4(e){return e.transform(this,this),this}}class t0 extends Oa{toString(){let e="[";if(oe.printRowMajor){e+="row-major:";for(let t=0;t<this.RANK;++t)for(let i=0;i<this.RANK;++i)e+=` ${this[i*this.RANK+t]}`}else{e+="column-major:";for(let t=0;t<this.ELEMENTS;++t)e+=` ${this[t]}`}return e+="]",e}getElementIndex(e,t){return t*this.RANK+e}getElement(e,t){return this[t*this.RANK+e]}setElement(e,t,i){return this[t*this.RANK+e]=z(i),this}getColumn(e,t=new Array(this.RANK).fill(-0)){const i=e*this.RANK;for(let r=0;r<this.RANK;++r)t[r]=this[i+r];return t}setColumn(e,t){const i=e*this.RANK;for(let r=0;r<this.RANK;++r)this[i+r]=t[r];return this}}function n0(){const n=new ve(9);return ve!=Float32Array&&(n[1]=0,n[2]=0,n[3]=0,n[5]=0,n[6]=0,n[7]=0),n[0]=1,n[4]=1,n[8]=1,n}function i0(n){return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}function r0(n,e){if(n===e){const t=e[1],i=e[2],r=e[3],s=e[6],o=e[7],a=e[11];n[1]=e[4],n[2]=e[8],n[3]=e[12],n[4]=t,n[6]=e[9],n[7]=e[13],n[8]=i,n[9]=s,n[11]=e[14],n[12]=r,n[13]=o,n[14]=a}else n[0]=e[0],n[1]=e[4],n[2]=e[8],n[3]=e[12],n[4]=e[1],n[5]=e[5],n[6]=e[9],n[7]=e[13],n[8]=e[2],n[9]=e[6],n[10]=e[10],n[11]=e[14],n[12]=e[3],n[13]=e[7],n[14]=e[11],n[15]=e[15];return n}function Io(n,e){const t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],g=e[11],p=e[12],m=e[13],_=e[14],w=e[15],b=t*a-i*o,y=t*c-r*o,v=t*l-s*o,x=i*c-r*a,E=i*l-s*a,P=r*l-s*c,A=u*m-f*p,C=u*_-d*p,M=u*w-g*p,I=f*_-d*m,B=f*w-g*m,L=d*w-g*_;let R=b*L-y*B+v*I+x*M-E*C+P*A;return R?(R=1/R,n[0]=(a*L-c*B+l*I)*R,n[1]=(r*B-i*L-s*I)*R,n[2]=(m*P-_*E+w*x)*R,n[3]=(d*E-f*P-g*x)*R,n[4]=(c*M-o*L-l*C)*R,n[5]=(t*L-r*M+s*C)*R,n[6]=(_*v-p*P-w*y)*R,n[7]=(u*P-d*v+g*y)*R,n[8]=(o*B-a*M+l*A)*R,n[9]=(i*M-t*B-s*A)*R,n[10]=(p*E-m*v+w*b)*R,n[11]=(f*v-u*E-g*b)*R,n[12]=(a*C-o*I-c*A)*R,n[13]=(t*I-i*C+r*A)*R,n[14]=(m*y-p*x-_*b)*R,n[15]=(u*x-f*y+d*b)*R,n):null}function s0(n){const e=n[0],t=n[1],i=n[2],r=n[3],s=n[4],o=n[5],a=n[6],c=n[7],l=n[8],u=n[9],f=n[10],d=n[11],g=n[12],p=n[13],m=n[14],_=n[15],w=e*o-t*s,b=e*a-i*s,y=t*a-i*o,v=l*p-u*g,x=l*m-f*g,E=u*m-f*p,P=e*E-t*x+i*v,A=s*E-o*x+a*v,C=l*y-u*b+f*w,M=g*y-p*b+m*w;return c*P-r*A+_*C-d*M}function lt(n,e,t){const i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],u=e[7],f=e[8],d=e[9],g=e[10],p=e[11],m=e[12],_=e[13],w=e[14],b=e[15];let y=t[0],v=t[1],x=t[2],E=t[3];return n[0]=y*i+v*a+x*f+E*m,n[1]=y*r+v*c+x*d+E*_,n[2]=y*s+v*l+x*g+E*w,n[3]=y*o+v*u+x*p+E*b,y=t[4],v=t[5],x=t[6],E=t[7],n[4]=y*i+v*a+x*f+E*m,n[5]=y*r+v*c+x*d+E*_,n[6]=y*s+v*l+x*g+E*w,n[7]=y*o+v*u+x*p+E*b,y=t[8],v=t[9],x=t[10],E=t[11],n[8]=y*i+v*a+x*f+E*m,n[9]=y*r+v*c+x*d+E*_,n[10]=y*s+v*l+x*g+E*w,n[11]=y*o+v*u+x*p+E*b,y=t[12],v=t[13],x=t[14],E=t[15],n[12]=y*i+v*a+x*f+E*m,n[13]=y*r+v*c+x*d+E*_,n[14]=y*s+v*l+x*g+E*w,n[15]=y*o+v*u+x*p+E*b,n}function nr(n,e,t){const i=t[0],r=t[1],s=t[2];let o,a,c,l,u,f,d,g,p,m,_,w;return e===n?(n[12]=e[0]*i+e[4]*r+e[8]*s+e[12],n[13]=e[1]*i+e[5]*r+e[9]*s+e[13],n[14]=e[2]*i+e[6]*r+e[10]*s+e[14],n[15]=e[3]*i+e[7]*r+e[11]*s+e[15]):(o=e[0],a=e[1],c=e[2],l=e[3],u=e[4],f=e[5],d=e[6],g=e[7],p=e[8],m=e[9],_=e[10],w=e[11],n[0]=o,n[1]=a,n[2]=c,n[3]=l,n[4]=u,n[5]=f,n[6]=d,n[7]=g,n[8]=p,n[9]=m,n[10]=_,n[11]=w,n[12]=o*i+u*r+p*s+e[12],n[13]=a*i+f*r+m*s+e[13],n[14]=c*i+d*r+_*s+e[14],n[15]=l*i+g*r+w*s+e[15]),n}function Na(n,e,t){const i=t[0],r=t[1],s=t[2];return n[0]=e[0]*i,n[1]=e[1]*i,n[2]=e[2]*i,n[3]=e[3]*i,n[4]=e[4]*r,n[5]=e[5]*r,n[6]=e[6]*r,n[7]=e[7]*r,n[8]=e[8]*s,n[9]=e[9]*s,n[10]=e[10]*s,n[11]=e[11]*s,n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n}function o0(n,e,t,i){let r=i[0],s=i[1],o=i[2],a=Math.sqrt(r*r+s*s+o*o),c,l,u,f,d,g,p,m,_,w,b,y,v,x,E,P,A,C,M,I,B,L,R,Y;return a<yn?null:(a=1/a,r*=a,s*=a,o*=a,l=Math.sin(t),c=Math.cos(t),u=1-c,f=e[0],d=e[1],g=e[2],p=e[3],m=e[4],_=e[5],w=e[6],b=e[7],y=e[8],v=e[9],x=e[10],E=e[11],P=r*r*u+c,A=s*r*u+o*l,C=o*r*u-s*l,M=r*s*u-o*l,I=s*s*u+c,B=o*s*u+r*l,L=r*o*u+s*l,R=s*o*u-r*l,Y=o*o*u+c,n[0]=f*P+m*A+y*C,n[1]=d*P+_*A+v*C,n[2]=g*P+w*A+x*C,n[3]=p*P+b*A+E*C,n[4]=f*M+m*I+y*B,n[5]=d*M+_*I+v*B,n[6]=g*M+w*I+x*B,n[7]=p*M+b*I+E*B,n[8]=f*L+m*R+y*Y,n[9]=d*L+_*R+v*Y,n[10]=g*L+w*R+x*Y,n[11]=p*L+b*R+E*Y,e!==n&&(n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n)}function ph(n,e,t){const i=Math.sin(t),r=Math.cos(t),s=e[4],o=e[5],a=e[6],c=e[7],l=e[8],u=e[9],f=e[10],d=e[11];return e!==n&&(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[4]=s*r+l*i,n[5]=o*r+u*i,n[6]=a*r+f*i,n[7]=c*r+d*i,n[8]=l*r-s*i,n[9]=u*r-o*i,n[10]=f*r-a*i,n[11]=d*r-c*i,n}function a0(n,e,t){const i=Math.sin(t),r=Math.cos(t),s=e[0],o=e[1],a=e[2],c=e[3],l=e[8],u=e[9],f=e[10],d=e[11];return e!==n&&(n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=s*r-l*i,n[1]=o*r-u*i,n[2]=a*r-f*i,n[3]=c*r-d*i,n[8]=s*i+l*r,n[9]=o*i+u*r,n[10]=a*i+f*r,n[11]=c*i+d*r,n}function mh(n,e,t){const i=Math.sin(t),r=Math.cos(t),s=e[0],o=e[1],a=e[2],c=e[3],l=e[4],u=e[5],f=e[6],d=e[7];return e!==n&&(n[8]=e[8],n[9]=e[9],n[10]=e[10],n[11]=e[11],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=s*r+l*i,n[1]=o*r+u*i,n[2]=a*r+f*i,n[3]=c*r+d*i,n[4]=l*r-s*i,n[5]=u*r-o*i,n[6]=f*r-a*i,n[7]=d*r-c*i,n}function c0(n,e){const t=e[0],i=e[1],r=e[2],s=e[3],o=t+t,a=i+i,c=r+r,l=t*o,u=i*o,f=i*a,d=r*o,g=r*a,p=r*c,m=s*o,_=s*a,w=s*c;return n[0]=1-f-p,n[1]=u+w,n[2]=d-_,n[3]=0,n[4]=u-w,n[5]=1-l-p,n[6]=g+m,n[7]=0,n[8]=d+_,n[9]=g-m,n[10]=1-l-f,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}function l0(n,e,t,i,r,s,o){const a=1/(t-e),c=1/(r-i),l=1/(s-o);return n[0]=s*2*a,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=s*2*c,n[6]=0,n[7]=0,n[8]=(t+e)*a,n[9]=(r+i)*c,n[10]=(o+s)*l,n[11]=-1,n[12]=0,n[13]=0,n[14]=o*s*2*l,n[15]=0,n}function u0(n,e,t,i,r){const s=1/Math.tan(e/2);if(n[0]=s/t,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=s,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[11]=-1,n[12]=0,n[13]=0,n[15]=0,r!=null&&r!==1/0){const o=1/(i-r);n[10]=(r+i)*o,n[14]=2*r*i*o}else n[10]=-1,n[14]=-2*i;return n}const f0=u0;function h0(n,e,t,i,r,s,o){const a=1/(e-t),c=1/(i-r),l=1/(s-o);return n[0]=-2*a,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=-2*c,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=2*l,n[11]=0,n[12]=(e+t)*a,n[13]=(r+i)*c,n[14]=(o+s)*l,n[15]=1,n}const d0=h0;function g0(n,e,t,i){let r,s,o,a,c,l,u,f,d,g;const p=e[0],m=e[1],_=e[2],w=i[0],b=i[1],y=i[2],v=t[0],x=t[1],E=t[2];return Math.abs(p-v)<yn&&Math.abs(m-x)<yn&&Math.abs(_-E)<yn?i0(n):(f=p-v,d=m-x,g=_-E,r=1/Math.sqrt(f*f+d*d+g*g),f*=r,d*=r,g*=r,s=b*g-y*d,o=y*f-w*g,a=w*d-b*f,r=Math.sqrt(s*s+o*o+a*a),r?(r=1/r,s*=r,o*=r,a*=r):(s=0,o=0,a=0),c=d*a-g*o,l=g*s-f*a,u=f*o-d*s,r=Math.sqrt(c*c+l*l+u*u),r?(r=1/r,c*=r,l*=r,u*=r):(c=0,l=0,u=0),n[0]=s,n[1]=c,n[2]=f,n[3]=0,n[4]=o,n[5]=l,n[6]=d,n[7]=0,n[8]=a,n[9]=u,n[10]=g,n[11]=0,n[12]=-(s*p+o*m+a*_),n[13]=-(c*p+l*m+u*_),n[14]=-(f*p+d*m+g*_),n[15]=1,n)}function p0(){const n=new ve(4);return ve!=Float32Array&&(n[0]=0,n[1]=0,n[2]=0,n[3]=0),n}function m0(n,e,t){return n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n[3]=e[3]+t[3],n}function $a(n,e,t){return n[0]=e[0]*t,n[1]=e[1]*t,n[2]=e[2]*t,n[3]=e[3]*t,n}function _0(n){const e=n[0],t=n[1],i=n[2],r=n[3];return Math.sqrt(e*e+t*t+i*i+r*r)}function b0(n){const e=n[0],t=n[1],i=n[2],r=n[3];return e*e+t*t+i*i+r*r}function y0(n,e){const t=e[0],i=e[1],r=e[2],s=e[3];let o=t*t+i*i+r*r+s*s;return o>0&&(o=1/Math.sqrt(o)),n[0]=t*o,n[1]=i*o,n[2]=r*o,n[3]=s*o,n}function w0(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]+n[3]*e[3]}function v0(n,e,t,i){const r=e[0],s=e[1],o=e[2],a=e[3];return n[0]=r+i*(t[0]-r),n[1]=s+i*(t[1]-s),n[2]=o+i*(t[2]-o),n[3]=a+i*(t[3]-a),n}function tn(n,e,t){const i=e[0],r=e[1],s=e[2],o=e[3];return n[0]=t[0]*i+t[4]*r+t[8]*s+t[12]*o,n[1]=t[1]*i+t[5]*r+t[9]*s+t[13]*o,n[2]=t[2]*i+t[6]*r+t[10]*s+t[14]*o,n[3]=t[3]*i+t[7]*r+t[11]*s+t[15]*o,n}function x0(n,e,t){const i=e[0],r=e[1],s=e[2],o=t[0],a=t[1],c=t[2],l=t[3],u=l*i+a*s-c*r,f=l*r+c*i-o*s,d=l*s+o*r-a*i,g=-o*i-a*r-c*s;return n[0]=u*l+g*-o+f*-c-d*-a,n[1]=f*l+g*-a+d*-o-u*-c,n[2]=d*l+g*-c+u*-a-f*-o,n[3]=e[3],n}(function(){const n=p0();return function(e,t,i,r,s,o){let a,c;for(t||(t=4),i||(i=0),r?c=Math.min(r*t+i,e.length):c=e.length,a=i;a<c;a+=t)n[0]=e[a],n[1]=e[a+1],n[2]=e[a+2],n[3]=e[a+3],s(n,n,o),e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3];return e}})();var Ro;(function(n){n[n.COL0ROW0=0]="COL0ROW0",n[n.COL0ROW1=1]="COL0ROW1",n[n.COL0ROW2=2]="COL0ROW2",n[n.COL0ROW3=3]="COL0ROW3",n[n.COL1ROW0=4]="COL1ROW0",n[n.COL1ROW1=5]="COL1ROW1",n[n.COL1ROW2=6]="COL1ROW2",n[n.COL1ROW3=7]="COL1ROW3",n[n.COL2ROW0=8]="COL2ROW0",n[n.COL2ROW1=9]="COL2ROW1",n[n.COL2ROW2=10]="COL2ROW2",n[n.COL2ROW3=11]="COL2ROW3",n[n.COL3ROW0=12]="COL3ROW0",n[n.COL3ROW1=13]="COL3ROW1",n[n.COL3ROW2=14]="COL3ROW2",n[n.COL3ROW3=15]="COL3ROW3"})(Ro||(Ro={}));const E0=45*Math.PI/180,S0=1,gs=.1,ps=500,P0=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);class xe extends t0{static get IDENTITY(){return A0()}static get ZERO(){return T0()}get ELEMENTS(){return 16}get RANK(){return 4}get INDICES(){return Ro}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this[9]=e[9],this[10]=e[10],this[11]=e[11],this[12]=e[12],this[13]=e[13],this[14]=e[14],this[15]=e[15],this.check()}set(e,t,i,r,s,o,a,c,l,u,f,d,g,p,m,_){return this[0]=e,this[1]=t,this[2]=i,this[3]=r,this[4]=s,this[5]=o,this[6]=a,this[7]=c,this[8]=l,this[9]=u,this[10]=f,this[11]=d,this[12]=g,this[13]=p,this[14]=m,this[15]=_,this.check()}setRowMajor(e,t,i,r,s,o,a,c,l,u,f,d,g,p,m,_){return this[0]=e,this[1]=s,this[2]=l,this[3]=g,this[4]=t,this[5]=o,this[6]=u,this[7]=p,this[8]=i,this[9]=a,this[10]=f,this[11]=m,this[12]=r,this[13]=c,this[14]=d,this[15]=_,this.check()}toRowMajor(e){return e[0]=this[0],e[1]=this[4],e[2]=this[8],e[3]=this[12],e[4]=this[1],e[5]=this[5],e[6]=this[9],e[7]=this[13],e[8]=this[2],e[9]=this[6],e[10]=this[10],e[11]=this[14],e[12]=this[3],e[13]=this[7],e[14]=this[11],e[15]=this[15],e}identity(){return this.copy(P0)}fromObject(e){return this.check()}fromQuaternion(e){return c0(this,e),this.check()}frustum(e){const{left:t,right:i,bottom:r,top:s,near:o=gs,far:a=ps}=e;return a===1/0?L0(this,t,i,r,s,o):l0(this,t,i,r,s,o,a),this.check()}lookAt(e){const{eye:t,center:i=[0,0,0],up:r=[0,1,0]}=e;return g0(this,t,i,r),this.check()}ortho(e){const{left:t,right:i,bottom:r,top:s,near:o=gs,far:a=ps}=e;return d0(this,t,i,r,s,o,a),this.check()}orthographic(e){const{fovy:t=E0,aspect:i=S0,focalDistance:r=1,near:s=gs,far:o=ps}=e;ul(t);const a=t/2,c=r*Math.tan(a),l=c*i;return this.ortho({left:-l,right:l,bottom:-c,top:c,near:s,far:o})}perspective(e){const{fovy:t=45*Math.PI/180,aspect:i=1,near:r=.1,far:s=500}=e;return ul(t),f0(this,t,i,r,s),this.check()}determinant(){return s0(this)}getScale(e=[-0,-0,-0]){return e[0]=Math.sqrt(this[0]*this[0]+this[1]*this[1]+this[2]*this[2]),e[1]=Math.sqrt(this[4]*this[4]+this[5]*this[5]+this[6]*this[6]),e[2]=Math.sqrt(this[8]*this[8]+this[9]*this[9]+this[10]*this[10]),e}getTranslation(e=[-0,-0,-0]){return e[0]=this[12],e[1]=this[13],e[2]=this[14],e}getRotation(e,t){e=e||[-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0],t=t||[-0,-0,-0];const i=this.getScale(t),r=1/i[0],s=1/i[1],o=1/i[2];return e[0]=this[0]*r,e[1]=this[1]*s,e[2]=this[2]*o,e[3]=0,e[4]=this[4]*r,e[5]=this[5]*s,e[6]=this[6]*o,e[7]=0,e[8]=this[8]*r,e[9]=this[9]*s,e[10]=this[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}getRotationMatrix3(e,t){e=e||[-0,-0,-0,-0,-0,-0,-0,-0,-0],t=t||[-0,-0,-0];const i=this.getScale(t),r=1/i[0],s=1/i[1],o=1/i[2];return e[0]=this[0]*r,e[1]=this[1]*s,e[2]=this[2]*o,e[3]=this[4]*r,e[4]=this[5]*s,e[5]=this[6]*o,e[6]=this[8]*r,e[7]=this[9]*s,e[8]=this[10]*o,e}transpose(){return r0(this,this),this.check()}invert(){return Io(this,this),this.check()}multiplyLeft(e){return lt(this,e,this),this.check()}multiplyRight(e){return lt(this,this,e),this.check()}rotateX(e){return ph(this,this,e),this.check()}rotateY(e){return a0(this,this,e),this.check()}rotateZ(e){return mh(this,this,e),this.check()}rotateXYZ(e){return this.rotateX(e[0]).rotateY(e[1]).rotateZ(e[2])}rotateAxis(e,t){return o0(this,this,e,t),this.check()}scale(e){return Na(this,this,Array.isArray(e)?e:[e,e,e]),this.check()}translate(e){return nr(this,this,e),this.check()}transform(e,t){return e.length===4?(t=tn(t||[-0,-0,-0,-0],e,this),Ai(t,4),t):this.transformAsPoint(e,t)}transformAsPoint(e,t){const{length:i}=e;let r;switch(i){case 2:r=$w(t||[-0,-0],e,this);break;case 3:r=ka(t||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return Ai(r,e.length),r}transformAsVector(e,t){let i;switch(e.length){case 2:i=zw(t||[-0,-0],e,this);break;case 3:i=uh(t||[-0,-0,-0],e,this);break;default:throw new Error("Illegal vector")}return Ai(i,e.length),i}transformPoint(e,t){return this.transformAsPoint(e,t)}transformVector(e,t){return this.transformAsPoint(e,t)}transformDirection(e,t){return this.transformAsVector(e,t)}makeRotationX(e){return this.identity().rotateX(e)}makeTranslation(e,t,i){return this.identity().translate([e,t,i])}}let _i,bi;function T0(){return _i||(_i=new xe([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),Object.freeze(_i)),_i}function A0(){return bi||(bi=new xe,Object.freeze(bi)),bi}function ul(n){if(n>Math.PI*2)throw Error("expected radians")}function L0(n,e,t,i,r,s){const o=2*s/(t-e),a=2*s/(r-i),c=(t+e)/(t-e),l=(r+i)/(r-i),u=-1,f=-1,d=-2*s;return n[0]=o,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=a,n[6]=0,n[7]=0,n[8]=c,n[9]=l,n[10]=u,n[11]=f,n[12]=0,n[13]=0,n[14]=d,n[15]=0,n}function fl(){const n=new ve(4);return ve!=Float32Array&&(n[0]=0,n[1]=0,n[2]=0),n[3]=1,n}function C0(n){return n[0]=0,n[1]=0,n[2]=0,n[3]=1,n}function _h(n,e,t){t=t*.5;const i=Math.sin(t);return n[0]=i*e[0],n[1]=i*e[1],n[2]=i*e[2],n[3]=Math.cos(t),n}function hl(n,e,t){const i=e[0],r=e[1],s=e[2],o=e[3],a=t[0],c=t[1],l=t[2],u=t[3];return n[0]=i*u+o*a+r*l-s*c,n[1]=r*u+o*c+s*a-i*l,n[2]=s*u+o*l+i*c-r*a,n[3]=o*u-i*a-r*c-s*l,n}function M0(n,e,t){t*=.5;const i=e[0],r=e[1],s=e[2],o=e[3],a=Math.sin(t),c=Math.cos(t);return n[0]=i*c+o*a,n[1]=r*c+s*a,n[2]=s*c-r*a,n[3]=o*c-i*a,n}function I0(n,e,t){t*=.5;const i=e[0],r=e[1],s=e[2],o=e[3],a=Math.sin(t),c=Math.cos(t);return n[0]=i*c-s*a,n[1]=r*c+o*a,n[2]=s*c+i*a,n[3]=o*c-r*a,n}function R0(n,e,t){t*=.5;const i=e[0],r=e[1],s=e[2],o=e[3],a=Math.sin(t),c=Math.cos(t);return n[0]=i*c+r*a,n[1]=r*c-i*a,n[2]=s*c+o*a,n[3]=o*c-s*a,n}function B0(n,e){const t=e[0],i=e[1],r=e[2];return n[0]=t,n[1]=i,n[2]=r,n[3]=Math.sqrt(Math.abs(1-t*t-i*i-r*r)),n}function Li(n,e,t,i){const r=e[0],s=e[1],o=e[2],a=e[3];let c=t[0],l=t[1],u=t[2],f=t[3],d,g,p,m,_;return d=r*c+s*l+o*u+a*f,d<0&&(d=-d,c=-c,l=-l,u=-u,f=-f),1-d>yn?(g=Math.acos(d),_=Math.sin(g),p=Math.sin((1-i)*g)/_,m=Math.sin(i*g)/_):(p=1-i,m=i),n[0]=p*r+m*c,n[1]=p*s+m*l,n[2]=p*o+m*u,n[3]=p*a+m*f,n}function O0(n,e){const t=e[0],i=e[1],r=e[2],s=e[3],o=t*t+i*i+r*r+s*s,a=o?1/o:0;return n[0]=-t*a,n[1]=-i*a,n[2]=-r*a,n[3]=s*a,n}function k0(n,e){return n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n[3]=e[3],n}function bh(n,e){const t=e[0]+e[4]+e[8];let i;if(t>0)i=Math.sqrt(t+1),n[3]=.5*i,i=.5/i,n[0]=(e[5]-e[7])*i,n[1]=(e[6]-e[2])*i,n[2]=(e[1]-e[3])*i;else{let r=0;e[4]>e[0]&&(r=1),e[8]>e[r*3+r]&&(r=2);const s=(r+1)%3,o=(r+2)%3;i=Math.sqrt(e[r*3+r]-e[s*3+s]-e[o*3+o]+1),n[r]=.5*i,i=.5/i,n[3]=(e[s*3+o]-e[o*3+s])*i,n[s]=(e[s*3+r]+e[r*3+s])*i,n[o]=(e[o*3+r]+e[r*3+o])*i}return n}const D0=m0,F0=$a,N0=w0,$0=v0,U0=_0,z0=b0,yh=y0,G0=(function(){const n=fh(),e=ll(1,0,0),t=ll(0,1,0);return function(i,r,s){const o=wn(r,s);return o<-.999999?(ct(n,e,r),gh(n)<1e-6&&ct(n,t,r),hh(n,n),_h(i,n,Math.PI),i):o>.999999?(i[0]=0,i[1]=0,i[2]=0,i[3]=1,i):(ct(n,r,s),i[0]=n[0],i[1]=n[1],i[2]=n[2],i[3]=1+o,yh(i,i))}})();(function(){const n=fl(),e=fl();return function(t,i,r,s,o,a){return Li(n,i,o,a),Li(e,r,s,a),Li(t,n,e,2*a*(1-a)),t}})();(function(){const n=n0();return function(e,t,i,r){return n[0]=i[0],n[3]=i[1],n[6]=i[2],n[1]=r[0],n[4]=r[1],n[7]=r[2],n[2]=-t[0],n[5]=-t[1],n[8]=-t[2],yh(e,bh(e,n))}})();const V0=[0,0,0,1];class j0 extends Oa{constructor(e=0,t=0,i=0,r=1){super(-0,-0,-0,-0),Array.isArray(e)&&arguments.length===1?this.copy(e):this.set(e,t,i,r)}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this.check()}set(e,t,i,r){return this[0]=e,this[1]=t,this[2]=i,this[3]=r,this.check()}fromObject(e){return this[0]=e.x,this[1]=e.y,this[2]=e.z,this[3]=e.w,this.check()}fromMatrix3(e){return bh(this,e),this.check()}fromAxisRotation(e,t){return _h(this,e,t),this.check()}identity(){return C0(this),this.check()}setAxisAngle(e,t){return this.fromAxisRotation(e,t)}get ELEMENTS(){return 4}get x(){return this[0]}set x(e){this[0]=z(e)}get y(){return this[1]}set y(e){this[1]=z(e)}get z(){return this[2]}set z(e){this[2]=z(e)}get w(){return this[3]}set w(e){this[3]=z(e)}len(){return U0(this)}lengthSquared(){return z0(this)}dot(e){return N0(this,e)}rotationTo(e,t){return G0(this,e,t),this.check()}add(e){return D0(this,this,e),this.check()}calculateW(){return B0(this,this),this.check()}conjugate(){return k0(this,this),this.check()}invert(){return O0(this,this),this.check()}lerp(e,t,i){return i===void 0?this.lerp(this,e,t):($0(this,e,t,i),this.check())}multiplyRight(e){return hl(this,this,e),this.check()}multiplyLeft(e){return hl(this,e,this),this.check()}normalize(){const e=this.len(),t=e>0?1/e:0;return this[0]=this[0]*t,this[1]=this[1]*t,this[2]=this[2]*t,this[3]=this[3]*t,e===0&&(this[3]=1),this.check()}rotateX(e){return M0(this,this,e),this.check()}rotateY(e){return I0(this,this,e),this.check()}rotateZ(e){return R0(this,this,e),this.check()}scale(e){return F0(this,this,e),this.check()}slerp(e,t,i){let r,s,o;switch(arguments.length){case 1:({start:r=V0,target:s,ratio:o}=e);break;case 2:r=this,s=e,o=t;break;default:r=e,s=t,o=i}return Li(this,r,s,o),this.check()}transformVector4(e,t=new Fa){return x0(t,e,this),Ai(t,4)}lengthSq(){return this.lengthSquared()}setFromAxisAngle(e,t){return this.setAxisAngle(e,t)}premultiply(e){return this.multiplyLeft(e)}multiply(e){return this.multiplyRight(e)}}function wh(n,e=[],t=0){const i=Math.fround(n),r=n-i;return e[t]=i,e[t+1]=r,e}function W0(n){return n-Math.fround(n)}function H0(n){const e=new Float32Array(32);for(let t=0;t<4;++t)for(let i=0;i<4;++i){const r=t*4+i;wh(n[i*4+t],e,r*2)}return e}function Y0(n,e=!0){return n??e}function q0(n=[0,0,0],e=!0){return e?n.map(t=>t/255):[...n]}function X0(n,e=!0){const t=q0(n.slice(0,3),e),i=Number.isFinite(n[3]),r=i?n[3]:1;return[t[0],t[1],t[2],e&&i?r/255:r]}const Z0=`#ifdef LUMA_FP32_TAN_PRECISION_WORKAROUND

// All these functions are for substituting tan() function from Intel GPU only
const float TWO_PI = 6.2831854820251465;
const float PI_2 = 1.5707963705062866;
const float PI_16 = 0.1963495463132858;

const float SIN_TABLE_0 = 0.19509032368659973;
const float SIN_TABLE_1 = 0.3826834261417389;
const float SIN_TABLE_2 = 0.5555702447891235;
const float SIN_TABLE_3 = 0.7071067690849304;

const float COS_TABLE_0 = 0.9807852506637573;
const float COS_TABLE_1 = 0.9238795042037964;
const float COS_TABLE_2 = 0.8314695954322815;
const float COS_TABLE_3 = 0.7071067690849304;

const float INVERSE_FACTORIAL_3 = 1.666666716337204e-01; // 1/3!
const float INVERSE_FACTORIAL_5 = 8.333333767950535e-03; // 1/5!
const float INVERSE_FACTORIAL_7 = 1.9841270113829523e-04; // 1/7!
const float INVERSE_FACTORIAL_9 = 2.75573188446287533e-06; // 1/9!

float sin_taylor_fp32(float a) {
  float r, s, t, x;

  if (a == 0.0) {
    return 0.0;
  }

  x = -a * a;
  s = a;
  r = a;

  r = r * x;
  t = r * INVERSE_FACTORIAL_3;
  s = s + t;

  r = r * x;
  t = r * INVERSE_FACTORIAL_5;
  s = s + t;

  r = r * x;
  t = r * INVERSE_FACTORIAL_7;
  s = s + t;

  r = r * x;
  t = r * INVERSE_FACTORIAL_9;
  s = s + t;

  return s;
}

void sincos_taylor_fp32(float a, out float sin_t, out float cos_t) {
  if (a == 0.0) {
    sin_t = 0.0;
    cos_t = 1.0;
  }
  sin_t = sin_taylor_fp32(a);
  cos_t = sqrt(1.0 - sin_t * sin_t);
}

float tan_taylor_fp32(float a) {
    float sin_a;
    float cos_a;

    if (a == 0.0) {
        return 0.0;
    }

    // 2pi range reduction
    float z = floor(a / TWO_PI);
    float r = a - TWO_PI * z;

    float t;
    float q = floor(r / PI_2 + 0.5);
    int j = int(q);

    if (j < -2 || j > 2) {
        return 1.0 / 0.0;
    }

    t = r - PI_2 * q;

    q = floor(t / PI_16 + 0.5);
    int k = int(q);
    int abs_k = int(abs(float(k)));

    if (abs_k > 4) {
        return 1.0 / 0.0;
    } else {
        t = t - PI_16 * q;
    }

    float u = 0.0;
    float v = 0.0;

    float sin_t, cos_t;
    float s, c;
    sincos_taylor_fp32(t, sin_t, cos_t);

    if (k == 0) {
        s = sin_t;
        c = cos_t;
    } else {
        if (abs(float(abs_k) - 1.0) < 0.5) {
            u = COS_TABLE_0;
            v = SIN_TABLE_0;
        } else if (abs(float(abs_k) - 2.0) < 0.5) {
            u = COS_TABLE_1;
            v = SIN_TABLE_1;
        } else if (abs(float(abs_k) - 3.0) < 0.5) {
            u = COS_TABLE_2;
            v = SIN_TABLE_2;
        } else if (abs(float(abs_k) - 4.0) < 0.5) {
            u = COS_TABLE_3;
            v = SIN_TABLE_3;
        }
        if (k > 0) {
            s = u * sin_t + v * cos_t;
            c = u * cos_t - v * sin_t;
        } else {
            s = u * sin_t - v * cos_t;
            c = u * cos_t + v * sin_t;
        }
    }

    if (j == 0) {
        sin_a = s;
        cos_a = c;
    } else if (j == 1) {
        sin_a = c;
        cos_a = -s;
    } else if (j == -1) {
        sin_a = -c;
        cos_a = s;
    } else {
        sin_a = -s;
        cos_a = -c;
    }
    return sin_a / cos_a;
}
#endif

float tan_fp32(float a) {
#ifdef LUMA_FP32_TAN_PRECISION_WORKAROUND
  return tan_taylor_fp32(a);
#else
  return tan(a);
#endif
}
`,K0=`#ifdef LUMA_FP32_TAN_PRECISION_WORKAROUND
const FP32_TWO_PI: f32 = 6.2831854820251465;
const FP32_PI_2: f32 = 1.5707963705062866;
const FP32_PI_16: f32 = 0.1963495463132858;

const FP32_SIN_TABLE_0: f32 = 0.19509032368659973;
const FP32_SIN_TABLE_1: f32 = 0.3826834261417389;
const FP32_SIN_TABLE_2: f32 = 0.5555702447891235;
const FP32_SIN_TABLE_3: f32 = 0.7071067690849304;

const FP32_COS_TABLE_0: f32 = 0.9807852506637573;
const FP32_COS_TABLE_1: f32 = 0.9238795042037964;
const FP32_COS_TABLE_2: f32 = 0.8314695954322815;
const FP32_COS_TABLE_3: f32 = 0.7071067690849304;

const FP32_INVERSE_FACTORIAL_3: f32 = 1.666666716337204e-01;
const FP32_INVERSE_FACTORIAL_5: f32 = 8.333333767950535e-03;
const FP32_INVERSE_FACTORIAL_7: f32 = 1.9841270113829523e-04;
const FP32_INVERSE_FACTORIAL_9: f32 = 2.75573188446287533e-06;
const FP32_OVERFLOW: f32 = 3.402823466e+38;

fn sin_taylor_fp32(a: f32) -> f32 {
  if (a == 0.0) {
    return 0.0;
  }

  let x = -a * a;
  var sum = a;
  var term = a;

  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_3;
  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_5;
  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_7;
  term = term * x;
  sum = sum + term * FP32_INVERSE_FACTORIAL_9;

  return sum;
}

fn tan_taylor_fp32(a: f32) -> f32 {
  if (a == 0.0) {
    return 0.0;
  }

  let z = floor(a / FP32_TWO_PI);
  let reduced = a - FP32_TWO_PI * z;

  var quadrantValue = floor(reduced / FP32_PI_2 + 0.5);
  let quadrant = i32(quadrantValue);
  if (quadrant < -2 || quadrant > 2) {
    return FP32_OVERFLOW;
  }

  var angle = reduced - FP32_PI_2 * quadrantValue;
  quadrantValue = floor(angle / FP32_PI_16 + 0.5);
  let tableIndex = i32(quadrantValue);
  let absoluteTableIndex = abs(tableIndex);
  if (absoluteTableIndex > 4) {
    return FP32_OVERFLOW;
  }

  angle = angle - FP32_PI_16 * quadrantValue;
  let sinAngle = sin_taylor_fp32(angle);
  let cosAngle = sqrt(1.0 - sinAngle * sinAngle);

  var tableCos = 0.0;
  var tableSin = 0.0;
  if (absoluteTableIndex == 1) {
    tableCos = FP32_COS_TABLE_0;
    tableSin = FP32_SIN_TABLE_0;
  } else if (absoluteTableIndex == 2) {
    tableCos = FP32_COS_TABLE_1;
    tableSin = FP32_SIN_TABLE_1;
  } else if (absoluteTableIndex == 3) {
    tableCos = FP32_COS_TABLE_2;
    tableSin = FP32_SIN_TABLE_2;
  } else if (absoluteTableIndex == 4) {
    tableCos = FP32_COS_TABLE_3;
    tableSin = FP32_SIN_TABLE_3;
  }

  var sinReduced = sinAngle;
  var cosReduced = cosAngle;
  if (tableIndex > 0) {
    sinReduced = tableCos * sinAngle + tableSin * cosAngle;
    cosReduced = tableCos * cosAngle - tableSin * sinAngle;
  } else if (tableIndex < 0) {
    sinReduced = tableCos * sinAngle - tableSin * cosAngle;
    cosReduced = tableCos * cosAngle + tableSin * sinAngle;
  }

  var sinValue = 0.0;
  var cosValue = 0.0;
  if (quadrant == 0) {
    sinValue = sinReduced;
    cosValue = cosReduced;
  } else if (quadrant == 1) {
    sinValue = cosReduced;
    cosValue = -sinReduced;
  } else if (quadrant == -1) {
    sinValue = -cosReduced;
    cosValue = sinReduced;
  } else {
    sinValue = -sinReduced;
    cosValue = -cosReduced;
  }

  return sinValue / cosValue;
}

fn tan_fp32(a: f32) -> f32 {
  return tan_taylor_fp32(a);
}
#else
fn tan_fp32(a: f32) -> f32 {
  return tan(a);
}
#endif
`,vh={name:"fp32",source:K0,vs:Z0},dl=`
layout(std140) uniform fp64arithmeticUniforms {
  uniform float ONE;
  uniform float SPLIT;
} fp64;

/*
About LUMA_FP64_CODE_ELIMINATION_WORKAROUND

The purpose of this workaround is to prevent shader compilers from
optimizing away necessary arithmetic operations by swapping their sequences
or transform the equation to some 'equivalent' form.

These helpers implement Dekker/Veltkamp-style error tracking. If the compiler
folds constants or reassociates the arithmetic, the high/low split can stop
tracking the rounding error correctly. That failure mode tends to look fine in
simple coordinate setup, but then breaks down inside iterative arithmetic such
as fp64 Mandelbrot loops.

The method is to multiply an artifical variable, ONE, which will be known to
the compiler to be 1 only at runtime. The whole expression is then represented
as a polynomial with respective to ONE. In the coefficients of all terms, only one a
and one b should appear

err = (a + b) * ONE^6 - a * ONE^5 - (a + b) * ONE^4 + a * ONE^3 - b - (a + b) * ONE^2 + a * ONE
*/

float prevent_fp64_optimization(float value) {
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  return value + fp64.ONE * 0.0;
#else
  return value;
#endif
}

// Divide float number to high and low floats to extend fraction bits
vec2 split(float a) {
  // Keep SPLIT as a runtime uniform so the compiler cannot fold the Dekker
  // split into a constant expression and reassociate the recovery steps.
  float split = prevent_fp64_optimization(fp64.SPLIT);
  float t = prevent_fp64_optimization(a * split);
  float temp = t - a;
  float a_hi = t - temp;
  float a_lo = a - a_hi;
  return vec2(a_hi, a_lo);
}

// Divide float number again when high float uses too many fraction bits
vec2 split2(vec2 a) {
  vec2 b = split(a.x);
  b.y += a.y;
  return b;
}

// Special sum operation when a > b
vec2 quickTwoSum(float a, float b) {
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float sum = (a + b) * fp64.ONE;
  float err = b - (sum - a) * fp64.ONE;
#else
  float sum = a + b;
  float err = b - (sum - a);
#endif
  return vec2(sum, err);
}

// General sum operation
vec2 twoSum(float a, float b) {
  float s = (a + b);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float v = (s * fp64.ONE - a) * fp64.ONE;
  float err = (a - (s - v) * fp64.ONE) * fp64.ONE * fp64.ONE * fp64.ONE + (b - v);
#else
  float v = s - a;
  float err = (a - (s - v)) + (b - v);
#endif
  return vec2(s, err);
}

vec2 twoSub(float a, float b) {
  float s = (a - b);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float v = (s * fp64.ONE - a) * fp64.ONE;
  float err = (a - (s - v) * fp64.ONE) * fp64.ONE * fp64.ONE * fp64.ONE - (b + v);
#else
  float v = s - a;
  float err = (a - (s - v)) - (b + v);
#endif
  return vec2(s, err);
}

vec2 twoSqr(float a) {
  float prod = a * a;
  vec2 a_fp64 = split(a);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float err = ((a_fp64.x * a_fp64.x - prod) * fp64.ONE + 2.0 * a_fp64.x *
    a_fp64.y * fp64.ONE * fp64.ONE) + a_fp64.y * a_fp64.y * fp64.ONE * fp64.ONE * fp64.ONE;
#else
  float err = ((a_fp64.x * a_fp64.x - prod) + 2.0 * a_fp64.x * a_fp64.y) + a_fp64.y * a_fp64.y;
#endif
  return vec2(prod, err);
}

vec2 twoProd(float a, float b) {
  float prod = a * b;
  vec2 a_fp64 = split(a);
  vec2 b_fp64 = split(b);
  // twoProd is especially sensitive because mul_fp64 and div_fp64 both depend
  // on the split terms and cross terms staying in the original evaluation
  // order. If the compiler folds or reassociates them, the low part tends to
  // collapse to zero or NaN on some drivers.
  float highProduct = prevent_fp64_optimization(a_fp64.x * b_fp64.x);
  float crossProduct1 = prevent_fp64_optimization(a_fp64.x * b_fp64.y);
  float crossProduct2 = prevent_fp64_optimization(a_fp64.y * b_fp64.x);
  float lowProduct = prevent_fp64_optimization(a_fp64.y * b_fp64.y);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float err1 = (highProduct - prod) * fp64.ONE;
  float err2 = crossProduct1 * fp64.ONE * fp64.ONE;
  float err3 = crossProduct2 * fp64.ONE * fp64.ONE * fp64.ONE;
  float err4 = lowProduct * fp64.ONE * fp64.ONE * fp64.ONE * fp64.ONE;
#else
  float err1 = highProduct - prod;
  float err2 = crossProduct1;
  float err3 = crossProduct2;
  float err4 = lowProduct;
#endif
  float err = ((err1 + err2) + err3) + err4;
  return vec2(prod, err);
}

vec2 sum_fp64(vec2 a, vec2 b) {
  vec2 s, t;
  s = twoSum(a.x, b.x);
  t = twoSum(a.y, b.y);
  s.y += t.x;
  s = quickTwoSum(s.x, s.y);
  s.y += t.y;
  s = quickTwoSum(s.x, s.y);
  return s;
}

vec2 sub_fp64(vec2 a, vec2 b) {
  vec2 s, t;
  s = twoSub(a.x, b.x);
  t = twoSub(a.y, b.y);
  s.y += t.x;
  s = quickTwoSum(s.x, s.y);
  s.y += t.y;
  s = quickTwoSum(s.x, s.y);
  return s;
}

vec2 mul_fp64(vec2 a, vec2 b) {
  vec2 prod = twoProd(a.x, b.x);
  // y component is for the error
  prod.y += a.x * b.y;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  prod.y += a.y * b.x;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  return prod;
}

vec2 div_fp64(vec2 a, vec2 b) {
  float xn = 1.0 / b.x;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  vec2 yn = mul_fp64(a, vec2(xn, 0));
#else
  vec2 yn = a * xn;
#endif
  float diff = (sub_fp64(a, mul_fp64(b, yn))).x;
  vec2 prod = twoProd(xn, diff);
  return sum_fp64(yn, prod);
}

vec2 sqrt_fp64(vec2 a) {
  if (a.x == 0.0 && a.y == 0.0) return vec2(0.0, 0.0);
  if (a.x < 0.0) return vec2(0.0 / 0.0, 0.0 / 0.0);

  float x = 1.0 / sqrt(a.x);
  float yn = a.x * x;
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  vec2 yn_sqr = twoSqr(yn) * fp64.ONE;
#else
  vec2 yn_sqr = twoSqr(yn);
#endif
  float diff = sub_fp64(a, yn_sqr).x;
  vec2 prod = twoProd(x * 0.5, diff);
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  return sum_fp64(split(yn), prod);
#else
  return sum_fp64(vec2(yn, 0.0), prod);
#endif
}
`,Q0=`struct Fp64F32Bits {
  sign: u32,
  baseExponent: i32,
  significand: u32,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};

// Decode an f32 as (-1)^sign * significand * 2^baseExponent.
fn fp64_decode_f32_bits(bits: u32) -> Fp64F32Bits {
  let sign = bits >> 31u;
  let exponentBits = (bits >> 23u) & 0xffu;
  let fraction = bits & 0x7fffffu;

  if (exponentBits == 0xffu) {
    return Fp64F32Bits(sign, 0, 0u, false, fraction == 0u, fraction != 0u);
  }
  if (exponentBits == 0u) {
    return Fp64F32Bits(sign, -149, fraction, fraction == 0u, false, false);
  }
  return Fp64F32Bits(sign, i32(exponentBits) - 150, 0x800000u | fraction, false, false, false);
}

fn fp64_f32_magnitude_compare(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  return select(-1, 1, aMagnitude > bMagnitude);
}

fn fp64_make_residual_f32_bits(
  exactSign: u32,
  exactMagnitude: vec2u,
  exactBaseExponent: i32,
  highBits: u32
) -> u32 {
  if (fp64_u64_is_zero(exactMagnitude)) {
    return 0u;
  }

  let high = fp64_decode_f32_bits(highBits);
  if (high.isInf || high.isNan) {
    return exactSign << 31u;
  }
  if (high.isZero) {
    return fp64_make_f32_bits_from_u64(exactSign, exactMagnitude, exactBaseExponent);
  }

  let commonBaseExponent = min(exactBaseExponent, high.baseExponent);
  let exactShift = exactBaseExponent - commonBaseExponent;
  let highShift = high.baseExponent - commonBaseExponent;

  // A normal two-sum/two-product residual never needs a shift this large.
  // This guard gives deterministic underflow behavior outside that contract.
  if (exactShift >= 64 || highShift >= 64) {
    return exactSign << 31u;
  }

  let exactAligned = fp64_u64_shift_left(exactMagnitude, u32(exactShift));
  let highAligned = fp64_u64_shift_left(vec2u(0u, high.significand), u32(highShift));
  let comparison = fp64_u64_compare(exactAligned, highAligned);
  if (comparison == 0) {
    return 0u;
  }

  var residualSign = exactSign;
  var residualMagnitude: vec2u;
  if (comparison > 0) {
    residualMagnitude = fp64_u64_sub(exactAligned, highAligned);
  } else {
    residualSign = exactSign ^ 1u;
    residualMagnitude = fp64_u64_sub(highAligned, exactAligned);
  }
  return fp64_make_f32_bits_from_u64(
    residualSign,
    residualMagnitude,
    commonBaseExponent
  );
}

fn fp64_split_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  let highBits = fp64_make_f32_bits_from_u64(sign, magnitude, baseExponent);
  let lowBits = fp64_make_residual_f32_bits(sign, magnitude, baseExponent, highBits);
  return vec2u(highBits, lowBits);
}

fn fp64_two_sum_integer_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_f32_bits(aBits);
  let b = fp64_decode_f32_bits(bBits);

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    if (a.isInf && b.isInf && a.sign != b.sign) {
      return vec2u(0x7fc00000u, 0u);
    }
    return select(vec2u(bBits, 0u), vec2u(aBits, 0u), a.isInf);
  }
  if (a.isZero && b.isZero) {
    return vec2u((a.sign & b.sign) << 31u, 0u);
  }
  if (a.isZero) {
    return vec2u(bBits, 0u);
  }
  if (b.isZero) {
    return vec2u(aBits, 0u);
  }

  let exponentDifference = select(
    b.baseExponent - a.baseExponent,
    a.baseExponent - b.baseExponent,
    a.baseExponent >= b.baseExponent
  );

  // Beyond half an ulp, rounding cannot change the larger operand. Returning
  // the smaller operand intact also avoids an unbounded integer alignment.
  // At a power-of-two boundary the spacing below the larger operand is half
  // the spacing above it, so an opposite-sign gap-25 operand can still change
  // the rounded high limb. Gap 26 is the first universally safe early-out.
  if (exponentDifference > 25) {
    if (fp64_f32_magnitude_compare(aBits, bBits) >= 0) {
      return vec2u(aBits, bBits);
    }
    return vec2u(bBits, aBits);
  }

  let commonBaseExponent = min(a.baseExponent, b.baseExponent);
  let aMagnitude = fp64_u64_shift_left(
    vec2u(0u, a.significand),
    u32(a.baseExponent - commonBaseExponent)
  );
  let bMagnitude = fp64_u64_shift_left(
    vec2u(0u, b.significand),
    u32(b.baseExponent - commonBaseExponent)
  );

  var resultSign = a.sign;
  var resultMagnitude: vec2u;
  if (a.sign == b.sign) {
    resultMagnitude = fp64_u64_add(aMagnitude, bMagnitude);
  } else {
    let comparison = fp64_u64_compare(aMagnitude, bMagnitude);
    if (comparison == 0) {
      return vec2u(0u, 0u);
    }
    if (comparison > 0) {
      resultMagnitude = fp64_u64_sub(aMagnitude, bMagnitude);
    } else {
      resultSign = b.sign;
      resultMagnitude = fp64_u64_sub(bMagnitude, aMagnitude);
    }
  }

  return fp64_split_accumulator_bits(resultSign, resultMagnitude, commonBaseExponent);
}

fn fp64_two_sum_integer(a: f32, b: f32) -> vec2f {
  let resultBits = fp64_two_sum_integer_bits(bitcast<u32>(a), bitcast<u32>(b));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn fp64_multiply_significands(a: u32, b: u32) -> vec2u {
  let aLow = a & 0xffffu;
  let aHigh = a >> 16u;
  let bLow = b & 0xffffu;
  let bHigh = b >> 16u;
  let lowProduct = aLow * bLow;
  let crossProduct = aLow * bHigh + aHigh * bLow;
  let highProduct = aHigh * bHigh;

  var result = vec2u(0u, lowProduct);
  result = fp64_u64_add(
    result,
    fp64_u64_shift_left(vec2u(0u, crossProduct), 16u)
  );
  result = fp64_u64_add(result, vec2u(highProduct, 0u));
  return result;
}

fn fp64_two_prod_integer_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_f32_bits(aBits);
  let b = fp64_decode_f32_bits(bBits);
  let resultSign = a.sign ^ b.sign;

  if (a.isNan || b.isNan || ((a.isZero || b.isZero) && (a.isInf || b.isInf))) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    return vec2u((resultSign << 31u) | 0x7f800000u, resultSign << 31u);
  }
  if (a.isZero || b.isZero) {
    return vec2u(resultSign << 31u, resultSign << 31u);
  }

  let magnitude = fp64_multiply_significands(a.significand, b.significand);
  return fp64_split_accumulator_bits(
    resultSign,
    magnitude,
    a.baseExponent + b.baseExponent
  );
}

fn fp64_two_prod_integer(a: f32, b: f32) -> vec2f {
  let resultBits = fp64_two_prod_integer_bits(bitcast<u32>(a), bitcast<u32>(b));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn fp64_round_add_integer(a: f32, b: f32) -> f32 {
  return fp64_two_sum_integer(a, b).x;
}

fn fp64_round_mul_integer(a: f32, b: f32) -> f32 {
  return fp64_two_prod_integer(a, b).x;
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_f32_finite_exponent(value: Fp64F32Bits) -> i32 {
  let mostSignificantBit = 31u - countLeadingZeros(value.significand);
  return value.baseExponent + i32(mostSignificantBit);
}

fn fp64_scale_f32_integer(value: f32, exponent: i32) -> f32 {
  let decoded = fp64_decode_f32_bits(bitcast<u32>(value));
  if (decoded.isZero || decoded.isInf || decoded.isNan) {
    return value;
  }
  let resultBits = fp64_make_f32_bits_from_u64(
    decoded.sign,
    vec2u(0u, decoded.significand),
    decoded.baseExponent + exponent
  );
  return bitcast<f32>(resultBits);
}

// Divide normalized significands so the hardware operation cannot overflow,
// underflow, or flush a subnormal result. Reapply the exponent with integer
// packing, which also produces subnormal correction limbs without relying on
// floating-point arithmetic to preserve them.
fn fp64_divide_f32_integer(aValue: f32, bValue: f32) -> f32 {
  let a = fp64_decode_f32_bits(bitcast<u32>(aValue));
  let b = fp64_decode_f32_bits(bitcast<u32>(bValue));
  if (a.isZero || b.isZero || a.isInf || b.isInf || a.isNan || b.isNan) {
    return aValue / bValue;
  }

  let aMostSignificantBit = 31u - countLeadingZeros(a.significand);
  let bMostSignificantBit = 31u - countLeadingZeros(b.significand);
  let normalizedABits = fp64_make_f32_bits_from_u64(
    a.sign,
    vec2u(0u, a.significand),
    -i32(aMostSignificantBit)
  );
  let normalizedBBits = fp64_make_f32_bits_from_u64(
    b.sign,
    vec2u(0u, b.significand),
    -i32(bMostSignificantBit)
  );
  let normalizedQuotient = bitcast<f32>(normalizedABits) / bitcast<f32>(normalizedBBits);
  let quotient = fp64_decode_f32_bits(bitcast<u32>(normalizedQuotient));
  let exponentShift =
    a.baseExponent + i32(aMostSignificantBit) -
    b.baseExponent - i32(bMostSignificantBit);
  let quotientBits = fp64_make_f32_bits_from_u64(
    quotient.sign,
    vec2u(0u, quotient.significand),
    quotient.baseExponent + exponentShift
  );
  return bitcast<f32>(quotientBits);
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn split(a: f32) -> vec2f {
  let aBits = bitcast<u32>(a);
  let decoded = fp64_decode_f32_bits(aBits);
  if (decoded.isZero || decoded.isInf || decoded.isNan) {
    return vec2f(a, 0.0);
  }

  var roundedHigh = decoded.significand >> 12u;
  let remainder = decoded.significand & 0xfffu;
  if (remainder > 0x800u || (remainder == 0x800u && (roundedHigh & 1u) == 1u)) {
    roundedHigh = roundedHigh + 1u;
  }
  var highMagnitude = vec2u(0u, roundedHigh << 12u);
  var highBits = fp64_make_f32_bits_from_u64(
    decoded.sign,
    highMagnitude,
    decoded.baseExponent
  );
  // Rounding the high limb of a maximum-exponent value can overflow even
  // though the original value is finite. Truncate only in that boundary case
  // so split remains an exact finite decomposition.
  if (fp64_decode_f32_bits(highBits).isInf) {
    roundedHigh = decoded.significand >> 12u;
    highMagnitude = vec2u(0u, roundedHigh << 12u);
    highBits = fp64_make_f32_bits_from_u64(
      decoded.sign,
      highMagnitude,
      decoded.baseExponent
    );
  }
  let lowBits = fp64_make_residual_f32_bits(
    decoded.sign,
    vec2u(0u, decoded.significand),
    decoded.baseExponent,
    highBits
  );
  return vec2f(bitcast<f32>(highBits), bitcast<f32>(lowBits));
}

fn split2(a: vec2f) -> vec2f {
  var result = split(a.x);
  result.y = fp64_round_add_integer(result.y, a.y);
  return result;
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn quickTwoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}
#endif

fn twoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}

fn twoSub(a: f32, b: f32) -> vec2f {
  let bBits = bitcast<u32>(b) ^ 0x80000000u;
  let resultBits = fp64_two_sum_integer_bits(bitcast<u32>(a), bBits);
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn twoSqr(a: f32) -> vec2f {
  return fp64_two_prod_integer(a, a);
}

fn twoProd(a: f32, b: f32) -> vec2f {
  return fp64_two_prod_integer(a, b);
}
#endif

fn sum_fp64(a: vec2f, b: vec2f) -> vec2f {
  var sum = fp64_two_sum_integer(a.x, b.x);
  let lowSum = fp64_two_sum_integer(a.y, b.y);
  sum.y = fp64_round_add_integer(sum.y, lowSum.x);
  sum = fp64_two_sum_integer(sum.x, sum.y);
  sum.y = fp64_round_add_integer(sum.y, lowSum.y);
  return fp64_two_sum_integer(sum.x, sum.y);
}

fn sub_fp64(a: vec2f, b: vec2f) -> vec2f {
  let negatedB = vec2f(
    bitcast<f32>(bitcast<u32>(b.x) ^ 0x80000000u),
    bitcast<f32>(bitcast<u32>(b.y) ^ 0x80000000u)
  );
  return sum_fp64(a, negatedB);
}

fn mul_fp64(a: vec2f, b: vec2f) -> vec2f {
  var product = fp64_two_prod_integer(a.x, b.x);
  let crossProduct1 = fp64_round_mul_integer(a.x, b.y);
  product.y = fp64_round_add_integer(product.y, crossProduct1);
  product = fp64_two_sum_integer(product.x, product.y);
  let crossProduct2 = fp64_round_mul_integer(a.y, b.x);
  product.y = fp64_round_add_integer(product.y, crossProduct2);
  return fp64_two_sum_integer(product.x, product.y);
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_scale_fp64_integer(value: vec2f, exponent: i32) -> vec2f {
  let high = fp64_scale_f32_integer(value.x, exponent);
  let low = fp64_scale_f32_integer(value.y, exponent);
  return sum_fp64(vec2f(high, 0.0), vec2f(low, 0.0));
}

fn fp64_div_fp64_normalized(a: vec2f, b: vec2f) -> vec2f {
  let quotientHigh = fp64_divide_f32_integer(a.x, b.x);
  var quotient = vec2f(quotientHigh, 0.0);

  let remainder = sub_fp64(a, mul_fp64(b, quotient));
  let quotientLow = fp64_divide_f32_integer(remainder.x, b.x);
  quotient = sum_fp64(quotient, vec2f(quotientLow, 0.0));

  let secondRemainder = sub_fp64(a, mul_fp64(b, quotient));
  let correction = fp64_divide_f32_integer(secondRemainder.x, b.x);
  return sum_fp64(quotient, vec2f(correction, 0.0));
}

fn div_fp64(a: vec2f, b: vec2f) -> vec2f {
  let decodedA = fp64_decode_f32_bits(bitcast<u32>(a.x));
  let decodedB = fp64_decode_f32_bits(bitcast<u32>(b.x));
  if (
    decodedA.isZero || decodedB.isZero ||
    decodedA.isInf || decodedB.isInf ||
    decodedA.isNan || decodedB.isNan
  ) {
    return fp64_div_fp64_normalized(a, b);
  }

  let exponentA = fp64_f32_finite_exponent(decodedA);
  let exponentB = fp64_f32_finite_exponent(decodedB);
  // Correct the quotient near unity so b * q and the remainder stay clear of
  // both f32 underflow and overflow. The exponent difference is applied once.
  let normalizedA = fp64_scale_fp64_integer(a, -exponentA);
  let normalizedB = fp64_scale_fp64_integer(b, -exponentB);
  let normalizedQuotient = fp64_div_fp64_normalized(normalizedA, normalizedB);
  return fp64_scale_fp64_integer(normalizedQuotient, exponentA - exponentB);
}

fn fp64_sqrt_fp64_normalized(a: vec2f) -> vec2f {
  let estimate = sqrt(a.x);
  let difference = sub_fp64(a, fp64_two_prod_integer(estimate, estimate)).x;
  let denominator = fp64_round_add_integer(estimate, estimate);
  let correction = fp64_divide_f32_integer(difference, denominator);
  return sum_fp64(vec2f(estimate, 0.0), vec2f(correction, 0.0));
}

fn sqrt_fp64(a: vec2f) -> vec2f {
  let decoded = fp64_decode_f32_bits(bitcast<u32>(a.x));
  let decodedLow = fp64_decode_f32_bits(bitcast<u32>(a.y));
  if (decoded.isZero && decodedLow.isZero) {
    return vec2f(0.0, 0.0);
  }
  if (decoded.sign == 1u) {
    let nanValue = fp64_nan(a.x);
    return vec2f(nanValue, nanValue);
  }

  if (decoded.isInf || decoded.isNan) {
    return fp64_sqrt_fp64_normalized(a);
  }
  let exponent = fp64_f32_finite_exponent(decoded);
  // An even scale lets the final square-root rescale use an integer exponent.
  let evenExponent = exponent - (exponent & 1);
  let normalizedA = fp64_scale_fp64_integer(a, -evenExponent);
  let normalizedRoot = fp64_sqrt_fp64_normalized(normalizedA);
  return fp64_scale_fp64_integer(normalizedRoot, evenExponent / 2);
}
#endif
`,J0=`struct Fp64ArithmeticUniforms {
  ONE: f32,
  SPLIT: f32,
};

@group(0) @binding(auto) var<uniform> fp64arithmetic : Fp64ArithmeticUniforms;

#ifndef LUMA_FP64_F32_INPUT_ONLY
struct Fp64Bits {
  sign: u32,
  exponent: i32,
  significand: vec2u,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_nan(seed: f32) -> f32 {
  let nanBits = 0x7fc00000u | select(0u, 1u, seed < 0.0);
  return bitcast<f32>(nanBits);
}
#endif

fn fp64_u64_is_zero(value: vec2u) -> bool {
  return value.x == 0u && value.y == 0u;
}

fn fp64_u64_compare(a: vec2u, b: vec2u) -> i32 {
  if (a.x != b.x) {
    return select(-1, 1, a.x > b.x);
  }
  if (a.y != b.y) {
    return select(-1, 1, a.y > b.y);
  }
  return 0;
}

fn fp64_u64_add(a: vec2u, b: vec2u) -> vec2u {
  let low = a.y + b.y;
  let carry = select(0u, 1u, low < a.y);
  return vec2u(a.x + b.x + carry, low);
}

fn fp64_u64_sub(a: vec2u, b: vec2u) -> vec2u {
  let borrow = select(0u, 1u, a.y < b.y);
  return vec2u(a.x - b.x - borrow, a.y - b.y);
}

fn fp64_u64_shift_left(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }
  if (shift < 32u) {
    return vec2u((value.x << shift) | (value.y >> (32u - shift)), value.y << shift);
  }
  if (shift == 32u) {
    return vec2u(value.y, 0u);
  }
  if (shift < 64u) {
    return vec2u(value.y << (shift - 32u), 0u);
  }
  return vec2u(0u);
}

fn fp64_u64_shift_right(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }
  if (shift < 32u) {
    return vec2u(value.x >> shift, (value.y >> shift) | (value.x << (32u - shift)));
  }
  if (shift == 32u) {
    return vec2u(0u, value.x);
  }
  if (shift < 64u) {
    return vec2u(0u, value.x >> (shift - 32u));
  }
  return vec2u(0u);
}

fn fp64_u64_get_bit(value: vec2u, bitIndex: u32) -> bool {
  if (bitIndex >= 64u) {
    return false;
  }
  if (bitIndex >= 32u) {
    return ((value.x >> (bitIndex - 32u)) & 1u) != 0u;
  }
  return ((value.y >> bitIndex) & 1u) != 0u;
}

fn fp64_u64_has_bits_below(value: vec2u, bitCount: u32) -> bool {
  if (bitCount == 0u) {
    return false;
  }
  if (bitCount >= 64u) {
    return !fp64_u64_is_zero(value);
  }
  if (bitCount > 32u) {
    let highBitCount = bitCount - 32u;
    let highMask = (1u << highBitCount) - 1u;
    return value.y != 0u || (value.x & highMask) != 0u;
  }
  if (bitCount == 32u) {
    return value.y != 0u;
  }
  let lowMask = (1u << bitCount) - 1u;
  return (value.y & lowMask) != 0u;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_u64_shift_right_sticky(value: vec2u, shift: u32) -> vec2u {
  var shifted = fp64_u64_shift_right(value, shift);
  if (fp64_u64_has_bits_below(value, shift)) {
    shifted.y = shifted.y | 1u;
  }
  return shifted;
}
#endif

fn fp64_u64_count_leading_zeros(value: vec2u) -> u32 {
  if (value.x != 0u) {
    return countLeadingZeros(value.x);
  }
  return 32u + countLeadingZeros(value.y);
}

fn fp64_round_shift_right_to_u32(value: vec2u, shift: u32) -> u32 {
  if (shift == 0u) {
    return value.y;
  }

  let truncated = fp64_u64_shift_right(value, shift);
  var rounded = truncated.y;
  let guard = fp64_u64_get_bit(value, shift - 1u);
  let hasTrailingBits = fp64_u64_has_bits_below(value, shift - 1u);
  if (guard && (hasTrailingBits || (rounded & 1u) == 1u)) {
    rounded = rounded + 1u;
  }
  return rounded;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_round_shift_right(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }

  var rounded = fp64_u64_shift_right(value, shift);
  let guard = fp64_u64_get_bit(value, shift - 1u);
  let hasTrailingBits = fp64_u64_has_bits_below(value, shift - 1u);
  if (guard && (hasTrailingBits || (rounded.y & 1u) == 1u)) {
    rounded = fp64_u64_add(rounded, vec2u(0u, 1u));
  }
  return rounded;
}
#endif

fn fp64_make_f32_bits_from_u64(sign: u32, significand: vec2u, baseExponent: i32) -> u32 {
  if (fp64_u64_is_zero(significand)) {
    return sign << 31u;
  }

  let leadingZeros = fp64_u64_count_leading_zeros(significand);
  let mostSignificantBit = 63u - leadingZeros;
  var exponent = baseExponent + i32(mostSignificantBit);

  if (exponent > 127) {
    return (sign << 31u) | 0x7f800000u;
  }

  if (exponent >= -126) {
    let shift = i32(mostSignificantBit) - 23;
    var significand24: u32;
    if (shift > 0) {
      significand24 = fp64_round_shift_right_to_u32(significand, u32(shift));
    } else {
      significand24 = fp64_u64_shift_left(significand, u32(-shift)).y;
    }

    if (significand24 >= 0x1000000u) {
      significand24 = significand24 >> 1u;
      exponent = exponent + 1;
      if (exponent > 127) {
        return (sign << 31u) | 0x7f800000u;
      }
    }

    return (sign << 31u) | (u32(exponent + 127) << 23u) | (significand24 & 0x7fffffu);
  }

  let scaleExponent = baseExponent + 149;
  var mantissa: u32;
  if (scaleExponent >= 0) {
    mantissa = fp64_u64_shift_left(significand, u32(scaleExponent)).y;
  } else {
    mantissa = fp64_round_shift_right_to_u32(significand, u32(-scaleExponent));
  }

  if (mantissa >= 0x800000u) {
    return (sign << 31u) | 0x00800000u;
  }
  return (sign << 31u) | mantissa;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_decode_bits(bits: vec2u) -> Fp64Bits {
  let sign = bits.x >> 31u;
  let exponentBits = (bits.x >> 20u) & 0x7ffu;
  let fractionHigh = bits.x & 0xfffffu;
  let fractionLow = bits.y;
  let fraction = vec2u(fractionHigh, fractionLow);

  if (exponentBits == 0x7ffu) {
    let isInf = fp64_u64_is_zero(fraction);
    return Fp64Bits(sign, 0, vec2u(0u), false, isInf, !isInf);
  }

  if (exponentBits == 0u) {
    let isZero = fp64_u64_is_zero(fraction);
    return Fp64Bits(sign, -1022, fraction, isZero, false, false);
  }

  return Fp64Bits(sign, i32(exponentBits) - 1023, vec2u((1u << 20u) | fractionHigh, fractionLow), false, false, false);
}

fn fp64_finite_magnitude_compare(a: Fp64Bits, b: Fp64Bits) -> i32 {
  if (a.exponent != b.exponent) {
    return select(-1, 1, a.exponent > b.exponent);
  }
  return fp64_u64_compare(a.significand, b.significand);
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
struct Fp64RawF32Bits {
  sign: u32,
  baseExponent: i32,
  significand: u32,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};

// Decode an f32 as (-1)^sign * significand * 2^baseExponent. This shared
// integer representation lets normalization remain independent of the
// selected double-single arithmetic implementation.
fn fp64_decode_raw_f32_bits(bits: u32) -> Fp64RawF32Bits {
  let sign = bits >> 31u;
  let exponentBits = (bits >> 23u) & 0xffu;
  let fraction = bits & 0x7fffffu;

  if (exponentBits == 0xffu) {
    return Fp64RawF32Bits(sign, 0, 0u, false, fraction == 0u, fraction != 0u);
  }
  if (exponentBits == 0u) {
    return Fp64RawF32Bits(sign, -149, fraction, fraction == 0u, false, false);
  }
  return Fp64RawF32Bits(
    sign,
    i32(exponentBits) - 150,
    0x800000u | fraction,
    false,
    false,
    false
  );
}

fn fp64_raw_f32_magnitude_compare(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  return select(-1, 1, aMagnitude > bMagnitude);
}

fn fp64_make_raw_residual_f32_bits(
  exactSign: u32,
  exactMagnitude: vec2u,
  exactBaseExponent: i32,
  highBits: u32
) -> u32 {
  if (fp64_u64_is_zero(exactMagnitude)) {
    return 0u;
  }

  let high = fp64_decode_raw_f32_bits(highBits);
  if (high.isInf || high.isNan) {
    return 0u;
  }
  if (high.isZero) {
    return fp64_make_f32_bits_from_u64(exactSign, exactMagnitude, exactBaseExponent);
  }

  let commonBaseExponent = min(exactBaseExponent, high.baseExponent);
  let exactShift = exactBaseExponent - commonBaseExponent;
  let highShift = high.baseExponent - commonBaseExponent;
  if (exactShift >= 64 || highShift >= 64) {
    return 0u;
  }

  let exactAligned = fp64_u64_shift_left(exactMagnitude, u32(exactShift));
  let highAligned = fp64_u64_shift_left(vec2u(0u, high.significand), u32(highShift));
  let comparison = fp64_u64_compare(exactAligned, highAligned);
  if (comparison == 0) {
    return 0u;
  }

  var residualSign = exactSign;
  var residualMagnitude: vec2u;
  if (comparison > 0) {
    residualMagnitude = fp64_u64_sub(exactAligned, highAligned);
  } else {
    residualSign = exactSign ^ 1u;
    residualMagnitude = fp64_u64_sub(highAligned, exactAligned);
  }
  return fp64_make_f32_bits_from_u64(
    residualSign,
    residualMagnitude,
    commonBaseExponent
  );
}

fn fp64_split_raw_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  if (fp64_u64_is_zero(magnitude)) {
    return vec2u(0u);
  }
  let highBits = fp64_make_f32_bits_from_u64(sign, magnitude, baseExponent);
  let rawLowBits = fp64_make_raw_residual_f32_bits(sign, magnitude, baseExponent, highBits);
  let lowBits = select(rawLowBits, 0u, (rawLowBits & 0x7fffffffu) == 0u);
  if ((highBits & 0x7fffffffu) == 0u && (lowBits & 0x7fffffffu) == 0u) {
    return vec2u(0u);
  }
  return vec2u(highBits, lowBits);
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
// Round an arithmetic accumulator to binary64 before splitting it. The
// aligned add/subtract paths retain three guard bits plus a sticky bit, which
// is sufficient for round-to-nearest-even at the binary64 boundary.
fn fp64_split_binary64_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  if (fp64_u64_is_zero(magnitude)) {
    return vec2u(0u);
  }

  let mostSignificantBit = 63u - fp64_u64_count_leading_zeros(magnitude);
  let exponent = baseExponent + i32(mostSignificantBit);
  if (exponent > 1023) {
    return vec2u((sign << 31u) | 0x7f800000u, 0u);
  }

  var roundedMagnitude = magnitude;
  var roundedBaseExponent = baseExponent;
  if (exponent >= -1022) {
    if (mostSignificantBit > 52u) {
      let shift = mostSignificantBit - 52u;
      roundedMagnitude = fp64_round_shift_right(magnitude, shift);
      roundedBaseExponent = baseExponent + i32(shift);
    }
  } else {
    let shift = -1074 - baseExponent;
    if (shift > 0) {
      roundedMagnitude = fp64_round_shift_right(magnitude, u32(shift));
      roundedBaseExponent = -1074;
    }
  }

  if (fp64_u64_is_zero(roundedMagnitude)) {
    return vec2u(0u);
  }
  return fp64_split_raw_accumulator_bits(sign, roundedMagnitude, roundedBaseExponent);
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_add_raw_f32_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_raw_f32_bits(aBits);
  let b = fp64_decode_raw_f32_bits(bBits);

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    if (a.isInf && b.isInf && a.sign != b.sign) {
      return vec2u(0x7fc00000u, 0u);
    }
    return select(vec2u(bBits, 0u), vec2u(aBits, 0u), a.isInf);
  }
  if (a.isZero && b.isZero) {
    return vec2u(0u);
  }
  if (a.isZero) {
    return vec2u(bBits, 0u);
  }
  if (b.isZero) {
    return vec2u(aBits, 0u);
  }

  let exponentDifference = abs(a.baseExponent - b.baseExponent);
  if (exponentDifference > 25) {
    if (fp64_raw_f32_magnitude_compare(aBits, bBits) >= 0) {
      return vec2u(aBits, bBits);
    }
    return vec2u(bBits, aBits);
  }

  let commonBaseExponent = min(a.baseExponent, b.baseExponent);
  let aMagnitude = fp64_u64_shift_left(
    vec2u(0u, a.significand),
    u32(a.baseExponent - commonBaseExponent)
  );
  let bMagnitude = fp64_u64_shift_left(
    vec2u(0u, b.significand),
    u32(b.baseExponent - commonBaseExponent)
  );

  var resultSign = a.sign;
  var resultMagnitude: vec2u;
  if (a.sign == b.sign) {
    resultMagnitude = fp64_u64_add(aMagnitude, bMagnitude);
  } else {
    let comparison = fp64_u64_compare(aMagnitude, bMagnitude);
    if (comparison == 0) {
      return vec2u(0u);
    }
    if (comparison > 0) {
      resultMagnitude = fp64_u64_sub(aMagnitude, bMagnitude);
    } else {
      resultSign = b.sign;
      resultMagnitude = fp64_u64_sub(bMagnitude, aMagnitude);
    }
  }

  return fp64_split_raw_accumulator_bits(
    resultSign,
    resultMagnitude,
    commonBaseExponent
  );
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_add_aligned_magnitudes_to_fp64_bits(
  sign: u32,
  larger: Fp64Bits,
  smaller: Fp64Bits
) -> vec2u {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_add(largeSignificand, smallSignificand);
  return fp64_split_binary64_accumulator_bits(
    sign,
    resultSignificand,
    larger.exponent - 55
  );
}

fn fp64_sub_aligned_magnitudes_to_fp64_bits(
  sign: u32,
  larger: Fp64Bits,
  smaller: Fp64Bits
) -> vec2u {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_sub(largeSignificand, smallSignificand);
  return fp64_split_binary64_accumulator_bits(
    sign,
    resultSignificand,
    larger.exponent - 55
  );
}

fn fp64_add_aligned_magnitudes_to_f32_bits(sign: u32, larger: Fp64Bits, smaller: Fp64Bits) -> u32 {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_add(largeSignificand, smallSignificand);
  return fp64_make_f32_bits_from_u64(sign, resultSignificand, larger.exponent - 55);
}

fn fp64_sub_aligned_magnitudes_to_f32_bits(sign: u32, larger: Fp64Bits, smaller: Fp64Bits) -> u32 {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_sub(largeSignificand, smallSignificand);
  return fp64_make_f32_bits_from_u64(sign, resultSignificand, larger.exponent - 55);
}

// Subtract two raw binary64 values and round the exact result once to f32.
// The input words are canonical high/low words: .x contains sign/exponent/high
// fraction bits, and .y contains the low 32 fraction bits.
fn sub_fp64u32_to_f32_bits(aBits: vec2u, bBits: vec2u) -> u32 {
  let a = fp64_decode_bits(aBits);
  let b = fp64_decode_bits(bBits);
  let bSubtractionSign = b.sign ^ 1u;

  if (a.isNan || b.isNan) {
    return 0x7fc00000u;
  }
  if (a.isInf && b.isInf) {
    if (a.sign == bSubtractionSign) {
      return (a.sign << 31u) | 0x7f800000u;
    }
    return 0x7fc00000u;
  }
  if (a.isInf) {
    return (a.sign << 31u) | 0x7f800000u;
  }
  if (b.isInf) {
    return (bSubtractionSign << 31u) | 0x7f800000u;
  }
  if (a.isZero && b.isZero) {
    return select(0u, 0x80000000u, a.sign == 1u && b.sign == 0u);
  }

  let magnitudeComparison = fp64_finite_magnitude_compare(a, b);
  if (a.sign == bSubtractionSign) {
    if (magnitudeComparison >= 0) {
      return fp64_add_aligned_magnitudes_to_f32_bits(a.sign, a, b);
    }
    return fp64_add_aligned_magnitudes_to_f32_bits(a.sign, b, a);
  }

  if (magnitudeComparison == 0) {
    return 0u;
  }
  if (magnitudeComparison > 0) {
    return fp64_sub_aligned_magnitudes_to_f32_bits(a.sign, a, b);
  }
  return fp64_sub_aligned_magnitudes_to_f32_bits(bSubtractionSign, b, a);
}

fn sub_fp64u32_to_f32(aBits: vec2u, bBits: vec2u) -> f32 {
  return bitcast<f32>(sub_fp64u32_to_f32_bits(aBits, bBits));
}

// Subtract two raw binary64 values, round once to binary64, then split the
// result into normalized f32 limbs. Finite results must fit within the f32
// exponent range; larger magnitudes map to infinity and smaller magnitudes
// map to zero. The input words use canonical high/low word order.
fn sub_fp64u32_to_fp64_bits(aBits: vec2u, bBits: vec2u) -> vec2u {
  let a = fp64_decode_bits(aBits);
  let b = fp64_decode_bits(bBits);
  let bSubtractionSign = b.sign ^ 1u;

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf && b.isInf) {
    if (a.sign == bSubtractionSign) {
      return vec2u((a.sign << 31u) | 0x7f800000u, 0u);
    }
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf) {
    return vec2u((a.sign << 31u) | 0x7f800000u, 0u);
  }
  if (b.isInf) {
    return vec2u((bSubtractionSign << 31u) | 0x7f800000u, 0u);
  }
  if (a.isZero && b.isZero) {
    return vec2u(0u);
  }

  let magnitudeComparison = fp64_finite_magnitude_compare(a, b);
  if (a.sign == bSubtractionSign) {
    if (magnitudeComparison >= 0) {
      return fp64_add_aligned_magnitudes_to_fp64_bits(a.sign, a, b);
    }
    return fp64_add_aligned_magnitudes_to_fp64_bits(a.sign, b, a);
  }

  if (magnitudeComparison == 0) {
    return vec2u(0u);
  }
  if (magnitudeComparison > 0) {
    return fp64_sub_aligned_magnitudes_to_fp64_bits(a.sign, a, b);
  }
  return fp64_sub_aligned_magnitudes_to_fp64_bits(bSubtractionSign, b, a);
}

fn sub_fp64u32_to_fp64(aBits: vec2u, bBits: vec2u) -> vec2f {
  let resultBits = sub_fp64u32_to_fp64_bits(aBits, bBits);
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_runtime_zero() -> f32 {
  return fp64arithmetic.ONE * 0.0;
}

fn prevent_fp64_optimization(value: f32) -> f32 {
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  return value + fp64_runtime_zero();
#else
  return value;
#endif
}
#endif

#ifdef LUMA_FP64_INTEGER_ARITHMETIC
${Q0}
#else
fn split(a: f32) -> vec2f {
  let splitValue = prevent_fp64_optimization(fp64arithmetic.SPLIT + fp64_runtime_zero());
  let t = prevent_fp64_optimization(a * splitValue);
  let temp = prevent_fp64_optimization(t - a);
  let aHi = prevent_fp64_optimization(t - temp);
  let aLo = prevent_fp64_optimization(a - aHi);
  return vec2f(aHi, aLo);
}

fn split2(a: vec2f) -> vec2f {
  var b = split(a.x);
  b.y = b.y + a.y;
  return b;
}

fn quickTwoSum(a: f32, b: f32) -> vec2f {
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let sum = prevent_fp64_optimization((a + b) * fp64arithmetic.ONE);
  let err = prevent_fp64_optimization(b - (sum - a) * fp64arithmetic.ONE);
#else
  let sum = prevent_fp64_optimization(a + b);
  let err = prevent_fp64_optimization(b - (sum - a));
#endif
  return vec2f(sum, err);
}

fn twoSum(a: f32, b: f32) -> vec2f {
  let s = prevent_fp64_optimization(a + b);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let v = prevent_fp64_optimization((s * fp64arithmetic.ONE - a) * fp64arithmetic.ONE);
  let err =
    prevent_fp64_optimization((a - (s - v) * fp64arithmetic.ONE) *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE) +
    prevent_fp64_optimization(b - v);
#else
  let v = prevent_fp64_optimization(s - a);
  let err = prevent_fp64_optimization(a - (s - v)) + prevent_fp64_optimization(b - v);
#endif
  return vec2f(s, err);
}

fn twoSub(a: f32, b: f32) -> vec2f {
  let s = prevent_fp64_optimization(a - b);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let v = prevent_fp64_optimization((s * fp64arithmetic.ONE - a) * fp64arithmetic.ONE);
  let err =
    prevent_fp64_optimization((a - (s - v) * fp64arithmetic.ONE) *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE) -
    prevent_fp64_optimization(b + v);
#else
  let v = prevent_fp64_optimization(s - a);
  let err = prevent_fp64_optimization(a - (s - v)) - prevent_fp64_optimization(b + v);
#endif
  return vec2f(s, err);
}

fn twoSqr(a: f32) -> vec2f {
  let prod = prevent_fp64_optimization(a * a);
  let aFp64 = split(a);
  let highProduct = prevent_fp64_optimization(aFp64.x * aFp64.x);
  let crossProduct = prevent_fp64_optimization(2.0 * aFp64.x * aFp64.y);
  let lowProduct = prevent_fp64_optimization(aFp64.y * aFp64.y);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let err =
    (prevent_fp64_optimization(highProduct - prod) * fp64arithmetic.ONE +
      crossProduct * fp64arithmetic.ONE * fp64arithmetic.ONE) +
    lowProduct * fp64arithmetic.ONE * fp64arithmetic.ONE * fp64arithmetic.ONE;
#else
  let err = ((prevent_fp64_optimization(highProduct - prod) + crossProduct) + lowProduct);
#endif
  return vec2f(prod, err);
}

fn twoProd(a: f32, b: f32) -> vec2f {
  let prod = prevent_fp64_optimization(a * b);
  let aFp64 = split(a);
  let bFp64 = split(b);
  let highProduct = prevent_fp64_optimization(aFp64.x * bFp64.x);
  let crossProduct1 = prevent_fp64_optimization(aFp64.x * bFp64.y);
  let crossProduct2 = prevent_fp64_optimization(aFp64.y * bFp64.x);
  let lowProduct = prevent_fp64_optimization(aFp64.y * bFp64.y);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let err1 = (highProduct - prod) * fp64arithmetic.ONE;
  let err2 = crossProduct1 * fp64arithmetic.ONE * fp64arithmetic.ONE;
  let err3 = crossProduct2 * fp64arithmetic.ONE * fp64arithmetic.ONE * fp64arithmetic.ONE;
  let err4 =
    lowProduct *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE;
#else
  let err1 = highProduct - prod;
  let err2 = crossProduct1;
  let err3 = crossProduct2;
  let err4 = lowProduct;
#endif
  let err12InputA = prevent_fp64_optimization(err1);
  let err12InputB = prevent_fp64_optimization(err2);
  let err12 = prevent_fp64_optimization(err12InputA + err12InputB);
  let err123InputA = prevent_fp64_optimization(err12);
  let err123InputB = prevent_fp64_optimization(err3);
  let err123 = prevent_fp64_optimization(err123InputA + err123InputB);
  let err1234InputA = prevent_fp64_optimization(err123);
  let err1234InputB = prevent_fp64_optimization(err4);
  let err = prevent_fp64_optimization(err1234InputA + err1234InputB);
  return vec2f(prod, err);
}

fn sum_fp64(a: vec2f, b: vec2f) -> vec2f {
  var s = twoSum(a.x, b.x);
  let t = twoSum(a.y, b.y);
  s.y = prevent_fp64_optimization(s.y + t.x);
  s = quickTwoSum(s.x, s.y);
  s.y = prevent_fp64_optimization(s.y + t.y);
  s = quickTwoSum(s.x, s.y);
  return s;
}

fn sub_fp64(a: vec2f, b: vec2f) -> vec2f {
  var s = twoSub(a.x, b.x);
  let t = twoSub(a.y, b.y);
  s.y = prevent_fp64_optimization(s.y + t.x);
  s = quickTwoSum(s.x, s.y);
  s.y = prevent_fp64_optimization(s.y + t.y);
  s = quickTwoSum(s.x, s.y);
  return s;
}

fn mul_fp64(a: vec2f, b: vec2f) -> vec2f {
  var prod = twoProd(a.x, b.x);
  let crossProduct1 = prevent_fp64_optimization(a.x * b.y);
  prod.y = prevent_fp64_optimization(prod.y + crossProduct1);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  let crossProduct2 = prevent_fp64_optimization(a.y * b.x);
  prod.y = prevent_fp64_optimization(prod.y + crossProduct2);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  return prod;
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn div_fp64(a: vec2f, b: vec2f) -> vec2f {
  let xn = prevent_fp64_optimization(1.0 / b.x);
  let yn = mul_fp64(a, vec2f(xn, fp64_runtime_zero()));
  let diff = prevent_fp64_optimization(sub_fp64(a, mul_fp64(b, yn)).x);
  let prod = twoProd(xn, diff);
  return sum_fp64(yn, prod);
}

fn sqrt_fp64(a: vec2f) -> vec2f {
  if (a.x == 0.0 && a.y == 0.0) {
    return vec2f(0.0, 0.0);
  }
  if (a.x < 0.0) {
    let nanValue = fp64_nan(a.x);
    return vec2f(nanValue, nanValue);
  }

  let x = prevent_fp64_optimization(1.0 / sqrt(a.x));
  let yn = prevent_fp64_optimization(a.x * x);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let ynSqr = twoSqr(yn) * fp64arithmetic.ONE;
#else
  let ynSqr = twoSqr(yn);
#endif
  let diff = prevent_fp64_optimization(sub_fp64(a, ynSqr).x);
  let prod = twoProd(prevent_fp64_optimization(x * 0.5), diff);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  return sum_fp64(split(yn), prod);
#else
  return sum_fp64(vec2f(yn, 0.0), prod);
#endif
}
#endif
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_f32_bits_is_nan(bits: u32) -> bool {
  return (bits & 0x7fffffffu) > 0x7f800000u;
}

fn fp64_f32_bits_is_inf(bits: u32) -> bool {
  return (bits & 0x7fffffffu) == 0x7f800000u;
}

fn fp64_compare_f32_bits(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == 0u && bMagnitude == 0u) {
    return 0;
  }
  let aSign = aBits >> 31u;
  let bSign = bBits >> 31u;
  if (aSign != bSign) {
    return select(1, -1, aSign == 1u);
  }
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  let magnitudeComparison = select(-1, 1, aMagnitude > bMagnitude);
  return select(magnitudeComparison, -magnitudeComparison, aSign == 1u);
}

// Normalize an arbitrary pair of finite f32 limbs with integer accumulation.
// This is independent of LUMA_FP64_INTEGER_ARITHMETIC and canonicalizes every
// representation of zero to vec2f(+0.0, +0.0).
fn normalize_fp64(value: vec2f) -> vec2f {
  let resultBits = fp64_add_raw_f32_bits(bitcast<u32>(value.x), bitcast<u32>(value.y));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn is_nan_fp64(value: vec2f) -> bool {
  let normalized = normalize_fp64(value);
  return fp64_f32_bits_is_nan(bitcast<u32>(normalized.x)) ||
    fp64_f32_bits_is_nan(bitcast<u32>(normalized.y));
}

fn is_finite_fp64(value: vec2f) -> bool {
  let normalized = normalize_fp64(value);
  let highBits = bitcast<u32>(normalized.x);
  let lowBits = bitcast<u32>(normalized.y);
  return !fp64_f32_bits_is_nan(highBits) && !fp64_f32_bits_is_nan(lowBits) &&
    !fp64_f32_bits_is_inf(highBits) && !fp64_f32_bits_is_inf(lowBits);
}

// Returns -1, 0, or 1. NaN is unordered and returns 0; call is_nan_fp64 or
// is_finite_fp64 first when 0 must mean a finite zero.
fn sign_fp64(value: vec2f) -> i32 {
  let normalized = normalize_fp64(value);
  let highBits = bitcast<u32>(normalized.x);
  let lowBits = bitcast<u32>(normalized.y);
  if (fp64_f32_bits_is_nan(highBits) || fp64_f32_bits_is_nan(lowBits)) {
    return 0;
  }
  if ((highBits & 0x7fffffffu) != 0u) {
    return select(1, -1, (highBits >> 31u) == 1u);
  }
  if ((lowBits & 0x7fffffffu) != 0u) {
    return select(1, -1, (lowBits >> 31u) == 1u);
  }
  return 0;
}

// Compares double-single values and returns -1, 0, or 1. NaN is unordered
// and returns 0; callers that require equality semantics must first check
// is_nan_fp64 or is_finite_fp64.
fn compare_fp64(a: vec2f, b: vec2f) -> i32 {
  let normalizedA = normalize_fp64(a);
  let normalizedB = normalize_fp64(b);
  let aHighBits = bitcast<u32>(normalizedA.x);
  let aLowBits = bitcast<u32>(normalizedA.y);
  let bHighBits = bitcast<u32>(normalizedB.x);
  let bLowBits = bitcast<u32>(normalizedB.y);
  if (fp64_f32_bits_is_nan(aHighBits) || fp64_f32_bits_is_nan(aLowBits) ||
      fp64_f32_bits_is_nan(bHighBits) || fp64_f32_bits_is_nan(bLowBits)) {
    return 0;
  }
  let highComparison = fp64_compare_f32_bits(aHighBits, bHighBits);
  if (highComparison != 0) {
    return highComparison;
  }
  return fp64_compare_f32_bits(aLowBits, bLowBits);
}
#endif
`,ev={ONE:1,SPLIT:4097},tv={name:"fp64arithmetic",source:J0,fs:dl,vs:dl,defaultUniforms:ev,uniformTypes:{ONE:"f32",SPLIT:"f32"},fp64ify:wh,fp64LowPart:W0,fp64ifyMatrix4:H0},nv=[0,1,1,1],iv=`layout(std140) uniform pickingUniforms {
  float isActive;
  float isAttribute;
  float isHighlightActive;
  float useByteColors;
  vec3 highlightedObjectColor;
  vec4 highlightColor;
} picking;

out vec4 picking_vRGBcolor_Avalid;

// Normalize unsigned byte color to 0-1 range
vec3 picking_normalizeColor(vec3 color) {
  return picking.useByteColors > 0.5 ? color / 255.0 : color;
}

// Normalize unsigned byte color to 0-1 range
vec4 picking_normalizeColor(vec4 color) {
  return picking.useByteColors > 0.5 ? color / 255.0 : color;
}

bool picking_isColorZero(vec3 color) {
  return dot(color, vec3(1.0)) < 0.00001;
}

bool picking_isColorValid(vec3 color) {
  return dot(color, vec3(1.0)) > 0.00001;
}

// Check if this vertex is highlighted 
bool isVertexHighlighted(vec3 vertexColor) {
  vec3 highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
  return
    bool(picking.isHighlightActive) && picking_isColorZero(abs(vertexColor - highlightedObjectColor));
}

// Set the current picking color
void picking_setPickingColor(vec3 pickingColor) {
  pickingColor = picking_normalizeColor(pickingColor);

  if (bool(picking.isActive)) {
    // Use alpha as the validity flag. If pickingColor is [0, 0, 0] fragment is non-pickable
    picking_vRGBcolor_Avalid.a = float(picking_isColorValid(pickingColor));

    if (!bool(picking.isAttribute)) {
      // Stores the picking color so that the fragment shader can render it during picking
      picking_vRGBcolor_Avalid.rgb = pickingColor;
    }
  } else {
    // Do the comparison with selected item color in vertex shader as it should mean fewer compares
    picking_vRGBcolor_Avalid.a = float(isVertexHighlighted(pickingColor));
  }
}

void picking_setPickingAttribute(float value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.r = value;
  }
}

void picking_setPickingAttribute(vec2 value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.rg = value;
  }
}

void picking_setPickingAttribute(vec3 value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.rgb = value;
  }
}
`,rv=`layout(std140) uniform pickingUniforms {
  float isActive;
  float isAttribute;
  float isHighlightActive;
  float useByteColors;
  vec3 highlightedObjectColor;
  vec4 highlightColor;
} picking;

in vec4 picking_vRGBcolor_Avalid;

/*
 * Returns highlight color if this item is selected.
 */
vec4 picking_filterHighlightColor(vec4 color) {
  // If we are still picking, we don't highlight
  if (picking.isActive > 0.5) {
    return color;
  }

  bool selected = bool(picking_vRGBcolor_Avalid.a);

  if (selected) {
    // Blend in highlight color based on its alpha value
    float highLightAlpha = picking.highlightColor.a;
    float blendedAlpha = highLightAlpha + color.a * (1.0 - highLightAlpha);
    float highLightRatio = highLightAlpha / blendedAlpha;

    vec3 blendedRGB = mix(color.rgb, picking.highlightColor.rgb, highLightRatio);
    return vec4(blendedRGB, blendedAlpha);
  } else {
    return color;
  }
}

/*
 * Returns picking color if picking enabled else unmodified argument.
 */
vec4 picking_filterPickingColor(vec4 color) {
  if (bool(picking.isActive)) {
    if (picking_vRGBcolor_Avalid.a == 0.0) {
      discard;
    }
    return picking_vRGBcolor_Avalid;
  }
  return color;
}

/*
 * Returns picking color if picking is enabled if not
 * highlight color if this item is selected, otherwise unmodified argument.
 */
vec4 picking_filterColor(vec4 color) {
  vec4 highlightColor = picking_filterHighlightColor(color);
  return picking_filterPickingColor(highlightColor);
}
`,At={props:{},uniforms:{},name:"picking",uniformTypes:{isActive:"f32",isAttribute:"f32",isHighlightActive:"f32",useByteColors:"f32",highlightedObjectColor:"vec3<f32>",highlightColor:"vec4<f32>"},defaultUniforms:{isActive:!1,isAttribute:!1,isHighlightActive:!1,useByteColors:!0,highlightedObjectColor:[0,0,0],highlightColor:nv},vs:iv,fs:rv,getUniforms:sv};function sv(n={},e){const t={},i=Y0(n.useByteColors,!0);if(n.highlightedObjectColor!==void 0)if(n.highlightedObjectColor===null)t.isHighlightActive=!1;else{t.isHighlightActive=!0;const r=n.highlightedObjectColor.slice(0,3);t.highlightedObjectColor=r}return n.highlightColor&&(t.highlightColor=X0(n.highlightColor,i)),n.isActive!==void 0&&(t.isActive=!!n.isActive,t.isAttribute=!!n.isAttribute),n.useByteColors!==void 0&&(t.useByteColors=!!n.useByteColors),t}const ov=`struct LayerUniforms {
  opacity: f32,
};

@group(0) @binding(auto)
var<uniform> layer: LayerUniforms;
`,gl=`layout(std140) uniform layerUniforms {
  uniform float opacity;
} layer;
`,av={name:"layer",source:ov,vs:gl,fs:gl,getUniforms:n=>({opacity:Math.pow(n.opacity,1/2.2)}),uniformTypes:{opacity:"f32"}},cv=`

@must_use
fn deckgl_premultiplied_alpha(fragColor: vec4<f32>) -> vec4<f32> {
    return vec4(fragColor.rgb * fragColor.a, fragColor.a); 
};
`,lv={name:"color",dependencies:[],source:cv,getUniforms:n=>({})},uv=`const SMOOTH_EDGE_RADIUS: f32 = 0.5;

struct VertexGeometry {
  position: vec4<f32>,
  worldPosition: vec3<f32>,
  worldPositionAlt: vec3<f32>,
  normal: vec3<f32>,
  uv: vec2<f32>,
  pickingColor: vec3<f32>,
};

var<private> geometry_: VertexGeometry = VertexGeometry(
  vec4<f32>(0.0, 0.0, 1.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec2<f32>(0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0)
);

struct FragmentGeometry {
  uv: vec2<f32>,
};

var<private> fragmentGeometry: FragmentGeometry;

fn smoothedge(edge: f32, x: f32) -> f32 {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`,xh="#define SMOOTH_EDGE_RADIUS 0.5",fv=`${xh}

struct VertexGeometry {
  vec4 position;
  vec3 worldPosition;
  vec3 worldPositionAlt;
  vec3 normal;
  vec2 uv;
  vec3 pickingColor;
} geometry = VertexGeometry(
  vec4(0.0, 0.0, 1.0, 0.0),
  vec3(0.0),
  vec3(0.0),
  vec3(0.0),
  vec2(0.0),
  vec3(0.0)
);
`,hv=`${xh}

struct FragmentGeometry {
  vec2 uv;
};
FragmentGeometry geometry;

float smoothedge(float edge, float x) {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`,Eh={name:"geometry",source:uv,vs:fv,fs:hv},dv=25;var O;(function(n){n[n.Start=1]="Start",n[n.Move=2]="Move",n[n.End=4]="End",n[n.Cancel=8]="Cancel"})(O||(O={}));var Z;(function(n){n[n.None=0]="None",n[n.Left=1]="Left",n[n.Right=2]="Right",n[n.Up=4]="Up",n[n.Down=8]="Down",n[n.Horizontal=3]="Horizontal",n[n.Vertical=12]="Vertical",n[n.All=15]="All"})(Z||(Z={}));var T;(function(n){n[n.Possible=1]="Possible",n[n.Began=2]="Began",n[n.Changed=4]="Changed",n[n.Ended=8]="Ended",n[n.Recognized=8]="Recognized",n[n.Cancelled=16]="Cancelled",n[n.Failed=32]="Failed"})(T||(T={}));const gv="compute",pv="auto",ir="manipulation",Ci="none",Bo="pan-x",Oo="pan-y";function mv(n){if(n.includes(Ci))return Ci;const e=n.includes(Bo),t=n.includes(Oo);return e&&t?Ci:e||t?e?Bo:Oo:n.includes(ir)?ir:pv}class _v{constructor(e,t){this.actions="",this.manager=e,this.set(t)}set(e){e===gv&&(e=this.compute()),this.manager.element&&(this.manager.element.style.touchAction=e,this.actions=e)}update(){this.set(this.manager.options.touchAction)}compute(){let e=[];for(const t of this.manager.recognizers)t.options.enable&&(e=e.concat(t.getTouchAction()));return mv(e.join(" "))}}function rr(n){return n.trim().split(/\s+/g)}function ms(n,e,t){if(n)for(const i of rr(e))n.addEventListener(i,t,!1)}function _s(n,e,t){if(n)for(const i of rr(e))n.removeEventListener(i,t,!1)}function pl(n){return(n.ownerDocument||n).defaultView}function bv(n,e){let t=n;for(;t;){if(t===e)return!0;t=t.parentNode}return!1}function Sh(n){const e=n.length;if(e===1)return{x:Math.round(n[0].clientX),y:Math.round(n[0].clientY)};let t=0,i=0,r=0;for(;r<e;)t+=n[r].clientX,i+=n[r].clientY,r++;return{x:Math.round(t/e),y:Math.round(i/e)}}function ml(n){const e=[];let t=0;for(;t<n.pointers.length;)e[t]={clientX:Math.round(n.pointers[t].clientX),clientY:Math.round(n.pointers[t].clientY)},t++;return{timeStamp:Date.now(),pointers:e,center:Sh(e),deltaX:n.deltaX,deltaY:n.deltaY}}function Ua(n,e){const t=e.x-n.x,i=e.y-n.y;return Math.sqrt(t*t+i*i)}function ko(n,e){const t=e.clientX-n.clientX,i=e.clientY-n.clientY;return Math.sqrt(t*t+i*i)}function yv(n,e){const t=e.x-n.x,i=e.y-n.y;return Math.atan2(i,t)*180/Math.PI}function _l(n,e){const t=e.clientX-n.clientX,i=e.clientY-n.clientY;return Math.atan2(i,t)*180/Math.PI}function za(n,e){return n===e?Z.None:Math.abs(n)>=Math.abs(e)?n<0?Z.Left:Z.Right:e<0?Z.Up:Z.Down}function wv(n,e){const t=e.center;let i=n.offsetDelta,r=n.prevDelta;const s=n.prevInput;return(e.eventType===O.Start||(s==null?void 0:s.eventType)===O.End)&&(r=n.prevDelta={x:(s==null?void 0:s.deltaX)||0,y:(s==null?void 0:s.deltaY)||0},i=n.offsetDelta={x:t.x,y:t.y}),{deltaX:r.x+(t.x-i.x),deltaY:r.y+(t.y-i.y)}}function Ph(n,e,t){return{x:e/n||0,y:t/n||0}}function vv(n,e){return ko(e[0],e[1])/ko(n[0],n[1])}function xv(n,e){return _l(e[1],e[0])-_l(n[1],n[0])}function Ev(n,e){const t=n.lastInterval||e,i=e.timeStamp-t.timeStamp;let r,s,o,a;if(e.eventType!==O.Cancel&&(i>dv||t.velocity===void 0)){const c=e.deltaX-t.deltaX,l=e.deltaY-t.deltaY,u=Ph(i,c,l);s=u.x,o=u.y,r=Math.abs(u.x)>Math.abs(u.y)?u.x:u.y,a=za(c,l),n.lastInterval=e}else r=t.velocity,s=t.velocityX,o=t.velocityY,a=t.direction;e.velocity=r,e.velocityX=s,e.velocityY=o,e.direction=a}function Do(n,e){return"pointerId"in n?n.pointerId:e}function bl(n,e){n.movementOrigin=new Map(e.map((t,i)=>[Do(t,i),{clientX:t.clientX,clientY:t.clientY}])),n.firstMovementTime=void 0}function Sv(n,e){var r;const t=e.pointers.map(Do);if(((r=n.movementOrigin)==null?void 0:r.size)===t.length&&t.every(s=>n.movementOrigin.has(s))||bl(n,e.pointers),e.distancePerPointer=e.pointers.map((s,o)=>ko(n.movementOrigin.get(t[o]),s)),e.eventType&O.Move&&e.distancePerPointer.some(s=>s>0)&&(n.firstMovementTime??(n.firstMovementTime=e.timeStamp)),e.movementDeltaTime=n.firstMovementTime===void 0?0:e.timeStamp-n.firstMovementTime,e.eventType&(O.End|O.Cancel)){const s=e.changedPointers.map(o=>Do(o,e.pointers.indexOf(o)));bl(n,e.pointers.filter((o,a)=>!s.includes(t[a])))}}function Pv(n,e){const{session:t}=n,{pointers:i}=e,{length:r}=i;t.firstInput||(t.firstInput=ml(e)),r>1&&!t.firstMultiple?t.firstMultiple=ml(e):r===1&&(t.firstMultiple=!1);const{firstInput:s,firstMultiple:o}=t,a=o?o.center:s.center,c=e.center=Sh(i);e.timeStamp=Date.now(),e.deltaTime=e.timeStamp-s.timeStamp,Sv(t,e),e.angle=yv(a,c),e.distance=Ua(a,c);const{deltaX:l,deltaY:u}=wv(t,e);e.deltaX=l,e.deltaY=u,e.offsetDirection=za(e.deltaX,e.deltaY);const f=Ph(e.deltaTime,e.deltaX,e.deltaY);e.overallVelocityX=f.x,e.overallVelocityY=f.y,e.overallVelocity=Math.abs(f.x)>Math.abs(f.y)?f.x:f.y,e.scale=o?vv(o.pointers,i):1,e.rotation=o?xv(o.pointers,i):0,e.maxPointers=t.prevInput?e.pointers.length>t.prevInput.maxPointers?e.pointers.length:t.prevInput.maxPointers:e.pointers.length;let d=n.element;return bv(e.srcEvent.target,d)&&(d=e.srcEvent.target),e.target=d,Ev(t,e),e}function Tv(n,e,t){const i=t.pointers.length,r=t.changedPointers.length,s=e&O.Start&&i-r===0,o=e&(O.End|O.Cancel)&&i-r===0;t.isFirst=!!s,t.isFinal=!!o,s&&(n.session={}),t.eventType=e;const a=Pv(n,t);n.emit("hammer.input",a),n.recognize(a),n.session.prevInput=a}let Av=class{constructor(e){this.evEl="",this.evWin="",this.evTarget="",this.domHandler=t=>{this.manager.options.enable&&this.handler(t)},this.manager=e,this.element=e.element,this.target=e.options.inputTarget||e.element}callback(e,t){Tv(this.manager,e,t)}init(){ms(this.element,this.evEl,this.domHandler),ms(this.target,this.evTarget,this.domHandler),ms(pl(this.element),this.evWin,this.domHandler)}destroy(){_s(this.element,this.evEl,this.domHandler),_s(this.target,this.evTarget,this.domHandler),_s(pl(this.element),this.evWin,this.domHandler)}};const Lv={pointerdown:O.Start,pointermove:O.Move,pointerup:O.End,pointercancel:O.Cancel,pointerout:O.Cancel},Cv="pointerdown",Mv="pointermove pointerup pointercancel";class Iv extends Av{constructor(e){super(e),this.evEl=Cv,this.evWin=Mv,this.store=this.manager.session.pointerEvents=[],this.init()}handler(e){const{store:t}=this;let i=!1;const r=Lv[e.type],s=e.pointerType,o=s==="touch";let a=t.findIndex(c=>c.pointerId===e.pointerId);r&O.Start&&(e.buttons||o)?a<0&&(t.push(e),a=t.length-1):r&(O.End|O.Cancel)&&(i=!0),!(a<0)&&(t[a]=e,this.callback(r,{pointers:t,changedPointers:[e],eventType:r,pointerType:s,srcEvent:e}),i&&t.splice(a,1))}}const Rv=["","webkit","Moz","MS","ms","o"];function Bv(n,e){const t=e[0].toUpperCase()+e.slice(1);for(const i of Rv){const r=i?i+t:e;if(r in n)return r}}const Ov=1,yl=2,wl={touchAction:"compute",enable:!0,inputTarget:null,cssProps:{userSelect:"none",userDrag:"none",touchCallout:"none",tapHighlightColor:"rgba(0,0,0,0)"}};class kv{constructor(e,t){this.options={...wl,...t,cssProps:{...wl.cssProps,...t.cssProps},inputTarget:t.inputTarget||e},this.handlers={},this.session={},this.recognizers=[],this.oldCssProps={},this.element=e,this.input=new Iv(this),this.touchAction=new _v(this,this.options.touchAction),this.toggleCssProps(!0)}set(e){return Object.assign(this.options,e),e.touchAction&&this.touchAction.update(),e.inputTarget&&(this.input.destroy(),this.input.target=e.inputTarget,this.input.init()),this}stop(e){this.session.stopped=e?yl:Ov}recognize(e){const{session:t}=this;if(t.stopped)return;this.session.prevented&&e.srcEvent.preventDefault();let i;const{recognizers:r}=this;let{curRecognizer:s}=t;(!s||s&&s.state&T.Recognized)&&(s=t.curRecognizer=null);let o=0;for(;o<r.length;)i=r[o],t.stopped!==yl&&(!s||i===s||i.canRecognizeWith(s))?i.recognize(e):i.reset(),!s&&i.state&(T.Began|T.Changed|T.Ended)&&(s=t.curRecognizer=i),o++}get(e){const{recognizers:t}=this;for(let i=0;i<t.length;i++)if(t[i].options.event===e)return t[i];return null}add(e){if(Array.isArray(e)){for(const i of e)this.add(i);return this}const t=this.get(e.options.event);return t&&this.remove(t),this.recognizers.push(e),e.manager=this,this.touchAction.update(),e}remove(e){if(Array.isArray(e)){for(const i of e)this.remove(i);return this}const t=typeof e=="string"?this.get(e):e;if(t){const{recognizers:i}=this,r=i.indexOf(t);r!==-1&&(i.splice(r,1),this.touchAction.update())}return this}on(e,t){if(!e||!t)return;const{handlers:i}=this;for(const r of rr(e))i[r]=i[r]||[],i[r].push(t)}off(e,t){if(!e)return;const{handlers:i}=this;for(const r of rr(e))t?i[r]&&i[r].splice(i[r].indexOf(t),1):delete i[r]}emit(e,t){const i=this.handlers[e]&&this.handlers[e].slice();if(!i||!i.length)return;const r=t;r.type=e,r.preventDefault=function(){t.srcEvent.preventDefault()};let s=0;for(;s<i.length;)i[s](r),s++}destroy(){this.toggleCssProps(!1),this.handlers={},this.session={},this.input.destroy(),this.element=null}toggleCssProps(e){const{element:t}=this;if(t){for(const[i,r]of Object.entries(this.options.cssProps)){const s=Bv(t.style,i);e?(this.oldCssProps[s]=t.style[s],t.style[s]=r):t.style[s]=this.oldCssProps[s]||""}e||(this.oldCssProps={})}}}let Dv=1;function Fv(){return Dv++}function vl(n){return n&T.Cancelled?"cancel":n&T.Ended?"end":n&T.Changed?"move":n&T.Began?"start":""}class Ga{constructor(e){this.options=e,this.id=Fv(),this.state=T.Possible,this.simultaneous={},this.requireFail=[]}set(e){return Object.assign(this.options,e),this.manager.touchAction.update(),this}recognizeWith(e){if(Array.isArray(e)){for(const r of e)this.recognizeWith(r);return this}let t;if(typeof e=="string"){if(t=this.manager.get(e),!t)throw new Error(`Cannot find recognizer ${e}`)}else t=e;const{simultaneous:i}=this;return i[t.id]||(i[t.id]=t,t.recognizeWith(this)),this}dropRecognizeWith(e){if(Array.isArray(e)){for(const i of e)this.dropRecognizeWith(i);return this}let t;return typeof e=="string"?t=this.manager.get(e):t=e,t&&delete this.simultaneous[t.id],this}requireFailure(e){if(Array.isArray(e)){for(const r of e)this.requireFailure(r);return this}let t;if(typeof e=="string"){if(t=this.manager.get(e),!t)throw new Error(`Cannot find recognizer ${e}`)}else t=e;const{requireFail:i}=this;return i.indexOf(t)===-1&&(i.push(t),t.requireFailure(this)),this}dropRequireFailure(e){if(Array.isArray(e)){for(const i of e)this.dropRequireFailure(i);return this}let t;if(typeof e=="string"?t=this.manager.get(e):t=e,t){const i=this.requireFail.indexOf(t);i>-1&&this.requireFail.splice(i,1)}return this}hasRequireFailures(){return!!this.requireFail.find(e=>e.options.enable)}canRecognizeWith(e){return!!this.simultaneous[e.id]}emit(e){if(!e)return;const{state:t}=this;t<T.Ended&&this.manager.emit(this.options.event+vl(t),e),this.manager.emit(this.options.event,e),e.additionalEvent&&this.manager.emit(e.additionalEvent,e),t>=T.Ended&&this.manager.emit(this.options.event+vl(t),e)}tryEmit(e){this.canEmit()?this.emit(e):this.state=T.Failed}canEmit(){let e=0;for(;e<this.requireFail.length;){if(!(this.requireFail[e].state&(T.Failed|T.Possible)))return!1;e++}return!0}recognize(e){const t={...e};if(!this.options.enable){this.reset(),this.state=T.Failed;return}this.state&(T.Recognized|T.Cancelled|T.Failed)&&(this.state=T.Possible),this.state=this.process(t),this.state&(T.Began|T.Changed|T.Ended|T.Cancelled)&&this.tryEmit(t)}getEventNames(){return[this.options.event]}reset(){}}function Nv(n){return Math.abs(((n+180)%360+360)%360-180)}function $v(n,e){return(e.distance===void 0||n.distance>=e.distance)&&(e.distancePerPointer===void 0||n.distancePerPointer.length>0&&n.distancePerPointer.every(t=>t>=e.distancePerPointer))&&(e.movementDeltaTime===void 0||n.movementDeltaTime>=e.movementDeltaTime)&&(e.rotation===void 0||Nv(n.rotation)>=e.rotation)&&(e.scale===void 0||Math.abs(n.scale-1)>=e.scale)}class Uv extends Ga{attrTest(e){const t=this.options.pointers;return t===0||e.pointers.length===t}coherentTest(e){const t=this.options.coherent;return!(t!=null&&t.length)||t.some(i=>$v(e,i))}process(e){const{state:t}=this,{eventType:i}=e,r=t&(T.Began|T.Changed),s=this.attrTest(e);return r&&(i&O.Cancel||!s)?t|T.Cancelled:r||s?i&O.End?t|T.Ended:t&T.Began?t|T.Changed:T.Began:T.Failed}}const zv=["","start","move","end","cancel"];class Gv extends Ga{constructor(e={}){super({enable:!0,event:"doubleclickdrag",pointers:1,interval:500,time:350,threshold:28,dragThreshold:1,pixelsPerScale:120,...e}),this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}getTouchAction(){return[ir]}getEventNames(){return zv.map(e=>this.options.event+e)}process(e){const{options:t}=this;return e.pointers.length===t.pointers?e.eventType&O.Start?this._handleStart(e):e.eventType&O.Move?this._handleMove(e):e.eventType&O.Cancel?this._handleEnd(e,!0):e.eventType&O.End?this._handleEnd(e,!1):T.Failed:(this.reset(),T.Failed)}reset(){this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}emit(e){var t;if(e){if(this.state===T.Began){if(!((t=this._drag)!=null&&t.active)||this._emittedStart)return;this._emittedStart=!0,this.manager.emit(`${this.options.event}start`,e),this.manager.emit(this.options.event,e);return}if(this.state===T.Changed){if(!this._emittedStart)return;this.manager.emit(`${this.options.event}move`,e),this.manager.emit(this.options.event,e);return}if(this.state===T.Ended){if(!this._emittedStart)return;this.manager.emit(this.options.event,e),this.manager.emit(`${this.options.event}end`,e),this._emittedStart=!1;return}if(this.state===T.Cancelled){if(!this._emittedStart)return;this.manager.emit(this.options.event,e),this.manager.emit(`${this.options.event}cancel`,e),this._emittedStart=!1}}}_handleStart(e){const t=this._getPointerId(e);return this._lastTap&&this._isTapMatch(e,this._lastTap)?(this._tapStart=null,this._lastTap=null,this._drag={startCenter:e.center,pointerId:t,active:!1},this._emittedStart=!1,T.Began):(this._tapStart={center:e.center,timeStamp:e.timeStamp,pointerId:t},this._lastTap=null,this._drag=null,this._emittedStart=!1,T.Failed)}_handleMove(e){if(!this._drag||!this._isSamePointer(e,this._drag.pointerId))return T.Failed;const t=this._drag.startCenter.y-e.center.y;return!this._drag.active&&Math.abs(t)<this.options.dragThreshold?T.Began:(this._drag.active=!0,e.scale=Math.pow(2,t/this.options.pixelsPerScale),this._emittedStart?T.Changed:T.Began)}_handleEnd(e,t){if(this._drag&&this._isSamePointer(e,this._drag.pointerId)){const{active:i,startCenter:r}=this._drag;if(this._drag=null,this._tapStart=null,this._lastTap=null,!i)return this._emittedStart=!1,T.Failed;const s=r.y-e.center.y;return e.scale=Math.pow(2,s/this.options.pixelsPerScale),t?T.Cancelled:T.Ended}return!this._tapStart||!this._isSamePointer(e,this._tapStart.pointerId)?(t&&this.reset(),T.Failed):(this._isValidTap(e)?this._lastTap={center:e.center,timeStamp:e.timeStamp,pointerId:this._tapStart.pointerId}:this._lastTap=null,this._tapStart=null,T.Failed)}_isTapMatch(e,t){return e.timeStamp-t.timeStamp<=this.options.interval&&Ua(e.center,t.center)<=this.options.threshold}_isValidTap(e){return e.deltaTime<=this.options.time&&e.distance<=this.options.threshold}_getPointerId(e){return"pointerId"in e.srcEvent?e.srcEvent.pointerId:null}_isSamePointer(e,t){return t===null||this._getPointerId(e)===t}}class xl extends Ga{constructor(e={}){super({enable:!0,event:"tap",pointers:1,taps:1,interval:300,time:250,threshold:9,posThreshold:10,...e}),this.pTime=null,this.pCenter=null,this._timer=null,this._input=null,this.count=0}getTouchAction(){return[ir]}process(e){const{options:t}=this,i=e.pointers.length===t.pointers,r=e.distance<t.threshold,s=e.deltaTime<t.time;if(this.reset(),e.eventType&O.Start&&this.count===0)return this.failTimeout();if(r&&s&&i){if(e.eventType!==O.End)return this.failTimeout();const o=this.pTime?e.timeStamp-this.pTime<t.interval:!0,a=!this.pCenter||Ua(this.pCenter,e.center)<t.posThreshold;if(this.pTime=e.timeStamp,this.pCenter=e.center,!a||!o?this.count=1:this.count+=1,this._input=e,this.count%t.taps===0)return this.hasRequireFailures()?(this._timer=setTimeout(()=>{this.state=T.Recognized,this.tryEmit(this._input)},t.interval),T.Began):T.Recognized}return T.Failed}failTimeout(){return this._timer=setTimeout(()=>{this.state=T.Failed},this.options.interval),T.Failed}reset(){clearTimeout(this._timer)}emit(e){this.state===T.Recognized&&(e.tapCount=this.count,this.manager.emit(this.options.event,e))}}class Th extends Uv{constructor(){super(...arguments),this.wheelSession=null,this.wheelSessionUnsubscribe=null,this.handleWheelSessionEvent=e=>{e.device==="trackpad"&&this.handleTrackpadEvent(e)}}set(e){var r;const{wheelSession:t,...i}=e;return t&&t!==this.wheelSession&&((r=this.wheelSessionUnsubscribe)==null||r.call(this),this.wheelSessionUnsubscribe=null,this.wheelSession=t),super.set(i),this.updateWheelSessionSubscription(),this}getTrackpadInput(e,t={}){const{srcEvent:i}=e,r=t.deltaX??e.deltaX,s=t.deltaY??e.deltaY,o=za(r,s),a=Math.sqrt(e.deltaX*e.deltaX+e.deltaY*e.deltaY),c=i;return{pointers:[c,c],changedPointers:[c,c],pointerType:"trackpad",srcEvent:c,eventType:e.eventType,timeStamp:e.timeStamp,deltaTime:e.deltaTime,center:e.center,deltaX:r,deltaY:s,angle:Math.atan2(s,r)*180/Math.PI,distance:Math.sqrt(r*r+s*s),distancePerPointer:[a,a],movementDeltaTime:e.deltaTime,scale:1,rotation:0,direction:o,offsetDirection:o,velocity:e.velocity,velocityX:e.velocityX,velocityY:e.velocityY,overallVelocity:e.overallVelocity,overallVelocityX:e.overallVelocityX,overallVelocityY:e.overallVelocityY,maxPointers:2,target:i.target||this.manager.element,additionalEvent:"",...t}}updateWheelSessionSubscription(){const e=!!(this.wheelSession&&this.options.enable&&this.options.trackpad&&this.options.pointers===2);e&&!this.wheelSessionUnsubscribe?this.wheelSessionUnsubscribe=this.wheelSession.on(this.handleWheelSessionEvent):!e&&this.wheelSessionUnsubscribe&&(this.wheelSessionUnsubscribe(),this.wheelSessionUnsubscribe=null)}}const Vv=["","start","move","end","cancel","up","down","left","right"];class El extends Th{constructor(e={}){super({enable:!0,pointers:1,event:"pan",threshold:10,direction:Z.All,trackpad:!1,coherent:[],...e}),this.trackpadGesture=!1,this.pX=null,this.pY=null}getTouchAction(){const{options:{direction:e}}=this,t=[];return e&Z.Horizontal&&t.push(Oo),e&Z.Vertical&&t.push(Bo),t}getEventNames(){return Vv.map(e=>this.options.event+e)}directionTest(e){const{options:t}=this;let i=!0,{distance:r}=e,{direction:s}=e;const o=e.deltaX,a=e.deltaY;return s&t.direction||(t.direction&Z.Horizontal?(s=o===0?Z.None:o<0?Z.Left:Z.Right,i=o!==this.pX,r=Math.abs(e.deltaX)):(s=a===0?Z.None:a<0?Z.Up:Z.Down,i=a!==this.pY,r=Math.abs(e.deltaY))),e.direction=s,i&&r>t.threshold&&!!(s&t.direction)}attrTest(e){var r;const t=!!(this.state&T.Began),i=!((r=this.options.coherent)!=null&&r.length&&e.eventType&(O.End|O.Cancel));return super.attrTest(e)&&(t||i&&this.coherentTest(e)&&this.directionTest(e))}emit(e){this.pX=e.deltaX,this.pY=e.deltaY;const t=Z[e.direction].toLowerCase();t&&(e.additionalEvent=this.options.event+t),super.emit(e)}handleTrackpadEvent(e){e.isFirst&&(this.trackpadGesture=!e.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(T.Recognized|T.Cancelled|T.Failed)&&(this.state=T.Possible)),this.trackpadGesture&&(this.recognize(this.getTrackpadInput(e,{deltaX:-e.deltaX,deltaY:-e.deltaY,velocity:-e.velocity,velocityX:-e.velocityX,velocityY:-e.velocityY,overallVelocity:-e.overallVelocity,overallVelocityX:-e.overallVelocityX,overallVelocityY:-e.overallVelocityY})),e.isFinal&&(this.trackpadGesture=!1))}}const jv=["","start","move","end","cancel","in","out"];class Wv extends Th{constructor(e={}){super({enable:!0,event:"pinch",threshold:0,pointers:2,trackpad:!1,coherent:[],...e}),this.trackpadGesture=!1}getTouchAction(){return[Ci]}getEventNames(){return jv.map(e=>this.options.event+e)}attrTest(e){var s;const t=!!((s=this.options.coherent)!=null&&s.length),i=!!(this.state&T.Began),r=!(t&&e.eventType&(O.End|O.Cancel));return super.attrTest(e)&&(i||r&&(t?this.coherentTest(e):Math.abs(e.scale-1)>this.options.threshold))}emit(e){if(e.scale!==1){const t=e.scale<1?"in":"out";e.additionalEvent=this.options.event+t}super.emit(e)}handleTrackpadEvent(e){e.isFirst&&(this.trackpadGesture=e.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(T.Recognized|T.Cancelled|T.Failed)&&(this.state=T.Possible)),this.trackpadGesture&&(this.recognize(this.getTrackpadInput(e,{deltaX:0,deltaY:0,velocity:0,velocityX:0,velocityY:0,overallVelocity:0,overallVelocityX:0,overallVelocityY:0,scale:Math.exp(-e.deltaY/100)})),e.isFinal&&(this.trackpadGesture=!1))}}class zr{constructor(e,t,i){this.element=e,this.callback=t,this.options=i}listen(e,t){t?this.element.addEventListener(e,this.handleEvent,{passive:!1}):this.element.removeEventListener(e,this.handleEvent)}}const Hv=typeof navigator<"u"&&navigator.userAgent?navigator.userAgent.toLowerCase():"",Yv=Hv.indexOf("firefox")!==-1,qv=40,Xv=.25;class Zv extends zr{constructor(e,t,i){var r;i.enable=i.enable??!1,super(e,t,i),this.handleEvent=s=>{var a;if(!this.options.enable)return;let o=s.deltaY;globalThis.WheelEvent&&(Yv&&s.deltaMode===globalThis.WheelEvent.DOM_DELTA_PIXEL&&(o/=globalThis.devicePixelRatio),s.deltaMode===globalThis.WheelEvent.DOM_DELTA_LINE&&(o*=qv)),s.shiftKey&&o&&(o=o*Xv),this.callback({type:"wheel",center:{x:s.clientX,y:s.clientY},delta:-o,device:((a=this.options.wheelSession)==null?void 0:a.device)??"unknown",srcEvent:s,pointerType:"mouse",target:s.target})},i.enable&&(this.wheelSessionUnsubscribe=(r=this.options.wheelSession)==null?void 0:r.on(()=>{}),this.listen("wheel",!0))}destroy(){var e;this.listen("wheel",!1),(e=this.wheelSessionUnsubscribe)==null||e.call(this),this.wheelSessionUnsubscribe=void 0}enableEventType(e,t){var i,r;e==="wheel"&&this.options.enable!==t&&(this.options.enable=t,t&&!this.wheelSessionUnsubscribe&&(this.wheelSessionUnsubscribe=(i=this.options.wheelSession)==null?void 0:i.on(()=>{})),this.listen("wheel",t),t||((r=this.wheelSessionUnsubscribe)==null||r.call(this),this.wheelSessionUnsubscribe=void 0))}}const Kv=4.000244140625,Sl=40,Qv=0,Jv=1,ex=40,Pl=40,tx=120,nx={classificationDelay:32,endDelay:80};class ix{constructor(e,t={}){var i;this.subscriptions=new Map,this.session=null,this.classificationTimer=null,this.endTimer=null,this.pressedControlKeys=new Set,this.listeningForControlKeys=!1,this.handleEvent=r=>{if(!this.hasSubscribers)return"unknown";const s=sx(r,this.pressedControlKeys.size>0);let o=this.session;if(o&&s.timeStamp-o.lastTimeStamp>=this.options.endDelay){if(this.end(),!this.hasSubscribers)return"unknown";o=null}o?(this.scheduleEnd(),this.addSample(o,s)):(o=this.startPendingSession(s),this.scheduleEnd());let{device:a}=o;return a==="unknown"&&(a=bs(o.samples,!1),a!=="unknown"&&this.begin(o,a)),a},this.finishClassification=()=>{if(this.classificationTimer=null,!this.session||this.session.device!=="unknown")return;const r=this.session,s=bs(r.samples,!0);this.begin(r,s==="unknown"?"mouse":s)},this.end=()=>{if(!this.session)return;if(this.session.device==="unknown"){const s=this.session,o=bs(s.samples,!0);this.begin(s,o==="unknown"?"mouse":o)}if(!this.session)return;const r=this.session;this.emit(O.End,r.lastEvent),this.reset()},this.handleKeyDown=r=>{r.key==="Control"&&this.pressedControlKeys.add(r.code||r.key)},this.handleKeyUp=r=>{r.key==="Control"&&(r.code?this.pressedControlKeys.delete(r.code):this.pressedControlKeys.clear())},this.handleWindowBlur=()=>{this.pressedControlKeys.clear()},this.element=e,this.options={...nx,...t},(i=this.element)==null||i.addEventListener("wheel",this.handleEvent,{passive:!0})}get hasSubscribers(){return this.subscriptions.size>0}get device(){var e;return((e=this.session)==null?void 0:e.device)??"unknown"}on(e){const t={listener:e};return this.subscriptions.set(e,t),this.updateControlKeyEventListeners(),()=>{this.subscriptions.get(e)===t&&this.off(e)}}off(e){this.subscriptions.delete(e),this.updateControlKeyEventListeners(),this.hasSubscribers||this.reset()}cancel(){const e=this.session;e&&e.device!=="unknown"&&this.emit(O.Cancel,e.lastEvent),this.reset()}destroy(){var e;this.cancel(),this.subscriptions.clear(),this.updateControlKeyEventListeners(),(e=this.element)==null||e.removeEventListener("wheel",this.handleEvent)}startPendingSession(e){const t={samples:[e],device:"unknown",firstTimeStamp:e.timeStamp,lastTimeStamp:e.timeStamp,totalDeltaX:e.deltaX,totalDeltaY:e.deltaY,velocityX:0,velocityY:0,lastEvent:e.event};return this.session=t,this.classificationTimer=globalThis.setTimeout(this.finishClassification,this.options.classificationDelay),t}addSample(e,t){if(e.samples.push(t),e.lastTimeStamp=t.timeStamp,e.lastEvent=t.event,e.totalDeltaX+=t.deltaX,e.totalDeltaY+=t.deltaY,e.device!=="unknown"){const i=e.samples[e.samples.length-2],r=t.timeStamp-i.timeStamp;e.velocityX=r>0?t.deltaX/r:0,e.velocityY=r>0?t.deltaY/r:0,this.emit(O.Move,t.event,{velocityX:e.velocityX,velocityY:e.velocityY})}}begin(e,t){e.device=t,this.clearClassificationTimer(),this.emit(O.Start,e.samples[0].event);const i=e.lastTimeStamp-e.firstTimeStamp;e.velocityX=i>0?e.totalDeltaX/i:0,e.velocityY=i>0?e.totalDeltaY/i:0,this.emit(O.Move,e.lastEvent,{velocityX:e.velocityX,velocityY:e.velocityY})}scheduleEnd(){this.clearEndTimer(),this.endTimer=globalThis.setTimeout(this.end,this.options.endDelay)}emit(e,t,i){const r=this.session;if(!r||r.device==="unknown")return;const s=e===O.Start,o=e===O.End||e===O.Cancel,a=s?r.firstTimeStamp:r.lastTimeStamp,c=s?0:Math.max(0,a-r.firstTimeStamp),l=s?0:r.totalDeltaX,u=s?0:r.totalDeltaY,f=c>0?l/c:0,d=c>0?u/c:0,g=s?0:(i==null?void 0:i.velocityX)??r.velocityX,p=s?0:(i==null?void 0:i.velocityY)??r.velocityY,m={eventType:e,device:r.device,srcEvent:t,timeStamp:a,center:{x:t.clientX,y:t.clientY},deltaX:l,deltaY:u,deltaTime:c,velocity:Math.abs(g)>Math.abs(p)?g:p,velocityX:g,velocityY:p,overallVelocity:Math.abs(f)>Math.abs(d)?f:d,overallVelocityX:f,overallVelocityY:d,isFirst:s,isFinal:o};for(const{listener:_}of[...this.subscriptions.values()])_(m)}reset(){this.clearClassificationTimer(),this.clearEndTimer(),this.session=null}clearClassificationTimer(){this.classificationTimer!==null&&(globalThis.clearTimeout(this.classificationTimer),this.classificationTimer=null)}clearEndTimer(){this.endTimer!==null&&(globalThis.clearTimeout(this.endTimer),this.endTimer=null)}updateControlKeyEventListeners(){const e=this.hasSubscribers,t=rx();!t||e===this.listeningForControlKeys||(this.listeningForControlKeys=e,e?(t.addEventListener("keydown",this.handleKeyDown,!0),t.addEventListener("keyup",this.handleKeyUp,!0),t.addEventListener("blur",this.handleWindowBlur)):(t.removeEventListener("keydown",this.handleKeyDown,!0),t.removeEventListener("keyup",this.handleKeyUp,!0),t.removeEventListener("blur",this.handleWindowBlur),this.pressedControlKeys.clear()))}}function rx(){var n;return typeof window<"u"?window:(n=globalThis.document)==null?void 0:n.defaultView}function sx(n,e){let t=n.deltaX,i=n.deltaY;return n.deltaMode===Jv&&(t*=Sl,i*=Sl),{event:n,timeStamp:n.timeStamp,deltaX:t,deltaY:i,isControlKeyDown:e}}function bs(n,e){return n.some(({event:t,isControlKeyDown:i})=>t.ctrlKey&&!i)?"trackpad":n.some(({event:t})=>t.deltaMode!==Qv)||n.some(ox)||n.every(({event:t})=>{const i=t.wheelDelta;return i!==void 0&&Math.abs(i)%40===0})?"mouse":n.some(({deltaX:t})=>t!==0)||n.length>1&&ax(n)?"trackpad":e?"mouse":"unknown"}function ox({event:n,deltaX:e,deltaY:t}){if(e!==0||t===0)return!1;const i=Math.abs(t/Kv);if(Number.isInteger(i))return!0;const r=n.wheelDelta;return typeof r=="number"&&r!==0&&r%tx===0}function ax(n){for(let e=0;e<n.length;e++){const t=n[e];if(Math.abs(t.deltaX)>Pl||Math.abs(t.deltaY)>Pl||e>0&&t.timeStamp-n[e-1].timeStamp>ex)return!1}return!0}const Tl=["mousedown","mousemove","mouseup","mouseover","mouseout","mouseenter","mouseleave"];class cx extends zr{constructor(e,t,i){super(e,t,{enable:!0,...i}),this.handleEvent=s=>{this.handleOverEvent(s),this.handleOutEvent(s),this.handleEnterEvent(s),this.handleLeaveEvent(s),this.handleMoveEvent(s)},this.pressed=!1;const{enable:r=!1}=this.options;this.enableMoveEvent=r,this.enableLeaveEvent=r,this.enableEnterEvent=r,this.enableOutEvent=r,this.enableOverEvent=r,r&&Tl.forEach(s=>this.listen(s,!0))}destroy(){Tl.forEach(e=>this.listen(e,!1))}enableEventType(e,t){switch(e){case"pointermove":this.enableMoveEvent!==t&&(this.enableMoveEvent=t,this.listen("mousedown",t),this.listen("mousemove",t),this.listen("mouseup",t));break;case"pointerover":this.enableOverEvent!==t&&(this.enableOverEvent=t,this.listen("mouseover",t));break;case"pointerout":this.enableOutEvent!==t&&(this.enableOutEvent=t,this.listen("mouseout",t));break;case"pointerenter":this.enableEnterEvent!==t&&(this.enableEnterEvent=t,this.listen("mouseenter",t));break;case"pointerleave":this.enableLeaveEvent!==t&&(this.enableLeaveEvent=t,this.listen("mouseleave",t));break}}handleOverEvent(e){this.enableOverEvent&&e.type==="mouseover"&&this._emit("pointerover",e)}handleOutEvent(e){this.enableOutEvent&&e.type==="mouseout"&&this._emit("pointerout",e)}handleEnterEvent(e){this.enableEnterEvent&&e.type==="mouseenter"&&this._emit("pointerenter",e)}handleLeaveEvent(e){this.enableLeaveEvent&&e.type==="mouseleave"&&this._emit("pointerleave",e)}handleMoveEvent(e){if(this.enableMoveEvent)switch(e.type){case"mousedown":e.button>=0&&(this.pressed=!0);break;case"mousemove":e.buttons===0&&(this.pressed=!1),this.pressed||this._emit("pointermove",e);break;case"mouseup":this.pressed=!1;break}}_emit(e,t){this.callback({type:e,center:{x:t.clientX,y:t.clientY},srcEvent:t,pointerType:"mouse",target:t.target})}}const Al=["keydown","keyup"];class lx extends zr{constructor(e,t,i){super(e,t,{enable:!0,tabIndex:0,...i}),this.handleEvent=s=>{const o=s.target||s.srcElement;o.tagName==="INPUT"&&o.type==="text"||o.tagName==="TEXTAREA"||(this.enableDownEvent&&s.type==="keydown"&&this.callback({type:"keydown",srcEvent:s,key:s.key,target:s.target}),this.enableUpEvent&&s.type==="keyup"&&this.callback({type:"keyup",srcEvent:s,key:s.key,target:s.target}))};const{enable:r=!1}=this.options;this.enableDownEvent=r,this.enableUpEvent=r,e.tabIndex=this.options.tabIndex,e.style.outline="none",r&&Al.forEach(s=>this.listen(s,!0))}destroy(){Al.forEach(e=>this.listen(e,!1))}enableEventType(e,t){e==="keydown"&&this.enableDownEvent!==t&&(this.enableDownEvent=t,this.listen(e,t)),e==="keyup"&&this.enableUpEvent!==t&&(this.enableUpEvent=t,this.listen(e,t))}}class ux extends zr{constructor(e,t,i){i.enable=i.enable??!1,super(e,t,i),this.handleEvent=r=>{this.options.enable&&this.callback({type:"contextmenu",center:{x:r.clientX,y:r.clientY},srcEvent:r,pointerType:"mouse",target:r.target})},i.enable&&this.listen("contextmenu",!0)}destroy(){this.listen("contextmenu",!1)}enableEventType(e,t){e==="contextmenu"&&this.options.enable!==t&&(this.options.enable=t,this.listen("contextmenu",t))}}const Ll=1,Fo=2,Cl=4,fx={pointerdown:Ll,pointermove:Fo,pointerup:Cl,mousedown:Ll,mousemove:Fo,mouseup:Cl},hx=0,dx=1,gx=2,px=1,mx=2,_x=4;function bx(n){const e=fx[n.srcEvent.type];if(!e)return null;const{buttons:t,button:i}=n.srcEvent;let r=!1,s=!1,o=!1;return e===Fo?(r=!!(t&px),s=!!(t&_x),o=!!(t&mx)):(r=i===hx,s=i===dx,o=i===gx),{leftButton:r,middleButton:s,rightButton:o}}function yx(n,e){const t=n.center;if(!t)return null;const i=e.getBoundingClientRect(),r=i.width/e.offsetWidth||1,s=i.height/e.offsetHeight||1,o={x:(t.x-i.left-e.clientLeft)/r,y:(t.y-i.top-e.clientTop)/s};return{center:t,offsetCenter:o}}const wx={srcElement:"root",priority:0};class vx{constructor(e,t){this.handleEvent=i=>{if(this.isEmpty())return;const r=this._normalizeEvent(i);let s=i.srcEvent.target;for(;s&&s!==r.rootElement;){if(this._emit(r,s),r.handled)return;s=s.parentNode}this._emit(r,"root")},this.eventManager=e,this.recognizerName=t,this.handlers=[],this.handlersByElement=new Map,this._active=!1}isEmpty(){return!this._active}add(e,t,i,r=!1,s=!1){const{handlers:o,handlersByElement:a}=this,c={...wx,...i};let l=a.get(c.srcElement);l||(l=[],a.set(c.srcElement,l));const u={type:e,handler:t,srcElement:c.srcElement,priority:c.priority};r&&(u.once=!0),s&&(u.passive=!0),o.push(u),this._active=this._active||!u.passive;let f=l.length-1;for(;f>=0&&!(l[f].priority>=u.priority);)f--;l.splice(f+1,0,u)}remove(e,t){const{handlers:i,handlersByElement:r}=this;for(let s=i.length-1;s>=0;s--){const o=i[s];if(o.type===e&&o.handler===t){i.splice(s,1);const a=r.get(o.srcElement);a.splice(a.indexOf(o),1),a.length===0&&r.delete(o.srcElement)}}this._active=i.some(s=>!s.passive)}_emit(e,t){const i=this.handlersByElement.get(t);if(i){let r=!1;const s=()=>{e.handled=!0},o=()=>{e.handled=!0,r=!0},a=[];for(let c=0;c<i.length;c++){const{type:l,handler:u,once:f}=i[c];if(u({...e,type:l,stopPropagation:s,stopImmediatePropagation:o}),f&&a.push(i[c]),r)break}for(let c=0;c<a.length;c++){const{type:l,handler:u}=a[c];this.remove(l,u)}}}_normalizeEvent(e){const t=this.eventManager.getElement();return{...e,...bx(e),...yx(e,t),preventDefault:()=>{e.srcEvent.preventDefault()},stopImmediatePropagation:null,stopPropagation:null,handled:!1,rootElement:t}}}function xx(n){if("recognizer"in n)return n;let e;const t=Array.isArray(n)?[...n]:[n];if(typeof t[0]=="function"){const i=t.shift(),r=t.shift()||{};e=new i(r)}else e=t.shift();return{recognizer:e,recognizeWith:typeof t[0]=="string"?[t[0]]:t[0],requireFailure:typeof t[1]=="string"?[t[1]]:t[1]}}class Ex{constructor(e=null,t={}){if(this._onBasicInput=i=>{this.manager.emit(i.srcEvent.type,i)},this._onOtherEvent=i=>{this.manager.emit(i.type,i)},this.options={recognizers:[],events:{},touchAction:"compute",tabIndex:0,cssProps:{},...t},this.events=new Map,this.element=e,this.wheelSession=new ix(e),!!e){this.manager=new kv(e,this.options);for(const i of this.options.recognizers){const{recognizer:r,recognizeWith:s,requireFailure:o}=xx(i);this.manager.add(r),s&&r.recognizeWith(s),o&&r.requireFailure(o)}this.manager.on("hammer.input",this._onBasicInput),this.wheelInput=new Zv(e,this._onOtherEvent,{enable:!1,wheelSession:this.wheelSession}),this.moveInput=new cx(e,this._onOtherEvent,{enable:!1}),this.keyInput=new lx(e,this._onOtherEvent,{enable:!1,tabIndex:t.tabIndex}),this.contextmenuInput=new ux(e,this._onOtherEvent,{enable:!1}),this.on(this.options.events)}}getElement(){return this.element}destroy(){if(!this.element){this.wheelSession.destroy();return}this.wheelInput.destroy(),this.wheelSession.destroy(),this.moveInput.destroy(),this.keyInput.destroy(),this.contextmenuInput.destroy(),this.manager.destroy()}on(e,t,i){this._addEventHandler(e,t,i,!1)}once(e,t,i){this._addEventHandler(e,t,i,!0)}watch(e,t,i){this._addEventHandler(e,t,i,!1,!0)}off(e,t){this._removeEventHandler(e,t)}emit(e){var t;(t=this.manager)==null||t.emit(e.type,e)}_toggleRecognizer(e,t){var s,o,a,c;const{manager:i}=this;if(!i)return;const r=i.get(e);r&&(r.set({enable:t,wheelSession:this.wheelSession}),i.touchAction.update()),(s=this.wheelInput)==null||s.enableEventType(e,t),(o=this.moveInput)==null||o.enableEventType(e,t),(a=this.keyInput)==null||a.enableEventType(e,t),(c=this.contextmenuInput)==null||c.enableEventType(e,t)}_addEventHandler(e,t,i,r,s){if(typeof e!="string"){i=t;for(const[l,u]of Object.entries(e))this._addEventHandler(l,u,i,r,s);return}const{manager:o,events:a}=this;if(!o)return;let c=a.get(e);if(!c){const l=this._getRecognizerName(e)||e;c=new vx(this,l),a.set(e,c),o&&o.on(e,c.handleEvent)}c.add(e,t,i,r,s),c.isEmpty()||this._toggleRecognizer(c.recognizerName,!0)}_removeEventHandler(e,t){if(typeof e!="string"){for(const[s,o]of Object.entries(e))this._removeEventHandler(s,o);return}const{events:i}=this,r=i.get(e);if(r&&(r.remove(e,t),r.isEmpty())){const{recognizerName:s}=r;let o=!1;for(const a of i.values())if(a.recognizerName===s&&!a.isEmpty()){o=!0;break}o||this._toggleRecognizer(s,!1)}}_getRecognizerName(e){var t;return(t=this.manager.recognizers.find(i=>i.getEventNames().includes(e)))==null?void 0:t.options.event}}const re={WEB_MERCATOR:1,GLOBE:2,WEB_MERCATOR_AUTO_OFFSET:4,IDENTITY:0},Yt={common:0,meters:1,pixels:2},Mi={click:"onClick",dblclick:"onClick",panstart:"onDragStart",panmove:"onDrag",panend:"onDragEnd"},Ml={multipan:[El,{threshold:10,pointers:2,trackpad:!0}],pinch:[Wv,{trackpad:!0},null,["multipan"]],pan:[El,{threshold:1},["pinch"],["multipan"]],dblclick:[xl,{event:"dblclick",taps:2,enable:!1}],dblclickdrag:[Gv,{event:"dblclickdrag",enable:!1},["dblclick"],null],click:[xl,{event:"click"},["dblclickdrag"],["dblclick","dblclickdrag"]]};function Sx(n,e){if(n===e)return!0;if(Array.isArray(n)){const t=n.length;if(!e||e.length!==t)return!1;for(let i=0;i<t;i++)if(n[i]!==e[i])return!1;return!0}return!1}function Jn(n){let e={},t;return i=>{for(const r in i)if(!Sx(i[r],e[r])){t=n(i),e=i;break}return t}}const Il=[0,0,0,0],Px=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0],Ah=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],Tx=[0,0,0],Lh=[0,0,0],Ax={default:-1,cartesian:0,lnglat:1,"meter-offsets":2,"lnglat-offsets":3};function Gr(n){const e=Ax[n];if(e===void 0)throw new Error(`Invalid coordinateSystem: ${n}`);return e}const Lx=Jn(Ix);function Ch(n,e,t=Lh){t.length<3&&(t=[t[0],t[1],0]);let i=t,r,s=!0;switch(e==="lnglat-offsets"||e==="meter-offsets"?r=t:r=n.isGeospatial?[Math.fround(n.longitude),Math.fround(n.latitude),0]:null,n.projectionMode){case re.WEB_MERCATOR:e==="lnglat"?(r=[0,0,0],s=!1):e==="cartesian"&&(s=!1,r=n.unprojectPosition([Math.fround(n.center[0]),Math.fround(n.center[1]),0]));break;case re.WEB_MERCATOR_AUTO_OFFSET:e==="lnglat"?i=r:e==="cartesian"&&(i=[Math.fround(n.center[0]),Math.fround(n.center[1]),0],r=n.unprojectPosition(i),i[0]-=t[0],i[1]-=t[1],i[2]-=t[2]);break;case re.IDENTITY:i=n.position.map(Math.fround),i[2]=i[2]||0;break;case re.GLOBE:s=!1,r=null;break;default:s=!1}return{geospatialOrigin:r,shaderCoordinateOrigin:i,offsetMode:s}}function Cx(n,e,t){const{viewMatrixUncentered:i,projectionMatrix:r}=n;let{viewMatrix:s,viewProjectionMatrix:o}=n,a=Il,c=Il,l=n.cameraPosition;const{geospatialOrigin:u,shaderCoordinateOrigin:f,offsetMode:d}=Ch(n,e,t);return d&&(c=n.projectPosition(u||f),l=[l[0]-c[0],l[1]-c[1],l[2]-c[2]],c[3]=1,a=tn([],c,o),s=i||s,o=lt([],r,s),o=lt([],o,Px)),{viewMatrix:s,viewProjectionMatrix:o,projectionCenter:a,originCommon:c,cameraPosCommon:l,shaderCoordinateOrigin:f,geospatialOrigin:u}}function Mx({viewport:n,devicePixelRatio:e=1,modelMatrix:t=null,coordinateSystem:i="default",coordinateOrigin:r=Lh,autoWrapLongitude:s=!1}){i==="default"&&(i=n.isGeospatial?"lnglat":"cartesian");const o=Lx({viewport:n,devicePixelRatio:e,coordinateSystem:i,coordinateOrigin:r});return o.wrapLongitude=s,o.modelMatrix=t||Ah,o}function Ix({viewport:n,devicePixelRatio:e,coordinateSystem:t,coordinateOrigin:i}){const{projectionCenter:r,viewProjectionMatrix:s,originCommon:o,cameraPosCommon:a,shaderCoordinateOrigin:c,geospatialOrigin:l}=Cx(n,t,i),u=n.getDistanceScales(),f=[n.width*e,n.height*e],d=tn([],[0,0,-n.focalDistance,1],n.projectionMatrix)[3]||1,g={coordinateSystem:Gr(t),projectionMode:n.projectionMode,coordinateOrigin:c,commonOrigin:o.slice(0,3),center:r,pseudoMeters:!!n._pseudoMeters,viewportSize:f,devicePixelRatio:e,focalDistance:d,commonUnitsPerMeter:u.unitsPerMeter,commonUnitsPerWorldUnit:u.unitsPerMeter,commonUnitsPerWorldUnit2:Tx,scale:n.scale,wrapLongitude:!1,viewProjectionMatrix:s,modelMatrix:Ah,cameraPosition:a};if(l){const p=n.getDistanceScales(l);switch(t){case"meter-offsets":g.commonUnitsPerWorldUnit=p.unitsPerMeter,g.commonUnitsPerWorldUnit2=p.unitsPerMeter2;break;case"lnglat":case"lnglat-offsets":n._pseudoMeters||(g.commonUnitsPerMeter=p.unitsPerMeter),g.commonUnitsPerWorldUnit=p.unitsPerDegree,g.commonUnitsPerWorldUnit2=p.unitsPerDegree2;break;case"cartesian":g.commonUnitsPerWorldUnit=[1,1,p.unitsPerMeter[2]],g.commonUnitsPerWorldUnit2=[0,0,p.unitsPerMeter2[2]];break}}if(n.projectionMode===re.GLOBE&&t==="meter-offsets"){const _=i[0]*Math.PI/180,w=i[1]*Math.PI/180,b=Math.cos(w),y=((i[2]||0)/6370972+1)*256;g.commonOrigin=[Math.sin(_)*b*y,-Math.cos(_)*b*y,Math.sin(w)*y]}return g}const Rx=["default","lnglat","meter-offsets","lnglat-offsets","cartesian"],Bx=Rx.map(n=>`const COORDINATE_SYSTEM_${n.toUpperCase().replaceAll("-","_")}: i32 = ${Gr(n)};`).join(""),Ox=Object.keys(re).map(n=>`const PROJECTION_MODE_${n}: i32 = ${re[n]};`).join(""),kx=Object.keys(Yt).map(n=>`const UNIT_${n.toUpperCase()}: i32 = ${Yt[n]};`).join(""),Dx=`${Bx}
${Ox}
${kx}

const TILE_SIZE: f32 = 512.0;
const PI: f32 = 3.1415926536;
const WORLD_SCALE: f32 = TILE_SIZE / (PI * 2.0);
const ZERO_64_LOW: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);
const EARTH_RADIUS: f32 = 6370972.0; // meters
const GLOBE_RADIUS: f32 = 256.0;

// -----------------------------------------------------------------------------
// Uniform block (converted from GLSL uniform block)
// -----------------------------------------------------------------------------
struct ProjectUniforms {
  wrapLongitude: i32,
  coordinateSystem: i32,
  commonUnitsPerMeter: vec3<f32>,
  projectionMode: i32,
  scale: f32,
  commonUnitsPerWorldUnit: vec3<f32>,
  commonUnitsPerWorldUnit2: vec3<f32>,
  center: vec4<f32>,
  modelMatrix: mat4x4<f32>,
  viewProjectionMatrix: mat4x4<f32>,
  viewportSize: vec2<f32>,
  devicePixelRatio: f32,
  focalDistance: f32,
  cameraPosition: vec3<f32>,
  coordinateOrigin: vec3<f32>,
  commonOrigin: vec3<f32>,
  pseudoMeters: i32,
};

@group(0) @binding(auto)
var<uniform> project: ProjectUniforms;

// -----------------------------------------------------------------------------
// Geometry data shared across the project helpers.
// The active layer shader is responsible for populating this private module
// state before calling the project functions below.
// -----------------------------------------------------------------------------

// Structure to carry additional geometry data used by deck.gl filters.
struct Geometry {
  worldPosition: vec3<f32>,
  worldPositionAlt: vec3<f32>,
  position: vec4<f32>,
  normal: vec3<f32>,
  uv: vec2<f32>,
  pickingColor: vec3<f32>,
};

var<private> geometry: Geometry;
`,Fx=`${Dx}

// -----------------------------------------------------------------------------
// Functions
// -----------------------------------------------------------------------------

// Returns an adjustment factor for commonUnitsPerMeter
fn _project_size_at_latitude(lat: f32) -> f32 {
  let y = clamp(lat, -89.9, 89.9);
  return 1.0 / cos(radians(y));
}

// Overloaded version: scales a value in meters at a given latitude.
fn _project_size_at_latitude_m(meters: f32, lat: f32) -> f32 {
  return meters * project.commonUnitsPerMeter.z * _project_size_at_latitude(lat);
}

// Computes a non-linear scale factor based on geometry.
// (Note: This function relies on "geometry" being provided.)
fn project_size() -> f32 {
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
      project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT &&
      project.pseudoMeters == 0) {
    if (geometry.position.w == 0.0) {
      return _project_size_at_latitude(geometry.worldPosition.y);
    }
    let y: f32 = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
    let y2 = y * y;
    let y4 = y2 * y2;
    let y6 = y4 * y2;
    return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
  }
  return 1.0;
}

// Overloads to scale offsets (meters to world units)
fn project_size_float(meters: f32) -> f32 {
  return meters * project.commonUnitsPerMeter.z * project_size();
}

fn project_size_vec2(meters: vec2<f32>) -> vec2<f32> {
  return meters * project.commonUnitsPerMeter.xy * project_size();
}

fn project_size_vec3(meters: vec3<f32>) -> vec3<f32> {
  return meters * project.commonUnitsPerMeter * project_size();
}

fn project_size_vec4(meters: vec4<f32>) -> vec4<f32> {
  return vec4<f32>(meters.xyz * project.commonUnitsPerMeter, meters.w);
}

// Returns a rotation matrix aligning the z‑axis with the given up vector.
fn project_get_orientation_matrix(up: vec3<f32>) -> mat3x3<f32> {
  let uz = normalize(up);
  let ux = select(
    vec3<f32>(1.0, 0.0, 0.0),
    normalize(vec3<f32>(uz.y, -uz.x, 0.0)),
    abs(uz.z) == 1.0
  );
  let uy = cross(uz, ux);
  return mat3x3<f32>(ux, uy, uz);
}

// Since WGSL does not support "out" parameters, we return a struct.
struct RotationResult {
  needsRotation: bool,
  transform: mat3x3<f32>,
};

fn project_needs_rotation(commonPosition: vec3<f32>) -> RotationResult {
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    return RotationResult(true, project_get_orientation_matrix(commonPosition));
  } else {
    return RotationResult(false, mat3x3<f32>());  // identity alternative if needed
  };
}

// Projects a normal vector from the current coordinate system to world space.
fn project_normal(vector: vec3<f32>) -> vec3<f32> {
  let normal_modelspace = project.modelMatrix * vec4<f32>(vector, 0.0);
  var n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
  let rotResult = project_needs_rotation(geometry.position.xyz);
  if (rotResult.needsRotation) {
    n = rotResult.transform * n;
  }
  return n;
}

// Applies a scale offset based on y-offset (dy)
fn project_offset_(offset: vec4<f32>) -> vec4<f32> {
  let dy: f32 = offset.y;
  let commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
  return vec4<f32>(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}

// Projects lng/lat coordinates to a unit tile [0,1]
fn project_mercator_(lnglat: vec2<f32>) -> vec2<f32> {
  var x = lnglat.x;
  if (project.wrapLongitude != 0) {
    x = ((x + 180.0) % 360.0) - 180.0;
  }
  let y = clamp(lnglat.y, -89.9, 89.9);
  return vec2<f32>(
    radians(x) + PI,
    PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
  ) * WORLD_SCALE;
}

// Projects lng/lat/z coordinates for a globe projection.
fn project_globe_(lnglatz: vec3<f32>) -> vec3<f32> {
  let lambda = radians(lnglatz.x);
  let phi = radians(lnglatz.y);
  let cosPhi = cos(phi);
  let D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
  return vec3<f32>(
    sin(lambda) * cosPhi,
    -cos(lambda) * cosPhi,
    sin(phi)
  ) * D;
}

// Mercator y of project_mercator_'s latitude clamp: log(tan(PI / 4 + radians(89.9) / 2))
const MAX_MERCATOR_Y: f32 = 7.0439589847;

// Inverse of project_globe_ followed by project_mercator_, without forming lat/lng:
// Mercator y = atanh(sin(lat)) = log((D + |z|) / |xy|), which stays accurate near the poles
fn project_globe_to_mercator_(spherePos: vec3<f32>) -> vec2<f32> {
  let D = length(spherePos);
  let h = max(length(spherePos.xy), 1e-20);
  let y = sign(spherePos.z) * min(log((D + abs(spherePos.z)) / h), MAX_MERCATOR_Y);
  let x = atan2(spherePos.x, -spherePos.y);
  return (vec2<f32>(x, y) + PI) * WORLD_SCALE;
}

// Flat common space (Mercator or cartesian) of a common position; identity except under GLOBE.
// WGSL has no function overloading: pass position.xyz for a vec4. See project.glsl.ts.
fn project_common_position_to_flat(commonPosition: vec3<f32>) -> vec2<f32> {
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    return project_globe_to_mercator_(commonPosition);
  }
  return commonPosition.xy;
}

// World copy of a flat x nearest to referenceX
fn project_wrap_flat_x_(x: f32, referenceX: f32) -> f32 {
  return x - TILE_SIZE * floor((x - referenceX) / TILE_SIZE + 0.5);
}

// Flat position in the world copy nearest to referenceX (e.g. a bounds centre); geospatial only
fn project_common_position_to_flat_wrapped(commonPosition: vec3<f32>, referenceX: f32) -> vec2<f32> {
  var flatPosition = project_common_position_to_flat(commonPosition);
  if (project.projectionMode != PROJECTION_MODE_IDENTITY) {
    flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
  }
  return flatPosition;
}

// Flat position continuous across the antimeridian under GLOBE (seam moved opposite referenceX,
// e.g. the camera); identity for flat modes. For periodic patterns.
fn project_common_position_to_flat_continuous(commonPosition: vec3<f32>, referenceX: f32) -> vec2<f32> {
  var flatPosition = project_common_position_to_flat(commonPosition);
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
  }
  return flatPosition;
}

// Projects positions (with an optional 64-bit low part) from the input
// coordinate system to the common space.
fn project_position_vec4_f64(position: vec4<f32>, position64Low: vec3<f32>) -> vec4<f32> {
  var position_world = project.modelMatrix * position;

  // Work around for a Mac+NVIDIA bug:
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      return vec4<f32>(
        project_mercator_(position_world.xy),
        _project_size_at_latitude_m(position_world.z, position_world.y),
        position_world.w
      );
    }
    if (project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN) {
      position_world = vec4f(position_world.xyz + project.coordinateOrigin, position_world.w);
    }
  }
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      return vec4<f32>(
        project_globe_(position_world.xyz),
        position_world.w
      );
    }
    if (project.coordinateSystem == COORDINATE_SYSTEM_METER_OFFSETS) {
      let enuMatrix = project_get_orientation_matrix(project.commonOrigin);
      let metersToCommon = GLOBE_RADIUS / EARTH_RADIUS;
      let offsetCommon = (enuMatrix * vec3<f32>(-position_world.x, -position_world.y, position_world.z)) * metersToCommon;
      return vec4<f32>(project.commonOrigin + offsetCommon, position_world.w);
    }
  }
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
        return vec4<f32>(
          project_mercator_(position_world.xy) - project.commonOrigin.xy,
          project_size_float(position_world.z),
          position_world.w
        );
      }
    }
  }
  if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
      (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
       (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
        project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN))) {
    position_world = vec4f(position_world.xyz - project.coordinateOrigin, position_world.w);
  }

  return project_offset_(position_world) +
         project_offset_(project.modelMatrix * vec4<f32>(position64Low, 0.0));
}

// Overloaded versions for different input types.
fn project_position_vec4_f32(position: vec4<f32>) -> vec4<f32> {
  return project_position_vec4_f64(position, ZERO_64_LOW);
}

fn project_position_vec3_f64(position: vec3<f32>, position64Low: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), position64Low);
  return projected_position.xyz;
}

fn project_position_vec3_f32(position: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), ZERO_64_LOW);
  return projected_position.xyz;
}

fn project_position_vec2_f32(position: vec2<f32>) -> vec2<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 0.0, 1.0), ZERO_64_LOW);
  return projected_position.xy;
}

// Transforms a common space position to clip space.
fn project_common_position_to_clipspace_with_projection(position: vec4<f32>, viewProjectionMatrix: mat4x4<f32>, center: vec4<f32>) -> vec4<f32> {
  var clipPosition = viewProjectionMatrix * position + center;
  // deck.gl projection matrices use WebGL's [-w, w] depth range; WebGPU clips z to [0, w].
  clipPosition.z = (clipPosition.z + clipPosition.w) * 0.5;
  return clipPosition;
}

// Uses the project viewProjectionMatrix and center.
fn project_common_position_to_clipspace(position: vec4<f32>) -> vec4<f32> {
  return project_common_position_to_clipspace_with_projection(position, project.viewProjectionMatrix, project.center);
}

// Returns a clip space offset corresponding to a given number of screen pixels.
fn project_pixel_size_to_clipspace(pixels: vec2<f32>) -> vec2<f32> {
  let offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
  return offset * project.focalDistance;
}

fn project_meter_size_to_pixel(meters: f32) -> f32 {
  return project_size_float(meters) * project.scale;
}

fn project_unit_size_to_pixel(size: f32, unit: i32) -> f32 {
  if (unit == UNIT_METERS) {
    return project_meter_size_to_pixel(size);
  } else if (unit == UNIT_COMMON) {
    return size * project.scale;
  }
  // UNIT_PIXELS: no scaling applied.
  return size;
}

fn project_pixel_size_float(pixels: f32) -> f32 {
  return pixels / project.scale;
}

fn project_pixel_size_vec2(pixels: vec2<f32>) -> vec2<f32> {
  return pixels / project.scale;
}

// True when the globe hides commonPosition from the camera: the segment from the camera to the
// position passes through the sphere. Exact at any altitude. Always false for flat projections.
fn project_globe_is_occluded(commonPosition: vec3<f32>) -> bool {
  if (project.projectionMode != PROJECTION_MODE_GLOBE) {
    return false;
  }
  let eye = project.cameraPosition;
  let ray = commonPosition - eye;
  let rayLength2 = dot(ray, ray);
  if (rayLength2 == 0.0) {
    return false;
  }
  let t = clamp(-dot(eye, ray) / rayLength2, 0.0, 1.0);
  let closest = eye + ray * t;
  return t < 1.0 && dot(closest, closest) < GLOBE_RADIUS * GLOBE_RADIUS;
}

// Distance from eye along the unit direction to the first globe surface point, or fallback
fn project_globe_ray_distance_(eye: vec3<f32>, direction: vec3<f32>, fallback: f32) -> f32 {
  let b = dot(eye, direction);
  let discriminant = b * b - dot(eye, eye) + GLOBE_RADIUS * GLOBE_RADIUS;
  if (discriminant < 0.0) {
    return fallback;
  }
  let distance = -b - sqrt(discriminant);
  return select(fallback, distance, distance > 0.0);
}

// Screen-space radius, in pixels, that a billboard is assumed to cover around its anchor
const GLOBE_BILLBOARD_FOOTPRINT_PIXELS: f32 = 64.0;

// Clip-space position for a billboard anchored at commonPosition. Under GLOBE the billboard is
// moved toward the camera by the amount the globe surface rises within its footprint, so the
// curve of the globe does not clip a sprite whose anchor is visible. The shift is zero where the
// surface faces the camera and grows with the grazing angle, about 1.8 km at zoom 12 with pitch
// 60, so other 3D geometry that is in front of the anchor by less than the shift no longer hides
// the sprite. Pair with project_globe_is_occluded. Identity for flat projections.
fn project_globe_billboard_clipspace(clipPosition: vec4<f32>, commonPosition: vec3<f32>) -> vec4<f32> {
  if (project.projectionMode != PROJECTION_MODE_GLOBE) {
    return clipPosition;
  }
  let eye = project.cameraPosition;
  let ray = commonPosition - eye;
  let anchorDistance = length(ray);
  if (anchorDistance == 0.0) {
    return clipPosition;
  }
  let direction = ray / anchorDistance;
  // On screen, the surface is nearest toward the point of the globe below the camera
  let inward = -eye - dot(-eye, direction) * direction;
  let inwardLength = length(inward);
  if (inwardLength == 0.0) {
    return clipPosition;
  }
  // Ray through the inward edge of the footprint
  let footprint = project_pixel_size_float(GLOBE_BILLBOARD_FOOTPRINT_PIXELS);
  let edgeDirection = normalize(ray + inward / inwardLength * footprint);
  let surfaceDistance = project_globe_ray_distance_(eye, direction, anchorDistance);
  let edgeDistance = project_globe_ray_distance_(eye, edgeDirection, surfaceDistance);
  let shift = surfaceDistance - edgeDistance;
  if (shift <= 0.0) {
    return clipPosition;
  }
  let shiftedClip = project_common_position_to_clipspace(vec4<f32>(commonPosition - direction * shift, 1.0));
  return vec4<f32>(clipPosition.xy, shiftedClip.z / shiftedClip.w * clipPosition.w, clipPosition.w);
}
`,Nx=["default","lnglat","meter-offsets","lnglat-offsets","cartesian"],$x=Nx.map(n=>`const int COORDINATE_SYSTEM_${n.toUpperCase().replaceAll("-","_")} = ${Gr(n)};`).join(""),Ux=Object.keys(re).map(n=>`const int PROJECTION_MODE_${n} = ${re[n]};`).join(""),zx=Object.keys(Yt).map(n=>`const int UNIT_${n.toUpperCase()} = ${Yt[n]};`).join(""),Gx=`${$x}
${Ux}
${zx}
layout(std140) uniform projectUniforms {
bool wrapLongitude;
int coordinateSystem;
vec3 commonUnitsPerMeter;
int projectionMode;
float scale;
vec3 commonUnitsPerWorldUnit;
vec3 commonUnitsPerWorldUnit2;
vec4 center;
mat4 modelMatrix;
mat4 viewProjectionMatrix;
vec2 viewportSize;
float devicePixelRatio;
float focalDistance;
vec3 cameraPosition;
vec3 coordinateOrigin;
vec3 commonOrigin;
bool pseudoMeters;
} project;
const float TILE_SIZE = 512.0;
const float PI = 3.1415926536;
const float WORLD_SCALE = TILE_SIZE / (PI * 2.0);
const vec3 ZERO_64_LOW = vec3(0.0);
const float EARTH_RADIUS = 6370972.0;
const float GLOBE_RADIUS = 256.0;
float project_size_at_latitude(float lat) {
float y = clamp(lat, -89.9, 89.9);
return 1.0 / cos(radians(y));
}
float project_size() {
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT &&
project.pseudoMeters == false) {
if (geometry.position.w == 0.0) {
return project_size_at_latitude(geometry.worldPosition.y);
}
float y = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
float y2 = y * y;
float y4 = y2 * y2;
float y6 = y4 * y2;
return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
}
return 1.0;
}
float project_size_at_latitude(float meters, float lat) {
return meters * project.commonUnitsPerMeter.z * project_size_at_latitude(lat);
}
float project_size(float meters) {
return meters * project.commonUnitsPerMeter.z * project_size();
}
vec2 project_size(vec2 meters) {
return meters * project.commonUnitsPerMeter.xy * project_size();
}
vec3 project_size(vec3 meters) {
return meters * project.commonUnitsPerMeter * project_size();
}
vec4 project_size(vec4 meters) {
return vec4(meters.xyz * project.commonUnitsPerMeter, meters.w);
}
mat3 project_get_orientation_matrix(vec3 up) {
vec3 uz = normalize(up);
vec3 ux = abs(uz.z) == 1.0 ? vec3(1.0, 0.0, 0.0) : normalize(vec3(uz.y, -uz.x, 0));
vec3 uy = cross(uz, ux);
return mat3(ux, uy, uz);
}
bool project_needs_rotation(vec3 commonPosition, out mat3 transform) {
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
transform = project_get_orientation_matrix(commonPosition);
return true;
}
return false;
}
vec3 project_normal(vec3 vector) {
vec4 normal_modelspace = project.modelMatrix * vec4(vector, 0.0);
vec3 n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
mat3 rotation;
if (project_needs_rotation(geometry.position.xyz, rotation)) {
n = rotation * n;
}
return n;
}
vec4 project_offset_(vec4 offset) {
float dy = offset.y;
vec3 commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
return vec4(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}
vec2 project_mercator_(vec2 lnglat) {
float x = lnglat.x;
if (project.wrapLongitude) {
x = mod(x + 180., 360.0) - 180.;
}
float y = clamp(lnglat.y, -89.9, 89.9);
return vec2(
radians(x) + PI,
PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
) * WORLD_SCALE;
}
vec3 project_globe_(vec3 lnglatz) {
float lambda = radians(lnglatz.x);
float phi = radians(lnglatz.y);
float cosPhi = cos(phi);
float D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
return vec3(
sin(lambda) * cosPhi,
-cos(lambda) * cosPhi,
sin(phi)
) * D;
}
const float MAX_MERCATOR_Y = 7.0439589847;
vec2 project_globe_to_mercator_(vec3 spherePos) {
float D = length(spherePos);
float h = max(length(spherePos.xy), 1e-20);
float y = sign(spherePos.z) * min(log((D + abs(spherePos.z)) / h), MAX_MERCATOR_Y);
float x = atan(spherePos.x, -spherePos.y);
return (vec2(x, y) + PI) * WORLD_SCALE;
}
vec2 project_common_position_to_flat(vec3 commonPosition) {
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
return project_globe_to_mercator_(commonPosition);
}
return commonPosition.xy;
}
vec2 project_common_position_to_flat(vec4 commonPosition) {
return project_common_position_to_flat(commonPosition.xyz);
}
float project_wrap_flat_x_(float x, float referenceX) {
return x - TILE_SIZE * floor((x - referenceX) / TILE_SIZE + 0.5);
}
vec2 project_common_position_to_flat_wrapped(vec3 commonPosition, float referenceX) {
vec2 flatPosition = project_common_position_to_flat(commonPosition);
if (project.projectionMode != PROJECTION_MODE_IDENTITY) {
flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
}
return flatPosition;
}
vec2 project_common_position_to_flat_wrapped(vec4 commonPosition, float referenceX) {
return project_common_position_to_flat_wrapped(commonPosition.xyz, referenceX);
}
vec2 project_common_position_to_flat_continuous(vec3 commonPosition, float referenceX) {
vec2 flatPosition = project_common_position_to_flat(commonPosition);
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
}
return flatPosition;
}
vec2 project_common_position_to_flat_continuous(vec4 commonPosition, float referenceX) {
return project_common_position_to_flat_continuous(commonPosition.xyz, referenceX);
}
vec4 project_position(vec4 position, vec3 position64Low) {
vec4 position_world = project.modelMatrix * position;
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
return vec4(
project_mercator_(position_world.xy),
project_size_at_latitude(position_world.z, position_world.y),
position_world.w
);
}
if (project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN) {
position_world.xyz += project.coordinateOrigin;
}
}
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
return vec4(
project_globe_(position_world.xyz),
position_world.w
);
}
if (project.coordinateSystem == COORDINATE_SYSTEM_METER_OFFSETS) {
mat3 enuMatrix = project_get_orientation_matrix(project.commonOrigin);
float metersToCommon = GLOBE_RADIUS / EARTH_RADIUS;
vec3 offsetCommon = (enuMatrix * vec3(-position_world.xy, position_world.z)) * metersToCommon;
return vec4(project.commonOrigin + offsetCommon, position_world.w);
}
}
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
return vec4(
project_mercator_(position_world.xy) - project.commonOrigin.xy,
project_size(position_world.z),
position_world.w
);
}
}
}
if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
(project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
(project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN))) {
position_world.xyz -= project.coordinateOrigin;
}
return project_offset_(position_world) + project_offset_(project.modelMatrix * vec4(position64Low, 0.0));
}
vec4 project_position(vec4 position) {
return project_position(position, ZERO_64_LOW);
}
vec3 project_position(vec3 position, vec3 position64Low) {
vec4 projected_position = project_position(vec4(position, 1.0), position64Low);
return projected_position.xyz;
}
vec3 project_position(vec3 position) {
vec4 projected_position = project_position(vec4(position, 1.0), ZERO_64_LOW);
return projected_position.xyz;
}
vec2 project_position(vec2 position) {
vec4 projected_position = project_position(vec4(position, 0.0, 1.0), ZERO_64_LOW);
return projected_position.xy;
}
vec4 project_common_position_to_clipspace(vec4 position, mat4 viewProjectionMatrix, vec4 center) {
return viewProjectionMatrix * position + center;
}
vec4 project_common_position_to_clipspace(vec4 position) {
return project_common_position_to_clipspace(position, project.viewProjectionMatrix, project.center);
}
vec2 project_pixel_size_to_clipspace(vec2 pixels) {
vec2 offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
return offset * project.focalDistance;
}
float project_size_to_pixel(float meters) {
return project_size(meters) * project.scale;
}
vec2 project_size_to_pixel(vec2 meters) {
return project_size(meters) * project.scale;
}
float project_size_to_pixel(float size, int unit) {
if (unit == UNIT_METERS) return project_size_to_pixel(size);
if (unit == UNIT_COMMON) return size * project.scale;
return size;
}
float project_pixel_size(float pixels) {
return pixels / project.scale;
}
vec2 project_pixel_size(vec2 pixels) {
return pixels / project.scale;
}
bool project_globe_is_occluded(vec3 commonPosition) {
if (project.projectionMode != PROJECTION_MODE_GLOBE) {
return false;
}
vec3 eye = project.cameraPosition;
vec3 ray = commonPosition - eye;
float rayLength2 = dot(ray, ray);
if (rayLength2 == 0.0) {
return false;
}
float t = clamp(-dot(eye, ray) / rayLength2, 0.0, 1.0);
vec3 closest = eye + ray * t;
return t < 1.0 && dot(closest, closest) < GLOBE_RADIUS * GLOBE_RADIUS;
}
float project_globe_ray_distance_(vec3 eye, vec3 direction, float fallback) {
float b = dot(eye, direction);
float discriminant = b * b - dot(eye, eye) + GLOBE_RADIUS * GLOBE_RADIUS;
if (discriminant < 0.0) {
return fallback;
}
float distance = -b - sqrt(discriminant);
return distance > 0.0 ? distance : fallback;
}
#define GLOBE_BILLBOARD_FOOTPRINT_PIXELS 64.0
vec4 project_globe_billboard_clipspace(vec4 clipPosition, vec3 commonPosition) {
if (project.projectionMode != PROJECTION_MODE_GLOBE) {
return clipPosition;
}
vec3 eye = project.cameraPosition;
vec3 ray = commonPosition - eye;
float anchorDistance = length(ray);
if (anchorDistance == 0.0) {
return clipPosition;
}
vec3 direction = ray / anchorDistance;
vec3 inward = -eye - dot(-eye, direction) * direction;
float inwardLength = length(inward);
if (inwardLength == 0.0) {
return clipPosition;
}
float footprint = project_pixel_size(GLOBE_BILLBOARD_FOOTPRINT_PIXELS);
vec3 edgeDirection = normalize(ray + inward / inwardLength * footprint);
float surfaceDistance = project_globe_ray_distance_(eye, direction, anchorDistance);
float edgeDistance = project_globe_ray_distance_(eye, edgeDirection, surfaceDistance);
float shift = surfaceDistance - edgeDistance;
if (shift <= 0.0) {
return clipPosition;
}
vec4 shiftedClip = project_common_position_to_clipspace(vec4(commonPosition - direction * shift, 1.0));
clipPosition.z = shiftedClip.z / shiftedClip.w * clipPosition.w;
return clipPosition;
}
`,Vx={};function jx(n=Vx){return"viewport"in n?Mx(n):{}}const Va={name:"project",dependencies:[vh,Eh],source:Fx,vs:Gx,getUniforms:jx,uniformTypes:{wrapLongitude:"f32",coordinateSystem:"i32",commonUnitsPerMeter:"vec3<f32>",projectionMode:"i32",scale:"f32",commonUnitsPerWorldUnit:"vec3<f32>",commonUnitsPerWorldUnit2:"vec3<f32>",center:"vec4<f32>",modelMatrix:"mat4x4<f32>",viewProjectionMatrix:"mat4x4<f32>",viewportSize:"vec2<f32>",devicePixelRatio:"f32",focalDistance:"f32",cameraPosition:"vec3<f32>",coordinateOrigin:"vec3<f32>",commonOrigin:"vec3<f32>",pseudoMeters:"f32"}},Wx=`// Define a structure to hold both the clip-space position and the common position.
struct ProjectResult {
  clipPosition: vec4<f32>,
  commonPosition: vec4<f32>,
};

// This function mimics the GLSL version with the 'out' parameter by returning both values.
fn project_position_to_clipspace_and_commonspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> ProjectResult {
  // Compute the projected position.
  let projectedPosition: vec3<f32> = project_position_vec3_f64(position, position64Low);

  // Start with the provided offset.
  var finalOffset: vec3<f32> = offset;

  // Get whether a rotation is needed and the rotation matrix.
  let rotationResult = project_needs_rotation(projectedPosition);

  // If rotation is needed, update the offset.
  if (rotationResult.needsRotation) {
    finalOffset = rotationResult.transform * offset;
  }

  // Compute the common position.
  let commonPosition: vec4<f32> = vec4<f32>(projectedPosition + finalOffset, 1.0);

  // Convert to clip-space.
  let clipPosition: vec4<f32> = project_common_position_to_clipspace(commonPosition);

  return ProjectResult(clipPosition, commonPosition);
}

// A convenience overload that returns only the clip-space position.
fn project_position_to_clipspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> vec4<f32> {
  return project_position_to_clipspace_and_commonspace(position, position64Low, offset).clipPosition;
}
`,Hx=`vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset, out vec4 commonPosition
) {
  vec3 projectedPosition = project_position(position, position64Low);
  mat3 rotation;
  if (project_needs_rotation(projectedPosition, rotation)) {
    // offset is specified as ENU
    // when in globe projection, rotate offset so that the ground alighs with the surface of the globe
    offset = rotation * offset;
  }
  commonPosition = vec4(projectedPosition + offset, 1.0);
  return project_common_position_to_clipspace(commonPosition);
}

vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset
) {
  vec4 commonPosition;
  return project_position_to_clipspace(position, position64Low, offset, commonPosition);
}
`,Yx={name:"project32",dependencies:[Va],source:Wx,vs:Hx};function qx(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function $t(n,e){const t=tn([],e,n);return $a(t,t,1/t[3]),t}function No(n,e,t){return n<e?e:n>t?t:n}function Xx(n){return Math.log(n)*Math.LOG2E}const Mh=Math.log2||Xx;function Ue(n,e){if(!n)throw new Error(e||"@math.gl/web-mercator: assertion failed.")}const we=Math.PI,Ih=we/4,_e=we/180,$o=180/we,qt=512,sr=4003e4,Ie=85.051129,Zx=1.5;function Kx(n){return Mh(n)}function mt(n){const[e,t]=n;Ue(Number.isFinite(e)),Ue(Number.isFinite(t)&&t>=-90&&t<=90,"invalid latitude");const i=e*_e,r=t*_e,s=qt*(i+we)/(2*we),o=qt*(we+Math.log(Math.tan(Ih+r*.5)))/(2*we);return[s,o]}function ei(n){const[e,t]=n,i=e/qt*(2*we)-we,r=2*(Math.atan(Math.exp(t/qt*(2*we)-we))-Ih);return[i*$o,r*$o]}function Qx(n){const{latitude:e}=n;Ue(Number.isFinite(e));const t=Math.cos(e*_e);return Kx(sr*t)-9}function Ii(n){const e=Math.cos(n*_e);return qt/sr/e}function Uo(n){const{latitude:e,longitude:t,highPrecision:i=!1}=n;Ue(Number.isFinite(e)&&Number.isFinite(t));const r=qt,s=Math.cos(e*_e),o=r/360,a=o/s,c=r/sr/s,l={unitsPerMeter:[c,c,c],metersPerUnit:[1/c,1/c,1/c],unitsPerDegree:[o,a,c],degreesPerUnit:[1/o,1/a,1/c]};if(i){const u=_e*Math.tan(e*_e)/s,f=o*u/2,d=r/sr*u,g=d/a*c;l.unitsPerDegree2=[0,f,d],l.unitsPerMeter2=[g,0,g]}return l}function Rh(n,e){const[t,i,r]=n,[s,o,a]=e,{unitsPerMeter:c,unitsPerMeter2:l}=Uo({longitude:t,latitude:i,highPrecision:!0}),u=mt(n);u[0]+=s*(c[0]+l[0]*o),u[1]+=o*(c[1]+l[1]*o);const f=ei(u),d=(r||0)+(a||0);return Number.isFinite(r)||Number.isFinite(a)?[f[0],f[1],d]:f}function Jx(n){const{height:e,pitch:t,bearing:i,altitude:r,scale:s,center:o}=n,a=qx();nr(a,a,[0,0,-r]),ph(a,a,-t*_e),mh(a,a,i*_e);const c=s/e;return Na(a,a,[c,c,c]),o&&nr(a,a,qw([],o)),a}function eE(n){const{width:e,height:t,altitude:i,pitch:r=0,offset:s,center:o,scale:a,nearZMultiplier:c=1,farZMultiplier:l=1}=n;let{fovy:u=Nn(Zx)}=n;i!==void 0&&(u=Nn(i));const f=u*_e,d=r*_e,g=ja(u);let p=g;o&&(p+=o[2]*a/Math.cos(d)/t);const m=f*(.5+(s?s[1]:0)/t),_=Math.sin(m)*p/Math.sin(No(Math.PI/2-d-m,.01,Math.PI-.01)),w=Math.sin(d)*_+p,b=p*10,y=Math.min(w*l,b);return{fov:f,aspect:e/t,focalDistance:g,near:c,far:y}}function Nn(n){return 2*Math.atan(.5/n)*$o}function ja(n){return .5/Math.tan(.5*n*_e)}function Wa(n,e){const[t,i,r=0]=n;return Ue(Number.isFinite(t)&&Number.isFinite(i)&&Number.isFinite(r)),$t(e,[t,i,r,1])}function or(n,e,t=0){const[i,r,s]=n;if(Ue(Number.isFinite(i)&&Number.isFinite(r),"invalid pixel coordinate"),Number.isFinite(s))return $t(e,[i,r,s,1]);const o=$t(e,[i,r,0,1]),a=$t(e,[i,r,1,1]),c=o[2],l=a[2],u=c===l?0:((t||0)-c)/(l-c);return lh([],o,a,u)}function tE(n){const{width:e,height:t,bounds:i,minExtent:r=0,maxZoom:s=24,offset:o=[0,0]}=n,[[a,c],[l,u]]=i,f=nE(n.padding),d=mt([a,No(u,-Ie,Ie)]),g=mt([l,No(c,-Ie,Ie)]),p=[Math.max(Math.abs(g[0]-d[0]),r),Math.max(Math.abs(g[1]-d[1]),r)],m=[e-f.left-f.right-Math.abs(o[0])*2,t-f.top-f.bottom-Math.abs(o[1])*2];Ue(m[0]>0&&m[1]>0);const _=m[0]/p[0],w=m[1]/p[1],b=(f.right-f.left)/2/_,y=(f.top-f.bottom)/2/w,v=[(g[0]+d[0])/2+b,(g[1]+d[1])/2+y],x=ei(v),E=Math.min(s,Mh(Math.abs(Math.min(_,w))));return Ue(Number.isFinite(E)),{longitude:x[0],latitude:x[1],zoom:E}}function nE(n=0){return typeof n=="number"?{top:n,bottom:n,left:n,right:n}:(Ue(Number.isFinite(n.top)&&Number.isFinite(n.bottom)&&Number.isFinite(n.left)&&Number.isFinite(n.right)),n)}const Rl=Math.PI/180;function iE(n,e=0){const{width:t,height:i,unproject:r}=n,s={targetZ:e},o=r([0,i],s),a=r([t,i],s);let c,l;const u=n.fovy?.5*n.fovy*Rl:Math.atan(.5/n.altitude),f=(90-n.pitch)*Rl;return u>f-.01?(c=Bl(n,0,e),l=Bl(n,t,e)):(c=r([0,0],s),l=r([t,0],s)),[o,a,l,c]}function Bl(n,e,t){const{pixelUnprojectionMatrix:i}=n,r=$t(i,[e,0,1,1]),s=$t(i,[e,n.height,1,1]),a=(t*n.distanceScales.unitsPerMeter[2]-r[2])/(s[2]-r[2]),c=lh([],r,s,a),l=ei(c);return l.push(t),l}const Bh=`
layout(std140) uniform shadowUniforms {
  bool drawShadowMap;
  bool useShadowMap;
  vec4 color;
  highp int lightId;
  float lightCount;
  mat4 viewProjectionMatrix0;
  mat4 viewProjectionMatrix1;
  vec4 projectCenter0;
  vec4 projectCenter1;
} shadow;
`,rE=`
const int max_lights = 2;

out vec3 shadow_vPosition[max_lights];

vec4 shadow_setVertexPosition(vec4 position_commonspace) {
  mat4 viewProjectionMatrices[max_lights];
  viewProjectionMatrices[0] = shadow.viewProjectionMatrix0;
  viewProjectionMatrices[1] = shadow.viewProjectionMatrix1;
  vec4 projectCenters[max_lights];
  projectCenters[0] = shadow.projectCenter0;
  projectCenters[1] = shadow.projectCenter1;

  if (shadow.drawShadowMap) {
    return project_common_position_to_clipspace(position_commonspace, viewProjectionMatrices[shadow.lightId], projectCenters[shadow.lightId]);
  }
  if (shadow.useShadowMap) {
    for (int i = 0; i < max_lights; i++) {
      if(i < int(shadow.lightCount)) {
        vec4 shadowMap_position = project_common_position_to_clipspace(position_commonspace, viewProjectionMatrices[i], projectCenters[i]);
        shadow_vPosition[i] = (shadowMap_position.xyz / shadowMap_position.w + 1.0) / 2.0;
      }
    }
  }
  return gl_Position;
}
`,sE=`
${Bh}
${rE}
`,oE=`
const int max_lights = 2;
uniform sampler2D shadow_uShadowMap0;
uniform sampler2D shadow_uShadowMap1;

in vec3 shadow_vPosition[max_lights];

const vec4 bitPackShift = vec4(1.0, 255.0, 65025.0, 16581375.0);
const vec4 bitUnpackShift = 1.0 / bitPackShift;
const vec4 bitMask = vec4(1.0 / 255.0, 1.0 / 255.0, 1.0 / 255.0,  0.0);

float shadow_getShadowWeight(vec3 position, sampler2D shadowMap) {
  vec4 rgbaDepth = texture(shadowMap, position.xy);

  float z = dot(rgbaDepth, bitUnpackShift);
  return smoothstep(0.001, 0.01, position.z - z);
}

vec4 shadow_filterShadowColor(vec4 color) {
  if (shadow.drawShadowMap) {
    vec4 rgbaDepth = fract(gl_FragCoord.z * bitPackShift);
    rgbaDepth -= rgbaDepth.gbaa * bitMask;
    return rgbaDepth;
  }
  if (shadow.useShadowMap) {
    float shadowAlpha = 0.0;
    shadowAlpha += shadow_getShadowWeight(shadow_vPosition[0], shadow_uShadowMap0);
    if(shadow.lightCount > 1.0) {
      shadowAlpha += shadow_getShadowWeight(shadow_vPosition[1], shadow_uShadowMap1);
    }
    shadowAlpha *= shadow.color.a / shadow.lightCount;
    float blendedAlpha = shadowAlpha + color.a * (1.0 - shadowAlpha);

    return vec4(
      mix(color.rgb, shadow.color.rgb, shadowAlpha / blendedAlpha),
      blendedAlpha
    );
  }
  return color;
}
`,aE=`
${Bh}
${oE}
`,cE=Jn(dE),lE=Jn(gE),uE=[0,0,0,1],fE=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0];function hE(n){const{width:e,height:t,pixelUnprojectionMatrix:i}=n,r=[[0,0],[e,0],[e,t],[0,t]],s=r.map(([c,l])=>or([c,l,-1],i)),o=r.map(([c,l])=>or([c,l,1],i));if(!n.isGeospatial)return s.concat(o);const a=s.concat(o).filter(c=>c[2]>=0);for(let c=0;c<4;c++){const l=(c+1)%4;for(const[u,f]of[[s[c],o[c]],[s[c],s[l]],[o[c],o[l]]])if(u[2]<0!=f[2]<0){const d=u[2]/(u[2]-f[2]);a.push([u[0]+(f[0]-u[0])*d,u[1]+(f[1]-u[1])*d,0])}}return a.length>0?a:s.concat(o)}function dE({viewport:n,center:e}){return new xe(n.viewProjectionMatrix).invert().transform(e)}function gE({viewport:n,shadowMatrices:e}){const t=[],i=hE(n);for(const r of e){const s=r.clone().translate(new ke(n.center).negate()),o=i.map(c=>s.transform(c)),a=new xe().ortho({left:Math.min(...o.map(c=>c[0])),right:Math.max(...o.map(c=>c[0])),bottom:Math.min(...o.map(c=>c[1])),top:Math.max(...o.map(c=>c[1])),near:Math.min(...o.map(c=>-c[2])),far:Math.max(...o.map(c=>-c[2]))});t.push(a.multiplyRight(r))}return t}function pE(n){const{shadowEnabled:e=!0,project:t}=n;if(!e||!t||!n.shadowMatrices||!n.shadowMatrices.length)return{drawShadowMap:!1,useShadowMap:!1,shadow_uShadowMap0:n.dummyShadowMap,shadow_uShadowMap1:n.dummyShadowMap};const i=Va.getUniforms(t),r=cE({viewport:t.viewport,center:i.center}),s=[],o=lE({shadowMatrices:n.shadowMatrices,viewport:t.viewport}).slice();for(let c=0;c<n.shadowMatrices.length;c++){const l=o[c],u=l.clone().translate(new ke(t.viewport.center).negate());i.coordinateSystem===Gr("lnglat")&&i.projectionMode===re.WEB_MERCATOR?(o[c]=u,s[c]=r):(o[c]=l.clone().multiplyRight(fE),s[c]=u.transform(r))}const a={drawShadowMap:!!n.drawToShadowMap,useShadowMap:n.shadowMaps?n.shadowMaps.length>0:!1,color:n.shadowColor||uE,lightId:n.shadowLightId||0,lightCount:n.shadowMatrices.length,shadow_uShadowMap0:n.dummyShadowMap,shadow_uShadowMap1:n.dummyShadowMap};for(let c=0;c<o.length;c++)a[`viewProjectionMatrix${c}`]=o[c],a[`projectCenter${c}`]=s[c];for(let c=0;c<2;c++)a[`shadow_uShadowMap${c}`]=n.shadowMaps&&n.shadowMaps[c]||n.dummyShadowMap;return a}const Ol={name:"shadow",dependencies:[Va],vs:sE,fs:aE,inject:{"vs:DECKGL_FILTER_GL_POSITION":`
    position = shadow_setVertexPosition(geometry.position);
    `,"fs:DECKGL_FILTER_COLOR":`
    color = shadow_filterShadowColor(color);
    `},getUniforms:pE,uniformTypes:{drawShadowMap:"f32",useShadowMap:"f32",color:"vec4<f32>",lightId:"i32",lightCount:"f32",viewProjectionMatrix0:"mat4x4<f32>",viewProjectionMatrix1:"mat4x4<f32>",projectCenter0:"vec4<f32>",projectCenter1:"vec4<f32>"}},ar=10,cr=16777215;function mE(n,e){n.length===ar?F.warn(`pickMultipleObjects can only exclude ${ar} previously picked objects for layers without picking buffers`)():n.push(e)}const _E=`  float disabledPickingIndexCount;
  vec4 disabledPickingIndices0;
  vec4 disabledPickingIndices1;
  vec4 disabledPickingIndices2;
`;function kl(n){return n.replace(`  vec4 highlightColor;
} picking;`,`  vec4 highlightColor;
${_E}} picking;`)}function ys(n,e){return[n[e]||0,n[e+1]||0,n[e+2]||0,n[e+3]||0]}const bE=`vec3 picking_getPickingColorFromIndex(float objectIndex) {
  if (objectIndex < 0.0 || objectIndex >= ${cr}.0) {
    return vec3(0.0);
  }

  for (int i = 0; i < ${ar}; i++) {
    if (float(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    vec4 disabledIndices = i < 4
      ? picking.disabledPickingIndices0
      : (i < 8 ? picking.disabledPickingIndices1 : picking.disabledPickingIndices2);
    float disabledIndex = disabledIndices[i - (i / 4) * 4];
    if (disabledIndex == objectIndex) {
      return vec3(0.0);
    }
  }

  float encodedIndex = objectIndex + 1.0;
  return vec3(
    mod(encodedIndex, 256.0),
    mod(floor(encodedIndex / 256.0), 256.0),
    mod(floor(encodedIndex / 65536.0), 256.0)
  );
}

vec3 picking_getPickingColorFromIndex(uint objectIndex) {
  return picking_getPickingColorFromIndex(float(objectIndex));
}

vec3 picking_getPickingColorFromInstanceID() {
  return picking_getPickingColorFromIndex(float(gl_InstanceID));
}

void picking_setPickingColorFromInstanceID() {
  picking_setPickingColor(picking_getPickingColorFromInstanceID());
}
`,yE=`struct pickingUniforms {
  isActive: f32,
  isAttribute: f32,
  isHighlightActive: f32,
  useByteColors: f32,
  highlightedObjectColor: vec3<f32>,
  highlightColor: vec4<f32>,
  disabledPickingIndexCount: f32,
  disabledPickingIndices0: vec4<f32>,
  disabledPickingIndices1: vec4<f32>,
  disabledPickingIndices2: vec4<f32>,
};

@group(0) @binding(auto) var<uniform> picking: pickingUniforms;

fn picking_normalizeColor(color: vec3<f32>) -> vec3<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_normalizeColor4(color: vec4<f32>) -> vec4<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_isColorZero(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) < 0.00001;
}

fn picking_isColorValid(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) > 0.00001;
}

fn picking_getPickingColorFromIndex(objectIndex: u32) -> vec3<f32> {
  if (objectIndex >= ${cr}u) {
    return vec3<f32>(0.0);
  }

  for (var i = 0; i < ${ar}; i = i + 1) {
    if (f32(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    let disabledIndices = select(
      picking.disabledPickingIndices2,
      select(picking.disabledPickingIndices1, picking.disabledPickingIndices0, i < 4),
      i < 8
    );
    let disabledIndex = disabledIndices[i % 4];
    if (disabledIndex == f32(objectIndex)) {
      return vec3<f32>(0.0);
    }
  }

  let encodedIndex = objectIndex + 1u;
  return vec3<f32>(
    f32(encodedIndex % 256u),
    f32((encodedIndex / 256u) % 256u),
    f32((encodedIndex / 65536u) % 256u)
  ) / 255.0;
}
`,wE={...At,vs:`${kl(At.vs)}
${bE}`,fs:kl(At.fs),source:yE,uniformTypes:{...At.uniformTypes,disabledPickingIndexCount:"f32",disabledPickingIndices0:"vec4<f32>",disabledPickingIndices1:"vec4<f32>",disabledPickingIndices2:"vec4<f32>"},defaultUniforms:{...At.defaultUniforms,useByteColors:!0,disabledPickingIndexCount:0,disabledPickingIndices0:[0,0,0,0],disabledPickingIndices1:[0,0,0,0],disabledPickingIndices2:[0,0,0,0]},getUniforms(n,e){const t=At.getUniforms(n),i=n.disabledPickingIndices||[];return t.disabledPickingIndexCount=i.length,t.disabledPickingIndices0=ys(i,0),t.disabledPickingIndices1=ys(i,4),t.disabledPickingIndices2=ys(i,8),t},inject:{"vs:DECKGL_FILTER_GL_POSITION":`
    // for picking depth values
    picking_setPickingAttribute(position.z / position.w);
  `,"vs:DECKGL_FILTER_COLOR":`
  picking_setPickingColor(geometry.pickingColor);
  `,"fs:DECKGL_FILTER_COLOR":{order:99,injection:`
  // use highlight color if this fragment belongs to the selected object.
  color = picking_filterHighlightColor(color);

  // use picking color if rendering to picking FBO.
  color = picking_filterPickingColor(color);
    `}}},vE=[Eh],xE=["vs:DECKGL_FILTER_SIZE(inout vec3 size, VertexGeometry geometry)","vs:DECKGL_FILTER_GL_POSITION(inout vec4 position, VertexGeometry geometry)","vs:DECKGL_FILTER_COLOR(inout vec4 color, VertexGeometry geometry)","fs:DECKGL_FILTER_COLOR(inout vec4 color, FragmentGeometry geometry)"],EE=[];function SE(n){const e=Ke.getDefaultShaderAssembler(n);for(const i of vE)e.addDefaultModule(i);e._hookFunctions.length=0;const t=n==="glsl"?xE:EE;for(const i of t)e.addShaderHook(i);return e}const PE=[255,255,255],TE=1;let AE=0;class LE{constructor(e={}){this.type="ambient";const{color:t=PE}=e,{intensity:i=TE}=e;this.id=e.id||`ambient-${AE++}`,this.color=t,this.intensity=i}}const CE=[255,255,255],ME=1,IE=[0,0,-1];let RE=0;class Dl{constructor(e={}){this.type="directional";const{color:t=CE}=e,{intensity:i=ME}=e,{direction:r=IE}=e,{_shadow:s=!1}=e;this.id=e.id||`directional-${RE++}`,this.color=t,this.intensity=i,this.type="directional",this.direction=new ke(r).normalize().toArray(),this.shadow=s}getProjectedLight(e){return this}}class BE{constructor(e,t={id:"pass"}){const{id:i}=t;this.id=i,this.device=e,this.props={...t}}setProps(e){Object.assign(this.props,e)}render(e){}cleanup(){}}const OE={depthWriteEnabled:!0,depthCompare:"less-equal",blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha"};class Ha extends BE{constructor(){super(...arguments),this._lastRenderIndex=-1}render(e){this._render(e)}_render(e){const{canvasContext:t=this.device.canvasContext}=e,i=e.target??t.getCurrentFramebuffer(),[r,s]=t.getDrawingBufferSize(),o=e.clearCanvas??!0;let a=e.clearColor??(o?[0,0,0,0]:!1),c=o?1:!1,l=o?0:!1;const u=e.colorMask??15,f={viewport:[0,0,r,s]};e.colorMask&&(f.colorMask=u),e.scissorRect&&(f.scissorRect=e.scissorRect);const{shaderModuleProps:d,viewports:g,views:p,onViewportActive:m,clearStack:_=!0}=e,w=e.pass||"unknown",b=this.device.type==="webgpu";_&&(this._lastRenderIndex=-1);const y=[];if(!g.length)return this.device.beginRenderPass({framebuffer:i,parameters:f,clearColor:a,clearDepth:c,clearStencil:l}).end(),this.device.submit(),y;try{for(const v of g){m==null||m(v);const x=this._getDrawLayerParams(v,e),E=p&&p[v.id],P=v.subViewports||[v],A=b?P.map(C=>[C]):[P];for(const C of A){const M=this.device.beginRenderPass({framebuffer:i,parameters:f,clearColor:a,clearDepth:c,clearStencil:l});try{for(const I of C){const B=this._drawLayersInViewport(M,{target:i,canvasContext:t,shaderModuleProps:d,viewport:I,view:E,pass:w,layers:e.layers,isPicking:e.isPicking},x);y.push(B)}}finally{M.end(),b&&this.device.submit()}a=!1,c=!1,l=!1}}return y}finally{b||this.device.submit()}}_getDrawLayerParams(e,{layers:t,pass:i,isPicking:r=!1,layerFilter:s,cullRect:o,views:a,effects:c,canvasContext:l=this.device.canvasContext,shaderModuleProps:u},f=!1){var _,w;const d=[],g=Oh(this._lastRenderIndex+1),p={layer:t[0],viewport:e,isPicking:r,renderPass:i,cullRect:o},m={};for(let b=0;b<t.length;b++){const y=t[b],v=this._shouldDrawLayer(y,p,s,m),x={shouldDrawLayer:v};if(v&&!f){x.shouldDrawLayer=!0,x.layerRenderIndex=g(y,v),x.shaderModuleProps=this._getShaderModuleProps(y,c,i,l,u);const E=y.context.device.type==="webgpu"?OE:null;x.layerParameters={...E,...(_=y.context.deck)==null?void 0:_.props.parameters,...(w=a==null?void 0:a[e.id])==null?void 0:w.props.parameters,...this.getLayerParameters(y,b,e)}}d[b]=x}return d}_drawLayersInViewport(e,{layers:t,shaderModuleProps:i,pass:r,target:s,canvasContext:o,viewport:a,view:c,isPicking:l},u){const f=kE(this.device,{canvasContext:o,shaderModuleProps:i,target:s,viewport:a});if(c){const{clear:g,clearColor:p,clearDepth:m,clearStencil:_}=c.props;if(g){let w=[0,0,0,0],b=1,y=0;Array.isArray(p)&&!l?w=[...p.slice(0,3),p[3]||255].map(x=>x/255):p===!1&&(w=!1),m!==void 0&&(b=m),_!==void 0&&(y=_),this.device.beginRenderPass({framebuffer:s,parameters:{viewport:f,scissorRect:f},clearColor:w,clearDepth:b,clearStencil:y}).end()}}const d={totalCount:t.length,visibleCount:0,compositeCount:0,pickableCount:0};e.setParameters({viewport:f});for(let g=0;g<t.length;g++){const p=t[g],m=u[g],{shouldDrawLayer:_}=m;if(_&&p.props.pickable&&d.pickableCount++,p.isComposite&&d.compositeCount++,p.isDrawable&&m.shouldDrawLayer){const{layerRenderIndex:w,shaderModuleProps:b,layerParameters:y}=m;d.visibleCount++,this._lastRenderIndex=Math.max(this._lastRenderIndex,w),b.project&&(b.project.viewport=a),p.context.renderPass=e;try{p._drawLayer({renderPass:e,shaderModuleProps:b,uniforms:{layerIndex:w},parameters:y})}catch(v){p.raiseError(v,`drawing ${p} to ${r}`)}}}return d}shouldDrawLayer(e){return!0}getShaderModuleProps(e,t,i){return null}getLayerParameters(e,t,i){return e.props.parameters}_shouldDrawLayer(e,t,i,r){if(!(e.props.visible&&this.shouldDrawLayer(e)))return!1;t.layer=e;let o=e.parent;for(;o;){if(!o.props.visible||!o.filterSubLayer(t))return!1;t.layer=o,o=o.parent}if(i){const a=t.layer.id;if(a in r||(r[a]=i(t)),!r[a])return!1}return e.activateViewport(t.viewport),!0}_getShaderModuleProps(e,t,i,r,s){var l,u;const o=r.cssToDeviceRatio(),a=((l=e.internalState)==null?void 0:l.propsInTransition)||e.props,c={layer:a,picking:{isActive:!1},project:{viewport:e.context.viewport,devicePixelRatio:o,modelMatrix:a.modelMatrix,coordinateSystem:a.coordinateSystem,coordinateOrigin:a.coordinateOrigin,autoWrapLongitude:e.wrapLongitude}};if(t)for(const f of t)Fl(c,(u=f.getShaderModuleProps)==null?void 0:u.call(f,e,c));for(const f of e.context.defaultShaderModules)f.name in c||(c[f.name]={});return Fl(c,this.getShaderModuleProps(e,t,c),s)}}function Oh(n=0,e={}){const t={},i=(r,s)=>{const o=r.props._offset,a=r.id,c=r.parent&&r.parent.id;let l;if(c&&!(c in e)&&i(r.parent,!1),c in t){const u=t[c]=t[c]||Oh(e[c],e);l=u(r,s),t[a]=u}else Number.isFinite(o)?(l=o+(e[c]||0),t[a]=null):l=n;return s&&l>=n&&(n=l+1),e[a]=l,l};return i}function kE(n,{canvasContext:e=n.canvasContext,shaderModuleProps:t,target:i,viewport:r}){var l;const s=((l=t==null?void 0:t.project)==null?void 0:l.devicePixelRatio)??e.cssToDeviceRatio(),[,o]=e.getDrawingBufferSize(),a=i?i.height:o,c=r;return[c.x*s,a-(c.y+c.height)*s,c.width*s,c.height*s]}function Fl(n,...e){for(const t of e)if(t)for(const i in t)n[i]?Object.assign(n[i],t[i]):n[i]=t[i];return n}class DE extends Ha{constructor(e,t){super(e,t);const i=e.createTexture({format:"rgba8unorm",width:1,height:1,sampler:{minFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}}),r=e.createTexture({format:"depth16unorm",width:1,height:1});this.fbo=e.createFramebuffer({id:"shadowmap",width:1,height:1,colorAttachments:[i],depthStencilAttachment:r})}delete(){this.fbo&&(this.fbo.destroy(),this.fbo=null)}getShadowMap(){return this.fbo.colorAttachments[0].texture}render(e){const t=this.fbo,i=this.device.canvasContext.cssToDeviceRatio(),r=e.viewports[0],s=r.width*i,o=r.height*i,a=[1,1,1,1];(s!==t.width||o!==t.height)&&t.resize({width:s,height:o}),super.render({...e,clearColor:a,target:t,pass:"shadow"})}getLayerParameters(e,t,i){return{...e.props.parameters,blend:!1,depthWriteEnabled:!0,depthCompare:"less-equal",depthBias:0}}shouldDrawLayer(e){return e.props.shadowEnabled!==!1}getShaderModuleProps(e,t,i){return{shadow:{project:i.project,drawToShadowMap:!0},lighting:{enabled:!1}}}}const FE={color:[255,255,255],intensity:1},Nl=[{color:[255,255,255],intensity:1,direction:[-1,3,-1]},{color:[255,255,255],intensity:.9,direction:[1,-8,-2.5]}],NE=[0,0,0,200/255];class kh{constructor(e={}){this.id="lighting-effect",this.shadowColor=NE,this.shadow=!1,this.directionalLights=[],this.pointLights=[],this.shadowPasses=[],this.dummyShadowMap=null,this.setProps(e)}setup(e){this.context=e;const{device:t,deck:i}=e;this.shadow&&!this.dummyShadowMap&&(this._createShadowPasses(t),i._addDefaultShaderModule(Ol),this.dummyShadowMap=t.createTexture({width:1,height:1}))}setProps(e){this.ambientLight=void 0,this.directionalLights=[],this.pointLights=[];for(const t in e){const i=e[t];switch(i.type){case"ambient":this.ambientLight=i;break;case"directional":this.directionalLights.push(i);break;case"point":this.pointLights.push(i);break}}this._applyDefaultLights(),this.shadow=this.directionalLights.some(t=>t.shadow),this.context&&(this.shadow||this.cleanup(this.context),this.setup(this.context)),this.props=e}preRender({layers:e,layerFilter:t,viewports:i,onViewportActive:r,views:s}){if(this.shadow){this.shadowMatrices=this._calculateMatrices();for(let o=0;o<this.shadowPasses.length;o++)this.shadowPasses[o].render({layers:e,layerFilter:t,viewports:i,onViewportActive:r,views:s,shaderModuleProps:{shadow:{shadowLightId:o,dummyShadowMap:this.dummyShadowMap,shadowMatrices:this.shadowMatrices}}})}}getShaderModuleProps(e,t){const i=this.shadow?{project:t.project,shadowMaps:this.shadowPasses.map(o=>o.getShadowMap()),dummyShadowMap:this.dummyShadowMap,shadowColor:this.shadowColor,shadowMatrices:this.shadowMatrices}:{},r={enabled:!0,lights:this._getLights(e)},s=e.props.material;return{shadow:i,lighting:r,phongMaterial:s,gouraudMaterial:s}}cleanup(e){for(const t of this.shadowPasses)t.delete();this.shadowPasses.length=0,this.dummyShadowMap&&(this.dummyShadowMap.destroy(),this.dummyShadowMap=null,e.deck._removeDefaultShaderModule(Ol))}_calculateMatrices(){const e=[];for(const t of this.directionalLights){const i=new xe().lookAt({eye:new ke(t.direction).negate()});e.push(i)}return e}_createShadowPasses(e){for(let t=0;t<this.directionalLights.length;t++){const i=new DE(e);this.shadowPasses[t]=i}}_applyDefaultLights(){const{ambientLight:e,pointLights:t,directionalLights:i}=this;!e&&t.length===0&&i.length===0&&(this.ambientLight=new LE(FE),this.directionalLights.push(new Dl(Nl[0]),new Dl(Nl[1])))}_getLights(e){const t=[];this.ambientLight&&t.push(this.ambientLight);for(const i of this.pointLights)t.push(i.getProjectedLight({layer:e}));for(const i of this.directionalLights)t.push(i.getProjectedLight({layer:e}));return t}}class $E{constructor(e={}){this._pool=[],this.opts={overAlloc:2,poolSize:100},this.setOptions(e)}setOptions(e){Object.assign(this.opts,e)}allocate(e,t,{size:i=1,type:r,padding:s=0,copy:o=!1,initialize:a=!1,maxCount:c}){const l=r||e&&e.constructor||Float32Array,u=t*i+s;if(ArrayBuffer.isView(e)){if(u<=e.length)return e;if(u*e.BYTES_PER_ELEMENT<=e.buffer.byteLength)return new l(e.buffer,0,u)}let f=1/0;c&&(f=c*i+s);const d=this._allocate(l,u,a,f);return e&&o?d.set(e):a||d.fill(0,0,4),this._release(e),d}release(e){this._release(e)}_allocate(e,t,i,r){let s=Math.max(Math.ceil(t*this.opts.overAlloc),1);s>r&&(s=r);const o=this._pool,a=e.BYTES_PER_ELEMENT*s,c=o.findIndex(l=>l.byteLength>=a);if(c>=0){const l=new e(o.splice(c,1)[0],0,s);return i&&l.fill(0),l}return new e(s)}_release(e){if(!ArrayBuffer.isView(e))return;const t=this._pool,{buffer:i}=e,{byteLength:r}=i,s=t.findIndex(o=>o.byteLength>=r);s<0?t.push(i):(s>0||t.length<this.opts.poolSize)&&t.splice(s,0,i),t.length>this.opts.poolSize&&t.shift()}}const $n=new $E;function gn(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function Un(n,e){const t=n%e;return t<0?e+t:t}function UE(n){return[n[12],n[13],n[14]]}function zE(n){return{left:Lt(n[3]+n[0],n[7]+n[4],n[11]+n[8],n[15]+n[12]),right:Lt(n[3]-n[0],n[7]-n[4],n[11]-n[8],n[15]-n[12]),bottom:Lt(n[3]+n[1],n[7]+n[5],n[11]+n[9],n[15]+n[13]),top:Lt(n[3]-n[1],n[7]-n[5],n[11]-n[9],n[15]-n[13]),near:Lt(n[3]+n[2],n[7]+n[6],n[11]+n[10],n[15]+n[14]),far:Lt(n[3]-n[2],n[7]-n[6],n[11]-n[10],n[15]-n[14])}}const $l=new ke;function Lt(n,e,t,i){$l.set(n,e,t);const r=$l.len();return{distance:i/r,normal:new ke(-n/r,-e/r,-t/r)}}function GE(n){return n-Math.fround(n)}let sn;function Ri(n,e){const{size:t=1,startIndex:i=0}=e,r=e.endIndex!==void 0?e.endIndex:n.length,s=(r-i)/t;sn=$n.allocate(sn,s,{type:Float32Array,size:t*2});let o=i,a=0;for(;o<r;){for(let c=0;c<t;c++){const l=n[o++];sn[a+c]=l,sn[a+c+t]=GE(l)}a+=t*2}return sn.subarray(0,s*t*2)}function VE(n){let e=null,t=!1;for(const i of n)i&&(e?(t||(e=[[e[0][0],e[0][1]],[e[1][0],e[1][1]]],t=!0),e[0][0]=Math.min(e[0][0],i[0][0]),e[0][1]=Math.min(e[0][1],i[0][1]),e[1][0]=Math.max(e[1][0],i[1][0]),e[1][1]=Math.max(e[1][1],i[1][1])):e=i);return e}const jE=Math.PI/180,WE=gn(),Ul=[0,0,0],HE={unitsPerMeter:[1,1,1],metersPerUnit:[1,1,1]};function YE({width:n,height:e,orthographic:t,fovyRadians:i,focalDistance:r,padding:s,near:o,far:a}){const c=n/e,l=t?new xe().orthographic({fovy:i,aspect:c,focalDistance:r,near:o,far:a}):new xe().perspective({fovy:i,aspect:c,near:o,far:a});if(s){const{left:u=0,right:f=0,top:d=0,bottom:g=0}=s,p=j((u+n-f)/2,0,n)-n/2,m=j((d+e-g)/2,0,e)-e/2;l[8]-=p*2/n,l[9]+=m*2/e}return l}class nn{constructor(e={}){this._frustumPlanes={},this.id=e.id||this.constructor.displayName||"viewport",this.x=e.x||0,this.y=e.y||0,this.width=e.width||1,this.height=e.height||1,this.zoom=e.zoom||0,this.padding=e.padding,this.distanceScales=e.distanceScales||HE,this.focalDistance=e.focalDistance||1,this.position=e.position||Ul,this.modelMatrix=e.modelMatrix||null;const{longitude:t,latitude:i}=e;this.isGeospatial=Number.isFinite(i)&&Number.isFinite(t),this._initProps(e),this._initMatrices(e),this.equals=this.equals.bind(this),this.project=this.project.bind(this),this.unproject=this.unproject.bind(this),this.projectPosition=this.projectPosition.bind(this),this.unprojectPosition=this.unprojectPosition.bind(this),this.projectFlat=this.projectFlat.bind(this),this.unprojectFlat=this.unprojectFlat.bind(this)}get subViewports(){return null}get metersPerPixel(){return this.distanceScales.metersPerUnit[2]/this.scale}get projectionMode(){return this.isGeospatial?this.zoom<12?re.WEB_MERCATOR:re.WEB_MERCATOR_AUTO_OFFSET:re.IDENTITY}equals(e){return e instanceof nn?this===e?!0:e.width===this.width&&e.height===this.height&&e.scale===this.scale&&e.projectionMode===this.projectionMode&&e.resolution===this.resolution&&Nt(e.distanceScales.unitsPerMeter,this.distanceScales.unitsPerMeter)&&Nt(e.projectionMatrix,this.projectionMatrix)&&Nt(e.viewMatrix,this.viewMatrix):!1}project(e,{topLeft:t=!0}={}){const i=this.projectPosition(e),r=Wa(i,this.pixelProjectionMatrix),[s,o]=r,a=t?o:this.height-o;return e.length===2?[s,a]:[s,a,r[2]]}unproject(e,{topLeft:t=!0,targetZ:i}={}){const[r,s,o]=e,a=t?s:this.height-s,c=i&&i*this.distanceScales.unitsPerMeter[2],l=or([r,a,o],this.pixelUnprojectionMatrix,c),[u,f,d]=this.unprojectPosition(l);return Number.isFinite(o)?[u,f,d]:Number.isFinite(i)?[u,f,i]:[u,f]}projectPosition(e){const[t,i]=this.projectFlat(e),r=(e[2]||0)*this.distanceScales.unitsPerMeter[2];return[t,i,r]}unprojectPosition(e){const[t,i]=this.unprojectFlat(e),r=(e[2]||0)*this.distanceScales.metersPerUnit[2];return[t,i,r]}projectFlat(e){if(this.isGeospatial){const t=mt(e);return t[1]=j(t[1],-318,830),t}return e}unprojectFlat(e){return this.isGeospatial?ei(e):e}getBounds(e={}){const t={targetZ:e.z||0},i=this.unproject([0,0],t),r=this.unproject([this.width,0],t),s=this.unproject([0,this.height],t),o=this.unproject([this.width,this.height],t);return[Math.min(i[0],r[0],s[0],o[0]),Math.min(i[1],r[1],s[1],o[1]),Math.max(i[0],r[0],s[0],o[0]),Math.max(i[1],r[1],s[1],o[1])]}getDistanceScales(e){return e&&this.isGeospatial?Uo({longitude:e[0],latitude:e[1],highPrecision:!0}):this.distanceScales}containsPixel({x:e,y:t,width:i=1,height:r=1}){return e<this.x+this.width&&this.x<e+i&&t<this.y+this.height&&this.y<t+r}getFrustumPlanes(){return this._frustumPlanes.near?this._frustumPlanes:(Object.assign(this._frustumPlanes,zE(this.viewProjectionMatrix)),this._frustumPlanes)}panByPosition(e,t,i){return null}_initProps(e){const t=e.longitude,i=e.latitude;this.isGeospatial&&(Number.isFinite(e.zoom)||(this.zoom=Qx({latitude:i})+Math.log2(this.focalDistance)),this.distanceScales=e.distanceScales||Uo({latitude:i,longitude:t}));const r=Math.pow(2,this.zoom);this.scale=r;const{position:s,modelMatrix:o}=e;let a=Ul;if(s&&(a=o?new xe(o).transformAsVector(s,[]):s),this.isGeospatial){const c=this.projectPosition([t,i,0]);this.center=new ke(a).scale(this.distanceScales.unitsPerMeter).add(c)}else this.center=this.projectPosition(a)}_initMatrices(e){const{viewMatrix:t=WE,projectionMatrix:i=null,orthographic:r=!1,fovyRadians:s,fovy:o=75,near:a=.1,far:c=1e3,padding:l=null,focalDistance:u=1}=e;this.viewMatrixUncentered=t,this.viewMatrix=new xe().multiplyRight(t).translate(new ke(this.center).negate()),this.projectionMatrix=i||YE({width:this.width,height:this.height,orthographic:r,fovyRadians:s||o*jE,focalDistance:u,padding:l,near:a,far:c});const f=gn();lt(f,f,this.projectionMatrix),lt(f,f,this.viewMatrix),this.viewProjectionMatrix=f,this.viewMatrixInverse=Io([],this.viewMatrix)||this.viewMatrix,this.cameraPosition=UE(this.viewMatrixInverse);const d=gn(),g=gn();Na(d,d,[this.width/2,-this.height/2,1]),nr(d,d,[1,-1,0]),lt(g,d,this.viewProjectionMatrix),this.pixelProjectionMatrix=g,this.pixelUnprojectionMatrix=Io(gn(),this.pixelProjectionMatrix),this.pixelUnprojectionMatrix||F.warn("Pixel project matrix not invertible")()}}nn.displayName="Viewport";class qe extends nn{constructor(e={}){const{latitude:t=0,longitude:i=0,zoom:r=0,pitch:s=0,bearing:o=0,nearZMultiplier:a=.1,farZMultiplier:c=1.01,nearZ:l,farZ:u,orthographic:f=!1,projectionMatrix:d,repeat:g=!1,worldOffset:p=0,position:m,padding:_,legacyMeterSizes:w=!1}=e;let{width:b,height:y,altitude:v=1.5}=e;const x=Math.pow(2,r);b=b||1,y=y||1;let E,P=null;if(d)v=d[5]/2,E=Nn(v);else{e.fovy?(E=e.fovy,v=ja(E)):E=Nn(v);let C;if(_){const{top:M=0,bottom:I=0}=_;C=[0,j((M+y-I)/2,0,y)-y/2]}P=eE({width:b,height:y,scale:x,center:m&&[0,0,m[2]*Ii(t)],offset:C,pitch:s,fovy:E,nearZMultiplier:a,farZMultiplier:c}),Number.isFinite(l)&&(P.near=l),Number.isFinite(u)&&(P.far=u)}let A=Jx({height:y,pitch:s,bearing:o,scale:x,altitude:v});p&&(A=new xe().translate([512*p,0,0]).multiplyLeft(A)),super({...e,width:b,height:y,viewMatrix:A,longitude:i,latitude:t,zoom:r,...P,fovy:E,focalDistance:v}),this.latitude=t,this.longitude=i,this.zoom=r,this.pitch=s,this.bearing=o,this.altitude=v,this.fovy=E,this.orthographic=f,this._subViewports=g?[]:null,this._pseudoMeters=w,Object.freeze(this)}get subViewports(){if(this._subViewports&&!this._subViewports.length){const e=this.getBounds(),t=Math.floor((e[0]+180)/360),i=Math.ceil((e[2]-180)/360);for(let r=t;r<=i;r++){const s=r?new qe({...this,worldOffset:r}):this;this._subViewports.push(s)}}return this._subViewports}equals(e){return e instanceof qe&&e._pseudoMeters===this._pseudoMeters&&super.equals(e)}projectPosition(e){if(this._pseudoMeters)return super.projectPosition(e);const[t,i]=this.projectFlat(e),r=(e[2]||0)*Ii(e[1]);return[t,i,r]}unprojectPosition(e){if(this._pseudoMeters)return super.unprojectPosition(e);const[t,i]=this.unprojectFlat(e),r=(e[2]||0)/Ii(i);return[t,i,r]}addMetersToLngLat(e,t){return Rh(e,t)}panByPosition(e,t,i){const r=or(t,this.pixelUnprojectionMatrix),s=this.projectFlat(e),o=cl([],s,Nw([],r)),a=cl([],this.center,o),[c,l]=this.unprojectFlat(a);return{longitude:c,latitude:l}}panByPosition3D(e,t){const i=e[2]||0,r=Uw([],e,this.unproject(t,{targetZ:i}));return{longitude:this.longitude+r[0],latitude:this.latitude+r[1]}}getBounds(e={}){const t=iE(this,e.z||0);return[Math.min(t[0][0],t[1][0],t[2][0],t[3][0]),Math.min(t[0][1],t[1][1],t[2][1],t[3][1]),Math.max(t[0][0],t[1][0],t[2][0],t[3][0]),Math.max(t[0][1],t[1][1],t[2][1],t[3][1])]}fitBounds(e,t={}){const{width:i,height:r}=this,{longitude:s,latitude:o,zoom:a}=tE({width:i,height:r,bounds:e,...t});return new qe({width:i,height:r,longitude:s,latitude:o,zoom:a})}}qe.displayName="WebMercatorViewport";const zl=[0,0,0];function ws(n,e,t=!1){const i=e.projectPosition(n);if(t&&e instanceof qe){const[r,s,o=0]=n,a=e.getDistanceScales([r,s]);i[2]=o*a.unitsPerMeter[2]}return i}function qE(n){const{viewport:e,modelMatrix:t,coordinateOrigin:i}=n;let{coordinateSystem:r,fromCoordinateSystem:s,fromCoordinateOrigin:o}=n;return r==="default"&&(r=e.isGeospatial?"lnglat":"cartesian"),s===void 0?s=r:s==="default"&&(s=e.isGeospatial?"lnglat":"cartesian"),o===void 0&&(o=i),{viewport:e,coordinateSystem:r,coordinateOrigin:i,modelMatrix:t,fromCoordinateSystem:s,fromCoordinateOrigin:o}}function Ya(n,{viewport:e,modelMatrix:t,coordinateSystem:i,coordinateOrigin:r,offsetMode:s}){let[o,a,c=0]=n;switch(t&&([o,a,c]=tn([],[o,a,c,1],t)),i){case"default":return Ya(n,{viewport:e,modelMatrix:t,coordinateSystem:e.isGeospatial?"lnglat":"cartesian",coordinateOrigin:r,offsetMode:s});case"lnglat":return ws([o,a,c],e,s);case"lnglat-offsets":return ws([o+r[0],a+r[1],c+(r[2]||0)],e,s);case"meter-offsets":return ws(Rh(r,[o,a,c]),e,s);case"cartesian":return e.isGeospatial?[o+r[0],a+r[1],c+r[2]]:e.projectPosition([o,a,c]);default:throw new Error(`Invalid coordinateSystem: ${i}`)}}function XE(n,e){const{viewport:t,coordinateSystem:i,coordinateOrigin:r,modelMatrix:s,fromCoordinateSystem:o,fromCoordinateOrigin:a}=qE(e),{autoOffset:c=!0}=e,{geospatialOrigin:l=zl,shaderCoordinateOrigin:u=zl,offsetMode:f=!1}=c?Ch(t,i,r):{},d=Ya(n,{viewport:t,modelMatrix:s,coordinateSystem:o,coordinateOrigin:a,offsetMode:f});if(f){const g=t.projectPosition(l||u);dh(d,d,g)}return d}const vs={};function ti(n="id"){vs[n]=vs[n]||1;const e=vs[n]++;return`${n}-${e}`}class Dh{constructor(e){h(this,"id");h(this,"topology");h(this,"vertexCount");h(this,"indices");h(this,"attributes");h(this,"bufferLayout");h(this,"userData",{});const{attributes:t={},indices:i=null,vertexCount:r=null}=e;this.id=e.id||ti("geometry"),this.topology=e.topology,i&&(this.indices=ArrayBuffer.isView(i)?{value:i,size:1}:i),this.attributes={};for(const[s,o]of Object.entries(t)){const a=ArrayBuffer.isView(o)?{value:o}:o;if(!ArrayBuffer.isView(a.value))throw new Error(`${this._print(s)}: must be typed array or object with value as typed array`);if((s==="POSITION"||s==="positions")&&!a.size&&(a.size=3),s==="indices"){if(this.indices)throw new Error("Multiple indices detected");this.indices=a}else{const c=zn(s),l=Object.keys(this.attributes).find(u=>zn(u)===c);l&&delete this.attributes[l],this.attributes[s]=a}}this.indices&&this.indices.isIndexed!==void 0&&(this.indices=Object.assign({},this.indices),delete this.indices.isIndexed),this.vertexCount=r||this._calculateVertexCount(this.attributes,this.indices),this.bufferLayout=e.bufferLayout||ZE(this.attributes)}getVertexCount(){return this.vertexCount}getAttributes(){return this.indices?{indices:this.indices,...this.attributes}:this.attributes}_print(e){return`Geometry ${this.id} attribute ${e}`}_setAttributes(e,t){return this}_calculateVertexCount(e,t){if(t)return t.value.length;let i=1/0;for(const r of Object.values(e)){if(!r)continue;const{value:s,size:o,constant:a}=r;!a&&s&&o!==void 0&&o>=1&&(i=Math.min(i,s.length/o))}return i}}function zn(n){switch(n){case"POSITION":return"positions";case"NORMAL":return"normals";case"TEXCOORD_0":return"texCoords";case"TEXCOORD_1":return"texCoords1";case"COLOR_0":return"colors";default:return n}}function ZE(n){const e=[];for(const[t,i]of Object.entries(n)){if(!i)continue;const{value:r,size:s,normalized:o}=i;if(s===void 0)throw new Error(`Attribute ${t} is missing a size`);e.push({name:zn(t),format:te.getVertexFormatFromAttribute(r,s,o)})}return e}function KE(n,e={}){const t=e.bufferName||"geometry";if(QE(n,t))return n;const i=e.minAttributeAlignment||4,r=JE(n,e.attributes),s=[];let o=0,a=1/0;for(const[u,f]of r){if(!f)continue;if(f.constant)throw new Error(`Attribute ${u} is constant`);const{value:d,size:g,normalized:p}=f;if(!ArrayBuffer.isView(d))throw new Error(`Attribute ${u} is missing typed array data`);if(g===void 0)throw new Error(`Attribute ${u} is missing a size`);const m=te.getVertexFormatFromAttribute(d,g,p),_=te.getVertexFormatInfo(m);o=Gl(o,i),s.push({sourceName:u,attributeName:zn(u),value:d,size:g,format:m,byteOffset:o,byteLength:_.byteLength}),o+=_.byteLength;const w=d.length/g;if(!Number.isInteger(w))throw new Error(`Attribute ${u} length is not divisible by size`);a=Math.min(a,w)}if(s.length===0||!Number.isFinite(a))throw new Error(`Geometry ${n.id} has no interleavable attributes`);const c=Gl(o,i),l=new ArrayBuffer(a*c);for(const u of s)e2(l,a,c,u);return new Dh({id:n.id,topology:n.topology||"triangle-list",vertexCount:n.vertexCount,indices:n.indices,attributes:{[t]:{value:new Uint8Array(l),size:c,byteStride:c}},bufferLayout:[{name:t,stepMode:"vertex",byteStride:c,attributes:s.map(u=>({attribute:u.attributeName,format:u.format,byteOffset:u.byteOffset}))}]})}function QE(n,e){var i;if(n.bufferLayout.length!==1)return!1;const t=n.bufferLayout[0];return t.name===e&&!!((i=t.attributes)!=null&&i.length)&&!!n.attributes[e]}function JE(n,e){return e?e.map(t=>[t,n.attributes[t]]):Object.entries(n.attributes)}function e2(n,e,t,i){const r=i.value.constructor,s=r.BYTES_PER_ELEMENT;if(i.byteOffset%s!==0||t%s!==0)throw new Error(`Attribute ${i.sourceName} is not aligned to its component type`);const o=new r(n),a=i.value,c=i.byteOffset/s,l=t/s;for(let u=0;u<e;u++){const f=u*i.size,d=u*l+c;for(let g=0;g<i.size;g++)o[d+g]=a[f+g]}}function Gl(n,e){return Math.ceil(n/e)*e}let t2=1,n2=1;class Fh{constructor(){h(this,"time",0);h(this,"channels",new Map);h(this,"animations",new Map);h(this,"playing",!1);h(this,"lastEngineTime",-1)}addChannel(e){const{delay:t=0,duration:i=Number.POSITIVE_INFINITY,rate:r=1,repeat:s=1}=e,o=t2++,a={time:0,delay:t,duration:i,rate:r,repeat:s};return this._setChannelTime(a,this.time),this.channels.set(o,a),o}removeChannel(e){this.channels.delete(e);for(const[t,i]of this.animations)i.channel===e&&this.detachAnimation(t)}isFinished(e){const t=this.channels.get(e);return t===void 0?!1:this.time>=t.delay+t.duration*t.repeat}getTime(e){if(e===void 0)return this.time;const t=this.channels.get(e);return t===void 0?-1:t.time}setTime(e){this.time=Math.max(0,e);const t=this.channels.values();for(const r of t)this._setChannelTime(r,this.time);const i=this.animations.values();for(const r of i){const{animation:s,channel:o}=r;s.setTime(this.getTime(o))}}play(){this.playing=!0}pause(){this.playing=!1,this.lastEngineTime=-1}reset(){this.setTime(0)}attachAnimation(e,t){const i=n2++;return this.animations.set(i,{animation:e,channel:t}),e.setTime(this.getTime(t)),i}detachAnimation(e){this.animations.delete(e)}update(e){this.playing&&(this.lastEngineTime===-1&&(this.lastEngineTime=e),this.setTime(this.time+(e-this.lastEngineTime)),this.lastEngineTime=e)}_setChannelTime(e,t){const i=t-e.delay,r=e.duration*e.repeat;i>=r?e.time=e.duration*e.rate:(e.time=Math.max(0,i)%e.duration,e.time*=e.rate)}}function i2(n){const e=typeof window<"u"?window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame:null;return e?e.call(window,n):setTimeout(()=>n(typeof performance<"u"?performance.now():Date.now()),1e3/60)}function r2(n){const e=typeof window<"u"?window.cancelAnimationFrame||window.webkitCancelAnimationFrame||window.mozCancelAnimationFrame:null;if(e){e.call(window,n);return}clearTimeout(n)}let s2=0;const o2="Animation Loop",Vl={requestAnimationFrame:n=>i2(n),cancelAnimationFrame:n=>r2(n)},Mn=class Mn{constructor(e){h(this,"device",null);h(this,"canvas",null);h(this,"props");h(this,"animationProps",null);h(this,"timeline",null);h(this,"stats");h(this,"sharedStats");h(this,"cpuTime");h(this,"gpuTime");h(this,"frameRate");h(this,"display");h(this,"_needsRedraw","initialized");h(this,"_initialized",!1);h(this,"_running",!1);h(this,"_animationFrameId",null);h(this,"_nextFramePromise",null);h(this,"_resolveNextFrame",null);h(this,"_cpuStartTime",0);h(this,"_error",null);h(this,"_lastFrameTime",0);if(this.props={...Mn.defaultAnimationLoopProps,...e},e=this.props,!e.device)throw new Error("No device provided");this.stats=e.stats||new Rr({id:`animation-loop-${s2++}`}),this.sharedStats=go.stats.get(o2),this.frameRate=this.stats.get("Frame Rate"),this.frameRate.setSampleSize(1),this.cpuTime=this.stats.get("CPU Time"),this.gpuTime=this.stats.get("GPU Time"),this.setProps({autoResizeViewport:e.autoResizeViewport,animationFrameProvider:e.animationFrameProvider}),this.start=this.start.bind(this),this.stop=this.stop.bind(this),this._onMousemove=this._onMousemove.bind(this),this._onMouseleave=this._onMouseleave.bind(this)}destroy(){var e;this.stop(),this._setDisplay(null),(e=this.device)==null||e._disableDebugGPUTime()}delete(){this.destroy()}reportError(e){this._error=e,this.props.onError(e),this.props.onError===Mn.defaultAnimationLoopProps.onError&&typeof window<"u"&&typeof ErrorEvent<"u"&&window.dispatchEvent(new ErrorEvent("error",{error:e,message:e.message}))}setNeedsRedraw(e){return this._needsRedraw=this._needsRedraw||e,this}needsRedraw(){const e=this._needsRedraw;return this._needsRedraw=!1,e}setProps(e){if("autoResizeViewport"in e&&(this.props.autoResizeViewport=e.autoResizeViewport||!1),"animationFrameProvider"in e){const t=e.animationFrameProvider||Vl;if(t!==this.props.animationFrameProvider){const i=this._animationFrameId!==null;i&&this._cancelAnimationFrame(),this.props.animationFrameProvider=t,i&&this._requestAnimationFrame()}}return this}async start(){if(this._running)return this;this._running=!0;try{let e;if(!this._initialized){if(this._initialized=!0,await this._initDevice(),this._initialize(),!this._running)return null;await this.props.onInitialize(this._getAnimationProps())}return this._running?(e!==!1&&(this._cancelAnimationFrame(),this._requestAnimationFrame()),this):null}catch(e){const t=e instanceof Error?e:new Error("Unknown error");throw this.props.onError(t),t}}stop(){if(this._running){const e=this.animationProps;this._cancelAnimationFrame(),this._nextFramePromise=null,this._resolveNextFrame=null,this._running=!1,this._lastFrameTime=0,e&&this.props.onFinalize(e)}return this}redraw(e,t=null){var i;return(i=this.device)!=null&&i.isLost||this._error?this:(this._beginFrameTimers(e),this._setupFrame(),this.animationProps&&(this.animationProps.animationFrame=t),this._updateAnimationProps(),this._renderFrame(this._getAnimationProps()),this._clearNeedsRedraw(),this._resolveNextFrame&&(this._resolveNextFrame(this),this._nextFramePromise=null,this._resolveNextFrame=null),this._endFrameTimers(),this)}attachTimeline(e){return this.timeline=e,this.timeline}detachTimeline(){this.timeline=null}waitForRender(){return this.setNeedsRedraw("waitForRender"),this._nextFramePromise||(this._nextFramePromise=new Promise(e=>{this._resolveNextFrame=e})),this._nextFramePromise}async toDataURL(){if(this.setNeedsRedraw("toDataURL"),await this.waitForRender(),this.canvas instanceof HTMLCanvasElement)return this.canvas.toDataURL();throw new Error("OffscreenCanvas")}_initialize(){var e;this._startEventHandling(),this._initializeAnimationProps(),this._updateAnimationProps(),this._resizeViewport(),(e=this.device)==null||e._enableDebugGPUTime()}_setDisplay(e){this.display&&(this.display.destroy(),this.display.animationLoop=null),e&&(e.animationLoop=this),this.display=e}_requestAnimationFrame(){this._running&&(this._animationFrameId=this.props.animationFrameProvider.requestAnimationFrame(this._animationFrame.bind(this)))}_cancelAnimationFrame(){this._animationFrameId!==null&&(this.props.animationFrameProvider.cancelAnimationFrame(this._animationFrameId),this._animationFrameId=null)}_animationFrame(e,t){if(this._running)try{this.redraw(e,t??null),this._requestAnimationFrame()}catch(i){const r=i instanceof Error?i:new Error(String(i));this.reportError(r),this.stop()}}_renderFrame(e){if(this.display){this.display._renderFrame(e);return}const t=this.props.onRender(this._getAnimationProps());this.device&&t!==!1&&this.device.submit()}_clearNeedsRedraw(){this._needsRedraw=!1}_setupFrame(){this._resizeViewport()}_initializeAnimationProps(){var r;const e=(r=this.device)==null?void 0:r.getDefaultCanvasContext();if(!this.device||!e)throw new Error("loop");const t=e==null?void 0:e.canvas,i=e.props.useDevicePixels;this.animationProps={animationLoop:this,device:this.device,canvasContext:e,canvas:t,useDevicePixels:i,timeline:this.timeline,needsRedraw:!1,width:1,height:1,aspect:1,time:0,startTime:Date.now(),engineTime:0,tick:0,tock:0,animationFrame:null,_mousePosition:null}}_getAnimationProps(){if(!this.animationProps)throw new Error("animationProps");return this.animationProps}_updateAnimationProps(){if(!this.animationProps)return;const{width:e,height:t,aspect:i}=this._getSizeAndAspect();(e!==this.animationProps.width||t!==this.animationProps.height)&&this.setNeedsRedraw("drawing buffer resized"),i!==this.animationProps.aspect&&this.setNeedsRedraw("drawing buffer aspect changed"),this.animationProps.width=e,this.animationProps.height=t,this.animationProps.aspect=i,this.animationProps.needsRedraw=this._needsRedraw,this.animationProps.engineTime=Date.now()-this.animationProps.startTime,this.timeline&&this.timeline.update(this.animationProps.engineTime),this.animationProps.tick=Math.floor(this.animationProps.time/1e3*60),this.animationProps.tock++,this.animationProps.time=this.timeline?this.timeline.getTime():this.animationProps.engineTime}async _initDevice(){if(this.device=await this.props.device,!this.device)throw new Error("No device provided");this.canvas=this.device.getDefaultCanvasContext().canvas||null}_createInfoDiv(){if(this.canvas&&this.props.onAddHTML){const e=document.createElement("div");document.body.appendChild(e),e.style.position="relative";const t=document.createElement("div");t.style.position="absolute",t.style.left="10px",t.style.bottom="10px",t.style.width="300px",t.style.background="white",this.canvas instanceof HTMLCanvasElement&&e.appendChild(this.canvas),e.appendChild(t);const i=this.props.onAddHTML(t);i&&(t.innerHTML=i)}}_getSizeAndAspect(){if(!this.device)return{width:1,height:1,aspect:1};const[e,t]=this.device.getDefaultCanvasContext().getDrawingBufferSize(),i=e>0&&t>0?e/t:1;return{width:e,height:t,aspect:i}}_resizeViewport(){this.props.autoResizeViewport&&this.device.gl&&this.device.gl.viewport(0,0,this.device.gl.drawingBufferWidth,this.device.gl.drawingBufferHeight)}_beginFrameTimers(e){var i;const t=e??(typeof performance<"u"?performance.now():Date.now());if(this._lastFrameTime){const r=t-this._lastFrameTime;r>0&&this.frameRate.addTime(r)}this._lastFrameTime=t,(i=this.device)!=null&&i._isDebugGPUTimeEnabled()&&this._consumeEncodedGpuTime(),this.cpuTime.timeStart()}_endFrameTimers(){var e;(e=this.device)!=null&&e._isDebugGPUTimeEnabled()&&this._consumeEncodedGpuTime(),this.cpuTime.timeEnd(),this._updateSharedStats()}_consumeEncodedGpuTime(){if(!this.device)return;const e=this.device.commandEncoder._gpuTimeMs;e!==void 0&&(this.gpuTime.addTime(e),this.device.commandEncoder._gpuTimeMs=void 0)}_updateSharedStats(){if(this.stats!==this.sharedStats){for(const e of Object.keys(this.sharedStats.stats))this.stats.stats[e]||delete this.sharedStats.stats[e];this.stats.forEach(e=>{const t=this.sharedStats.get(e.name,e.type);t.sampleSize=e.sampleSize,t.time=e.time,t.count=e.count,t.samples=e.samples,t.lastTiming=e.lastTiming,t.lastSampleTime=e.lastSampleTime,t.lastSampleCount=e.lastSampleCount,t._count=e._count,t._time=e._time,t._samples=e._samples,t._startTime=e._startTime,t._timerPending=e._timerPending})}}_startEventHandling(){this.canvas&&(this.canvas.addEventListener("mousemove",this._onMousemove.bind(this)),this.canvas.addEventListener("mouseleave",this._onMouseleave.bind(this)))}_onMousemove(e){e instanceof MouseEvent&&(this._getAnimationProps()._mousePosition=[e.offsetX,e.offsetY])}_onMouseleave(e){this._getAnimationProps()._mousePosition=null}};h(Mn,"defaultAnimationLoopProps",{device:null,onAddHTML:()=>"",onInitialize:async()=>null,onRender:()=>{},onFinalize:()=>{},onError:e=>{console.error(e)},stats:void 0,autoResizeViewport:!1,animationFrameProvider:Vl});let zo=Mn;class jl{constructor(e){h(this,"id");h(this,"userData",{});h(this,"topology");h(this,"bufferLayout",[]);h(this,"vertexCount");h(this,"indices");h(this,"attributes");if(this.id=e.id||ti("geometry"),this.topology=e.topology,this.indices=e.indices||null,this.attributes=e.attributes,this.vertexCount=e.vertexCount,this.bufferLayout=e.bufferLayout||[],this.indices&&!(this.indices.usage&k.INDEX))throw new Error("Index buffer must have INDEX usage")}destroy(){var e;(e=this.indices)==null||e.destroy();for(const t of Object.values(this.attributes))t.destroy()}getVertexCount(){return this.vertexCount}getAttributes(){return this.attributes}getIndexes(){return this.indices||null}_calculateVertexCount(e){return e.byteLength/12}}function a2(n,e){if(e instanceof jl)return e;const t=KE(e),i=c2(n,t),{attributes:r,bufferLayout:s}=l2(n,t);return new jl({topology:t.topology||"triangle-list",bufferLayout:s,vertexCount:t.vertexCount,indices:i,attributes:r})}function c2(n,e){if(!e.indices)return;const t=e.indices.value;return n.createBuffer({usage:k.INDEX,data:t})}function l2(n,e){var i;const t={};for(const[r,s]of Object.entries(e.attributes)){const o=((i=e.bufferLayout.find(a=>a.name===r))==null?void 0:i.name)||zn(r);s&&(t[o]=n.createBuffer({data:s.value,id:`${r}-buffer`}))}return{attributes:t,bufferLayout:e.bufferLayout,vertexCount:e.vertexCount}}function u2(n,e){var r;const t={},i="Values";if(n.attributes.length===0&&!((r=n.varyings)!=null&&r.length))return{"No attributes or varyings":{[i]:"N/A"}};for(const s of n.attributes)if(s){const o=`${s.location} ${s.name}: ${s.type}`;t[`in ${o}`]={[i]:s.stepMode||"vertex"}}for(const s of n.varyings||[]){const o=`${s.location} ${s.name}`;t[`out ${o}`]={[i]:JSON.stringify(s)}}return t}const yi="__debugFramebufferState",xs=8;function f2(n,e,t){if(n.device.type!=="webgl")return;const i=g2(n.device);if(!i.flushing){if(m2(n)){h2(n,t,i);return}e&&p2(e)&&e.handle!==null&&(i.queuedFramebuffers.includes(e)||i.queuedFramebuffers.push(e))}}function h2(n,e,t){if(t.queuedFramebuffers.length===0)return;const i=n.device,{gl:r}=i,s=r.getParameter(36010),o=r.getParameter(36006),[a,c]=n.device.getDefaultCanvasContext().getDrawingBufferSize();let l=Wl(e.top,xs);const u=Wl(e.left,xs);t.flushing=!0;try{for(const f of t.queuedFramebuffers){const[d,g,p,m,_]=d2({framebuffer:f,targetWidth:a,targetHeight:c,topPx:l,leftPx:u,minimap:e.minimap});r.bindFramebuffer(36008,f.handle),r.bindFramebuffer(36009,null),r.blitFramebuffer(0,0,f.width,f.height,d,g,p,m,16384,9728),l+=_+xs}}finally{r.bindFramebuffer(36008,s),r.bindFramebuffer(36009,o),t.flushing=!1}}function d2(n){const{framebuffer:e,targetWidth:t,targetHeight:i,topPx:r,leftPx:s}=n,o=Math.max(Math.floor(t/4),1),a=Math.max(Math.floor(i/4),1),c=Math.min(o/e.width,a/e.height),l=Math.max(Math.floor(e.width*c),1),u=Math.max(Math.floor(e.height*c),1),f=s,d=Math.max(i-r-u,0),g=f+l,p=d+u;return[f,d,g,p,u]}function g2(n){var e;return(e=n.userData)[yi]||(e[yi]={flushing:!1,queuedFramebuffers:[]}),n.userData[yi]}function p2(n){return"colorAttachments"in n}function m2(n){const e=n.props.framebuffer;return!e||e.handle===null}function Wl(n,e){if(!n)return e;const t=Number.parseInt(n,10);return Number.isFinite(t)?t:e}function vn(n,e,t){if(n===e)return!0;if(!t||!n||!e)return!1;if(Array.isArray(n)){if(!Array.isArray(e)||n.length!==e.length)return!1;for(let i=0;i<n.length;i++)if(!vn(n[i],e[i],t-1))return!1;return!0}if(Array.isArray(e))return!1;if(typeof n=="object"&&typeof e=="object"){const i=Object.keys(n),r=Object.keys(e);if(i.length!==r.length)return!1;for(const s of i)if(!e.hasOwnProperty(s)||!vn(n[s],e[s],t-1))return!1;return!0}return!1}class Es{constructor(e){h(this,"bufferLayouts");this.bufferLayouts=e}getBufferLayout(e){return this.bufferLayouts.find(t=>t.name===e)||null}getAttributeNamesForBuffer(e){return Lo(e)}mergeBufferLayouts(e,t){const i=[...e];for(const r of t){const s=i.findIndex(o=>o.name===r.name);s<0?i.push(r):i[s]=r}return i}}function _2(n,e){const t=Ub(n),i=e.slice();return i.sort((r,s)=>{const o=qc(Lo(r).map(c=>t[c])),a=qc(Lo(s).map(c=>t[c]));return o-a}),i}function lr(n,e){if(!n||!e.some(i=>{var r;return(r=i.bindingLayout)==null?void 0:r.length}))return n;const t={...n,bindings:n.bindings.map(i=>({...i}))};"attributes"in(n||{})&&(t.attributes=(n==null?void 0:n.attributes)||[]);for(const i of e)for(const r of i.bindingLayout||[])for(const s of w2(r.name)){const o=t.bindings.find(a=>a.name===s);(o==null?void 0:o.group)===0&&(o.group=r.group),o&&r.visibility!==void 0&&(o.visibility=r.visibility)}return t}function b2(n,e,t=[]){return n?e?{...n,attributes:n.attributes.length?E2(n.attributes,e.attributes.filter(i=>t.includes(i.name))):e.attributes,bindings:x2(n.bindings,e.bindings)}:n:e}function qa(n){return!!(n.uniformTypes&&!v2(n.uniformTypes))}function y2(n){const e=[];for(const t of n){const i=Aa(t),r=new Set([t.vs,t.fs].flatMap(o=>o?La(o).filter(a=>a.isStd140).map(a=>a.blockName):[])),s=r.has(i)?i:r.size===1?r.values().next().value:void 0;qa(t)&&s&&e.push({name:s,uniformTypes:t.uniformTypes})}return e}function Nh(n,e){const t=[],i=new Set;for(const r of[...n||[],...e||[]])i.has(r.name)||(i.add(r.name),t.push(r));return t}function w2(n){const e=new Set([n,`${n}Uniforms`]);return n.endsWith("Uniforms")||e.add(`${n}Sampler`),[...e]}function v2(n){for(const e in n)return!1;return!0}function x2(n,e){const t=n.map(s=>({...s})),i=new Set(n.map(s=>s.name)),r=new Set(n.map(s=>`${s.group}:${s.location}`));for(const s of e){const o=`${s.group}:${s.location}`;!i.has(s.name)&&!r.has(o)&&t.push({...s})}return t}function E2(n,e){const t=n.map(s=>({...s})),i=new Map(n.map(s=>[s.name,s])),r=new Map(n.map(s=>[s.location,s]));for(const s of e){const o=i.get(s.name);if(o){if(o.type!==s.type||o.location!==s.location)throw new Error(`Shader attribute "${s.name}" conflicts with its inferred type or location`);continue}const a=r.get(s.location);if(a)throw new Error(`Shader attributes "${a.name}" and "${s.name}" both use location ${s.location}`);t.push({...s})}return t}function S2(n){return vf(n)||typeof n=="number"||typeof n=="boolean"}function P2(n,e={}){const t={bindings:{},uniforms:{}};return Object.keys(n).forEach(i=>{const r=n[i];Object.prototype.hasOwnProperty.call(e,i)||S2(r)?t.uniforms[i]=r:t.bindings[i]=r}),t}class $h{constructor(e,t){h(this,"options",{disableWarnings:!1});h(this,"modules");h(this,"moduleUniforms");h(this,"moduleBindings");h(this,"directBindings",{});Object.assign(this.options,t);const i=Wi(Object.values(e).filter(T2));for(const r of i)e[r.name]=r;S.log(1,"Creating ShaderInputs with modules",Object.keys(e))(),this.modules=e,this.moduleUniforms={},this.moduleBindings={};for(const[r,s]of Object.entries(e))s&&(this._addModule(s),s.name&&r!==s.name&&!this.options.disableWarnings&&S.warn(`Module name: ${r} vs ${s.name}`)())}destroy(){}setProps(e){var t;e.bindings&&Object.assign(this.directBindings,e.bindings);for(const i of Object.keys(e)){if(i==="bindings")continue;const r=i,s=e[r]||{},o=this.modules[r];if(!o)this.options.disableWarnings||S.warn(`Module ${i} not found`)();else{const a=this.moduleUniforms[r],c=this.moduleBindings[r],l=((t=o.getUniforms)==null?void 0:t.call(o,s,a))||s,{uniforms:u,bindings:f}=P2(l,o.uniformTypes);this.moduleUniforms[r]=Hl(a,u,o.uniformTypes),this.moduleBindings[r]={...c,...f}}}}getModules(){return Object.values(this.modules)}addModules(e){const t=Wi(e);for(const i of t){const r=i.name;this.modules[r]||(this.modules[r]=i,this._addModule(i))}}getUniformValues(){return this.moduleUniforms}getBindingValues(){const e={};for(const t of Object.values(this.moduleBindings))Object.assign(e,t);return Object.assign(e,this.directBindings),e}getModuleBindingValues(e){const t=this.moduleBindings[e];return t?{...t}:{}}getDebugTable(){var t;const e={};for(const[i,r]of Object.entries(this.moduleUniforms))for(const[s,o]of Object.entries(r))e[`${i}.${s}`]={type:(t=this.modules[i].uniformTypes)==null?void 0:t[s],value:String(o)};return e}_addModule(e){const t=e.name;this.moduleUniforms[t]=Hl({},e.defaultUniforms||{},e.uniformTypes),this.moduleBindings[t]={}}}function Hl(n={},e={},t={}){const i={...n};for(const[r,s]of Object.entries(e))s!==void 0&&(i[r]=Go(n[r],s,t[r]));return i}function Go(n,e,t){if(!t||typeof t=="string")return xn(e);if(Array.isArray(t)){if(Vo(e)||!Array.isArray(e))return xn(e);const o=Array.isArray(n)&&!Vo(n)?[...n]:[],a=o.slice();for(let c=0;c<e.length;c++){const l=e[c];l!==void 0&&(a[c]=Go(o[c],l,t[0]))}return a}if(!jo(e))return xn(e);const i=t,r=jo(n)?n:{},s={...r};for(const[o,a]of Object.entries(e))a!==void 0&&(s[o]=Go(r[o],a,i[o]));return s}function xn(n){return ArrayBuffer.isView(n)?Array.prototype.slice.call(n):Array.isArray(n)?Vo(n)?n.slice():n.map(t=>t===void 0?void 0:xn(t)):jo(n)?Object.fromEntries(Object.entries(n).map(([e,t])=>[e,t===void 0?void 0:xn(t)])):n}function Vo(n){return ArrayBuffer.isView(n)||Array.isArray(n)&&(n.length===0||typeof n[0]=="number")}function jo(n){return!!n&&typeof n=="object"&&!Array.isArray(n)&&!ArrayBuffer.isView(n)}function T2(n){return!!(n!=null&&n.dependencies)}const A2=k.DEBUG_DATA_MAX_LENGTH;class Le{constructor(e,t){h(this,"device");h(this,"id");h(this,"ready");h(this,"usage");h(this,"props");h(this,"isReady",!0);h(this,"destroyed",!1);h(this,"generation",0);h(this,"updateTimestamp");h(this,"debugData",new ArrayBuffer(0));h(this,"_debugDataEnabled");h(this,"_maxDebugDataByteLength");h(this,"_ownsBuffer");h(this,"_buffer");const{debugData:i=!1,buffer:r,ownsBuffer:s=!0,...o}=t;if(r&&r.device!==e)throw new Error("DynamicBuffer adopted buffers must belong to the supplied device");if(r&&(o.byteLength!==void 0||o.data!==void 0))throw new Error("DynamicBuffer cannot combine an adopted buffer with byteLength or data");const a=t.id||(r==null?void 0:r.id)||ti("dynamic-buffer"),c={...o,id:a,usage:o.usage??(r==null?void 0:r.usage),indexType:o.indexType??(r==null?void 0:r.indexType)};(c.usage||0)&k.INDEX&&!c.indexType&&(o.data instanceof Uint32Array?c.indexType="uint32":o.data instanceof Uint16Array?c.indexType="uint16":o.data instanceof Uint8Array&&(c.indexType="uint8")),delete c.data,delete c.byteOffset,this.device=e,this.id=a,this.props=c,this.usage=c.usage||0,this._debugDataEnabled=!!i,this._maxDebugDataByteLength=typeof i=="object"&&i.maxByteLength!==void 0?i.maxByteLength:A2,this._ownsBuffer=s,this._buffer=r??this.device.createBuffer({...o,id:a}),this.ready=Promise.resolve(this._buffer),this.updateTimestamp=this._buffer.updateTimestamp,this._resetDebugData(this._buffer.byteLength),o.data&&this._writeDebugData(o.data,o.byteOffset||0)}get buffer(){return this._buffer}get byteLength(){return this._buffer.byteLength}get[Symbol.toStringTag](){return"DynamicBuffer"}toString(){return`DynamicBuffer:"${this.id}":${this.byteLength}B`}toJSON(){return this.toString()}write(e,t=0){this._buffer.write(e,t),this._touch(),this._writeDebugData(e,t)}async mapAndWriteAsync(e,t=0,i=this.byteLength-t){let r=null;await this._buffer.mapAndWriteAsync(async(s,o)=>{await e(s,o),r=new Uint8Array(s.slice(0,i))},t,i),this._touch(),r&&this._writeDebugData(r,t)}async readAsync(e=0,t=this.byteLength-e){const i=await this._buffer.readAsync(e,t);return this._writeDebugData(i,e)&&this._touch(),i}async mapAndReadAsync(e,t=0,i=this.byteLength-t){let r=null;const s=await this._buffer.mapAndReadAsync(async(o,a)=>(r=new Uint8Array(o.slice(0)),await e(o,a)),t,i);return r&&this._writeDebugData(r,t)&&this._touch(),s}resize(e){const{byteLength:t,preserveData:i=!1}=e;if(t===this.byteLength)return!1;const r=Math.min(e.copyByteLength??Math.min(this.byteLength,t),this.byteLength,t),s=this._buffer,o=this.debugData.slice(0),{data:a,byteOffset:c,...l}=this.props,u=this.device.createBuffer({...l,byteLength:t});return i&&r>0&&this._copyBufferContents(s,u,r),this._buffer=u,this._resetDebugData(t),i&&o.byteLength>0&&this._writeDebugData(o,0),this._ownsBuffer&&s.destroy(),this._ownsBuffer=!0,this.generation++,this._touch(),!0}ensureSize(e,t){return e<=this.byteLength?!1:this.resize({byteLength:e,preserveData:t==null?void 0:t.preserveData})}getBinding(e){return(e==null?void 0:e.offset)===void 0&&(e==null?void 0:e.size)===void 0?this._buffer:{buffer:this._buffer,offset:e==null?void 0:e.offset,size:e==null?void 0:e.size}}destroy(){this.destroyed||(this._ownsBuffer&&this._buffer.destroy(),this.destroyed=!0,this.debugData=new ArrayBuffer(0))}_copyBufferContents(e,t,i){const r=this.device.type==="webgpu"?Math.ceil(i/4)*4:i,s=this.device.createCommandEncoder();s.copyBufferToBuffer({sourceBuffer:e,destinationBuffer:t,size:r}),this.device.submit(s.finish())}_touch(){this.updateTimestamp=this.device.incrementTimestamp()}_resetDebugData(e){if(!this._debugDataEnabled){this.debugData=new ArrayBuffer(0);return}this.debugData=new ArrayBuffer(Math.min(e,this._maxDebugDataByteLength))}_writeDebugData(e,t){if(!this._debugDataEnabled||this.debugData.byteLength===0||t>=this.debugData.byteLength)return!1;const i=ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e),r=new Uint8Array(this.debugData),s=Math.min(i.byteLength,r.byteLength-t);return r.set(i.subarray(0,s),t),s>0}}function Uh(n){return n!==null&&typeof n=="object"&&"buffer"in n}function L2(n){return n instanceof Le?n.buffer:n}function C2(n){return{buffer:L2(n.buffer),offset:n.offset,size:n.size}}function Bi(n){return n!==null&&typeof n=="object"&&"resolveTextureBinding"in n&&typeof n.resolveTextureBinding=="function"}function M2(n){return(n==null?void 0:n.type)==="texture"||(n==null?void 0:n.type)==="external-texture"}function I2(n,e,t){const i=Vf(n,e,{ignoreWarnings:!0});return M2(i)?i:n.bindings.length===0&&(t==null?void 0:t.fallbackGroup)!==void 0?{type:"texture",name:e,group:t.fallbackGroup,location:0}:null}const Pe=2,R2=1e4,Ss="render pipeline initialization failed",B2=["stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8"],In=class In{constructor(e,t){h(this,"device");h(this,"id");h(this,"source");h(this,"vs");h(this,"fs");h(this,"pipelineFactory");h(this,"shaderFactory");h(this,"userData",{});h(this,"parameters");h(this,"topology");h(this,"bufferLayout");h(this,"isInstanced");h(this,"instanceCount",0);h(this,"vertexCount");h(this,"indexCount");h(this,"firstVertex");h(this,"firstIndex");h(this,"indexBuffer",null);h(this,"bufferAttributes",{});h(this,"constantAttributes",{});h(this,"bindings",{});h(this,"vertexArray");h(this,"transformFeedback",null);h(this,"pipeline");h(this,"shaderInputs");h(this,"material",null);h(this,"_uniformStore");h(this,"_attributeInfos",{});h(this,"_gpuGeometry",null);h(this,"props");h(this,"_dynamicIndexBufferSource",null);h(this,"_dynamicAttributeBufferSources",{});h(this,"_colorAttachmentFormats");h(this,"_depthStencilAttachmentFormat");h(this,"_pipelineNeedsUpdate","newly created");h(this,"_needsRedraw","initializing");h(this,"_drawBlockedReason",!1);h(this,"_destroyed",!1);h(this,"_vertexCountSet",!1);h(this,"_lastDrawTimestamp",-1);h(this,"_bindingTable",[]);h(this,"_lastLogTime",0);h(this,"_logOpen",!1);h(this,"_drawCount",0);var g;const i=In.defaultProps.shaderAssembler,r=t.vertexCount!==void 0;this.props={...In.defaultProps,...t,shaderAssembler:t.shaderAssembler??(Ps(i,e.info.shadingLanguage)?i:Ke.getDefaultShaderAssembler(e.info.shadingLanguage))},this._vertexCountSet=r,t=this.props,this.id=t.id||ti("model"),this.device=e,Object.assign(this.userData,t.userData),this.material=t.material||null;const s=N2(e),o=Qf(this.props.plugins,s.shaderLanguage),a=Jf(this.props.modules,o.modules),c=Object.fromEntries(a.map(p=>[p.name,p])),l=t.shaderInputs||new $h(c,{disableWarnings:this.props.disableWarnings});t.shaderInputs&&o.modules.length>0&&l.addModules(o.modules),this.setShaderInputs(l);const u=Nh(this.props.modules,l.getModules()),f={...o.defines,...this.props.defines};if(this.device.type==="webgl"&&(this.props._uniformBlockLayouts=y2(u)),this.props.shaderLayout=lr(this.props.shaderLayout,u)||null,this.device.type==="webgpu"&&this.props.source){const p=this.props.shaderAssembler;On(Ps(p,"wgsl"));const{source:m,getUniforms:_,bindingTable:w,shaderLayout:b}=p.assembleWGSLShader({platformInfo:s,...this.props,modules:u,defines:f,pluginInjections:o.injections,pluginVertexInputs:o.vertexInputs,pluginVaryings:o.varyings});this.source=m,this._getModuleUniforms=_,this._bindingTable=w;const y=b??((g=e.getShaderLayout)==null?void 0:g.call(e,this.source)),v=O2(y,o.vertexInputs),x=b2(this.props.shaderLayout,v,Object.keys(o.vertexInputs));this.props.shaderLayout=lr(x||null,u)||null}else{const p=this.props.shaderAssembler;On(Ps(p,"glsl"));const{vs:m,fs:_,getUniforms:w}=p.assembleGLSLShaderPair({platformInfo:s,...this.props,modules:u,defines:f,pluginInjections:o.injections,pluginVertexInputs:o.vertexInputs,pluginVaryings:o.varyings});this.vs=m,this.fs=_,this._getModuleUniforms=w,this._bindingTable=[]}this.vertexCount=this.props.vertexCount,this.indexCount=this.props.indexCount,this.firstVertex=this.props.firstVertex,this.firstIndex=this.props.firstIndex,this.instanceCount=this.props.instanceCount,this.topology=this.props.topology,this.bufferLayout=this.props.bufferLayout,this.parameters=this.props.parameters,this._colorAttachmentFormats=this.props.colorAttachmentFormats,this._depthStencilAttachmentFormat=this.props.depthStencilAttachmentFormat,t.geometry&&this.setGeometry(t.geometry),this.pipelineFactory=t.pipelineFactory||Ki.getDefaultPipelineFactory(this.device),this.shaderFactory=t.shaderFactory||Qi.getDefaultShaderFactory(this.device),this.pipeline=this._updatePipeline(),this.vertexArray=e.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),this._gpuGeometry&&this._setGeometryAttributes(this._gpuGeometry),"isInstanced"in t&&(this.isInstanced=t.isInstanced),t.instanceCount&&this.setInstanceCount(t.instanceCount),t.vertexCount&&this.setVertexCount(t.vertexCount),t.indexBuffer&&this.setIndexBuffer(t.indexBuffer),t.attributes&&this.setAttributes(t.attributes),t.constantAttributes&&this.setConstantAttributes(t.constantAttributes),t.bindings&&this.setBindings(t.bindings),t.transformFeedback&&(this.transformFeedback=t.transformFeedback)}get[Symbol.toStringTag](){return"Model"}toString(){return`Model(${this.id})`}destroy(){var e;this._destroyed||(this.pipelineFactory.release(this.pipeline),this.shaderFactory.release(this.pipeline.vs),this.pipeline.fs&&this.pipeline.fs!==this.pipeline.vs&&this.shaderFactory.release(this.pipeline.fs),this._uniformStore.destroy(),(e=this._gpuGeometry)==null||e.destroy(),this._destroyed=!0)}needsRedraw(){this._getBindingsUpdateTimestamp()>this._lastDrawTimestamp&&this.setNeedsRedraw("contents of bound textures or buffers updated");const e=this._needsRedraw;return this._needsRedraw=!1,e}setNeedsRedraw(e){this._needsRedraw||(this._needsRedraw=e)}getBindingDebugTable(){return this._bindingTable}predraw(e){var t;this._syncDynamicBuffers(),this.updateShaderInputs(e),(t=this.material)==null||t.updateShaderInputs(e),this.pipeline=this._updatePipeline()}draw(e){var s;if(this._drawBlockedReason&&!this._pipelineNeedsUpdate)return S.info(Pe,`>>> DRAWING ABORTED ${this.id}: ${this._drawBlockedReason}`)(),!1;const t=this._areBindingsLoading();if(t)return S.info(Pe,`>>> DRAWING ABORTED ${this.id}: ${t} not loaded`)(),!1;this._syncAttachmentFormats(e);try{e.pushDebugGroup(`${this}.predraw(${e})`),this.device.type==="webgpu"?(this.updateShaderInputs(),(s=this.material)==null||s.updateShaderInputs(),this._syncDynamicBuffers(),this.pipeline=this._updatePipeline()):this.predraw(this.device.commandEncoder)}finally{e.popDebugGroup()}let i,r=this.pipeline.isErrored;try{if(e.pushDebugGroup(`${this}.draw(${e})`),this._logDrawCallStart(),this.pipeline=this._updatePipeline(),r=this.pipeline.isErrored,r)S.info(Pe,`>>> DRAWING ABORTED ${this.id}: ${Ss}`)(),i=!1;else{const o=this.vertexArray.getDrawValidationError();if(o)S.info(Pe,`>>> DRAWING ABORTED ${this.id}: ${o}`)(),this._drawBlockedReason=o,i=!1;else{const a=this._getCurrentShaderLayout(),c=this._getBindings(a),l=this._getBindGroups(a,c),{indexBuffer:u}=this.vertexArray,f=u?this.indexCount??(this._vertexCountSet?this.vertexCount:u.byteLength/(u.indexType==="uint32"?4:2)):void 0;e.setPipeline(this.pipeline),e.setBindings(l,{_bindGroupCacheKeys:this._getBindGroupCacheKeys()}),e.setVertexArray(this.vertexArray),i=this.isInstanced===!0&&this.instanceCount===0?!0:e.draw({isInstanced:this.isInstanced,vertexCount:this.vertexCount,instanceCount:this.isInstanced?this.instanceCount:void 0,indexCount:f,firstVertex:this.firstVertex,firstIndex:this.firstIndex,transformFeedback:this.transformFeedback||void 0,uniforms:this.props.uniforms,parameters:this.parameters,topology:this.topology})}}}finally{e.popDebugGroup(),this._logDrawCallEnd()}return this._logFramebuffer(e),i?(this._lastDrawTimestamp=this.device.timestamp,this._needsRedraw=!1):r?(this._needsRedraw=Ss,this._drawBlockedReason=Ss):this._drawBlockedReason?this._needsRedraw=this._drawBlockedReason:this._needsRedraw="waiting for resource initialization",i}setGeometry(e){var i;(i=this._gpuGeometry)==null||i.destroy();const t=e&&a2(this.device,e);if(t){this.setTopology(t.topology||"triangle-list");const r=new Es(this.bufferLayout);this.bufferLayout=r.mergeBufferLayouts(t.bufferLayout,this.bufferLayout),this.vertexArray&&this._setGeometryAttributes(t)}this._gpuGeometry=t}setTopology(e){e!==this.topology&&(this.topology=e,this._setPipelineNeedsUpdate("topology"))}setBufferLayout(e){const t=new Es(this.bufferLayout),i=this._gpuGeometry?t.mergeBufferLayouts(e,this._gpuGeometry.bufferLayout):e;vn(i,this.bufferLayout,-1)||(this.bufferLayout=i,this._setPipelineNeedsUpdate("bufferLayout"),this.pipeline=this._updatePipeline(),this.vertexArray=this.device.createVertexArray({shaderLayout:this.pipeline.shaderLayout,bufferLayout:this.pipeline.bufferLayout}),this._gpuGeometry&&this._setGeometryAttributes(this._gpuGeometry))}setParameters(e){vn(e,this.parameters,2)||(this.parameters=e,this.device.type==="webgl"?this.setNeedsRedraw("parameters"):this._setPipelineNeedsUpdate("parameters"))}setInstanceCount(e){this.instanceCount=e,this.isInstanced===void 0&&e>0&&(this.isInstanced=!0),this.setNeedsRedraw("instanceCount")}setVertexCount(e){this.vertexCount=e,this._vertexCountSet=!0,this.setNeedsRedraw("vertexCount")}setIndexCount(e){this.indexCount=e,this.setNeedsRedraw("indexCount")}setDrawOffsets({firstVertex:e,firstIndex:t}){this.firstVertex=e,this.firstIndex=t,this.setNeedsRedraw("drawOffsets")}setShaderInputs(e){var t;this.shaderInputs=e,this._uniformStore=new Zf(this.device,this.shaderInputs.modules);for(const[i,r]of Object.entries(this.shaderInputs.modules))if(qa(r)&&!((t=this.material)!=null&&t.ownsModule(i))){const s=this._uniformStore.getManagedUniformBuffer(i);this.bindings[`${i}Uniforms`]=s}this.setNeedsRedraw("shaderInputs")}setMaterial(e){this.material=e,this.setNeedsRedraw("material")}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e),this.setBindings(this._getNonMaterialBindings(this.shaderInputs.getBindingValues())),this.setNeedsRedraw("shaderInputs")}setBindings(e){Object.assign(this.bindings,e),this.setNeedsRedraw("bindings")}setTransformFeedback(e){this.transformFeedback=e,this.setNeedsRedraw("transformFeedback")}setIndexBuffer(e){const t=e instanceof Le?e.buffer:e;this.indexBuffer=t,this._dynamicIndexBufferSource=e instanceof Le?{source:e,generation:e.generation}:null,this.vertexArray.setIndexBuffer(t),this.setNeedsRedraw("indexBuffer")}setAttributes(e,t){this._drawBlockedReason=!1;const i=(t==null?void 0:t.disableWarnings)??this.props.disableWarnings;e.indices&&S.warn(`Model:${this.id} setAttributes() - indexBuffer should be set using setIndexBuffer()`)(),this.bufferLayout=_2(this.pipeline.shaderLayout,this.bufferLayout);const r=new Es(this.bufferLayout);for(const[s,o]of Object.entries(e)){const a=o instanceof Le?o.buffer:o,c=r.getBufferLayout(s);if(!c){i||S.warn(`Model(${this.id}): Missing layout for buffer "${s}".`)();continue}const l=r.getAttributeNamesForBuffer(c);let u=!1;for(const f of l){const d=this._attributeInfos[f];if(d){const g=this.device.type==="webgpu"?this.vertexArray.getBufferSlot(d.bufferName):d.location;if(g===null){i||S.warn(`Model(${this.id}): Missing vertex array slot for buffer "${d.bufferName}".`)();continue}this.vertexArray.setBuffer(g,a),o instanceof Le?this._dynamicAttributeBufferSources[g]={source:o,generation:o.generation}:delete this._dynamicAttributeBufferSources[g],u=!0}}!u&&!i&&S.warn(`Model(${this.id}): Ignoring buffer "${a.id}" for unknown attribute "${s}"`)()}this.setNeedsRedraw("attributes")}setConstantAttributes(e,t){for(const[i,r]of Object.entries(e)){const s=this._attributeInfos[i];s?this.vertexArray.setConstantWebGL(s.location,r):((t==null?void 0:t.disableWarnings)??this.props.disableWarnings)||S.warn(`Model "${this.id}: Ignoring constant supplied for unknown attribute "${i}"`)()}this.setNeedsRedraw("constants")}_areBindingsLoading(){var e;for(const t of Object.values(this.bindings))if(Bi(t)&&!t.isReady)return t.id;for(const t of Object.values(((e=this.material)==null?void 0:e.bindings)||{}))if(Bi(t)&&!t.isReady)return t.id;return!1}_getBindings(e=this._getCurrentShaderLayout()){const t={};for(const[i,r]of Object.entries(this.bindings)){const s=k2(i,r,e);s&&(t[i]=s)}return t}_getBindGroups(e=this._getCurrentShaderLayout(),t=this._getBindings(e)){const i=e.bindings.length?Ea(e,t):{0:t};if(!this.material)return i;for(const[r,s]of Object.entries(this.material.getBindingsByGroup(e))){const o=Number(r);i[o]={...i[o]||{},...s}}return i}_getBindGroupCacheKeys(){var t;const e=(t=this.material)==null?void 0:t.getBindGroupCacheKey(3);return e?{3:e}:{}}_getBindingsUpdateTimestamp(){var t;let e=0;this._dynamicIndexBufferSource&&(e=Math.max(e,this._dynamicIndexBufferSource.source.updateTimestamp));for(const i of Object.values(this._dynamicAttributeBufferSources))e=Math.max(e,i.source.updateTimestamp);for(const i of Object.values(this.bindings))i instanceof qi?e=Math.max(e,i.texture.updateTimestamp):i instanceof k||i instanceof K||i instanceof bo||i instanceof Le?e=Math.max(e,i.updateTimestamp):Bi(i)?e=i.isReady?Math.max(e,i.updateTimestamp):1/0:Uh(i)&&(e=Math.max(e,(i.buffer instanceof Le,i.buffer.updateTimestamp)));return Math.max(e,((t=this.material)==null?void 0:t.getBindingsUpdateTimestamp())||0)}_setGeometryAttributes(e){const t={...e.attributes};for(const[i]of Object.entries(t))!this.pipeline.shaderLayout.attributes.find(r=>r.name===i)&&i!=="positions"&&delete t[i];this.vertexCount=e.vertexCount,this._vertexCountSet=!0,this.setIndexBuffer(e.indices||null),this.setAttributes(e.attributes,{disableWarnings:!0}),this.setAttributes(t,{disableWarnings:this.props.disableWarnings}),this.setNeedsRedraw("geometry attributes")}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate||(this._pipelineNeedsUpdate=e),this._drawBlockedReason=!1,this.setNeedsRedraw(e)}_updatePipeline(){if(this._pipelineNeedsUpdate){let e=null,t=null;this.pipeline&&(S.log(1,`Model ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),e=this.pipeline.vs,t=this.pipeline.fs),this._pipelineNeedsUpdate=!1;const i=this.shaderFactory.createShader({id:`${this.id}-vertex`,stage:"vertex",source:this.source||this.vs,debugShaders:this.props.debugShaders});let r=null;this.source?r=i:this.fs&&(r=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:"fragment",source:this.source||this.fs,debugShaders:this.props.debugShaders})),this.pipeline=this.pipelineFactory.createRenderPipeline({...this.props,bindings:void 0,bufferLayout:this.bufferLayout,colorAttachmentFormats:this._colorAttachmentFormats,depthStencilAttachmentFormat:this._depthStencilAttachmentFormat,topology:this.topology,parameters:this.parameters,bindGroups:void 0,vs:i,fs:r}),this._attributeInfos=Kf(this.pipeline.shaderLayout,this.bufferLayout),e&&this.shaderFactory.release(e),t&&t!==e&&this.shaderFactory.release(t)}return this.pipeline}_logDrawCallStart(){const e=S.level>3?0:R2;S.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,S.group(Pe,`>>> DRAWING MODEL ${this.id}`,{collapsed:S.level<=2})())}_logDrawCallEnd(){if(this._logOpen){const e=u2(this.pipeline.shaderLayout,this.id);S.table(Pe,e)();const t=this.shaderInputs.getDebugTable();S.table(Pe,t)();const i=this._getAttributeDebugTable();S.table(Pe,this._attributeInfos)(),S.table(Pe,i)(),S.groupEnd(Pe)(),this._logOpen=!1}}_logFramebuffer(e){const t=this.device.props.debugFramebuffers;if(this._drawCount++,!t)return;const i=e.props.framebuffer;f2(e,i,{id:(i==null?void 0:i.id)||`${this.id}-framebuffer`,minimap:!0})}_getAttributeDebugTable(){const e={};for(const[t,i]of Object.entries(this._attributeInfos)){const r=this.vertexArray.attributes[i.location];e[i.location]={name:t,type:i.shaderType,values:r?this._getBufferOrConstantValues(r,i.bufferDataType):"null"}}if(this.vertexArray.indexBuffer){const{indexBuffer:t}=this.vertexArray,i=t.indexType==="uint32"?new Uint32Array(t.debugData):new Uint16Array(t.debugData);e.indices={name:"indices",type:t.indexType,values:i.toString()}}return e}_getBufferOrConstantValues(e,t){const i=Oe.getTypedArrayConstructor(t);return(e instanceof k?new i(e.debugData):e).toString()}_getNonMaterialBindings(e){if(!this.material)return e;const t={};for(const[i,r]of Object.entries(e))this.material.ownsBinding(i)||(t[i]=r);return t}_getCurrentShaderLayout(){var e;return((e=this.pipeline)==null?void 0:e.shaderLayout)||this.props.shaderLayout||{bindings:[]}}_syncDynamicBuffers(){if(this._dynamicIndexBufferSource&&this._dynamicIndexBufferSource.generation!==this._dynamicIndexBufferSource.source.generation){const e=this._dynamicIndexBufferSource.source.buffer;this.indexBuffer=e,this.vertexArray.setIndexBuffer(e),this._dynamicIndexBufferSource.generation=this._dynamicIndexBufferSource.source.generation,this.setNeedsRedraw("dynamic index buffer")}for(const[e,t]of Object.entries(this._dynamicAttributeBufferSources))t.generation!==t.source.generation&&(this.vertexArray.setBuffer(Number(e),t.source.buffer),t.generation=t.source.generation,this.setNeedsRedraw("dynamic attribute buffer"))}_syncAttachmentFormats(e){var o,a,c;if(this.device.type!=="webgpu")return;const t=e.framebuffer||e.props.framebuffer,i=e.props,r=i.colorAttachmentFormats??((o=t==null?void 0:t.colorAttachments)==null?void 0:o.map(l=>{var u;return D2((u=l==null?void 0:l.texture)==null?void 0:u.format)})),s=i.depthStencilAttachmentFormat===!1?void 0:i.depthStencilAttachmentFormat??F2((c=(a=t==null?void 0:t.depthStencilAttachment)==null?void 0:a.texture)==null?void 0:c.format);(!vn(this._colorAttachmentFormats,r,1)||this._depthStencilAttachmentFormat!==s)&&(this._colorAttachmentFormats=r,this._depthStencilAttachmentFormat=s,this._setPipelineNeedsUpdate("attachment formats"))}};h(In,"defaultProps",{...We.defaultProps,source:void 0,vs:null,fs:null,id:"unnamed",handle:void 0,userData:{},defines:{},modules:[],plugins:[],geometry:null,indexBuffer:null,indexCount:void 0,firstVertex:0,firstIndex:0,attributes:{},constantAttributes:{},bindings:{},uniforms:{},varyings:[],isInstanced:void 0,instanceCount:0,vertexCount:0,shaderInputs:void 0,material:void 0,pipelineFactory:void 0,shaderFactory:void 0,transformFeedback:void 0,shaderAssembler:Ke.getDefaultShaderAssembler("glsl"),debugShaders:void 0,disableWarnings:void 0});let Gn=In;function Ps(n,e){return n.shaderLanguage!==void 0&&n.shaderLanguage!==e?!1:e==="glsl"?"assembleGLSLShaderPair"in n&&typeof n.assembleGLSLShaderPair=="function":"assembleWGSLShader"in n&&typeof n.assembleWGSLShader=="function"}function O2(n,e){return!n||Object.keys(e).length===0?n:{...n,attributes:n.attributes.map(t=>{const i=t.name.startsWith("_luma_")?t.name.slice(6):null;return i&&e[i]?{...t,name:i}:t})}}function k2(n,e,t){if(Bi(e)){const i=I2(t,n,{fallbackGroup:0});return i?e.resolveTextureBinding(i):null}return e instanceof Le?e.buffer:Uh(e)?C2(e):e}function D2(n){return n&&!zh(n)?n:null}function F2(n){return n&&zh(n)?n:void 0}function zh(n){return B2.includes(n)}function N2(n){return{type:n.type,shaderLanguage:n.info.shadingLanguage,shaderLanguageVersion:n.info.shadingLanguageVersion,gpu:n.info.gpu,limits:n.limits,features:n.features}}const $2=35980,U2=35981,Rn=class Rn{constructor(e,t=Rn.defaultProps){h(this,"device");h(this,"model");h(this,"transformFeedback");if(!Rn.isSupported(e))throw new Error("BufferTransform not yet implemented on WebGPU");this.device=e,this.model=new Gn(this.device,{id:t.id||"buffer-transform-model",fs:t.fs||Aw(),topology:t.topology||"point-list",varyings:t.outputs||t.varyings,...t,bufferMode:t.bufferMode||(t.feedbackBufferMode==="interleaved"?$2:U2)}),this.transformFeedback=this.device.createTransformFeedback({layout:this.model.pipeline.shaderLayout,buffers:t.feedbackBuffers}),this.model.setTransformFeedback(this.transformFeedback)}static isSupported(e){var t;return((t=e==null?void 0:e.info)==null?void 0:t.type)==="webgl"}destroy(){this.model&&this.model.destroy()}delete(){this.destroy()}run(e){e!=null&&e.inputBuffers&&this.model.setAttributes(e.inputBuffers),e!=null&&e.outputBuffers&&this.transformFeedback.setBuffers(e.outputBuffers);const t=this.device.beginRenderPass({discard:!0,...e});this.model.draw(t),t.end()}getBuffer(e){return this.transformFeedback.getBuffer(e)}readAsync(e){const t=this.getBuffer(e);if(!t)throw new Error("BufferTransform#getBuffer");if(t instanceof k)return t.readAsync();const{buffer:i,byteOffset:r=0,byteLength:s=i.byteLength}=t;return i.readAsync(r,s)}};h(Rn,"defaultProps",{...Gn.defaultProps,feedbackBufferMode:"separate",outputs:void 0,feedbackBuffers:void 0});let Vn=Rn;const Ts=2,z2=1e4,Ir=class Ir{constructor(e,t){h(this,"device");h(this,"id");h(this,"pipelineFactory");h(this,"shaderFactory");h(this,"userData",{});h(this,"bindings",{});h(this,"pipeline");h(this,"source");h(this,"shader");h(this,"shaderInputs");h(this,"_uniformStore");h(this,"_pipelineNeedsUpdate","newly created");h(this,"_getModuleUniforms");h(this,"props");h(this,"_destroyed",!1);h(this,"_lastLogTime",0);h(this,"_logOpen",!1);h(this,"_drawCount",0);var p,m;if(e.type!=="webgpu")throw new Error("Computation is only supported in WebGPU");this.props={...Ir.defaultProps,...t},t=this.props,this.id=t.id||ti("model"),this.device=e,Object.assign(this.userData,t.userData);const i=G2(e),r=Qf(this.props.plugins,i.shaderLanguage);if(Object.keys(r.vertexInputs).length>0||Object.keys(r.varyings).length>0)throw new Error("Computation does not support ShaderPlugin vertex inputs or varyings");const s=Jf(this.props.modules,r.modules),o=Object.fromEntries(s.map(_=>[_.name,_]));this.shaderInputs=t.shaderInputs||new $h(o),t.shaderInputs&&r.modules.length>0&&this.shaderInputs.addModules(r.modules),this.setShaderInputs(this.shaderInputs);const a=Nh(this.props.modules,(p=this.shaderInputs)==null?void 0:p.getModules()),c={...r.defines,...this.props.defines};this.props.shaderLayout=lr(this.props.shaderLayout,a)||null,this.pipelineFactory=t.pipelineFactory||Ki.getDefaultPipelineFactory(this.device),this.shaderFactory=t.shaderFactory||Qi.getDefaultShaderFactory(this.device);const l=this.props.shaderAssembler;On(l instanceof Ht);const{source:u,getUniforms:f,shaderLayout:d}=l.assembleWGSLShader({platformInfo:i,...this.props,modules:a,defines:c,scanVertexAttributes:!1,pluginInjections:r.injections});this.source=u,this._getModuleUniforms=f;const g=d??((m=e.getShaderLayout)==null?void 0:m.call(e,this.source,{scanVertexAttributes:!1}));this.props.shaderLayout=lr(this.props.shaderLayout||g||null,a)||null,this.pipeline=this._updatePipeline(),t.bindings&&this.setBindings(t.bindings)}destroy(){this._destroyed||(this.pipelineFactory.release(this.pipeline),this.shaderFactory.release(this.shader),this._uniformStore.destroy(),this._destroyed=!0)}predraw(e){this.updateShaderInputs(e)}dispatch(e,t,i,r){try{this._logDrawCallStart(),this._setPipeline(e),e.dispatch(t,i,r)}finally{this._logDrawCallEnd()}}dispatchIndirect(e,t,i=0){try{this._logDrawCallStart(),this._setPipeline(e),e.dispatchIndirect(t,i)}finally{this._logDrawCallEnd()}}_setPipeline(e){this.pipeline=this._updatePipeline(),this.pipeline.setBindings(this.bindings),e.setPipeline(this.pipeline),e.setBindings({})}setVertexCount(e){}setInstanceCount(e){}setShaderInputs(e){this.shaderInputs=e,this._uniformStore=new Zf(this.device,this.shaderInputs.modules);for(const[t,i]of Object.entries(this.shaderInputs.modules))if(qa(i)){const r=this._uniformStore.getManagedUniformBuffer(t);this.bindings[`${t}Uniforms`]=r}}setShaderModuleProps(e){const t=this._getModuleUniforms(e),i=Object.keys(t).filter(r=>{const s=t[r];return!vf(s)&&typeof s!="number"&&typeof s!="boolean"});for(const r of i)t[r],delete t[r]}updateShaderInputs(e){this._uniformStore.setUniforms(this.shaderInputs.getUniformValues(),e)}setBindings(e){Object.assign(this.bindings,e)}_setPipelineNeedsUpdate(e){this._pipelineNeedsUpdate=this._pipelineNeedsUpdate||e}_updatePipeline(){if(this._pipelineNeedsUpdate){let e=null;this.pipeline&&(S.log(1,`Model ${this.id}: Recreating pipeline because "${this._pipelineNeedsUpdate}".`)(),e=this.shader),this._pipelineNeedsUpdate=!1,this.shader=this.shaderFactory.createShader({id:`${this.id}-fragment`,stage:"compute",source:this.source,debugShaders:this.props.debugShaders}),this.pipeline=this.pipelineFactory.createComputePipeline({...this.props,shader:this.shader}),e&&this.shaderFactory.release(e)}return this.pipeline}_logDrawCallStart(){const e=S.level>3?0:z2;S.level<2||Date.now()-this._lastLogTime<e||(this._lastLogTime=Date.now(),this._logOpen=!0,S.group(Ts,`>>> DRAWING MODEL ${this.id}`,{collapsed:S.level<=2})())}_logDrawCallEnd(){if(this._logOpen){const e=this.shaderInputs.getDebugTable();S.table(Ts,e)(),S.groupEnd(Ts)(),this._logOpen=!1}}_getBufferOrConstantValues(e,t){const i=Oe.getTypedArrayConstructor(t);return(e instanceof k?new i(e.debugData):e).toString()}};h(Ir,"defaultProps",{...kn.defaultProps,id:"unnamed",handle:void 0,userData:{},source:"",modules:[],defines:{},plugins:[],bindings:void 0,shaderInputs:void 0,pipelineFactory:void 0,shaderFactory:void 0,shaderAssembler:Ke.getDefaultShaderAssembler("wgsl"),debugShaders:void 0});let _t=Ir;function G2(n){return{type:n.type,shaderLanguage:n.info.shadingLanguage,shaderLanguageVersion:n.info.shadingLanguageVersion,gpu:n.info.gpu,limits:n.limits,features:n.features}}const V2={blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"zero",blendAlphaOperation:"add",blendAlphaSrcFactor:"constant",blendAlphaDstFactor:"zero"};class Gh extends Ha{constructor(){super(...arguments),this._colorEncoderState=null}render(e){return"pickingFBO"in e?this._drawPickingBuffer(e):{decodePickingColor:null,stats:super._render(e)}}_drawPickingBuffer({layers:e,layerFilter:t,views:i,viewports:r,onViewportActive:s,pickingFBO:o,deviceRect:{x:a,y:c,width:l,height:u},cullRect:f,effects:d,pass:g="picking",pickZ:p,canvasContext:m,shaderModuleProps:_,clearColor:w}){this.pickZ=p;const b=this._resetColorEncoder(p),y=[a,c,l,u],v=super._render({target:o,layers:e,layerFilter:t,views:i,viewports:r,onViewportActive:s,cullRect:f,effects:d==null?void 0:d.filter(E=>E.useInPicking),pass:g,canvasContext:m,isPicking:!0,shaderModuleProps:_,clearColor:w??[0,0,0,0],colorMask:15,scissorRect:y});return this._colorEncoderState=null,{decodePickingColor:b&&j2.bind(null,b),stats:v}}shouldDrawLayer(e){const{pickable:t,operation:i}=e.props;return t&&i.includes("draw")||i.includes("terrain")||i.includes("mask")}getShaderModuleProps(e,t,i){var r;return{picking:{isActive:1,isAttribute:this.pickZ,disabledPickingIndices:(r=e.internalState)==null?void 0:r.disabledPickingIndices},lighting:{enabled:!1}}}getLayerParameters(e,t,i){var a;const r={...e.props.parameters},{pickable:s,operation:o}=e.props;return this._colorEncoderState?s&&o.includes("draw")?(Object.assign(r,V2),r.blend=!0,this.device.type==="webgpu"?r.blendConstant=Yl(this._colorEncoderState,e,i):r.blendColor=Yl(this._colorEncoderState,e,i),o.includes("terrain")&&((a=e.state)!=null&&a._hasPickingCover)&&(r.blendAlphaSrcFactor="one")):o.includes("terrain")&&(r.blend=!1):r.blend=!1,r}_resetColorEncoder(e){return this._colorEncoderState=e?null:{byLayer:new Map,byAlpha:[]},this._colorEncoderState}}function Yl(n,e,t){const{byLayer:i,byAlpha:r}=n;let s,o=i.get(e);return o?(o.viewports.push(t),s=o.a):(s=i.size+1,s<=255?(o={a:s,layer:e,viewports:[t]},i.set(e,o),r[s]=o):(F.warn("Too many pickable layers, only picking the first 255")(),s=0)),[0,0,0,s/255]}function j2(n,e){const t=n.byAlpha[e[3]];return t&&{pickedLayer:t.layer,pickedViewports:t.viewports,pickedObjectIndex:t.layer.decodePickingColor(e)}}const Rt={NO_STATE:"Awaiting state",MATCHED:"Matched. State transferred from previous layer",INITIALIZED:"Initialized",AWAITING_GC:"Discarded. Awaiting garbage collection",AWAITING_FINALIZATION:"No longer matched. Awaiting garbage collection",FINALIZED:"Finalized! Awaiting garbage collection"},ur=Symbol.for("component"),ut=Symbol.for("propTypes"),As=Symbol.for("deprecatedProps"),Ut=Symbol.for("asyncPropDefaults"),bt=Symbol.for("asyncPropOriginal"),He=Symbol.for("asyncPropResolved");function jn(n,e=()=>!0){return Array.isArray(n)?Vh(n,e,[]):e(n)?[n]:[]}function Vh(n,e,t){let i=-1;for(;++i<n.length;){const r=n[i];Array.isArray(r)?Vh(r,e,t):e(r)&&t.push(r)}return t}function W2({target:n,source:e,start:t=0,count:i=1}){const r=e.length,s=i*r;let o=0;for(let a=t;o<r;o++)n[a++]=e[o];for(;o<s;)o<s-o?(n.copyWithin(t+o,t,t+o),o*=2):(n.copyWithin(t+o,t,t+s-o),o=s);return n}class H2{constructor(e,t,i){this._loadCount=0,this._subscribers=new Set,this.id=e,this.context=i,this.setData(t)}subscribe(e){this._subscribers.add(e)}unsubscribe(e){this._subscribers.delete(e)}inUse(){return this._subscribers.size>0}delete(){}getData(){return this.isLoaded?this._error?Promise.reject(this._error):this._content:this._loader.then(()=>this.getData())}setData(e,t){if(e===this._data&&!t)return;this._data=e;const i=++this._loadCount;let r=e;typeof e=="string"&&(r=ro(e)),r instanceof Promise?(this.isLoaded=!1,this._loader=r.then(s=>{this._loadCount===i&&(this.isLoaded=!0,this._error=void 0,this._content=s)}).catch(s=>{this._loadCount===i&&(this.isLoaded=!0,this._error=s||!0)})):(this.isLoaded=!0,this._error=void 0,this._content=e);for(const s of this._subscribers)s.onChange(this.getData())}}class Y2{constructor(e){var t;this.protocol=e.protocol||"resource://",this._context={device:e.device,gl:(t=e.device)==null?void 0:t.gl,resourceManager:this},this._resources={},this._consumers={},this._pruneRequest=null}contains(e){return e.startsWith(this.protocol)?!0:e in this._resources}add({resourceId:e,data:t,forceUpdate:i=!1,persistent:r=!0}){let s=this._resources[e];s?s.setData(t,i):(s=new H2(e,t,this._context),this._resources[e]=s),s.persistent=r}remove(e){const t=this._resources[e];t&&(t.delete(),delete this._resources[e])}unsubscribe({consumerId:e}){const t=this._consumers[e];if(t){for(const i in t){const r=t[i],s=this._resources[r.resourceId];s&&s.unsubscribe(r)}delete this._consumers[e],this.prune()}}subscribe({resourceId:e,onChange:t,consumerId:i,requestId:r="default"}){const{_resources:s,protocol:o}=this;e.startsWith(o)&&(e=e.replace(o,""),s[e]||this.add({resourceId:e,data:null,persistent:!1}));const a=s[e];if(this._track(i,r,a,t),a)return a.getData()}prune(){this._pruneRequest||(this._pruneRequest=setTimeout(()=>this._prune(),0))}finalize(){for(const e in this._resources)this._resources[e].delete()}_track(e,t,i,r){const s=this._consumers,o=s[e]=s[e]||{};let a=o[t];const c=a&&a.resourceId&&this._resources[a.resourceId];c&&(c.unsubscribe(a),this.prune()),i&&(a?(a.onChange=r,a.resourceId=i.id):a={onChange:r,resourceId:i.id},o[t]=a,i.subscribe(a))}_prune(){this._pruneRequest=null;for(const e of Object.keys(this._resources)){const t=this._resources[e];!t.persistent&&!t.inUse()&&(t.delete(),delete this._resources[e])}}}const q2="layerManager.setLayers",X2="layerManager.activateViewport";class Z2{constructor(e,t){var a;this._lastRenderedLayers=[],this._needsRedraw=!1,this._needsUpdate=!1,this._nextLayers=null,this._debug=!1,this._defaultShaderModulesChanged=!1,this.activateViewport=c=>{ie(X2,this,c),c&&(this.context.viewport=c)};const{deck:i,stats:r,viewport:s,timeline:o}=t||{};this.layers=[],this.resourceManager=new Y2({device:e,protocol:"deck://"}),this.context={mousePosition:null,userData:{},layerManager:this,device:e,gl:e==null?void 0:e.gl,deck:i,shaderAssembler:SE(((a=e==null?void 0:e.info)==null?void 0:a.shadingLanguage)||"glsl"),defaultShaderModules:[av],renderPass:void 0,stats:r||new Rr({id:"deck.gl"}),viewport:s||new nn({id:"DEFAULT-INITIAL-VIEWPORT"}),timeline:o||new Fh,resourceManager:this.resourceManager,onError:void 0},Object.seal(this)}finalize(){this.resourceManager.finalize();for(const e of this.layers)this._finalizeLayer(e)}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;e.clearRedrawFlags&&(this._needsRedraw=!1);for(const i of this.layers){const r=i.getNeedsRedraw(e);t=t||r}return t}needsUpdate(){return this._nextLayers&&this._nextLayers!==this._lastRenderedLayers?"layers changed":this._defaultShaderModulesChanged?"shader modules changed":this._needsUpdate}setNeedsRedraw(e){this._needsRedraw=this._needsRedraw||e}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e}getLayers({layerIds:e}={}){return e?this.layers.filter(t=>e.find(i=>t.id.indexOf(i)===0)):this.layers}setProps(e){"debug"in e&&(this._debug=e.debug),"userData"in e&&(this.context.userData=e.userData),"layers"in e&&(this._nextLayers=e.layers),"onError"in e&&(this.context.onError=e.onError)}setLayers(e,t){ie(q2,this,t,e),this._lastRenderedLayers=e;const i=jn(e,Boolean);for(const r of i)r.context=this.context;this._updateLayers(this.layers,i)}updateLayers(){const e=this.needsUpdate();e&&(this.setNeedsRedraw(`updating layers: ${e}`),this.setLayers(this._nextLayers||this._lastRenderedLayers,e)),this._nextLayers=null}addDefaultShaderModule(e){const{defaultShaderModules:t}=this.context;t.find(i=>i.name===e.name)||(t.push(e),this._defaultShaderModulesChanged=!0)}removeDefaultShaderModule(e){const{defaultShaderModules:t}=this.context,i=t.findIndex(r=>r.name===e.name);i>=0&&(t.splice(i,1),this._defaultShaderModulesChanged=!0)}_handleError(e,t,i){i.raiseError(t,`${e} of ${i}`)}_updateLayers(e,t){const i={};for(const o of e)i[o.id]?F.warn(`Multiple old layers with same id ${o.id}`)():i[o.id]=o;if(this._defaultShaderModulesChanged){for(const o of e)o.setNeedsUpdate(),o.setChangeFlags({extensionsChanged:!0});this._defaultShaderModulesChanged=!1}const r=[];this._updateSublayersRecursively(t,i,r),this._finalizeOldLayers(i);let s=!1;for(const o of r)if(o.hasUniformTransition()){s=`Uniform transition in ${o}`;break}this._needsUpdate=s,this.layers=r}_updateSublayersRecursively(e,t,i){for(const r of e){r.context=this.context;const s=t[r.id];s===null&&F.warn(`Multiple new layers with same id ${r.id}`)(),t[r.id]=null;let o=null;try{this._debug&&s!==r&&r.validateProps(),s?(this._transferLayerState(s,r),this._updateLayer(r)):this._initializeLayer(r),i.push(r),o=r.isComposite?r.getSubLayers():null}catch(a){this._handleError("matching",a,r)}o&&this._updateSublayersRecursively(o,t,i)}}_finalizeOldLayers(e){for(const t in e){const i=e[t];i&&this._finalizeLayer(i)}}_initializeLayer(e){try{e._initialize(),e.lifecycle=Rt.INITIALIZED}catch(t){this._handleError("initialization",t,e)}}_transferLayerState(e,t){t._transferState(e),t.lifecycle=Rt.MATCHED,t!==e&&(e.lifecycle=Rt.AWAITING_GC)}_updateLayer(e){try{e._update()}catch(t){this._handleError("update",t,e)}}_finalizeLayer(e){this._needsRedraw=this._needsRedraw||`finalized ${e}`,e.lifecycle=Rt.AWAITING_FINALIZATION;try{e._finalize(),e.lifecycle=Rt.FINALIZED}catch(t){this._handleError("finalization",t,e)}}}function se(n,e,t){if(n===e)return!0;if(!t||!n||!e)return!1;if(Array.isArray(n)){if(!Array.isArray(e)||n.length!==e.length)return!1;for(let i=0;i<n.length;i++)if(!se(n[i],e[i],t-1))return!1;return!0}if(Array.isArray(e))return!1;if(typeof n=="object"&&typeof e=="object"){const i=Object.keys(n),r=Object.keys(e);if(i.length!==r.length)return!1;for(const s of i)if(!e.hasOwnProperty(s)||!se(n[s],e[s],t-1))return!1;return!0}return!1}const zt="default-canvas";class K2{constructor(e){this.views=[],this.width=100,this.height=100,this.viewState={},this.controllers={},this.timeline=e.timeline,this._viewports=[],this._viewportMap={},this._isUpdating=!1,this._needsRedraw="First render",this._needsUpdate="Initialize",this._eventManager=e.eventManager,this._eventManagers=e.eventManagers||{},this._viewEventManagers={},this._eventCallbacks={onViewStateChange:e.onViewStateChange,onInteractionStateChange:e.onInteractionStateChange},this._pickPosition=e.pickPosition,this._getCanvasContext=e.getCanvasContext,Object.seal(this),this.setProps(e)}finalize(){for(const e in this.controllers){const t=this.controllers[e];t&&t.finalize()}this.controllers={}}needsRedraw(e={clearRedrawFlags:!1}){const t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e,this._needsRedraw=this._needsRedraw||e}updateViewStates(){for(const e in this.controllers){const t=this.controllers[e];t&&t.updateTransition()}}getViewports(e){return e?this._viewports.filter(t=>{const i=!e.canvasId||this.getCanvasId(t.id)===e.canvasId,r=!("x"in e)||t.containsPixel(e);return i&&r}):this._viewports}getViews(){const e={};return this.views.forEach(t=>{e[t.id]=t}),e}getView(e){return this.views.find(t=>t.id===e)}getViewState(e){const t=typeof e=="string"?this.getView(e):e,i=t&&this.viewState[t.getViewStateId()]||this.viewState;return t?t.filterViewState(i):i}getViewport(e){return this._viewportMap[e]}getCanvasId(e){var i;const t=typeof e=="string"?this.getView(e):e;return t?((i=this._viewEventManagers[t.id])==null?void 0:i.canvasId)||this._getCanvasIdFromView(t):void 0}unproject(e,t){const i=this.getViewports(),r={x:e[0],y:e[1]};for(let s=i.length-1;s>=0;--s){const o=i[s];if(o.containsPixel(r)){const a=e.slice();return a[0]-=o.x,a[1]-=o.y,o.unproject(a,t)}}return null}setProps(e){e.views&&this._setViews(e.views),e.viewState&&this._setViewState(e.viewState),("width"in e||"height"in e)&&this._setSize(e.width,e.height),"pickPosition"in e&&(this._pickPosition=e.pickPosition),"eventManagers"in e&&this._setEventManagers(e.eventManagers||{}),this._isUpdating||this._update()}_update(){this._isUpdating=!0;try{this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports()),this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports())}finally{this._isUpdating=!1}}_hasViewState(e){const t=e.props.viewState;if(t&&typeof t=="object"&&!t.id||this.viewState[e.getViewStateId()])return!0;const i=Object.values(this.viewState);return i.length===0||i.some(r=>!r||typeof r!="object"||Array.isArray(r))}_setSize(e,t){(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,this.setNeedsUpdate("Size changed"))}_setViews(e){if(e=jn(e,Boolean),this._diffViews(e,this.views)){const i=new Set;for(const r of e)i.has(r.id)&&F.warn(`Multiple views with same id ${r.id}`)(),i.add(r.id);this.setNeedsUpdate("views changed")}this.views=e}_setViewState(e){e?(!se(e,this.viewState,3)&&this.setNeedsUpdate("viewState changed"),this.viewState=e):F.warn("missing `viewState` or `initialViewState`")()}_setEventManagers(e){this._eventManagers!==e&&(this._eventManagers=e,this.setNeedsUpdate("eventManagers changed"))}_getCanvasIdFromView(e){var t,i;return e.props.canvasId||((i=(t=this._getCanvasContext)==null?void 0:t.call(this,e.id))==null?void 0:i.id)||zt}_getCanvasDimensions(e){var s;const t=(s=this._getCanvasContext)==null?void 0:s.call(this,e.id),[i,r]=(t==null?void 0:t.getCSSSize())||[this.width,this.height];return{width:i,height:r}}_getViewEventManager(e){const t=this.getCanvasId(e)||zt;return{canvasId:t,eventManager:this._eventManagers[t]||this._eventManager}}_startViewportRebuild(){const e=this.controllers,t=this._viewEventManagers;return this._viewports=[],this.controllers={},this._viewEventManagers={},{oldControllers:e,oldViewEventManagers:t}}_getReusableController(e,t,i){return e&&((t==null?void 0:t.canvasId)!==i.canvasId||(t==null?void 0:t.eventManager)!==i.eventManager)?(e.finalize(),null):e}_createController(e,t){const i=t.type;return new i({timeline:this.timeline,eventManager:this._getViewEventManager(e).eventManager,onViewStateChange:this._eventCallbacks.onViewStateChange,onStateChange:this._eventCallbacks.onInteractionStateChange,makeViewport:s=>{var o;return(o=this.getView(e.id))==null?void 0:o.makeViewport({viewState:s,...this._getCanvasDimensions(e)})},pickPosition:(s,o)=>{var a;return(a=this._pickPosition)==null?void 0:a.call(this,s,o,e.id)}})}_updateController(e,t,i,r){const s=e.controller;if(s&&i){const o={...t,...s,id:e.id,x:i.x,y:i.y,width:i.width,height:i.height};return(!r||r.constructor!==s.type)&&(r=this._createController(e,o)),r&&r.setProps(o),r}return null}_rebuildViewports(){const{views:e}=this,{oldControllers:t,oldViewEventManagers:i}=this._startViewportRebuild(),r=new Map;e.forEach((o,a)=>{r.has(o.id)||r.set(o.id,a)});let s=!1;for(let o=e.length;o--;){const a=e[o],{width:c,height:l}=this._getCanvasDimensions(a),u=this.getViewState(a),f=a.makeViewport({viewState:u,width:c,height:l});if(r.get(a.id)!==o){f&&this._viewports.unshift(f);continue}const d=this._getViewEventManager(a);this._viewEventManagers[a.id]=d;let g=this._getReusableController(t[a.id],i[a.id],d),p=!!a.controller;p&&!this._hasViewState(a)&&(p=!1),p&&!g&&(s=!0),(s||!p)&&g&&(g.finalize(),g=null),this.controllers[a.id]=p?this._updateController(a,u,f,g):null,f&&this._viewports.unshift(f)}for(const o in t){const a=t[o];a&&!this.controllers[o]&&a.finalize()}this._buildViewportMap()}_buildViewportMap(){this._viewportMap={},this._viewports.forEach(e=>{e.id&&(this._viewportMap[e.id]=this._viewportMap[e.id]||e)})}_diffViews(e,t){return e.length!==t.length?!0:e.some((i,r)=>!e[r].equals(t[r]))}}const Q2=/^(?:\d+\.?\d*|\.\d+)$/;function he(n){switch(typeof n){case"number":if(!Number.isFinite(n))throw new Error(`Could not parse position string ${n}`);return{type:"literal",value:n};case"string":try{const e=J2(n);return new eS(e).parseExpression()}catch(e){const t=e instanceof Error?e.message:String(e);throw new Error(`Could not parse position string ${n}: ${t}`)}default:throw new Error(`Could not parse position string ${n}`)}}function Wo(n,e){switch(n.type){case"literal":return n.value;case"percentage":return Math.round(n.value*e);case"binary":const t=Wo(n.left,e),i=Wo(n.right,e);return n.operator==="+"?t+i:t-i;default:throw new Error("Unknown layout expression type")}}function de(n,e){return Wo(n,e)}function J2(n){const e=[];let t=0;for(;t<n.length;){const i=n[t];if(/\s/.test(i)){t++;continue}if(i==="+"||i==="-"||i==="("||i===")"||i==="%"){e.push({type:"symbol",value:i}),t++;continue}if(ql(i)||i==="."){const r=t;let s=i===".";for(t++;t<n.length;){const a=n[t];if(ql(a)){t++;continue}if(a==="."&&!s){s=!0,t++;continue}break}const o=n.slice(r,t);if(!Q2.test(o))throw new Error("Invalid number token");e.push({type:"number",value:parseFloat(o)});continue}if(Xl(i)){const r=t;for(;t<n.length&&Xl(n[t]);)t++;const s=n.slice(r,t).toLowerCase();e.push({type:"word",value:s});continue}throw new Error("Invalid token in position string")}return e}class eS{constructor(e){this.index=0,this.tokens=e}parseExpression(){const e=this.parseBinaryExpression();if(this.index<this.tokens.length)throw new Error("Unexpected token at end of expression");return e}parseBinaryExpression(){let e=this.parseFactor(),t=this.peek();for(;tS(t);){this.index++;const i=this.parseFactor();e={type:"binary",operator:t.value,left:e,right:i},t=this.peek()}return e}parseFactor(){const e=this.peek();if(!e)throw new Error("Unexpected end of expression");if(e.type==="symbol"&&e.value==="+")return this.index++,this.parseFactor();if(e.type==="symbol"&&e.value==="-"){this.index++;const t=this.parseFactor();return{type:"binary",operator:"-",left:{type:"literal",value:0},right:t}}if(e.type==="symbol"&&e.value==="("){this.index++;const t=this.parseBinaryExpression();if(!this.consumeSymbol(")"))throw new Error("Missing closing parenthesis");return t}if(e.type==="word"&&e.value==="calc"){if(this.index++,!this.consumeSymbol("("))throw new Error("Missing opening parenthesis after calc");const t=this.parseBinaryExpression();if(!this.consumeSymbol(")"))throw new Error("Missing closing parenthesis");return t}if(e.type==="number"){this.index++;const t=e.value,i=this.peek();return i&&i.type==="symbol"&&i.value==="%"?(this.index++,{type:"percentage",value:t/100}):i&&i.type==="word"&&i.value==="px"?(this.index++,{type:"literal",value:t}):{type:"literal",value:t}}throw new Error("Unexpected token in expression")}consumeSymbol(e){const t=this.peek();return t&&t.type==="symbol"&&t.value===e?(this.index++,!0):!1}peek(){return this.tokens[this.index]||null}}function ql(n){return n>="0"&&n<="9"}function Xl(n){return n>="a"&&n<="z"||n>="A"&&n<="Z"}function tS(n){return!!(n&&n.type==="symbol"&&(n.value==="+"||n.value==="-"))}function jh(n,...e){const t=Object.assign(Object.create({id:n}),...e);return t.id===void 0&&delete t.id,t}function nS(n,e){const t={...n};for(const i in e)i!=="id"&&(Array.isArray(t[i])&&Array.isArray(e[i])?t[i]=iS(t[i],e[i]):t[i]=e[i]);return t}function iS(n,e){n=n.slice();for(let t=0;t<e.length;t++){const i=e[t];Number.isFinite(i)&&(n[t]=i)}return n}class Wh{constructor(e){const{id:t,x:i=0,y:r=0,width:s="100%",height:o="100%",padding:a=null}=e;this.id=t||this.constructor.displayName||"view";const c=Object.prototype.hasOwnProperty.call(e,"id")?e.id:void 0;this.props=jh(this.id,e,{id:c||void 0}),this._x=he(i),this._y=he(r),this._width=he(s),this._height=he(o),this._padding=a&&{left:he(a.left||0),right:he(a.right||0),top:he(a.top||0),bottom:he(a.bottom||0)},this.equals=this.equals.bind(this),Object.seal(this)}equals(e){return this===e?!0:this.constructor===e.constructor&&se({...this.props,id:this.id},{...e.props,id:e.id},2)}clone(e){const t=this.constructor;return new t({...this.props,...e})}makeViewport({width:e,height:t,viewState:i}){i=this.filterViewState(i);const r=this.getDimensions({width:e,height:t});if(!r.height||!r.width)return null;const s=this.getViewportType(i);return new s({...i,...this.props,id:this.id,...r})}getViewStateId(){const{viewState:e}=this.props;return typeof e=="string"?e:(e==null?void 0:e.id)||this.id}filterViewState(e){return this.props.viewState&&typeof this.props.viewState=="object"?this.props.viewState.id?nS(e,this.props.viewState):this.props.viewState:e}getDimensions({width:e,height:t}){const i={x:de(this._x,e),y:de(this._y,t),width:de(this._width,e),height:de(this._height,t)};return this._padding&&(i.padding={left:de(this._padding.left,e),top:de(this._padding.top,t),right:de(this._padding.right,e),bottom:de(this._padding.bottom,t)}),i}get controller(){const e=this.props.controller;return e?e===!0?{type:this.ControllerType}:typeof e=="function"?{type:e}:{type:this.ControllerType,...e}:null}}class Vr{constructor(e){this._inProgress=!1,this._handle=null,this.time=0,this.settings={duration:0},this._timeline=e}get inProgress(){return this._inProgress}start(e){var t,i;this.cancel(),this.settings=e,this._inProgress=!0,(i=(t=this.settings).onStart)==null||i.call(t,this)}end(){var e,t;this._inProgress&&(this._timeline.removeChannel(this._handle),this._handle=null,this._inProgress=!1,(t=(e=this.settings).onEnd)==null||t.call(e,this))}cancel(){var e,t;this._inProgress&&((t=(e=this.settings).onInterrupt)==null||t.call(e,this),this._timeline.removeChannel(this._handle),this._handle=null,this._inProgress=!1)}update(){var e,t;if(!this._inProgress)return!1;if(this._handle===null){const{_timeline:i,settings:r}=this;this._handle=i.addChannel({delay:i.getTime(),duration:r.duration})}return this.time=this._timeline.getTime(this._handle),this._onUpdate(),(t=(e=this.settings).onUpdate)==null||t.call(e,this),this._timeline.isFinished(this._handle)&&this.end(),!0}_onUpdate(){}}const Zl=()=>{},Kl={mode:"preserve"},rS={mode:"hard"},Ho={BREAK:1,SNAP_TO_END:2,IGNORE:3},sS=n=>n,oS=Ho.BREAK;class aS{constructor(e){this._onTransitionUpdate=t=>{const{time:i,settings:{interpolator:r,startProps:s,endProps:o,duration:a,easing:c}}=t,l=c(i/a),u=r.interpolateProps(s,o,l);this.propsInTransition=this.getControllerState({...this.props,...u},Kl).getViewportProps(),this.onViewStateChange({viewState:this.propsInTransition,oldViewState:this.props})},this.getControllerState=e.getControllerState,this.propsInTransition=null,this.transition=new Vr(e.timeline),this.onViewStateChange=e.onViewStateChange||Zl,this.onStateChange=e.onStateChange||Zl}finalize(){this.transition.cancel()}getViewportInTransition(){return this.propsInTransition}processViewStateChange(e){let t=!1;const i=this.props;if(this.props=e,!i||this._shouldIgnoreViewportChange(i,e))return!1;if(this._isTransitionEnabled(e)){let r=i;if(this.transition.inProgress){const{interruption:s,endProps:o}=this.transition.settings;r={...i,...s===Ho.SNAP_TO_END?o:this.propsInTransition||i}}this._triggerTransition(r,e),t=!0}else this.transition.cancel();return t}updateTransition(){this.transition.update()}_isTransitionEnabled(e){const{transitionDuration:t,transitionInterpolator:i}=e;return(t>0||t==="auto")&&!!i}_isUpdateDueToCurrentTransition(e){return this.transition.inProgress&&this.propsInTransition?this.transition.settings.interpolator.arePropsEqual(e,this.propsInTransition):!1}_shouldIgnoreViewportChange(e,t){return this.transition.inProgress?this.transition.settings.interruption===Ho.IGNORE||this._isUpdateDueToCurrentTransition(t):this._isTransitionEnabled(t)?t.transitionInterpolator.arePropsEqual(e,t):!0}_triggerTransition(e,t){const i=this.getControllerState(e,Kl),r=this.getControllerState(t,rS).shortestPathFrom(i),s=t.transitionInterpolator,o=s.getDuration?s.getDuration(e,t):t.transitionDuration;if(o===0)return;const a=s.initializeProps(e,r);this.propsInTransition={};const c={duration:o,easing:t.transitionEasing||sS,interpolator:s,interruption:t.transitionInterruption||oS,startProps:a.start,endProps:a.end,onStart:t.onTransitionStart,onUpdate:this._onTransitionUpdate,onInterrupt:this._onTransitionEnd(t.onTransitionInterrupt),onEnd:this._onTransitionEnd(t.onTransitionEnd)};this.transition.start(c),this.onStateChange({inTransition:!0}),this.updateTransition()}_onTransitionEnd(e){return t=>{this.propsInTransition=null,this.onStateChange({inTransition:!1,isZooming:!1,isPanning:!1,isRotating:!1}),e==null||e(t)}}}function U(n,e){if(!n)throw new Error(e||"deck.gl: assertion failed.")}class Hh{constructor(e){const{compare:t,extract:i,required:r}=e;this._propsToCompare=t,this._propsToExtract=i||t,this._requiredProps=r}arePropsEqual(e,t){for(const i of this._propsToCompare)if(!(i in e)||!(i in t)||!Nt(e[i],t[i]))return!1;return!0}initializeProps(e,t){const i={},r={};for(const s of this._propsToExtract)(s in e||s in t)&&(i[s]=e[s],r[s]=t[s]);return this._checkRequiredProps(i),this._checkRequiredProps(r),{start:i,end:r}}getDuration(e,t){return t.transitionDuration}_checkRequiredProps(e){this._requiredProps&&this._requiredProps.forEach(t=>{const i=e[t];U(Number.isFinite(i)||Array.isArray(i),`${t} is required for transition`)})}}const cS=["longitude","latitude","zoom","bearing","pitch"],lS=["longitude","latitude","zoom"];class Xa extends Hh{constructor(e={}){const t=Array.isArray(e)?e:e.transitionProps,i=Array.isArray(e)?{}:e;i.transitionProps=Array.isArray(t)?{compare:t,required:t}:t||{compare:cS,required:lS},super(i.transitionProps),this.opts=i}initializeProps(e,t){const i=super.initializeProps(e,t),{makeViewport:r,around:s}=this.opts;if(r&&s){const o=r(e),a=r(t),c=o.unproject(s);i.start.around=s,Object.assign(i.end,{around:a.project(c),aroundPosition:c,width:t.width,height:t.height})}return i}interpolateProps(e,t,i){const r={};for(const s of this._propsToExtract)r[s]=tr(e[s]||0,t[s]||0,i);if(t.aroundPosition&&this.opts.makeViewport){const s=this.opts.makeViewport({...t,...r});Object.assign(r,s.panByPosition(t.aroundPosition,tr(e.around,t.around,i)))}return r}}const Te={transitionDuration:0},uS=300,fS=300,Ls=n=>1-(1-n)*(1-n),hS=n=>n===1?1:1-Math.pow(2,-10*n),et={WHEEL:["wheel"],PAN:["panstart","panmove","panend"],PINCH:["pinchstart","pinchmove","pinchend"],MULTI_PAN:["multipanstart","multipanmove","multipanend"],DOUBLE_CLICK:["dblclick"],DOUBLE_CLICK_DRAG:["dblclickdragstart","dblclickdragmove","dblclickdragend","dblclickdragcancel"],KEYBOARD:["keydown"]},tt={};class Yh{constructor(e){this.state={},this._events={},this._interactionState={isDragging:!1},this._customEvents=[],this._eventStartBlocked=null,this._panMove=!1,this._multiPanMode=null,this._multiPanStartCenter=null,this._doubleClickDragAnchor=null,this._suppressDoubleClickUntil=0,this.invertPan=!1,this.dragMode="rotate",this.inertia=0,this.scrollZoom=!0,this.dragPan=!0,this.dragRotate=!0,this.doubleClickZoom=!0,this.doubleClickDragZoom=!0,this.touchZoom=!0,this.touchRotate=!1,this.multiTouchDrag=null,this.trackpadGesture=!1,this.zoomAround="pointer",this.keyboard=!0,this.transitionManager=new aS({...e,getControllerState:(t,i)=>new this.ControllerState({...t,constraintContext:i,makeViewport:e.makeViewport}),onViewStateChange:this._onTransition.bind(this),onStateChange:this._setInteractionState.bind(this)}),this.handleEvent=this.handleEvent.bind(this),this.eventManager=e.eventManager,this.onViewStateChange=e.onViewStateChange||(()=>{}),this.onStateChange=e.onStateChange||(()=>{}),this.makeViewport=e.makeViewport,this.pickPosition=e.pickPosition}set events(e){this.toggleEvents(this._customEvents,!1),this.toggleEvents(e,!0),this._customEvents=e,this.props&&this.setProps(this.props)}finalize(){var e;for(const t in this._events)this._events[t]&&((e=this.eventManager)==null||e.off(t,this.handleEvent));this.transitionManager.finalize()}handleEvent(e){this._controllerState=void 0;const t=this._eventStartBlocked;switch(e.type){case"panstart":return t?!1:this._onPanStart(e);case"panmove":return this._onPan(e);case"panend":return this._onPanEnd(e);case"pinchstart":return t||!this._isTrackpadGestureAllowed(e)?!1:this._onPinchStart(e);case"pinchmove":return this._isTrackpadGestureAllowed(e)?this._onPinch(e):!1;case"pinchend":return this._isTrackpadGestureAllowed(e)?this._onPinchEnd(e):!1;case"multipanstart":return t?!1:this._onMultiPanStart(e);case"multipanmove":return this._onMultiPan(e);case"multipanend":return this._onMultiPanEnd(e);case"dblclick":return this._onDoubleClick(e);case"dblclickdragstart":return t?!1:this._onDoubleClickDragStart(e);case"dblclickdragmove":return this._onDoubleClickDrag(e);case"dblclickdragend":case"dblclickdragcancel":return this._onDoubleClickDragEnd(e);case"wheel":return this._onWheel(e);case"keydown":return this._onKeyDown(e);default:return!1}}get controllerState(){return this._controllerState=this._controllerState||new this.ControllerState({makeViewport:this.makeViewport,...this.props,...this.state}),this._controllerState}getCenter(e){const{x:t,y:i}=this.props,{offsetCenter:r}=e;return[r.x-t,r.y-i]}getZoomPosition(e){if(this.zoomAround==="pointer")return e;const t=this.makeViewport(this.controllerState.getViewportProps()),[i,r]=Wa(t.center,t.pixelProjectionMatrix);return[i,r]}isPointInBounds(e,t){const{width:i,height:r}=this.props;if(t&&t.handled)return!1;const s=e[0]>=0&&e[0]<=i&&e[1]>=0&&e[1]<=r;return s&&t&&t.stopPropagation(),s}isFunctionKeyPressed(e){const{srcEvent:t}=e;return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}isDragging(){return this._interactionState.isDragging||!1}blockEvents(e){const t=setTimeout(()=>{this._eventStartBlocked===t&&(this._eventStartBlocked=null)},e);this._eventStartBlocked=t}setProps(e){e.maxBoundsPadding===void 0&&(e.maxBoundsPadding=null),e.dragMode&&(this.dragMode=e.dragMode);const t=this.props;this.props=e,"transitionInterpolator"in e||(e.transitionInterpolator=this._getTransitionProps().transitionInterpolator),this.transitionManager.processViewStateChange(e);const{inertia:i}=e;this.inertia=Number.isFinite(i)?i:i===!0?uS:0;const{scrollZoom:r=!0,dragPan:s=!0,dragRotate:o=!0,doubleClickZoom:a=!0,doubleClickDragZoom:c=!1,touchZoom:l=!0,touchRotate:u=!1,multiTouchDrag:f=u?"rotate":null,trackpadGesture:d=!1,zoomAround:g="pointer",keyboard:p=!0}=e,m=!!this.onViewStateChange;if(this.toggleEvents(et.WHEEL,m&&r),this.toggleEvents(et.PAN,m),this.toggleEvents(et.PINCH,m&&(l||f==="rotate")),this.toggleEvents(et.MULTI_PAN,m&&!!f),this.toggleEvents(et.DOUBLE_CLICK,m&&a),this.toggleEvents(et.DOUBLE_CLICK_DRAG,m&&c),this.toggleEvents(et.KEYBOARD,m&&p),this.scrollZoom=r,this.dragPan=s,this.dragRotate=o,this.doubleClickZoom=a,this.doubleClickDragZoom=c,this.touchZoom=l,this.touchRotate=f==="rotate",this.multiTouchDrag=f,this.trackpadGesture=d,this.zoomAround=g,this.keyboard=p,(!t||t.height!==e.height||t.width!==e.width||t.maxBounds!==e.maxBounds||t.maxBoundsPadding!==e.maxBoundsPadding)&&e.maxBounds){const w=new this.ControllerState({...e,makeViewport:this.makeViewport}),b=w.getViewportProps();Object.keys(b).some(v=>!se(b[v],e[v],1))&&this.updateViewport(w)}}updateTransition(){this.transitionManager.updateTransition()}toggleEvents(e,t){this.eventManager&&e.forEach(i=>{this._events[i]!==t&&(this._events[i]=t,t?this.eventManager.on(i,this.handleEvent):this.eventManager.off(i,this.handleEvent))})}updateViewport(e,t=null,i={}){const r={...e.getViewportProps(),...t},s=this.controllerState!==e;if(this.state=e.getState(),this._setInteractionState(i),s){const o=this.controllerState&&this.controllerState.getViewportProps();this.onViewStateChange&&this.onViewStateChange({viewState:r,interactionState:this._interactionState,oldViewState:o,viewId:this.props.id})}}_onTransition(e){this.onViewStateChange({...e,interactionState:this._interactionState,viewId:this.props.id})}_setInteractionState(e){Object.assign(this._interactionState,e),this.onStateChange(this._interactionState)}_getConstraintContext(e,t){return this.props.rubberBand?{mode:t==="update"?"elastic":t==="end"?"rebound":"hard"}:{mode:"hard"}}_getReboundTransition(e,t){if(e.mode!=="rebound")return null;const i=t.getViewportProps();return Object.keys(i).some(s=>!se(this.props[s],i[s],1))?{...this._getTransitionProps(),transitionDuration:fS,transitionEasing:hS}:null}_onPanStart(e){const t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let i=this.isFunctionKeyPressed(e)||e.rightButton||!1;(this.invertPan||this.dragMode==="pan")&&(i=!i);const r=i?"pan":"rotate",s=this._getConstraintContext(r,"start"),o=i?this.controllerState.panStart({pos:t},s):this.controllerState.rotateStart({pos:t},s);return this._panMove=i,this.updateViewport(o,Te,{isDragging:!0}),!0}_onPan(e){return this.isDragging()?this._panMove?this._onPanMove(e):this._onPanRotate(e):!1}_onPanEnd(e){return this.isDragging()?this._panMove?this._onPanMoveEnd(e):this._onPanRotateEnd(e):!1}_onPanMove(e){if(!this.dragPan)return!1;const t=this.getCenter(e),i=this.controllerState.pan({pos:t},this._getConstraintContext("pan","update"));return this.updateViewport(i,Te,{isDragging:!0,isPanning:!0}),!0}_onPanMoveEnd(e){const{inertia:t}=this;if(this.dragPan&&t&&e.velocity){const i=this.getCenter(e),r=[i[0]+e.velocityX*t/2,i[1]+e.velocityY*t/2],s=this.controllerState.pan({pos:r}).panEnd();this.updateViewport(s,{...this._getTransitionProps(),transitionDuration:t,transitionEasing:Ls},{isDragging:!1,isPanning:!0})}else{const i=this.controllerState,r=this._getConstraintContext("pan","end"),s=i.panEnd(r),o=this._getReboundTransition(r,s);this.updateViewport(s,o,{isDragging:!1,isPanning:!!o})}return!0}_onPanRotate(e){if(!this.dragRotate)return!1;const t=this.getCenter(e),i=this.controllerState.rotate({pos:t},this._getConstraintContext("rotate","update"));return this.updateViewport(i,Te,{isDragging:!0,isRotating:!0}),!0}_onPanRotateEnd(e){const{inertia:t}=this;if(this.dragRotate&&t&&e.velocity){const i=this.getCenter(e),r=[i[0]+e.velocityX*t/2,i[1]+e.velocityY*t/2],s=this.controllerState.rotate({pos:r}).rotateEnd();this.updateViewport(s,{...this._getTransitionProps(),transitionDuration:t,transitionEasing:Ls},{isDragging:!1,isRotating:!0})}else{const i=this.controllerState,r=this._getConstraintContext("rotate","end"),s=i.rotateEnd(r),o=this._getReboundTransition(r,s);this.updateViewport(s,o,{isDragging:!1,isRotating:!!o})}return!0}_onWheel(e){if(!this.scrollZoom||this.trackpadGesture&&e.device!=="mouse")return!1;const t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;e.srcEvent.preventDefault();const{speed:i=.01,smooth:r=!1}=this.scrollZoom===!0?{}:this.scrollZoom,{delta:s}=e;let o=2/(1+Math.exp(-Math.abs(s*i)));s<0&&o!==0&&(o=1/o);const a=this.getZoomPosition(t),c=r?{...this._getTransitionProps({around:a}),transitionDuration:250}:Te,l=this.controllerState.zoom({pos:a,scale:o});return this.updateViewport(l,c,{isZooming:!0,isPanning:!0}),r||this._setInteractionState({isZooming:!1,isPanning:!1}),!0}_onMultiPanStart(e){const{multiTouchDrag:t}=this;if(!t||!this._isMultiPanEventAllowed(e,t))return!1;const i=e.offsetCenter;if(!this.isPointInBounds(this.getCenter(e),e))return!1;const r=e.pointerType==="trackpad",s={x:i.x-(r?0:e.deltaX),y:i.y-(r?0:e.deltaY)},o={...e,offsetCenter:s},a=this.getCenter(o),c=t==="pan"?this.controllerState.panStart({pos:a},this._getConstraintContext("pan","start")):this.controllerState.rotateStart({pos:a},this._getConstraintContext("rotate","start"));return this._multiPanMode=t,this._multiPanStartCenter=s,this.updateViewport(c,Te,{isDragging:!0}),!0}_onMultiPan(e){const{mode:t,event:i}=this._getMultiPanEvent(e);return!t||!i||!this.isDragging()?!1:t==="pan"?this._onPanMove(i):this._onPanRotate(i)}_onMultiPanEnd(e){const{mode:t,event:i}=this._getMultiPanEvent(e);if(!t||!i||!this.isDragging())return this._resetMultiPan(),!1;const r=t==="pan"?this._onPanMoveEnd(i):this._onPanRotateEnd(i);return this._resetMultiPan(),r}_isTrackpadGestureAllowed(e){return e.pointerType!=="trackpad"||this.trackpadGesture}_isMultiPanEventAllowed(e,t){return e.pointerType==="trackpad"?this.trackpadGesture&&(t==="pan"?this.dragPan:this.dragRotate):e.pointerType==="touch"&&(t==="pan"?this.dragPan:this.dragRotate)}_getMultiPanEvent(e){const t=this._multiPanMode,i=this._multiPanStartCenter;return!t||!i?{mode:null,event:null}:{mode:t,event:{...e,offsetCenter:{x:i.x+e.deltaX,y:i.y+e.deltaY}}}}_resetMultiPan(){this._multiPanMode=null,this._multiPanStartCenter=null}_onPinchStart(e){this._doubleClickDragAnchor=null;const t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;const i=this.controllerState.zoomStart({pos:this.getZoomPosition(t)},this._getConstraintContext("zoom","start")).rotateStart({pos:t},this._getConstraintContext("rotate","start"));return tt._startPinchRotation=e.rotation,tt._lastPinchEvent=e,this.updateViewport(i,Te,{isDragging:!0}),!0}_onPinch(e){if(!this.touchZoom&&!this.touchRotate||!this.isDragging())return!1;let t=this.controllerState;if(this.touchZoom){const{scale:i}=e,r=this.getCenter(e);t=t.zoom({pos:this.getZoomPosition(r),scale:i},this._getConstraintContext("zoom","update"))}if(this.touchRotate){const{rotation:i}=e;t=t.rotate({deltaAngleX:tt._startPinchRotation-i},this._getConstraintContext("rotate","update"))}return this.updateViewport(t,Te,{isDragging:!0,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:this.touchRotate}),tt._lastPinchEvent=e,!0}_onPinchEnd(e){if(!this.isDragging())return!1;const{inertia:t}=this,{_lastPinchEvent:i}=tt;if(this.touchZoom&&t&&i&&e.scale!==i.scale){const r=this.getCenter(e),s=this.getZoomPosition(r);let o=this.controllerState.rotateEnd();const a=Math.log2(e.scale),c=(a-Math.log2(i.scale))/(e.deltaTime-i.deltaTime),l=Math.pow(2,a+c*t/2);o=o.zoom({pos:s,scale:l}).zoomEnd(),this.updateViewport(o,{...this._getTransitionProps({around:s}),transitionDuration:t,transitionEasing:Ls},{isDragging:!1,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:!1}),this.blockEvents(t)}else{const r=this.controllerState,s=this._getConstraintContext("zoom","end"),o=this._getConstraintContext("rotate","end"),a=r.zoomEnd(s).rotateEnd(o),c=this._getReboundTransition(this.touchZoom?s:o,a);this.updateViewport(a,c,{isDragging:!1,isPanning:!!c&&this.touchZoom,isZooming:!!c&&this.touchZoom,isRotating:!!c&&this.touchRotate})}return tt._startPinchRotation=null,tt._lastPinchEvent=null,!0}_onDoubleClick(e){if(!this.doubleClickZoom||Date.now()<this._suppressDoubleClickUntil)return!1;const t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;const i=this.isFunctionKeyPressed(e),r=this.getZoomPosition(t),s=this.controllerState.zoom({pos:r,scale:i?.5:2});return this.updateViewport(s,this._getTransitionProps({around:r}),{isZooming:!0,isPanning:!0}),this.blockEvents(100),!0}_onDoubleClickDragStart(e){if(!this.doubleClickDragZoom)return this._doubleClickDragAnchor=null,!1;const t=this.getCenter(e);if(!this.isPointInBounds(t,e))return this._doubleClickDragAnchor=null,!1;this._doubleClickDragAnchor=this.getZoomPosition(t);let i=this.controllerState.zoomStart({pos:this._doubleClickDragAnchor},this._getConstraintContext("zoom","start"));return e.scale!==1&&(i=i.zoom({pos:this._doubleClickDragAnchor,scale:e.scale},this._getConstraintContext("zoom","update"))),this.updateViewport(i,Te,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDrag(e){const t=this._doubleClickDragAnchor;if(!t)return!1;const i=this.controllerState.zoom({pos:t,scale:e.scale},this._getConstraintContext("zoom","update"));return this.updateViewport(i,Te,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDragEnd(e){if(!this._doubleClickDragAnchor)return!1;this._doubleClickDragAnchor=null;const i=this.controllerState,r=this._getConstraintContext("zoom","end"),s=i.zoomEnd(r),o=this._getReboundTransition(r,s);return this.updateViewport(s,o,{isDragging:!1,isPanning:!!o,isZooming:!!o}),this._suppressDoubleClickUntil=Date.now()+100,this.blockEvents(100),!0}_onKeyDown(e){if(!this.keyboard)return!1;const t=this.isFunctionKeyPressed(e),{zoomSpeed:i,moveSpeed:r,rotateSpeedX:s,rotateSpeedY:o}=this.keyboard===!0?{}:this.keyboard,{controllerState:a}=this;let c;const l={};switch(e.srcEvent.code){case"Minus":c=t?a.zoomOut(i).zoomOut(i):a.zoomOut(i),l.isZooming=!0;break;case"Equal":c=t?a.zoomIn(i).zoomIn(i):a.zoomIn(i),l.isZooming=!0;break;case"ArrowLeft":t?(c=a.rotateLeft(s),l.isRotating=!0):(c=a.moveLeft(r),l.isPanning=!0);break;case"ArrowRight":t?(c=a.rotateRight(s),l.isRotating=!0):(c=a.moveRight(r),l.isPanning=!0);break;case"ArrowUp":t?(c=a.rotateUp(o),l.isRotating=!0):(c=a.moveUp(r),l.isPanning=!0);break;case"ArrowDown":t?(c=a.rotateDown(o),l.isRotating=!0):(c=a.moveDown(r),l.isPanning=!0);break;default:return!1}return this.updateViewport(c,this._getTransitionProps(),l),!0}_getTransitionProps(e){const{transition:t}=this;return!t||!t.transitionInterpolator?Te:e?{...t,transitionInterpolator:new Xa({...e,...t.transitionInterpolator.opts,makeViewport:this.controllerState.makeViewport})}:t}}const rt=Symbol("constraintAround");class dS{constructor(e,t,i,r){this.makeViewport=i,this._viewportProps=this.applyConstraints(e,r),this._state=t}getViewportProps(){return this._viewportProps}getState(){return this._state}}function Cs(n,e,t){const i=n-e;return i&&Number.isFinite(i)?e+i*t/(t+Math.abs(i)):e}function fr(n,e,t){const i=de(he((t==null?void 0:t.left)??0),n),r=de(he((t==null?void 0:t.right)??0),n),s=de(he((t==null?void 0:t.top)??0),e),o=de(he((t==null?void 0:t.bottom)??0),e);return{x:i,y:s,width:n-i-r,height:e-s-o}}function qh(n,e,t){let[i,r]=n.project(e);return i=Number.isFinite(i)?i:n.width/2,r=Number.isFinite(r)?r:n.height/2,{left:i-t.x,right:t.x+t.width-i,top:r-t.y,bottom:t.y+t.height-r}}const Ql=5,gS=1.2,Jl=512,Xh=[[-1/0,-90],[1/0,90]],pS=1;function on([n,e]){if(Math.abs(e)>90&&(e=Math.sign(e)*90),Number.isFinite(n)){const[i,r]=mt([n,e]);return[i,j(r,0,Jl)]}const[,t]=mt([0,e]);return[n,j(t,0,Jl)]}class Zh extends dS{constructor(e){const{width:t,height:i,latitude:r,longitude:s,zoom:o,bearing:a=0,pitch:c=0,altitude:l=1.5,position:u=[0,0,0],maxZoom:f=20,minZoom:d=0,maxPitch:g=60,minPitch:p=0,startPanLngLat:m,startZoomLngLat:_,startRotatePos:w,startRotateLngLat:b,startBearing:y,startPitch:v,startZoom:x,normalize:E=!0,rubberBand:P=!1}=e,{[rt]:A}=e;U(Number.isFinite(s)),U(Number.isFinite(r)),U(Number.isFinite(o));const C=e.maxBounds||(E?Xh:null),M=e.maxBoundsPadding||null;super({width:t,height:i,latitude:r,longitude:s,zoom:o,bearing:a,pitch:c,altitude:l,maxZoom:f,minZoom:d,maxPitch:g,minPitch:p,normalize:E,position:u,maxBounds:C,maxBoundsPadding:M,rubberBand:P,[rt]:A},{startPanLngLat:m,startZoomLngLat:_,startRotatePos:w,startRotateLngLat:b,startBearing:y,startPitch:v,startZoom:x},e.makeViewport,e.constraintContext),this.getAltitude=e.getAltitude}panStart({pos:e},t){return this._getUpdatedState({startPanLngLat:this._unproject(e)},t)}pan({pos:e,startPos:t},i){const r=this.getState().startPanLngLat||this._unproject(t);if(!r)return this;const o=this.makeViewport(this.getViewportProps()).panByPosition(r,e);return this._getUpdatedState(o,i)}panEnd(e){return this._getUpdatedState({startPanLngLat:null},e)}rotateStart({pos:e}){var i;const t=(i=this.getAltitude)==null?void 0:i.call(this,e);return this._getUpdatedState({startRotatePos:e,startRotateLngLat:t!==void 0?this._unproject3D(e,t):void 0,startBearing:this.getViewportProps().bearing,startPitch:this.getViewportProps().pitch})}rotate({pos:e,deltaAngleX:t=0,deltaAngleY:i=0}){const{startRotatePos:r,startRotateLngLat:s,startBearing:o,startPitch:a}=this.getState();if(!r||o===void 0||a===void 0)return this;let c;if(e?c=this._getNewRotation(e,r,a,o):c={bearing:o+t,pitch:a+i},s){const l=this.makeViewport({...this.getViewportProps(),...c}),u="panByPosition3D"in l?"panByPosition3D":"panByPosition";return this._getUpdatedState({...c,...l[u](s,r)})}return this._getUpdatedState(c)}rotateEnd(){return this._getUpdatedState({startRotatePos:null,startRotateLngLat:null,startBearing:null,startPitch:null})}zoomStart({pos:e},t){return this._getUpdatedState({startZoomLngLat:this._unproject(e),startZoom:this.getViewportProps().zoom},t)}zoom({pos:e,startPos:t,scale:i},r){let{startZoom:s,startZoomLngLat:o}=this.getState();return o||(s=this.getViewportProps().zoom,o=this._unproject(t)||this._unproject(e)),o?this._getUpdatedState({zoom:s+Math.log2(i),[rt]:{position:o,screenPosition:e}},r):this}zoomEnd(e){return this._getUpdatedState({startZoomLngLat:null,startZoom:null},e)}zoomIn(e=2,t){return this._zoomFromCenter(e,t)}zoomOut(e=2,t){return this._zoomFromCenter(1/e,t)}moveLeft(e=100,t){return this._panFromCenter([e,0],t)}moveRight(e=100,t){return this._panFromCenter([-e,0],t)}moveUp(e=100,t){return this._panFromCenter([0,e],t)}moveDown(e=100,t){return this._panFromCenter([0,-e],t)}rotateLeft(e=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing-e})}rotateRight(e=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing+e})}rotateUp(e=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch+e})}rotateDown(e=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch-e})}shortestPathFrom(e){const t=e.getViewportProps(),i={...this.getViewportProps()},{bearing:r,longitude:s}=i;return Math.abs(r-t.bearing)>180&&(i.bearing=r<0?r+360:r-360),Math.abs(s-t.longitude)>180&&(i.longitude=s<0?s+360:s-360),i}applyConstraints(e,t){const i=e,r=i[rt];delete i[rt];const{maxPitch:s,minPitch:o,pitch:a,bearing:c,normalize:l,maxBounds:u,rubberBand:f}=e;l&&(c<-180||c>180)&&(e.bearing=Un(c+180,360)-180),e.pitch=j(a,o,s);const d=this._constrainZoom(e.zoom,e),g=f&&(t==null?void 0:t.mode)==="elastic";if(e.zoom=(t==null?void 0:t.mode)==="preserve"?e.zoom:g?Cs(e.zoom,d,pS):d,r){const p=this.makeViewport(e);Object.assign(e,p.panByPosition(r.position,r.screenPosition))}if(l&&(e.longitude<-180||e.longitude>180)&&(e.longitude=Un(e.longitude+180,360)-180),u){const p=fr(e.width,e.height,e.maxBoundsPadding),m=this.makeViewport({...e,bearing:0,pitch:0}),_=qh(m,[e.longitude,e.latitude],p),w=on(u[0]),b=on(u[1]),y=2**e.zoom,v=[w[0]+_.left/y,w[1]+_.bottom/y],x=[b[0]-_.right/y,b[1]-_.top/y],E=on([e.longitude,e.latitude]),P=[j(E[0],v[0],x[0]),j(E[1],v[1],x[1])],A=E.slice();if(p.width>=0&&(A[0]=(t==null?void 0:t.mode)==="preserve"?E[0]:g?Cs(E[0],P[0],p.width/2/y):P[0]),p.height>=0&&(A[1]=(t==null?void 0:t.mode)==="preserve"?E[1]:g?Cs(E[1],P[1],p.height/2/y):P[1]),A[0]!==E[0]||A[1]!==E[1]){const[C,M]=ei(A);A[0]!==E[0]&&(e.longitude=C),A[1]!==E[1]&&(e.latitude=M)}}return e}_constrainZoom(e,t){t||(t=this.getViewportProps());const{maxZoom:i,maxBounds:r}=t,s=r!==null&&t.width>0&&t.height>0;let{minZoom:o}=t;if(s){const a=fr(t.width,t.height,t.maxBoundsPadding),c=on(r[0]),l=on(r[1]),u=l[0]-c[0],f=l[1]-c[1];a.width>0&&Number.isFinite(u)&&u>0&&(o=Math.max(o,Math.log2(a.width/u))),a.height>0&&Number.isFinite(f)&&f>0&&(o=Math.max(o,Math.log2(a.height/f))),o>i&&(o=i)}return j(e,o,i)}_zoomFromCenter(e,t){const{width:i,height:r}=this.getViewportProps();return this.zoom({pos:[i/2,r/2],scale:e},t)}_panFromCenter(e,t){const{width:i,height:r}=this.getViewportProps();return this.pan({startPos:[i/2,r/2],pos:[i/2+e[0],r/2+e[1]]},t)}_getUpdatedState(e,t){return new this.constructor({makeViewport:this.makeViewport,...this.getViewportProps(),...this.getState(),...e,constraintContext:t})}_unproject(e){const t=this.makeViewport(this.getViewportProps());return e&&t.unproject(e)}_unproject3D(e,t){return this.makeViewport(this.getViewportProps()).unproject(e,{targetZ:t})}_getNewRotation(e,t,i,r){const s=e[0]-t[0],o=e[1]-t[1],a=e[1],c=t[1],{width:l,height:u}=this.getViewportProps(),f=s/l;let d=0;o>0?Math.abs(u-c)>Ql&&(d=o/(c-u)*gS):o<0&&c>Ql&&(d=1-a/c),d=j(d,-1,1);const{minPitch:g,maxPitch:p}=this.getViewportProps(),m=r+180*f;let _=i;return d>0?_=i+d*(p-i):d<0&&(_=i-d*(g-i)),{pitch:_,bearing:m}}}class mS extends Yh{constructor(){super(...arguments),this.ControllerState=Zh,this.transition={transitionDuration:300,transitionInterpolator:new Xa({transitionProps:{compare:["longitude","latitude","zoom","bearing","pitch","position"],required:["longitude","latitude","zoom"]}})},this.dragMode="pan",this.rotationPivot="center",this._getAltitude=e=>{if(this.rotationPivot==="2d")return 0;if(this.rotationPivot==="3d"&&this.pickPosition){const{x:t,y:i}=this.props,r=this.pickPosition(t+e[0],i+e[1]);if(r&&r.coordinate&&r.coordinate.length>=3)return r.coordinate[2]}}}setProps(e){"rotationPivot"in e&&(this.rotationPivot=e.rotationPivot||"center"),e.getAltitude=this._getAltitude,e.position=e.position||[0,0,0],e.maxBounds=e.maxBounds||(e.normalize===!1?null:Xh),super.setProps(e)}updateViewport(e,t=null,i={}){const r=e.getState();i.isDragging&&r.startRotateLngLat?i={...i,rotationPivotPosition:r.startRotateLngLat}:i.isDragging===!1&&(i={...i,rotationPivotPosition:void 0}),super.updateViewport(e,t,i)}}class Za extends Wh{constructor(e={}){super(e)}getViewportType(){return qe}get ControllerType(){return mS}}Za.displayName="MapView";const _S=new kh;function bS(n,e){const t=n.order??1/0,i=e.order??1/0;return t-i}class yS{constructor(e){this._resolvedEffects=[],this._defaultEffects=[],this.effects=[],this._context=e,this._needsRedraw="Initial render",this._setEffects([])}addDefaultEffect(e){const t=this._defaultEffects;if(!t.find(i=>i.id===e.id)){const i=t.findIndex(r=>bS(r,e)>0);i<0?t.push(e):t.splice(i,0,e),e.setup(this._context),this._setEffects(this.effects)}}setProps(e){"effects"in e&&(se(e.effects,this.effects,1)||this._setEffects(e.effects))}needsRedraw(e={clearRedrawFlags:!1}){const t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}getEffects(){return this._resolvedEffects}_setEffects(e){const t={};for(const r of this.effects)t[r.id]=r;const i=[];for(const r of e){const s=t[r.id];let o=r;s&&s!==r?s.setProps?(s.setProps(r.props),o=s):s.cleanup(this._context):s||r.setup(this._context),i.push(o),delete t[r.id]}for(const r in t)t[r].cleanup(this._context);this.effects=i,this._resolvedEffects=i.concat(this._defaultEffects),e.some(r=>r instanceof kh)||this._resolvedEffects.push(_S),this._needsRedraw="effects changed"}finalize(){for(const e of this._resolvedEffects)e.cleanup(this._context);this.effects.length=0,this._resolvedEffects.length=0,this._defaultEffects.length=0}}class wS extends Ha{shouldDrawLayer(e){const{operation:t}=e.props;return t.includes("draw")||t.includes("terrain")}render(e){return this._render(e)}}const vS="deckRenderer.renderLayers";class xS{constructor(e,t={}){this.device=e,this.stats=t.stats,this.layerFilter=null,this.drawPickingColors=!1,this.drawLayersPass=new wS(e),this.pickLayersPass=new Gh(e),this.renderCount=0,this._needsRedraw="Initial render",this.renderBuffers=[],this.lastPostProcessEffect=null}setProps(e){this.layerFilter!==e.layerFilter&&(this.layerFilter=e.layerFilter,this._needsRedraw="layerFilter changed"),this.drawPickingColors!==e.drawPickingColors&&(this.drawPickingColors=e.drawPickingColors,this._needsRedraw="drawPickingColors changed")}renderLayers(e){const t=this.drawPickingColors?this.pickLayersPass:this.drawLayersPass,i={layerFilter:this.layerFilter,isPicking:this.drawPickingColors,...e};if(!e.viewports.length){const a=t.render(i),c="stats"in a?a.stats:a;this._updateStats(c);return}i.effects&&this._preRender(i.effects,i);const r=this.lastPostProcessEffect?this.renderBuffers[0]:i.target;this.lastPostProcessEffect&&(i.clearColor=[0,0,0,0],i.clearCanvas=!0);const s=t.render({...i,target:r}),o="stats"in s?s.stats:s;i.effects&&(this.lastPostProcessEffect&&(i.clearCanvas=e.clearCanvas===void 0?!0:e.clearCanvas),this._postRender(i.effects,i)),this.renderCount++,ie(vS,this,o,e),this._updateStats(o)}needsRedraw(e={clearRedrawFlags:!1}){const t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}finalize(){const{renderBuffers:e}=this;for(const t of e)t.delete();e.length=0}_updateStats(e){if(!this.stats)return;let t=0;for(const{visibleCount:i}of e)t+=i;this.stats.get("Layers rendered").addCount(t)}_preRender(e,t){this.lastPostProcessEffect=null,t.preRenderStats=t.preRenderStats||{};for(const i of e)t.preRenderStats[i.id]=i.preRender(t),i.postRender&&(this.lastPostProcessEffect=i.id);this.lastPostProcessEffect&&this._resizeRenderBuffers(t.canvasContext)}_resizeRenderBuffers(e=this.device.canvasContext){const{renderBuffers:t}=this,i=e.getDrawingBufferSize(),[r,s]=i;t.length===0&&[0,1].map(o=>{const a=this.device.createTexture({sampler:{minFilter:"linear",magFilter:"linear"},width:r,height:s});t.push(this.device.createFramebuffer({id:`deck-renderbuffer-${o}`,colorAttachments:[a]}))});for(const o of t)o.resize(i)}_postRender(e,t){var o;const{renderBuffers:i}=this,r=t.target??((o=t.canvasContext)==null?void 0:o.getCurrentFramebuffer())??t.target,s={...t,inputBuffer:i[0],swapBuffer:i[1]};for(const a of e)if(a.postRender){s.target=a.id===this.lastPostProcessEffect?r:void 0;const c=a.postRender(s);s.inputBuffer=c,s.swapBuffer=c===i[0]?i[1]:i[0]}}}const ES={pickedColor:null,pickedObjectIndex:-1};function eu({pickedColors:n,decodePickingColor:e,deviceX:t,deviceY:i,deviceRadius:r,deviceRect:s}){const{x:o,y:a,width:c,height:l}=s;let u=r*r,f=-1,d=0;for(let g=0;g<l;g++){const p=g+a-i,m=p*p;if(m>u)d+=4*c;else for(let _=0;_<c;_++){if(n[d+3]-1>=0){const b=_+o-t,y=b*b+m;y<=u&&(u=y,f=d)}d+=4}}if(f>=0){const g=n.slice(f,f+4),p=e(g);if(p){const m=Math.floor(f/4/c),_=f/4-m*c;return{...p,pickedColor:g,pickedX:o+_,pickedY:a+m}}F.error("Picked non-existent layer. Is picking buffer corrupt?")()}return ES}function tu({pickedColors:n,decodePickingColor:e}){const t=new Map;if(n){for(let i=0;i<n.length;i+=4)if(n[i+3]-1>=0){const s=n.slice(i,i+4),o=s.join(",");if(!t.has(o)){const a=e(s);a?t.set(o,{...a,color:s}):F.error("Picked non-existent layer. Is picking buffer corrupt?")()}}}return Array.from(t.values())}function Yo({pickInfo:n,viewports:e,pixelRatio:t,x:i,y:r,z:s}){let o=e[0];e.length>1&&(o=SS((n==null?void 0:n.pickedViewports)||e,{x:i,y:r}));let a;if(o){const c=[i-o.x,r-o.y];s!==void 0&&(c[2]=s),a=o.unproject(c)}return{color:null,layer:null,viewport:o,index:-1,picked:!1,x:i,y:r,pixel:[i,r],coordinate:a,devicePixel:n&&"pickedX"in n?[n.pickedX,n.pickedY]:void 0,pixelRatio:t}}function nu(n){const{pickInfo:e,lastPickedInfo:t,mode:i,layers:r}=n,{pickedColor:s,pickedLayer:o,pickedObjectIndex:a}=e,c=o?[o]:[];if(i==="hover"){const f=t.index,d=t.layerId,g=o?o.props.id:null;if(g!==d||a!==f){if(g!==d){const p=r.find(m=>m.props.id===d);p&&c.unshift(p)}t.layerId=g,t.index=a,t.info=null}}const l=Yo(n),u=new Map;return u.set(null,l),c.forEach(f=>{let d={...l};f===o&&(d.color=s,d.index=a,d.picked=!0),d=qo({layer:f,info:d,mode:i});const g=d.layer;f===o&&i==="hover"&&(t.info=d),u.set(g.id,d),i==="hover"&&g.updateAutoHighlight(d)}),u}function qo({layer:n,info:e,mode:t}){for(;n&&e;){const i=e.layer||null;e.sourceLayer=i,e.layer=n,e=n.getPickingInfo({info:e,mode:t,sourceLayer:i}),n=n.parent}return e}function SS(n,e){for(let t=n.length-1;t>=0;t--){const i=n[t];if(i.containsPixel(e))return i}return n[0]}class PS{constructor(e,t={}){this._pickable=!0,this.device=e,this.stats=t.stats,this.pickLayersPass=new Gh(e),this.lastPickedInfo={index:-1,layerId:null,info:null}}setProps(e){"layerFilter"in e&&(this.layerFilter=e.layerFilter),"_pickable"in e&&(this._pickable=e._pickable)}finalize(){this.pickingFBO&&this.pickingFBO.destroy(),this.depthFBO&&this.depthFBO.destroy()}pickObjectAsync(e){return this._pickClosestObjectAsync(e)}pickObjectsAsync(e){return this._pickVisibleObjectsAsync(e)}pickObject(e){return this._pickClosestObject(e)}pickObjects(e){return this._pickVisibleObjects(e)}getLastPickedObject({x:e,y:t,layers:i,viewports:r},s=this.lastPickedInfo.info){const o=s&&s.layer&&s.layer.id,a=s&&s.viewport&&s.viewport.id,c=o?i.find(d=>d.id===o):null,l=a&&r.find(d=>d.id===a)||r[0],u=l&&l.unproject([e-l.x,t-l.y]);return{...s,...{x:e,y:t,viewport:l,coordinate:u,layer:c}}}_resizeBuffer(e=this.device.getDefaultCanvasContext()){var r,s;if(!this.pickingFBO){const o=this.device.createTexture({format:"rgba8unorm",width:1,height:1,usage:K.RENDER_ATTACHMENT|K.COPY_SRC});if(this.pickingFBO=this.device.createFramebuffer({colorAttachments:[o],depthStencilAttachment:"depth16unorm"}),this.device.isTextureFormatRenderable("rgba32float")){const a=this.device.createTexture({format:"rgba32float",width:1,height:1,usage:K.RENDER_ATTACHMENT|K.COPY_SRC}),c=this.device.createFramebuffer({colorAttachments:[a],depthStencilAttachment:"depth16unorm"});this.depthFBO=c}}const[t,i]=e.getDrawingBufferSize();(r=this.pickingFBO)==null||r.resize({width:t,height:i}),(s=this.depthFBO)==null||s.resize({width:t,height:i})}_getPickable(e){if(this._pickable===!1)return null;const t=e.filter(i=>this.pickLayersPass.shouldDrawLayer(i)&&!i.isComposite);return t.length?t:null}async _pickClosestObjectAsync({layers:e,views:t,viewports:i,x:r,y:s,radius:o=0,depth:a=1,mode:c="query",unproject3D:l,canvasContext:u=this.device.getDefaultCanvasContext(),onViewportActive:f,effects:d}){const g=u.cssToDeviceRatio(),p=this._getPickable(e);if(!p||i.length===0)return{result:[],emptyInfo:Yo({viewports:i,x:r,y:s,pixelRatio:g})};this._resizeBuffer(u);const m=u.cssToDevicePixels([r,s],!0),_=[m.x+Math.floor(m.width/2),m.y+Math.floor(m.height/2)],w=Math.round(o*g),{width:b,height:y}=this.pickingFBO,v=this._getPickingRect({deviceX:_[0],deviceY:_[1],deviceRadius:w,deviceWidth:b,deviceHeight:y}),x={x:r-o,y:s-o,width:o*2+1,height:o*2+1};let E;const P=[],A=new Set;for(let C=0;C<a;C++){let M;if(v){const L=await this._drawAndSampleAsync({layers:p,views:t,viewports:i,onViewportActive:f,deviceRect:v,cullRect:x,effects:d,pass:`picking:${c}`,canvasContext:u});M=eu({...L,deviceX:_[0],deviceY:_[1],deviceRadius:w,deviceRect:v})}else M={pickedColor:null,pickedObjectIndex:-1};let I;const B=this._getDepthLayers(M,p,l);if(B.length>0){const{pickedColors:L}=await this._drawAndSampleAsync({layers:B,views:t,viewports:i,onViewportActive:f,deviceRect:{x:M.pickedX??_[0],y:M.pickedY??_[1],width:1,height:1},cullRect:x,effects:d,pass:`picking:${c}:z`,canvasContext:u},!0);L[3]&&(I=L[0])}M.pickedLayer&&C+1<a&&(A.add(M.pickedLayer),M.pickedLayer.disablePickingIndex(M.pickedObjectIndex)),E=nu({pickInfo:M,lastPickedInfo:this.lastPickedInfo,mode:c,layers:p,viewports:i,x:r,y:s,z:I,pixelRatio:g});for(const L of E.values())L.layer&&P.push(L);if(!M.pickedColor)break}for(const C of A)C.restorePickingColors();return{result:P,emptyInfo:E.get(null)}}_pickClosestObject({layers:e,views:t,viewports:i,x:r,y:s,radius:o=0,depth:a=1,mode:c="query",unproject3D:l,canvasContext:u=this.device.getDefaultCanvasContext(),onViewportActive:f,effects:d}){const g=u.cssToDeviceRatio(),p=this._getPickable(e);if(!p||i.length===0)return{result:[],emptyInfo:Yo({viewports:i,x:r,y:s,pixelRatio:g})};this._resizeBuffer(u);const m=u.cssToDevicePixels([r,s],!0),_=[m.x+Math.floor(m.width/2),m.y+Math.floor(m.height/2)],w=Math.round(o*g),{width:b,height:y}=this.pickingFBO,v=this._getPickingRect({deviceX:_[0],deviceY:_[1],deviceRadius:w,deviceWidth:b,deviceHeight:y}),x={x:r-o,y:s-o,width:o*2+1,height:o*2+1};let E;const P=[],A=new Set;for(let C=0;C<a;C++){let M;if(v){const L=this._drawAndSample({layers:p,views:t,viewports:i,onViewportActive:f,deviceRect:v,cullRect:x,effects:d,pass:`picking:${c}`,canvasContext:u});M=eu({...L,deviceX:_[0],deviceY:_[1],deviceRadius:w,deviceRect:v})}else M={pickedColor:null,pickedObjectIndex:-1};let I;const B=this._getDepthLayers(M,p,l);if(B.length>0){const{pickedColors:L}=this._drawAndSample({layers:B,views:t,viewports:i,onViewportActive:f,deviceRect:{x:M.pickedX??_[0],y:M.pickedY??_[1],width:1,height:1},cullRect:x,effects:d,pass:`picking:${c}:z`,canvasContext:u},!0);L[3]&&(I=L[0])}M.pickedLayer&&C+1<a&&(A.add(M.pickedLayer),M.pickedLayer.disablePickingIndex(M.pickedObjectIndex)),E=nu({pickInfo:M,lastPickedInfo:this.lastPickedInfo,mode:c,layers:p,viewports:i,x:r,y:s,z:I,pixelRatio:g});for(const L of E.values())L.layer&&P.push(L);if(!M.pickedColor)break}for(const C of A)C.restorePickingColors();return{result:P,emptyInfo:E.get(null)}}async _pickVisibleObjectsAsync({layers:e,views:t,viewports:i,x:r,y:s,width:o=1,height:a=1,mode:c="query",maxObjects:l=null,canvasContext:u=this.device.getDefaultCanvasContext(),onViewportActive:f,effects:d}){const g=this._getPickable(e);if(!g||i.length===0)return[];this._resizeBuffer(u);const p=u.cssToDeviceRatio(),m=u.cssToDevicePixels([r,s],!0),_=m.x,w=m.y+m.height,b=u.cssToDevicePixels([r+o,s+a],!0),y=b.x+b.width,v=b.y,x={x:_,y:v,width:y-_,height:w-v},E=await this._drawAndSampleAsync({layers:g,views:t,viewports:i,onViewportActive:f,deviceRect:x,cullRect:{x:r,y:s,width:o,height:a},effects:d,pass:`picking:${c}`,canvasContext:u}),P=tu(E),A=new Map,C=[],M=Number.isFinite(l);for(let I=0;I<P.length&&!(M&&C.length>=l);I++){const B=P[I];let L={color:B.pickedColor,layer:null,index:B.pickedObjectIndex,picked:!0,x:r,y:s,pixelRatio:p};L=qo({layer:B.pickedLayer,info:L,mode:c});const R=L.layer.id;A.has(R)||A.set(R,new Set);const Y=A.get(R),ue=L.object??L.index;Y.has(ue)||(Y.add(ue),C.push(L))}return C}_pickVisibleObjects({layers:e,views:t,viewports:i,x:r,y:s,width:o=1,height:a=1,mode:c="query",maxObjects:l=null,canvasContext:u=this.device.getDefaultCanvasContext(),onViewportActive:f,effects:d}){const g=this._getPickable(e);if(!g||i.length===0)return[];this._resizeBuffer(u);const p=u.cssToDeviceRatio(),m=u.cssToDevicePixels([r,s],!0),_=m.x,w=m.y+m.height,b=u.cssToDevicePixels([r+o,s+a],!0),y=b.x+b.width,v=b.y,x={x:_,y:v,width:y-_,height:w-v},E=this._drawAndSample({layers:g,views:t,viewports:i,onViewportActive:f,deviceRect:x,cullRect:{x:r,y:s,width:o,height:a},effects:d,pass:`picking:${c}`,canvasContext:u}),P=tu(E),A=new Map,C=[],M=Number.isFinite(l);for(let I=0;I<P.length&&!(M&&C.length>=l);I++){const B=P[I];let L={color:B.pickedColor,layer:null,index:B.pickedObjectIndex,picked:!0,x:r,y:s,pixelRatio:p};L=qo({layer:B.pickedLayer,info:L,mode:c});const R=L.layer.id;A.has(R)||A.set(R,new Set);const Y=A.get(R),ue=L.object??L.index;Y.has(ue)||(Y.add(ue),C.push(L))}return C}async _drawAndSampleAsync({layers:e,views:t,viewports:i,onViewportActive:r,deviceRect:s,cullRect:o,effects:a,pass:c,canvasContext:l},u=!1){var x;const f=u?this.depthFBO:this.pickingFBO,d={layers:e,layerFilter:this.layerFilter,views:t,viewports:i,onViewportActive:r,pickingFBO:f,deviceRect:s,cullRect:o,effects:a,pass:c,canvasContext:l,pickZ:u,preRenderStats:{},isPicking:!0};for(const E of a)E.useInPicking&&(d.preRenderStats[E.id]=E.preRender(d));const{decodePickingColor:g,stats:p}=this.pickLayersPass.render(d);this._updateStats(p);const{x:m,y:_,width:w,height:b}=s,y=(x=f.colorAttachments[0])==null?void 0:x.texture;if(!y)throw new Error("Picking framebuffer color attachment is missing");const v=await this._readTextureDataAsync(y,{x:m,y:_,width:w,height:b},u?Float32Array:Uint8Array);if(!u){let E=!1;for(let P=3;P<v.length;P+=4)if(v[P]!==0){E=!0;break}!E&&v.length>0&&F.warn("Async pick readback returned only zero alpha values",{deviceRect:s,bytes:Array.from(v.subarray(0,Math.min(v.length,16)))})()}return{pickedColors:v,decodePickingColor:g}}async _readTextureDataAsync(e,t,i){const{width:r,height:s}=t,o=e.computeMemoryLayout(t),a=this.device.createBuffer({byteLength:o.byteLength,usage:k.COPY_DST|k.MAP_READ});try{e.readBuffer(t,a);const c=await a.readAsync(0,o.byteLength),l=i.BYTES_PER_ELEMENT;if(o.bytesPerRow%l!==0)throw new Error(`Texture readback row stride ${o.bytesPerRow} is not aligned to ${l}-byte elements.`);const u=new i(c.buffer,c.byteOffset,o.byteLength/l),f=r*4,d=o.bytesPerRow/l;if(d<f)throw new Error(`Texture readback row stride ${d} is smaller than packed row length ${f}.`);const g=new i(r*s*4);for(let p=0;p<s;p++){const m=p*d;g.set(u.subarray(m,m+f),p*f)}return g}finally{a.destroy()}}_drawAndSample({layers:e,views:t,viewports:i,onViewportActive:r,deviceRect:s,cullRect:o,effects:a,pass:c,canvasContext:l},u=!1){const f=u?this.depthFBO:this.pickingFBO,d={layers:e,layerFilter:this.layerFilter,views:t,viewports:i,onViewportActive:r,pickingFBO:f,deviceRect:s,cullRect:o,effects:a,pass:c,canvasContext:l,pickZ:u,preRenderStats:{},isPicking:!0};for(const v of a)v.useInPicking&&(d.preRenderStats[v.id]=v.preRender(d));const{decodePickingColor:g,stats:p}=this.pickLayersPass.render(d);this._updateStats(p);const{x:m,y:_,width:w,height:b}=s,y=new(u?Float32Array:Uint8Array)(w*b*4);return this.device.readPixelsToArrayWebGL(f,{sourceX:m,sourceY:_,sourceWidth:w,sourceHeight:b,target:y}),{pickedColors:y,decodePickingColor:g}}_updateStats(e){if(!this.stats)return;let t=0;for(const{visibleCount:i}of e)t+=i;this.stats.get("Layers picked").addCount(t)}_getDepthLayers(e,t,i){var o;if(!i||!this.depthFBO)return[];const{pickedLayer:r}=e,s=((o=r==null?void 0:r.state)==null?void 0:o.terrainDrawMode)==="drape";return r&&!s?[r]:t.filter(a=>a.props.operation.includes("terrain"))}_getPickingRect({deviceX:e,deviceY:t,deviceRadius:i,deviceWidth:r,deviceHeight:s}){const o=Math.max(0,e-i),a=Math.max(0,t-i),c=Math.min(r,e+i+1)-o,l=Math.min(s,t+i+1)-a;return c<=0||l<=0?null:{x:o,y:a,width:c,height:l}}}const TS={"top-left":{top:0,left:0},"top-right":{top:0,right:0},"bottom-left":{bottom:0,left:0},"bottom-right":{bottom:0,right:0},fill:{top:0,left:0,bottom:0,right:0}},AS="top-left",iu="root";class LS{constructor({deck:e,parentElement:t}){this.defaultWidgets=[],this.widgets=[],this.resolvedWidgets=[],this.containers={},this.lastViewports={},this.deck=e,t==null||t.classList.add("deck-widget-container"),this.parentElement=t}getWidgets(){return this.resolvedWidgets}setProps(e){if(e.widgets&&!se(e.widgets,this.widgets,1)){const t=e.widgets.filter(Boolean);this._setWidgets(t)}}finalize(){for(const e of this.getWidgets())this._removeWidget(e);this.defaultWidgets.length=0,this.resolvedWidgets.length=0;for(const e in this.containers)this.containers[e].remove()}addDefault(e){this.defaultWidgets.find(t=>t.id===e.id)||(this._addWidget(e),this.defaultWidgets.push(e),this._setWidgets(this.widgets))}onRedraw({viewports:e,layers:t}){var r,s;const i=e.reduce((o,a)=>(o[a.id]=a,o),{});for(const o of this.getWidgets()){const{viewId:a}=o;if(a){const c=i[a];c&&(o.onViewportChange&&o.onViewportChange(c),(r=o.onRedraw)==null||r.call(o,{viewports:[c],layers:t}))}else{if(o.onViewportChange)for(const c of e)o.onViewportChange(c);(s=o.onRedraw)==null||s.call(o,{viewports:e,layers:t})}}this.lastViewports=i,this._updateContainers()}onHover(e,t){var i,r;for(const s of this.getWidgets()){const{viewId:o}=s;(!o||o===((i=e.viewport)==null?void 0:i.id))&&((r=s.onHover)==null||r.call(s,e,t))}}getCanvasBounds(e){var o,a,c,l,u,f,d;const t=(a=(o=this.deck)==null?void 0:o.getCanvas)==null?void 0:a.call(o),i=t==null?void 0:t.getBoundingClientRect(),r=(c=this.parentElement)==null?void 0:c.getBoundingClientRect(),s=(u=(l=this.deck)==null?void 0:l.getCanvasContext)==null?void 0:u.call(l,e==null?void 0:e.id);if(s&&r){s.updatePosition();const[g,p]=s.getPosition(),[m,_]=s.getCSSSize();return{x:g-r.left,y:p-r.top,width:m,height:_}}return{x:i&&r?i.left-r.left:0,y:i&&r?i.top-r.top:0,width:(i==null?void 0:i.width)||((f=this.deck)==null?void 0:f.width)||0,height:(i==null?void 0:i.height)||((d=this.deck)==null?void 0:d.height)||0}}onEvent(e,t){var r,s;const i=Mi[t.type];if(i)for(const o of this.getWidgets()){const{viewId:a}=o;(!a||a===((r=e.viewport)==null?void 0:r.id))&&((s=o[i])==null||s.call(o,e,t))}}_setWidgets(e){const t={};for(const i of this.resolvedWidgets)t[i.id]=i;this.resolvedWidgets.length=0;for(const i of this.defaultWidgets)t[i.id]=null,this.resolvedWidgets.push(i);for(let i of e){const r=t[i.id];if(r===null){F.warn(`Multiple widgets with same id ${i.id}`)();continue}r?ru(r)!==ru(i)||r.viewId!==i.viewId||r.placement!==i.placement?(this._removeWidget(r),this._addWidget(i)):i!==r&&(r.setProps(i.props),i=r):this._addWidget(i),t[i.id]=null,this.resolvedWidgets.push(i)}for(const i in t){const r=t[i];r&&this._removeWidget(r)}this.widgets=e}_addWidget(e){const{viewId:t=null,placement:i=AS}=e,r=e.props._container??t;e.widgetManager=this,e.deck=this.deck,e.rootElement=e._onAdd({deck:this.deck,viewId:t}),e.rootElement&&this._getContainer(r,i).append(e.rootElement),e.updateHTML()}_removeWidget(e){var t;(t=e.onRemove)==null||t.call(e),e.rootElement&&e.rootElement.remove(),e.rootElement=void 0,e.deck=void 0,e.widgetManager=void 0}_getContainer(e,t){var o;if(e&&typeof e!="string")return e;const i=e||iu;let r=this.containers[i];r||(r=document.createElement("div"),r.style.pointerEvents="none",r.style.position="absolute",r.style.overflow="hidden",(o=this.parentElement)==null||o.append(r),this.containers[i]=r);let s=r.querySelector(`.${t}`);return s||(s=globalThis.document.createElement("div"),s.className=t,s.style.position="absolute",s.style.zIndex="2",Object.assign(s.style,TS[t]),r.append(s)),s}_updateContainers(){for(const e in this.containers){const t=this.lastViewports[e]||null,i=e===iu||t,r=this.containers[e];if(i){const s=this._getContainerBounds(t);r.style.display="block",r.style.left=`${s.x}px`,r.style.top=`${s.y}px`,r.style.width=`${s.width}px`,r.style.height=`${s.height}px`}else r.style.display="none"}}_getContainerBounds(e){var i,r;if(!e)return{x:0,y:0,width:((i=this.parentElement)==null?void 0:i.clientWidth)||this.deck.width,height:((r=this.parentElement)==null?void 0:r.clientHeight)||this.deck.height};const t=this.getCanvasBounds(e);return{x:t.x+e.x,y:t.y+e.y,width:e.width,height:e.height}}}function ru(n){var e;return(e=n.constructor.defaultProps)==null?void 0:e.id}function su(n,e){e&&Object.entries(e).map(([t,i])=>{t.startsWith("--")?n.style.setProperty(t,i):n.style[t]=i})}function CS(n,e){e&&Object.keys(e).map(t=>{t.startsWith("--")?n.style.removeProperty(t):n.style[t]=""})}class Ka{constructor(e){this.viewId=null;const{id:t,...i}=this.constructor.defaultProps;this.props=jh(t,i,e),this.id=this.props.id}setProps(e){const t=this.props,i=this.rootElement;i&&t.className!==e.className&&(t.className&&i.classList.remove(t.className),e.className&&i.classList.add(e.className)),i&&!se(t.style,e.style,1)&&(CS(i,t.style),su(i,e.style)),Object.assign(this.props,e),this.props.id===void 0&&delete this.props.id,this.updateHTML()}updateHTML(){this.rootElement&&this.onRenderHTML(this.rootElement)}get viewIds(){var e;return this.viewId?[this.viewId]:((e=this.deck)==null?void 0:e.getViews().map(t=>t.id))??[]}getViewState(e){var t,i;return((i=(t=this.deck)==null?void 0:t.viewManager)==null?void 0:i.getViewState(e))||{}}setViewState(e,t){var i;(i=this.deck)==null||i._onViewStateChange({viewId:e,viewState:t,interactionState:{}})}onCreateRootElement(){const e=["deck-widget",this.className,this.props.className],t=document.createElement("div");return e.filter(i=>typeof i=="string"&&i.length>0).forEach(i=>t.classList.add(i)),su(t,this.props.style),t}_onAdd(e){return this.onAdd(e)??this.onCreateRootElement()}onAdd(e){}onRemove(){}onViewportChange(e){}onRedraw(e){}onHover(e,t){}onClick(e,t){}onDrag(e,t){}onDragStart(e,t){}onDragEnd(e,t){}}Ka.defaultProps={id:"widget",style:{},_container:null,className:""};const MS={zIndex:"1",position:"absolute",pointerEvents:"none",color:"#a0a7b4",backgroundColor:"#29323c",padding:"10px",top:"0",left:"0",display:"none"};class Kh extends Ka{constructor(e={}){super(e),this.placement="fill",this.className="deck-tooltip",this.isVisible=!1,this.setProps(e)}onCreateRootElement(){const e=document.createElement("div");return e.className=this.className,Object.assign(e.style,MS),e}onRenderHTML(e){}onViewportChange(e){var t;this.isVisible&&e.id===((t=this.lastViewport)==null?void 0:t.id)&&!e.equals(this.lastViewport)&&this.setTooltip(null),this.lastViewport=e}onHover(e){var c;const{deck:t}=this,i=t&&t.props.getTooltip;if(!i)return;const r=i(e),s=(c=this.widgetManager)==null?void 0:c.getCanvasBounds(e.viewport),o=e.x+((s==null?void 0:s.x)||0),a=e.y+((s==null?void 0:s.y)||0);this.setTooltip(r,o,a)}setTooltip(e,t,i){const r=this.rootElement;if(r){if(typeof e=="string")r.innerText=e;else if(e)e.text&&(r.innerText=e.text),e.html&&(r.innerHTML=e.html),e.className&&(r.className=e.className);else{this.isVisible=!1,r.style.display="none";return}this.isVisible=!0,r.style.display="block",r.style.transform=`translate(${t}px, ${i}px)`,e&&typeof e=="object"&&"style"in e&&Object.assign(r.style,e.style)}}}Kh.defaultProps={...Ka.defaultProps,id:"default-tooltip"};class IS{constructor(e){this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap,this._createEventManager=e.createEventManager,this._getEventRoot=e.getEventRoot}finalize(){for(const e of Object.values(this.targets))e.eventManager.destroy(),e.presentationContext.destroy();this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap}syncCanvasEntries(e){const t=this._normalizeCanvasList(e.canvases),i={},r=[],s=new Map;for(const{canvas:a}of t){const c=this._getEventRoot(a);s.set(c,(s.get(c)||0)+1)}for(const{id:a,canvas:c}of t){const l=this._getEventRoot(c),u=s.get(l)===1?l:c;let f=this.targets[a];if(!f||f.device!==e.device||f.canvas!==c||f.eventRoot!==u){f==null||f.eventManager.destroy(),f==null||f.presentationContext.destroy();const d=e.device.createPresentationContext({id:a,canvas:c,useDevicePixels:e.useDevicePixels,autoResize:!0});f={id:a,device:e.device,canvas:c,eventRoot:u,presentationContext:d,eventManager:this._createEventManager(u)}}this._eventRootToCanvasId.set(u,a),this._eventRootToCanvasId.set(c,a),i[a]=f,r.push(a)}for(const[a,c]of Object.entries(this.targets))i[a]||(c.eventManager.destroy(),c.presentationContext.destroy());this.targets=i,this.order=r;const o=Object.fromEntries(Object.entries(i).map(([a,c])=>[a,c.eventManager]));this._haveSameEventManagers(o)||(this.eventManagers=o)}getCanvasIdFromEvent(e){return e?this._eventRootToCanvasId.get(e):void 0}getTarget(e){return this.targets[e||this.order[0]||zt]||null}_normalizeCanvasList(e=[]){const t=new Set;return e.map((i,r)=>{let s,o;return typeof i=="string"?(s=document.getElementById(i),U(s,`Canvas with id ${i} not found`),o=i):(s=i,o=s.id||`deckgl-canvas-${r}`),U(!t.has(o),`Duplicate canvas id ${o}`),t.add(o),{id:o,canvas:s}})}_haveSameEventManagers(e){const t=Object.keys(e),i=Object.keys(this.eventManagers);return t.length===i.length&&t.every(r=>e[r]===this.eventManagers[r])}}const RS={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}},BS=n=>({drawBuffersWEBGL(e){return n.drawBuffers(e)},COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067}),OS=n=>({VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES(){return n.createVertexArray()},deleteVertexArrayOES(e){return n.deleteVertexArray(e)},isVertexArrayOES(e){return n.isVertexArray(e)},bindVertexArrayOES(e){return n.bindVertexArray(e)}}),kS=n=>({VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE(...e){return n.drawArraysInstanced(...e)},drawElementsInstancedANGLE(...e){return n.drawElementsInstanced(...e)},vertexAttribDivisorANGLE(...e){return n.vertexAttribDivisor(...e)}});function DS(n=!0){const e=HTMLCanvasElement.prototype;if(!n&&e.originalGetContext){e.getContext=e.originalGetContext,e.originalGetContext=void 0;return}e.originalGetContext=e.getContext,e.getContext=function(t,i){if(t==="webgl"||t==="experimental-webgl"){const r=this.originalGetContext("webgl2",i);return r instanceof HTMLElement&&FS(r),r}return this.originalGetContext(t,i)}}function FS(n){n.getExtension("EXT_color_buffer_float");const e={...RS,WEBGL_disjoint_timer_query:n.getExtension("EXT_disjoint_timer_query_webgl2"),WEBGL_draw_buffers:BS(n),OES_vertex_array_object:OS(n),ANGLE_instanced_arrays:kS(n)},t=n.getExtension.bind(n);n.getExtension=function(r){const s=t(r);return s||(r in e?e[r]:null)};const i=n.getSupportedExtensions;n.getSupportedExtensions=function(){const r=i.apply(n)||[];return r==null?void 0:r.concat(Object.keys(e))}}let ou=!1;async function NS(){{Qa();return}}function $S(n,e){return Qa(),n}async function US(n){{Qa();return}}function zS(n){return null}function Qa(){ou||(ou=!0,S.warn("Import @luma.gl/webgl/debug before enabling WebGL debugging.")())}const an=1;class GS extends s_{constructor(){super(...arguments);h(this,"type","webgl")}enforceWebGL2(t){DS(t)}isSupported(){return typeof WebGL2RenderingContext<"u"}isDeviceHandle(t){return typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext?!0:(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext&&S.warn("WebGL1 is not supported",t)(),!1)}async attach(t,i={}){const{WebGLDevice:r}=await Fi(async()=>{const{WebGLDevice:a}=await Promise.resolve().then(()=>Eu);return{WebGLDevice:a}},void 0);if(t instanceof r)return t;const s=r.getDeviceFromContext(t);if(s)return s;if(!VS(t))throw new Error("Invalid WebGL2RenderingContext");i=au(i),await cu(i);const o=i.createCanvasContext===!0?{}:i.createCanvasContext;return new r({...i,_handle:t,createCanvasContext:{canvas:t.canvas,autoResize:!1,...o}})}async create(t={}){const{WebGLDevice:i}=await Fi(async()=>{const{WebGLDevice:r}=await Promise.resolve().then(()=>Eu);return{WebGLDevice:r}},void 0);t=au(t),await cu(t);try{const r=new i(t);S.groupCollapsed(an,`WebGLDevice ${r.id} created`)();const s=`${r._reused?"Reusing":"Created"} device with WebGL2 ${r.props.debug?"debug ":""}context: ${r.info.vendor}, ${r.info.renderer} for canvas: ${r.canvasContext.id}`;return S.probe(an,s)(),S.table(an,r.info)(),r}finally{S.groupEnd(an)(),S.info(an,"%cWebGL call tracing: luma.log.set('debug-webgl') ","color: white; background: blue; padding: 2px 6px; border-radius: 3px;")()}}}function VS(n){return typeof WebGL2RenderingContext<"u"&&n instanceof WebGL2RenderingContext?!0:!!(n&&typeof n.createVertexArray=="function")}const Ms=new GS;function au(n){return{...n,debug:n.debug??Vt.defaultProps.debug,debugWebGL:n.debugWebGL??Vt.defaultProps.debugWebGL,debugSpectorJS:n.debugSpectorJS??!!S.get("debug-spectorjs")}}async function cu(n){const e=[];(n.debugWebGL||n.debug)&&e.push(NS()),n.debugSpectorJS&&e.push(US());const t=await Promise.allSettled(e);for(const i of t)i.status==="rejected"&&S.error(`Failed to initialize debug libraries ${i.reason}`)()}const Ja={3042:!1,32773:new Float32Array([0,0,0,0]),32777:32774,34877:32774,32969:1,32968:0,32971:1,32970:0,3106:new Float32Array([0,0,0,0]),3107:[!0,!0,!0,!0],2884:!1,2885:1029,2929:!1,2931:1,2932:513,2928:new Float32Array([0,1]),2930:!0,3024:!0,35725:null,36006:null,36007:null,34229:null,34964:null,2886:2305,33170:4352,2849:1,32823:!1,32824:0,10752:0,32926:!1,32928:!1,32938:1,32939:!1,3089:!1,3088:new Int32Array([0,0,1024,1024]),2960:!1,2961:0,2968:4294967295,36005:4294967295,2962:519,2967:0,2963:4294967295,34816:519,36003:0,36004:4294967295,2964:7680,2965:7680,2966:7680,34817:7680,34818:7680,34819:7680,2978:[0,0,1024,1024],36389:null,36662:null,36663:null,35053:null,35055:null,35723:4352,36010:null,35977:!1,3333:4,3317:4,37440:!1,37441:!1,37443:37444,3330:0,3332:0,3331:0,3314:0,32878:0,3316:0,3315:0,32877:0},q=(n,e,t)=>e?n.enable(t):n.disable(t),lu=(n,e,t)=>n.hint(t,e),le=(n,e,t)=>n.pixelStorei(t,e),uu=(n,e,t)=>{const i=t===36006?36009:36008;return n.bindFramebuffer(i,e)},cn=(n,e,t)=>{const r={34964:34962,36662:36662,36663:36663,35053:35051,35055:35052}[t];n.bindBuffer(r,e)};function Is(n){return Array.isArray(n)||ArrayBuffer.isView(n)&&!(n instanceof DataView)}const jS={3042:q,32773:(n,e)=>n.blendColor(...e),32777:"blendEquation",34877:"blendEquation",32969:"blendFunc",32968:"blendFunc",32971:"blendFunc",32970:"blendFunc",3106:(n,e)=>n.clearColor(...e),3107:(n,e)=>n.colorMask(...e),2884:q,2885:(n,e)=>n.cullFace(e),2929:q,2931:(n,e)=>n.clearDepth(e),2932:(n,e)=>n.depthFunc(e),2928:(n,e)=>n.depthRange(...e),2930:(n,e)=>n.depthMask(e),3024:q,35723:lu,35725:(n,e)=>n.useProgram(e),36007:(n,e)=>n.bindRenderbuffer(36161,e),36389:(n,e)=>{var t;return(t=n.bindTransformFeedback)==null?void 0:t.call(n,36386,e)},34229:(n,e)=>n.bindVertexArray(e),36006:uu,36010:uu,34964:cn,36662:cn,36663:cn,35053:cn,35055:cn,2886:(n,e)=>n.frontFace(e),33170:lu,2849:(n,e)=>n.lineWidth(e),32823:q,32824:"polygonOffset",10752:"polygonOffset",35977:q,32926:q,32928:q,32938:"sampleCoverage",32939:"sampleCoverage",3089:q,3088:(n,e)=>n.scissor(...e),2960:q,2961:(n,e)=>n.clearStencil(e),2968:(n,e)=>n.stencilMaskSeparate(1028,e),36005:(n,e)=>n.stencilMaskSeparate(1029,e),2962:"stencilFuncFront",2967:"stencilFuncFront",2963:"stencilFuncFront",34816:"stencilFuncBack",36003:"stencilFuncBack",36004:"stencilFuncBack",2964:"stencilOpFront",2965:"stencilOpFront",2966:"stencilOpFront",34817:"stencilOpBack",34818:"stencilOpBack",34819:"stencilOpBack",2978:(n,e)=>n.viewport(...e),34383:q,10754:q,12288:q,12289:q,12290:q,12291:q,12292:q,12293:q,12294:q,12295:q,3333:le,3317:le,37440:le,37441:le,37443:le,3330:le,3332:le,3331:le,3314:le,32878:le,3316:le,3315:le,32877:le,framebuffer:(n,e)=>{const t=e&&"handle"in e?e.handle:e;return n.bindFramebuffer(36160,t)},blend:(n,e)=>e?n.enable(3042):n.disable(3042),blendColor:(n,e)=>n.blendColor(...e),blendEquation:(n,e)=>{const t=typeof e=="number"?[e,e]:e;n.blendEquationSeparate(...t)},blendFunc:(n,e)=>{const t=(e==null?void 0:e.length)===2?[...e,...e]:e;n.blendFuncSeparate(...t)},clearColor:(n,e)=>n.clearColor(...e),clearDepth:(n,e)=>n.clearDepth(e),clearStencil:(n,e)=>n.clearStencil(e),colorMask:(n,e)=>n.colorMask(...e),cull:(n,e)=>e?n.enable(2884):n.disable(2884),cullFace:(n,e)=>n.cullFace(e),depthTest:(n,e)=>e?n.enable(2929):n.disable(2929),depthFunc:(n,e)=>n.depthFunc(e),depthMask:(n,e)=>n.depthMask(e),depthRange:(n,e)=>n.depthRange(...e),dither:(n,e)=>e?n.enable(3024):n.disable(3024),derivativeHint:(n,e)=>{n.hint(35723,e)},frontFace:(n,e)=>n.frontFace(e),mipmapHint:(n,e)=>n.hint(33170,e),lineWidth:(n,e)=>n.lineWidth(e),polygonOffsetFill:(n,e)=>e?n.enable(32823):n.disable(32823),polygonOffset:(n,e)=>n.polygonOffset(...e),sampleCoverage:(n,e)=>n.sampleCoverage(e[0],e[1]||!1),scissorTest:(n,e)=>e?n.enable(3089):n.disable(3089),scissor:(n,e)=>n.scissor(...e),stencilTest:(n,e)=>e?n.enable(2960):n.disable(2960),stencilMask:(n,e)=>{e=Is(e)?e:[e,e];const[t,i]=e;n.stencilMaskSeparate(1028,t),n.stencilMaskSeparate(1029,i)},stencilFunc:(n,e)=>{e=Is(e)&&e.length===3?[...e,...e]:e;const[t,i,r,s,o,a]=e;n.stencilFuncSeparate(1028,t,i,r),n.stencilFuncSeparate(1029,s,o,a)},stencilOp:(n,e)=>{e=Is(e)&&e.length===3?[...e,...e]:e;const[t,i,r,s,o,a]=e;n.stencilOpSeparate(1028,t,i,r),n.stencilOpSeparate(1029,s,o,a)},viewport:(n,e)=>n.viewport(...e)};function W(n,e,t){return e[n]!==void 0?e[n]:t[n]}const WS={blendEquation:(n,e,t)=>n.blendEquationSeparate(W(32777,e,t),W(34877,e,t)),blendFunc:(n,e,t)=>n.blendFuncSeparate(W(32969,e,t),W(32968,e,t),W(32971,e,t),W(32970,e,t)),polygonOffset:(n,e,t)=>n.polygonOffset(W(32824,e,t),W(10752,e,t)),sampleCoverage:(n,e,t)=>n.sampleCoverage(W(32938,e,t),W(32939,e,t)),stencilFuncFront:(n,e,t)=>n.stencilFuncSeparate(1028,W(2962,e,t),W(2967,e,t),W(2963,e,t)),stencilFuncBack:(n,e,t)=>n.stencilFuncSeparate(1029,W(34816,e,t),W(36003,e,t),W(36004,e,t)),stencilOpFront:(n,e,t)=>n.stencilOpSeparate(1028,W(2964,e,t),W(2965,e,t),W(2966,e,t)),stencilOpBack:(n,e,t)=>n.stencilOpSeparate(1029,W(34817,e,t),W(34818,e,t),W(34819,e,t))},fu={enable:(n,e)=>n({[e]:!0}),disable:(n,e)=>n({[e]:!1}),pixelStorei:(n,e,t)=>n({[e]:t}),hint:(n,e,t)=>n({[e]:t}),useProgram:(n,e)=>n({35725:e}),bindRenderbuffer:(n,e,t)=>n({36007:t}),bindTransformFeedback:(n,e,t)=>n({36389:t}),bindVertexArray:(n,e)=>n({34229:e}),bindFramebuffer:(n,e,t)=>{switch(e){case 36160:return n({36006:t,36010:t});case 36009:return n({36006:t});case 36008:return n({36010:t});default:return null}},bindBuffer:(n,e,t)=>{const i={34962:[34964],36662:[36662],36663:[36663],35051:[35053],35052:[35055]}[e];return i?n({[i]:t}):{valueChanged:!0}},blendColor:(n,e,t,i,r)=>n({32773:new Float32Array([e,t,i,r])}),blendEquation:(n,e)=>n({32777:e,34877:e}),blendEquationSeparate:(n,e,t)=>n({32777:e,34877:t}),blendFunc:(n,e,t)=>n({32969:e,32968:t,32971:e,32970:t}),blendFuncSeparate:(n,e,t,i,r)=>n({32969:e,32968:t,32971:i,32970:r}),clearColor:(n,e,t,i,r)=>n({3106:new Float32Array([e,t,i,r])}),clearDepth:(n,e)=>n({2931:e}),clearStencil:(n,e)=>n({2961:e}),colorMask:(n,e,t,i,r)=>n({3107:[e,t,i,r]}),cullFace:(n,e)=>n({2885:e}),depthFunc:(n,e)=>n({2932:e}),depthRange:(n,e,t)=>n({2928:new Float32Array([e,t])}),depthMask:(n,e)=>n({2930:e}),frontFace:(n,e)=>n({2886:e}),lineWidth:(n,e)=>n({2849:e}),polygonOffset:(n,e,t)=>n({32824:e,10752:t}),sampleCoverage:(n,e,t)=>n({32938:e,32939:t}),scissor:(n,e,t,i,r)=>n({3088:new Int32Array([e,t,i,r])}),stencilMask:(n,e)=>n({2968:e,36005:e}),stencilMaskSeparate:(n,e,t)=>n({[e===1028?2968:36005]:t}),stencilFunc:(n,e,t,i)=>n({2962:e,2967:t,2963:i,34816:e,36003:t,36004:i}),stencilFuncSeparate:(n,e,t,i,r)=>n({[e===1028?2962:34816]:t,[e===1028?2967:36003]:i,[e===1028?2963:36004]:r}),stencilOp:(n,e,t,i)=>n({2964:e,2965:t,2966:i,34817:e,34818:t,34819:i}),stencilOpSeparate:(n,e,t,i,r)=>n({[e===1028?2964:34817]:t,[e===1028?2965:34818]:i,[e===1028?2966:34819]:r}),viewport:(n,e,t,i,r)=>n({2978:[e,t,i,r]})},Ae=(n,e)=>n.isEnabled(e),hu={3042:Ae,2884:Ae,2929:Ae,3024:Ae,32823:Ae,32926:Ae,32928:Ae,3089:Ae,2960:Ae,35977:Ae},HS=new Set([34016,36388,36387,35983,35368,34965,35739,35738,3074,34853,34854,34855,34856,34857,34858,34859,34860,34861,34862,34863,34864,34865,34866,34867,34868,35097,32873,35869,32874,34068]);function rn(n,e){var r;if(qS(e))return;const t={};for(const s in e){const o=Number(s),a=jS[s];a&&(typeof a=="string"?t[a]=!0:a(n,e[s],o))}const i=(r=n.lumaState)==null?void 0:r.cache;if(i)for(const s in t){const o=WS[s];o(n,e,i)}}function Qh(n,e=Ja){if(typeof e=="number"){const r=e,s=hu[r];return s?s(n,r):n.getParameter(r)}const t=Array.isArray(e)?e:Object.keys(e),i={};for(const r of t){const s=hu[r];i[r]=s?s(n,Number(r)):n.getParameter(Number(r))}return i}function YS(n){rn(n,Ja)}function qS(n){for(const e in n)return!1;return!0}function XS(n,e){if(n===e)return!0;if(du(n)&&du(e)&&n.length===e.length){for(let t=0;t<n.length;++t)if(n[t]!==e[t])return!1;return!0}return!1}function du(n){return Array.isArray(n)||ArrayBuffer.isView(n)}class ft{constructor(e,t){h(this,"gl");h(this,"program",null);h(this,"stateStack",[]);h(this,"enable",!0);h(this,"cache",null);h(this,"log");h(this,"initialized",!1);this.gl=e,this.log=(t==null?void 0:t.log)||(()=>{}),this._updateCache=this._updateCache.bind(this),Object.seal(this)}static get(e){return e.lumaState}push(e={}){this.stateStack.push({})}pop(){const e=this.stateStack[this.stateStack.length-1];rn(this.gl,e),this.stateStack.pop()}trackState(e,t){if(this.cache=t!=null&&t.copyState?Qh(e):Object.assign({},Ja),this.initialized)throw new Error("WebGLStateTracker");this.initialized=!0,this.gl.lumaState=this,KS(e);for(const i in fu){const r=fu[i];ZS(e,i,r)}gu(e,"getParameter"),gu(e,"isEnabled")}_updateCache(e){let t=!1,i;const r=this.stateStack.length>0?this.stateStack[this.stateStack.length-1]:null;for(const s in e){const o=e[s],a=this.cache[s];XS(o,a)||(t=!0,i=a,r&&!(s in r)&&(r[s]=a),this.cache[s]=o)}return{valueChanged:t,oldValue:i}}}function gu(n,e){const t=n[e].bind(n);n[e]=function(r){if(r===void 0||HS.has(r))return t(r);const s=ft.get(n);return r in s.cache||(s.cache[r]=t(r)),s.enable?s.cache[r]:t(r)},Object.defineProperty(n[e],"name",{value:`${e}-from-cache`,configurable:!1})}function ZS(n,e,t){if(!n[e])return;const i=n[e].bind(n);n[e]=function(...s){const o=ft.get(n),{valueChanged:a,oldValue:c}=t(o._updateCache,...s);return a&&i(...s),c},Object.defineProperty(n[e],"name",{value:`${e}-to-cache`,configurable:!1})}function KS(n){const e=n.useProgram.bind(n);n.useProgram=function(i){const r=ft.get(n);r.program!==i&&(e(i),r.program=i)}}function Xo(n){const e=n.luma||{_polyfilled:!1,extensions:{},softwareRenderer:!1};return e._polyfilled??(e._polyfilled=!1),e.extensions||(e.extensions={}),n.luma=e,e}function QS(n,e,t){let i="";const r=c=>{const l=c.statusMessage;l&&(i||(i=l))};n.addEventListener("webglcontextcreationerror",r,!1);const s=t.failIfMajorPerformanceCaveat!==!0,o={preserveDrawingBuffer:!0,...t,failIfMajorPerformanceCaveat:!0};let a=null;try{a||(a=n.getContext("webgl2",o)),!a&&o.failIfMajorPerformanceCaveat&&(i||(i="Only software GPU is available. Set `failIfMajorPerformanceCaveat: false` to allow."));let c=!1;if(!a&&s&&(o.failIfMajorPerformanceCaveat=!1,a=n.getContext("webgl2",o),c=!0),a||(a=n.getContext("webgl",{}),a&&(a=null,i||(i="Your browser only supports WebGL1"))),!a)throw i||(i="Your browser does not support WebGL"),new Error(`Failed to create WebGL context: ${i}`);const l=Xo(a);l.softwareRenderer=c;const{onContextLost:u,onContextRestored:f}=e;return n.addEventListener("webglcontextlost",d=>u(d),!1),n.addEventListener("webglcontextrestored",d=>f(d),!1),a}finally{n.removeEventListener("webglcontextcreationerror",r,!1)}}function yt(n,e,t){return t[e]===void 0&&(t[e]=n.getExtension(e)||null),t[e]}function JS(n,e){const t=n.getParameter(7936),i=n.getParameter(7937);yt(n,"WEBGL_debug_renderer_info",e);const r=e.WEBGL_debug_renderer_info,s=n.getParameter(r?r.UNMASKED_VENDOR_WEBGL:7936),o=n.getParameter(r?r.UNMASKED_RENDERER_WEBGL:7937),a=s||t,c=o||i,l=n.getParameter(7938),u=Jh(a,c),f=eP(a,c),d=tP(a,c);return{type:"webgl",gpu:u,gpuType:d,gpuBackend:f,vendor:a,renderer:c,version:l,shadingLanguage:"glsl",shadingLanguageVersion:300}}function Jh(n,e){return/NVIDIA/i.exec(n)||/NVIDIA/i.exec(e)?"nvidia":/INTEL/i.exec(n)||/INTEL/i.exec(e)?"intel":/Apple/i.exec(n)||/Apple/i.exec(e)?"apple":/AMD/i.exec(n)||/AMD/i.exec(e)||/ATI/i.exec(n)||/ATI/i.exec(e)?"amd":/SwiftShader/i.exec(n)||/SwiftShader/i.exec(e)?"software":"unknown"}function eP(n,e){return/Metal/i.exec(n)||/Metal/i.exec(e)?"metal":/ANGLE/i.exec(n)||/ANGLE/i.exec(e)?"opengl":"unknown"}function tP(n,e){if(/SwiftShader/i.exec(n)||/SwiftShader/i.exec(e))return"cpu";switch(Jh(n,e)){case"apple":return nP(n,e)?"integrated":"unknown";case"intel":return"integrated";case"software":return"cpu";case"unknown":return"unknown";default:return"discrete"}}function nP(n,e){return/Apple (M\d|A\d|GPU)/i.test(`${n} ${e}`)}function ed(n){switch(n){case"uint8":return 5121;case"sint8":return 5120;case"unorm8":return 5121;case"snorm8":return 5120;case"uint16":return 5123;case"sint16":return 5122;case"unorm16":return 5123;case"snorm16":return 5122;case"uint32":return 5125;case"sint32":return 5124;case"float16":return 5131;case"float32":return 5126}throw new Error(String(n))}const pn="WEBGL_compressed_texture_s3tc",mn="WEBGL_compressed_texture_s3tc_srgb",Ot="EXT_texture_compression_rgtc",kt="EXT_texture_compression_bptc",iP="WEBGL_compressed_texture_etc",rP="WEBGL_compressed_texture_astc",sP="WEBGL_compressed_texture_etc1",oP="WEBGL_compressed_texture_pvrtc",aP="WEBGL_compressed_texture_atc",cP="EXT_texture_norm16",pu="EXT_render_snorm",td="EXT_color_buffer_float",Rs="snorm8-renderable-webgl",Bs="norm16-renderable-webgl",Os="snorm16-renderable-webgl",ks="float16-renderable-webgl",wi="float32-renderable-webgl",lP="rgb9e5ufloat-renderable-webgl",ec={"float32-renderable-webgl":{extensions:[td]},"float16-renderable-webgl":{extensions:["EXT_color_buffer_half_float"]},"rgb9e5ufloat-renderable-webgl":{extensions:["WEBGL_render_shared_exponent"]},"snorm8-renderable-webgl":{extensions:[pu]},"norm16-webgl":{extensions:[cP]},"norm16-renderable-webgl":{features:["norm16-webgl"]},"snorm16-renderable-webgl":{features:["norm16-webgl"],extensions:[pu]},"float32-filterable":{extensions:["OES_texture_float_linear"]},"float16-filterable-webgl":{extensions:["OES_texture_half_float_linear"]},"texture-filterable-anisotropic-webgl":{extensions:["EXT_texture_filter_anisotropic"]},"texture-blend-float-webgl":{extensions:["EXT_float_blend"]},"texture-compression-bc":{extensions:[pn,mn,Ot,kt]},"texture-compression-bc5-webgl":{extensions:[Ot]},"texture-compression-bc7-webgl":{extensions:[kt]},"texture-compression-etc2":{extensions:[iP]},"texture-compression-astc":{extensions:[rP]},"texture-compression-etc1-webgl":{extensions:[sP]},"texture-compression-pvrtc-webgl":{extensions:[oP]},"texture-compression-atc-webgl":{extensions:[aP]}};function uP(n){return n in ec}function nd(n,e,t){return id(n,e,t,new Set)}function id(n,e,t,i){const r=ec[e];if(!r||i.has(e))return!1;i.add(e);const s=(r.features||[]).every(o=>id(n,o,t,i));return i.delete(e),s?(r.extensions||[]).every(o=>!!yt(n,o,t)):!1}const jr={r8unorm:{gl:33321,rb:!0},r8snorm:{gl:36756,r:Rs},r8uint:{gl:33330,rb:!0},r8sint:{gl:33329,rb:!0},rg8unorm:{gl:33323,rb:!0},rg8snorm:{gl:36757,r:Rs},rg8uint:{gl:33336,rb:!0},rg8sint:{gl:33335,rb:!0},r16uint:{gl:33332,rb:!0},r16sint:{gl:33331,rb:!0},r16float:{gl:33325,rb:!0,r:ks},r16unorm:{gl:33322,rb:!0,r:Bs},r16snorm:{gl:36760,r:Os},"rgba4unorm-webgl":{gl:32854,rb:!0},"rgb565unorm-webgl":{gl:36194,rb:!0},"rgb5a1unorm-webgl":{gl:32855,rb:!0},"rgb8unorm-webgl":{gl:32849},"rgb8snorm-webgl":{gl:36758},rgba8unorm:{gl:32856},"rgba8unorm-srgb":{gl:35907},rgba8snorm:{gl:36759,r:Rs},rgba8uint:{gl:36220},rgba8sint:{gl:36238},bgra8unorm:{},"bgra8unorm-srgb":{},rg16uint:{gl:33338},rg16sint:{gl:33337},rg16float:{gl:33327,rb:!0,r:ks},rg16unorm:{gl:33324,r:Bs},rg16snorm:{gl:36761,r:Os},r32uint:{gl:33334,rb:!0},r32sint:{gl:33333,rb:!0},r32float:{gl:33326,r:wi},rgb9e5ufloat:{gl:35901,r:lP},rg11b10ufloat:{gl:35898,rb:!0},rgb10a2unorm:{gl:32857,rb:!0},rgb10a2uint:{gl:36975,rb:!0},"rgb16unorm-webgl":{gl:32852,r:!1},"rgb16snorm-webgl":{gl:36762,r:!1},rg32uint:{gl:33340,rb:!0},rg32sint:{gl:33339,rb:!0},rg32float:{gl:33328,rb:!0,r:wi},rgba16uint:{gl:36214,rb:!0},rgba16sint:{gl:36232,rb:!0},rgba16float:{gl:34842,r:ks},rgba16unorm:{gl:32859,rb:!0,r:Bs},rgba16snorm:{gl:36763,r:Os},"rgb32float-webgl":{gl:34837,x:td,r:wi,dataFormat:6407,types:[5126]},rgba32uint:{gl:36208,rb:!0},rgba32sint:{gl:36226,rb:!0},rgba32float:{gl:34836,rb:!0,r:wi},stencil8:{gl:36168,rb:!0},depth16unorm:{gl:33189,dataFormat:6402,types:[5123],rb:!0},depth24plus:{gl:33190,dataFormat:6402,types:[5125]},depth32float:{gl:36012,dataFormat:6402,types:[5126],rb:!0},"depth24plus-stencil8":{gl:35056,rb:!0,depthTexture:!0,dataFormat:34041,types:[34042]},"depth32float-stencil8":{gl:36013,dataFormat:34041,types:[36269],rb:!0},"bc1-rgb-unorm-webgl":{gl:33776,x:pn},"bc1-rgb-unorm-srgb-webgl":{gl:35916,x:mn},"bc1-rgba-unorm":{gl:33777,x:pn},"bc1-rgba-unorm-srgb":{gl:35916,x:mn},"bc2-rgba-unorm":{gl:33778,x:pn},"bc2-rgba-unorm-srgb":{gl:35918,x:mn},"bc3-rgba-unorm":{gl:33779,x:pn},"bc3-rgba-unorm-srgb":{gl:35919,x:mn},"bc4-r-unorm":{gl:36283,x:Ot},"bc4-r-snorm":{gl:36284,x:Ot},"bc5-rg-unorm":{gl:36285,x:Ot},"bc5-rg-snorm":{gl:36286,x:Ot},"bc6h-rgb-ufloat":{gl:36495,x:kt},"bc6h-rgb-float":{gl:36494,x:kt},"bc7-rgba-unorm":{gl:36492,x:kt},"bc7-rgba-unorm-srgb":{gl:36493,x:kt},"etc2-rgb8unorm":{gl:37492},"etc2-rgb8unorm-srgb":{gl:37494},"etc2-rgb8a1unorm":{gl:37496},"etc2-rgb8a1unorm-srgb":{gl:37497},"etc2-rgba8unorm":{gl:37493},"etc2-rgba8unorm-srgb":{gl:37495},"eac-r11unorm":{gl:37488},"eac-r11snorm":{gl:37489},"eac-rg11unorm":{gl:37490},"eac-rg11snorm":{gl:37491},"astc-4x4-unorm":{gl:37808},"astc-4x4-unorm-srgb":{gl:37840},"astc-5x4-unorm":{gl:37809},"astc-5x4-unorm-srgb":{gl:37841},"astc-5x5-unorm":{gl:37810},"astc-5x5-unorm-srgb":{gl:37842},"astc-6x5-unorm":{gl:37811},"astc-6x5-unorm-srgb":{gl:37843},"astc-6x6-unorm":{gl:37812},"astc-6x6-unorm-srgb":{gl:37844},"astc-8x5-unorm":{gl:37813},"astc-8x5-unorm-srgb":{gl:37845},"astc-8x6-unorm":{gl:37814},"astc-8x6-unorm-srgb":{gl:37846},"astc-8x8-unorm":{gl:37815},"astc-8x8-unorm-srgb":{gl:37847},"astc-10x5-unorm":{gl:37816},"astc-10x5-unorm-srgb":{gl:37848},"astc-10x6-unorm":{gl:37817},"astc-10x6-unorm-srgb":{gl:37849},"astc-10x8-unorm":{gl:37818},"astc-10x8-unorm-srgb":{gl:37850},"astc-10x10-unorm":{gl:37819},"astc-10x10-unorm-srgb":{gl:37851},"astc-12x10-unorm":{gl:37820},"astc-12x10-unorm-srgb":{gl:37852},"astc-12x12-unorm":{gl:37821},"astc-12x12-unorm-srgb":{gl:37853},"pvrtc-rgb4unorm-webgl":{gl:35840},"pvrtc-rgba4unorm-webgl":{gl:35842},"pvrtc-rgb2unorm-webgl":{gl:35841},"pvrtc-rgba2unorm-webgl":{gl:35843},"etc1-rbg-unorm-webgl":{gl:36196},"atc-rgb-unorm-webgl":{gl:35986},"atc-rgba-unorm-webgl":{gl:35986},"atc-rgbai-unorm-webgl":{gl:34798}};function fP(n,e,t){let i=e.create;const r=jr[e.format];(r==null?void 0:r.gl)===void 0&&(i=!1),r!=null&&r.x&&(i=i&&!!yt(n,r.x,t)),e.format==="stencil8"&&(i=!1);const s=(r==null?void 0:r.r)===!1?!1:(r==null?void 0:r.r)===void 0||nd(n,r.r,t),o=i&&e.render&&s&&hP(n,e.format,t);return{format:e.format,create:i&&e.create,render:o,filter:i&&e.filter,blend:i&&e.blend,store:i&&e.store}}function hP(n,e,t){const i=jr[e],r=i==null?void 0:i.gl;if(r===void 0||i!=null&&i.x&&!yt(n,i.x,t))return!1;const s=n.getParameter(32873),o=n.getParameter(36006),a=n.createTexture(),c=n.createFramebuffer();if(!a||!c)return!1;const l=0;let u=Number(n.getError());for(;u!==l;)u=n.getError();let f=!1;try{if(n.bindTexture(3553,a),n.texStorage2D(3553,1,r,1,1),Number(n.getError())!==l)return!1;n.bindFramebuffer(36160,c),n.framebufferTexture2D(36160,36064,3553,a,0),f=Number(n.checkFramebufferStatus(36160))===36053&&Number(n.getError())===l}finally{n.bindFramebuffer(36160,o),n.deleteFramebuffer(c),n.bindTexture(3553,s),n.deleteTexture(a)}return f}function rd(n){var r;const e=jr[n],t=pP(n),i=ye.getInfo(n);return i.compressed&&(e.dataFormat=t),{internalFormat:t,format:(e==null?void 0:e.dataFormat)||gP(i.channels,i.integer,i.normalized,t),type:i.dataType?ed(i.dataType):((r=e==null?void 0:e.types)==null?void 0:r[0])||5121,compressed:i.compressed||!1}}function dP(n){switch(ye.getInfo(n).attachment){case"depth":return 36096;case"stencil":return 36128;case"depth-stencil":return 33306;default:throw new Error(`Not a depth stencil format: ${n}`)}}function gP(n,e,t,i){if(i===6408||i===6407)return i;switch(n){case"r":return e&&!t?36244:6403;case"rg":return e&&!t?33320:33319;case"rgb":return e&&!t?36248:6407;case"rgba":return e&&!t?36249:6408;case"bgra":throw new Error("bgra pixels not supported by WebGL");default:return 6408}}function pP(n){const e=jr[n],t=e==null?void 0:e.gl;if(t===void 0)throw new Error(`Unsupported texture format ${n}`);return t}const mu={"depth-clip-control":"EXT_depth_clamp","timestamp-query":"EXT_disjoint_timer_query_webgl2","compilation-status-async-webgl":"KHR_parallel_shader_compile","html-in-canvas":n=>tb()&&typeof n.texElementImage2D=="function","polygon-mode-webgl":"WEBGL_polygon_mode","provoking-vertex-webgl":"WEBGL_provoking_vertex","shader-clip-cull-distance-webgl":"WEBGL_clip_cull_distance","shader-noperspective-interpolation-webgl":"NV_shader_noperspective_interpolation","shader-conservative-depth-webgl":"EXT_conservative_depth"};class mP extends eb{constructor(t,i,r){super([],r);h(this,"gl");h(this,"extensions");h(this,"testedFeatures",new Set);this.gl=t,this.extensions=i,yt(t,"EXT_color_buffer_float",i)}*[Symbol.iterator](){const t=this.getFeatures();for(const i of t)this.has(i)&&(yield i);return[]}has(t){var i;return(i=this.disabledFeatures)!=null&&i[t]?!1:(this.testedFeatures.has(t)||(this.testedFeatures.add(t),uP(t)&&nd(this.gl,t,this.extensions)&&this.features.add(t),this.getWebGLFeature(t)&&this.features.add(t)),this.features.has(t))}initializeFeatures(){const t=this.getFeatures().filter(i=>i!=="polygon-mode-webgl");for(const i of t)this.has(i)}getFeatures(){return[...Object.keys(mu),...Object.keys(ec)]}getWebGLFeature(t){const i=mu[t];return typeof i=="string"?!!yt(this.gl,i,this.extensions):typeof i=="function"?i(this.gl):!!i}}class _P extends X_{constructor(t){super();h(this,"gl");h(this,"limits",{});this.gl=t}get maxTextureDimension1D(){return 0}get maxTextureDimension2D(){return this.getParameter(3379)}get maxTextureDimension3D(){return this.getParameter(32883)}get maxTextureArrayLayers(){return this.getParameter(35071)}get maxBindGroups(){return 0}get maxBindGroupsPlusVertexBuffers(){return 0}get maxBindingsPerBindGroup(){return 0}get maxDynamicUniformBuffersPerPipelineLayout(){return 0}get maxDynamicStorageBuffersPerPipelineLayout(){return 0}get maxSampledTexturesPerShaderStage(){return this.getParameter(35660)}get maxSamplersPerShaderStage(){return this.getParameter(35661)}get maxStorageBuffersPerShaderStage(){return 0}get maxStorageBuffersInVertexStage(){return 0}get maxStorageBuffersInFragmentStage(){return 0}get maxStorageTexturesPerShaderStage(){return 0}get maxStorageTexturesInVertexStage(){return 0}get maxStorageTexturesInFragmentStage(){return 0}get maxUniformBuffersPerShaderStage(){return this.getParameter(35375)}get maxUniformBufferBindingSize(){return this.getParameter(35376)}get maxStorageBufferBindingSize(){return 0}get maxBufferSize(){return Number.MAX_SAFE_INTEGER}get minUniformBufferOffsetAlignment(){return this.getParameter(35380)}get minStorageBufferOffsetAlignment(){return 0}get maxVertexBuffers(){return 16}get maxVertexAttributes(){return this.getParameter(34921)}get maxVertexBufferArrayStride(){return 2048}get maxInterStageShaderVariables(){return this.getParameter(35659)}get maxColorAttachments(){return this.getParameter(36063)}get maxColorAttachmentBytesPerSample(){return 0}get maxComputeWorkgroupStorageSize(){return 0}get maxComputeInvocationsPerWorkgroup(){return 0}get maxComputeWorkgroupSizeX(){return 0}get maxComputeWorkgroupSizeY(){return 0}get maxComputeWorkgroupSizeZ(){return 0}get maxComputeWorkgroupsPerDimension(){return 0}getParameter(t){return this.limits[t]===void 0&&(this.limits[t]=this.gl.getParameter(t)),this.limits[t]||0}}class En extends Zi{constructor(t,i){super(t,i);h(this,"device");h(this,"gl");h(this,"handle");h(this,"colorAttachments",[]);h(this,"depthStencilAttachment",null);const r=i.handle,s=r===null;this.device=t,this.gl=t.gl,this.handle=r||s?r:this.gl.createFramebuffer(),s||(t._setWebGLDebugMetadata(this.handle,this,{spector:this.props}),i.handle||(this.autoCreateAttachmentTextures(),this.updateAttachments()))}destroy(){super.destroy(),!this.destroyed&&this.handle!==null&&!this.props.handle&&this.gl.deleteFramebuffer(this.handle)}updateAttachments(){const t=this.gl.bindFramebuffer(36160,this.handle);for(let i=0;i<this.colorAttachments.length;++i){const r=this.colorAttachments[i];if(r){const s=36064+i;this._attachTextureView(s,r)}}if(this.depthStencilAttachment){const i=dP(this.depthStencilAttachment.props.format);this._attachTextureView(i,this.depthStencilAttachment)}if(this.device.props.debug){const i=this.gl.checkFramebufferStatus(36160);if(i!==36053)throw new Error(`Framebuffer ${yP(i)}`)}this.gl.bindFramebuffer(36160,t)}_attachTextureView(t,i){const{gl:r}=this.device,{texture:s}=i,o=i.props.baseMipLevel,a=i.props.baseArrayLayer;switch(r.bindTexture(s.glTarget,s.handle),s.glTarget){case 35866:case 32879:r.framebufferTextureLayer(36160,t,s.handle,o,a);break;case 34067:const c=bP(a);r.framebufferTexture2D(36160,t,c,s.handle,o);break;case 3553:r.framebufferTexture2D(36160,t,3553,s.handle,o);break;default:throw new Error("Illegal texture type")}r.bindTexture(s.glTarget,null)}resizeAttachments(t,i){if(this.handle===null){this.width=t,this.height=i;return}super.resizeAttachments(t,i)}}function bP(n){return n<34069?n+34069:n}function yP(n){switch(n){case 36053:return"success";case 36054:return"Mismatched attachments";case 36055:return"No attachments";case 36057:return"Height/width mismatch";case 36061:return"Unsupported or split attachments";case 36182:return"Samples mismatch";default:return`${n}`}}class wP extends zf{constructor(t,i){super(i);h(this,"device");h(this,"handle",null);h(this,"_framebuffer",null);this.device=t,this._setAutoCreatedCanvasId(`${this.device.id}-canvas`),this._configureDevice()}get[Symbol.toStringTag](){return"WebGLCanvasContext"}_configureDevice(){var i,r,s;(this.drawingBufferWidth!==((i=this._framebuffer)==null?void 0:i.width)||this.drawingBufferHeight!==((r=this._framebuffer)==null?void 0:r.height))&&((s=this._framebuffer)==null||s.resize([this.drawingBufferWidth,this.drawingBufferHeight]))}_getCurrentFramebuffer(){return this._framebuffer||(this._framebuffer=new En(this.device,{id:"canvas-context-framebuffer",handle:null,width:this.drawingBufferWidth,height:this.drawingBufferHeight})),this._framebuffer}}class vP extends cb{constructor(t,i={}){super(i);h(this,"device");h(this,"handle",null);h(this,"context2d");this.device=t;const r=`${this[Symbol.toStringTag]}(${this.id})`;if(!this.device.getDefaultCanvasContext().offscreenCanvas)throw new Error(`${r}: WebGL PresentationContext requires the default CanvasContext canvas to be an OffscreenCanvas`);const o=this.canvas.getContext("2d");if(!o)throw new Error(`${r}: Failed to create 2d presentation context`);this.context2d=o,this._setAutoCreatedCanvasId(`${this.device.id}-presentation-canvas`),this._configureDevice(),this._startObservers()}get[Symbol.toStringTag](){return"WebGLPresentationContext"}present(){this._resizeDrawingBufferIfNeeded(),this.device.submit();const t=this.device.getDefaultCanvasContext(),[i,r]=t.getDrawingBufferSize();if(!(this.drawingBufferWidth===0||this.drawingBufferHeight===0||i===0||r===0||t.canvas.width===0||t.canvas.height===0)){if(i!==this.drawingBufferWidth||r!==this.drawingBufferHeight||t.canvas.width!==this.drawingBufferWidth||t.canvas.height!==this.drawingBufferHeight)throw new Error(`${this[Symbol.toStringTag]}(${this.id}): Default canvas context size ${i}x${r} does not match presentation size ${this.drawingBufferWidth}x${this.drawingBufferHeight}`);this.context2d.clearRect(0,0,this.drawingBufferWidth,this.drawingBufferHeight),this.context2d.drawImage(t.canvas,0,0)}}_configureDevice(){}_getCurrentFramebuffer(t){const i=this.device.getDefaultCanvasContext();return i.setDrawingBufferSize(this.drawingBufferWidth,this.drawingBufferHeight),i.getCurrentFramebuffer(t)}}const Ds={};function xP(n="id"){Ds[n]=Ds[n]||1;const e=Ds[n]++;return`${n}-${e}`}class Sn extends k{constructor(t,i={}){super(t,i);h(this,"device");h(this,"gl");h(this,"handle");h(this,"glTarget");h(this,"glUsage");h(this,"glIndexType",5123);h(this,"byteLength",0);h(this,"bytesUsed",0);this.device=t,this.gl=this.device.gl;const r=typeof i=="object"?i.handle:void 0;this.handle=r||this.gl.createBuffer(),t._setWebGLDebugMetadata(this.handle,this,{spector:{...this.props,data:typeof this.props.data}}),this.glTarget=EP(this.props.usage),this.glUsage=SP(this.props.usage),this.glIndexType=this.props.indexType==="uint32"?5125:5123,i.data?this._initWithData(i.data,i.byteOffset,i.byteLength):this._initWithByteLength(i.byteLength||0)}destroy(){!this.destroyed&&this.handle&&(this.removeStats(),this.props.handle?this.trackDeallocatedReferencedMemory("Buffer"):(this.trackDeallocatedMemory(),this.gl.deleteBuffer(this.handle)),this.destroyed=!0,this.handle=null)}_initWithData(t,i=0,r=t.byteLength+i){const s=this.glTarget;this.gl.bindBuffer(s,this.handle),this.gl.bufferData(s,r,this.glUsage),this.gl.bufferSubData(s,i,t),this.gl.bindBuffer(s,null),this.bytesUsed=r,this.byteLength=r,this._setDebugData(t,i,r),this.props.handle?this.trackReferencedMemory(r,"Buffer"):this.trackAllocatedMemory(r)}_initWithByteLength(t){let i=t;t===0&&(i=new Float32Array(0));const r=this.glTarget;return this.gl.bindBuffer(r,this.handle),this.gl.bufferData(r,i,this.glUsage),this.gl.bindBuffer(r,null),this.bytesUsed=t,this.byteLength=t,this._setDebugData(null,0,t),this.props.handle?this.trackReferencedMemory(t,"Buffer"):this.trackAllocatedMemory(t),this}write(t,i=0){const r=ArrayBuffer.isView(t)?t:new Uint8Array(t),s=36663;this.gl.bindBuffer(s,this.handle),this.gl.bufferSubData(s,i,r),this.gl.bindBuffer(s,null),this._setDebugData(t,i,t.byteLength)}async mapAndWriteAsync(t,i=0,r=this.byteLength-i){const s=new ArrayBuffer(r);await t(s,"copied"),this.write(s,i)}async readAsync(t=0,i){return this.readSyncWebGL(t,i)}async mapAndReadAsync(t,i=0,r){const s=await this.readAsync(i,r);return await t(s.buffer,"copied")}readSyncWebGL(t=0,i){i=i??this.byteLength-t;const r=new Uint8Array(i),s=0;return this.gl.bindBuffer(36662,this.handle),this.gl.getBufferSubData(36662,t,r,s,i),this.gl.bindBuffer(36662,null),this._setDebugData(r,t,i),r}}function EP(n){return n&k.INDEX?34963:n&k.VERTEX?34962:n&k.UNIFORM?35345:34962}function SP(n){return n&k.INDEX||n&k.VERTEX?35044:n&k.UNIFORM?35048:35044}function PP(n){var i;const e=n.split(/\r?\n/),t=[];for(const r of e){if(r.length<=1)continue;const s=r.trim(),o=r.split(":"),a=(i=o[0])==null?void 0:i.trim();if(o.length===2){const[p,m]=o;if(!p||!m){t.push({message:s,type:vi(a||"info"),lineNum:0,linePos:0});continue}t.push({message:m.trim(),type:vi(p),lineNum:0,linePos:0});continue}const[c,l,u,...f]=o;if(!c||!l||!u){t.push({message:o.slice(1).join(":").trim()||s,type:vi(a||"info"),lineNum:0,linePos:0});continue}let d=parseInt(u,10);Number.isNaN(d)&&(d=0);let g=parseInt(l,10);Number.isNaN(g)&&(g=0),t.push({message:f.join(":").trim(),type:vi(c),lineNum:d,linePos:g})}return t}function vi(n){const e=["warning","error","info"],t=n.toLowerCase();return e.includes(t)?t:"info"}class TP extends Xi{constructor(t,i){super(t,i);h(this,"device");h(this,"handle");h(this,"_compilationInfoLog","");this.device=t;const r=this.props.handle;switch(this.props.stage){case"vertex":this.handle=r||this.device.gl.createShader(35633);break;case"fragment":this.handle=r||this.device.gl.createShader(35632);break;default:throw new Error(this.props.stage)}t._setWebGLDebugMetadata(this.handle,this,{spector:this.props});const s=this._compile(this.source);s&&typeof s.catch=="function"&&s.catch(()=>{this.compilationStatus="error"})}destroy(){this.handle&&(this.removeStats(),this.device.gl.deleteShader(this.handle),this.destroyed=!0,this.handle.destroyed=!0)}get asyncCompilationStatus(){return this._waitForCompilationComplete().then(()=>(this._getCompilationStatus(),this.compilationStatus))}async getCompilationInfo(){return await this._waitForCompilationComplete(),this.getCompilationInfoSync()}getCompilationInfoSync(){const t=this._getCompilationInfoLog();return t?PP(t):[]}getTranslatedSource(){const i=this.device.getExtension("WEBGL_debug_shaders").WEBGL_debug_shaders;return(i==null?void 0:i.getTranslatedShaderSource(this.handle))||null}_compile(t){t=t.startsWith("#version ")?t:`#version 300 es
${t}`;const{gl:i}=this.device;if(i.shaderSource(this.handle,t),i.compileShader(this.handle),!this.device.props.debug){this.compilationStatus="pending";return}if(!this.device.features.has("compilation-status-async-webgl")){if(this._getCompilationStatus(),this.debugShader(),this.compilationStatus==="error")throw new Error(this._getCompilationErrorMessage(t));return}return S.once(1,"Shader compilation is asynchronous")(),this._waitForCompilationComplete().then(()=>{S.info(2,`Shader ${this.id} - async compilation complete: ${this.compilationStatus}`)(),this._getCompilationStatus(),this.debugShader()})}async _waitForCompilationComplete(){const t=async s=>await new Promise(o=>setTimeout(o,s));if(!this.device.features.has("compilation-status-async-webgl")){await t(10);return}const{gl:r}=this.device;for(;;){if(r.getShaderParameter(this.handle,37297))return;await t(10)}}_getCompilationStatus(){this.compilationStatus=this.device.gl.getShaderParameter(this.handle,35713)?"success":"error",this.compilationStatus==="error"&&this._getCompilationInfoLog()}_getCompilationErrorMessage(t){var f;const i=`${this.props.stage} shader ${this.props.id}`,r=AP(this._getCompilationInfoLog()),s=this.getCompilationInfoSync(),o=s.find(d=>d.type==="error"&&d.message.trim())||s.find(d=>d.message.trim())||s.find(d=>d.type==="error")||s[0];if(!o)return r?`GLSL compilation errors in ${i}: ${r}`:`GLSL compilation errors in ${i}: WebGL did not provide a shader compiler log`;const a=o.lineNum?(f=t.split(/\r?\n/)[o.lineNum-1])==null?void 0:f.trim():void 0,c=o.lineNum?` line ${o.lineNum}`:"",l=a?`
Source: ${a}`:"",u=o.message.trim()||r||"WebGL did not provide a shader compiler log";return`GLSL compilation errors in ${i}:${c}: ${u}${l}`}_getCompilationInfoLog(){var i;const t=(i=this.device.gl.getShaderInfoLog(this.handle))==null?void 0:i.trim();return t&&(this._compilationInfoLog=t),this._compilationInfoLog}}function AP(n){var e;return(e=n.split(/\r?\n/).find(t=>t.trim()))==null?void 0:e.trim()}function LP(n,e,t,i){if(RP(e))return i(n);const r=n;r.pushState();try{return CP(n,e),rn(r.gl,t),i(n)}finally{r.popState()}}function CP(n,e){const t=n,{gl:i}=t;if(e.cullMode)switch(e.cullMode){case"none":i.disable(2884);break;case"front":i.enable(2884),i.cullFace(1028);break;case"back":i.enable(2884),i.cullFace(1029);break}if(e.frontFace&&i.frontFace(ht("frontFace",e.frontFace,{ccw:2305,cw:2304})),e.unclippedDepth&&n.features.has("depth-clip-control")&&i.enable(34383),e.depthBias!==void 0&&(i.enable(32823),i.polygonOffset(e.depthBias,e.depthBiasSlopeScale||0)),e.provokingVertex&&n.features.has("provoking-vertex-webgl")){const s=t.getExtension("WEBGL_provoking_vertex").WEBGL_provoking_vertex,o=ht("provokingVertex",e.provokingVertex,{first:36429,last:36430});s==null||s.provokingVertexWEBGL(o)}if((e.polygonMode||e.polygonOffsetLine)&&n.features.has("polygon-mode-webgl")){if(e.polygonMode){const s=t.getExtension("WEBGL_polygon_mode").WEBGL_polygon_mode,o=ht("polygonMode",e.polygonMode,{fill:6914,line:6913});s==null||s.polygonModeWEBGL(1028,o),s==null||s.polygonModeWEBGL(1029,o)}e.polygonOffsetLine&&i.enable(10754)}if(n.features.has("shader-clip-cull-distance-webgl")&&(e.clipDistance0&&i.enable(12288),e.clipDistance1&&i.enable(12289),e.clipDistance2&&i.enable(12290),e.clipDistance3&&i.enable(12291),e.clipDistance4&&i.enable(12292),e.clipDistance5&&i.enable(12293),e.clipDistance6&&i.enable(12294),e.clipDistance7&&i.enable(12295)),e.depthWriteEnabled!==void 0&&i.depthMask(IP("depthWriteEnabled",e.depthWriteEnabled)),e.depthCompare&&(e.depthCompare!=="always"?i.enable(2929):i.disable(2929),i.depthFunc(Zo("depthCompare",e.depthCompare))),e.clearDepth!==void 0&&i.clearDepth(e.clearDepth),e.stencilWriteMask){const r=e.stencilWriteMask;i.stencilMaskSeparate(1028,r),i.stencilMaskSeparate(1029,r)}if(e.stencilReadMask&&S.warn("stencilReadMask not supported under WebGL"),e.stencilCompare){const r=e.stencilReadMask||4294967295,s=Zo("depthCompare",e.stencilCompare);e.stencilCompare!=="always"?i.enable(2960):i.disable(2960),i.stencilFuncSeparate(1028,s,0,r),i.stencilFuncSeparate(1029,s,0,r)}if(e.stencilPassOperation&&e.stencilFailOperation&&e.stencilDepthFailOperation){const r=Fs("stencilPassOperation",e.stencilPassOperation),s=Fs("stencilFailOperation",e.stencilFailOperation),o=Fs("stencilDepthFailOperation",e.stencilDepthFailOperation);i.stencilOpSeparate(1028,s,o,r),i.stencilOpSeparate(1029,s,o,r)}switch(e.blend){case!0:i.enable(3042);break;case!1:i.disable(3042);break}if(e.blendColorOperation||e.blendAlphaOperation){const r=_u("blendColorOperation",e.blendColorOperation||"add"),s=_u("blendAlphaOperation",e.blendAlphaOperation||"add");i.blendEquationSeparate(r,s);const o=xi("blendColorSrcFactor",e.blendColorSrcFactor||"one"),a=xi("blendColorDstFactor",e.blendColorDstFactor||"zero"),c=xi("blendAlphaSrcFactor",e.blendAlphaSrcFactor||"one"),l=xi("blendAlphaDstFactor",e.blendAlphaDstFactor||"zero");i.blendFuncSeparate(o,a,c,l)}}function Zo(n,e){return ht(n,e,{never:512,less:513,equal:514,"less-equal":515,greater:516,"not-equal":517,"greater-equal":518,always:519})}function Fs(n,e){return ht(n,e,{keep:7680,zero:0,replace:7681,invert:5386,"increment-clamp":7682,"decrement-clamp":7683,"increment-wrap":34055,"decrement-wrap":34056})}function _u(n,e){return ht(n,e,{add:32774,subtract:32778,"reverse-subtract":32779,min:32775,max:32776})}function xi(n,e,t="color"){return ht(n,e,{one:1,zero:0,src:768,"one-minus-src":769,dst:774,"one-minus-dst":775,"src-alpha":770,"one-minus-src-alpha":771,"dst-alpha":772,"one-minus-dst-alpha":773,"src-alpha-saturated":776,constant:t==="color"?32769:32771,"one-minus-constant":t==="color"?32770:32772,src1:768,"one-minus-src1":769,"src1-alpha":770,"one-minus-src1-alpha":771})}function MP(n,e){return`Illegal parameter ${e} for ${n}`}function ht(n,e,t){if(!(e in t))throw new Error(MP(n,e));return t[e]}function IP(n,e){return e}function RP(n){let e=!0;for(const t in n){e=!1;break}return e}function sd(n){const e={};return n.addressModeU&&(e[10242]=Ns(n.addressModeU)),n.addressModeV&&(e[10243]=Ns(n.addressModeV)),n.addressModeW&&(e[32882]=Ns(n.addressModeW)),n.magFilter&&(e[10240]=Ko(n.magFilter)),(n.minFilter||n.mipmapFilter)&&(e[10241]=BP(n.minFilter||"linear",n.mipmapFilter)),n.lodMinClamp!==void 0&&(e[33082]=n.lodMinClamp),n.lodMaxClamp!==void 0&&(e[33083]=n.lodMaxClamp),n.type==="comparison-sampler"&&(e[34892]=34894),n.compare&&(e[34893]=Zo("compare",n.compare)),n.maxAnisotropy&&(e[34046]=n.maxAnisotropy),e}function Ns(n){switch(n){case"clamp-to-edge":return 33071;case"repeat":return 10497;case"mirror-repeat":return 33648}}function Ko(n){switch(n){case"nearest":return 9728;case"linear":return 9729}}function BP(n,e="none"){if(!e)return Ko(n);switch(e){case"none":return Ko(n);case"nearest":switch(n){case"nearest":return 9984;case"linear":return 9985}break;case"linear":switch(n){case"nearest":return 9986;case"linear":return 9987}}}class OP extends Yi{constructor(t,i){super(t,i);h(this,"device");h(this,"handle");h(this,"parameters");this.device=t,this.parameters=sd(i),this.handle=i.handle||this.device.gl.createSampler(),this._setSamplerParameters(this.parameters)}destroy(){this.handle&&(this.device.gl.deleteSampler(this.handle),this.handle=void 0)}toString(){return`Sampler(${this.id},${JSON.stringify(this.props)})`}_setSamplerParameters(t){for(const[i,r]of Object.entries(t)){const s=Number(i);switch(s){case 33082:case 33083:this.device.gl.samplerParameterf(this.handle,s,r);break;default:this.device.gl.samplerParameteri(this.handle,s,r);break}}}}function je(n,e,t){if(kP(e))return t(n);const{nocatch:i=!0}=e,r=ft.get(n);r.push(),rn(n,e);let s;if(i)s=t(n),r.pop();else try{s=t(n)}finally{r.pop()}return s}function kP(n){for(const e in n)return!1;return!0}class Dt extends qi{constructor(t,i){super(t,{...K.defaultProps,...i});h(this,"device");h(this,"gl");h(this,"handle");h(this,"texture");this.device=t,this.gl=this.device.gl,this.handle=null,this.texture=i.texture}}function od(n){return DP[n]}const DP={5124:"sint32",5125:"uint32",5122:"sint16",5123:"uint16",5120:"sint8",5121:"uint8",5126:"float32",5131:"float16",33635:"uint16",32819:"uint16",32820:"uint16",33640:"uint32",35899:"uint32",35902:"uint32",34042:"uint32",36269:"uint32"};class Pn extends K{constructor(t,i){super(t,i,{byteAlignment:1});h(this,"device");h(this,"gl");h(this,"handle");h(this,"sampler");h(this,"view");h(this,"glTarget");h(this,"glFormat");h(this,"glType");h(this,"glInternalFormat");h(this,"compressed");h(this,"_textureUnit",0);h(this,"_framebuffer",null);h(this,"_framebufferAttachmentKey",null);this.device=t,this.gl=this.device.gl;const r=rd(this.props.format);if(this.glTarget=$P(this.props.dimension),this.glInternalFormat=r.internalFormat,this.glFormat=r.format,this.glType=r.type,this.compressed=r.compressed,this.isHandleBorrowed&&this.props.handle===void 0)throw new Error("Borrowed WebGL textures require a texture handle");if(this.handle=this.props.handle||this.gl.createTexture(),this.device._setWebGLDebugMetadata(this.handle,this,{spector:this.props}),!this.isHandleBorrowed){this.gl.bindTexture(this.glTarget,this.handle);const{dimension:s,width:o,height:a,depth:c,mipLevels:l,glTarget:u,glInternalFormat:f}=this;if(!this.compressed)switch(s){case"2d":case"cube":this.gl.texStorage2D(u,l,f,o,a);break;case"2d-array":case"3d":this.gl.texStorage3D(u,l,f,o,a,c);break;default:throw new Error(s)}this.gl.bindTexture(this.glTarget,null),this._initializeData(i.data)}this.ownsHandle?this.trackAllocatedMemory(this.getAllocatedByteLength(),"Texture"):this.trackReferencedMemory(this.getAllocatedByteLength(),"Texture"),this.isHandleBorrowed||this.setSampler(this.props.sampler),this.view=new Dt(this.device,{...this.props,texture:this}),Object.seal(this)}destroy(){var t;this.handle&&((t=this._framebuffer)==null||t.destroy(),this._framebuffer=null,this._framebufferAttachmentKey=null,this.removeStats(),this.ownsHandle?(this.gl.deleteTexture(this.handle),this.trackDeallocatedMemory("Texture")):this.trackDeallocatedReferencedMemory("Texture"),this.destroyed=!0)}createView(t){return new Dt(this.device,{...t,texture:this})}clone(t){if(this.isHandleBorrowed&&t&&(t.width!==this.width||t.height!==this.height))throw new Error(`Cannot resize borrowed read-only ${this}`);return super.clone(t)}setSampler(t={}){this._assertWritable("set sampler parameters on"),super.setSampler(t);const i=sd(this.sampler.props);this._setSamplerParameters(i)}copyExternalImage(t){this._assertWritable("copy external image data into");const i=this._normalizeCopyExternalImageOptions(t);if(i.sourceX||i.sourceY)throw new Error("WebGL does not support sourceX/sourceY)");const{glFormat:r,glType:s}=this,{image:o,depth:a,mipLevel:c,x:l,y:u,z:f,width:d,height:g}=i,p=ln(this.glTarget,this.dimension,f),m=i.flipY?{37440:!0}:{};return this.gl.bindTexture(this.glTarget,this.handle),je(this.gl,m,()=>{switch(this.dimension){case"2d":case"cube":this.gl.texSubImage2D(p,c,l,u,d,g,r,s,o);break;case"2d-array":case"3d":this.gl.texSubImage3D(p,c,l,u,f,d,g,a,r,s,o);break;default:}}),this.gl.bindTexture(this.glTarget,null),{width:i.width,height:i.height}}copyElementImage(t){this._assertWritable("copy element image data into");const i=this._normalizeCopyElementImageOptions(t),{glFormat:r}=this,{element:s,depth:o,mipLevel:a,sourceX:c,sourceY:l,sourceWidth:u,sourceHeight:f,x:d,y:g,z:p,width:m,height:_}=i,w=ln(this.glTarget,this.dimension,p),b=i.flipY?{37440:!0}:{},y=this.gl;if(o!==1||this.dimension!=="2d"&&this.dimension!=="cube")throw new Error(`${this} copyElementImage only supports 2d and cube textures on WebGL`);if(a!==0||d!==0||g!==0)throw new Error(`${this} copyElementImage only supports full base-level uploads on WebGL`);if(typeof y.texElementImage2D!="function")throw new Error(`${this} copyElementImage is not supported by this WebGL implementation`);return this.gl.bindTexture(this.glTarget,this.handle),je(this.gl,b,()=>{var v;(v=y.texElementImage2D)==null||v.call(y,w,r,s,{sx:c,sy:l,swidth:u??m,sheight:f??_,width:m,height:_})}),this.gl.bindTexture(this.glTarget,null),{width:i.width,height:i.height}}copyImageData(t){super.copyImageData(t)}readBuffer(t={},i){if(!i)throw new Error(`${this} readBuffer requires a destination buffer`);const r=this._getSupportedColorReadOptions(t),s=t.byteOffset??0,o=this.computeMemoryLayout(r);if(i.byteLength<s+o.byteLength)throw new Error(`${this} readBuffer target is too small (${i.byteLength} < ${s+o.byteLength})`);const a=i;this.gl.bindBuffer(35051,a.handle);try{this._readColorTextureLayers(r,o,c=>{this.gl.readPixels(r.x,r.y,r.width,r.height,this.glFormat,this.glType,s+c)})}finally{this.gl.bindBuffer(35051,null)}return i}async readDataAsync(t={}){throw new Error(`${this} readDataAsync is deprecated; use readBuffer() with an explicit destination buffer or DynamicTexture.readAsync()`)}writeBuffer(t,i={}){this._assertWritable("write buffer data into");const r=this._normalizeTextureWriteOptions(i),{width:s,height:o,depthOrArrayLayers:a,mipLevel:c,byteOffset:l,x:u,y:f,z:d}=r,{glFormat:g,glType:p,compressed:m}=this,_=ln(this.glTarget,this.dimension,d);if(m)throw new Error("writeBuffer for compressed textures is not implemented in WebGL");const{bytesPerPixel:w}=this.device.getTextureFormatInfo(this.format),b=w?r.bytesPerRow/w:void 0,y={3317:this.byteAlignment,...b!==void 0?{3314:b}:{},32878:r.rowsPerImage};this.gl.bindTexture(this.glTarget,this.handle),this.gl.bindBuffer(35052,t.handle),je(this.gl,y,()=>{switch(this.dimension){case"2d":case"cube":this.gl.texSubImage2D(_,c,u,f,s,o,g,p,l);break;case"2d-array":case"3d":this.gl.texSubImage3D(_,c,u,f,d,s,o,a,g,p,l);break;default:}}),this.gl.bindBuffer(35052,null),this.gl.bindTexture(this.glTarget,null)}writeData(t,i={}){this._assertWritable("write data into");const r=this._normalizeTextureWriteOptions(i),s=ArrayBuffer.isView(t)?t:new Uint8Array(t),{width:o,height:a,depthOrArrayLayers:c,mipLevel:l,x:u,y:f,z:d,byteOffset:g}=r,{glFormat:p,glType:m,compressed:_}=this,w=ln(this.glTarget,this.dimension,d);let b;if(!_){const{bytesPerPixel:A}=this.device.getTextureFormatInfo(this.format);A&&(b=r.bytesPerRow/A)}const y=this.compressed?{}:{3317:this.byteAlignment,...b!==void 0?{3314:b}:{},32878:r.rowsPerImage},v=NP(s,g),x=_?FP(s,g):s,E=this._getMipLevelSize(l),P=u===0&&f===0&&d===0&&o===E.width&&a===E.height&&c===E.depthOrArrayLayers;this.gl.bindTexture(this.glTarget,this.handle),this.gl.bindBuffer(35052,null),je(this.gl,y,()=>{switch(this.dimension){case"2d":case"cube":_?P?this.gl.compressedTexImage2D(w,l,p,o,a,0,x):this.gl.compressedTexSubImage2D(w,l,u,f,o,a,p,x):this.gl.texSubImage2D(w,l,u,f,o,a,p,m,s,v);break;case"2d-array":case"3d":_?P?this.gl.compressedTexImage3D(w,l,p,o,a,c,0,x):this.gl.compressedTexSubImage3D(w,l,u,f,d,o,a,c,p,x):this.gl.texSubImage3D(w,l,u,f,d,o,a,c,p,m,s,v);break;default:}}),this.gl.bindTexture(this.glTarget,null)}_getRowByteAlignment(t,i){return 1}_getFramebuffer(){return this._framebuffer||(this._framebuffer=this.device.createFramebuffer({id:`framebuffer-for-${this.id}`,width:this.width,height:this.height,colorAttachments:[this]})),this._framebuffer}readDataSyncWebGL(t={}){const i=this._getSupportedColorReadOptions(t),r=this.computeMemoryLayout(i),s=od(this.glType),o=ba(s),a=new o(r.byteLength/o.BYTES_PER_ELEMENT);return this._readColorTextureLayers(i,r,c=>{const l=new o(a.buffer,a.byteOffset+c,r.bytesPerImage/o.BYTES_PER_ELEMENT);this.gl.readPixels(i.x,i.y,i.width,i.height,this.glFormat,this.glType,l)}),a.buffer}_readColorTextureLayers(t,i,r){const s=this._getFramebuffer(),o=i.bytesPerRow/i.bytesPerPixel,a={3333:this.byteAlignment,...o!==t.width?{3330:o}:{}},c=this.gl.getParameter(3074),l=this.gl.bindFramebuffer(36160,s.handle);try{this.gl.readBuffer(36064),je(this.gl,a,()=>{for(let u=0;u<t.depthOrArrayLayers;u++)this._attachReadSubresource(s,t.mipLevel,t.z+u),r(u*i.bytesPerImage)})}finally{this.gl.bindFramebuffer(36160,l||null),this.gl.readBuffer(c)}}_attachReadSubresource(t,i,r){const s=`${i}:${r}`;if(this._framebufferAttachmentKey!==s){switch(this.dimension){case"2d":this.gl.framebufferTexture2D(36160,36064,3553,this.handle,i);break;case"cube":this.gl.framebufferTexture2D(36160,36064,ln(this.glTarget,this.dimension,r),this.handle,i);break;case"2d-array":case"3d":this.gl.framebufferTextureLayer(36160,36064,this.handle,i,r);break;default:throw new Error(`${this} color readback does not support ${this.dimension} textures`)}if(this.device.props.debug){const o=Number(this.gl.checkFramebufferStatus(36160));if(o!==36053)throw new Error(`${t} incomplete for ${this} readback (${o})`)}this._framebufferAttachmentKey=s}}generateMipmapsWebGL(t){if(this._assertWritable("generate mipmaps for"),!(!(this.device.isTextureFormatRenderable(this.props.format)&&this.device.isTextureFormatFilterable(this.props.format))&&(S.warn(`${this} is not renderable or filterable, may not be able to generate mipmaps`)(),!(t!=null&&t.force))))try{this.gl.bindTexture(this.glTarget,this.handle),this.gl.generateMipmap(this.glTarget)}catch(r){S.warn(`Error generating mipmap for ${this}: ${r.message}`)()}finally{this.gl.bindTexture(this.glTarget,null)}}_setSamplerParameters(t){S.level>=2&&S.log(2,`${this.id} sampler parameters`,this.device.getGLKeys(t))(),this.gl.bindTexture(this.glTarget,this.handle);for(const[i,r]of Object.entries(t)){const s=Number(i),o=r;switch(s){case 33082:case 33083:this.gl.texParameterf(this.glTarget,s,o);break;case 10240:case 10241:this.gl.texParameteri(this.glTarget,s,o);break;case 10242:case 10243:case 32882:this.gl.texParameteri(this.glTarget,s,o);break;case 34046:this.device.features.has("texture-filterable-anisotropic-webgl")&&this.gl.texParameteri(this.glTarget,s,o);break;case 34892:case 34893:this.gl.texParameteri(this.glTarget,s,o);break}}this.gl.bindTexture(this.glTarget,null)}_getActiveUnit(){return this.gl.getParameter(34016)-33984}_bind(t){const{gl:i}=this;return t!==void 0&&(this._textureUnit=t,i.activeTexture(33984+t)),i.bindTexture(this.glTarget,this.handle),t}_unbind(t){const{gl:i}=this;return t!==void 0&&(this._textureUnit=t,i.activeTexture(33984+t)),i.bindTexture(this.glTarget,null),t}_assertWritable(t){if(this.isHandleBorrowed)throw new Error(`Cannot ${t} borrowed read-only ${this}`)}}function FP(n,e=0){return e?new n.constructor(n.buffer,n.byteOffset+e,(n.byteLength-e)/n.BYTES_PER_ELEMENT):n}function NP(n,e){if(e%n.BYTES_PER_ELEMENT!==0)throw new Error(`Texture byteOffset ${e} must align to typed array element size ${n.BYTES_PER_ELEMENT}`);return e/n.BYTES_PER_ELEMENT}function $P(n){switch(n){case"1d":break;case"2d":return 3553;case"3d":return 32879;case"cube":return 34067;case"2d-array":return 35866}throw new Error(n)}function ln(n,e,t){return e==="cube"?34069+t:n}function UP(n,e,t,i){const r=n;let s=i;s===!0&&(s=1),s===!1&&(s=0);const o=typeof s=="number"?[s]:s;switch(t){case 35678:case 35680:case 35679:case 35682:case 36289:case 36292:case 36293:case 36298:case 36299:case 36300:case 36303:case 36306:case 36307:case 36308:case 36311:if(typeof i!="number")throw new Error("samplers must be set to integers");return n.uniform1i(e,i);case 5126:return n.uniform1fv(e,o);case 35664:return n.uniform2fv(e,o);case 35665:return n.uniform3fv(e,o);case 35666:return n.uniform4fv(e,o);case 5124:return n.uniform1iv(e,o);case 35667:return n.uniform2iv(e,o);case 35668:return n.uniform3iv(e,o);case 35669:return n.uniform4iv(e,o);case 35670:return n.uniform1iv(e,o);case 35671:return n.uniform2iv(e,o);case 35672:return n.uniform3iv(e,o);case 35673:return n.uniform4iv(e,o);case 5125:return r.uniform1uiv(e,o,1);case 36294:return r.uniform2uiv(e,o,2);case 36295:return r.uniform3uiv(e,o,3);case 36296:return r.uniform4uiv(e,o,4);case 35674:return n.uniformMatrix2fv(e,!1,o);case 35675:return n.uniformMatrix3fv(e,!1,o);case 35676:return n.uniformMatrix4fv(e,!1,o);case 35685:return r.uniformMatrix2x3fv(e,!1,o);case 35686:return r.uniformMatrix2x4fv(e,!1,o);case 35687:return r.uniformMatrix3x2fv(e,!1,o);case 35688:return r.uniformMatrix3x4fv(e,!1,o);case 35689:return r.uniformMatrix4x2fv(e,!1,o);case 35690:return r.uniformMatrix4x3fv(e,!1,o)}throw new Error("Illegal uniform")}function zP(n){return jP[n]}function tc(n){return VP[n]}function ad(n){return!!cd[n]}function GP(n){return cd[n]}const VP={5126:"f32",35664:"vec2<f32>",35665:"vec3<f32>",35666:"vec4<f32>",5124:"i32",35667:"vec2<i32>",35668:"vec3<i32>",35669:"vec4<i32>",5125:"u32",36294:"vec2<u32>",36295:"vec3<u32>",36296:"vec4<u32>",35670:"f32",35671:"vec2<f32>",35672:"vec3<f32>",35673:"vec4<f32>",35674:"mat2x2<f32>",35685:"mat2x3<f32>",35686:"mat2x4<f32>",35687:"mat3x2<f32>",35675:"mat3x3<f32>",35688:"mat3x4<f32>",35689:"mat4x2<f32>",35690:"mat4x3<f32>",35676:"mat4x4<f32>"},cd={35678:{viewDimension:"2d",sampleType:"float"},35680:{viewDimension:"cube",sampleType:"float"},35679:{viewDimension:"3d",sampleType:"float"},35682:{viewDimension:"3d",sampleType:"depth"},36289:{viewDimension:"2d-array",sampleType:"float"},36292:{viewDimension:"2d-array",sampleType:"depth"},36293:{viewDimension:"cube",sampleType:"float"},36298:{viewDimension:"2d",sampleType:"sint"},36299:{viewDimension:"3d",sampleType:"sint"},36300:{viewDimension:"cube",sampleType:"sint"},36303:{viewDimension:"2d-array",sampleType:"uint"},36306:{viewDimension:"2d",sampleType:"uint"},36307:{viewDimension:"3d",sampleType:"uint"},36308:{viewDimension:"cube",sampleType:"uint"},36311:{viewDimension:"2d-array",sampleType:"uint"}},jP={uint8:5121,sint8:5120,unorm8:5121,snorm8:5120,uint16:5123,sint16:5122,unorm16:5123,snorm16:5122,uint32:5125,sint32:5124,float16:5131,float32:5126};function WP(n,e,t={}){const i={attributes:[],bindings:[]};i.attributes=HP(n,e);const r=XP(n,e,t);for(const c of r){const l=c.uniforms.map(u=>({name:u.name,format:u.format,byteOffset:u.byteOffset,byteStride:u.byteStride,arrayLength:u.arrayLength}));i.bindings.push({type:"uniform",name:c.name,group:0,location:c.location,visibility:(c.vertex?1:0)|(c.fragment?2:0),minBindingSize:c.byteLength,uniforms:l})}const s=qP(n,e);let o=0;for(const c of s)if(ad(c.type)){const{viewDimension:l,sampleType:u}=GP(c.type);i.bindings.push({type:"texture",name:c.name,group:0,location:o,viewDimension:l,sampleType:u}),c.textureUnit=o,o+=1}s.length&&(i.uniforms=s);const a=YP(n,e);return a!=null&&a.length&&(i.varyings=a),i}function HP(n,e){const t=[],i=n.getProgramParameter(e,35721);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r);if(!s)throw new Error("activeInfo");const{name:o,type:a}=s,c=n.getAttribLocation(e,o);if(c>=0){const l=tc(a),u=/instance/i.test(o)?"instance":"vertex";t.push({name:o,location:c,stepMode:u,type:l})}}return t.sort((r,s)=>r.location-s.location),t}function YP(n,e){const t=[],i=n.getProgramParameter(e,35971);for(let r=0;r<i;r++){const s=n.getTransformFeedbackVarying(e,r);if(!s)throw new Error("activeInfo");const{name:o,type:a,size:c}=s,l=tc(a),{type:u,components:f}=Sa(l);t.push({location:r,name:o,type:u,size:c*f})}return t.sort((r,s)=>r.location-s.location),t}function qP(n,e){const t=[],i=n.getProgramParameter(e,35718);for(let r=0;r<i;r++){const s=n.getActiveUniform(e,r);if(!s)throw new Error("activeInfo");const{name:o,size:a,type:c}=s,{name:l,isArray:u}=n3(o);let f=n.getUniformLocation(e,l);const d={location:f,name:l,size:a,type:c,isArray:u};if(t.push(d),d.size>1)for(let g=0;g<d.size;g++){const p=`${l}[${g}]`;f=n.getUniformLocation(e,p);const m={...d,name:p,location:f};t.push(m)}}return t}function XP(n,e,t){const i=[],r=KP(n,e,t);for(const[o,a]of r){i.push(a);try{const c=bu(n,e,o,a.name);ZP(c,a)}catch(c){const l=c instanceof Error?c.message:String(c);S.once(0,`WebGL uniform block reflection failed for "${a.name}"; using supplied std140 metadata. ${l}`)()}}const s=n.getProgramParameter(e,35382);if(!Number.isInteger(s)||s<0)throw new Error(`Failed to reflect WebGL uniform blocks: ACTIVE_UNIFORM_BLOCKS returned ${String(s)}`);for(let o=0;o<s;o++)r.has(o)||i.push(bu(n,e,o));return i.sort((o,a)=>o.location-a.location),i}function ZP(n,e){for(const t of n.uniforms){const i=e.uniforms.find(r=>t.name===r.name||t.name.endsWith(`.${r.name}`));if(!i)throw new Error(`Failed to validate WebGL uniform block "${e.name}": reflected unexpected member "${t.name}"`);if(t.format!==i.format||t.arrayLength!==i.arrayLength||t.byteOffset!==i.byteOffset||t.byteStride!==i.byteStride)throw new Error(`Failed to validate WebGL uniform block "${e.name}": reflected layout for "${t.name}" does not match supplied std140 metadata`)}}function KP(n,e,t){var s;const i=new Map;for(const o of t.uniformBlockLayouts||[])i.set(o.name,JP(o));for(const o of((s=t.shaderLayout)==null?void 0:s.bindings)||[])t3(o)&&i.set(o.name,o);const r=new Map;for(const o of i.values()){const a=QP(n,e,o.name);if(!a)continue;const{blockIndex:c,blockName:l}=a;if(r.has(c))throw new Error(`Multiple supplied uniform block layouts resolve to active WebGL block "${l}"`);r.set(c,{name:l,location:c,byteLength:o.minBindingSize,vertex:!!(o.visibility&&o.visibility&1),fragment:!!(o.visibility&&o.visibility&2),uniformCount:o.uniforms.length,uniforms:o.uniforms.map(u=>({...u}))})}return r}function QP(n,e,t){const i=t.endsWith("Uniforms")?[t,t.slice(0,-8)]:[t,`${t}Uniforms`];for(const r of i){const s=n.getUniformBlockIndex(e,r);if(s!==4294967295){if(!Number.isInteger(s)||s<0)throw new Error(`Failed to resolve WebGL uniform block "${r}": getUniformBlockIndex returned ${String(s)}`);return{blockIndex:s,blockName:r}}}return null}function bu(n,e,t,i){const r=i||n.getActiveUniformBlockName(e,t);if(!r)throw new Error(`Failed to reflect WebGL uniform block at index ${t}: missing block name`);const s=(y,v)=>{const x=n.getActiveUniformBlockParameter(e,t,y);if(x==null)throw new Error(`Failed to reflect WebGL uniform block "${r}": ${v} returned null`);return x},o=nt(s(35391,"UNIFORM_BLOCK_BINDING"),r,"UNIFORM_BLOCK_BINDING",0),a=nt(s(35392,"UNIFORM_BLOCK_DATA_SIZE"),r,"UNIFORM_BLOCK_DATA_SIZE",0),c=nt(s(35394,"UNIFORM_BLOCK_ACTIVE_UNIFORMS"),r,"UNIFORM_BLOCK_ACTIVE_UNIFORMS",0),l=ld(s(35395,"UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES"),r,"UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES",c),u=un(n,e,l,35383,"UNIFORM_TYPE",r,c),f=un(n,e,l,35384,"UNIFORM_SIZE",r,c),d=un(n,e,l,35386,"UNIFORM_BLOCK_INDEX",r,c),g=un(n,e,l,35387,"UNIFORM_OFFSET",r,c),p=un(n,e,l,35388,"UNIFORM_ARRAY_STRIDE",r,c),m=[];for(let y=0;y<c;y++){if(d[y]!==t)throw new Error(`Failed to reflect WebGL uniform block "${r}": active uniform index ${l[y]} belongs to block ${d[y]}, expected ${t}`);const v=l[y],x=n.getActiveUniform(e,v);if(!x)throw new Error(`Failed to reflect WebGL uniform block "${r}": getActiveUniform(${v}) returned null`);const E=nt(u[y],r,`UNIFORM_TYPE[${y}]`,1),P=nt(f[y],r,`UNIFORM_SIZE[${y}]`,1),A=nt(g[y],r,`UNIFORM_OFFSET[${y}]`,0),C=nt(p[y],r,`UNIFORM_ARRAY_STRIDE[${y}]`,0);if(x.type!==E||x.size!==P)throw new Error(`Failed to reflect WebGL uniform block "${r}": getActiveUniform(${v}) disagrees with getActiveUniforms`);m.push({name:x.name,format:tc(E),arrayLength:P,byteOffset:A,byteStride:C})}const _={name:r,location:o,byteLength:a,vertex:!!s(35396,"UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER"),fragment:!!s(35398,"UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER"),uniformCount:c,uniforms:m},w=new Set(_.uniforms.map(y=>y.name.split(".")[0]).filter(y=>!!y)),b=_.name.replace(/Uniforms$/,"");if(w.size===1&&!w.has(_.name)&&!w.has(b)){const[y]=w;S.warn(`Uniform block "${_.name}" uses GLSL instance "${y}". luma.gl binds uniform buffers by block name ("${_.name}") and alias ("${b}"). Prefer matching the instance name to one of those to avoid confusing silent mismatches.`)()}return _}function un(n,e,t,i,r,s,o){const a=n.getActiveUniforms(e,t,i);if(a===null)throw new Error(`Failed to reflect WebGL uniform block "${s}": ${r} returned null`);return ld(a,s,r,o)}function ld(n,e,t,i){if(!Array.isArray(n)&&!ArrayBuffer.isView(n))throw new Error(`Failed to reflect WebGL uniform block "${e}": ${t} returned a non-array value`);const r=Array.from(n);if(r.length!==i||r.some(s=>!Number.isInteger(s)))throw new Error(`Failed to reflect WebGL uniform block "${e}": ${t} returned ${r.length} invalid values, expected ${i}`);return r}function nt(n,e,t,i){if(!Number.isInteger(n)||n<i)throw new Error(`Failed to reflect WebGL uniform block "${e}": ${t} returned ${String(n)}`);return n}function JP(n){const e=Ta(n.uniformTypes,{layout:"std140"}),t=e3(n.uniformTypes,e.fields);return{type:"uniform",name:n.name,group:0,location:0,minBindingSize:e.byteLength,uniforms:t}}function e3(n,e){const t=[],i=(s,o)=>{if(typeof o=="string"){const a=e[s];if(!a)throw new Error(`Missing std140 layout field ${s}`);t.push({name:s,format:a.shaderType,arrayLength:1,byteOffset:a.offset*4,byteStride:0});return}if(Array.isArray(o)){r(s,o[0],o[1]);return}for(const[a,c]of Object.entries(o))i(`${s}.${a}`,c)},r=(s,o,a)=>{if(typeof o=="string"){const c=e[`${s}[0]`],l=a>1?e[`${s}[1]`]:void 0;if(!c)throw new Error(`Missing std140 array layout field ${s}[0]`);t.push({name:`${s}[0]`,format:c.shaderType,arrayLength:a,byteOffset:c.offset*4,byteStride:l?(l.offset-c.offset)*4:0});return}if(Array.isArray(o))throw new Error(`Nested uniform arrays are not supported for ${s}`);for(const[c,l]of Object.entries(o)){if(typeof l!="string")throw new Error(`Composite uniform array members are not supported for ${s}`);const u=`${s}[0].${c}`,f=`${s}[1].${c}`,d=e[u],g=a>1?e[f]:void 0;if(!d)throw new Error(`Missing std140 array layout field ${u}`);t.push({name:u,format:d.shaderType,arrayLength:a,byteOffset:d.offset*4,byteStride:g?(g.offset-d.offset)*4:0})}};for(const[s,o]of Object.entries(n))i(s,o);return t}function t3(n){return n.type==="uniform"&&Number.isInteger(n.minBindingSize)&&n.minBindingSize>=0&&Array.isArray(n.uniforms)&&n.uniforms.every(e=>typeof e.name=="string"&&typeof e.format=="string"&&Number.isInteger(e.arrayLength)&&e.arrayLength>0&&Number.isInteger(e.byteOffset)&&e.byteOffset>=0&&Number.isInteger(e.byteStride)&&e.byteStride>=0)}function n3(n){if(n[n.length-1]!=="]")return{name:n,length:1,isArray:!1};const t=/([^[]*)(\[[0-9]+\])?/.exec(n);return{name:Hi(t==null?void 0:t[1],`Failed to parse GLSL uniform name ${n}`),length:t!=null&&t[2]?1:0,isArray:!!(t!=null&&t[2])}}class i3 extends We{constructor(t,i){super(t,i);h(this,"device");h(this,"handle");h(this,"vs");h(this,"fs");h(this,"introspectedLayout");h(this,"bindings",{});h(this,"uniforms",{});h(this,"varyings",null);h(this,"_uniformCount",0);h(this,"_uniformSetters",{});this.device=t;const r=this.sharedRenderPipeline||this.device._createSharedRenderPipelineWebGL(i);this.sharedRenderPipeline=r,this.handle=r.handle,this.vs=r.vs,this.fs=r.fs,this.linkStatus=r.linkStatus,this.introspectedLayout=WP(this.device.gl,this.handle,{uniformBlockLayouts:i._uniformBlockLayouts,shaderLayout:i.shaderLayout}),this.device._setWebGLDebugMetadata(this.handle,this,{spector:{id:this.props.id}}),this.shaderLayout=i.shaderLayout?r3(this.introspectedLayout,i.shaderLayout):this.introspectedLayout}get[Symbol.toStringTag](){return"WEBGLRenderPipeline"}destroy(){this.destroyed||(this.sharedRenderPipeline&&!this.props._sharedRenderPipeline&&this.sharedRenderPipeline.destroy(),this.destroyResource())}setBindings(t,i){const r=yo(Ea(this.shaderLayout,t));for(const[s,o]of Object.entries(r)){const a=ud(this.shaderLayout,s);if(a){switch(o||S.warn(`Unsetting binding "${s}" in render pipeline "${this.id}"`)(),a.type){case"uniform":if(!(o instanceof Sn)&&!(o.buffer instanceof Sn))throw new Error("buffer value");break;case"texture":if(!(o instanceof Dt||o instanceof Pn||o instanceof En))throw new Error(`${this} Bad texture binding for ${s}`);break;case"sampler":S.warn(`Ignoring sampler ${s}`)();break;default:throw new Error(a.type)}this.bindings[s]=o}else{const c=this.shaderLayout.bindings.map(l=>`"${l.name}"`).join(", ");i!=null&&i.disableWarnings||S.warn(`No binding "${s}" in render pipeline "${this.id}", expected one of ${c}`,o)()}}}draw(t){const i=t.renderPass,r=t.bindGroups?yo(t.bindGroups):t.bindings||this.bindings;return i.setPipeline(this),i.setBindings(r),i.setVertexArray(t.vertexArray),i.draw({parameters:t.parameters,topology:t.topology,isInstanced:t.isInstanced,vertexCount:t.vertexCount,indexCount:t.indexCount,instanceCount:t.instanceCount,firstVertex:t.firstVertex,firstIndex:t.firstIndex,firstInstance:t.firstInstance,baseVertex:t.baseVertex,transformFeedback:t.transformFeedback,uniforms:t.uniforms})}_areTexturesRenderable(t){let i=!0;for(const r of this.shaderLayout.bindings)yu(t,r.name)||(S.warn(`Binding ${r.name} not found in ${this.id}`)(),i=!1);return i}_applyBindings(t,i){if(this._syncLinkStatus(),this.linkStatus!=="success")return;const{gl:r}=this.device;r.useProgram(this.handle);let s=0,o=0;for(const a of this.shaderLayout.bindings){const c=yu(t,a.name);if(!c)throw new Error(`No value for binding ${a.name} in ${this.id}`);switch(a.type){case"uniform":const{name:l}=a,u=r.getUniformBlockIndex(this.handle,l);if(u===4294967295)throw new Error(`Invalid uniform block name ${l}`);if(r.uniformBlockBinding(this.handle,u,o),c instanceof Sn)r.bindBufferBase(35345,o,c.handle);else{const d=c;r.bindBufferRange(35345,o,d.buffer.handle,d.offset||0,d.size||d.buffer.byteLength-(d.offset||0))}o+=1;break;case"texture":if(!(c instanceof Dt||c instanceof Pn||c instanceof En))throw new Error("texture");let f;if(c instanceof Dt)f=c.texture;else if(c instanceof Pn)f=c;else if(c instanceof En&&c.colorAttachments[0]instanceof Dt)S.warn("Passing framebuffer in texture binding may be deprecated. Use fbo.colorAttachments[0] instead")(),f=c.colorAttachments[0].texture;else throw new Error("No texture");r.activeTexture(33984+s),r.bindTexture(f.glTarget,f.handle),s+=1;break;case"sampler":break;case"storage":case"read-only-storage":throw new Error(`binding type '${a.type}' not supported in WebGL`)}}}_applyUniforms(t){for(const i of this.shaderLayout.uniforms||[]){const{name:r,location:s,type:o,textureUnit:a}=i,c=t[r]??a;c!==void 0&&UP(this.device.gl,s,o,c)}}_syncLinkStatus(){this.linkStatus=this.sharedRenderPipeline.linkStatus}}function r3(n,e){const t={...n,attributes:n.attributes.map(i=>({...i})),bindings:n.bindings.map(i=>({...i}))};for(const i of(e==null?void 0:e.attributes)||[]){const r=t.attributes.find(s=>s.name===i.name);r?(r.type=i.type||r.type,r.stepMode=i.stepMode||r.stepMode):S.warn(`shader layout attribute ${i.name} not present in shader`)}for(const i of(e==null?void 0:e.bindings)||[]){const r=ud(t,i.name);if(!r){S.warn(`shader layout binding ${i.name} not present in shader`);continue}Object.assign(r,i)}return t}function ud(n,e){return n.bindings.find(t=>t.name===e||t.name===`${e}Uniforms`||`${t.name}Uniforms`===e)}function yu(n,e){return n[e]||n[`${e}Uniforms`]||n[e.replace(/Uniforms$/,"")]}const wu=4;class s3 extends mb{constructor(t,i){super(t,i);h(this,"device");h(this,"handle");h(this,"vs");h(this,"fs");h(this,"linkStatus","pending");this.device=t,this.handle=i.handle||this.device.gl.createProgram(),this.vs=i.vs,this.fs=i.fs,i.varyings&&i.varyings.length>0&&this.device.gl.transformFeedbackVaryings(this.handle,i.varyings,i.bufferMode||35981),this._linkShaders()}destroy(){this.destroyed||(this.device.gl.useProgram(null),this.device.gl.deleteProgram(this.handle),this.handle.destroyed=!0,this.destroyResource())}async _linkShaders(){const{gl:t}=this.device;if(t.attachShader(this.handle,this.vs.handle),t.attachShader(this.handle,this.fs.handle),S.time(wu,`linkProgram for ${this.id}`)(),t.linkProgram(this.handle),S.timeEnd(wu,`linkProgram for ${this.id}`)(),!this.device.features.has("compilation-status-async-webgl")){const r=this._getLinkStatus();this._reportLinkStatus(r);return}S.once(1,"RenderPipeline linking is asynchronous")(),await this._waitForLinkComplete(),S.info(2,`RenderPipeline ${this.id} - async linking complete: ${this.linkStatus}`)();const i=this._getLinkStatus();this._reportLinkStatus(i)}async _reportLinkStatus(t){var i;switch(t){case"success":return;default:const r=t==="link-error"?"Link error":"Validation error";switch(this.vs.compilationStatus){case"error":throw this.vs.debugShader(),new Error(`${this} ${r} during compilation of ${this.vs}`);case"pending":await this.vs.asyncCompilationStatus,this.vs.debugShader();break}switch((i=this.fs)==null?void 0:i.compilationStatus){case"error":throw this.fs.debugShader(),new Error(`${this} ${r} during compilation of ${this.fs}`);case"pending":await this.fs.asyncCompilationStatus,this.fs.debugShader();break}const s=this.device.gl.getProgramInfoLog(this.handle);this.device.reportError(new Error(`${r} during ${t}: ${s}`),this)(),this.device.debug()}}_getLinkStatus(){const{gl:t}=this.device;return t.getProgramParameter(this.handle,35714)?(this._initializeSamplerUniforms(),t.validateProgram(this.handle),t.getProgramParameter(this.handle,35715)?(this.linkStatus="success","success"):(this.linkStatus="error","validation-error")):(this.linkStatus="error","link-error")}_initializeSamplerUniforms(){const{gl:t}=this.device;t.useProgram(this.handle);let i=0;const r=t.getProgramParameter(this.handle,35718);for(let s=0;s<r;s++){const o=t.getActiveUniform(this.handle,s);if(o&&ad(o.type)){const a=o.name.endsWith("[0]"),c=a?o.name.slice(0,-3):o.name,l=t.getUniformLocation(this.handle,c);l!==null&&(i=this._assignSamplerUniform(l,o,a,i))}}}_assignSamplerUniform(t,i,r,s){const{gl:o}=this.device;if(r&&i.size>1){const a=Int32Array.from({length:i.size},(c,l)=>s+l);return o.uniform1iv(t,a),s+i.size}return o.uniform1i(t,s),s+1}async _waitForLinkComplete(){const t=async s=>await new Promise(o=>setTimeout(o,s));if(!this.device.features.has("compilation-status-async-webgl")){await t(10);return}const{gl:r}=this.device;for(;;){if(r.getProgramParameter(this.handle,37297))return;await t(10)}}}class o3 extends xo{constructor(t,i={}){super(t,i);h(this,"device");h(this,"handle",null);h(this,"commands",[]);this.device=t}_executeCommands(t=this.commands){for(const i of t)switch(i.name){case"copy-buffer-to-buffer":a3(this.device,i.options);break;case"copy-buffer-to-texture":c3(this.device,i.options);break;case"copy-texture-to-buffer":l3(this.device,i.options);break;case"copy-texture-to-texture":u3(this.device,i.options);break;default:throw new Error(i.name)}}}function a3(n,e){const t=e.sourceBuffer,i=e.destinationBuffer;n.gl.bindBuffer(36662,t.handle),n.gl.bindBuffer(36663,i.handle),n.gl.copyBufferSubData(36662,36663,e.sourceOffset??0,e.destinationOffset??0,e.size),n.gl.bindBuffer(36662,null),n.gl.bindBuffer(36663,null)}function c3(n,e){const{sourceBuffer:t,byteOffset:i=0,destinationTexture:r,mipLevel:s=0,origin:o=[0,0,0],aspect:a="all",bytesPerRow:c,rowsPerImage:l,size:u}=e;if(a!=="all")throw new Error("copyBufferToTexture aspect is not supported in WebGL");r.writeBuffer(t,{byteOffset:i,bytesPerRow:c,rowsPerImage:l,mipLevel:s,x:o[0]??0,y:o[1]??0,z:o[2]??0,width:u[0],height:u[1],depthOrArrayLayers:u[2]})}function l3(n,e){const{sourceTexture:t,mipLevel:i=0,aspect:r="all",width:s=e.sourceTexture.width,height:o=e.sourceTexture.height,depthOrArrayLayers:a,origin:c=[0,0,0],destinationBuffer:l,byteOffset:u=0,bytesPerRow:f,rowsPerImage:d}=e;if(t instanceof K){t.readBuffer({x:c[0]??0,y:c[1]??0,z:c[2]??0,width:s,height:o,depthOrArrayLayers:a,mipLevel:i,aspect:r,byteOffset:u},l);return}if(r!=="all")throw new Error("aspect not supported in WebGL");if(i!==0||a!==void 0||f||d)throw new Error("not implemented");const{framebuffer:g,destroyFramebuffer:p}=fd(t);let m;try{const _=l,w=s||g.width,b=o||g.height,y=Hi(g.colorAttachments[0]),v=rd(y.texture.props.format),x=v.format,E=v.type;n.gl.bindBuffer(35051,_.handle),m=n.gl.bindFramebuffer(36160,g.handle),n.gl.readPixels(c[0],c[1],w,b,x,E,u)}finally{n.gl.bindBuffer(35051,null),m!==void 0&&n.gl.bindFramebuffer(36160,m),p&&g.destroy()}}function u3(n,e){const{sourceTexture:t,destinationMipLevel:i=0,origin:r=[0,0],destinationOrigin:s=[0,0,0],destinationTexture:o}=e;let{width:a=e.destinationTexture.width,height:c=e.destinationTexture.height}=e;const{framebuffer:l,destroyFramebuffer:u}=fd(t),[f=0,d=0]=r,[g,p,m]=s,_=n.gl.bindFramebuffer(36160,l.handle);let w,b;if(o instanceof Pn)w=o,a=Number.isFinite(a)?a:w.width,c=Number.isFinite(c)?c:w.height,w._bind(0),b=w.glTarget;else throw new Error("invalid destination");switch(b){case 3553:case 34067:n.gl.copyTexSubImage2D(b,i,g,p,f,d,a,c);break;case 35866:case 32879:n.gl.copyTexSubImage3D(b,i,g,p,m,f,d,a,c);break}w&&w._unbind(),n.gl.bindFramebuffer(36160,_),u&&l.destroy()}function fd(n){if(n instanceof K){const{width:e,height:t,id:i}=n;return{framebuffer:n.device.createFramebuffer({id:`framebuffer-for-${i}`,width:e,height:t,colorAttachments:[n]}),destroyFramebuffer:!0}}return{framebuffer:n,destroyFramebuffer:!1}}function f3(n){switch(n){case"point-list":return 0;case"line-list":return 1;case"line-strip":return 3;case"triangle-list":return 4;case"triangle-strip":return 5;default:throw new Error(n)}}function h3(n){switch(n){case"point-list":return 0;case"line-list":return 1;case"line-strip":return 1;case"triangle-list":return 4;case"triangle-strip":return 4;default:throw new Error(n)}}const d3=[1,2,4,8];class g3 extends wo{constructor(t,i){var a;super(t,i);h(this,"device");h(this,"handle",null);h(this,"glParameters",{});h(this,"pipeline",null);h(this,"bindings",{});h(this,"bindingsPipeline",null);h(this,"vertexArray",null);this.device=t;const r=this.props.framebuffer,s=!r||r.handle===null;s&&t.getDefaultCanvasContext()._resizeDrawingBufferIfNeeded();let o;if(!((a=i==null?void 0:i.parameters)!=null&&a.viewport))if(!s&&r){const{width:c,height:l}=r;o=[0,0,c,l]}else{const[c,l]=t.getDefaultCanvasContext().getDrawingBufferSize();o=[0,0,c,l]}if(this.device.pushState(),this.setParameters({viewport:o,...this.props.parameters}),!s&&(r!=null&&r.colorAttachments.length)){const c=r.colorAttachments.map((l,u)=>36064+u);this.device.gl.drawBuffers(c)}else s&&this.device.gl.drawBuffers([1029]);this.clear(),this.props.timestampQuerySet&&this.props.beginTimestampIndex!==void 0&&this.props.timestampQuerySet.writeTimestamp(this.props.beginTimestampIndex)}end(){this.destroyed||(this.props.timestampQuerySet&&this.props.endTimestampIndex!==void 0&&this.props.timestampQuerySet.writeTimestamp(this.props.endTimestampIndex),this.device.popState(),this.destroy())}pushDebugGroup(t){}popDebugGroup(){}insertDebugMarker(t){}executeBundles(t){throw new Error("Render bundles are only supported in WebGPU")}setParameters(t={}){const i={...this.glParameters};i.framebuffer=this.props.framebuffer||null,this.props.depthReadOnly&&(i.depthMask=!this.props.depthReadOnly),i.stencilMask=this.props.stencilReadOnly?0:1,i[35977]=this.props.discard,t.viewport&&(t.viewport.length>=6?(i.viewport=t.viewport.slice(0,4),i.depthRange=[t.viewport[4],t.viewport[5]]):i.viewport=t.viewport),t.scissorRect&&(i.scissorTest=!0,i.scissor=t.scissorRect),t.blendConstant&&(i.blendColor=t.blendConstant),t.stencilReference!==void 0&&(i[2967]=t.stencilReference,i[36003]=t.stencilReference),"colorMask"in t&&(i.colorMask=d3.map(r=>!!(r&t.colorMask))),this.glParameters=i,rn(this.device.gl,i)}setPipeline(t){this.pipeline=t}setBindings(t,i){if(!this.pipeline)throw new Error("RenderPass.setPipeline() must be called before setBindings()");this.bindings=yo(Ea(this.pipeline.shaderLayout,t)),this.bindingsPipeline=this.pipeline}setVertexArray(t){this.vertexArray=t}draw(t){var y;const i=this.pipeline,r=this.vertexArray;if(!i)throw new Error("RenderPass.setPipeline() must be called before draw()");if(!r)throw new Error("RenderPass.setVertexArray() must be called before draw()");if(i.shaderLayout.bindings.length>0&&this.bindingsPipeline!==i)throw new Error("RenderPass.setBindings() must be called after setPipeline() before draw()");i._syncLinkStatus();const{parameters:s=i.props.parameters,topology:o=i.props.topology,vertexCount:a,indexCount:c,instanceCount:l,isInstanced:u=!1,firstVertex:f=0,transformFeedback:d,uniforms:g=i.uniforms}=t,p=f3(o),m=!!r.indexBuffer,_=(y=r.indexBuffer)==null?void 0:y.glIndexType,w=c??a??0;if(i.linkStatus!=="success")return S.info(2,`RenderPipeline:${i.id}.draw() aborted - waiting for shader linking`)(),!1;if(!i._areTexturesRenderable(this.bindings))return S.info(2,`RenderPipeline:${i.id}.draw() aborted - textures not yet loaded`)(),!1;this.device.gl.useProgram(i.handle),r.bindBeforeRender(this);const b=d;return b&&b.begin(i.props.topology),i._applyBindings(this.bindings,{disableWarnings:i.props.disableWarnings}),i._applyUniforms(g),LP(this.device,s,this.glParameters,()=>{m&&u?this.device.gl.drawElementsInstanced(p,w,_,f,l||0):m?this.device.gl.drawElements(p,w,_,f):u?this.device.gl.drawArraysInstanced(p,f,a||0,l||0):this.device.gl.drawArrays(p,f,a||0),b&&b.end()}),r.unbindAfterRender(this),!0}drawIndirect(t,i=0){throw new Error("Indirect drawing is only supported in WebGPU")}drawIndexedIndirect(t,i=0){throw new Error("Indirect drawing is only supported in WebGPU")}beginOcclusionQuery(t){const i=this.props.occlusionQuerySet;i==null||i.beginOcclusionQuery()}endOcclusionQuery(){const t=this.props.occlusionQuerySet;t==null||t.endOcclusionQuery()}clear(){const t={...this.glParameters};let i=0;this.props.clearColors&&this.props.clearColors.forEach((r,s)=>{r&&this.clearColorBuffer(s,r)}),this.props.clearColor!==!1&&this.props.clearColors===void 0&&(i|=16384,t.clearColor=this.props.clearColor),this.props.clearDepth!==!1&&(i|=256,t.clearDepth=this.props.clearDepth),this.props.clearStencil!==!1&&(i|=1024,t.clearStencil=this.props.clearStencil),i!==0&&je(this.device.gl,t,()=>{this.device.gl.clear(i)})}clearColorBuffer(t=0,i=[0,0,0,0]){je(this.device.gl,{framebuffer:this.props.framebuffer},()=>{switch(i.constructor){case Int8Array:case Int16Array:case Int32Array:this.device.gl.clearBufferiv(6144,t,i);break;case Uint8Array:case Uint8ClampedArray:case Uint16Array:case Uint32Array:this.device.gl.clearBufferuiv(6144,t,i);break;case Float32Array:this.device.gl.clearBufferfv(6144,t,i);break;default:throw new Error("clearColorBuffer: color must be typed array")}})}}class vu extends vo{constructor(t,i){super(t,i);h(this,"device");h(this,"handle",null);h(this,"commandBuffer");this.device=t,this.commandBuffer=new o3(t,{id:this.id,userData:this.userData})}destroy(){this.destroyResource()}finish(){return this.destroy(),this.commandBuffer}beginRenderPass(t={}){return new g3(this.device,this._applyTimeProfilingToPassProps(t))}beginComputePass(t={}){throw new Error("ComputePass not supported in WebGL")}copyBufferToBuffer(t){this.commandBuffer.commands.push({name:"copy-buffer-to-buffer",options:t})}copyBufferToTexture(t){this.commandBuffer.commands.push({name:"copy-buffer-to-texture",options:t})}copyTextureToBuffer(t){this.commandBuffer.commands.push({name:"copy-texture-to-buffer",options:t})}copyTextureToTexture(t){this.commandBuffer.commands.push({name:"copy-texture-to-texture",options:t})}pushDebugGroup(t){}popDebugGroup(){}insertDebugMarker(t){}resolveQuerySet(t,i,r){throw new Error("resolveQuerySet is not supported in WebGL")}writeTimestamp(t,i){t.writeTimestamp(i)}}function p3(n){const{target:e,source:t,start:i=0,count:r=1}=n,s=t.length,o=r*s;let a=0;for(let c=i;a<s;a++)e[c++]=t[a]??0;for(;a<o;)a<o-a?(e.copyWithin(i+a,i,i+a),a*=2):(e.copyWithin(i+a,i,i+o-a),a=o);return n.target}class nc extends Eo{constructor(t,i){super(t,i);h(this,"device");h(this,"handle");h(this,"attributeInfosByLocation");h(this,"buffer",null);h(this,"bufferValue",null);this.device=t,this.handle=this.device.gl.createVertexArray(),this.attributeInfosByLocation=new Array(this.maxVertexAttributes).fill(null);for(const r of Object.values(Kf(i.shaderLayout,i.bufferLayout)))this.attributeInfosByLocation[r.location]=r}get[Symbol.toStringTag](){return"VertexArray"}static isConstantAttributeZeroSupported(t){return Qd()==="Chrome"}destroy(){var t;super.destroy(),this.buffer&&((t=this.buffer)==null||t.destroy()),this.handle&&(this.device.gl.deleteVertexArray(this.handle),this.handle=void 0)}setIndexBuffer(t){const i=t;if(i&&i.glTarget!==34963)throw new Error("Use .setBuffer()");this.device.gl.bindVertexArray(this.handle),this.device.gl.bindBuffer(34963,i?i.handle:null),this.indexBuffer=i,this.device.gl.bindVertexArray(null)}setBuffer(t,i){const r=i;if(r.glTarget===34963)throw new Error("Use .setIndexBuffer()");const{size:s,type:o,stride:a,offset:c,normalized:l,integer:u,divisor:f}=this._getAccessor(t);this.device.gl.bindVertexArray(this.handle),this.device.gl.bindBuffer(34962,r.handle),u?this.device.gl.vertexAttribIPointer(t,s,o,a,c):this.device.gl.vertexAttribPointer(t,s,o,l,a,c),this.device.gl.bindBuffer(34962,null),this.device.gl.enableVertexAttribArray(t),this.device.gl.vertexAttribDivisor(t,f||0),this.attributes[t]=r,this.device.gl.bindVertexArray(null)}setConstantWebGL(t,i){this._enable(t,!1),this.attributes[t]=i}bindBeforeRender(){this.device.gl.bindVertexArray(this.handle),this._applyConstantAttributes()}unbindAfterRender(){this.device.gl.bindVertexArray(null)}_applyConstantAttributes(){for(let t=0;t<this.maxVertexAttributes;++t){const i=this.attributes[t];ArrayBuffer.isView(i)&&this.device.setConstantAttributeWebGL(t,i)}}_getAccessor(t){const i=this.attributeInfosByLocation[t];if(!i)throw new Error(`Unknown attribute location ${t}`);const r=ed(i.bufferDataType);return{size:i.bufferComponents,type:r,stride:i.byteStride,offset:i.byteOffset,normalized:i.normalized,integer:i.integer,divisor:i.stepMode==="instance"?1:0}}_enable(t,i=!0){const s=nc.isConstantAttributeZeroSupported(this.device)||t!==0;(i||s)&&(t=Number(t),this.device.gl.bindVertexArray(this.handle),i?this.device.gl.enableVertexAttribArray(t):this.device.gl.disableVertexAttribArray(t),this.device.gl.bindVertexArray(null))}getConstantBuffer(t,i){const r=m3(i),s=r.byteLength*t,o=r.length*t;if(this.buffer&&s!==this.buffer.byteLength)throw new Error(`Buffer size is immutable, byte length ${s} !== ${this.buffer.byteLength}.`);let a=!this.buffer;if(this.buffer=this.buffer||this.device.createBuffer({byteLength:s}),a||(a=!_3(r,this.bufferValue)),a){const c=Cb(i.constructor,o);p3({target:c,source:r,start:0,count:o}),this.buffer.write(c),this.bufferValue=i}return this.buffer}}function m3(n){return Array.isArray(n)?new Float32Array(n):n}function _3(n,e){if(!n||!e||n.length!==e.length||n.constructor!==e.constructor)return!1;for(let t=0;t<n.length;++t)if(n[t]!==e[t])return!1;return!0}class b3 extends So{constructor(t,i){super(t,i);h(this,"device");h(this,"gl");h(this,"handle");h(this,"layout");h(this,"buffers",{});h(this,"unusedBuffers",{});h(this,"bindOnUse",!0);h(this,"_bound",!1);this.device=t,this.gl=t.gl,this.handle=this.props.handle||this.gl.createTransformFeedback(),this.layout=this.props.layout,i.buffers&&this.setBuffers(i.buffers),Object.seal(this)}destroy(){this.gl.deleteTransformFeedback(this.handle),super.destroy()}begin(t="point-list"){this.gl.bindTransformFeedback(36386,this.handle),this.bindOnUse&&this._bindBuffers(),this.gl.beginTransformFeedback(h3(t))}end(){this.gl.endTransformFeedback(),this.bindOnUse&&this._unbindBuffers(),this.gl.bindTransformFeedback(36386,null)}setBuffers(t){this.buffers={},this.unusedBuffers={},this.bind(()=>{for(const[i,r]of Object.entries(t))this.setBuffer(i,r)})}setBuffer(t,i){const r=this._getVaryingIndex(t),{buffer:s,byteLength:o,byteOffset:a}=this._getBufferRange(i);if(r<0){this.unusedBuffers[t]=s,S.warn(`${this.id} unusedBuffers varying buffer ${t}`)();return}this.buffers[r]={buffer:s,byteLength:o,byteOffset:a},this.bindOnUse||this._bindBuffer(r,s,a,o)}getBuffer(t){if(xu(t))return this.buffers[t]||null;const i=this._getVaryingIndex(t);return this.buffers[i]??null}bind(t=this.handle){if(typeof t!="function")return this.gl.bindTransformFeedback(36386,t),this;let i;return this._bound?i=t():(this.gl.bindTransformFeedback(36386,this.handle),this._bound=!0,i=t(),this._bound=!1,this.gl.bindTransformFeedback(36386,null)),i}unbind(){this.bind(null)}_getBufferRange(t){if(t instanceof Sn)return{buffer:t,byteOffset:0,byteLength:t.byteLength};const{buffer:i,byteOffset:r=0,byteLength:s=t.buffer.byteLength}=t;return{buffer:i,byteOffset:r,byteLength:s}}_getVaryingIndex(t){if(xu(t))return Number(t);for(const i of this.layout.varyings||[])if(t===i.name)return i.location;return-1}_bindBuffers(){for(const[t,i]of Object.entries(this.buffers)){const{buffer:r,byteLength:s,byteOffset:o}=this._getBufferRange(i);this._bindBuffer(Number(t),r,o,s)}}_unbindBuffers(){for(const t in this.buffers)this.gl.bindBufferBase(35982,Number(t),null)}_bindBuffer(t,i,r=0,s){const o=i&&i.handle;!o||s===void 0?this.gl.bindBufferBase(35982,t,o):this.gl.bindBufferRange(35982,t,o,r,s)}}function xu(n){return typeof n=="number"?Number.isInteger(n):/^\d+$/.test(n)}class y3 extends Po{constructor(t,i){super(t,i);h(this,"device");h(this,"handle");h(this,"_timestampPairs",[]);h(this,"_pendingReads",new Set);h(this,"_occlusionQuery",null);h(this,"_occlusionActive",!1);if(this.device=t,i.type==="timestamp"){if(i.count<2)throw new Error("Timestamp QuerySet requires at least two query slots");this._timestampPairs=new Array(Math.ceil(i.count/2)).fill(null).map(()=>({activeQuery:null,completedQueries:[]})),this.handle=null}else{if(i.count>1)throw new Error("WebGL occlusion QuerySet can only have one value");const r=this.device.gl.createQuery();if(!r)throw new Error("WebGL query not supported");this.handle=r}Object.seal(this)}get[Symbol.toStringTag](){return"QuerySet"}destroy(){if(!this.destroyed){this.handle&&this.device.gl.deleteQuery(this.handle);for(const t of this._timestampPairs){t.activeQuery&&(this._cancelPendingQuery(t.activeQuery),this.device.gl.deleteQuery(t.activeQuery.handle));for(const i of t.completedQueries)this._cancelPendingQuery(i),this.device.gl.deleteQuery(i.handle)}this._occlusionQuery&&(this._cancelPendingQuery(this._occlusionQuery),this.device.gl.deleteQuery(this._occlusionQuery.handle));for(const t of Array.from(this._pendingReads))this._cancelPendingQuery(t);this.destroyResource()}}isResultAvailable(t){return this.props.type==="timestamp"?t===void 0?this._timestampPairs.some((i,r)=>this._isTimestampPairAvailable(r)):this._isTimestampPairAvailable(this._getTimestampPairIndex(t)):this._occlusionQuery?this._pollQueryAvailability(this._occlusionQuery):!1}async readResults(t){const i=(t==null?void 0:t.firstQuery)||0,r=(t==null?void 0:t.queryCount)||this.props.count-i;if(this._validateRange(i,r),this.props.type==="timestamp"){const s=new Array(r).fill(0n),o=Math.floor(i/2),a=Math.floor((i+r-1)/2);for(let c=o;c<=a;c++){const l=await this._consumeTimestampPairResult(c),u=c*2,f=u+1;u>=i&&u<i+r&&(s[u-i]=0n),f>=i&&f<i+r&&(s[f-i]=l)}return s}if(!this._occlusionQuery)throw new Error("Occlusion query has not been started");return[await this._consumeQueryResult(this._occlusionQuery)]}async readTimestampDuration(t,i){if(this.props.type!=="timestamp")throw new Error("Timestamp durations require a timestamp QuerySet");if(t<0||i>=this.props.count||i<=t)throw new Error("Timestamp duration range is out of bounds");if(t%2!==0||i!==t+1)throw new Error("WebGL timestamp durations require adjacent even/odd query indices");const r=await this._consumeTimestampPairResult(this._getTimestampPairIndex(t));return Number(r)/1e6}beginOcclusionQuery(){if(this.props.type!=="occlusion")throw new Error("Occlusion queries require an occlusion QuerySet");if(!this.handle)throw new Error("WebGL occlusion query is not available");if(this._occlusionActive)throw new Error("Occlusion query is already active");this.device.gl.beginQuery(35887,this.handle),this._occlusionQuery={handle:this.handle,promise:null,result:null,disjoint:!1,cancelled:!1,pollRequestId:null,resolve:null,reject:null},this._occlusionActive=!0}endOcclusionQuery(){if(!this._occlusionActive)throw new Error("Occlusion query is not active");this.device.gl.endQuery(35887),this._occlusionActive=!1}writeTimestamp(t){if(this.props.type!=="timestamp")throw new Error("Timestamp writes require a timestamp QuerySet");const i=this._getTimestampPairIndex(t),r=this._timestampPairs[i];if(t%2===0){if(r.activeQuery)throw new Error("Timestamp query pair is already active");const s=this.device.gl.createQuery();if(!s)throw new Error("WebGL query not supported");const o={handle:s,promise:null,result:null,disjoint:!1,cancelled:!1,pollRequestId:null,resolve:null,reject:null};this.device.gl.beginQuery(35007,s),r.activeQuery=o;return}if(!r.activeQuery)throw new Error("Timestamp query pair was ended before it was started");this.device.gl.endQuery(35007),r.completedQueries.push(r.activeQuery),r.activeQuery=null}_validateRange(t,i){if(t<0||i<0||t+i>this.props.count)throw new Error("Query read range is out of bounds")}_getTimestampPairIndex(t){if(t<0||t>=this.props.count)throw new Error("Query index is out of bounds");return Math.floor(t/2)}_isTimestampPairAvailable(t){const i=this._timestampPairs[t];return!i||i.completedQueries.length===0?!1:this._pollQueryAvailability(i.completedQueries[0])}_pollQueryAvailability(t){if(t.cancelled||this.destroyed)return t.result=0n,!0;if(t.result!==null||t.disjoint)return!0;if(!this.device.gl.getQueryParameter(t.handle,34919))return!1;const r=!!this.device.gl.getParameter(36795);return t.disjoint=r,t.result=r?0n:BigInt(this.device.gl.getQueryParameter(t.handle,34918)),!0}async _consumeTimestampPairResult(t){const i=this._timestampPairs[t];if(!i||i.completedQueries.length===0)throw new Error("Timestamp query pair has no completed result");const r=i.completedQueries.shift();try{return await this._consumeQueryResult(r)}finally{this.device.gl.deleteQuery(r.handle)}}_consumeQueryResult(t){return t.promise||(this._pendingReads.add(t),t.promise=new Promise((i,r)=>{t.resolve=i,t.reject=r;const s=()=>{if(t.pollRequestId=null,t.cancelled||this.destroyed){this._pendingReads.delete(t),t.promise=null,t.resolve=null,t.reject=null,i(0n);return}if(!this._pollQueryAvailability(t)){t.pollRequestId=this._requestAnimationFrame(s);return}this._pendingReads.delete(t),t.promise=null,t.resolve=null,t.reject=null,t.disjoint?r(new Error("GPU timestamp query was invalidated by a disjoint event")):i(t.result||0n)};s()})),t.promise}_cancelPendingQuery(t){if(this._pendingReads.delete(t),t.cancelled=!0,t.pollRequestId!==null&&(this._cancelAnimationFrame(t.pollRequestId),t.pollRequestId=null),t.resolve){const i=t.resolve;t.promise=null,t.resolve=null,t.reject=null,i(0n)}}_requestAnimationFrame(t){return requestAnimationFrame(t)}_cancelAnimationFrame(t){cancelAnimationFrame(t)}}class w3 extends To{constructor(t,i={}){super(t,{});h(this,"device");h(this,"gl");h(this,"handle");h(this,"signaled");h(this,"_signaled",!1);this.device=t,this.gl=t.gl;const r=this.props.handle||this.gl.fenceSync(this.gl.SYNC_GPU_COMMANDS_COMPLETE,0);if(!r)throw new Error("Failed to create WebGL fence");this.handle=r,this.signaled=new Promise(s=>{const o=()=>{const a=this.gl.clientWaitSync(this.handle,0,0);a===this.gl.ALREADY_SIGNALED||a===this.gl.CONDITION_SATISFIED?(this._signaled=!0,s()):setTimeout(o,1)};o()})}isSignaled(){if(this._signaled)return!0;const t=this.gl.getSyncParameter(this.handle,this.gl.SYNC_STATUS);return this._signaled=t===this.gl.SIGNALED,this._signaled}destroy(){this.destroyed||this.gl.deleteSync(this.handle)}}function hd(n){switch(n){case 6406:case 33326:case 6403:case 36244:return 1;case 33339:case 33340:case 33328:case 33320:case 33319:return 2;case 6407:case 36248:case 34837:return 3;case 6408:case 36249:case 34836:return 4;default:return 0}}function v3(n){switch(n){case 5121:return 1;case 33635:case 32819:case 32820:return 2;case 5126:return 4;default:return 0}}function x3(n,e){var b;const{sourceX:t=0,sourceY:i=0,sourceAttachment:r=0}=e||{};let{target:s=null,sourceWidth:o,sourceHeight:a,sourceDepth:c,sourceFormat:l,sourceType:u}=e||{};const{framebuffer:f,deleteFramebuffer:d}=dd(n),{gl:g,handle:p}=f;o||(o=f.width),a||(a=f.height);const m=(b=f.colorAttachments[r])==null?void 0:b.texture;if(!m)throw new Error(`Invalid framebuffer attachment ${r}`);c=(m==null?void 0:m.depth)||1,l||(l=(m==null?void 0:m.glFormat)||6408),u||(u=(m==null?void 0:m.glType)||5121),s=P3(s,u,l,o,a);const _=Oe.getDataType(s);u=u||zP(_);const w=g.bindFramebuffer(36160,p);return g.readBuffer(36064+r),g.readPixels(t,i,o,a,l,u,s),g.readBuffer(36064),g.bindFramebuffer(36160,w||null),d&&f.destroy(),s}function E3(n,e){const{target:t,sourceX:i=0,sourceY:r=0,sourceFormat:s=6408,targetByteOffset:o=0}=e||{};let{sourceWidth:a,sourceHeight:c,sourceType:l}=e||{};const{framebuffer:u,deleteFramebuffer:f}=dd(n);a=a||u.width,c=c||u.height;const d=u;l=l||5121;let g=t;if(!g){const m=hd(s),_=v3(l),w=o+a*c*m*_;g=d.device.createBuffer({byteLength:w})}const p=n.device.createCommandEncoder();return p.copyTextureToBuffer({sourceTexture:n,width:a,height:c,origin:[i,r],destinationBuffer:g,byteOffset:o}),p.destroy(),f&&u.destroy(),g}function dd(n){return n instanceof Zi?{framebuffer:n,deleteFramebuffer:!1}:{framebuffer:S3(n),deleteFramebuffer:!0}}function S3(n,e){const{device:t,width:i,height:r,id:s}=n;return t.createFramebuffer({...e,id:`framebuffer-for-${s}`,width:i,height:r,colorAttachments:[n]})}function P3(n,e,t,i,r,s){if(n)return n;e||(e=5121);const o=od(e),a=Oe.getTypedArrayConstructor(o),c=hd(t);return new a(i*r*c)}function T3(n){const e=new Map;for(const t in n){const i=n[t];if(t<"a"){const r=e.get(i);e.set(i,r?`${r}, GL.${t}`:`GL.${t}`)}}return e}class dt extends Vt{constructor(t){var f;super({...t,id:t.id||xP("webgl-device")});h(this,"type","webgl");h(this,"handle");h(this,"features");h(this,"limits");h(this,"info");h(this,"canvasContext");h(this,"preferredColorFormat","rgba8unorm");h(this,"preferredDepthFormat","depth24plus");h(this,"commandEncoder");h(this,"lost");h(this,"_resolveContextLost");h(this,"_isLost",!1);h(this,"gl");h(this,"_glKeyByValue",null);h(this,"_constants");h(this,"extensions");h(this,"_polyfilled",!1);h(this,"spectorJS");const i=Vt._getCanvasContextProps(t);if(!i)throw new Error("WebGLDevice requires props.createCanvasContext to be set");const r=((f=i.canvas)==null?void 0:f.gl)??null;let s=dt.getDeviceFromContext(r);if(s)throw new Error(`WebGL context already attached to device ${s.id}`);this.canvasContext=new wP(this,i),this.lost=new Promise(d=>{this._resolveContextLost=d});const o={...t.webgl};i.alphaMode==="premultiplied"&&(o.premultipliedAlpha=!0),t.powerPreference!==void 0&&(o.powerPreference=t.powerPreference),t.failIfMajorPerformanceCaveat!==void 0&&(o.failIfMajorPerformanceCaveat=t.failIfMajorPerformanceCaveat);const c=this.props._handle||QS(this.canvasContext.canvas,{onContextLost:d=>{var g;return(g=this._resolveContextLost)==null?void 0:g.call(this,{reason:"destroyed",message:"Entered sleep mode, or too many apps or browser tabs are using the GPU."})},onContextRestored:d=>{console.log("WebGL context restored")}},o);if(!c)throw new Error("WebGL context creation failed");if(s=dt.getDeviceFromContext(c),s){if(t._reuseDevices)return S.log(1,`Not creating a new Device, instead returning a reference to Device ${s.id} already attached to WebGL context`,s)(),this.canvasContext.destroy(),s._reused=!0,s;throw new Error(`WebGL context already attached to device ${s.id}`)}this.handle=c,this.gl=c,this.spectorJS=zS({...this.props,gl:this.handle});const l=Xo(this.handle);l.device=this,l.extensions||(l.extensions={}),this.extensions=l.extensions,this.info=JS(this.gl,this.extensions),this.limits=new _P(this.gl),this.features=new mP(this.gl,this.extensions,this.props._disabledFeatures),this.props._initializeFeatures&&this.features.initializeFeatures(),new ft(this.gl,{log:(...d)=>S.log(1,...d)()}).trackState(this.gl,{copyState:!1}),(t.debug||t.debugWebGL)&&(this.gl=$S(this.gl,{traceWebGL:t.debugWebGL}),S.warn("WebGL debug mode activated. Performance reduced.")()),t.debugWebGL&&(S.level=Math.max(S.level,1)),this.commandEncoder=new vu(this,{id:`${this}-command-encoder`}),this.canvasContext._startObservers()}static getDeviceFromContext(t){var i;return t?((i=t.luma)==null?void 0:i.device)??null:null}get[Symbol.toStringTag](){return"WebGLDevice"}toString(){return`${this[Symbol.toStringTag]}(${this.id})`}isVertexFormatSupported(t){switch(t){case"unorm8x4-bgra":return!1;default:return!0}}destroy(){var t;if(!this.props._reuseDevices&&!this._reused){this._isLost=!0,(t=this.commandEncoder)==null||t.destroy();const i=Xo(this.handle);i.device=null}}get isLost(){return this._isLost||this.gl.isContextLost()}createCanvasContext(t){throw new Error("WebGL only supports a single canvas")}createPresentationContext(t){return new vP(this,t||{})}createBuffer(t){const i=this._normalizeBufferProps(t);return new Sn(this,i)}createTexture(t){return new Pn(this,t)}createExternalTexture(t){throw new Error("ExternalTexture is not available on WebGL")}createSampler(t){return new OP(this,t)}createShader(t){return new TP(this,t)}createFramebuffer(t){return new En(this,t)}createVertexArray(t){return new nc(this,t)}createTransformFeedback(t){return new b3(this,t)}createQuerySet(t){return new y3(this,t)}createFence(){return new w3(this)}createRenderPipeline(t){return new i3(this,t)}_createSharedRenderPipelineWebGL(t){return new s3(this,t)}createComputePipeline(t){throw new Error("ComputePipeline not supported in WebGL")}createRenderBundleEncoder(t){throw new Error("Render bundles are only supported in WebGPU")}createCommandEncoder(t={}){return new vu(this,t)}submit(t){let i=null;t||({submittedCommandEncoder:i,commandBuffer:t}=this._finalizeDefaultCommandEncoderForSubmit());try{t._executeCommands(),i&&i.resolveTimeProfilingQuerySet().then(()=>{this.commandEncoder._gpuTimeMs=i._gpuTimeMs}).catch(()=>{})}finally{t.destroy()}}writeBufferViaCommandEncoder(t,i,r,s=0){i.write(r,s)}_finalizeDefaultCommandEncoderForSubmit(){const t=this.commandEncoder,i=t.finish();return this.commandEncoder.destroy(),this.commandEncoder=this.createCommandEncoder({id:t.props.id,timeProfilingQuerySet:t.getTimeProfilingQuerySet()}),{submittedCommandEncoder:t,commandBuffer:i}}readPixelsToArrayWebGL(t,i){return x3(t,i)}readPixelsToBufferWebGL(t,i){return E3(t,i)}setParametersWebGL(t){rn(this.gl,t)}getParametersWebGL(t){return Qh(this.gl,t)}withParametersWebGL(t,i){return je(this.gl,t,i)}resetWebGL(){S.warn("WebGLDevice.resetWebGL is deprecated, use only for debugging")(),YS(this.gl)}_getDeviceSpecificTextureFormatCapabilities(t){return fP(this.gl,t,this.extensions)}loseDevice(){var s;let t=!1;const r=this.getExtension("WEBGL_lose_context").WEBGL_lose_context;return r&&(t=!0,r.loseContext()),(s=this._resolveContextLost)==null||s.call(this,{reason:"destroyed",message:"Application triggered context loss"}),t}pushState(){ft.get(this.gl).push()}popState(){ft.get(this.gl).pop()}getGLKey(t,i){const r=this._getGLKeyByValue().get(Number(t));return r||(i!=null&&i.emptyIfUnknown?"":String(t))}getGLKeys(t){const i={emptyIfUnknown:!0};return Object.entries(t).reduce((r,[s,o])=>(r[`${s}:${this.getGLKey(s,i)}`]=`${o}:${this.getGLKey(o,i)}`,r),{})}_getGLKeyByValue(){return this._glKeyByValue??(this._glKeyByValue=T3(this.gl)),this._glKeyByValue}setConstantAttributeWebGL(t,i){const r=this.limits.maxVertexAttributes;this._constants=this._constants||new Array(r).fill(null);const s=this._constants[t];switch(s&&M3(s,i)&&S.info(1,`setConstantAttributeWebGL(${t}) could have been skipped, value unchanged`)(),this._constants[t]=i,i.constructor){case Float32Array:A3(this,t,i);break;case Int32Array:L3(this,t,i);break;case Uint32Array:C3(this,t,i);break;default:throw new Error("constant")}}getExtension(t){return yt(this.gl,t,this.extensions),this.extensions}_setWebGLDebugMetadata(t,i,r){t.luma=i;const s={props:r.spector,id:r.spector.id};t.__SPECTOR_Metadata=s}}function A3(n,e,t){switch(t.length){case 1:n.gl.vertexAttrib1fv(e,t);break;case 2:n.gl.vertexAttrib2fv(e,t);break;case 3:n.gl.vertexAttrib3fv(e,t);break;case 4:n.gl.vertexAttrib4fv(e,t);break}}function L3(n,e,t){n.gl.vertexAttribI4iv(e,t)}function C3(n,e,t){n.gl.vertexAttribI4uiv(e,t)}function M3(n,e){if(!n||!e||n.length!==e.length||n.constructor!==e.constructor)return!1;for(let t=0;t<n.length;++t)if(n[t]!==e[t])return!1;return!0}const Eu=Object.freeze(Object.defineProperty({__proto__:null,WebGLDevice:dt},Symbol.toStringTag,{value:"Module"}));function De(){}const I3=({isDragging:n})=>n?"grabbing":"grab";function Su(n){var e;return((e=n.deviceProps)==null?void 0:e.debug)??n.debug}const gd={id:"",width:"100%",height:"100%",style:null,viewState:null,initialViewState:null,pickingRadius:0,pickAsync:"auto",layerFilter:null,parameters:{},parent:null,device:null,deviceProps:{},gl:null,canvas:null,_canvases:null,layers:[],effects:[],views:null,controller:null,useDevicePixels:!0,touchAction:"none",eventRecognizerOptions:{},_framebuffer:null,_animate:!1,_pickable:!0,_typedArrayManagerProps:{},_customRender:null,widgets:[],onDeviceInitialized:De,onWebGLInitialized:De,onResize:De,onViewStateChange:De,onInteractionStateChange:De,onBeforeRender:De,onAfterRender:De,onLoad:De,onError:n=>F.error(n.message,n.cause)(),onHover:null,onClick:null,onDragStart:null,onDrag:null,onDragEnd:null,_onMetrics:null,getCursor:I3,getTooltip:null,debug:!1,drawPickingColors:!1};class hr{constructor(e){this.width=0,this.height=0,this.userData={},this.device=null,this.canvas=null,this.viewManager=null,this.layerManager=null,this.effectManager=null,this.deckRenderer=null,this.deckPicker=null,this.eventManager=null,this.eventManagers={},this.widgetManager=null,this.tooltip=null,this.animationLoop=null,this._canvasContext=null,this._deviceResizeHandler=null,this.cursorState={isHovering:!1,isDragging:!1},this.stats=new Rr({id:"deck.gl"}),this.metrics={fps:0,setPropsTime:0,layersCount:0,drawLayersCount:0,updateLayersCount:0,updateAttributesCount:0,updateAttributesTime:0,framesRedrawn:0,pickTime:0,pickCount:0,pickLayersCount:0,gpuTime:0,gpuTimePerFrame:0,cpuTime:0,cpuTimePerFrame:0,bufferMemory:0,textureMemory:0,renderbufferMemory:0,gpuMemory:0},this._metricsCounter=0,this._hoverPickSequence=0,this._pointerDownPickSequence=0,this._needsRedraw="Initial render",this._canvasManager=new IS({createEventManager:r=>this._createEventManager(r),getEventRoot:r=>this._getEventRoot(r)}),this._ownedCanvas=null,this._pickRequest={mode:"hover",x:-1,y:-1,radius:0,canvasId:void 0,event:null,unproject3D:!1},this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this._onPointerMove=r=>{const{_pickRequest:s}=this,o=this._getCanvasIdFromEvent(r);if(r.type==="pointerleave")s.x=-1,s.y=-1,s.radius=0,s.canvasId=o;else{if(r.leftButton||r.rightButton)return;{const a=r.offsetCenter;if(!a)return;s.x=a.x,s.y=a.y,s.radius=this.props.pickingRadius,s.canvasId=o}}this.layerManager&&(this.layerManager.context.mousePosition={x:s.x,y:s.y}),s.event=r},this._onEvent=r=>{const s=Mi[r.type],o=r.offsetCenter,a=this._getCanvasIdFromEvent(r);if(!s||!o||!this.layerManager)return;const c=this.layerManager.getLayers(),l=this._getInternalPickingMode();if(!l)return;if(l==="sync"){const f=r.type==="click"&&this._shouldUnproject3D(c)?this._getFirstPickedInfo(this._pickPointSync(this._getPointPickOptions(o.x,o.y,{unproject3D:!0,canvasId:a},c))):this._getLastPointerDownPickingInfo(o.x,o.y,a,c);this._dispatchPickingEvent(f,r);return}(this._lastPointerDownInfoPromise||Promise.resolve(this._getLastPointerDownPickingInfo(o.x,o.y,a,c))).then(f=>{this._dispatchPickingEvent(f,r)}).catch(f=>{var d,g;return(g=(d=this.props).onError)==null?void 0:g.call(d,f)})},this._onPointerDown=r=>{var f;const s=r.offsetCenter,o=this._getCanvasIdFromEvent(r);if(!s)return;const a=this._getInternalPickingMode();if(!a)return;const c=((f=this.layerManager)==null?void 0:f.getLayers())||[],l=++this._pointerDownPickSequence;if(a==="sync"){const d=this._pickPointSync({x:s.x,y:s.y,canvasId:o,radius:this.props.pickingRadius}),g=this._getFirstPickedInfo(d);this._lastPointerDownInfo=g,this._lastPointerDownInfoPromise=Promise.resolve(g);return}const u=this._pickPointAsync(this._getPointPickOptions(s.x,s.y,{canvasId:o},c)).then(d=>this._getFirstPickedInfo(d)).then(d=>(l===this._pointerDownPickSequence&&(this._lastPointerDownInfo=d),d)).catch(d=>{var p,m;(m=(p=this.props).onError)==null||m.call(p,d);const g=this.deckPicker&&this.viewManager?this._getLastPointerDownPickingInfo(s.x,s.y,o,c):{};return l===this._pointerDownPickSequence&&(this._lastPointerDownInfo=g),g});this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=u};const t=e;this.props={...gd,...e},e=this.props,this._validateCanvasConfiguration(e),e.viewState&&e.initialViewState&&F.warn("View state tracking is disabled. Use either `initialViewState` for auto update or `viewState` for manual update.")(),this.viewState=this.props.initialViewState,e.device&&(this.device=e.device,this._setDeviceCanvasContext(e.device));let i=this.device;!i&&e.gl&&(e.gl instanceof WebGLRenderingContext&&F.error("WebGL1 context not supported.")(),i=Ms.attach(e.gl,{_cacheShaders:!0,_cachePipelines:!0,...e.deviceProps,debug:Su(e)})),i||(i=this._createDevice(e)),this.animationLoop=this._createAnimationLoop(i,e),this.setProps(t),e._typedArrayManagerProps&&$n.setOptions(e._typedArrayManagerProps),this.animationLoop.start()}finalize(){var e,t,i,r,s,o,a,c,l,u;this._restoreDeviceResizeHandler(),(e=this.animationLoop)==null||e.stop(),(t=this.animationLoop)==null||t.destroy(),this.animationLoop=null,this._hoverPickSequence++,this._pointerDownPickSequence++,this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,(i=this.layerManager)==null||i.finalize(),this.layerManager=null,(r=this.viewManager)==null||r.finalize(),this.viewManager=null,(s=this.effectManager)==null||s.finalize(),this.effectManager=null,(o=this.deckRenderer)==null||o.finalize(),this.deckRenderer=null,(a=this.deckPicker)==null||a.finalize(),this.deckPicker=null,Object.keys(this._canvasManager.targets).length||(c=this.eventManager)==null||c.destroy(),this.eventManager=null,this.eventManagers={},(l=this.widgetManager)==null||l.finalize(),this.widgetManager=null,this._canvasManager.finalize(),this._isMultiCanvasMode()?this.canvas=null:this.canvas&&this.canvas===this._ownedCanvas&&((u=this.canvas.parentElement)==null||u.removeChild(this.canvas),this.canvas=null,this._ownedCanvas=null),this._canvasContext=null}setProps(e){var i,r,s,o,a,c;this.stats.get("setProps Time").timeStart(),"onLayerHover"in e&&F.removed("onLayerHover","onHover")(),"onLayerClick"in e&&F.removed("onLayerClick","onClick")(),e.initialViewState&&!se(this.props.initialViewState,e.initialViewState,3)&&(this.viewState=e.initialViewState),U(!("_canvases"in e)||Array.isArray(e._canvases)===this._isMultiCanvasMode()),Object.assign(this.props,e),this._validateCanvasConfiguration(this.props),this._validateInternalPickingMode(),this.device&&this._isMultiCanvasMode()&&this._syncCanvasTargets(),this._setCanvasSize(this.props);const t=Object.create(this.props);if(Object.assign(t,{views:this._getViews(),width:this.width,height:this.height,viewState:this._getViewState(),eventManagers:this.eventManagers}),e.device&&e.device.id!==((i=this.device)==null?void 0:i.id)){const l=e.device.getDefaultCanvasContext();(r=this.animationLoop)==null||r.stop(),!this._isMultiCanvasMode()&&this.canvas!==l.canvas&&((s=this.canvas)==null||s.remove(),(o=this.eventManager)==null||o.destroy(),this.canvas=null),this._setDeviceCanvasContext(e.device),F.log(`recreating animation loop for new device! id=${e.device.id}`)(),this.animationLoop=this._createAnimationLoop(e.device,e),this.animationLoop.start()}if((a=this.animationLoop)==null||a.setProps(t),e.useDevicePixels!==void 0&&((c=this._canvasContext)!=null&&c.setProps)){this._canvasContext.setProps({useDevicePixels:e.useDevicePixels});for(const l of Object.values(this._canvasManager.targets))l.presentationContext.setProps({useDevicePixels:e.useDevicePixels})}this.layerManager&&(this.viewManager.setProps(t),this.layerManager.activateViewport(this.getViewports()[0]),this.layerManager.setProps(t),this.effectManager.setProps(t),this.deckRenderer.setProps(t),this.deckPicker.setProps(t),this.widgetManager.setProps(t)),this.stats.get("setProps Time").timeEnd()}needsRedraw(e={clearRedrawFlags:!1}){if(!this.layerManager)return!1;if(this.props._animate)return"Deck._animate";let t=this._needsRedraw;e.clearRedrawFlags&&(this._needsRedraw=!1);const i=this.viewManager.needsRedraw(e),r=this.layerManager.needsRedraw(e),s=this.effectManager.needsRedraw(e),o=this.deckRenderer.needsRedraw(e);return t=t||i||r||s||o,t}redraw(e){if(!this.layerManager)return;let t=this.needsRedraw({clearRedrawFlags:!0});t=e||t,t&&(this.stats.get("Redraw Count").incrementCount(),this.props._customRender?this.props._customRender(t):this._drawLayers(t))}get isInitialized(){return this.viewManager!==null}getViews(){return U(this.viewManager),this.viewManager.views}getView(e){return U(this.viewManager),this.viewManager.getView(e)}getViewports(e){return U(this.viewManager),this.viewManager.getViewports(e)}getCanvas(){return this.canvas}getCanvasContext(e){var i,r;const t=e?(r=(i=this.viewManager)==null?void 0:i.getView(e))==null?void 0:r.props.canvasId:void 0;return this._getCanvasContext(t)}getEventManager(e){if(!e||!this.viewManager)return this.eventManager;const t=this.viewManager.getCanvasId(e)||zt;return this.eventManagers[t]||this.eventManager}async pickObjectAsync(e){const t=(await this._pickAsync("pickObjectAsync","pickObject Time",e)).result;return t.length?t[0]:null}async pickObjectsAsync(e){return await this._pickAsync("pickObjectsAsync","pickObjects Time",e)}pickObject(e){const t=this._pick("pickObject","pickObject Time",e).result;return t.length?t[0]:null}pickMultipleObjects(e){return e.depth=e.depth||10,this._pick("pickObject","pickMultipleObjects Time",e).result}pickObjects(e){return this._pick("pickObjects","pickObjects Time",e)}_pickPositionForController(e,t,i){var s;return this._getInternalPickingMode()!=="sync"?null:this.pickObject({x:e,y:t,radius:0,unproject3D:!0,canvasId:i?(s=this.viewManager)==null?void 0:s.getCanvasId(i):void 0})}_addResources(e,t=!1){for(const i in e)this.layerManager.resourceManager.add({resourceId:i,data:e[i],forceUpdate:t})}_removeResources(e){for(const t of e)this.layerManager.resourceManager.remove(t)}_addDefaultEffect(e){this.effectManager.addDefaultEffect(e)}_addDefaultShaderModule(e){this.layerManager.addDefaultShaderModule(e)}_removeDefaultShaderModule(e){var t;(t=this.layerManager)==null||t.removeDefaultShaderModule(e)}_resolveInternalPickingMode(){var i,r;const{pickAsync:e}=this.props,t=((i=this.device)==null?void 0:i.type)||((r=this.props.deviceProps)==null?void 0:r.type);if(e==="auto")return t==="webgpu"?"async":"sync";if(e==="sync"&&t==="webgpu")throw new Error('`pickAsync: "sync"` is not supported when Deck is using a WebGPU device.');return e}_getInternalPickingMode(){var e,t;try{return this._resolveInternalPickingMode()}catch(i){return(t=(e=this.props).onError)==null||t.call(e,i),null}}_validateInternalPickingMode(){this._getInternalPickingMode()}_getFirstPickedInfo({result:e,emptyInfo:t}){return e[0]||t}_shouldUnproject3D(e=(t=>(t=this.layerManager)==null?void 0:t.getLayers())()||[]){return e.some(i=>i.props.pickable==="3d")}_getPointPickOptions(e,t,i={},r=(s=>(s=this.layerManager)==null?void 0:s.getLayers())()||[]){return{x:e,y:t,canvasId:i.canvasId,radius:this.props.pickingRadius,unproject3D:this._shouldUnproject3D(r),...i}}_pickPointSync(e){return this._pick("pickObject","pickObject Time",e)}_pickPointAsync(e){return this._pickAsync("pickObjectAsync","pickObject Time",e)}_getLastPointerDownPickingInfo(e,t,i,r=(s=>(s=this.layerManager)==null?void 0:s.getLayers())()||[]){return this.deckPicker.getLastPickedObject({x:e,y:t,layers:r,viewports:this.getViewports({x:e,y:t,canvasId:i})},this._lastPointerDownInfo)}_applyHoverCallbacks({result:e,emptyInfo:t},i){var o,a,c;if(!this.widgetManager)return;this.cursorState.isHovering=e.length>0;let r=t,s=!1;for(const l of e)r=l,s=((o=l.layer)==null?void 0:o.onHover(l,i))||s;s||((c=(a=this.props).onHover)==null||c.call(a,r,i),this.widgetManager.onHover(r,i))}_dispatchPickingEvent(e,t){if(!this.layerManager||!this.widgetManager)return;const i=Mi[t.type];if(!i)return;const{layer:r}=e,s=r&&(r[i]||r.props[i]),o=this.props[i];let a=!1;s&&(a=s.call(r,e,t)),a||(o==null||o(e,t),this.widgetManager.onEvent(e,t))}_pickAsync(e,t,i){U(this.deckPicker);const{stats:r}=this,s=this._isMultiCanvasMode()?i.canvasId||this._getDefaultCanvasId():i.canvasId,o=this._getCanvasContext(s)||void 0;r.get("Pick Count").incrementCount(),r.get(t).timeStart(),this._resizeForCanvasTarget(s);const a=this.deckPicker[e]({layers:this.layerManager.getLayers(i),views:this.viewManager.getViews(),viewports:this.getViewports({...i,canvasId:s}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...i,canvasId:s,canvasContext:o});return r.get(t).timeEnd(),a}_pick(e,t,i){U(this.deckPicker);const{stats:r}=this,s=this._isMultiCanvasMode()?i.canvasId||this._getDefaultCanvasId():i.canvasId,o=this._getCanvasContext(s)||void 0;r.get("Pick Count").incrementCount(),r.get(t).timeStart(),this._resizeForCanvasTarget(s);const a=this.deckPicker[e]({layers:this.layerManager.getLayers(i),views:this.viewManager.getViews(),viewports:this.getViewports({...i,canvasId:s}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...i,canvasId:s,canvasContext:o});return r.get(t).timeEnd(),a}_createCanvas(e){let t=e.canvas;return typeof t=="string"&&(t=document.getElementById(t),U(t)),t?this._ownedCanvas=null:(t=document.createElement("canvas"),t.id=e.id||"deckgl-overlay",e.width&&typeof e.width=="number"&&(t.width=e.width),e.height&&typeof e.height=="number"&&(t.height=e.height),(e.parent||document.body).appendChild(t),this._ownedCanvas=t),Object.assign(t.style,e.style),t}_isMultiCanvasMode(){return Array.isArray(this.props._canvases)}_getDefaultCanvasId(){return this._canvasManager.order[0]||zt}_validateCanvasConfiguration(e){var t;Array.isArray(e._canvases)&&(U(!e.canvas),U(!e.gl),U(!((t=e.device)!=null&&t.canvasContext)||e.device.getDefaultCanvasContext().offscreenCanvas))}_createEventManager(e){const t=new Ex(e,{touchAction:this.props.touchAction,recognizers:Object.keys(Ml).map(i=>{var u;const[r,s,o,a]=Ml[i],c=(u=this.props.eventRecognizerOptions)==null?void 0:u[i],l={...s,...c,event:i};return{recognizer:new r(l),recognizeWith:o,requireFailure:a}}),events:{pointerdown:this._onPointerDown,pointermove:this._onPointerMove,pointerleave:this._onPointerMove}});for(const i in Mi)i==="dblclick"?t.watch(i,this._onEvent):t.on(i,this._onEvent);return t}_getEventRoot(e){var t;return e.closest(".deck-events-root")||((t=this.props.parent)==null?void 0:t.querySelector(".deck-events-root"))||e}_syncCanvasTargets(){var t;if(!this.device||!this._isMultiCanvasMode())return;this._canvasManager.syncCanvasEntries({device:this.device,canvases:this.props._canvases||[],useDevicePixels:this.props.useDevicePixels}),this.eventManagers=this._canvasManager.eventManagers;const e=this._getDefaultCanvasId();this.eventManager=this.eventManagers[e]||null,this.canvas=((t=this._canvasManager.targets[e])==null?void 0:t.canvas)||null}_setCanvasContext(e){this._canvasContext=e,"style"in e.canvas&&(this.canvas=e.canvas)}_setDeviceCanvasContext(e,t={}){const i=e.getDefaultCanvasContext();this._setCanvasContext(i),this._setDeviceResizeHandler(e,t)}_setDeviceResizeHandler(e,t={}){var s;const i=!!t.syncDrawingBuffer;if(((s=this._deviceResizeHandler)==null?void 0:s.device)===e){this._deviceResizeHandler.syncDrawingBuffer=i;return}this._restoreDeviceResizeHandler();const r=o=>{var a;this._isMultiCanvasMode()?this._updateMultiCanvasDimensions():o===this._canvasContext&&this._canvasContext&&this._onCanvasContextResize(this._canvasContext,{syncDrawingBuffer:(a=this._deviceResizeHandler)==null?void 0:a.syncDrawingBuffer})};e.props.onResize=r,this._deviceResizeHandler={device:e,onResize:r,syncDrawingBuffer:i}}_restoreDeviceResizeHandler(){var t;const e=this._deviceResizeHandler;e&&((t=e.device.props)==null?void 0:t.onResize)===e.onResize&&(e.device.props.onResize=De),this._deviceResizeHandler=null}_setCanvasSize(e){var r;if(this._isMultiCanvasMode()||!this.canvas)return;const{width:t,height:i}=e;if(t||t===0){const s=Number.isFinite(t)?`${t}px`:t;this.canvas.style.width=s}if(i||i===0){const s=Number.isFinite(i)?`${i}px`:i;this.canvas.style.position=((r=e.style)==null?void 0:r.position)||"absolute",this.canvas.style.height=s}}_getCanvasIdFromEvent(e){return this._canvasManager.getCanvasIdFromEvent(e==null?void 0:e.rootElement)}_getCanvasContext(e){var t;return((t=this._canvasManager.getTarget(e))==null?void 0:t.presentationContext)||this._canvasContext}_resizeForCanvasTarget(e){var s;const t=this._canvasManager.getTarget(e);if(!t||!((s=this.device)!=null&&s.canvasContext))return;const[i,r]=t.presentationContext.getDrawingBufferSize();this.device.canvasContext.setDrawingBufferSize(i,r)}_createDeviceCanvas(e){if(this._isMultiCanvasMode()){const t=globalThis.OffscreenCanvas;if(!t)throw new Error("`_canvases` requires OffscreenCanvas support.");const i=typeof e.width=="number"&&Number.isFinite(e.width)?e.width:1,r=typeof e.height=="number"&&Number.isFinite(e.height)?e.height:1;return new t(i,r)}return this._createCanvas(e)}_updateCanvasSize(e=this._canvasContext){var s,o;if(this._isMultiCanvasMode()){this._updateMultiCanvasDimensions();return}const{canvas:t}=this,[i,r]=e?e.getCSSSize():[(t==null?void 0:t.clientWidth)??(t==null?void 0:t.width)??0,(t==null?void 0:t.clientHeight)??(t==null?void 0:t.height)??0];(i!==this.width||r!==this.height)&&(this.width=i,this.height=r,(s=this.viewManager)==null||s.setProps({width:i,height:r}),(o=this.layerManager)==null||o.activateViewport(this.getViewports()[0]),this.props.onResize({width:i,height:r},e||void 0))}_onCanvasContextResize(e,t={}){if(t.syncDrawingBuffer){const{width:i,height:r}=e.canvas;e.setDrawingBufferSize(i,r)}this._needsRedraw="Canvas resized",this._updateCanvasSize(e)}_updateMultiCanvasDimensions(){var i,r,s;const[e,t]=((i=this._getCanvasContext())==null?void 0:i.getCSSSize())||[0,0];(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,this.props.onResize({width:e,height:t})),this._needsRedraw="Canvas resized",(r=this.viewManager)==null||r.setNeedsUpdate("Canvas resized"),(s=this.viewManager)==null||s.setProps({width:this.width,height:this.height})}_createAnimationLoop(e,t){const{gl:i,onError:r}=t;return new zo({device:e,autoResizeDrawingBuffer:!i&&!Array.isArray(t._canvases),autoResizeViewport:!1,onInitialize:s=>this._setDevice(s.device),onRender:this._onRenderFrame.bind(this),onError:r})}_createDevice(e){var o,a;const t=(o=this.props.deviceProps)==null?void 0:o.createCanvasContext,i=typeof t=="object"?t:void 0,r={adapters:[],_cacheShaders:!0,_cachePipelines:!0,...e.deviceProps,debug:Su(e)};r.adapters.includes(Ms)||r.adapters.push(Ms);const s={alphaMode:((a=this.props.deviceProps)==null?void 0:a.type)==="webgpu"?"premultiplied":void 0};return go.createDevice({_reuseDevices:!0,type:"webgl",...r,createCanvasContext:{...s,...i,canvas:this._createDeviceCanvas(e),useDevicePixels:this.props.useDevicePixels,autoResize:!0}})}_getViewState(){return this.props.viewState||this.viewState}_getViews(){const{views:e}=this.props,t=Array.isArray(e)?e:e?[e]:[new Za({id:"default-view"})];return t.length&&this.props.controller&&(t[0]=t[0].clone({controller:this.props.controller})),t}_onContextLost(){const{onError:e}=this.props;this.animationLoop&&e&&e(new Error("WebGL context is lost"))}_pickAndCallback(){var t;const{_pickRequest:e}=this;if(e.event){const i=e.event,r=((t=this.layerManager)==null?void 0:t.getLayers())||[],s=this._getPointPickOptions(e.x,e.y,{canvasId:e.canvasId,radius:e.radius,mode:e.mode},r),o=this._getInternalPickingMode(),a=++this._hoverPickSequence;if(e.event=null,e.canvasId=void 0,!o)return;if(o==="sync"){this._applyHoverCallbacks(this._pickPointSync(s),i);return}this._pickPointAsync(s).then(({result:c,emptyInfo:l})=>{a===this._hoverPickSequence&&this._applyHoverCallbacks({result:c,emptyInfo:l},i)}).catch(c=>{var l,u;return(u=(l=this.props).onError)==null?void 0:u.call(l,c)})}}_updateCursor(){const e=this.props.getCursor(this.cursorState);if(this._isMultiCanvasMode()){for(const i of Object.values(this._canvasManager.targets))i.canvas.style.cursor=e;return}const t=this.props.parent||this.canvas;t&&(t.style.cursor=e)}_setDevice(e){var s,o,a;if(this.device=e,this._validateInternalPickingMode(),!this.animationLoop)return;this._setDeviceCanvasContext(e,{syncDrawingBuffer:!!(this.props.gl&&this.props.device!==e)}),this._isMultiCanvasMode()?this._syncCanvasTargets():this.canvas&&!this.canvas.isConnected&&this.props.parent&&this.props.parent.insertBefore(this.canvas,this.props.parent.firstChild),this.device.type==="webgl"&&this.device.setParametersWebGL({blend:!0,blendFunc:[770,771,1,771],polygonOffsetFill:!0,depthTest:!0,depthFunc:515}),this.props.onDeviceInitialized(this.device),this.device.type==="webgl"&&this.props.onWebGLInitialized(this.device.gl);const t=new Fh;if(t.play(),this.animationLoop.attachTimeline(t),!this._isMultiCanvasMode()){const c=this.canvas&&this._getEventRoot(this.canvas);U(c),this.eventManager=this._createEventManager(c),this.eventManagers={[zt]:this.eventManager}}this.viewManager=new K2({timeline:t,eventManager:this.eventManager,eventManagers:this.eventManagers,getCanvasContext:this._isMultiCanvasMode()?this.getCanvasContext.bind(this):void 0,onViewStateChange:this._onViewStateChange.bind(this),onInteractionStateChange:this._onInteractionStateChange.bind(this),pickPosition:this._pickPositionForController.bind(this),views:this._getViews(),viewState:this._getViewState(),width:this.width,height:this.height});const i=this.viewManager.getViewports()[0];this.layerManager=new Z2(this.device,{deck:this,stats:this.stats,viewport:i,timeline:t}),this.effectManager=new yS({deck:this,device:this.device}),this.deckRenderer=new xS(this.device,{stats:this.stats}),this.deckPicker=new PS(this.device,{stats:this.stats});const r=((s=this.props.parent)==null?void 0:s.querySelector(".deck-widgets-root"))||(this._isMultiCanvasMode()?this.props.parent||((o=this.canvas)==null?void 0:o.parentElement):null)||((a=this.canvas)==null?void 0:a.parentElement);this.widgetManager=new LS({deck:this,parentElement:r}),this.widgetManager.addDefault(new Kh),this.setProps({}),this._updateCanvasSize(this._canvasContext),this.props.onLoad()}_drawLayers(e,t){var o,a,c;const{device:i,gl:r}=this.layerManager.context;this.props.onBeforeRender({device:i,gl:r});const s={target:this.props._framebuffer,layers:this.layerManager.getLayers(),viewports:this.viewManager.getViewports(),onViewportActive:this.layerManager.activateViewport,views:this.viewManager.getViews(),pass:"screen",effects:this.effectManager.getEffects(),...t};if(this._isMultiCanvasMode()&&s.pass==="screen"&&!s.target&&this._canvasManager.order.length)for(const l of this._canvasManager.order){const u=s.viewports.filter(g=>this.viewManager.getCanvasId(g.id)===l);if(!u.length){const g=this._canvasManager.targets[l];this._resizeForCanvasTarget(l),(o=this.deckRenderer)==null||o.renderLayers({...s,canvasContext:g.presentationContext,target:g.presentationContext.getCurrentFramebuffer(),viewports:[],clearCanvas:!0}),g.presentationContext.present();continue}const f=this._canvasManager.targets[l];this._resizeForCanvasTarget(l);const d=f.presentationContext.getCurrentFramebuffer();(a=this.deckRenderer)==null||a.renderLayers({...s,canvasContext:f.presentationContext,target:d,viewports:u}),f.presentationContext.present()}else(c=this.deckRenderer)==null||c.renderLayers(s);s.pass==="screen"&&this.widgetManager.onRedraw({viewports:s.viewports,layers:s.layers}),this.props.onAfterRender({device:i,gl:r})}_onRenderFrame(){this._getFrameStats(),this._metricsCounter++%60===0&&(this._getMetrics(),this.stats.reset(),F.table(4,this.metrics)(),this.props._onMetrics&&this.props._onMetrics(this.metrics)),this._updateCursor(),this.layerManager.updateLayers(),this._pickAndCallback(),this.redraw(),this.viewManager&&this.viewManager.updateViewStates()}_onViewStateChange(e){const t=this.props.onViewStateChange(e)||e.viewState;this.viewState&&(this.viewState={...this.viewState,[e.viewId]:t},this.props.viewState||this.viewManager&&this.viewManager.setProps({viewState:this.viewState}))}_onInteractionStateChange(e){this.cursorState.isDragging=e.isDragging||!1,this.props.onInteractionStateChange(e)}_getFrameStats(){const{stats:e}=this;e.get("frameRate").timeEnd(),e.get("frameRate").timeStart();const t=this.animationLoop.stats;e.get("GPU Time").addTime(t.get("GPU Time").lastTiming),e.get("CPU Time").addTime(t.get("CPU Time").lastTiming)}_getMetrics(){var r;const{metrics:e,stats:t}=this;e.fps=t.get("frameRate").getHz(),e.setPropsTime=t.get("setProps Time").time,e.updateAttributesTime=t.get("Update Attributes").time,e.framesRedrawn=t.get("Redraw Count").count,e.pickTime=t.get("pickObject Time").time+t.get("pickMultipleObjects Time").time+t.get("pickObjects Time").time,e.pickCount=t.get("Pick Count").count,e.layersCount=((r=this.layerManager)==null?void 0:r.layers.length)??0,e.drawLayersCount=t.get("Layers rendered").lastSampleCount,e.pickLayersCount=t.get("Layers picked").lastSampleCount,e.updateLayersCount=t.get("Layer updates").count,e.updateAttributesCount=t.get("Attributes updated").count,e.gpuTime=t.get("GPU Time").time,e.cpuTime=t.get("CPU Time").time,e.gpuTimePerFrame=t.get("GPU Time").getAverageTime(),e.cpuTimePerFrame=t.get("CPU Time").getAverageTime();const i=go.stats.get("GPU Time and Memory");e.bufferMemory=i.get("Buffer Memory").count,e.textureMemory=i.get("Texture Memory").count,e.renderbufferMemory=i.get("Renderbuffer Memory").count,e.gpuMemory=i.get("GPU Memory").count}}hr.defaultProps=gd;hr.VERSION=xm;function R3(n){switch(n){case"float64":return Float64Array;case"uint8":case"unorm8":return Uint8ClampedArray;default:return ba(n)}}const B3=Oe.getDataType.bind(Oe);function Ei(n,e,t){if(e.size>4)return null;const i=t==="webgpu"&&e.type==="uint8"?"unorm8":e.type,r=e.size,s=!!(t!=="webgpu"&&r===3&&i&&["uint8","sint8","unorm8","snorm8","uint16","sint16","unorm16","snorm16"].includes(i));return{attribute:n,format:r>1?`${i}x${r}${s?"-webgl":""}`:e.type,byteOffset:e.offset||0}}function Re(n){return n.stride||n.size*n.bytesPerElement}function O3(n,e){return n.type===e.type&&n.size===e.size&&Re(n)===Re(e)&&(n.offset||0)===(e.offset||0)}function Qo(n,e){e.offset&&F.removed("shaderAttribute.offset","vertexOffset, elementOffset")();const t=Re(n),i=e.vertexOffset!==void 0?e.vertexOffset:n.vertexOffset||0,r=e.elementOffset||0,s=i*t+r*n.bytesPerElement+(n.offset||0);return{...e,offset:s,stride:t}}function k3(n,e){const t=Qo(n,e);return{high:t,low:{...t,offset:t.offset+n.size*4}}}class D3{constructor(e,t,i){this._buffer=null,this.device=e,this.id=t.id||"",this.size=t.size||1;const r=t.logicalType||t.type,s=r==="float64";let{defaultValue:o}=t;o=Number.isFinite(o)?[o]:o||new Array(this.size).fill(0);let a;s?a="float32":!r&&t.isIndexed?a="uint32":a=r||"float32";let c=R3(r||a);this.doublePrecision=s,s&&t.fp64===!1&&(c=Float32Array),this.value=null,this.settings={...t,defaultType:c,defaultValue:o,logicalType:r,type:a,normalized:a.includes("norm"),size:this.size,bytesPerElement:c.BYTES_PER_ELEMENT},this.state={...i,externalBuffer:null,bufferAccessor:this.settings,allocatedValue:null,numInstances:0,bounds:null,constant:!1}}get isConstant(){return this.state.constant}get buffer(){return this._buffer}get byteOffset(){const e=this.getAccessor();return e.vertexOffset?e.vertexOffset*Re(e):0}get numInstances(){return this.state.numInstances}set numInstances(e){this.state.numInstances=e}get isDoublePrecisionBuffer(){return this._shouldSplitDoublePrecisionValue(this.value)}delete(){this._buffer&&(this._buffer.delete(),this._buffer=null),$n.release(this.state.allocatedValue),this.state.allocatedValue=null}getBuffer(){return this.state.constant&&this.device.type!=="webgpu"?null:this.state.externalBuffer||this._buffer}getValue(e=this.id,t=null){const i={};if(this.state.constant){const r=this.value;if(this.device.type==="webgpu"&&this._buffer)i[e]=this._buffer;else if(t){const s=Qo(this.getAccessor(),t),o=s.offset/r.BYTES_PER_ELEMENT,a=s.size||this.size;i[e]=r.subarray(o,o+a)}else i[e]=r}else i[e]=this.getBuffer();return this.doublePrecision&&(this.isDoublePrecisionBuffer?i[`${e}64Low`]=i[e]:i[`${e}64Low`]=new Float32Array(this.size)),i}_getBufferLayout(e=this.id,t=null){const i=this.getAccessor(),r=[],s={name:this.id,byteStride:this.device.type==="webgpu"&&this.state.constant?0:Re(i)};if(this.doublePrecision){const o=k3(i,t||{});r.push(Ei(e,{...i,...o.high},this.device.type),Ei(`${e}64Low`,{...i,...o.low},this.device.type))}else if(t){const o=Qo(i,t);r.push(Ei(e,{...i,...o},this.device.type))}else r.push(Ei(e,i,this.device.type));return s.attributes=r.filter(Boolean),s}setAccessor(e){this.state.bufferAccessor=e}getAccessor(){return this.state.bufferAccessor}getBounds(){if(this.state.bounds)return this.state.bounds;let e=null;if(this.state.constant&&this.value){const t=Array.from(this.value);e=[t,t]}else{const{value:t,numInstances:i,size:r}=this,s=i*r;if(t&&s&&t.length>=s){const o=new Array(r).fill(1/0),a=new Array(r).fill(-1/0);for(let c=0;c<s;)for(let l=0;l<r;l++){const u=t[c++];u<o[l]&&(o[l]=u),u>a[l]&&(a[l]=u)}e=[o,a]}}return this.state.bounds=e,e}setData(e){const{state:t}=this;let i;ArrayBuffer.isView(e)?i={value:e}:e instanceof k?i={buffer:e}:i=e;const r={...this.settings,...i};if(ArrayBuffer.isView(i.value)){if(!i.type)if(this.doublePrecision&&i.value instanceof Float64Array)r.type="float32";else{const o=B3(i.value);r.type=r.normalized?o.replace("int","norm"):o}r.bytesPerElement=i.value.BYTES_PER_ELEMENT,r.stride=Re(r)}if(t.bounds=null,i.constant){let s=i.value;if(s=this._normalizeValue(s,[],0),this.settings.normalized&&(s=this.normalizeConstant(s)),!(!t.constant||!this._areValuesEqual(s,this.value)))return!1;t.externalBuffer=null,t.constant=!0,this.value=ArrayBuffer.isView(s)?s:new Float32Array(s)}else if(i.buffer){const s=i.buffer;t.externalBuffer=s,t.constant=!1,this.value=i.value||null}else if(i.value){this._checkExternalBuffer(i);const s=i.value;let o=s;t.externalBuffer=null,t.constant=!1,this.value=s,this._shouldSplitDoublePrecisionValue(o)&&(o=Ri(o,r),s instanceof Float32Array&&(r.stride=r.size*2*Float32Array.BYTES_PER_ELEMENT));let{buffer:a}=this;const c=Re(r),l=(r.vertexOffset||0)*c;if(this.settings.isIndexed){const f=this.settings.defaultType;o.constructor!==f&&(o=new f(o))}const u=o.byteLength+l+c*2;(!a||a.byteLength<u)&&(a=this._createBuffer(u)),a.write(o,l)}return this.setAccessor(r),!0}updateSubBuffer(e={}){this.state.bounds=null;const t=this.value,{startOffset:i=0,endOffset:r}=e,s=this._shouldSplitDoublePrecisionValue(t);this.buffer.write(s?Ri(t,{size:this.size,startIndex:i,endIndex:r}):t.subarray(i,r),i*(s?8:t.BYTES_PER_ELEMENT)+this.byteOffset)}allocate(e,t=!1){const{state:i}=this,r=i.allocatedValue,s=$n.allocate(r,e+1,{size:this.size,type:this.settings.defaultType,copy:t});this.value=s;const o=this._shouldSplitDoublePrecisionValue(s),a=o&&s instanceof Float32Array?{...this.settings,stride:this.size*2*Float32Array.BYTES_PER_ELEMENT}:this.settings;this.setAccessor(a);const{byteOffset:c}=this;let{buffer:l}=this;const u=s.byteLength*(o&&s instanceof Float32Array?2:1);return(!l||l.byteLength<u+c)&&(l=this._createBuffer(u+c),t&&r&&l.write(this._shouldSplitDoublePrecisionValue(r)?Ri(r,this):r,c)),i.allocatedValue=s,i.constant=!1,i.externalBuffer=null,!0}_shouldSplitDoublePrecisionValue(e){return!!(this.doublePrecision&&(e instanceof Float64Array||this.device.type==="webgpu"&&e instanceof Float32Array))}_checkExternalBuffer(e){const{value:t}=e;if(!ArrayBuffer.isView(t))throw new Error(`Attribute ${this.id} value is not TypedArray`);const i=this.settings.defaultType;let r=!1;if(this.doublePrecision&&(r=t.BYTES_PER_ELEMENT<4),r)throw new Error(`Attribute ${this.id} does not support ${t.constructor.name}`);!(t instanceof i)&&this.settings.normalized&&!("normalized"in e)&&F.warn(`Attribute ${this.id} is normalized`)()}normalizeConstant(e){switch(this.settings.type){case"snorm8":return new Float32Array(e).map(t=>(t+128)/255*2-1);case"snorm16":return new Float32Array(e).map(t=>(t+32768)/65535*2-1);case"unorm8":return new Float32Array(e).map(t=>t/255);case"unorm16":return new Float32Array(e).map(t=>t/65535);default:return e}}_normalizeValue(e,t,i){const{defaultValue:r,size:s}=this.settings;if(Number.isFinite(e))return t[i]=e,t;if(!e){let o=s;for(;--o>=0;)t[i+o]=r[o];return t}switch(s){case 4:t[i+3]=Number.isFinite(e[3])?e[3]:r[3];case 3:t[i+2]=Number.isFinite(e[2])?e[2]:r[2];case 2:t[i+1]=Number.isFinite(e[1])?e[1]:r[1];case 1:t[i+0]=Number.isFinite(e[0])?e[0]:r[0];break;default:let o=s;for(;--o>=0;)t[i+o]=Number.isFinite(e[o])?e[o]:r[o]}return t}_areValuesEqual(e,t){if(!e||!t)return!1;const{size:i}=this;for(let r=0;r<i;r++)if(e[r]!==t[r])return!1;return!0}_createBuffer(e){var s;this._buffer&&this._buffer.destroy();const{isIndexed:t,type:i}=this.settings,r=this.device.type==="webgpu"&&!t?k.VERTEX|k.STORAGE|k.COPY_DST|k.COPY_SRC:(t?k.INDEX:k.VERTEX)|k.COPY_DST;return this._buffer=this.device.createBuffer({...(s=this._buffer)==null?void 0:s.props,id:this.id,usage:r,indexType:t?i:void 0,byteLength:e}),this._buffer}}const Pu=[],Tu=[];function F3(n,e=0,t=1/0){let i=Pu;const r={index:-1,data:n,target:[]};return n?typeof n[Symbol.iterator]=="function"?i=n:n.length>0&&(Tu.length=n.length,i=Tu):i=Pu,(e>0||Number.isFinite(t))&&(i=(Array.isArray(i)?i:Array.from(i)).slice(e,t),r.index=e-1),{iterable:i,objectInfo:r}}function pd(n){return n&&n[Symbol.asyncIterator]}function N3(n,e){const{size:t,stride:i,offset:r,startIndices:s,nested:o}=e,a=n.BYTES_PER_ELEMENT,c=i?i/a:t,l=r?r/a:0,u=Math.floor((n.length-l)/c);return(f,{index:d,target:g})=>{if(!s){const w=d*c+l;for(let b=0;b<t;b++)g[b]=n[w+b];return g}const p=s[d],m=s[d+1]||u;let _;if(o){_=new Array(m-p);for(let w=p;w<m;w++){const b=w*c+l;g=new Array(t);for(let y=0;y<t;y++)g[y]=n[b+y];_[w-p]=g}}else if(c===t)_=n.subarray(p*t+l,m*t+l);else{_=new n.constructor((m-p)*t);let w=0;for(let b=p;b<m;b++){const y=b*c+l;for(let v=0;v<t;v++)_[w++]=n[y+v]}}return _}}const $3=[],Oi=[[0,1/0]];function U3(n,e){if(n===Oi||(e[0]<0&&(e[0]=0),e[0]>=e[1]))return n;const t=[],i=n.length;let r=0;for(let s=0;s<i;s++){const o=n[s];o[1]<e[0]?(t.push(o),r=s+1):o[0]>e[1]?t.push(o):e=[Math.min(o[0],e[0]),Math.max(o[1],e[1])]}return t.splice(r,0,e),t}const z3={interpolation:{duration:0,easing:n=>n},spring:{stiffness:.05,damping:.5}};function md(n,e){if(!n)return null;Number.isFinite(n)&&(n={type:"interpolation",duration:n});const t=n.type||"interpolation";return{...z3[t],...e,...n,type:t}}class _d extends D3{constructor(e,t){super(e,t,{startIndices:null,constantValue:null,lastExternalBuffer:null,binaryValue:null,binaryAccessor:null,needsUpdate:!0,needsRedraw:!1,layoutChanged:!1,updateRanges:Oi}),this.constant=!1,this.settings.update=t.update||(t.accessor?this._autoUpdater:void 0),Object.seal(this.settings),Object.seal(this.state),this._validateAttributeUpdaters()}get startIndices(){return this.state.startIndices}set startIndices(e){this.state.startIndices=e}needsUpdate(){return this.state.needsUpdate}needsRedraw({clearChangedFlags:e=!1}={}){const t=this.state.needsRedraw;return this.state.needsRedraw=t&&!e,t}layoutChanged(){return this.state.layoutChanged}setAccessor(e){var t;(t=this.state).layoutChanged||(t.layoutChanged=!O3(e,this.getAccessor())),super.setAccessor(e)}getUpdateTriggers(){const{accessor:e}=this.settings;return[this.id].concat(typeof e!="function"&&e||[])}supportsTransition(){return!!this.settings.transition}getTransitionSetting(e){if(!e||!this.supportsTransition())return null;const{accessor:t}=this.settings,i=this.settings.transition,r=Array.isArray(t)?e[t.find(s=>e[s])]:e[t];return md(r,i)}setNeedsUpdate(e=this.id,t){if(this.state.needsUpdate=this.state.needsUpdate||e,this.setNeedsRedraw(e),t){const{startRow:i=0,endRow:r=1/0}=t;this.state.updateRanges=U3(this.state.updateRanges,[i,r])}else this.state.updateRanges=Oi}clearNeedsUpdate(){this.state.needsUpdate=!1,this.state.updateRanges=$3}setNeedsRedraw(e=this.id){this.state.needsRedraw=this.state.needsRedraw||e}allocate(e){const{state:t,settings:i}=this;if(i.noAlloc)return!1;if(i.update){const r=this.isConstant;return super.allocate(e,t.updateRanges!==Oi),t.layoutChanged||(t.layoutChanged=r&&this.device.type==="webgpu"),!0}return!1}updateBuffer({numInstances:e,data:t,props:i,context:r}){if(!this.needsUpdate())return!1;const{state:{updateRanges:s},settings:{update:o,noAlloc:a}}=this;let c=!0;if(o){for(const[l,u]of s)o.call(r,this,{data:t,startRow:l,endRow:u,props:i,numInstances:e});if(this.value)if(this.constant||!this.buffer||this.buffer.byteLength<this.value.byteLength+this.byteOffset){if(this.constant){const l=this.value;this.value=null,this.setConstantValue(r,l)}else this.setData({value:this.value,constant:this.constant});this.constant=!1}else for(const[l,u]of s){const f=Number.isFinite(l)?this.getVertexOffset(l):0,d=Number.isFinite(u)?this.getVertexOffset(u):a||!Number.isFinite(e)?this.value.length:e*this.size;super.updateSubBuffer({startOffset:f,endOffset:d})}this._checkAttributeArray()}else c=!1;return this.clearNeedsUpdate(),this.setNeedsRedraw(),c}setConstantValue(e,t){var i;if(t===void 0||typeof t=="function")return!1;const r=this.isConstant,s=this.settings.transform&&e?this.settings.transform.call(e,t):t,o=this.settings.defaultType;this.state.constantValue=this._normalizeValue(s,new o(this.size),0);const a=this.setData({constant:!0,value:s});if(this.device.type==="webgpu"){let c=this.state.constantValue;this.doublePrecision&&(c instanceof Float32Array||c instanceof Float64Array)&&(c=Ri(c,{size:this.size}),this.setAccessor({...this.getAccessor(),stride:this.size*2*Float32Array.BYTES_PER_ELEMENT}));let l=this._buffer;(!l||l.byteLength<c.byteLength)&&(l=this._createBuffer(c.byteLength)),l.write(c),(i=this.state).layoutChanged||(i.layoutChanged=!r),this.constant=!1}return a&&this.setNeedsRedraw(),this.clearNeedsUpdate(),!0}getConstantValue(){return this.isConstant?this.state.constantValue:null}setExternalBuffer(e){const{state:t}=this;return e?(this.clearNeedsUpdate(),t.lastExternalBuffer===e||(t.lastExternalBuffer=e,this.setNeedsRedraw(),this.setData(e)),!0):(t.lastExternalBuffer=null,!1)}setBinaryValue(e,t=null){const{state:i,settings:r}=this;if(!e)return i.binaryValue=null,i.binaryAccessor=null,!1;if(r.noAlloc)return!1;if(i.binaryValue===e)return this.clearNeedsUpdate(),!0;if(i.binaryValue=e,this.setNeedsRedraw(),r.transform||t!==this.startIndices){ArrayBuffer.isView(e)&&(e={value:e});const o=e;U(ArrayBuffer.isView(o.value),`invalid ${r.accessor}`);const a=!!o.size&&o.size!==this.size;return i.binaryAccessor=N3(o.value,{size:o.size||this.size,stride:o.stride,offset:o.offset,startIndices:t,nested:a}),!1}return this.clearNeedsUpdate(),this.setData(e),!0}getVertexOffset(e){const{startIndices:t}=this;return(t?e<t.length?t[e]:this.numInstances:e)*this.size}getValue(){const e=this.settings.shaderAttributes,t=super.getValue();if(!e)return t;for(const i in e)Object.assign(t,super.getValue(i,e[i]));return t}getBufferLayout(e){this.state.layoutChanged=!1;const t=this.settings.shaderAttributes,i=super._getBufferLayout(),{stepMode:r}=this.settings;if(r==="dynamic"?i.stepMode=e?e.isInstanced?"instance":"vertex":"instance":i.stepMode=r??"vertex",!t)return i;for(const s in t){const o=super._getBufferLayout(s,t[s]);i.attributes.push(...o.attributes)}return i}_autoUpdater(e,{data:t,startRow:i,endRow:r,props:s,numInstances:o}){const{settings:a,state:c,value:l,size:u,startIndices:f}=e,{accessor:d,transform:g}=a,p=c.binaryAccessor||(typeof d=="function"?d:s[d]);U(typeof p=="function",`accessor "${d}" is not a function`);let m=e.getVertexOffset(i);const{iterable:_,objectInfo:w}=F3(t,i,r);for(const b of _){w.index++;let y=p(b,w);if(g&&(y=g.call(this,y)),f){const v=(w.index<f.length-1?f[w.index+1]:o)-f[w.index];if(y&&Array.isArray(y[0])){let x=m;for(const E of y)e._normalizeValue(E,l,x),x+=u}else y&&y.length>u?l.set(y,m):(e._normalizeValue(y,w.target,0),W2({target:l,source:w.target,start:m,count:v}));m+=v*u}else e._normalizeValue(y,l,m),m+=u}}_validateAttributeUpdaters(){const{settings:e}=this;if(!(e.noAlloc||typeof e.update=="function"))throw new Error(`Attribute ${this.id} missing update or accessor`)}_checkAttributeArray(){const{value:e}=this,t=Math.min(4,this.size);if(e&&e.length>=t){let i=!0;switch(t){case 4:i=i&&Number.isFinite(e[3]);case 3:i=i&&Number.isFinite(e[2]);case 2:i=i&&Number.isFinite(e[1]);case 1:i=i&&Number.isFinite(e[0]);break;default:i=!1}if(!i)throw new Error(`Illegal attribute generated for ${this.id}`)}}}const bd=/^vertex-list<([^<>]+)>$/,yd=/^value-list<([^<>]+)>$/;function wd(n){return bd.test(n)}function vd(n){return yd.test(n)}function G3(n){const e=bd.exec(n),t=yd.exec(n),i=(e==null?void 0:e[1])??(t==null?void 0:t[1])??n;try{te.getVertexFormatInfo(i)}catch{throw new Error(`Unsupported GPUVector format ${n}`)}return i}function ni(n){const e=G3(n),t=wd(n),i=vd(n),r=te.getVertexFormatInfo(e),s=r.type,o=r.normalized,a=V3(s,o);return{format:n,elementFormat:e,vertexList:t,valueList:i,type:s,signedDataType:j3(e,s),primitiveType:a,components:r.components,byteLength:r.byteLength,integer:r.integer,signed:r.signed,normalized:o,...r.webglOnly?{webglOnly:!0}:{}}}function V3(n,e){if(e)return"f32";switch(n){case"float32":return"f32";case"float16":return"f16";case"uint8":case"uint16":case"uint32":return"u32";case"sint8":case"sint16":case"sint32":return"i32";default:throw new Error(`Unsupported GPUVector component type ${n}`)}}function j3(n,e){if(n==="unorm10-10-10-2")return"uint32";switch(e){case"unorm8":return"uint8";case"snorm8":return"sint8";case"unorm16":return"uint16";case"snorm16":return"sint16";default:return e}}class dr{constructor(e){h(this,"buffer");h(this,"format");h(this,"length");h(this,"byteOffset");h(this,"byteStride");const t=te.getVertexFormatInfo(e.format).byteLength,i=e.byteOffset??0,r=e.byteStride??t;if($s(e.length,"GPUDataView length"),$s(i,"GPUDataView byteOffset"),$s(r,"GPUDataView byteStride"),r<t)throw new Error(`GPUDataView byteStride ${r} is smaller than ${e.format} byte length ${t}`);const s=e.length===0?0:(e.length-1)*r+t,o=i+s;if(!Number.isSafeInteger(s)||!Number.isSafeInteger(o))throw new Error("GPUDataView byte range must use safe integers");if(o>e.buffer.byteLength)throw new Error("GPUDataView exceeds its backing buffer byte length");this.buffer=e.buffer,this.format=e.format,this.length=e.length,this.byteOffset=i,this.byteStride=r}get elementByteLength(){return te.getVertexFormatInfo(this.format).byteLength}get byteLength(){return this.length===0?0:(this.length-1)*this.byteStride+this.elementByteLength}}function $s(n,e){if(!Number.isSafeInteger(n)||n<0)throw new Error(`${e} must be a non-negative safe integer`)}function Us(n){return!!(n&&typeof n=="object"&&n.type==="struct")}function W3(n,e){const t=Object.entries(n);if(t.length===0)throw new Error("GPUData struct format must declare at least one field");return e==="packed"?H3(t):Y3(t)}function H3(n){const e=[];let t=0,i=0;for(const[r,s]of n){const o=te.getVertexFormatInfo(s);if(o.webglOnly)throw new Error(`Packed GPUData struct field "${r}" uses WebGL-only format ${s}`);t=Au(t,Math.min(4,o.byteLength)),e.push([r,Object.freeze({format:s,byteOffset:t,byteLength:o.byteLength})]),t+=o.byteLength,i+=o.components}return Object.freeze({type:"struct",layout:"packed",fields:Object.freeze(Object.fromEntries(e)),components:i,byteStride:Au(t,4),rowByteLength:t})}function Y3(n){const e=Object.fromEntries(n.map(([o,a])=>[o,q3(a)])),t=Ta(e,{layout:"wgsl-storage"}),i=[];let r=0,s=0;for(const[o,a]of n){const c=te.getVertexFormatInfo(a),l=t.fields[o].offset*4;i.push([o,Object.freeze({format:a,byteOffset:l,byteLength:c.byteLength})]),r=Math.max(r,l+c.byteLength),s+=c.components}return Object.freeze({type:"struct",layout:"wgsl-storage",fields:Object.freeze(Object.fromEntries(i)),components:s,byteStride:t.byteLength,rowByteLength:r})}function q3(n){const e=te.getVertexFormatInfo(n);switch(e.type){case"float32":return Si("f32",e.components);case"sint32":return Si("i32",e.components);case"uint32":return Si("u32",e.components);default:{const t=Math.ceil(e.byteLength/4);return Si("u32",t)}}}function Si(n,e){return e===1?n:`vec${e}<${n}>`}function Au(n,e){return Math.ceil(n/e)*e}class X3{constructor(e,t){h(this,"buffer");h(this,"ownsDataBuffer");this.buffer=e,this.ownsDataBuffer=t}get ownsBuffer(){return this.ownsDataBuffer}transferBufferOwnership(e){if(e.buffer!==this.buffer)throw new Error("GPUData ownership can only be transferred to the same buffer");e.ownsDataBuffer=this.ownsDataBuffer,this.ownsDataBuffer=!1}destroy(){this.ownsDataBuffer&&(this.buffer.destroy(),this.ownsDataBuffer=!1)}}class Z3 extends X3{constructor(t){const{buffer:i,format:r,length:s,valueLength:o,stride:a,byteOffset:c=0,byteStride:l,rowByteLength:u,ownsBuffer:f=!1,readbackMetadata:d,valueOffsets:g,nullBitmap:p,valueByteLength:m,dataType:_}=t;super(i,f);h(this,"dataType");h(this,"format");h(this,"length");h(this,"valueLength");h(this,"stride");h(this,"byteOffset");h(this,"byteStride");h(this,"rowByteLength");h(this,"readbackMetadata");h(this,"valueOffsets");h(this,"nullBitmap");h(this,"valueByteLength");let w;r?typeof r=="string"?w=r:w=W3(r,t.layout??"wgsl-storage"):w=void 0;const b=Us(w)?w:void 0,y=typeof w=="string"?ni(w):void 0;if(this.dataType=_,this.format=w,this.length=s,this.valueLength=o??s,this.stride=a??(y==null?void 0:y.components)??(b==null?void 0:b.components)??l??u??1,this.byteOffset=c,this.rowByteLength=u??(b==null?void 0:b.rowByteLength)??(y==null?void 0:y.byteLength)??l??this.stride,this.byteStride=l??(b==null?void 0:b.byteStride)??this.rowByteLength,b){if(this.rowByteLength<b.rowByteLength)throw new Error(`GPUData rowByteLength ${this.rowByteLength} is smaller than struct format row byte length ${b.rowByteLength}`);if(this.byteStride<Math.max(b.byteStride,this.rowByteLength))throw new Error(`GPUData byteStride ${this.byteStride} is smaller than its struct row layout`)}this.readbackMetadata=d,this.valueOffsets=g,this.nullBitmap=p,this.valueByteLength=m}getChild(t){if(!Us(this.format))return null;const i=this.format.fields[t];return i?new dr({buffer:this.buffer,format:i.format,length:this.length,byteOffset:this.byteOffset+i.byteOffset,byteStride:this.byteStride}):null}getChildAt(t){if(!Us(this.format))return null;const i=Object.values(this.format.fields)[t];return i?new dr({buffer:this.buffer,format:i.format,length:this.length,byteOffset:this.byteOffset+i.byteOffset,byteStride:this.byteStride}):null}}const Jo=Z3;class Tn{constructor(e){h(this,"name");h(this,"dataType");h(this,"format");h(this,"length");h(this,"valueLength");h(this,"stride");h(this,"byteOffset");h(this,"byteStride");h(this,"rowByteLength");h(this,"bufferLayout");h(this,"data",[]);h(this,"device");h(this,"bufferProps");h(this,"isAppendable",!1);h(this,"ownsDataChunks",!0);h(this,"ownedVectors",[]);h(this,"appendableByteLength",0);var t,i,r;switch(e.type){case"buffer":{const{name:s,buffer:o,format:a,length:c,valueLength:l=c,byteOffset:u=0,ownsBuffer:f=!1}=e,{stride:d,byteStride:g,rowByteLength:p}=Lu(e);this.name=s,this.dataType=e.dataType,this.format=a,this.length=c,this.valueLength=l,this.stride=d,this.byteOffset=u,this.byteStride=g,this.rowByteLength=p,this.data.push(new Jo({buffer:o,format:a,length:c,valueLength:l,stride:d,byteOffset:u,byteStride:g,rowByteLength:p,ownsBuffer:f,dataType:e.dataType}));return}case"interleaved":{const{name:s,buffer:o,format:a,length:c,valueLength:l=c,byteOffset:u=0,byteStride:f,attributes:d,ownsBuffer:g=!1}=e;this.name=s,this.dataType=e.dataType,this.format=a,this.length=c,this.valueLength=l,this.stride=f,this.byteOffset=u,this.byteStride=f,this.rowByteLength=f,this.bufferLayout={name:s,byteStride:f,attributes:d},this.data.push(new Jo({buffer:o,format:a,length:c,valueLength:l,stride:f,byteOffset:u,byteStride:f,rowByteLength:f,ownsBuffer:g,dataType:e.dataType}));return}case"data":{const s=e.format??K3(e.data),o=s?ni(s):void 0,{name:a,data:c,stride:l=((t=c[0])==null?void 0:t.stride)??(o==null?void 0:o.components)??1,valueLength:u=c.reduce((m,_)=>m+_.valueLength,0),byteStride:f=((i=c[0])==null?void 0:i.byteStride)??(o==null?void 0:o.byteLength),rowByteLength:d=((r=c[0])==null?void 0:r.rowByteLength)??(o==null?void 0:o.byteLength),bufferLayout:g,ownsData:p=!1}=e;if(f===void 0||d===void 0)throw new Error("GPUVector requires format or explicit byte layout metadata");s&&Q3(c,s),this.name=a,this.dataType=e.dataType,this.format=s,this.length=c.reduce((m,_)=>m+_.length,0),this.valueLength=u,this.stride=l,this.byteOffset=c.length===1?c[0].byteOffset:0,this.byteStride=f,this.rowByteLength=d,this.bufferLayout=g,this.ownsDataChunks=p,this.data.push(...c);return}case"appendable":{const{name:s,device:o,format:a,valueLength:c=0,bufferProps:l}=e,{stride:u,byteStride:f,rowByteLength:d}=Lu(e);this.name=s,this.dataType=e.dataType,this.format=a,this.length=0,this.valueLength=c,this.stride=u,this.byteOffset=0,this.byteStride=f,this.rowByteLength=d,this.device=o,this.bufferProps=l,this.isAppendable=!0;return}}}get ownsBuffer(){return this.ownsDataChunks&&this.data.some(e=>e.ownsBuffer)||this.ownedVectors.some(e=>e.ownsBuffer)}get capacityRows(){return this.isAppendable?this.length:void 0}get appendedByteLength(){return this.appendableByteLength}addData(e){if(this.format&&e.format!==this.format)throw new Error("GPUVector.addData() requires matching formats");if(e.byteStride!==this.byteStride)throw new Error("GPUVector.addData() requires matching byteStride");if(e.rowByteLength!==this.rowByteLength)throw new Error("GPUVector.addData() requires matching rowByteLength");return this.data.push(e),this.length+=e.length,this.valueLength+=e.valueLength,this}appendDataChunk(e,t=this.appendableByteLength+e.buffer.byteLength){if(!this.isAppendable)throw new Error("GPUVector.appendDataChunk() requires appendable vector storage");if(this.format&&e.format!==this.format)throw new Error("GPUVector.appendDataChunk() requires matching formats");if(e.byteStride!==this.byteStride||e.rowByteLength!==this.rowByteLength)throw new Error("GPUVector.appendDataChunk() requires matching byte layout metadata");return this.data.push(e),this.length+=e.length,this.valueLength+=e.valueLength,this.appendableByteLength=t,this}resetLastBatch(){if(!this.isAppendable)throw new Error("GPUVector.resetLastBatch() requires appendable vector storage");for(const e of this.data.splice(0))e.destroy();return this.length=0,this.valueLength=0,this.appendableByteLength=0,this}retainOwnedVectors(e){return this.ownedVectors.push(...e),this}transferBufferOwnership(e){const t=this.data[0],i=e.data[0];if(!t||!i||t.buffer!==i.buffer)throw new Error("GPUVector ownership can only be transferred to the same buffer");t.transferBufferOwnership(i)}destroy(){if(this.ownsDataChunks)for(const e of this.data)e.destroy();for(const e of this.ownedVectors.splice(0))e.destroy()}}function Lu(n){const e=n.format?ni(n.format):void 0,t=n.rowByteLength??n.byteStride??(e==null?void 0:e.byteLength);if(t===void 0)throw new Error("GPUVector requires format or explicit rowByteLength");return{stride:n.stride??(e==null?void 0:e.components)??1,byteStride:n.byteStride??t,rowByteLength:t}}function K3(n){var e;return(e=n[0])==null?void 0:e.format}function Q3(n,e){if(n.find(i=>i.format!==e))throw new Error("GPUVector data chunks must share the declared format")}class J3{constructor(){h(this,"poolSize",20);h(this,"bufferPools");this.bufferPools=new Map}createOrReuse(e,t){if(t>e.limits.maxBufferSize)throw new Error(`Buffer pool cannot allocate ${t} bytes: device.limits.maxBufferSize is ${e.limits.maxBufferSize}`);const i=this.bufferPools.get(e),r=i?i.findIndex(o=>o.byteLength>=t):-1;if(r<0)return e.createBuffer({usage:k.VERTEX|k.STORAGE|k.COPY_DST|k.COPY_SRC,byteLength:t});const[s]=i.splice(r,1);return s}recycle(e){const t=e.device;this.bufferPools.has(t)||this.bufferPools.set(t,[]);const i=this.bufferPools.get(t),r=i.findIndex(s=>s.byteLength>e.byteLength);r<0?i.push(e):i.splice(r,0,e),this.purge()}purge(){for(const[e,t]of this.bufferPools){const i=e.isLost?0:this.poolSize;for(;t.length>i;)t.shift().destroy();t.length===0&&this.bufferPools.delete(e)}}}const st=new J3;class G{constructor(e){h(this,"type");h(this,"size");h(this,"normalized");h(this,"isConstant");h(this,"length");h(this,"ValueType");h(this,"source",null);h(this,"format");h(this,"_id");h(this,"_destroyed",!1);h(this,"_value");h(this,"_offset");h(this,"_stride");h(this,"_byteLength");h(this,"_gpuVector");h(this,"_bufferOwnership","owned");h(this,"_targetBuffer");const{id:t,value:i,buffer:r,gpuData:s,format:o,source:a=null,isConstant:c=!1}=e;if(!a&&!i&&!r&&!s)throw new Error("GPUDataEvaluator must have a value source");let{type:l,size:u,offset:f,stride:d,normalized:g,length:p}=e;if(a instanceof G?(l=l??a.type,u=u??a.size,f=f??a.offset,d=d??a.stride,g=g??a.normalized,p=p??a.length):(u=u??1,f=f??0,g=g??!1,p=c?1:p),!l)throw new Error("GPUDataEvaluator: type not defined");if(this._id=t,this.type=l,this.size=u,this.ValueType=bn(this.type),this._offset=f,this._stride=d||this.ValueType.BYTES_PER_ELEMENT*u,this.normalized=g,this.source=a,this.format=o,p===void 0)if(c)p=1;else{if(!i)throw new Error("GPUDataEvaluator: length not defined");p=Math.ceil(i.byteLength/this.stride)}this.isConstant=c,this.length=p;const m=this.ValueType.BYTES_PER_ELEMENT*this.size;this._byteLength=p===0?0:(p-1)*this.stride+m,this._value=i,this._bufferOwnership=a instanceof G||r||s?"borrowed":"owned",s?this._gpuVector=new Tn({type:"data",name:this._id??"data",format:s.format,data:[s],stride:s.stride,byteStride:s.byteStride,rowByteLength:s.rowByteLength}):r&&(this._gpuVector=this.createGPUVectorView({buffer:r,name:this._id,format:this.format}))}static get bufferPoolSize(){return st.poolSize}static set bufferPoolSize(e){if(!Number.isSafeInteger(e)||e<0)throw new Error("GPUDataEvaluator.bufferPoolSize must be a non-negative safe integer");st.poolSize=e,st.purge()}get offset(){return this._offset}get stride(){return this._stride}get byteLength(){return this._byteLength}static fromArray(e,{type:t,size:i=1,offset:r=0,stride:s=0,normalized:o=!1}){let a=t,c;if(Array.isArray(e)){a=a||"float32";const u=bn(a);c=new u(e)}else e instanceof Float64Array?(a="uint32",i*=2,r*=2,s*=2,c=new Uint32Array(e.buffer,e.byteOffset,e.byteLength/4)):(a=a||Ff(e),c=e);const l=`<${a} * ${i}>`;return new G({id:l,type:a,size:i,offset:r,stride:s,normalized:o,value:c})}static fromConstant(e,t="float32"){const i=bn(t);let r;return Array.isArray(e)?r=`[${e.join(",")}]`:(r=String(e),e=[e]),new G({id:r,isConstant:!0,type:t,size:e.length,value:new i(e)})}static fromGPUData(e,t={}){tT(e);const i=new dr({buffer:e.buffer,format:e.format,length:e.length,byteOffset:e.byteOffset,byteStride:e.byteStride});return new G({...Mu(i),id:t.id,gpuData:e})}static fromGPUDataView(e,t={}){return new G({...Mu(e),id:t.id,buffer:e.buffer})}get value(){return this._value||(this.source instanceof G?this.source.value:void 0)}get evaluated(){return!!this._gpuVector}get id(){return this._id}get gpuVector(){if(!this._gpuVector)throw new Error(`${this} not evaluated`);return this._gpuVector}get buffer(){return Pi(this.gpuVector)}setTargetBuffer({buffer:e,byteOffset:t=0,byteStride:i=this.stride}){if(this._destroyed)throw new Error(`GPUDataEvaluator ${this} already destroyed`);if(this._gpuVector)throw new Error(`GPUDataEvaluator ${this} already evaluated`);if(!this.source||this.source instanceof G)throw new Error("GPUDataEvaluator target buffers require a deferred operation source");this._targetBuffer={buffer:e,byteOffset:t,byteStride:i}}async evaluate(e,t={}){if(this._destroyed)throw new Error(`GPUDataEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let i;if(this.source instanceof G){const r=await this.source.evaluate(e);return this._gpuVector=this.createGPUVectorView({...t,buffer:Pi(r)}),this._gpuVector}if(i=this._getEvaluationBuffer(e),this._value)i.write(this._value);else{const r=await this.source.execute(e,i);if(!r.success)throw r.error||new Error(`${this.source} evaluation failed`);r.value&&(this._value=r.value)}return this._gpuVector=this.createGPUVectorView({...t,buffer:i}),this._gpuVector}evaluateSync(e,t={}){if(this._destroyed)throw new Error(`GPUDataEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let i;if(this.source instanceof G){const r=this.source.evaluateSync(e);return this._gpuVector=this.createGPUVectorView({...t,buffer:Pi(r)}),this._gpuVector}if(i=this._getEvaluationBuffer(e),this._value)i.write(this._value);else{const r=this.source.executeSync(e,i);if(!r.success)throw r.error||new Error(`${this.source} evaluation failed`);r.value&&(this._value=r.value)}return this._gpuVector=this.createGPUVectorView({...t,buffer:i}),this._gpuVector}createGPUVectorView(e){const t=e.name??this._id??"vector",i=e.format??this.format??rT(this.type,this.size,this.normalized);if(e.interleaved){const r=typeof e.interleaved=="object"&&e.interleaved.attributes?e.interleaved.attributes:iT(this);return new Tn({type:"interleaved",name:t,buffer:e.buffer,format:e.format??this.format,length:this.length,byteOffset:this.offset,byteStride:this.stride,attributes:r,ownsBuffer:!1})}return new Tn({type:"buffer",name:t,buffer:e.buffer,format:i,length:this.length,stride:this.size,byteOffset:this.offset,byteStride:this.stride,rowByteLength:this.ValueType.BYTES_PER_ELEMENT*this.size,ownsBuffer:!1})}_getEvaluationBuffer(e){const t=this._targetBuffer;if(!t)return st.createOrReuse(e,this.byteLength);if(t.buffer.device!==e)throw new Error("GPUDataEvaluator target buffer belongs to a different device");const i=this.ValueType.BYTES_PER_ELEMENT*this.size,r=this.length===0?0:(this.length-1)*t.byteStride+i;if(t.byteOffset+r>t.buffer.byteLength)throw new Error("GPUDataEvaluator target buffer is too small for the output layout");return this._offset=t.byteOffset,this._stride=t.byteStride,this._byteLength=r,this._bufferOwnership="borrowed",this._targetBuffer=void 0,t.buffer}async readValue(e=0,t){const{ValueType:i}=this,{size:r,offset:s,stride:o,length:a}=this,c=i.BYTES_PER_ELEMENT*r;if(t=t??a,e=Math.max(0,Math.min(a,e)),t=Math.max(e,Math.min(a,t)),this._value)return eT(this,this._value,e,t);const l=t-e;if(l===0)return new i(0);const u=s+e*o,f=o===c?l*c:(l-1)*o+c,d=await this.buffer.readAsync(u,f),g=new i(d.buffer,d.byteOffset,d.byteLength/i.BYTES_PER_ELEMENT);if(o===c)return g;const p=new Uint8Array(c*l);for(let m=0;m<l;m++){const _=m*o;p.set(d.subarray(_,_+c),m*c)}return new i(p.buffer)}async ensureCPUValue(){const e=this.value;if(e)return e;const t=await this.buffer.readAsync(0,this.offset+this.byteLength);if(t.byteLength%this.ValueType.BYTES_PER_ELEMENT!==0)throw new Error(`${this} backing buffer byte length is not aligned to its scalar type`);const i=t.slice();return this._value=new this.ValueType(i.buffer,i.byteOffset,i.byteLength/this.ValueType.BYTES_PER_ELEMENT),this._value}ensureCPUValueSync(){const e=this.value;if(e)return e;throw new Error(`${this} CPU value is not available for synchronous evaluation`)}toString(){var e;return this._id??((e=this.source)==null?void 0:e.toString())??this.constructor.name}destroy(){this._gpuVector&&(this._bufferOwnership==="owned"&&st.recycle(Pi(this._gpuVector)),this._gpuVector=void 0),this._targetBuffer=void 0,this._destroyed=!0}}function eT(n,e,t,i){const{ValueType:r,size:s,offset:o,stride:a}=n,c=a/r.BYTES_PER_ELEMENT,l=o/r.BYTES_PER_ELEMENT,u=i-t;if(c===s){const d=l+t*c;return e.subarray(d,d+u*s)}const f=new r(u*s);for(let d=0;d<u;d++){const g=l+(t+d)*c;f.set(e.subarray(g,g+s),d*s)}return f}function Cu(n){if(n instanceof G)return n;if(typeof n=="number"||Array.isArray(n))return G.fromConstant(n);if(n instanceof Jo)return G.fromGPUData(n);if(n instanceof dr)return G.fromGPUDataView(n);throw new Error("getGPUDataEvaluator() requires GPUDataEvaluator, GPUData, GPUDataView, number, or number[]")}function tT(n){if(!n.format)throw new Error("GPUDataEvaluator.fromGPUData() requires GPUData format metadata");if(wd(n.format)||vd(n.format))throw new Error("GPUDataEvaluator.fromGPUData() does not support variable-length input");const t=ni(n.format).byteLength;if(n.rowByteLength!==t)throw new Error(`GPUDataEvaluator.fromGPUData() requires rowByteLength ${t} for GPUData`)}function Mu(n){const e=ni(n.format),t=bn(e.signedDataType),i=t.BYTES_PER_ELEMENT*e.components;if(e.byteLength!==i)throw new Error(`GPUDataEvaluator does not support packed vertex format ${n.format}: ${e.byteLength} physical bytes cannot expose ${e.components} ${e.signedDataType} components`);if(n.byteOffset%t.BYTES_PER_ELEMENT!==0||n.byteStride%t.BYTES_PER_ELEMENT!==0)throw new Error(`GPUDataEvaluator requires ${n.format} offset and stride aligned to ${t.BYTES_PER_ELEMENT} bytes`);return{type:e.signedDataType,size:e.components,offset:n.byteOffset,stride:n.byteStride,normalized:e.normalized,length:n.length,format:n.format}}function Pi(n){const e=nT(n).buffer;return e instanceof Le?e.buffer:e}function nT(n){const[e,...t]=n.data;if(!e||t.length>0)throw new Error(`GPUDataEvaluator requires exactly one GPUData chunk for "${n.name}"`);return e}function iT(n){const e=[];return xd(n,e,{byteOffset:0}),e}function xd(n,e,t){const i=n.source;if(i&&!(i instanceof G)&&i.name==="interleave"){for(const r of Object.values(i.inputs))r instanceof G&&xd(r,e,t);return}e.push({attribute:n.id??n.toString(),format:Ed(n.type,n.size,n.normalized),byteOffset:t.byteOffset}),t.byteOffset+=n.ValueType.BYTES_PER_ELEMENT*n.size}function Ed(n,e,t=!1){if(e<1||e>4)throw new Error(`Cannot synthesize a GPUVector vertex format with ${e} components`);let i=n;if(t)switch(n){case"uint8":i="unorm8";break;case"sint8":i="snorm8";break;case"uint16":i="unorm16";break;case"sint16":i="snorm16";break;case"float32":i="float32";break;default:throw new Error(`Unsupported normalized vertex format for ${n}`)}return(i==="uint8"||i==="sint8"||i==="uint16"||i==="sint16"||i==="unorm8"||i==="snorm8"||i==="unorm16"||i==="snorm16")&&e===3?`${i}x3-webgl`:`${i}${e===1?"":`x${e}`}`}function rT(n,e,t=!1){return e>=1&&e<=4?Ed(n,e,t):void 0}class Gt{constructor({id:e,gpuDataEvaluators:t,gpuVector:i,format:r}){h(this,"gpuDataEvaluators");h(this,"format");h(this,"length");h(this,"id");h(this,"_gpuVector");h(this,"_ownsGPUDataEvaluators");h(this,"_destroyed",!1);if(t.length===0)throw new Error("GPUVectorEvaluator requires at least one GPUData evaluator");sT(t),this.id=e,this.gpuDataEvaluators=t,this.format=r??t[0].format,this.length=t.reduce((s,o)=>s+o.length,0),this._gpuVector=i,this._ownsGPUDataEvaluators=!i}static fromGPUVector(e){if(e.bufferLayout)throw new Error(`GPUVectorEvaluator.fromGPUVector() does not accept interleaved vector "${e.name}"`);if(e.data.length===0)throw new Error(`GPUVectorEvaluator.fromGPUVector() requires GPUData for "${e.name}"`);return new Gt({id:e.name,gpuDataEvaluators:e.data.map(t=>G.fromGPUData(t,{id:e.name})),gpuVector:e,format:e.format})}static fromGPUDataEvaluators(e,t={}){return new Gt({id:t.id,gpuDataEvaluators:e,format:t.format})}get evaluated(){return!!this._gpuVector}get gpuVector(){if(!this._gpuVector)throw new Error(`${this} not evaluated`);return this._gpuVector}mapGPUData(e){return Gt.fromGPUDataEvaluators(this.gpuDataEvaluators.map((t,i)=>e(t,i)),{id:this.id})}async evaluate(e,t={}){if(this._destroyed)throw new Error(`GPUVectorEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;const i=await Promise.all(this.gpuDataEvaluators.map(a=>a.evaluate(e,t))),r=i[0],s=i.map(Iu),o=t.format??this.format??r.format;return this._gpuVector=new Tn({type:"data",name:t.name??this.id??"vector",format:o,data:s,stride:r.stride,byteStride:r.byteStride,rowByteLength:r.rowByteLength,bufferLayout:r.bufferLayout}),this._gpuVector}evaluateSync(e,t={}){if(this._destroyed)throw new Error(`GPUVectorEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;const i=this.gpuDataEvaluators.map(a=>a.evaluateSync(e,t)),r=i[0],s=i.map(Iu),o=t.format??this.format??r.format;return this._gpuVector=new Tn({type:"data",name:t.name??this.id??"vector",format:o,data:s,stride:r.stride,byteStride:r.byteStride,rowByteLength:r.rowByteLength,bufferLayout:r.bufferLayout}),this._gpuVector}destroy(){if(this._ownsGPUDataEvaluators)for(const e of this.gpuDataEvaluators)e.destroy();this._gpuVector=void 0,this._destroyed=!0}toString(){return this.id??this.constructor.name}}function sT(n){const e=n[0];for(const t of n.slice(1))if(t.type!==e.type||t.size!==e.size||t.normalized!==e.normalized||t.format!==e.format)throw new Error("GPUVectorEvaluator requires matching GPUData evaluator layouts")}function Iu(n){const[e,...t]=n.data;if(!e||t.length>0)throw new Error(`GPUVectorEvaluator requires one GPUData chunk for "${n.name}"`);return e}const Sd={add:{arity:2,symbol:"arithmetic_add"},subtract:{arity:2,symbol:"arithmetic_subtract"},multiply:{arity:2,symbol:"arithmetic_multiply"},divide:{arity:2,symbol:"arithmetic_divide"},pow:{arity:2,symbol:"pow"},sqrt:{arity:1,symbol:"sqrt"},abs:{arity:1,symbol:"abs"},sin:{arity:1,symbol:"sin"},cos:{arity:1,symbol:"cos"},tan:{arity:1,symbol:"arithmetic_tan"},exp:{arity:1,symbol:"exp"},log:{arity:1,symbol:"log"}};function ic({elementWise:n,func:e,inputs:t,output:i,outputBuffer:r}){const s=Array.isArray(t)?t:Object.values(t);for(const p of s)if(!p.value)throw new Error(`${p} does not have CPU value`);const o=i.length,a=i.size,c=new i.ValueType(o*a);for(let p=0;p<o;p++){const m=s.map(_=>ae(_,p));if(n)for(let _=0;_<a;_++)c[p*a+_]=e.apply(null,m.map(w=>w[_]));else e.call(null,c.subarray(p*a,p*a+a),...m)}const l=i.ValueType.BYTES_PER_ELEMENT,u=i.offset/l,f=i.stride/l,d=a;let g=c;if(u!==0||f!==d){g=new i.ValueType(u+i.byteLength/l);for(let p=0;p<o;p++){const m=p*d,_=u+p*f,w=c.subarray(m,m+a);g.set(w,_),r.write(w,_*l)}}else r.write(c);return{success:!0,value:g}}function ae(n,e){const t=n.value,i=n.size,r=n.offset/n.ValueType.BYTES_PER_ELEMENT,s=n.stride/n.ValueType.BYTES_PER_ELEMENT,o=n.isConstant?0:e,a=r+o*s,c=t.slice(a,a+i);if(!n.normalized)return c;const l=new Float32Array(i);for(let u=0;u<i;u++)l[u]=oT(c[u],n.type);return l}function oT(n,e){switch(e){case"uint8":return n/255;case"uint16":return n/65535;case"uint32":return n/4294967295;case"sint8":return Math.max(n/127,-1);case"sint16":return Math.max(n/32767,-1);case"sint32":return Math.max(n/2147483647,-1);case"float32":return n;default:throw new Error(`Unsupported normalized source type ${e}`)}}const aT=({inputs:n,output:e,target:t})=>{for(const r of Object.values(n.namedInputs))if(!r.value)throw new Error(`${r} does not have CPU value`);const i=new e.ValueType(e.length*e.size);for(let r=0;r<e.length;r++){const s=Object.fromEntries(Object.entries(n.namedInputs).map(([o,a])=>[o,ae(a,r)]));for(let o=0;o<e.size;o++)i[r*e.size+o]=Pd(n.expression,s,o)}return t.write(i),{success:!0,value:i}};function Pd(n,e,t){switch(n.kind){case"input":{const i=e[n.name];return t<i.length?i[t]:i.length===1?i[0]:0}case"literal":return Array.isArray(n.value)?n.value[t]??0:n.value;case"call":{cT(n.op,n.args.length);const i=n.args.map(r=>Pd(r,e,t));switch(n.op){case"add":return i[0]+i[1];case"subtract":return i[0]-i[1];case"multiply":return i[0]*i[1];case"divide":return i[0]/i[1];case"pow":return Math.pow(i[0],i[1]);case"sqrt":return Math.sqrt(i[0]);case"abs":return Math.abs(i[0]);case"sin":return Math.sin(i[0]);case"cos":return Math.cos(i[0]);case"tan":return Math.tan(i[0]);case"exp":return Math.exp(i[0]);case"log":return Math.log(i[0]);default:{const r=n.op;throw new Error(`Unsupported arithmetic op ${r}`)}}}default:{const i=n;throw new Error(`Unsupported expression node ${i.kind}`)}}}function cT(n,e){const t=Sd[n].arity;if(e!==t)throw new Error(`Arithmetic op '${n}' expects ${t} args, got ${e}`)}const lT=({inputs:n,output:e,target:t})=>{const{sourceValues:i}=n;if(!i.value)throw new Error(`${i} does not have CPU value`);const s=new e.ValueType(e.length*e.size);if(i.length===0)return{success:!1,error:new Error(`${i} is empty`)};for(let o=0;o<i.size;o++){const a=ae(i,0)[o],c=o*e.size,l=c+1;s[c]=a,s[l]=a;for(let u=1;u<i.length;u++){const f=ae(i,u)[o];f<s[c]&&(s[c]=f),f>s[l]&&(s[l]=f)}}return t.write(s),{success:!0,value:s}},uT=({inputs:n,output:e,target:t})=>ic({func:(i,r)=>{const s=i.length/2,o=new Float64Array(r.buffer);for(let a=0;a<s;a++){const c=o[a];i[a]=Math.fround(c),i[a+s]=c-i[a]}return i},inputs:n,output:e,outputBuffer:t}),fT=async({inputs:n,output:e,target:t})=>{const{ids:i,sourceValues:r}=n,s=i.value,o=r.value;if(!s)throw new Error(`${i} does not have CPU value`);if(!o)throw new Error(`${r} does not have CPU value`);const a=new e.ValueType(e.length*e.size),c=new Array(e.size).fill(0);for(let l=0;l<e.length;l++){const u=ae(i,l),f=Number(u[0]),d=hT(f,r.length)?ae(r,f):c;a.set(d,l*e.size)}return t.write(a),{success:!0,value:a}};function hT(n,e){return Number.isInteger(n)&&n>=0&&n<e}const dT=({inputs:n,output:e,target:t})=>ic({func:(i,...r)=>{let s=0;for(const o of r)i.set(o,s),s+=o.length},inputs:n,output:e,outputBuffer:t}),gT=({inputs:n,output:e,target:t})=>{const{x:i,y:r}=n,s=new e.ValueType(e.length);for(let o=0;o<e.length;o++){const a=ae(i,o),c=ae(r,o);let l=0;for(let u=0;u<i.size;u++)l+=a[u]*c[u];s[o]=l}return t.write(s),{success:!0,value:s}},pT=({inputs:n,output:e,target:t})=>{const{x:i,y:r}=n,s=new e.ValueType(e.length);for(let o=0;o<e.length;o++){const a=ae(i,o),c=ae(r,o);let l=1;for(let u=0;u<i.size;u++)if(a[u]!==c[u]){l=0;break}s[o]=l}return t.write(s),{success:!0,value:s}},mT=({inputs:n,output:e,target:t})=>{const{x:i}=n,r=new e.ValueType(e.length);for(let s=0;s<e.length;s++){const o=ae(i,s);let a=0;for(let c=0;c<i.size;c++)a+=o[c]*o[c];r[s]=Math.sqrt(a)}return t.write(r),{success:!0,value:r}},_T=async({inputs:n,output:e,target:t})=>{const{segments:i,vertexCount:r}=n,s=i.value;if(!s)throw new Error(`${i} does not have CPU value`);bT(s,i,r);const o=new e.ValueType(e.length*e.size);let a=0;for(let c=0;c<r;c++){for(;a+1<i.length&&s[ea(i,a+1)]<=c;)a++;const l=s[ea(i,a)],u=c*e.size;o[u]=a,o[u+1]=c-l}return t.write(o),{success:!0,value:o}};function bT(n,e,t){if(e.length<1)throw new Error("segmentedMap segments must contain at least one segment start");let i=0;for(let r=0;r<e.length;r++){const s=n[ea(e,r)];if(r===0&&s!==0)throw new Error(`segmentedMap segments must start at 0, got ${s}`);if(r>0&&s<i)throw new Error(`segmentedMap segments must be non-decreasing, got ${s} after ${i}`);i=s}if(i>t)throw new Error(`segmentedMap last segment start must be <= vertexCount, got ${i} > ${t}`)}function ea(n,e){return n.offset/n.ValueType.BYTES_PER_ELEMENT+e*(n.stride/n.ValueType.BYTES_PER_ELEMENT)}const yT=async({inputs:n,output:e,target:t})=>{const{condition:i,whenTrue:r,whenFalse:s}=n,o=new e.ValueType(e.length*e.size);for(let a=0;a<e.length;a++){const c=ae(i,a),l=ae(r,a),u=ae(s,a);for(let f=0;f<e.size;f++){const d=zs(c,i.size,f);o[a*e.size+f]=d!==0?zs(l,r.size,f):zs(u,s.size,f)}}return t.write(o),{success:!0,value:o}};function zs(n,e,t){return t<e?n[t]:e===1?n[0]:0}const wT=({inputs:n,output:e,target:t})=>{const i=new e.ValueType(e.length);for(let r=0;r<e.length;r++)i[r]=n.start+r*n.step;return t.write(i),{success:!0,value:i}},vT=({inputs:n,output:e,target:t})=>{const{columns:i}=n;return ic({func:(r,s)=>{for(let o=0;o<i.length;o++)r[o]=s[i[o]]},inputs:{x:n.x},output:e,outputBuffer:t})},xT=Object.freeze(Object.defineProperty({__proto__:null,arithmetic:aT,dot:gT,equalAll:pT,extent:lT,fround:uT,gather:fT,interleave:dT,length:mT,segmentedMap:_T,select:yT,sequence:wT,swizzle:vT},Symbol.toStringTag,{value:"Module"}));class ET{constructor(){h(this,"_modules",{cpu:xT})}add(e,t){const i=this._modules[e];if(typeof t.then=="function"){const s=Promise.all([Promise.resolve(i||{}),t]).then(([o,a])=>({...o,...a}));return this._modules[e]=s,s.then(o=>{this._modules[e]=o}).catch(o=>{S.error(`Failed to register ${e} backend: ${o}`)()}),s}if(i&&typeof i.then=="function"){const s=Promise.resolve(i).then(o=>({...o,...t})).then(o=>(this._modules[e]=o,o)).catch(o=>{throw S.error(`Failed to register ${e} backend: ${o}`)(),o});return this._modules[e]=s,s}const r={...i||{},...t};return this._modules[e]=r,Promise.resolve(r)}async get(e,t){let i=this._modules[e];if(!i)if(e==="webgl")i=this.add("webgl",Fi(()=>import("./webgl-BhsGiv6V.js"),[]));else if(e==="webgpu")i=this.add("webgpu",Fi(()=>Promise.resolve().then(()=>x1),void 0));else throw new Error(`${e} backend not registered`);const s=(await i)[t];if(typeof s!="function")throw new Error(`${e} backend does not implement ${t}`);return s}getSync(e,t){const i=this._modules[e];if(!i)throw new Error(`${e} backend not registered`);if(typeof i.then=="function")throw new Error(`${e} backend is not loaded yet`);const s=i[t];if(typeof s!="function")throw new Error(`${e} backend does not implement ${t}`);return s}clear(){this._modules={}}}const ta=new ET;class ST{constructor(e){h(this,"inputs");h(this,"dependencies");this.inputs=e,this.dependencies=Array.from(e instanceof Array?e:Object.values(e)).filter(t=>t instanceof G)}async execute(e,t){return await this._resolveDependencies(e),await this._executeWithHandler(await ta.get(this._getHandlerRegistry(e),this.name),t)}executeSync(e,t){this._resolveDependenciesSync(e);const i=this._executeWithHandler(ta.getSync(this._getHandlerRegistry(e),this.name),t);if(PT(i))throw new Error(`${this.name} returned a Promise in executeSync()`);return i}shouldExecuteOnCPU(){return this.output.length<=1&&Array.from(this.dependencies).every(e=>!!e.value)}_getHandlerRegistry(e){return this.shouldExecuteOnCPU()?"cpu":e.type}async _resolveDependencies(e){for(const i of this.dependencies)await i.evaluate(e);if(this._getHandlerRegistry(e)==="cpu"||e.type==="null")for(const i of this.dependencies)await i.ensureCPUValue()}_resolveDependenciesSync(e){for(const i of this.dependencies)i.evaluateSync(e);if(this._getHandlerRegistry(e)==="cpu"||e.type==="null")for(const i of this.dependencies)i.ensureCPUValueSync()}_executeWithHandler(e,t){return e({device:t.device,inputs:this.inputs,output:this.output,target:t})}}function PT(n){return typeof(n==null?void 0:n.then)=="function"}function Td(n,{operations:e,inputs:t}){switch(n.kind){case"input":if(!(n.name in t))throw new Error(`Unknown expression input '${n.name}'`);return;case"literal":if(Array.isArray(n.value)){for(const i of n.value)if(!Number.isFinite(i))throw new Error(`Expression literal array must contain only finite values, got ${i}`)}else if(!Number.isFinite(n.value))throw new Error(`Expression literal must be finite, got ${n.value}`);return;case"call":{const i=e[n.op];if(!i)throw new Error(`Unknown expression op '${n.op}'`);if(n.args.length!==i.arity)throw new Error(`Expression op '${n.op}' expects ${i.arity} args, got ${n.args.length}`);for(const r of n.args)Td(r,{operations:e,inputs:t});return}default:{const i=n;throw new Error(`Unsupported expression node ${i.kind}`)}}}function TT(n,e){return Td(n,e),Ad(n,e)}function Ad(n,e){switch(n.kind){case"input":{const t=e.inputs[n.name];return e.laneIndex<t.size?e.formatInput(n.name):e.formatOutOfBoundsInput(n.name)}case"literal":return e.formatLiteral(n.value);case"call":{const t=e.operations[n.op],i=n.args.map(r=>Ad(r,e));return e.formatCall(t.symbol,i)}default:{const t=n;throw new Error(`Unsupported expression node ${t.kind}`)}}}function AT(...n){let e=LT(n.map(t=>t.type));return e[0]!=="f"&&n.some(t=>t.normalized)&&(e="float32"),{isConstant:n.every(t=>t.isConstant),type:e,size:n.reduce((t,i)=>Math.max(t,i.size),0),length:n.reduce((t,i)=>Math.max(t,i.length),0)}}function LT(n){let e=0,t=0;for(const i of n){if(i[0]==="f")return"float32";const r=i.endsWith("8")?8:i.endsWith("6")?16:32;i[0]==="u"?e=Math.max(e,r):t=Math.max(t,r)}return e&&!t?`uint${e}`:t&&e<32?`sint${Math.max(t,e*2)}`:"float32"}class CT extends ST{constructor(t){super(t);h(this,"name","interleave");h(this,"output");const{isConstant:i,type:r,length:s}=AT(...t);this.output=new G({isConstant:i,type:r,size:t.reduce((o,a)=>o+a.size,0),length:s,source:this})}toString(){return`_${this.inputs.join("_")}_`}}function MT(...n){if(n.length===0)throw new Error("interleave() requires at least one input");return n.length===1?Cu(n[0]):new CT(n.map(Cu)).output}function IT(n,e){const t=BT(e);for(const i of t)i.evaluateSync(n);return RT(t),e}function RT(n){const e=new Set(n.flatMap(kT)),t=new Set;for(const i of n)ki(i,t);for(const i of t)i.evaluated&&!e.has(i.buffer)&&i.destroy()}function BT(n){const e=new Set;return na(n,e,new Set),Array.from(e)}function na(n,e,t){if(DT(n)){e.add(n);return}if(!(!n||typeof n!="object"||t.has(n))){if(t.add(n),Array.isArray(n)){for(const i of n)na(i,e,t);return}if(OT(n))for(const i of Object.values(n))na(i,e,t)}}function OT(n){const e=Object.getPrototypeOf(n);return e===Object.prototype||e===null}function ki(n,e){if(n instanceof Gt){for(const i of n.gpuDataEvaluators)ki(i,e);return}const t=n.source;if(t){if(t instanceof G){e.has(t)||(e.add(t),ki(t,e));return}for(const i of t.dependencies)e.has(i)||(e.add(i),ki(i,e))}}function kT(n){return n instanceof G?[n.buffer]:n.gpuVector.data.map(e=>e.buffer instanceof Le?e.buffer.buffer:e.buffer)}function DT(n){return n instanceof G||n instanceof Gt}const FT=65535;function ii(n,e){const t=NT(e),i=Math.max(1,Math.ceil(n)),r=Math.min(i,t),s=Math.min(Math.ceil(i/r),t),o=Math.ceil(i/r/s);if(o>t)throw new Error(`WebGPU dispatch requires ${i} workgroups, exceeding the 3D dispatch limit of ${t} per dimension`);return{x:r,y:s,z:o}}function Ld(n,e="workgroupId"){return`((${e}.z * ${n.y}u + ${e}.y) * ${n.x}u + ${e}.x)`}function Wr(n,e,t="workgroupId",i="localId"){return`(${Ld(n,t)} * ${e}u + ${i}.x)`}function NT(n){return Number.isFinite(n)&&n>0?Math.floor(n):FT}function Wn(n,e){switch(n){case"u32":return`${e}u`;case"f32":return Number.isInteger(e)?`${e}.0`:`${e}`;default:return`${e}`}}function $T(n,e){switch(n){case"uint32":return Wn("u32",Math.trunc(e));case"sint32":return`${Math.trunc(e)}`;case"float32":return Wn("f32",e);default:throw new Error(`WebGPU operations only support 32-bit output types, got ${n}`)}}function Hr(n){switch(n){case"uint32":return"0u";case"sint32":return"0";case"float32":return"0.0";default:throw new Error(`WebGPU operations only support 32-bit output types, got ${n}`)}}function H(n){switch(n){case"uint32":return"u32";case"sint32":return"i32";case"float32":return"f32";default:throw new Error(`WebGPU operations only support 32-bit storage types, got ${n}`)}}const Gs=64,UT="GPGPU Operation Counts",zT="Computation Runs",GT=new Ht;function Qe({module:n,elementWise:e=!1,expression:t,inputs:i,output:r,operationType:s=r.type,outputBuffer:o}){if(!n.source)throw new Error(`WebGPU computation ${n.name} requires WGSL source`);const a=qT(i),c=a.map(([b,y])=>({name:b,input:y})),l=c.filter(({input:b})=>!b.isConstant).map((b,y)=>({...b,index:y})),u=H(s),f=H(r.type),d={TYPE:u,RESULT_LEN:r.size.toString()},g=ii(Math.ceil(r.length/Gs),o.device.limits.maxComputeWorkgroupsPerDimension);for(const[b,y]of a)d[`${b.toUpperCase()}_LEN`]=y.size.toString();const p=`
${ZT(n.source,d)}
${l.map(({name:b,input:y,index:v})=>VT(b,y,v)).join(`
`)}
${c.map(({name:b,input:y})=>jT(b,y,s)).join(`
`)}
${WT(r,l.length)}
${HT(r)}

@compute @workgroup_size(${Gs}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${Wr(g,Gs)};
  if (rowIndex >= ${r.length}u) {
    return;
  }

${c.map(({name:b})=>`  let ${b} = read_${b}(rowIndex);`).join(`
`)}
  var result: array<${f}, ${r.size}>;
${YT(n.name,a,r,e,t)}
  write_result(rowIndex, result);
}
`,m=new _t(o.device,{source:p,modules:n.dependencies,shaderAssembler:GT,shaderLayout:{bindings:[...l.map(({name:b},y)=>({name:b,type:"storage",group:0,location:y})),{name:"result",type:"storage",group:0,location:l.length}]}}),_=Object.fromEntries(l.map(({name:b,input:y})=>[b,y.buffer]));_.result=o,m.setBindings(_);const w=o.device.beginComputePass({});o.device.statsManager.getStats(UT).get(zT).incrementCount(),m.dispatch(w,g.x,g.y,g.z),w.end(),o.device.submit(),m.destroy()}function VT(n,e,t){if(e.isConstant)return"";const i=H(e.type);return`@group(0) @binding(${t}) var<storage, read> ${n}: array<${i}>;`}function jT(n,e,t){const i=H(t),r=e.type===t?"":i,s=e.stride/e.ValueType.BYTES_PER_ELEMENT,o=e.offset/e.ValueType.BYTES_PER_ELEMENT;return e.isConstant?`fn read_${n}(_rowIndex: u32) -> array<${i}, ${e.size}> {
  return array<${i}, ${e.size}>(${XT(e,r)});
}`:`fn read_${n}(rowIndex: u32) -> array<${i}, ${e.size}> {
  var value: array<${i}, ${e.size}>;
  let rowOffset = ${o}u + rowIndex * ${s}u;
${Array.from({length:e.size},(a,c)=>r?`  value[${c}] = ${r}(${n}[rowOffset + ${c}u]);`:`  value[${c}] = ${n}[rowOffset + ${c}u];`).join(`
`)}
  return value;
}`}function WT(n,e){const t=H(n.type);return`@group(0) @binding(${e}) var<storage, read_write> result: array<${t}>;`}function HT(n){const e=n.stride/n.ValueType.BYTES_PER_ELEMENT,t=n.offset/n.ValueType.BYTES_PER_ELEMENT;return`fn write_result(rowIndex: u32, value: array<${H(n.type)}, ${n.size}>) {
  let rowOffset = ${t}u + rowIndex * ${e}u;
${Array.from({length:n.size},(r,s)=>`  result[rowOffset + ${s}u] = value[${s}];`).join(`
`)}
}`}function YT(n,e,t,i,r){let s="";if(r)for(let o=0;o<t.size;o++)s+=`  result[${o}] = ${r(o)};
`;else if(i){const o=Hr(t.type),a=H(t.type);for(let c=0;c<t.size;c++){const l=e.map(([u,f])=>c<f.size?H(f.type)===a?`${u}[${c}]`:`${a}(${u}[${c}])`:o);s+=`  result[${c}] = ${n}(${l.join(", ")});
`}}else s+=`result = ${n}(${e.map(([o])=>o).join(", ")});`;return s.trimEnd()}function qT(n){return Array.isArray(n)?n.map((e,t)=>[`x${t}`,e]):Object.entries(n)}function XT(n,e){const t=n.value;if(!t)throw new Error(`Constant input ${n} is missing CPU values`);return Array.from({length:n.size},(i,r)=>Wn(e,t[r]??0)).join(", ")}function ZT(n,e){for(const t in e)n=n.replaceAll(`{${t}}`,e[t]);return n}const KT=`fn arithmetic_add(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x + y;
}

fn arithmetic_subtract(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x - y;
}

fn arithmetic_multiply(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x * y;
}

fn arithmetic_divide(x: {TYPE}, y: {TYPE}) -> {TYPE} {
  return x / y;
}

fn arithmetic_tan(x: f32) -> f32 {
  return tan_fp32(x);
}
`,QT=({inputs:n,output:e,target:t})=>{const i=e.type,r=H(i),s=Hr(i),o=n.namedInputs;return Qe({module:{name:"arithmetic",source:KT,dependencies:[vh]},inputs:o,output:e,operationType:i,outputBuffer:t,expression:a=>TT(n.expression,{operations:Sd,inputs:o,laneIndex:a,formatInput:c=>`${c}[${a}]`,formatOutOfBoundsInput:c=>o[c].size===1?`${c}[0]`:s,formatLiteral:c=>{const l=Array.isArray(c)?c[a]??0:c;return`${r}(${$T(i,l)})`},formatCall:(c,l)=>`${c}(${l.join(", ")})`})}),{success:!0}},JT=`fn row_dot(x: array<{TYPE}, {X_LEN}>, y: array<{TYPE}, {Y_LEN}>) -> array<f32, 1> {
  var sum = 0.0;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    sum += f32(x[i]) * f32(y[i]);
  }
  return array<f32, 1>(sum);
}
`,e1=({inputs:n,output:e,target:t})=>(Qe({module:{name:"row_dot",source:JT},inputs:n,output:e,operationType:"float32",outputBuffer:t}),{success:!0}),t1=`fn equalAll(x: array<{TYPE}, {X_LEN}>, y: array<{TYPE}, {Y_LEN}>) -> array<u32, 1> {
  var allEqual = 1u;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    if (x[i] != y[i]) {
      allEqual = 0u;
      break;
    }
  }
  return array<u32, 1>(allEqual);
}
`,n1=({inputs:n,output:e,target:t})=>(Qe({module:{name:"equalAll",source:t1},inputs:n,output:e,operationType:n.x.type,outputBuffer:t}),{success:!0}),ge=64;function rc(n,e,t){const i=H(e.type);return`@group(0) @binding(${t}) var<storage, read> ${n}: array<${i}>;`}function Cd(n,e,t,i=n){const r=H(t);if(e.isConstant){const l=e.value;if(!l)throw new Error(`Constant input ${e} is missing CPU values`);return`fn read_${i}(_sourceIndex: u32) -> array<${r}, ${e.size}> {
  return array<${r}, ${e.size}>(${Array.from({length:e.size},(u,f)=>Wn(r,l[f]??0)).join(", ")});
}`}const s=e.stride/e.ValueType.BYTES_PER_ELEMENT,o=e.offset/e.ValueType.BYTES_PER_ELEMENT,c=H(e.type)===r?"":`${r}`;return`fn read_${i}(sourceIndex: u32) -> array<${r}, ${e.size}> {
  var value: array<${r}, ${e.size}>;
  let rowOffset = ${o}u + sourceIndex * ${s}u;
${Array.from({length:e.size},(l,u)=>c?`  value[${u}] = ${c}(${n}[rowOffset + ${u}u]);`:`  value[${u}] = ${n}[rowOffset + ${u}u];`).join(`
`)}
  return value;
}`}function Md(n,e){return Cd("sourceValues",n,e,"source_values")}function sc(n,e){const t=H(n.type);return`@group(0) @binding(${e}) var<storage, read_write> result: array<${t}>;`}function oc(n){const e=n.stride/n.ValueType.BYTES_PER_ELEMENT,t=n.offset/n.ValueType.BYTES_PER_ELEMENT;return`fn write_result(rowIndex: u32, value: array<${H(n.type)}, ${n.size}>) {
  let rowOffset = ${t}u + rowIndex * ${e}u;
${Array.from({length:n.size},(r,s)=>`  result[rowOffset + ${s}u] = value[${s}];`).join(`
`)}
}`}function i1(n,e){const t=Hr(n);return`fn zero_result() -> array<${H(n)}, ${e}> {
  var result: array<${H(n)}, ${e}>;
${Array.from({length:e},(i,r)=>`  result[${r}] = ${t};`).join(`
`)}
  return result;
}`}const r1=({inputs:n,output:e,target:t})=>{const{sourceValues:i}=n;if(i.length===0){const c=new e.ValueType(e.length*e.size);return t.write(c),{success:!0,value:c}}if(i.isConstant){const c=i.value;if(!c)throw new Error(`Constant input ${i} is missing CPU values`);const l=new e.ValueType(e.length*e.size);for(let u=0;u<e.length;u++){const f=c[u];l[u*2]=f,l[u*2+1]=f}return t.write(l),{success:!0,value:l}}const r=[];let s=i,o="raw",a=i.length;try{for(;;){const c=Math.ceil(a/ge),l=e.length*c,u=c===1?t:st.createOrReuse(t.device,l*e.stride);if(c>1&&r.push(u),s1({input:s,inputMode:o,inputGroupCount:a,channelCount:e.length,outputType:e.type,outputBuffer:u,outputLength:l,outputStride:e.stride,outputOffset:e.offset}),c===1)break;s=new G({buffer:u,type:e.type,size:2,length:l}),o="partial",a=c}return{success:!0}}finally{for(const c of r)st.recycle(c)}};function s1({input:n,inputMode:e,inputGroupCount:t,channelCount:i,outputType:r,outputBuffer:s,outputLength:o,outputStride:a,outputOffset:c}){const l=H(r),u=ii(o,s.device.limits.maxComputeWorkgroupsPerDimension),f=new G({buffer:s,type:r,size:2,length:o,stride:a,offset:c}),d=`
${n.isConstant?"":rc("sourceValues",n,0)}
${Md(n,r)}
${sc(f,n.isConstant?0:1)}
${oc(f)}
${o1(e,r,i,t)}

var<workgroup> sharedMin: array<${l}, ${ge}>;
var<workgroup> sharedMax: array<${l}, ${ge}>;

@compute @workgroup_size(${ge}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let outputRowIndex = ${Ld(u)};
  if (outputRowIndex >= ${o}u) {
    return;
  }

  let channelIndex = outputRowIndex % ${i}u;
  let outputGroupIndex = outputRowIndex / ${i}u;
  let inputGroupIndex = outputGroupIndex * ${ge}u + localId.x;

  let result = extent_pass(channelIndex, inputGroupIndex);
  sharedMin[localId.x] = result[0];
  sharedMax[localId.x] = result[1];
  workgroupBarrier();

  var stride = ${Math.floor(ge/2)}u;
  loop {
    if (stride == 0u) {
      break;
    }
    if (localId.x < stride) {
      let compareIndex = localId.x + stride;
      if (sharedMin[compareIndex] < sharedMin[localId.x]) {
        sharedMin[localId.x] = sharedMin[compareIndex];
      }
      if (sharedMax[compareIndex] > sharedMax[localId.x]) {
        sharedMax[localId.x] = sharedMax[compareIndex];
      }
    }
    workgroupBarrier();
    stride = stride / 2u;
  }

  if (localId.x == 0u) {
    write_result(outputRowIndex, array<${l}, 2>(sharedMin[0], sharedMax[0]));
  }
}
`,g=new _t(s.device,{source:d,shaderLayout:{bindings:[...n.isConstant?[]:[{name:"sourceValues",type:"storage",group:0,location:0}],{name:"result",type:"storage",group:0,location:n.isConstant?0:1}]}}),p={result:s};n.isConstant||(p.sourceValues=n.buffer),g.setBindings(p);const m=s.device.beginComputePass({});g.dispatch(m,u.x,u.y,u.z),m.end(),s.device.submit(),g.destroy()}function o1(n,e,t,i){const r=H(e),[s,o]=a1(e);return n==="raw"?`fn extent_pass(channelIndex: u32, inputGroupIndex: u32) -> array<${r}, 2> {
  var result: array<${r}, 2>;
  result[0] = ${s};
  result[1] = ${o};

  if (inputGroupIndex < ${i}u) {
    let value = read_source_values(inputGroupIndex);
    result[0] = value[channelIndex];
    result[1] = value[channelIndex];
  }

  return result;
}`:`fn extent_pass(channelIndex: u32, inputGroupIndex: u32) -> array<${r}, 2> {
  var result: array<${r}, 2>;
  result[0] = ${s};
  result[1] = ${o};

  if (inputGroupIndex < ${i}u) {
    let rowIndex = inputGroupIndex * ${t}u + channelIndex;
    let value = read_source_values(rowIndex);
    result[0] = value[0];
    result[1] = value[1];
  }

  return result;
}`}function a1(n){switch(n){case"uint32":return["0xffffffffu","0u"];case"sint32":return["2147483647","-2147483648"];case"float32":return["3.402823e38","-3.402823e38"];default:throw new Error(`Unsupported WebGPU extent type for ${n}`)}}function c1(){const n=new Uint16Array([255]);return new Uint8Array(n.buffer)[0]>0}const l1=`const LE: bool = ${c1()?"true":"false"};
const F32_NAN: u32 = 0xffffffffu;
const F32_INF: u32 = 0x7f800000u;

fn roundShiftRight(value: u32, shift: i32) -> u32 {
  if (shift <= 0) {
    return value << u32(-shift);
  }

  if (shift >= 32) {
    if (shift == 32 && value > 0x80000000u) {
      return 1u;
    }
    return 0u;
  }

  let shiftU32 = u32(shift);
  let truncated = value >> shiftU32;
  let halfShift = 1u << u32(shift - 1);
  let remainder = value & ((1u << shiftU32) - 1u);
  if (remainder > halfShift || (remainder == halfShift && (truncated & 1u) == 1u)) {
    return truncated + 1u;
  }
  return truncated;
}

fn makeFloatImmediate(sign: u32, exponent: i32, mantissa: u32) -> u32 {
  return (sign << 31u) | (u32(exponent + 127) << 23u) | (mantissa & 0x7fffffu);
}

fn makeFloat(sign: u32, exponent: i32, significand: u32) -> u32 {
  if (significand == 0u) {
    return sign << 31u;
  }

  let leadingZeros = i32(countLeadingZeros(significand));
  var normalizedExponent = exponent + 31 - leadingZeros;

  if (normalizedExponent > 127) {
    return (sign << 31u) | F32_INF;
  }

  var mantissa: u32;
  if (normalizedExponent >= -126) {
    mantissa = roundShiftRight(significand, 8 - leadingZeros);
    if (mantissa >= 0x1000000u) {
      mantissa = mantissa >> 1u;
      normalizedExponent += 1;
      if (normalizedExponent > 127) {
        return (sign << 31u) | F32_INF;
      }
    }
    return makeFloatImmediate(sign, normalizedExponent, mantissa);
  }

  let subnormalShift = -149 - exponent;
  mantissa = roundShiftRight(significand, subnormalShift);
  if (mantissa >= 0x800000u) {
    return (sign << 31u) | (1u << 23u);
  }
  return (sign << 31u) | mantissa;
}

fn parseAsDouble(words: vec2<u32>) -> vec2<u32> {
  var d = words;
  if (LE) {
    d = d.yx;
  }

  let sign = (d.x >> 31u) & 1u;
  let exponentBits = (d.x >> 20u) & 0x7ffu;
  let exponent = i32(exponentBits) - 1023;
  let fractionHigh = d.x & 0xfffffu;
  let fractionLow = d.y;

  if (exponentBits == 0x7ffu) {
    if (fractionHigh == 0u && fractionLow == 0u) {
      return vec2<u32>((sign << 31u) | F32_INF, F32_NAN);
    }
    return vec2<u32>(F32_NAN);
  }

  if (exponentBits == 0u) {
    return vec2<u32>(sign << 31u);
  }

  if (exponent > 127) {
    return vec2<u32>((sign << 31u) | F32_INF, ((1u - sign) << 31u) | F32_INF);
  }

  let highSignificand = 0x800000u | (fractionHigh << 3u) | (fractionLow >> 29u);
  let lowSignificand = fractionLow & 0x1fffffffu;

  if (exponent < -126) {
    let highPart = makeFloat(sign, exponent - 23, highSignificand);
    let lowPart = makeFloat(sign, exponent - 52, lowSignificand);
    return vec2<u32>(highPart, lowPart);
  }

  let roundUp = lowSignificand > 0x10000000u ||
    (lowSignificand == 0x10000000u && (highSignificand & 1u) == 1u);

  var roundedSignificand = highSignificand + select(0u, 1u, roundUp);
  var highExponent = exponent;
  if (roundedSignificand == 0x1000000u) {
    roundedSignificand = 0x800000u;
    highExponent += 1;
  }

  if (highExponent > 127) {
    return vec2<u32>((sign << 31u) | F32_INF, ((1u - sign) << 31u) | F32_INF);
  }

  let highPart = makeFloatImmediate(sign, highExponent, roundedSignificand);

  var remainder = i32(lowSignificand);
  var lowSign = sign;
  if (roundUp) {
    remainder -= 0x20000000;
  }
  if (remainder < 0) {
    lowSign = 1u - sign;
    remainder = -remainder;
  }

  let lowPart = makeFloat(lowSign, exponent - 52, u32(remainder));
  return vec2<u32>(highPart, lowPart);
}

fn fround(x: array<u32, {X_LEN}>) -> array<f32, {RESULT_LEN}> {
  var result: array<f32, {RESULT_LEN}>;
  let n = {X_LEN}u / 2u;
  for (var i = 0u; i < n; i = i + 1u) {
    let parts = parseAsDouble(vec2<u32>(x[i * 2u], x[i * 2u + 1u]));
    result[i] = bitcast<f32>(parts.x);
    result[i + n] = bitcast<f32>(parts.y);
  }
  return result;
}
`,u1=({inputs:n,output:e,target:t})=>(Qe({module:{name:"fround",source:l1},inputs:n,output:e,operationType:"uint32",outputBuffer:t}),{success:!0}),f1=async({inputs:n,output:e,target:t})=>{const{ids:i,sourceValues:r}=n,s=H(i.type),o=[];i.isConstant||o.push({name:"ids",input:i,index:o.length}),r.isConstant||o.push({name:"sourceValues",input:r,index:o.length});const a=ii(Math.ceil(e.length/ge),t.device.limits.maxComputeWorkgroupsPerDimension),c=`
${o.map(({name:d,input:g,index:p})=>rc(d,g,p)).join(`
`)}
${h1(i,s)}
${Md(r,e.type)}
${sc(e,o.length)}
${oc(e)}
${i1(e.type,e.size)}
${d1(i.type,e.type,e.size,r.length)}

@compute @workgroup_size(${ge}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${Wr(a,ge)};
  if (rowIndex >= ${e.length}u) {
    return;
  }

  let idsValue = read_ids(rowIndex);
  let result = gather(idsValue);
  write_result(rowIndex, result);
}
`,l=new _t(t.device,{source:c,shaderLayout:{bindings:[...o.map(({name:d,index:g})=>({name:d,type:"storage",group:0,location:g})),{name:"result",type:"storage",group:0,location:o.length}]}}),u={};i.isConstant||(u.ids=i.buffer),r.isConstant||(u.sourceValues=r.buffer),u.result=t,l.setBindings(u);const f=t.device.beginComputePass({});return l.dispatch(f,a.x,a.y,a.z),f.end(),t.device.submit(),l.destroy(),{success:!0}};function h1(n,e){if(n.isConstant){const r=n.value;if(!r)throw new Error(`Constant input ${n} is missing CPU values`);return`fn read_ids(_rowIndex: u32) -> ${e} {
  return ${Wn(e,r[0]??0)};
}`}const t=n.stride/n.ValueType.BYTES_PER_ELEMENT,i=n.offset/n.ValueType.BYTES_PER_ELEMENT;return`fn read_ids(rowIndex: u32) -> ${e} {
  let rowOffset = ${i}u + rowIndex * ${t}u;
  return ids[rowOffset];
}`}function d1(n,e,t,i){const r=H(n),s=H(e);return`fn gather(idsValue: ${r}) -> array<${s}, ${t}> {
  let sourceIndex = ${r==="u32"?"i32(idsValue)":r==="i32"?"idsValue":"i32(idsValue)"};
  if (sourceIndex < 0 || sourceIndex >= ${i}) {
    return zero_result();
  }
  return read_source_values(u32(sourceIndex));
}`}const g1=async({inputs:n,output:e,target:t})=>{const{segments:i}=n,r=i.isConstant?[]:[{name:"segments",input:i,index:0}],s=ii(Math.ceil(e.length/ge),t.device.limits.maxComputeWorkgroupsPerDimension),o=`
${r.map(({name:u,input:f,index:d})=>rc(u,f,d)).join(`
`)}
${Cd("segments",i,"uint32")}
${sc(e,r.length)}
${oc(e)}
${p1(i.length)}

@compute @workgroup_size(${ge}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${Wr(s,ge)};
  if (rowIndex >= ${e.length}u) {
    return;
  }

  let result = segmented_map(rowIndex);
  write_result(rowIndex, result);
}
`,a=new _t(t.device,{source:o,shaderLayout:{bindings:[...r.map(({name:u,index:f})=>({name:u,type:"storage",group:0,location:f})),{name:"result",type:"storage",group:0,location:r.length}]}}),c=Object.fromEntries(r.map(({name:u,input:f})=>[u,f.buffer]));c.result=t,a.setBindings(c);const l=t.device.beginComputePass({});return a.dispatch(l,s.x,s.y,s.z),l.end(),t.device.submit(),a.destroy(),{success:!0}};function p1(n){return`fn segmented_map(vertexIndex: u32) -> array<u32, 2> {
  var low = 0i;
  var high = ${n}i;
  while (low < high) {
    let mid = low + (high - low) / 2i;
    let midStart = read_segments(u32(mid))[0];
    if (midStart <= vertexIndex) {
      low = mid + 1i;
    } else {
      high = mid;
    }
  }

  let segmentIndex = u32(max(low - 1i, 0i));
  let segmentStart = read_segments(segmentIndex)[0];
  return array<u32, 2>(segmentIndex, vertexIndex - segmentStart);
}`}const Id=({inputs:n,output:e,target:t})=>{const i=n.map((c,l)=>[`x${l}`,c]);m1(t.device.limits,i);const r=i.map(([c,l])=>`${c}: array<{TYPE}, ${l.size}>`).join(", ");let s=0;const o=i.map(([c,l])=>{const u=Array.from({length:l.size},(f,d)=>`  out[${s+d}] = ${c}[${d}];`).join(`
`);return s+=l.size,u}).join(`
`),a=`fn interleave(${r}) -> array<{TYPE}, {RESULT_LEN}> {
  var out: array<{TYPE}, {RESULT_LEN}>;
${o}
  return out;
}
`;return Qe({module:{name:"interleave",source:a},inputs:n,output:e,outputBuffer:t}),{success:!0}};function m1(n,e){const i=e.filter(([,r])=>!r.isConstant).length+1;if(i>n.maxStorageBuffersPerShaderStage)throw new Error(`interleave() requires ${i} storage buffers, exceeding device limit ${n.maxStorageBuffersPerShaderStage}`);if(i>n.maxBindingsPerBindGroup)throw new Error(`interleave() requires ${i} bindings, exceeding bind group limit ${n.maxBindingsPerBindGroup}`)}const _1=`fn row_length(x: array<{TYPE}, {X_LEN}>) -> array<f32, 1> {
  var sum = 0.0;
  for (var i = 0u; i < {X_LEN}u; i = i + 1u) {
    sum += f32(x[i]) * f32(x[i]);
  }
  return array<f32, 1>(sqrt(sum));
}
`,b1=({inputs:n,output:e,target:t})=>(Qe({module:{name:"row_length",source:_1},inputs:n,output:e,operationType:"float32",outputBuffer:t}),{success:!0}),y1=async({inputs:n,output:e,target:t})=>{const i=Hr(e.type);return Qe({module:{name:"select",source:`// inline expression select
`},inputs:n,output:e,operationType:e.type,outputBuffer:t,expression:r=>{const s=Vs("condition",n.condition,r,i),o=Vs("whenTrue",n.whenTrue,r,i);return`select(${Vs("whenFalse",n.whenFalse,r,i)}, ${o}, ${s} != ${i})`}}),{success:!0}};function Vs(n,e,t,i){return t<e.size?`${n}[${t}]`:e.size===1?`${n}[0]`:i}const js=64,w1=({inputs:n,output:e,target:t})=>{const i=ii(Math.ceil(e.length/js),t.device.limits.maxComputeWorkgroupsPerDimension),r=`@group(0) @binding(0) var<storage, read_write> result: array<i32>;

@compute @workgroup_size(${js}) fn main(
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(local_invocation_id) localId: vec3<u32>
) {
  let rowIndex = ${Wr(i,js)};
  if (rowIndex >= ${e.length}u) {
    return;
  }

  let rowOffset = ${e.offset/e.ValueType.BYTES_PER_ELEMENT}u + rowIndex * ${e.stride/e.ValueType.BYTES_PER_ELEMENT}u;
  result[rowOffset] = ${n.start} + i32(rowIndex) * ${n.step};
}
`,s=new _t(t.device,{source:r,shaderLayout:{bindings:[{name:"result",type:"storage",group:0,location:0}]}});s.setBindings({result:t});const o=t.device.beginComputePass({});return s.dispatch(o,i.x,i.y,i.z),o.end(),t.device.submit(),s.destroy(),{success:!0}},v1=({inputs:n,output:e,target:t})=>{const{columns:i}=n;return Qe({module:{name:"swizzle",source:"// swizzle expression handled inline"},expression:r=>`x[${i[r]}]`,inputs:{x:n.x},output:e,outputBuffer:t}),{success:!0}},x1=Object.freeze(Object.defineProperty({__proto__:null,arithmetic:QT,dot:e1,equalAll:n1,extent:r1,fround:u1,gather:f1,interleave:Id,length:b1,segmentedMap:g1,select:y1,sequence:w1,swizzle:v1},Symbol.toStringTag,{value:"Module"}));class E1{constructor(e,{id:t,isTransitionAttribute:i}){this.packedBuffers={},this.device=e,this.id=t,this.isTransitionAttribute=i,this.device.type==="webgpu"&&ta.add("webgpu",{interleave:Id})}hasGroups(e){return this.device.type==="webgpu"&&Object.values(e).some(t=>!!t.settings.bufferGroup)}finalize(){for(const e of Object.values(this.packedBuffers))e.packed.destroy();this.packedBuffers={}}getBufferLayouts(e,t){const i=this._getPackedGroups(e,t,{requireValues:!1,excludeAttributes:{}});return this._getBufferLayouts(e,i,t)}getBindings(e,t,i,r){const s=this._getPackedGroups(e,i,{requireValues:!0,excludeAttributes:r}),o={},a=new Set;for(const c of s.values()){const l=!this.packedBuffers[c.id]||c.attributes.some(u=>!!t[u.id]);o[c.id]=this._getPackedBuffer(c,l);for(const u of c.attributes)a.add(u.id)}return{bufferLayouts:this._getBufferLayouts(e,s,i).filter(c=>{var l;return!r[c.name]&&!((l=e[c.name])!=null&&l.settings.isIndexed)}),buffers:o,groupedAttributeIds:a}}_getPackedGroups(e,t,{requireValues:i,excludeAttributes:r}){const s=new Map;for(const a of Object.values(e)){const c=a.settings.bufferGroup;if(!c)continue;const l=s.get(c)||[];l.push(a),s.set(c,l)}const o=new Map;for(const[a,c]of s){const l=this._getPackedGroup(a,c,t,i,r);l&&o.set(a,l)}return o}_getPackedGroup(e,t,i,r,s){if(t.length<2)return null;const o=t.map(g=>g.getBufferLayout(i)),a=o[0].stepMode,c=Math.max(1,t[0].numInstances),l=r&&t.every(g=>g.isConstant);for(let g=0;g<t.length;g++){const p=t[g],m=p.getAccessor(),_=m.size*m.bytesPerElement;if(s[p.id]||p.settings.isIndexed||p.settings.noAlloc||p.doublePrecision||this.isTransitionAttribute(p.id)||o[g].stepMode!==a||p.numInstances!==t[0].numInstances||(m.offset||0)!==0||(m.vertexOffset||0)!==0||Re(m)!==_||r&&(p.isConstant?!p.getConstantValue()||p.getConstantValue().byteLength<_:!ArrayBuffer.isView(p.value)||p.value.byteLength<c*_))return null}const u={},f=[];let d=0;for(let g=0;g<t.length;g++){const p=t[g];d=Ru(d),u[p.id]=d;for(const m of o[g].attributes||[])f.push({...m,byteOffset:d+(m.byteOffset||0)});d+=Re(p.getAccessor())}return d=Ru(d),{id:e,attributes:t,byteStride:d,byteOffsets:u,rowCount:c,layout:{name:e,byteStride:l?0:d,stepMode:a,attributes:f}}}_getBufferLayouts(e,t,i){const r=[],s=new Set,o=new Set;for(const a of t.values())for(const c of a.attributes)o.add(c.id);for(const a of Object.values(e)){const c=a.settings.bufferGroup,l=c&&t.get(c);l&&o.has(a.id)?s.has(l.id)||(r.push(l.layout),s.add(l.id)):r.push(a.getBufferLayout(i))}return r}_getPackedBuffer(e,t){const i=JSON.stringify({byteStride:e.layout.byteStride,attributes:e.layout.attributes}),r=this.packedBuffers[e.id];if((!r||r.layoutKey!==i)&&(t=!0),t){r&&(r.packed.destroy(),delete this.packedBuffers[e.id]);const s=this._interleavePackedGroup(e);return this.packedBuffers[e.id]={packed:s,layoutKey:i},s.buffer}if(!r)throw new Error(`Attribute buffer group ${e.id} has no packed buffer`);return r.packed.buffer}_interleavePackedGroup(e){const t=e.attributes.map(r=>this._getInterleaveInput(e,r)),i=MT(...t);return IT(this.device,i),i}_getInterleaveInput(e,t){const i=Re(t.getAccessor()),r=e.byteOffsets[t.id];if(fn(`${e.id}.${t.id} rowByteLength`,i),fn(`${e.id}.${t.id} groupByteOffset`,r),t.isConstant){const c=t.getConstantValue();if(!c)throw new Error(`Attribute group ${e.id} is missing constant value ${t.id}`);return fn(`${e.id}.${t.id} constant byteOffset`,c.byteOffset),new G({id:t.id,type:"uint32",size:i/4,isConstant:!0,value:new Uint32Array(c.buffer,c.byteOffset,i/Uint32Array.BYTES_PER_ELEMENT)})}const s=t.getBuffer(),o=t.byteOffset,a=t.getAccessor().stride||i;if(fn(`${e.id}.${t.id} byteOffset`,o),fn(`${e.id}.${t.id} stride`,a),!s)throw new Error(`Attribute group ${e.id} cannot interleave missing buffer ${t.id}`);return new G({id:t.id,type:"uint32",size:i/4,offset:o,stride:a,length:e.rowCount,buffer:s})}}function Ru(n){return Math.ceil(n/4)*4}function fn(n,e){if(e%4!==0)throw new Error(`Attribute buffer groups require 32-bit alignment: ${n}=${e}`)}function Ws(n){const{source:e,target:t,start:i=0,size:r,getData:s}=n,o=n.end||t.length,a=e.length,c=o-i;if(a>c){t.set(e.subarray(0,c),i);return}if(t.set(e,i),!s)return;let l=a;for(;l<c;){const u=s(l,e);for(let f=0;f<r;f++)t[i+l]=u[f]||0,l++}}function S1({source:n,target:e,size:t,getData:i,sourceStartIndices:r,targetStartIndices:s}){if(!r||!s)return Ws({source:n,target:e,size:t,getData:i}),e;let o=0,a=0;const c=i&&((u,f)=>i(u+a,f)),l=Math.min(r.length,s.length);for(let u=1;u<l;u++){const f=r[u]*t,d=s[u]*t;Ws({source:n.subarray(o,f),target:e,start:a,end:d,size:t,getData:c}),o=f,a=d}return a<e.length&&Ws({source:[],target:e,start:a,size:t,getData:c}),e}function P1(n){const{device:e,settings:t,value:i}=n,r=new _d(e,t);return r.setData({value:i instanceof Float64Array?new Float64Array(0):new Float32Array(0),normalized:t.normalized}),r}function Rd(n){switch(n){case 1:return"float";case 2:return"vec2";case 3:return"vec3";case 4:return"vec4";default:throw new Error(`No defined attribute type for size "${n}"`)}}function Bd(n){switch(n){case 1:return"float32";case 2:return"float32x2";case 3:return"float32x3";case 4:return"float32x4";default:throw new Error("invalid type size")}}function Od(n){n.push(n.shift())}function T1(n,e){const{settings:t,value:i,size:r}=n,s=n.isDoublePrecisionBuffer?2:1;let o=0;const{shaderAttributes:a}=n.settings;if(a)for(const c of Object.values(a))o=Math.max(o,c.vertexOffset??0);return(t.noAlloc?i.length:(e+o)*r)*s}function kd({device:n,source:e,target:t}){return(!t||t.byteLength<e.byteLength)&&(t==null||t.destroy(),t=n.createBuffer({byteLength:e.byteLength,usage:e.usage})),t}function Dd({device:n,buffer:e,attribute:t,fromLength:i,toLength:r,fromStartIndices:s,getData:o=a=>a}){const a=t.isDoublePrecisionBuffer?2:1,c=t.size*a,l=t.byteOffset,u=t.settings.bytesPerElement<4?l/t.settings.bytesPerElement*4:l,f=t.startIndices,d=s&&f,g=t.isConstant;if(!d&&e&&i>=r)return e;const p=t.value instanceof Float64Array?Float32Array:t.value.constructor,m=g?t.value:new p(t.getBuffer().readSyncWebGL(l,r*p.BYTES_PER_ELEMENT).buffer);if(t.settings.normalized&&!g){const y=o;o=(v,x)=>t.normalizeConstant(y(v,x))}const _=g?(y,v)=>o(m,v):(y,v)=>o(m.subarray(y,y+c),v),w=e?new Float32Array(e.readSyncWebGL(u,i*4).buffer):new Float32Array(0),b=new Float32Array(r);return S1({source:w,target:b,sourceStartIndices:s,targetStartIndices:f,size:c,getData:_}),(!e||e.byteLength<b.byteLength+u)&&(e==null||e.destroy(),e=n.createBuffer({byteLength:b.byteLength+u,usage:35050})),e.write(b,u),e}class Fd{constructor({device:e,attribute:t,timeline:i}){this.buffers=[],this.currentLength=0,this.device=e,this.transition=new Vr(i),this.attribute=t,this.attributeInTransition=P1(t),this.currentStartIndices=t.startIndices}get inProgress(){return this.transition.inProgress}start(e,t,i=1/0){this.settings=e,this.currentStartIndices=this.attribute.startIndices,this.currentLength=T1(this.attribute,t),this.transition.start({...e,duration:i})}update(){const e=this.transition.update();return e&&this.onUpdate(),e}setBuffer(e){const{stride:t}=this.attributeInTransition.getAccessor();this.attributeInTransition.setData({buffer:e,normalized:this.attribute.settings.normalized,value:this.attributeInTransition.value,stride:t})}cancel(){this.transition.cancel()}delete(){this.cancel();for(const e of this.buffers)e.destroy();this.buffers.length=0}}class A1 extends Fd{constructor({device:e,attribute:t,timeline:i}){super({device:e,attribute:t,timeline:i}),this.type="interpolation",this.hasUpdated=!1,this.transform=I1(e,t)}start(e,t){const i=this.currentLength,r=this.currentStartIndices;if(super.start(e,t,e.duration),e.duration<=0){this.transition.cancel();return}const{buffers:s,attribute:o}=this;this.hasUpdated&&Od(s),this.hasUpdated=!1,s[0]=Dd({device:this.device,buffer:s[0],attribute:o,fromLength:i,toLength:this.currentLength,fromStartIndices:r,getData:e.enter}),s[1]=kd({device:this.device,source:s[0],target:s[1]}),this.setBuffer(s[1]);const{transform:a}=this,c=a.model;let l=Math.floor(this.currentLength/o.size);Nd(o)&&(l/=2),c.setVertexCount(l),o.isConstant?(c.setAttributes({aFrom:s[0]}),c.setConstantAttributes({aTo:o.value})):c.setAttributes({aFrom:s[0],aTo:o.getBuffer()}),a.transformFeedback.setBuffers({vCurrent:s[1]})}onUpdate(){const{duration:e,easing:t}=this.settings,{time:i}=this.transition;let r=i/e;t&&(r=t(r));const{model:s}=this.transform,o={time:r};s.shaderInputs.setProps({interpolation:o}),this.transform.run({discard:!0}),this.hasUpdated=!0}delete(){super.delete(),this.transform.destroy()}}const L1=`layout(std140) uniform interpolationUniforms {
  float time;
} interpolation;
`,Bu={name:"interpolation",vs:L1,uniformTypes:{time:"f32"}},C1=`#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vCurrent;

void main(void) {
  vCurrent = mix(aFrom, aTo, interpolation.time);
  gl_Position = vec4(0.0);
}
`,M1=`#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aFrom64Low;
in ATTRIBUTE_TYPE aTo;
in ATTRIBUTE_TYPE aTo64Low;
out ATTRIBUTE_TYPE vCurrent;
out ATTRIBUTE_TYPE vCurrent64Low;

vec2 mix_fp64(vec2 a, vec2 b, float x) {
  vec2 range = sub_fp64(b, a);
  return sum_fp64(a, mul_fp64(range, vec2(x, 0.0)));
}

void main(void) {
  for (int i=0; i<ATTRIBUTE_SIZE; i++) {
    vec2 value = mix_fp64(vec2(aFrom[i], aFrom64Low[i]), vec2(aTo[i], aTo64Low[i]), interpolation.time);
    vCurrent[i] = value.x;
    vCurrent64Low[i] = value.y;
  }
  gl_Position = vec4(0.0);
}
`;function Nd(n){return n.isDoublePrecisionBuffer}function I1(n,e){const t=e.size,i=Rd(t),r=Bd(t),s=e.getBufferLayout();return Nd(e)?new Vn(n,{vs:M1,bufferLayout:[{name:"aFrom",byteStride:8*t,attributes:[{attribute:"aFrom",format:r,byteOffset:0},{attribute:"aFrom64Low",format:r,byteOffset:4*t}]},{name:"aTo",byteStride:8*t,attributes:[{attribute:"aTo",format:r,byteOffset:0},{attribute:"aTo64Low",format:r,byteOffset:4*t}]}],modules:[tv,Bu],defines:{ATTRIBUTE_TYPE:i,ATTRIBUTE_SIZE:t},moduleSettings:{},varyings:["vCurrent","vCurrent64Low"],bufferMode:35980,disableWarnings:!0}):new Vn(n,{vs:C1,bufferLayout:[{name:"aFrom",format:r},{name:"aTo",format:s.attributes[0].format}],modules:[Bu],defines:{ATTRIBUTE_TYPE:i},varyings:["vCurrent"],disableWarnings:!0})}class R1 extends Fd{constructor({device:e,attribute:t,timeline:i}){super({device:e,attribute:t,timeline:i}),this.type="spring",this.texture=N1(e),this.framebuffer=$1(e,this.texture),this.transform=F1(e,t)}start(e,t){const i=this.currentLength,r=this.currentStartIndices;super.start(e,t);const{buffers:s,attribute:o}=this;for(let c=0;c<2;c++)s[c]=Dd({device:this.device,buffer:s[c],attribute:o,fromLength:i,toLength:this.currentLength,fromStartIndices:r,getData:e.enter});s[2]=kd({device:this.device,source:s[0],target:s[2]}),this.setBuffer(s[1]);const{model:a}=this.transform;a.setVertexCount(Math.floor(this.currentLength/o.size)),o.isConstant?a.setConstantAttributes({aTo:o.value}):a.setAttributes({aTo:o.getBuffer()})}onUpdate(){const{buffers:e,transform:t,framebuffer:i,transition:r}=this,s=this.settings;t.model.setAttributes({aPrev:e[0],aCur:e[1]}),t.transformFeedback.setBuffers({vNext:e[2]});const o={stiffness:s.stiffness,damping:s.damping};t.model.shaderInputs.setProps({spring:o}),t.run({framebuffer:i,discard:!1,parameters:{viewport:[0,0,1,1]},clearColor:[0,0,0,0]}),Od(e),this.setBuffer(e[1]),this.device.readPixelsToArrayWebGL(i)[0]>0||r.end()}delete(){super.delete(),this.transform.destroy(),this.texture.destroy(),this.framebuffer.destroy()}}const B1=`layout(std140) uniform springUniforms {
  float damping;
  float stiffness;
} spring;
`,O1={name:"spring",vs:B1,uniformTypes:{damping:"f32",stiffness:"f32"}},k1=`#version 300 es
#define SHADER_NAME spring-transition-vertex-shader

#define EPSILON 0.00001

in ATTRIBUTE_TYPE aPrev;
in ATTRIBUTE_TYPE aCur;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vNext;
out float vIsTransitioningFlag;

ATTRIBUTE_TYPE getNextValue(ATTRIBUTE_TYPE cur, ATTRIBUTE_TYPE prev, ATTRIBUTE_TYPE dest) {
  ATTRIBUTE_TYPE velocity = cur - prev;
  ATTRIBUTE_TYPE delta = dest - cur;
  ATTRIBUTE_TYPE force = delta * spring.stiffness;
  ATTRIBUTE_TYPE resistance = velocity * spring.damping;
  return force - resistance + velocity + cur;
}

void main(void) {
  bool isTransitioning = length(aCur - aPrev) > EPSILON || length(aTo - aCur) > EPSILON;
  vIsTransitioningFlag = isTransitioning ? 1.0 : 0.0;

  vNext = getNextValue(aCur, aPrev, aTo);
  gl_Position = vec4(0, 0, 0, 1);
  gl_PointSize = 100.0;
}
`,D1=`#version 300 es
#define SHADER_NAME spring-transition-is-transitioning-fragment-shader

in float vIsTransitioningFlag;

out vec4 fragColor;

void main(void) {
  if (vIsTransitioningFlag == 0.0) {
    discard;
  }
  fragColor = vec4(1.0);
}`;function F1(n,e){const t=Rd(e.size),i=Bd(e.size);return new Vn(n,{vs:k1,fs:D1,bufferLayout:[{name:"aPrev",format:i},{name:"aCur",format:i},{name:"aTo",format:e.getBufferLayout().attributes[0].format}],varyings:["vNext"],modules:[O1],defines:{ATTRIBUTE_TYPE:t},parameters:{depthCompare:"always",blendColorOperation:"max",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"max",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one"}})}function N1(n){return n.createTexture({data:new Uint8Array(4),format:"rgba8unorm",width:1,height:1})}function $1(n,e){return n.createFramebuffer({id:"spring-transition-is-transitioning-framebuffer",width:1,height:1,colorAttachments:[e]})}const U1={interpolation:A1,spring:R1};class z1{constructor(e,{id:t,timeline:i}){if(!e)throw new Error("AttributeTransitionManager is constructed without device");this.id=t,this.device=e,this.timeline=i,this.transitions={},this.needsRedraw=!1,this.numInstances=1}finalize(){for(const e in this.transitions)this._removeTransition(e)}update({attributes:e,transitions:t,numInstances:i}){this.numInstances=i||1;for(const r in e){const s=e[r],o=s.getTransitionSetting(t);o&&this._updateAttribute(r,s,o)}for(const r in this.transitions){const s=e[r];(!s||!s.getTransitionSetting(t))&&this._removeTransition(r)}}hasAttribute(e){const t=this.transitions[e];return t&&t.inProgress}getAttributes(){const e={};for(const t in this.transitions){const i=this.transitions[t];i.inProgress&&(e[t]=i.attributeInTransition)}return e}run(){if(this.numInstances===0)return!1;for(const t in this.transitions)this.transitions[t].update()&&(this.needsRedraw=!0);const e=this.needsRedraw;return this.needsRedraw=!1,e}_removeTransition(e){this.transitions[e].delete(),delete this.transitions[e]}_updateAttribute(e,t,i){const r=this.transitions[e];let s=!r||r.type!==i.type;if(s){r&&this._removeTransition(e);const o=U1[i.type];o?this.transitions[e]=new o({attribute:t,timeline:this.timeline,device:this.device}):(F.error(`unsupported transition type '${i.type}'`)(),s=!1)}(s||t.needsRedraw())&&(this.needsRedraw=!0,this.transitions[e].start(i,this.numInstances))}}const Ou="attributeManager.invalidate",G1="attributeManager.updateStart",V1="attributeManager.updateEnd",j1="attribute.updateStart",W1="attribute.allocate",H1="attribute.updateEnd";class Y1{constructor(e,{id:t="attribute-manager",stats:i,timeline:r}={}){this.mergeBoundsMemoized=Jn(VE),this.id=t,this.device=e,this.attributes={},this.updateTriggers={},this.needsRedraw=!0,this.userData={},this.stats=i,this.attributeTransitionManager=new z1(e,{id:`${t}-transitions`,timeline:r}),this.attributeBufferGroups=e.type==="webgpu"?new E1(e,{id:t,isTransitionAttribute:s=>this.attributeTransitionManager.hasAttribute(s)}):null,Object.seal(this)}finalize(){var e;(e=this.attributeBufferGroups)==null||e.finalize();for(const t in this.attributes)this.attributes[t].delete();this.attributeTransitionManager.finalize()}getNeedsRedraw(e={clearRedrawFlags:!1}){const t=this.needsRedraw;return this.needsRedraw=this.needsRedraw&&!e.clearRedrawFlags,t&&this.id}setNeedsRedraw(){this.needsRedraw=!0}add(e){this._add(e)}addInstanced(e){this._add(e,{stepMode:"instance"})}remove(e){for(const t of e)this.attributes[t]!==void 0&&(this.attributes[t].delete(),delete this.attributes[t])}invalidate(e,t){const i=this._invalidateTrigger(e,t);ie(Ou,this,e,i)}invalidateAll(e){for(const t in this.attributes)this.attributes[t].setNeedsUpdate(t,e);ie(Ou,this,"all")}update({data:e,numInstances:t,startIndices:i=null,transitions:r,props:s={},buffers:o={},context:a={}}){let c=!1;ie(G1,this),this.stats&&this.stats.get("Update Attributes").timeStart();for(const l in this.attributes){const u=this.attributes[l],f=u.settings.accessor;u.startIndices=i,u.numInstances=t,s[l]&&F.removed(`props.${l}`,`data.attributes.${l}`)(),u.setExternalBuffer(o[l])||u.setBinaryValue(typeof f=="string"?o[f]:void 0,e.startIndices)||typeof f=="string"&&!o[f]&&u.setConstantValue(a,s[f])||u.needsUpdate()&&(c=!0,this._updateAttribute({attribute:u,numInstances:t,data:e,props:s,context:a})),this.needsRedraw=this.needsRedraw||u.needsRedraw()}c&&ie(V1,this,t),this.stats&&(this.stats.get("Update Attributes").timeEnd(),c&&this.stats.get("Attributes updated").incrementCount()),this.attributeTransitionManager.update({attributes:this.attributes,numInstances:t,transitions:r})}updateTransition(){const{attributeTransitionManager:e}=this,t=e.run();return this.needsRedraw=this.needsRedraw||t,t}getAttributes(){return{...this.attributes,...this.attributeTransitionManager.getAttributes()}}getBounds(e){const t=e.map(i=>{var r;return(r=this.attributes[i])==null?void 0:r.getBounds()});return this.mergeBoundsMemoized(t)}getChangedAttributes(e={clearChangedFlags:!1}){const{attributes:t,attributeTransitionManager:i}=this,r={...i.getAttributes()};for(const s in t){const o=t[s];o.needsRedraw(e)&&!i.hasAttribute(s)&&(r[s]=o)}return r}getBufferLayouts(e){return this.hasBufferGroups()?this.attributeBufferGroups.getBufferLayouts(this.getAttributes(),e):Object.values(this.getAttributes()).map(t=>t.getBufferLayout(e))}hasBufferGroups(){var e;return!!((e=this.attributeBufferGroups)!=null&&e.hasGroups(this.attributes))}getBufferGroupBindings(e,t,i={}){return this.attributeBufferGroups?this.attributeBufferGroups.getBindings(this.getAttributes(),e,t,i):{bufferLayouts:this.getBufferLayouts(t),buffers:{},groupedAttributeIds:new Set}}_add(e,t){for(const i in e){const r=e[i],s={...r,id:i,size:r.isIndexed&&1||r.size||1,...t};this.attributes[i]=new _d(this.device,s)}this._mapUpdateTriggersToAttributes()}_mapUpdateTriggersToAttributes(){const e={};for(const t in this.attributes)this.attributes[t].getUpdateTriggers().forEach(r=>{e[r]||(e[r]=[]),e[r].push(t)});this.updateTriggers=e}_invalidateTrigger(e,t){const{attributes:i,updateTriggers:r}=this,s=r[e];return s&&s.forEach(o=>{const a=i[o];a&&a.setNeedsUpdate(a.id,t)}),s}_updateAttribute(e){const{attribute:t,numInstances:i}=e;if(ie(j1,t),t.constant){t.setConstantValue(e.context,t.value);return}t.allocate(i)&&ie(W1,t,i),t.updateBuffer(e)&&(this.needsRedraw=!0,ie(H1,t,i))}}class q1 extends Vr{get value(){return this._value}_onUpdate(){const{time:e,settings:{fromValue:t,toValue:i,duration:r,easing:s}}=this,o=s(e/r);this._value=tr(t,i,o)}}const ku=1e-5;function Du(n,e,t,i,r){const s=e-n,a=(t-e)*r,c=-s*i;return a+c+s+e}function X1(n,e,t,i,r){if(Array.isArray(t)){const s=[];for(let o=0;o<t.length;o++)s[o]=Du(n[o],e[o],t[o],i,r);return s}return Du(n,e,t,i,r)}function Fu(n,e){if(Array.isArray(n)){let t=0;for(let i=0;i<n.length;i++){const r=n[i]-e[i];t+=r*r}return Math.sqrt(t)}return Math.abs(n-e)}class Z1 extends Vr{get value(){return this._currValue}_onUpdate(){const{fromValue:e,toValue:t,damping:i,stiffness:r}=this.settings,{_prevValue:s=e,_currValue:o=e}=this;let a=X1(s,o,t,i,r);const c=Fu(a,t),l=Fu(a,o);c<ku&&l<ku&&(a=t,this.end()),this._prevValue=o,this._currValue=a}}const K1={interpolation:q1,spring:Z1};class Q1{constructor(e){this.transitions=new Map,this.timeline=e}get active(){return this.transitions.size>0}add(e,t,i,r){const{transitions:s}=this;if(s.has(e)){const c=s.get(e),{value:l=c.settings.fromValue}=c;t=l,this.remove(e)}if(r=md(r),!r)return;const o=K1[r.type];if(!o){F.error(`unsupported transition type '${r.type}'`)();return}const a=new o(this.timeline);a.start({...r,fromValue:t,toValue:i}),s.set(e,a)}remove(e){const{transitions:t}=this;t.has(e)&&(t.get(e).cancel(),t.delete(e))}update(){const e={};for(const[t,i]of this.transitions)i.update(),e[t]=i.value,i.inProgress||this.remove(t);return e}clear(){for(const e of this.transitions.keys())this.remove(e)}}function J1(n){const e=n[ut];for(const t in e){const i=e[t],{validate:r}=i;if(r&&!r(n[t],i))throw new Error(`Invalid prop ${t}: ${n[t]}`)}}function eA(n,e){const t=$d({newProps:n,oldProps:e,propTypes:n[ut],ignoreProps:{data:null,updateTriggers:null,extensions:null,transitions:null}}),i=nA(n,e);let r=!1;return i||(r=iA(n,e)),{dataChanged:i,propsChanged:t,updateTriggersChanged:r,extensionsChanged:rA(n,e),transitionsChanged:tA(n,e)}}function tA(n,e){if(!n.transitions)return!1;const t={},i=n[ut];let r=!1;for(const s in n.transitions){const o=i[s],a=o&&o.type;(a==="number"||a==="color"||a==="array")&&ia(n[s],e[s],o)&&(t[s]=!0,r=!0)}return r?t:!1}function $d({newProps:n,oldProps:e,ignoreProps:t={},propTypes:i={},triggerName:r="props"}){if(e===n)return!1;if(typeof n!="object"||n===null)return`${r} changed shallowly`;if(typeof e!="object"||e===null)return`${r} changed shallowly`;for(const s of Object.keys(n))if(!(s in t)){if(!(s in e))return`${r}.${s} added`;const o=ia(n[s],e[s],i[s]);if(o)return`${r}.${s} ${o}`}for(const s of Object.keys(e))if(!(s in t)){if(!(s in n))return`${r}.${s} dropped`;if(!Object.hasOwnProperty.call(n,s)){const o=ia(n[s],e[s],i[s]);if(o)return`${r}.${s} ${o}`}}return!1}function ia(n,e,t){let i=t&&t.equal;return i&&!i(n,e,t)||!i&&(i=n&&e&&n.equals,i&&!i.call(n,e))?"changed deeply":!i&&e!==n?"changed shallowly":null}function nA(n,e){if(e===null)return"oldProps is null, initial diff";let t=!1;const{dataComparator:i,_dataDiff:r}=n;return i?i(n.data,e.data)||(t="Data comparator detected a change"):n.data!==e.data&&(t="A new data container was supplied"),t&&r&&(t=r(n.data,e.data)||t),t}function iA(n,e){if(e===null)return{all:!0};if("all"in n.updateTriggers&&Nu(n,e,"all"))return{all:!0};const t={};let i=!1;for(const r in n.updateTriggers)r!=="all"&&Nu(n,e,r)&&(t[r]=!0,i=!0);return i?t:!1}function rA(n,e){if(e===null)return!0;const t=e.extensions,{extensions:i}=n;if(i===t)return!1;if(!t||!i||i.length!==t.length)return!0;for(let r=0;r<i.length;r++)if(!i[r].equals(t[r]))return!0;return!1}function Nu(n,e,t){let i=n.updateTriggers[t];i=i??{};let r=e.updateTriggers[t];return r=r??{},$d({oldProps:r,newProps:i,triggerName:t})}const sA="count(): argument not an object",oA="count(): argument not a container";function aA(n){if(!lA(n))throw new Error(sA);if(typeof n.count=="function")return n.count();if(Number.isFinite(n.size))return n.size;if(Number.isFinite(n.length))return n.length;if(cA(n))return Object.keys(n).length;throw new Error(oA)}function cA(n){return n!==null&&typeof n=="object"&&n.constructor===Object}function lA(n){return n!==null&&typeof n=="object"}function $u(n,e){if(!e)return n;const t={...n,...e};if("defines"in e&&(t.defines={...n.defines,...e.defines}),"modules"in e&&(t.modules=(n.modules||[]).concat(e.modules),e.modules.some(i=>i.name==="project64"))){const i=t.modules.findIndex(r=>r.name==="project32");i>=0&&t.modules.splice(i,1)}if("inject"in e)if(!n.inject)t.inject=e.inject;else{const i={...n.inject};for(const r in e.inject)i[r]=(i[r]||"")+e.inject[r];t.inject=i}return t}const uA={minFilter:"linear",mipmapFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"},ra={};function fA(n,e,t,i){if(t instanceof K)return t;t.constructor&&t.constructor.name!=="Object"&&(t={data:t});let r=null;t.compressed&&(r={minFilter:"linear",mipmapFilter:t.data.length>1?"nearest":"linear"});const{width:s,height:o}=t.data,a=e.createTexture({...t,sampler:{...uA,...r,...i},mipLevels:e.getMipLevelCount(s,o)});return e.type==="webgl"?a.generateMipmapsWebGL():e.type==="webgpu"&&e.generateMipmapsWebGPU(a),ra[a.id]=n,a}function hA(n,e){!e||!(e instanceof K)||ra[e.id]===n&&(e.delete(),delete ra[e.id])}const dA={boolean:{validate(n,e){return!0},equal(n,e,t){return!!n==!!e}},number:{validate(n,e){return Number.isFinite(n)&&(!("max"in e)||n<=e.max)&&(!("min"in e)||n>=e.min)}},color:{validate(n,e){return e.optional&&!n||sa(n)&&(n.length===3||n.length===4)},equal(n,e,t){return se(n,e,1)}},accessor:{validate(n,e){const t=gr(n);return t==="function"||t===gr(e.value)},equal(n,e,t){return typeof e=="function"?!0:se(n,e,1)}},array:{validate(n,e){return e.optional&&!n||sa(n)},equal(n,e,t){const{compare:i}=t,r=Number.isInteger(i)?i:i?1:0;return i?se(n,e,r):n===e}},object:{equal(n,e,t){if(t.ignore)return!0;const{compare:i}=t,r=Number.isInteger(i)?i:i?1:0;return i?se(n,e,r):n===e}},function:{validate(n,e){return e.optional&&!n||typeof n=="function"},equal(n,e,t){return!t.compare&&t.ignore!==!1||n===e}},data:{transform:(n,e,t)=>{if(!n)return n;const{dataTransform:i}=t.props;return i?i(n):typeof n.shape=="string"&&n.shape.endsWith("-table")&&Array.isArray(n.data)?n.data:n}},image:{transform:(n,e,t)=>{const i=t.context;return!i||!i.device?null:fA(t.id,i.device,n,{...e.parameters,...t.props.textureParameters})},release:(n,e,t)=>{hA(t.id,n)}}};function gA(n){const e={},t={},i={};for(const[r,s]of Object.entries(n)){const o=s==null?void 0:s.deprecatedFor;if(o)i[r]=Array.isArray(o)?o:[o];else{const a=pA(r,s);e[r]=a,t[r]=a.value}}return{propTypes:e,defaultProps:t,deprecatedProps:i}}function pA(n,e){switch(gr(e)){case"object":return hn(n,e);case"array":return hn(n,{type:"array",value:e,compare:!1});case"boolean":return hn(n,{type:"boolean",value:e});case"number":return hn(n,{type:"number",value:e});case"function":return hn(n,{type:"function",value:e,compare:!0});default:return{name:n,type:"unknown",value:e}}}function hn(n,e){return"type"in e?{name:n,...dA[e.type],...e}:"value"in e?{name:n,type:gr(e.value),...e}:{name:n,type:"object",value:e}}function sa(n){return Array.isArray(n)||ArrayBuffer.isView(n)}function gr(n){return sa(n)?"array":n===null?"null":typeof n}function mA(n,e){let t;for(let s=e.length-1;s>=0;s--){const o=e[s];"extensions"in o&&(t=o.extensions)}const i=oa(n.constructor,t),r=Object.create(i);r[ur]=n,r[bt]={},r[He]={};for(let s=0;s<e.length;++s){const o=e[s];for(const a in o)r[a]=o[a]}return Object.freeze(r),r}const _A="_mergedDefaultProps";function oa(n,e){if(!(n instanceof Yr.constructor))return{};let t=_A;if(e)for(const r of e){const s=r.constructor;s&&(t+=`:${s.extensionName||s.name}`)}const i=Ud(n,t);return i||(n[t]=bA(n,e||[]))}function bA(n,e){if(!n.prototype)return null;const i=Object.getPrototypeOf(n),r=oa(i),s=Ud(n,"defaultProps")||{},o=gA(s),a=Object.assign(Object.create(null),r,o.defaultProps),c=Object.assign(Object.create(null),r==null?void 0:r[ut],o.propTypes),l=Object.assign(Object.create(null),r==null?void 0:r[As],o.deprecatedProps);for(const u of e){const f=oa(u.constructor);f&&(Object.assign(a,f),Object.assign(c,f[ut]),Object.assign(l,f[As]))}return yA(a,n),vA(a,c),wA(a,l),a[ut]=c,a[As]=l,e.length===0&&!ac(n,"_propTypes")&&(n._propTypes=c),a}function yA(n,e){const t=EA(e);Object.defineProperties(n,{id:{writable:!0,value:t}})}function wA(n,e){for(const t in e)Object.defineProperty(n,t,{enumerable:!1,set(i){const r=`${this.id}: ${t}`;for(const s of e[t])ac(this,s)||(this[s]=i);F.deprecated(r,e[t].join("/"))()}})}function vA(n,e){const t={},i={};for(const r in e){const s=e[r],{name:o,value:a}=s;s.async&&(t[o]=a,i[o]=xA(o))}n[Ut]=t,n[bt]={},Object.defineProperties(n,i)}function xA(n){return{enumerable:!0,set(e){typeof e=="string"||e instanceof Promise||pd(e)?this[bt][n]=e:this[He][n]=e},get(){if(this[He]){if(n in this[He])return this[He][n]||this[Ut][n];if(n in this[bt]){const e=this[ur]&&this[ur].internalState;if(e&&e.hasAsyncProp(n))return e.getAsyncProp(n)||this[Ut][n]}}return this[Ut][n]}}}function ac(n,e){return Object.prototype.hasOwnProperty.call(n,e)}function Ud(n,e){return ac(n,e)&&n[e]}function EA(n){const e=n.componentName;return e||F.warn(`${n.name}.componentName not specified`)(),e||n.name}let SA=0;class Yr{constructor(...e){this.props=mA(this,e),this.id=this.props.id,this.count=SA++}clone(e){const{props:t}=this,i={};for(const r in t[Ut])r in t[He]?i[r]=t[He][r]:r in t[bt]&&(i[r]=t[bt][r]);return new this.constructor({...t,...i,...e})}}Yr.componentName="Component";Yr.defaultProps={};const PA=Object.freeze({});class TA{constructor(e){this.component=e,this.asyncProps={},this.onAsyncPropUpdated=()=>{},this.oldProps=null,this.oldAsyncProps=null}finalize(){for(const e in this.asyncProps){const t=this.asyncProps[e];t&&t.type&&t.type.release&&t.type.release(t.resolvedValue,t.type,this.component)}this.asyncProps={},this.component=null,this.resetOldProps()}getOldProps(){return this.oldAsyncProps||this.oldProps||PA}resetOldProps(){this.oldAsyncProps=null,this.oldProps=this.component?this.component.props:null}hasAsyncProp(e){return e in this.asyncProps}getAsyncProp(e){const t=this.asyncProps[e];return t&&t.resolvedValue}isAsyncPropLoading(e){if(e){const t=this.asyncProps[e];return!!(t&&t.pendingLoadCount>0&&t.pendingLoadCount!==t.resolvedLoadCount)}for(const t in this.asyncProps)if(this.isAsyncPropLoading(t))return!0;return!1}reloadAsyncProp(e,t){this._watchPromise(e,Promise.resolve(t))}setAsyncProps(e){this.component=e[ur]||this.component;const t=e[He]||{},i=e[bt]||e,r=e[Ut]||{};for(const s in t){const o=t[s];this._createAsyncPropData(s,r[s]),this._updateAsyncProp(s,o),t[s]=this.getAsyncProp(s)}for(const s in i){const o=i[s];this._createAsyncPropData(s,r[s]),this._updateAsyncProp(s,o)}}_fetch(e,t){return null}_onResolve(e,t){}_onError(e,t){}_updateAsyncProp(e,t){if(this._didAsyncInputValueChange(e,t)){if(typeof t=="string"&&(t=this._fetch(e,t)),t instanceof Promise){this._watchPromise(e,t);return}if(pd(t)){this._resolveAsyncIterable(e,t);return}this._setPropValue(e,t)}}_freezeAsyncOldProps(){if(!this.oldAsyncProps&&this.oldProps){this.oldAsyncProps=Object.create(this.oldProps);for(const e in this.asyncProps)Object.defineProperty(this.oldAsyncProps,e,{enumerable:!0,value:this.oldProps[e]})}}_didAsyncInputValueChange(e,t){const i=this.asyncProps[e];return t===i.resolvedValue||t===i.lastValue?!1:(i.lastValue=t,!0)}_setPropValue(e,t){this._freezeAsyncOldProps();const i=this.asyncProps[e];i&&(t=this._postProcessValue(i,t),i.resolvedValue=t,i.pendingLoadCount++,i.resolvedLoadCount=i.pendingLoadCount)}_setAsyncPropValue(e,t,i){const r=this.asyncProps[e];r&&i>=r.resolvedLoadCount&&t!==void 0&&(this._freezeAsyncOldProps(),r.resolvedValue=t,r.resolvedLoadCount=i,this.onAsyncPropUpdated(e,t))}_watchPromise(e,t){const i=this.asyncProps[e];if(i){i.pendingLoadCount++;const r=i.pendingLoadCount;t.then(s=>{this.component&&(r<i.resolvedLoadCount||(s=this._postProcessValue(i,s),this._setAsyncPropValue(e,s,r),this._onResolve(e,s)))}).catch(s=>{this._onError(e,s)})}}async _resolveAsyncIterable(e,t){if(e!=="data"){this._setPropValue(e,t);return}const i=this.asyncProps[e];if(!i)return;i.pendingLoadCount++;const r=i.pendingLoadCount;let s=[],o=0;for await(const a of t){if(!this.component)return;const{dataTransform:c}=this.component.props;c?s=c(a,s):s=s.concat(a),Object.defineProperty(s,"__diff",{enumerable:!1,value:[{startRow:o,endRow:s.length}]}),o=s.length,this._setAsyncPropValue(e,s,r)}this._onResolve(e,s)}_postProcessValue(e,t){const i=e.type;return i&&this.component&&(i.release&&i.release(e.resolvedValue,i,this.component),i.transform)?i.transform(t,i,this.component):t}_createAsyncPropData(e,t){if(!this.asyncProps[e]){const r=this.component&&this.component.props[ut];this.asyncProps[e]={type:r&&r[e],lastValue:null,resolvedValue:t,pendingLoadCount:0,resolvedLoadCount:0}}}}class AA extends TA{constructor({attributeManager:e,layer:t}){super(t),this.attributeManager=e,this.needsRedraw=!0,this.needsUpdate=!0,this.subLayers=null,this.usesPickingColorCache=!1,this.disabledPickingIndices=[]}get layer(){return this.component}_fetch(e,t){const i=this.layer,r=i==null?void 0:i.props.fetch;return r?r(t,{propName:e,layer:i}):super._fetch(e,t)}_onResolve(e,t){const i=this.layer;if(i){const r=i.props.onDataLoad;e==="data"&&r&&r(t,{propName:e,layer:i})}}_onError(e,t){const i=this.layer;i&&i.raiseError(t,`loading ${e} of ${this.layer}`)}}const LA="layer.changeFlag",CA="layer.initialize",MA="layer.update",IA="layer.finalize",RA="layer.matched",Uu=2**24-1,BA=Object.freeze([]),OA=Jn(({oldViewport:n,viewport:e})=>n.equals(e));let fe=new Uint8ClampedArray(0);function zu(n){return n.rowIndexes||n.pickingColors||n.instancePickingColors}function Hs(n){return n.rowIndexes}function Ys(n){return n.pickingColors||n.instancePickingColors}const kA={data:{type:"data",value:BA,async:!0},dataComparator:{type:"function",value:null,optional:!0},_dataDiff:{type:"function",value:n=>n&&n.__diff,optional:!0},dataTransform:{type:"function",value:null,optional:!0},onDataLoad:{type:"function",value:null,optional:!0},onError:{type:"function",value:null,optional:!0},fetch:{type:"function",value:(n,{propName:e,layer:t,loaders:i,loadOptions:r,signal:s})=>{var c;const{resourceManager:o}=t.context;r=r||t.getLoadOptions(),i=i||t.props.loaders,s&&(r={...r,core:{...r==null?void 0:r.core,fetch:{...(c=r==null?void 0:r.core)==null?void 0:c.fetch,signal:s}}});let a=o.contains(n);return!a&&!r&&(o.add({resourceId:n,data:ro(n,i),persistent:!1}),a=!0),a?o.subscribe({resourceId:n,onChange:l=>{var u;return(u=t.internalState)==null?void 0:u.reloadAsyncProp(e,l)},consumerId:t.id,requestId:e}):ro(n,i,r)}},updateTriggers:{},visible:!0,pickable:!1,opacity:{type:"number",min:0,max:1,value:1},operation:"draw",onHover:{type:"function",value:null,optional:!0},onClick:{type:"function",value:null,optional:!0},onDragStart:{type:"function",value:null,optional:!0},onDrag:{type:"function",value:null,optional:!0},onDragEnd:{type:"function",value:null,optional:!0},coordinateSystem:"default",coordinateOrigin:{type:"array",value:[0,0,0],compare:!0},modelMatrix:{type:"array",value:null,compare:!0,optional:!0},wrapLongitude:!1,positionFormat:"XYZ",colorFormat:"RGBA",parameters:{type:"object",value:{},optional:!0,compare:2},loadOptions:{type:"object",value:null,optional:!0,ignore:!0},transitions:null,extensions:[],loaders:{type:"array",value:[],optional:!0,ignore:!0},getPolygonOffset:{type:"function",value:({layerIndex:n})=>[0,-n*100]},highlightedObjectIndex:null,autoHighlight:!1,highlightColor:{type:"accessor",value:[0,0,128,128]}};class cc extends Yr{constructor(){super(...arguments),this.internalState=null,this.lifecycle=Rt.NO_STATE,this.parent=null}static get componentName(){return Object.prototype.hasOwnProperty.call(this,"layerName")?this.layerName:""}get root(){let e=this;for(;e.parent;)e=e.parent;return e}toString(){return`${this.constructor.layerName||this.constructor.name}({id: '${this.props.id}'})`}project(e){U(this.internalState);const t=this.internalState.viewport||this.context.viewport,i=Ya(e,{viewport:t,modelMatrix:this.props.modelMatrix,coordinateOrigin:this.props.coordinateOrigin,coordinateSystem:this.props.coordinateSystem}),[r,s,o]=Wa(i,t.pixelProjectionMatrix);return e.length===2?[r,s]:[r,s,o]}unproject(e){return U(this.internalState),(this.internalState.viewport||this.context.viewport).unproject(e)}projectPosition(e,t){U(this.internalState);const i=this.internalState.viewport||this.context.viewport;return XE(e,{viewport:i,modelMatrix:this.props.modelMatrix,coordinateOrigin:this.props.coordinateOrigin,coordinateSystem:this.props.coordinateSystem,...t})}get isComposite(){return!1}get isDrawable(){return!0}setState(e){this.setChangeFlags({stateChanged:!0}),Object.assign(this.state,e),this.setNeedsRedraw()}setNeedsRedraw(){this.internalState&&(this.internalState.needsRedraw=!0)}setNeedsUpdate(){this.internalState&&(this.context.layerManager.setNeedsUpdate(String(this)),this.internalState.needsUpdate=!0)}get isLoaded(){return this.internalState?!this.internalState.isAsyncPropLoading():!1}get wrapLongitude(){return this.props.wrapLongitude}isPickable(){return this.props.pickable&&this.props.visible}getModels(){const e=this.state;return e&&(e.models||e.model&&[e.model])||[]}setShaderModuleProps(...e){for(const t of this.getModels())t.shaderInputs.setProps(...e)}getAttributeManager(){return this.internalState&&this.internalState.attributeManager}getCurrentLayer(){return this.internalState&&this.internalState.layer}getLoadOptions(){return this.props.loadOptions}use64bitPositions(){const{coordinateSystem:e}=this.props;return e==="default"||e==="lnglat"||e==="cartesian"}onHover(e,t){return this.props.onHover&&this.props.onHover(e,t)||!1}onClick(e,t){return this.props.onClick&&this.props.onClick(e,t)||!1}nullPickingColor(){return[0,0,0]}encodePickingColor(e,t=[]){return t[0]=e+1&255,t[1]=e+1>>8&255,t[2]=e+1>>8>>8&255,t}decodePickingColor(e){U(e instanceof Uint8Array);const[t,i,r]=e;return t+i*256+r*65536-1}getNumInstances(){return Number.isFinite(this.props.numInstances)?this.props.numInstances:this.state&&this.state.numInstances!==void 0?this.state.numInstances:aA(this.props.data)}getStartIndices(){return this.props.startIndices?this.props.startIndices:this.state&&this.state.startIndices?this.state.startIndices:null}getBounds(){var e;return(e=this.getAttributeManager())==null?void 0:e.getBounds(["positions","instancePositions"])}getShaders(e){e=$u(e,{disableWarnings:!0,modules:this.context.defaultShaderModules});for(const t of this.props.extensions)e=$u(e,t.getShaders.call(this,t));return e}shouldUpdateState(e){return e.changeFlags.propsOrDataChanged}updateState(e){const t=this.getAttributeManager(),{dataChanged:i}=e.changeFlags;if(i&&t)if(Array.isArray(i))for(const r of i)t.invalidateAll(r);else t.invalidateAll();if(t){const{props:r}=e,s=this.internalState.hasPickingBuffer,o=Number.isInteger(r.highlightedObjectIndex)||!!r.pickable||r.extensions.some(a=>a.getNeedsPickingBuffer.call(this,a));if(s!==o){this.internalState.hasPickingBuffer=o;const a=zu(t.attributes);a&&(o&&a.constant&&(a.constant=!1,t.invalidate(a.id)),!a.value&&!o&&(a.constant=!0,a.value=Hs(t.attributes)?[cr]:[0,0,0]))}}}finalizeState(e){for(const i of this.getModels())i.destroy();const t=this.getAttributeManager();t&&t.finalize(),this.context&&this.context.resourceManager.unsubscribe({consumerId:this.id}),this.internalState&&(this.internalState.uniformTransitions.clear(),this.internalState.finalize())}draw(e){for(const t of this.getModels())t.draw(e.renderPass)}getPickingInfo({info:e,mode:t,sourceLayer:i}){const{index:r}=e;return r>=0&&Array.isArray(this.props.data)&&(e.object=this.props.data[r]),e}raiseError(e,t){var i,r,s,o;t&&(e=new Error(`${t}: ${e.message}`,{cause:e})),(r=(i=this.props).onError)!=null&&r.call(i,e)||(o=(s=this.context)==null?void 0:s.onError)==null||o.call(s,e,this)}getNeedsRedraw(e={clearRedrawFlags:!1}){return this._getNeedsRedraw(e)}needsUpdate(){return this.internalState?this.internalState.needsUpdate||this.hasUniformTransition()||this.shouldUpdateState(this._getUpdateParams()):!1}hasUniformTransition(){var e;return((e=this.internalState)==null?void 0:e.uniformTransitions.active)||!1}activateViewport(e){if(!this.internalState)return;const t=this.internalState.viewport;this.internalState.viewport=e,(!t||!OA({oldViewport:t,viewport:e}))&&(this.setChangeFlags({viewportChanged:!0}),this.isComposite?this.needsUpdate()&&this.setNeedsUpdate():this._update())}invalidateAttribute(e="all"){const t=this.getAttributeManager();t&&(e==="all"?t.invalidateAll():t.invalidate(e))}updateAttributes(e){let t=!1;for(const i in e)e[i].layoutChanged()&&(t=!0);for(const i of this.getModels())this._setModelAttributes(i,e,t)}_updateAttributes(){const e=this.getAttributeManager();if(!e)return;const t=this.props,i=this.getNumInstances(),r=this.getStartIndices();e.update({data:t.data,numInstances:i,startIndices:r,props:t,transitions:t.transitions,buffers:t.data.attributes,context:this});const s=e.getChangedAttributes({clearChangedFlags:!0});this.updateAttributes(s)}_updateAttributeTransition(){const e=this.getAttributeManager();e&&e.updateTransition()}_updateUniformTransition(){const{uniformTransitions:e}=this.internalState;if(e.active){const t=e.update(),i=Object.create(this.props);for(const r in t)Object.defineProperty(i,r,{value:t[r]});return i}return this.props}calculateInstancePickingColors(e,{numInstances:t}){if(e.constant)return;const i=Math.floor(fe.length/4);this.internalState.usesPickingColorCache=!0;const r=t>0&&fe[0]===0;if(i<t||r){t>Uu&&F.warn("Layer has too many data objects. Picking might not be able to distinguish all objects.")(),fe=$n.allocate(fe,t,{size:4,copy:!0,maxCount:Math.max(t,Uu)});const s=Math.floor(fe.length/4),o=[0,0,0],a=r?0:i;for(let c=a;c<s;c++)this.encodePickingColor(c,o),fe[c*4+0]=o[0],fe[c*4+1]=o[1],fe[c*4+2]=o[2],fe[c*4+3]=0}e.value=fe.subarray(0,t*4)}_setModelAttributes(e,t,i=!1){var c;if(!Object.keys(t).length)return;const r=this.getAttributeManager();if(r!=null&&r.hasBufferGroups()){this._setGroupedModelAttributes(e,r,t);return}if(i){const l=this.getAttributeManager();e.setBufferLayout(l.getBufferLayouts(e)),t=l.getAttributes()}const s=((c=e.userData)==null?void 0:c.excludeAttributes)||{},o={},a={};for(const l in t){if(s[l])continue;const u=t[l].getValue();for(const f in u){const d=u[f];d instanceof k?t[l].settings.isIndexed?e.setIndexBuffer(d):o[f]=d:d&&(a[f]=d)}}e.setAttributes(o),e.setConstantAttributes(a)}_setGroupedModelAttributes(e,t,i){var l;const r=((l=e.userData)==null?void 0:l.excludeAttributes)||{},s=t.getBufferGroupBindings(i,e,r);e.setBufferLayout(s.bufferLayouts);const o={...s.buffers},a={},c=t.getAttributes();for(const u in c){if(r[u]||s.groupedAttributeIds.has(u))continue;const f=c[u],d=f.getValue();for(const g in d){const p=d[g];p instanceof k?f.settings.isIndexed?e.setIndexBuffer(p):o[g]=p:p&&(a[g]=p)}}e.setAttributes(o),e.setConstantAttributes(a)}disablePickingIndex(e){const t=this.props.data;if(!("attributes"in t)){this._disablePickingIndex(e);return}const i=this.getAttributeManager().attributes,r=Hs(i),s=Ys(i),o=r&&t.attributes&&t.attributes[r.id];if(o&&o.value){const c=o.value;for(let l=0;l<t.length;l++){const u=r.getVertexOffset(l);c[u]===e&&this._disablePickingIndex(l)}return}const a=s&&t.attributes&&t.attributes[s.id];if(a&&a.value){const c=a.value,l=this.encodePickingColor(e);for(let u=0;u<t.length;u++){const f=s.getVertexOffset(u);c[f]===l[0]&&c[f+1]===l[1]&&c[f+2]===l[2]&&this._disablePickingIndex(u)}}else this._disablePickingIndex(e)}_disablePickingIndex(e){const t=this.getAttributeManager().attributes,i=Hs(t);if(i){const a=i.getVertexOffset(e),c=i.getVertexOffset(e+1),l=new Uint32Array(c-a);l.fill(cr),i.buffer.write(l,a*l.BYTES_PER_ELEMENT);return}const r=Ys(t);if(!r){this.internalState&&mE(this.internalState.disabledPickingIndices,e);return}const s=r.getVertexOffset(e),o=r.getVertexOffset(e+1);r.buffer.write(new Uint8Array(o-s),s)}restorePickingColors(){const e=this.getAttributeManager().attributes,t=zu(e);if(!t){this.internalState&&(this.internalState.disabledPickingIndices.length=0);return}const i=Ys(e);this.internalState.usesPickingColorCache&&i&&i.value.buffer!==fe.buffer&&(i.value=fe.subarray(0,i.value.length)),t.updateSubBuffer({startOffset:0})}_initialize(){U(!this.internalState),ie(CA,this);const e=this._getAttributeManager();this.internalState=new AA({attributeManager:e,layer:this}),this._clearChangeFlags(),this.state={},Object.defineProperty(this.state,"attributeManager",{get:()=>(F.deprecated("layer.state.attributeManager","layer.getAttributeManager()")(),e)}),this.internalState.uniformTransitions=new Q1(this.context.timeline),this.internalState.onAsyncPropUpdated=this._onAsyncPropUpdated.bind(this),this.internalState.setAsyncProps(this.props),this.initializeState(this.context);for(const t of this.props.extensions)t.initializeState.call(this,this.context,t);this.setChangeFlags({dataChanged:"init",propsChanged:"init",viewportChanged:!0,extensionsChanged:!0}),this._update()}_transferState(e){ie(RA,this,this===e);const{state:t,internalState:i}=e;this!==e&&(this.internalState=i,this.state=t,this.internalState.setAsyncProps(this.props),this._diffProps(this.props,this.internalState.getOldProps()))}_update(){const e=this.needsUpdate();if(ie(MA,this,e),!e)return;this.context.stats.get("Layer updates").incrementCount();const t=this.props,i=this.context,r=this.internalState,s=i.viewport,o=this._updateUniformTransition();r.propsInTransition=o,i.viewport=r.viewport||s,this.props=o;try{const a=this._getUpdateParams(),c=this.getModels();if(i.device)this.updateState(a);else try{this.updateState(a)}catch{}for(const u of this.props.extensions)u.updateState.call(this,a,u);this.setNeedsRedraw(),this._updateAttributes();const l=this.getModels()[0]!==c[0];this._postUpdate(a,l)}finally{i.viewport=s,this.props=t,this._clearChangeFlags(),r.needsUpdate=!1,r.resetOldProps()}}_finalize(){ie(IA,this),this.finalizeState(this.context);for(const e of this.props.extensions)e.finalizeState.call(this,this.context,e)}_drawLayer({renderPass:e,shaderModuleProps:t=null,uniforms:i={},parameters:r={}}){this._updateAttributeTransition();const s=this.props,o=this.context;this.props=this.internalState.propsInTransition||s;try{t&&this.setShaderModuleProps(t);const{getPolygonOffset:a}=this.props,c=a&&a(i)||[0,0];o.device instanceof dt&&o.device.setParametersWebGL({polygonOffset:c});const l=o.device instanceof dt?null:DA(r);if(FA(this.getModels(),e,r,l),o.device instanceof dt)o.device.withParametersWebGL(r,()=>{const u={renderPass:e,shaderModuleProps:t,uniforms:i,parameters:r,context:o};for(const f of this.props.extensions)f.draw.call(this,u,f);this.draw(u)});else{l!=null&&l.renderPassParameters&&e.setParameters(l.renderPassParameters);const u={renderPass:e,shaderModuleProps:t,uniforms:i,parameters:r,context:o};for(const f of this.props.extensions)f.draw.call(this,u,f);this.draw(u)}}finally{this.props=s}}getChangeFlags(){var e;return(e=this.internalState)==null?void 0:e.changeFlags}setChangeFlags(e){if(!this.internalState)return;const{changeFlags:t}=this.internalState;for(const r in e)if(e[r]){let s=!1;switch(r){case"dataChanged":const o=e[r],a=t[r];o&&Array.isArray(a)&&(t.dataChanged=Array.isArray(o)?a.concat(o):o,s=!0);default:t[r]||(t[r]=e[r],s=!0)}s&&ie(LA,this,r,e)}const i=!!(t.dataChanged||t.updateTriggersChanged||t.propsChanged||t.extensionsChanged);t.propsOrDataChanged=i,t.somethingChanged=i||t.viewportChanged||t.stateChanged}_clearChangeFlags(){this.internalState.changeFlags={dataChanged:!1,propsChanged:!1,updateTriggersChanged:!1,viewportChanged:!1,stateChanged:!1,extensionsChanged:!1,propsOrDataChanged:!1,somethingChanged:!1}}_diffProps(e,t){var r;const i=eA(e,t);if(i.updateTriggersChanged)for(const s in i.updateTriggersChanged)i.updateTriggersChanged[s]&&this.invalidateAttribute(s);if(i.transitionsChanged)for(const s in i.transitionsChanged)this.internalState.uniformTransitions.add(s,t[s],e[s],(r=e.transitions)==null?void 0:r[s]);return this.setChangeFlags(i)}validateProps(){J1(this.props)}updateAutoHighlight(e){this.props.autoHighlight&&!Number.isInteger(this.props.highlightedObjectIndex)&&this._updateAutoHighlight(e)}_updateAutoHighlight(e){const t={highlightedObjectColor:e.picked?e.color:null},{highlightColor:i}=this.props;e.picked&&typeof i=="function"&&(t.highlightColor=i(e)),this.setShaderModuleProps({picking:t}),this.setNeedsRedraw()}_getAttributeManager(){const e=this.context;return new Y1(e.device,{id:this.props.id,stats:e.stats,timeline:e.timeline})}_postUpdate(e,t){const{props:i,oldProps:r}=e,s=this.state.model;s!=null&&s.isInstanced&&s.setInstanceCount(this.getNumInstances());const{autoHighlight:o,highlightedObjectIndex:a,highlightColor:c}=i;if(t||r.autoHighlight!==o||r.highlightedObjectIndex!==a||r.highlightColor!==c){const l={};Array.isArray(c)&&(l.highlightColor=c),(t||r.autoHighlight!==o||a!==r.highlightedObjectIndex)&&(l.highlightedObjectColor=Number.isFinite(a)&&a>=0?this.encodePickingColor(a):null),this.setShaderModuleProps({picking:l})}}_getUpdateParams(){return{props:this.props,oldProps:this.internalState.getOldProps(),context:this.context,changeFlags:this.internalState.changeFlags}}_getNeedsRedraw(e){if(!this.internalState)return!1;let t=!1;t=t||this.internalState.needsRedraw&&this.id;const i=this.getAttributeManager(),r=i?i.getNeedsRedraw(e):!1;if(t=t||r,t)for(const s of this.props.extensions)s.onNeedsRedraw.call(this,s);return this.internalState.needsRedraw=this.internalState.needsRedraw&&!e.clearRedrawFlags,t}_onAsyncPropUpdated(){this._diffProps(this.props,this.internalState.getOldProps()),this.setNeedsUpdate()}}cc.defaultProps=kA;cc.layerName="Layer";function DA(n){const{blendConstant:e,...t}=n;return e?{pipelineParameters:t,renderPassParameters:{blendConstant:e}}:{pipelineParameters:t}}function FA(n,e,t,i){for(const r of n)r.device.type==="webgpu"?(NA(r,e),r.setParameters({...r.parameters,...i==null?void 0:i.pipelineParameters})):r.setParameters(t)}function NA(n,e){var o,a;const t=e.props.framebuffer||(e.framebuffer??null);if(!t)return;const i=t.colorAttachments.map(c=>{var l;return((l=c==null?void 0:c.texture)==null?void 0:l.format)??null}),r=(a=(o=t.depthStencilAttachment)==null?void 0:o.texture)==null?void 0:a.format,s=n;(!$A(s.props.colorAttachmentFormats,i)||s.props.depthStencilAttachmentFormat!==r)&&(s.props.colorAttachmentFormats=i,s.props.depthStencilAttachmentFormat=r,s._setPipelineNeedsUpdate("attachment formats"))}function $A(n,e){if(n===e)return!0;if(!n||!e||n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0}const Ct=Math.PI/180,Gu=180/Math.PI,Di=6370972,Ye=256,Vu=.75,UA=.35,zA=1.15;function GA(){const n=Ye/Di,e=Math.PI/180*Ye;return{unitsPerMeter:[n,n,n],unitsPerMeter2:[0,0,0],metersPerUnit:[1/n,1/n,1/n],unitsPerDegree:[e,e,n],unitsPerDegree2:[0,0,0],degreesPerUnit:[1/e,1/e,1/n]}}class lc extends nn{constructor(e={}){const{longitude:t=0,bearing:i=0,pitch:r=0,zoom:s=0,nearZMultiplier:o=.5,farZMultiplier:a=1,resolution:c=10}=e;let{latitude:l=0,height:u,altitude:f=1.5,fovy:d}=e;l=Math.max(Math.min(l,90),-90),u=u||1,d?f=ja(d):d=Nn(f);const g=Math.max(Math.min(l,Ie),-Ie),p=Math.pow(2,s-J(g)),m=r*Ct,_=e.nearZ??o,w=e.farZ??(f+Ye*2*p/u/Math.max(Math.cos(m),.1))*a,b=new xe().lookAt({eye:[0,-f,0],up:[0,0,1]}).rotateX(-m).rotateY(-i*Ct).rotateX(l*Ct).rotateZ(-t*Ct).scale(p/u);super({...e,height:u,viewMatrix:b,longitude:t,latitude:l,zoom:s,distanceScales:GA(),fovy:d,focalDistance:f,near:_,far:w}),this.scale=p,this.latitude=l,this.longitude=t,this.bearing=i,this.pitch=r,this.fovy=d,this.resolution=c}get projectionMode(){return re.GLOBE}getDistanceScales(){return this.distanceScales}getBounds(e={}){const t={targetZ:e.z||0},i=this.unproject([0,this.height/2],t),r=this.unproject([this.width/2,0],t),s=this.unproject([this.width,this.height/2],t),o=this.unproject([this.width/2,this.height],t);return s[0]<this.longitude&&(s[0]+=360),i[0]>this.longitude&&(i[0]-=360),[Math.min(i[0],s[0],r[0],o[0]),Math.min(i[1],s[1],r[1],o[1]),Math.max(i[0],s[0],r[0],o[0]),Math.max(i[1],s[1],r[1],o[1])]}_getRayToGlobe(e,{topLeft:t=!0,targetZ:i}={}){const[r,s]=e,o=t?s:this.height-s,{pixelUnprojectionMatrix:a}=this,c=qs(a,[r,o,-1,1]),l=qs(a,[r,o,1,1]),u=((i||0)/Di+1)*Ye,f=hs(dh([],c,l)),d=hs(c),g=hs(l),m=4*((4*d*g-(f-d-g)**2)/16)/f;return{rayStartPosition:c,rayEndPosition:l,radius:u,rayLengthSquared:f,rayStartDistanceSquared:d,distanceToCenterSquared:m}}_getRayDistanceToGlobeCenterRatio(e,t){const{distanceToCenterSquared:i,radius:r}=this._getRayToGlobe(e,t);return Math.sqrt(Math.max(0,i))/r}getZoomAnchorStrength(e){const t=this._getRayDistanceToGlobeCenterRatio(e);return t>zA?0:1-Math.max(0,Math.min(1,(t-Vu)/(1-Vu)))*(1-UA)}unproject(e,{topLeft:t=!0,targetZ:i}={}){const[r,s,o]=e,a=t?s:this.height-s,{pixelUnprojectionMatrix:c}=this;let l;if(Number.isFinite(o))l=qs(c,[r,a,o,1]);else{const{rayStartPosition:g,rayEndPosition:p,radius:m,rayLengthSquared:_,rayStartDistanceSquared:w,distanceToCenterSquared:b}=this._getRayToGlobe(e,{topLeft:t,targetZ:i}),y=Math.sqrt(w-b),v=Math.sqrt(Math.max(0,m*m-b)),x=(y-v)/Math.sqrt(_);l=Xw([],g,p,x)}const[u,f,d]=this.unprojectPosition(l);return Number.isFinite(o)?[u,f,d]:Number.isFinite(i)?[u,f,i]:[u,f]}projectPosition(e){const[t,i,r=0]=e,s=t*Ct,o=i*Ct,a=Math.cos(o),c=(r/Di+1)*Ye;return[Math.sin(s)*a*c,-Math.cos(s)*a*c,Math.sin(o)*c]}unprojectPosition(e){const[t,i,r]=e,s=gh(e),o=Math.asin(r/s),c=Math.atan2(t,-i)*Gu,l=o*Gu,u=(s/Ye-1)*Di;return[c,l,u]}projectFlat(e){return e}unprojectFlat(e){return e}panByPosition(e,t,i){if(!i){const d=this.getZoomAnchorStrength(t);if(d===0)return{longitude:this.longitude,latitude:this.latitude};const g=this.unproject(t),p=Un(e[0]-g[0]+180,360)-180,m=this.longitude+p*d,_=Math.max(Math.min(this.latitude+(e[1]-g[1])*d,90),-90);return{longitude:m,latitude:_}}const[r,s,o]=e,c=.25/Math.pow(2,this.zoom-J(this.latitude)),l=r+c*(i[0]-t[0]);let u=s-c*(i[1]-t[1]);u=Math.max(Math.min(u,90),-90);const f={longitude:l,latitude:u,zoom:o-J(s)};return f.zoom+=J(f.latitude),f}}lc.displayName="GlobeViewport";function J(n,e){e&&(n=Math.max(Math.min(n,Ie),-Ie));const t=Math.PI*Math.cos(n*Math.PI/180);return Math.log2(t)}function qs(n,e){const t=tn([],e,n);return $a(t,t,1/t[3]),t}const Mt=Math.PI/180,Xs=180/Math.PI;class V{static toPosition(e,t){const i=t*Mt,r=e*Mt,s=Math.cos(i);return[s*Math.cos(r),s*Math.sin(r),Math.sin(i)]}static toLngLat(e){return[Math.atan2(e[1],e[0])*Xs,Math.asin(j(e[2],-1,1))*Xs]}static tangentBasis(e,t){const i=t*Mt,r=e*Mt,s=Math.sin(i),o=Math.cos(i),a=Math.sin(r),c=Math.cos(r);return{N:[-s*c,-s*a,o],E:[-a,c,0]}}static upVector(e,t,i){const{N:r,E:s}=V.tangentBasis(e,t),o=i*Mt,a=Math.cos(o),c=Math.sin(o);return[r[0]*a+s[0]*c,r[1]*a+s[1]*c,r[2]*a+s[2]*c]}static bearing(e,t,i){const{N:r,E:s}=V.tangentBasis(t,i);return Math.atan2(wn(e,s),wn(e,r))*Xs}static cameraFrame(e,t,i){const r=V.toPosition(e,t),s=V.upVector(e,t,i),{N:o,E:a}=V.tangentBasis(e,t),c=i*Mt,l=Math.cos(c),u=Math.sin(c),f=[a[0]*l-o[0]*u,a[1]*l-o[1]*u,a[2]*l-o[2]*u];return{position:r,up:s,axisHorizontal:ct([],r,f),axisVertical:ct([],r,s),longitude:e,latitude:t,bearing:i}}static angularDistance(e,t){const i=V.toPosition(e.longitude,e.latitude),r=V.toPosition(t.longitude,t.latitude);return Math.acos(j(wn(i,r),-1,1))}static greatCircleAxis(e,t){const i=V.toPosition(e.longitude,e.latitude),r=V.toPosition(t.longitude,t.latitude);return hh([],ct([],i,r))}static rotate(e,t,i){const r=new j0().fromAxisRotation(t,i);return Da([],e,r)}static rotateFrame(e,t,i,r){let s=V.rotate(e.position,e.axisHorizontal,t);s=V.rotate(s,e.axisVertical,i);let o=V.rotate(e.up,e.axisHorizontal,t);o=V.rotate(o,e.axisVertical,i);const[a,c]=V.toLngLat(s),l=r?0:V.bearing(o,a,c);return{...e,position:s,up:o,longitude:a,latitude:c,bearing:l}}}const VA=1/(1-Math.exp(-5)),jA=n=>(1-Math.exp(-5*n))*VA;class ju extends Hh{constructor(e){const t="axis"in e;super({compare:["longitude","latitude"],extract:t?["longitude","latitude","zoom","bearing"]:["longitude","latitude","zoom"],required:["longitude","latitude"]}),t?(this._mode="rotation",this._axis=e.axis,this._totalAngle=e.totalAngle):(this._mode="linear",this._targetLongitude=e.targetLongitude)}initializeProps(e,t){const i=super.initializeProps(e,t);return this._startZoom=e.zoom,this._mode==="rotation"?this._startFrame={...V.cameraFrame(e.longitude,e.latitude,e.bearing||0),axisHorizontal:this._axis}:i.end.longitude=this._targetLongitude,i}interpolateProps(e,t,i){if(this._mode==="rotation"){const{longitude:a,latitude:c,bearing:l}=V.rotateFrame(this._startFrame,this._totalAngle*i,0),u=this._startZoom+J(c,!0)-J(this._startFrame.latitude,!0);return{bearing:l,longitude:a,latitude:c,zoom:u}}const r=e.longitude+(t.longitude-e.longitude)*i,s=e.latitude+(t.latitude-e.latitude)*i,o=this._startZoom+J(s,!0)-J(e.latitude,!0);return{longitude:r,latitude:s,zoom:o}}}const Fe=Math.PI/180,WA=180/Math.PI;function Wu(n,e=0){const t=Math.min(180,n)*Fe;return Ye*2*Math.sin(t/2)*Math.pow(2,e)}function It(n,e=0){const t=n/Math.pow(2,e);return Math.asin(Math.min(1,t/Ye/2))*2*WA}class HA extends Zh{constructor(e){const{startPanPos:t,startPanCameraFrame:i,startPanAngularRate:r,startPanLockBearing:s,...o}=e;o.normalize=!1,super(o);const a=this._state;t!==void 0&&(a.startPanPos=t),i!==void 0&&(a.startPanCameraFrame=i),r!==void 0&&(a.startPanAngularRate=r),s!==void 0&&(a.startPanLockBearing=s)}panStart({pos:e}){const{latitude:t,longitude:i,zoom:r,bearing:s=0}=this.getViewportProps(),o=V.cameraFrame(i,t,s),a=Math.abs(s)<1;a&&(o.axisHorizontal=[0,0,1]);const l=.25/Math.pow(2,r-J(t,!0))*Fe;return this._getUpdatedState({startPanPos:e,startPanCameraFrame:o,startPanAngularRate:l,startPanLockBearing:a,startZoom:r})}pan({pos:e,startPos:t}){const i=this.getState(),r=i.startPanPos||t;if(!r)return this;const s=i.startPanCameraFrame,o=i.startPanAngularRate,a=i.startZoom??this.getViewportProps().zoom;if(!s||!o)return this;const c=r[0]-e[0],l=r[1]-e[1];let u=c*o,f=-l*o;const d=i.startPanLockBearing;if(d){const m=Math.cos(s.latitude*Fe);u=c*o/Math.max(m,.25);const _=(Ie-s.latitude)*Fe,w=-(Ie+s.latitude)*Fe;f=j(f,w,_)}const g=V.rotateFrame(s,u,f,d),p=a+J(g.latitude,!0)-J(s.latitude,!0);return this._getUpdatedState({longitude:g.longitude,latitude:g.latitude,bearing:g.bearing,zoom:p})}panEnd(){return this._getUpdatedState({startPanPos:null,startPanCameraFrame:null,startPanAngularRate:null,startPanLockBearing:null,startZoom:null})}_panFromCenter(e){const{width:t,height:i}=this.getViewportProps(),r=[t/2,i/2];return this.panStart({pos:r}).pan({pos:[r[0]+e[0],r[1]+e[1]]}).panEnd()}applyConstraints(e){const t=e,i=t[rt];delete t[rt];const{latitude:r,maxBounds:s}=e;if(e.zoom=this._constrainZoom(e.zoom,e),i){const a=this.makeViewport(e);Object.assign(e,a.panByPosition(i.position,i.screenPosition))}(e.longitude<-180||e.longitude>180)&&(e.longitude=Un(e.longitude+180,360)-180),e.latitude=j(e.latitude,-90,90),(e.bearing<-180||e.bearing>180)&&(e.bearing=Un(e.bearing+180,360)-180),e.pitch=j(e.pitch,e.minPitch,e.maxPitch);const o=s?fr(e.width,e.height,e.maxBoundsPadding):null;if(s&&o&&(o.width>=0&&(e.longitude=j(e.longitude,s[0][0],s[1][0])),o.height>=0&&(e.latitude=j(e.latitude,s[0][1],s[1][1]))),s&&o){const a=this.makeViewport({...e,bearing:0,pitch:0}),c=qh(a,[e.longitude,e.latitude],o),l=e.zoom-J(r),u=s[1][0]-s[0][0],f=s[1][1]-s[0][1];if(o.height>=0&&f>0&&f<180){const d=Math.min(It(o.height,l),f),g=o.height?d*c.bottom/o.height:It(c.bottom,l),p=o.height?d*c.top/o.height:It(c.top,l);e.latitude=j(e.latitude,s[0][1]+g,s[1][1]-p)}if(o.width>=0&&u>0&&u<360){const d=Math.min(It(o.width/Math.cos(e.latitude*Fe),l),u),g=o.width?d*c.left/o.width:It(c.left/Math.cos(e.latitude*Fe),l),p=o.width?d*c.right/o.width:It(c.right/Math.cos(e.latitude*Fe),l);e.longitude=j(e.longitude,s[0][0]+g,s[1][0]-p)}}return e.latitude!==r&&(e.zoom+=J(e.latitude,!0)-J(r,!0)),e}_constrainZoom(e,t){t||(t=this.getViewportProps());const{maxZoom:i,maxBounds:r}=t;let{minZoom:s}=t;if(r!==null&&t.width>0&&t.height>0){const c=fr(t.width,t.height,t.maxBoundsPadding),l=r[0][1],u=r[1][1],f=Math.sign(l)===Math.sign(u)?Math.min(Math.abs(l),Math.abs(u)):0,d=J(0),g=Wu(r[1][0]-r[0][0])*Math.cos(f*Fe),p=Wu(r[1][1]-r[0][1]);c.width>0&&g>0&&(s=Math.max(s,Math.log2(c.width/g)+d)),c.height>0&&p>0&&(s=Math.max(s,Math.log2(c.height/p)+d)),s>i&&(s=i)}const a=J(t.latitude,!0)-J(0,!0);return j(e,s+a,i+a)}}class YA extends Yh{constructor(){super(...arguments),this.ControllerState=HA,this.transition={transitionDuration:300,transitionInterpolator:new Xa({transitionProps:{compare:["longitude","latitude","zoom","bearing","pitch"],required:["longitude","latitude","zoom"]}})},this.dragMode="pan",this._panHistory=[]}getZoomPosition(e){const t=super.getZoomPosition(e),i=this.makeViewport(this.controllerState.getViewportProps());return!(i instanceof lc)||i.getZoomAnchorStrength(t)>0?t:i.project([i.longitude,i.latitude])}_onPanStart(e){return this._panHistory=[],super._onPanStart(e)}_onMultiPanStart(e){return this._panHistory=[],super._onMultiPanStart(e)}_onPanMove(e){if(!this.dragPan)return!1;const t=this.getCenter(e),i=this.controllerState.pan({pos:t});this.updateViewport(i,{transitionDuration:0},{isDragging:!0,isPanning:!0});const{longitude:r,latitude:s}=i.getViewportProps();return this._panHistory.push({longitude:r,latitude:s,timestamp:Date.now()}),this._panHistory.length>5&&this._panHistory.shift(),!0}_onPanMoveEnd(e){const{inertia:t}=this;if(this.dragPan&&t&&this._panHistory.length>=2){const r=this._panHistory[0],s=this._panHistory[this._panHistory.length-1],o=s.timestamp-r.timestamp;if(o>0){const a=this.controllerState.getViewportProps(),c=this.controllerState.getState(),u=V.angularDistance(r,s)/o;if(u>1e-6){const f=u*t/2;let d,g,p;if(c.startPanLockBearing){let _=s.longitude-r.longitude;_>180?_-=360:_<-180&&(_+=360);const w=s.latitude-r.latitude,b=_/o,y=w/o;g=a.longitude+b*t/2,p=j(a.latitude+y*t/2,-90,90),d=new ju({targetLongitude:g})}else{const _=V.greatCircleAxis(r,s),w=V.cameraFrame(a.longitude,a.latitude,a.bearing||0),b=V.rotateFrame({...w,axisHorizontal:_},f,0);g=b.longitude,p=j(b.latitude,-90,90),d=new ju({axis:_,totalAngle:f})}const m=this.controllerState.panEnd();return this.updateViewport(m,{transitionInterpolator:d,transitionDuration:t,transitionEasing:jA,longitude:g,latitude:p},{isDragging:!1,isPanning:!0}),this._panHistory=[],!0}}}this._panHistory=[];const i=this.controllerState.panEnd();return this.updateViewport(i,null,{isDragging:!1,isPanning:!1}),!0}}const qA={cullMode:"back"};class zd extends Wh{constructor(e={}){super({...e,parameters:{...qA,...e.parameters}})}getViewportType(e){return e.zoom>12?qe:lc}get ControllerType(){return YA}}zd.displayName="GlobeView";class XA{constructor(e){U(e.id,"id is required"),this.id=e.id,this.type="custom",this.renderingMode=e.renderingMode||"3d",this.slot=e.slot,this.beforeId=e.beforeId,this.map=null}onAdd(e,t){this.map=e}render(e,t){this.map&&eL(this.map.__deck,this.map,this,t)}}const Zs="__UNDEFINED__";function An(n){return n.props.beforeId?`deck-layer-group-before:${n.props.beforeId}`:n.props.slot?`deck-layer-group-slot:${n.props.slot}`:"deck-layer-group-last"}function ZA(n,e,t){if(!n||!n.style||!n.style._loaded)return;const i=jn(t,Boolean);if(e!==t){const o=jn(e,Boolean),a=new Set(o.map(l=>An(l))),c=new Set(i.map(l=>An(l)));for(const l of a)c.has(l)||n.getLayer(l)&&n.removeLayer(l)}const r={};for(const o of i){const a=An(o),c=n.getLayer(a);if(c){const l=c.implementation||c;r[a]=l}else{const l=new XA({id:a,slot:o.props.slot,beforeId:o.props.beforeId});r[a]=l,n.addLayer(l,o.props.beforeId)}}const s=n.style._order;for(const[o,a]of Object.entries(r)){const c=a.beforeId||Zs,l=c===Zs?s.length:s.indexOf(c);if(l===-1)continue;if(s.indexOf(o)!==l-1){const f=c===Zs?void 0:c;n.moveLayer(o,f)}}}const Xt="mapbox",Ks=512,KA=Math.PI/180;function QA({map:n,deck:e}){if(n.__deck)return n.__deck;const t=e.props._customRender,i=e.props.onLoad,r={...e.props,_customRender:()=>{n.triggerRepaint(),t==null||t("")}};return r.views||(r.views=pr(n)),Object.assign(r,{width:null,height:null,touchAction:"unset",viewState:Hn(n)}),e.isInitialized?Hu(e,n):r.onLoad=()=>{Hu(e,n),jd(e,n),i==null||i()},e.setProps(r),n.__deck=e,n.on("render",()=>{e.isInitialized&&nL(e,n)}),e}function Hu(n,e){const t=()=>{n.isInitialized?jd(n,e):e.off("move",t)};e.on("move",t)}function JA(n){var e;(e=n.__deck)==null||e.finalize(),n.__deck=null}function Qs(n,e){return e?{depthWriteEnabled:!0,depthCompare:"less-equal",depthBias:0,blend:!0,blendColorSrcFactor:"src-alpha",blendColorDstFactor:"one-minus-src-alpha",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha",blendColorOperation:"add",blendAlphaOperation:"add"}:{}}function eL(n,e,t,i){if(!n.isInitialized)return;let{currentViewport:r}=n.userData,s=!1;r||(r=Vd(n,e,i),n.userData.currentViewport=r,s=!0),r&&n._drawLayers("mapbox-repaint",{viewports:[r],layerFilter:o=>{if(n.props.layerFilter&&!n.props.layerFilter(o))return!1;const a=o.layer;return a.props.beforeId===t.beforeId&&a.props.slot===t.slot},clearStack:s,clearCanvas:!1})}function Gd(n){var i;let e;try{e=(i=n.getProjection)==null?void 0:i.call(n)}catch{return"mercator"}const t=(e==null?void 0:e.type)||(e==null?void 0:e.name);if(t==="globe")return"globe";if(t&&t!=="mercator")throw new Error("Unsupported projection");return"mercator"}function pr(n){return Gd(n)==="globe"?new zd({id:Xt}):new Za({id:Xt})}function Hn(n){var r;const{lng:e,lat:t}=n.getCenter(),i={longitude:(e+540)%360-180,latitude:t,zoom:n.getZoom(),bearing:n.getBearing(),pitch:n.getPitch(),padding:n.getPadding(),repeat:n.getRenderWorldCopies()};return(r=n.getTerrain)!=null&&r.call(n)&&tL(n,i),i}function tL(n,e){if(n.getFreeCameraOptions){const{position:t}=n.getFreeCameraOptions();if(!t||t.z===void 0)return;const i=n.transform.height,{longitude:r,latitude:s,pitch:o}=e,a=t.x*Ks,c=(1-t.y)*Ks,l=t.z*Ks,u=mt([r,s]),f=a-u[0],d=c-u[1],g=Math.sqrt(f*f+d*d),p=o*KA,m=1.5*i,_=p<.001?m*Math.cos(p)/l:m*Math.sin(p)/g;e.zoom=Math.log2(_);const w=m*Math.cos(p)/_,b=l-w;e.position=[0,0,b/Ii(s)]}else typeof n.transform.elevation=="number"&&(e.position=[0,0,n.transform.elevation])}function Vd(n,e,t){const i=Hn(e),r=n.getView(Xt)||pr(e);t&&(r.props.nearZMultiplier=.2);const s=(t==null?void 0:t.nearZ)??e.transform._nearZ,o=(t==null?void 0:t.farZ)??e.transform._farZ;return Number.isFinite(s)&&(i.nearZ=s/e.transform.height,i.farZ=o/e.transform.height),r.makeViewport({width:n.width,height:n.height,viewState:i})}function nL(n,e){var a,c,l,u;const i=jn(n.props.layers,Boolean).some(f=>f&&!e.getLayer(An(f)));let r=n.getViewports();const s=r.findIndex(f=>f.id===Xt),o=r.length>1||s<0;if(i||o){if(s>=0){r=r.slice();const f=Vd(n,e);f?r[s]=f:r.splice(s,1)}n._drawLayers("mapbox-repaint",{viewports:r,layerFilter:f=>(!n.props.layerFilter||n.props.layerFilter(f))&&(f.viewport.id!==Xt||!e.getLayer(An(f.layer))),clearCanvas:!1})}else{const f=n.device,d=f==null?void 0:f.gl;(c=(a=n.props).onBeforeRender)==null||c.call(a,{device:f,gl:d}),(u=(l=n.props).onAfterRender)==null||u.call(l,{device:f,gl:d})}n.userData.currentViewport=null}function jd(n,e){n.setProps({viewState:Hn(e)}),n.needsRedraw({clearRedrawFlags:!0})}class pL{constructor(e){this._handleStyleChange=()=>{var r;if(this._resolveLayers(this._map,this._deck,this._props.layers,this._props.layers),!this._map)return;Gd(this._map)&&((r=this._deck)==null||r.setProps({views:this._getViews(this._map)}))},this._updateContainerSize=()=>{if(this._map&&this._container){const{clientWidth:i,clientHeight:r}=this._map.getContainer();Object.assign(this._container.style,{width:`${i}px`,height:`${r}px`})}},this._updateViewState=()=>{const i=this._deck,r=this._map;i&&r&&(i.setProps({views:this._getViews(r),viewState:Hn(r)}),i.isInitialized&&i.redraw())},this._handleMouseEvent=i=>{const r=this._deck;if(!r||!r.isInitialized)return;const s={type:i.type,offsetCenter:i.point,srcEvent:i},o=this._lastMouseDownPoint;switch(!i.point&&o&&(s.deltaX=i.originalEvent.clientX-o.clientX,s.deltaY=i.originalEvent.clientY-o.clientY,s.offsetCenter={x:o.x+s.deltaX,y:o.y+s.deltaY}),s.type){case"mousedown":r._onPointerDown(s),this._lastMouseDownPoint={...i.point,clientX:i.originalEvent.clientX,clientY:i.originalEvent.clientY};break;case"dragstart":s.type="panstart",r._onEvent(s);break;case"drag":s.type="panmove",r._onEvent(s);break;case"dragend":s.type="panend",r._onEvent(s);break;case"click":s.tapCount=1,r._onEvent(s);break;case"dblclick":s.type="click",s.tapCount=2,r._onEvent(s);break;case"mousemove":s.type="pointermove",r._onPointerMove(s);break;case"mouseout":s.type="pointerleave",r._onPointerMove(s);break;default:return}};const{interleaved:t=!1}=e;this._interleaved=t,this._props=this.filterProps(e)}filterProps(e){const{interleaved:t,useDevicePixels:i,...r}=e;return!this._interleaved&&i!==void 0&&(r.useDevicePixels=i),r}setProps(e){this._interleaved&&e.layers&&this._resolveLayers(this._map,this._deck,this._props.layers,e.layers),Object.assign(this._props,this.filterProps(e)),this._deck&&this._map&&this._deck.setProps({...this._props,views:this._getViews(this._map),parameters:{...Qs(this._map,this._interleaved),...this._props.parameters}})}onAdd(e){return this._map=e,this._interleaved?this._onAddInterleaved(e):this._onAddOverlaid(e)}_onAddOverlaid(e){var i;const t=document.createElement("div");return Object.assign(t.style,{position:"absolute",left:0,top:0,textAlign:"initial",pointerEvents:"none"}),this._container=t,this._deck=new hr({...this._props,parent:t,deviceProps:{...this._props.deviceProps,createCanvasContext:{...typeof((i=this._props.deviceProps)==null?void 0:i.createCanvasContext)=="object"?this._props.deviceProps.createCanvasContext:void 0,pixelSizeSource:"css-dpr"}},parameters:{...Qs(e,!1),...this._props.parameters},views:this._getViews(e),viewState:Hn(e)}),e.on("resize",this._updateContainerSize),e.on("render",this._updateViewState),e.on("mousedown",this._handleMouseEvent),e.on("dragstart",this._handleMouseEvent),e.on("drag",this._handleMouseEvent),e.on("dragend",this._handleMouseEvent),e.on("mousemove",this._handleMouseEvent),e.on("mouseout",this._handleMouseEvent),e.on("click",this._handleMouseEvent),e.on("dblclick",this._handleMouseEvent),this._updateContainerSize(),t}_onAddInterleaved(e){const t=e.painter.context.gl;return t instanceof WebGLRenderingContext&&F.warn("Incompatible basemap library. See: https://deck.gl/docs/api-reference/mapbox/overview#compatibility")(),this._deck=QA({map:e,deck:new hr({...this._props,views:this._getViews(e),gl:t,parameters:{...Qs(e,!0),...this._props.parameters}})}),e.on("styledata",this._handleStyleChange),this._resolveLayers(e,this._deck,[],this._props.layers),document.createElement("div")}_resolveLayers(e,t,i,r){ZA(e,i,r)}onRemove(){const e=this._map;e&&(this._interleaved?this._onRemoveInterleaved(e):this._onRemoveOverlaid(e)),this._deck=void 0,this._map=void 0,this._container=void 0}_onRemoveOverlaid(e){var t,i;e.off("resize",this._updateContainerSize),e.off("render",this._updateViewState),e.off("mousedown",this._handleMouseEvent),e.off("dragstart",this._handleMouseEvent),e.off("drag",this._handleMouseEvent),e.off("dragend",this._handleMouseEvent),e.off("mousemove",this._handleMouseEvent),e.off("mouseout",this._handleMouseEvent),e.off("click",this._handleMouseEvent),e.off("dblclick",this._handleMouseEvent),(t=this._deck)==null||t.finalize(),(i=this._container)==null||i.remove()}_onRemoveInterleaved(e){e.off("styledata",this._handleStyleChange),this._resolveLayers(e,this._deck,this._props.layers,[]),JA(e)}getDefaultPosition(){return"top-left"}pickObject(e){return U(this._deck),this._deck.pickObject(e)}pickMultipleObjects(e){return U(this._deck),this._deck.pickMultipleObjects(e)}pickObjects(e){return U(this._deck),this._deck.pickObjects(e)}finalize(){this._map&&this._map.removeControl(this)}getCanvas(){return this._map?this._interleaved?this._map.getCanvas():this._deck.getCanvas():null}_getViews(e){if(!this._props.views)return pr(e);const t=Array.isArray(this._props.views)?this._props.views:[this._props.views];return t.some(r=>r.id===Xt)?this._props.views:[pr(e),...t]}}const Yu=`layout(std140) uniform scatterplotUniforms {
  float radiusScale;
  float radiusMinPixels;
  float radiusMaxPixels;
  float lineWidthScale;
  float lineWidthMinPixels;
  float lineWidthMaxPixels;
  float stroked;
  float filled;
  bool antialiasing;
  bool billboard;
  highp int radiusUnits;
  highp int lineWidthUnits;
} scatterplot;
`,iL={name:"scatterplot",vs:Yu,fs:Yu,source:"",uniformTypes:{radiusScale:"f32",radiusMinPixels:"f32",radiusMaxPixels:"f32",lineWidthScale:"f32",lineWidthMinPixels:"f32",lineWidthMaxPixels:"f32",stroked:"f32",filled:"f32",antialiasing:"f32",billboard:"f32",radiusUnits:"i32",lineWidthUnits:"i32"}},rL=`#version 300 es
#define SHADER_NAME scatterplot-layer-vertex-shader
in vec3 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceRadius;
in float instanceLineWidths;
in vec4 instanceFillColors;
in vec4 instanceLineColors;
#ifdef USE_ROW_INDEXES
in float rowIndexes;
#endif
in vec2 instancePixelOffset;
out vec4 vFillColor;
out vec4 vLineColor;
out vec2 unitPosition;
out float innerUnitRadius;
out float outerRadiusPixels;
void main(void) {
geometry.worldPosition = instancePositions;
outerRadiusPixels = clamp(
project_size_to_pixel(scatterplot.radiusScale * instanceRadius, scatterplot.radiusUnits),
scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
);
float lineWidthPixels = clamp(
project_size_to_pixel(scatterplot.lineWidthScale * instanceLineWidths, scatterplot.lineWidthUnits),
scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
);
outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
float edgePadding = scatterplot.antialiasing ? (outerRadiusPixels + SMOOTH_EDGE_RADIUS) / outerRadiusPixels : 1.0;
unitPosition = edgePadding * positions.xy;
geometry.uv = unitPosition;
#ifdef USE_ROW_INDEXES
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
#else
geometry.pickingColor = picking_getPickingColorFromInstanceID();
#endif
innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / outerRadiusPixels;
if (scatterplot.billboard) {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
gl_Position = project_globe_billboard_clipspace(gl_Position, geometry.position.xyz);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = edgePadding * positions * outerRadiusPixels;
offset.xy += instancePixelOffset;
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
if (project_globe_is_occluded(geometry.position.xyz)) {
gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}
} else {
vec3 offset = edgePadding * positions * project_pixel_size(outerRadiusPixels);
offset.xy += project_pixel_size(instancePixelOffset);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vFillColor = vec4(instanceFillColors.rgb, instanceFillColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vFillColor, geometry);
vLineColor = vec4(instanceLineColors.rgb, instanceLineColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vLineColor, geometry);
}
`,sL=`#version 300 es
#define SHADER_NAME scatterplot-layer-fragment-shader
precision highp float;
in vec4 vFillColor;
in vec4 vLineColor;
in vec2 unitPosition;
in float innerUnitRadius;
in float outerRadiusPixels;
out vec4 fragColor;
void main(void) {
geometry.uv = unitPosition;
float distToCenter = length(unitPosition) * outerRadiusPixels;
float inCircle = scatterplot.antialiasing ?
smoothedge(distToCenter, outerRadiusPixels) :
step(distToCenter, outerRadiusPixels);
if (inCircle == 0.0) {
discard;
}
if (scatterplot.stroked > 0.5) {
float isLine = scatterplot.antialiasing ?
smoothedge(innerUnitRadius * outerRadiusPixels, distToCenter) :
step(innerUnitRadius * outerRadiusPixels, distToCenter);
if (scatterplot.filled > 0.5) {
fragColor = mix(vFillColor, vLineColor, isLine);
} else {
if (isLine == 0.0) {
discard;
}
fragColor = vec4(vLineColor.rgb, vLineColor.a * isLine);
}
} else if (scatterplot.filled < 0.5) {
discard;
} else {
fragColor = vFillColor;
}
fragColor.a *= inCircle;
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,oL=`// Main shaders

struct ScatterplotUniforms {
  radiusScale: f32,
  radiusMinPixels: f32,
  radiusMaxPixels: f32,
  lineWidthScale: f32,
  lineWidthMinPixels: f32,
  lineWidthMaxPixels: f32,
  stroked: f32,
  filled: i32,
  antialiasing: i32,
  billboard: i32,
  radiusUnits: i32,
  lineWidthUnits: i32,
};

@group(0) @binding(0) var<uniform> scatterplot: ScatterplotUniforms;

struct Attributes {
  @builtin(instance_index) instanceIndex : u32,
  @builtin(vertex_index) vertexIndex : u32,
  @location(0) positions: vec3<f32>,
  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceRadius: f32,
  @location(4) instanceLineWidths: f32,
  @location(5) instanceFillColors: vec4<f32>,
  @location(6) instanceLineColors: vec4<f32>,
  @location(7) instancePixelOffset: vec2<f32>,
  PICKING_COLOR_ATTRIBUTE
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vFillColor: vec4<f32>,
  @location(1) vLineColor: vec4<f32>,
  @location(2) unitPosition: vec2<f32>,
  @location(3) innerUnitRadius: f32,
  @location(4) outerRadiusPixels: f32,
  @location(5) pickingColor: vec3<f32>,
  @location(6) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  // Draw an inline geometry constant array clip space triangle to verify that rendering works.
  // var positions = array<vec2<f32>, 3>(vec2(0.0, 0.5), vec2(-0.5, -0.5), vec2(0.5, -0.5));
  // if (attributes.instanceIndex == 0) {
  //   varyings.position = vec4<f32>(positions[attributes.vertexIndex], 0.0, 1.0);
  //   return varyings;
  // }

  geometry.worldPosition = attributes.instancePositions;

  // Multiply out radius and clamp to limits
  varyings.outerRadiusPixels = clamp(
    project_unit_size_to_pixel(scatterplot.radiusScale * attributes.instanceRadius, scatterplot.radiusUnits),
    scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
  );

  // Multiply out line width and clamp to limits
  let lineWidthPixels = clamp(
    project_unit_size_to_pixel(scatterplot.lineWidthScale * attributes.instanceLineWidths, scatterplot.lineWidthUnits),
    scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
  );

  // outer radius needs to offset by half stroke width
  varyings.outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
  // Expand geometry to accommodate edge smoothing
  // WGSL selects the second value when the condition is true, so keep the antialiased path second.
  let edgePadding = select(
    1.0,
    (varyings.outerRadiusPixels + SMOOTH_EDGE_RADIUS) / varyings.outerRadiusPixels,
    scatterplot.antialiasing != 0
  );

  // position on the containing square in [-1, 1] space
  varyings.unitPosition = edgePadding * attributes.positions.xy;
  geometry.uv = varyings.unitPosition;
  geometry.pickingColor = PICKING_COLOR_VALUE;

  varyings.innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / varyings.outerRadiusPixels;

  if (scatterplot.billboard != 0) {
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      vec3<f32>(0.0)
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = project_globe_billboard_clipspace(projectedPosition.clipPosition, geometry.position.xyz);
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
    var offset = edgePadding * attributes.positions * varyings.outerRadiusPixels;
    offset = vec3<f32>(offset.xy + attributes.instancePixelOffset, offset.z);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let clipPixels = project_pixel_size_to_clipspace(offset.xy);
    varyings.position = vec4<f32>(varyings.position.x + clipPixels.x, varyings.position.y + clipPixels.y, varyings.position.z, varyings.position.w);
    geometry.position = vec4<f32>(
      geometry.position.xy + project_pixel_size_vec2(offset.xy),
      geometry.position.zw
    );
    // Hide points whose anchor is behind the globe; culling handles non-billboard points
    if (project_globe_is_occluded(projectedPosition.commonPosition.xyz)) {
      varyings.position = vec4<f32>(0.0, 0.0, 2.0, 1.0);
    }
  } else {
    var offset = edgePadding * attributes.positions * project_pixel_size_float(varyings.outerRadiusPixels);
    offset = vec3<f32>(offset.xy + project_pixel_size_vec2(attributes.instancePixelOffset), offset.z);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      offset
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = projectedPosition.clipPosition;
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
  }

  varyings.clipCoordinates = clip_getCoordinates(geometry.position);
  clip_filterPosition(&varyings.position, geometry.worldPosition.xy);

  // Apply opacity to instance color, or return instance picking color
  varyings.vFillColor = vec4<f32>(attributes.instanceFillColors.rgb, attributes.instanceFillColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vFillColor, geometry);
  varyings.vLineColor = vec4<f32>(attributes.instanceLineColors.rgb, attributes.instanceLineColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vLineColor, geometry);
  varyings.pickingColor = geometry.pickingColor;

  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  // var geometry: Geometry;
  // geometry.uv = unitPosition;

  let distToCenter = length(varyings.unitPosition) * varyings.outerRadiusPixels;
  let inCircle = select(
    step(distToCenter, varyings.outerRadiusPixels),
    smoothedge(distToCenter, varyings.outerRadiusPixels),
    scatterplot.antialiasing != 0
  );

  if (inCircle == 0.0) {
    discard;
  }

  var fragColor: vec4<f32>;

  if (scatterplot.stroked != 0) {
    let isLine = select(
      step(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      smoothedge(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      scatterplot.antialiasing != 0
    );

    if (scatterplot.filled != 0) {
      fragColor = mix(varyings.vFillColor, varyings.vLineColor, isLine);
    } else {
      if (isLine == 0.0) {
        discard;
      }
      fragColor = vec4<f32>(varyings.vLineColor.rgb, varyings.vLineColor.a * isLine);
    }
  } else if (scatterplot.filled == 0) {
    discard;
  } else {
    fragColor = varyings.vFillColor;
  }

  fragColor.a *= inCircle;

  clip_filterColor(varyings.clipCoordinates);

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(varyings.pickingColor)) {
      discard;
    }
    return vec4<f32>(varyings.pickingColor, 1.0);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(varyings.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  // Apply premultiplied alpha as required by transparent canvas
  fragColor = deckgl_premultiplied_alpha(fragColor);

  return fragColor;
  // return vec4<f32>(0, 0, 1, 1);
}
`;function aL(n){return oL.replace("PICKING_COLOR_ATTRIBUTE",n?"@location(8) rowIndexes: u32,":"").replace("PICKING_COLOR_VALUE",n?"picking_getPickingColorFromIndex(attributes.rowIndexes)":"picking_getPickingColorFromIndex(attributes.instanceIndex)")}const aa=0,Wd=1,cL=`struct ClipUniforms {
  enabled: i32,
  mode: i32,
  bounds: vec4<f32>,
  worldWidth: f32,
};

@group(2) @binding(auto) var<uniform> clipUniforms: ClipUniforms;

fn clip_isInBounds(coordinates: vec2<f32>) -> bool {
  return coordinates.x >= clipUniforms.bounds.x &&
    coordinates.y >= clipUniforms.bounds.y &&
    coordinates.x < clipUniforms.bounds.z &&
    coordinates.y < clipUniforms.bounds.w;
}

// Geometry-mode coordinates: flat (Mercator / cartesian) common space, matching the bounds set by
// ClipExtension.draw() in every projection mode including globe. Continuous within each triangle
// (the globe seam is moved opposite the camera); clip_filterColor wraps about the bounds centre.
fn clip_getCoordinates(commonPosition: vec4<f32>) -> vec2<f32> {
  return project_common_position_to_flat_continuous(
    commonPosition.xyz, project_common_position_to_flat(project.cameraPosition).x
  );
}

// Move a flat position to the world copy nearest the bounds centre, so bounds that cross the
// antimeridian (right edge unwrapped past one world width) clip correctly
fn clip_isGeometryInBounds(coordinates: vec2<f32>) -> bool {
  var position = coordinates;
  if (clipUniforms.worldWidth > 0.0) {
    let centerX = 0.5 * (clipUniforms.bounds.x + clipUniforms.bounds.z);
    position.x -= clipUniforms.worldWidth * floor((position.x - centerX) / clipUniforms.worldWidth + 0.5);
  }
  return clip_isInBounds(position);
}

fn clip_filterPosition(position: ptr<function, vec4<f32>>, instanceCoordinates: vec2<f32>) {
  if (
    clipUniforms.enabled != 0 &&
    clipUniforms.mode == ${Wd} &&
    !clip_isInBounds(instanceCoordinates)
  ) {
    *position = vec4<f32>(2.0, 2.0, 2.0, 1.0);
  }
}

fn clip_filterColor(geometryCoordinates: vec2<f32>) {
  if (
    clipUniforms.enabled != 0 &&
    clipUniforms.mode == ${aa} &&
    !clip_isGeometryInBounds(geometryCoordinates)
  ) {
    discard;
  }
}
`,lL={name:"clip",source:cL,props:{},uniforms:{},bindingLayout:[{name:"clip",group:2}],uniformTypes:{enabled:"i32",mode:"i32",bounds:"vec4<f32>",worldWidth:"f32"},defaultUniforms:{enabled:0,mode:aa,bounds:[0,0,1,1],worldWidth:0},getUniforms(n={}){const e={};return n.enabled!==void 0&&(e.enabled=n.enabled?1:0),n.mode!==void 0&&(e.mode=n.mode==="instance"?Wd:aa),n.bounds!==void 0&&(e.bounds=n.bounds),n.worldWidth!==void 0&&(e.worldWidth=n.worldWidth),e}},qu=[0,0,0,255],uL={radiusUnits:"meters",radiusScale:{type:"number",min:0,value:1},radiusMinPixels:{type:"number",min:0,value:0},radiusMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},lineWidthUnits:"meters",lineWidthScale:{type:"number",min:0,value:1},lineWidthMinPixels:{type:"number",min:0,value:0},lineWidthMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},stroked:!1,filled:!0,billboard:!1,antialiasing:!0,getPosition:{type:"accessor",value:n=>n.position},getRadius:{type:"accessor",value:1},getFillColor:{type:"accessor",value:qu},getLineColor:{type:"accessor",value:qu},getLineWidth:{type:"accessor",value:1},getPixelOffset:{type:"accessor",value:[0,0]},strokeWidth:{deprecatedFor:"getLineWidth"},outline:{deprecatedFor:"stroked"},getColor:{deprecatedFor:["getFillColor","getLineColor"]}};class Hd extends cc{getShaders(){var t,i;const e=!!((i=(t=this.props.data)==null?void 0:t.attributes)!=null&&i.rowIndexes);return super.getShaders({vs:rL,fs:sL,source:aL(e),defines:e?{USE_ROW_INDEXES:!0}:{},modules:[Yx,lv,wE,iL,...this.context.device.type==="webgpu"?[lL]:[]]})}initializeState(){var t,i;const e=(i=(t=this.props.data)==null?void 0:t.attributes)!=null&&i.rowIndexes?{rowIndexes:{size:1,type:"uint32",noAlloc:!0}}:{};this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceRadius:{size:1,transition:!0,accessor:"getRadius",defaultValue:1,bufferGroup:"scatterplot-instance-data"},instanceFillColors:{size:this.props.colorFormat.length,transition:!0,type:"unorm8",accessor:"getFillColor",defaultValue:[0,0,0,255],bufferGroup:"scatterplot-instance-data"},instanceLineColors:{size:this.props.colorFormat.length,transition:!0,type:"unorm8",accessor:"getLineColor",defaultValue:[0,0,0,255],bufferGroup:"scatterplot-instance-data"},instanceLineWidths:{size:1,transition:!0,accessor:"getLineWidth",defaultValue:1,bufferGroup:"scatterplot-instance-data"},instancePixelOffset:{size:2,transition:!0,accessor:"getPixelOffset",bufferGroup:"scatterplot-instance-data"},...e})}updateState(e){var t;super.updateState(e),e.changeFlags.extensionsChanged&&((t=this.state.model)==null||t.destroy(),this.state.model=this._getModel(),this.getAttributeManager().invalidateAll())}draw({uniforms:e}){const{radiusUnits:t,radiusScale:i,radiusMinPixels:r,radiusMaxPixels:s,stroked:o,filled:a,billboard:c,antialiasing:l,lineWidthUnits:u,lineWidthScale:f,lineWidthMinPixels:d,lineWidthMaxPixels:g}=this.props,p={stroked:o,filled:a,billboard:c,antialiasing:l,radiusUnits:Yt[t],radiusScale:i,radiusMinPixels:r,radiusMaxPixels:s,lineWidthUnits:Yt[u],lineWidthScale:f,lineWidthMinPixels:d,lineWidthMaxPixels:g},m=this.state.model;m.shaderInputs.setProps({scatterplot:p}),m.draw(this.context.renderPass)}_getModel(){const e=[-1,-1,0,1,-1,0,-1,1,0,1,1,0];return new Gn(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new Dh({topology:"triangle-strip",attributes:{positions:{size:3,value:new Float32Array(e)}}}),isInstanced:!0})}}Hd.defaultProps=uL;Hd.layerName="ScatterplotLayer";export{Sd as A,Vn as B,G,pL as M,Hd as S,K as T,Fi as _,Sw as a,st as b,TT as c,Gn as d,vh as f};
