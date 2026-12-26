import{$ as Su,An as wn$1,Bn as zm,Bt as ee,C as G_,Cn as ts,Ct as _I,D as Jj,E as Iu,F as M,Fn as xn$1,Ft as cn$1,Gt as fw,H as O,Ht as er$1,In as xr$1,It as cw,Jt as h,K as Qm,L as Me,Ln as y,Lt as dw,M as Km,Mt as ce,N as L,Nn as xa$1,Nt as cg,O as Jw,On as uw,Ot as b,Pn as xi$1,Pt as ch,Q as St$1,St as Zm,T as Ir$1,Tt as _u,U as P,Ut as et,V as No,Vn as zt,W as Ps,Wt as fv,Xt as he,Y as SS,Z as Ss,_ as Dv,_t as Xm,a as $o,an as k$1,at as U$,b as F,bt as Ym,c as Bm,cn as me,ct as Vt,d as Cn$1,dn as pv,f as Ct$1,fn as q,ft as We$1,g as Du,gt as Xj,h as Dt$1,hn as rn$1,i as $m,in as js,j as Kl,jn as wr$1,jt as cd,k as K$1,kn as wg,kt as bI,ln as pg,lt as W$1,mn as r$,mt as Wt$1,nn as iw,nt as Tt,p as DI,pn as qm,qt as gI,r as $I,s as Be$1,tn as ie,tt as Tl,u as Cg,un as pt$1,v as EI,vn as tB,vt as Y$,w as Gt,wn as tt,wt as _r$1,xn as te,y as Er$1,z as Mo,zn as zU}from"./main-BW3ZS3HJ.js";var gi=(()=>{class n{_renderer;_elementRef;onChange=t=>{};onTouched=()=>{};constructor(t,i){this._renderer=t,this._elementRef=i}setProperty(t,i){this._renderer.setProperty(this._elementRef.nativeElement,t,i)}registerOnTouched(t){this.onTouched=t}registerOnChange(t){this.onChange=t}setDisabledState(t){this.setProperty(`disabled`,t)}static ɵfac=function(i){return new(i||n)(zt(xn$1),zt(ce))};static ɵdir=Me({type:n})}return n})();var qr=(()=>{class n extends gi{static ɵfac=(()=>{let t;return function(r){return(t||(t=ch(n)))(r||n)}})();static ɵdir=Me({type:n,features:[js]})}return n})();var Kt=new b(``);var $r={provide:Kt,useExisting:xi$1(()=>vi),multi:!0};function Wr(){let n=Tt()?Tt().getUserAgent():``;return/android (\d+)/.test(n.toLowerCase())}var Kr=new b(``);var vi=(()=>{class n extends gi{_compositionMode;_composing=!1;constructor(t,i,r){super(t,i),this._compositionMode=r,this._compositionMode??=!Wr()}writeValue(t){let i=t??``;this.setProperty(`value`,i)}_handleInput(t){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(t)}_compositionStart(){this._composing=!0}_compositionEnd(t){this._composing=!1,this._compositionMode&&this.onChange(t)}static ɵfac=function(i){return new(i||n)(zt(xn$1),zt(ce),zt(Kr,8))};static ɵdir=Me({type:n,selectors:[[`input`,`formControlName`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControlName`,``,3,`ngNoCva`,``],[`input`,`formControl`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`formControl`,``,3,`ngNoCva`,``],[`input`,`ngModel`,``,3,`type`,`checkbox`,3,`ngNoCva`,``],[`textarea`,`ngModel`,``,3,`ngNoCva`,``],[``,`ngDefaultControl`,``]],hostBindings:function(i,r){i&1&&Zm(`input`,function(o){return r._handleInput(o.target.value)})(`blur`,function(){return r.onTouched()})(`compositionstart`,function(){return r._compositionStart()})(`compositionend`,function(o){return r._compositionEnd(o.target.value)})},standalone:!1,features:[pg([$r]),js]})}return n})();function Yt(n){return n==null||Xt(n)===0}function Xt(n){return n==null?null:Array.isArray(n)||typeof n==`string`?n.length:n instanceof Set?n.size:null}var $e=new b(``);var yi=new b(``);var Yr=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;var W=class{static min(e){return Xr(e)}static max(e){return Zr(e)}static required(e){return _i(e)}static requiredTrue(e){return Qr(e)}static email(e){return Jr(e)}static minLength(e){return ea(e)}static maxLength(e){return ta(e)}static pattern(e){return na(e)}static nullValidator(e){return at()}static compose(e){return Mi(e)}static composeAsync(e){return Ei(e)}};function Xr(n){return e=>{if(e.value==null||n==null)return null;let t=parseFloat(e.value);return!isNaN(t)&&t<n?{min:{min:n,actual:e.value}}:null}}function Zr(n){return e=>{if(e.value==null||n==null)return null;let t=parseFloat(e.value);return!isNaN(t)&&t>n?{max:{max:n,actual:e.value}}:null}}function _i(n){return Yt(n.value)?{required:!0}:null}function Qr(n){return n.value===!0?null:{required:!0}}function Jr(n){return Yt(n.value)||Yr.test(n.value)?null:{email:!0}}function ea(n){return e=>{let t=e.value?.length??Xt(e.value);return t===null||t===0?null:t<n?{minlength:{requiredLength:n,actualLength:t}}:null}}function ta(n){return e=>{let t=e.value?.length??Xt(e.value);return t!==null&&t>n?{maxlength:{requiredLength:n,actualLength:t}}:null}}function na(n){if(!n)return at;let e,t;return typeof n==`string`?(t=``,n.charAt(0)!==`^`&&(t+=`^`),t+=n,n.charAt(n.length-1)!==`$`&&(t+=`$`),e=new RegExp(t)):(t=n.toString(),e=n),i=>{if(Yt(i.value))return null;let r=i.value;return e.test(r)?null:{pattern:{requiredPattern:t,actualValue:r}}}}function at(n){return null}function xi(n){return n!=null}function Ci(n){return Ps(n)?We$1(n):n}function Si(n){let e={};return n.forEach(t=>{e=t!=null?M(M({},e),t):e}),Object.keys(e).length===0?null:e}function Ni(n,e){return e.map(t=>t(n))}function ia(n){return!n.validate}function wi(n){return n.map(e=>ia(e)?e:t=>e.validate(t))}function Mi(n){if(!n)return null;let e=n.filter(xi);return e.length==0?null:function(t){return Si(Ni(t,e))}}function Zt(n){return n!=null?Mi(wi(n)):null}function Ei(n){if(!n)return null;let e=n.filter(xi);return e.length==0?null:function(t){let i=Ni(t,e).map(Ci);return fv(i).pipe(ee(Si))}}function Qt(n){return n!=null?Ei(wi(n)):null}function mi(n,e){return n===null?[e]:Array.isArray(n)?[...n,e]:[n,e]}function Di(n){return n._rawValidators}function Fi(n){return n._rawAsyncValidators}function $t(n){return n?Array.isArray(n)?n:[n]:[]}function ot(n,e){return Array.isArray(n)?n.includes(e):n===e}function ui(n,e){let t=$t(e);return $t(n).forEach(r=>{ot(t,r)||t.push(r)}),t}function fi(n,e){return $t(e).filter(t=>!ot(n,t))}var st=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(e){this._rawValidators=e||[],this._composedValidatorFn=Zt(this._rawValidators)}_setAsyncValidators(e){this._rawAsyncValidators=e||[],this._composedAsyncValidatorFn=Qt(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(e){this._onDestroyCallbacks.push(e)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(e=>e()),this._onDestroyCallbacks=[]}reset(e=void 0){this.control?.reset(e)}hasError(e,t){return this.control?this.control.hasError(e,t):!1}getError(e,t){return this.control?this.control.getError(e,t):null}};var ge=class extends st{name;get formDirective(){return null}get path(){return null}};var ze=`VALID`;var rt=`INVALID`;var pe=`PENDING`;var Be=`DISABLED`;var K=class{};var lt=class extends K{value;source;constructor(e,t){super(),this.value=e,this.source=t}};var He=class extends K{pristine;source;constructor(e,t){super(),this.pristine=e,this.source=t}};var Ge=class extends K{touched;source;constructor(e,t){super(),this.touched=e,this.source=t}};var be=class extends K{status;source;constructor(e,t){super(),this.status=e,this.source=t}};var dt=class extends K{source;constructor(e){super(),this.source=e}};var Ue=class extends K{source;constructor(e){super(),this.source=e}};function Ai(n){return(ft(n)?n.validators:n)||null}function ra(n){return Array.isArray(n)?Zt(n):n||null}function Ii(n,e){return(ft(e)?e.asyncValidators:n)||null}function aa(n){return Array.isArray(n)?Qt(n):n||null}function ft(n){return n!=null&&!Array.isArray(n)&&typeof n==`object`}function oa(n,e,t){let i=n.controls;if(!(e?Object.keys(i):i).length)throw new y(1e3,``);if(!Ti(i,t))throw new y(1001,``)}function sa(n,e,t){n._forEachChild((i,r)=>{if(t[r]===void 0)throw new y(-1002,``)})}var Vi=Symbol();function Ri(n){return typeof n==`object`&&n!==null&&n[Vi]===!0}var ct=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=Dt$1(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(e,t){this[Vi]=!0,this._assignValidators(e),this._assignAsyncValidators(t)}get validator(){return this._composedValidatorFn}set validator(e){this._rawValidators=this._composedValidatorFn=e,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(e){this._rawAsyncValidators=this._composedAsyncValidatorFn=e}get parent(){return this._parent}get status(){return wr$1(this.statusReactive)}set status(e){wr$1(()=>this.statusReactive.set(e))}_status=cw(()=>this.statusReactive());statusReactive=Dt$1(void 0);get valid(){return this.status===ze}get invalid(){return this.status===rt}get pending(){return this.status===pe}get disabled(){return this.status===Be}get enabled(){return this.status!==Be}get errors(){return wr$1(this.errorsReactive)}set errors(e){wr$1(()=>this.errorsReactive.set(e))}_errors=cw(()=>this.errorsReactive());errorsReactive=Dt$1(null);get pristine(){return wr$1(this.pristineReactive)}set pristine(e){wr$1(()=>this.pristineReactive.set(e))}_pristine=cw(()=>this.pristineReactive());pristineReactive=Dt$1(!0);get dirty(){return!this.pristine}get touched(){return wr$1(this.touchedReactive)}set touched(e){wr$1(()=>this.touchedReactive.set(e))}_touched=cw(()=>this.touchedReactive());touchedReactive=Dt$1(!1);get untouched(){return!this.touched}_events=new k$1;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:`change`}setValidators(e){this._assignValidators(e)}setAsyncValidators(e){this._assignAsyncValidators(e)}addValidators(e){this.setValidators(ui(e,this._rawValidators))}addAsyncValidators(e){this.setAsyncValidators(ui(e,this._rawAsyncValidators))}removeValidators(e){this.setValidators(fi(e,this._rawValidators))}removeAsyncValidators(e){this.setAsyncValidators(fi(e,this._rawAsyncValidators))}hasValidator(e){return ot(this._rawValidators,e)}hasAsyncValidator(e){return ot(this._rawAsyncValidators,e)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(e={}){let t=this.touched===!1;this.touched=!0;let i=e.sourceControl??this;e.onlySelf||this._parent?.markAsTouched(W$1(M({},e),{sourceControl:i})),t&&e.emitEvent!==!1&&this._events.next(new Ge(!0,i))}markAllAsDirty(e={}){this.markAsDirty({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsDirty(e))}markAllAsTouched(e={}){this.markAsTouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:this}),this._forEachChild(t=>t.markAllAsTouched(e))}markAsUntouched(e={}){let t=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let i=e.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:e.emitEvent,sourceControl:i})}),e.onlySelf||this._parent?._updateTouched(e,i),t&&e.emitEvent!==!1&&this._events.next(new Ge(!1,i))}markAsDirty(e={}){let t=this.pristine===!0;this.pristine=!1;let i=e.sourceControl??this;e.onlySelf||this._parent?.markAsDirty(W$1(M({},e),{sourceControl:i})),t&&e.emitEvent!==!1&&this._events.next(new He(!1,i))}markAsPristine(e={}){let t=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let i=e.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:e.emitEvent})}),e.onlySelf||this._parent?._updatePristine(e,i),t&&e.emitEvent!==!1&&this._events.next(new He(!0,i))}markAsPending(e={}){this.status=pe;let t=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new be(this.status,t)),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.markAsPending(W$1(M({},e),{sourceControl:t}))}disable(e={}){let t=this._parentMarkedDirty(e.onlySelf);this.status=Be,this.errors=null,this._forEachChild(r=>{r.disable(W$1(M({},e),{onlySelf:!0}))}),this._updateValue();let i=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new lt(this.value,i)),this._events.next(new be(this.status,i)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(W$1(M({},e),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(e={}){let t=this._parentMarkedDirty(e.onlySelf);this.status=ze,this._forEachChild(i=>{i.enable(W$1(M({},e),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent}),this._updateAncestors(W$1(M({},e),{skipPristineCheck:t}),this),this._onDisabledChange.forEach(i=>i(!1))}_updateAncestors(e,t){e.onlySelf||(this._parent?.updateValueAndValidity(e),e.skipPristineCheck||this._parent?._updatePristine({},t),this._parent?._updateTouched({},t))}setParent(e){this._parent=e}getRawValue(){return this.value}updateValueAndValidity(e={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let i=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===ze||this.status===pe)&&this._runAsyncValidator(i,e.emitEvent)}let t=e.sourceControl??this;e.emitEvent!==!1&&(this._events.next(new lt(this.value,t)),this._events.next(new be(this.status,t)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),e.onlySelf||this._parent?.updateValueAndValidity(W$1(M({},e),{sourceControl:t}))}_updateTreeValidity(e={emitEvent:!0}){this._forEachChild(t=>t._updateTreeValidity(e)),this.updateValueAndValidity({onlySelf:!0,emitEvent:e.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Be:ze}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(e,t){if(this.asyncValidator){this.status=pe,this._hasOwnPendingAsyncValidator={emitEvent:t!==!1,shouldHaveEmitted:e!==!1};let i=Ci(this.asyncValidator(this));this._asyncValidationSubscription=i.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:t,shouldHaveEmitted:e})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let e=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,e}return!1}setErrors(e,t={}){this.errors=e,this._updateControlsErrors(t.emitEvent!==!1,this,t.shouldHaveEmitted)}get(e){let t=e;return t==null||(Array.isArray(t)||(t=t.split(`.`)),t.length===0)?null:t.reduce((i,r)=>i&&i._find(r),this)}getError(e,t){let i=t?this.get(t):this;return i?.errors?i.errors[e]:null}hasError(e,t){return!!this.getError(e,t)}get root(){let e=this;for(;e._parent;)e=e._parent;return e}_updateControlsErrors(e,t,i){this.status=this._calculateStatus(),e&&this.statusChanges.emit(this.status),(e||i)&&this._events.next(new be(this.status,t)),this._parent&&this._parent._updateControlsErrors(e,t,i)}_initObservables(){this.valueChanges=new me,this.statusChanges=new me}_calculateStatus(){return this._allControlsDisabled()?Be:this.errors?rt:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(pe)?pe:this._anyControlsHaveStatus(rt)?rt:ze}_anyControlsHaveStatus(e){return this._anyControls(t=>t.status===e)}_anyControlsDirty(){return this._anyControls(e=>e.dirty)}_anyControlsTouched(){return this._anyControls(e=>e.touched)}_updatePristine(e,t){let i=!this._anyControlsDirty(),r=this.pristine!==i;this.pristine=i,e.onlySelf||this._parent?._updatePristine(e,t),r&&this._events.next(new He(this.pristine,t))}_updateTouched(e={},t){this.touched=this._anyControlsTouched(),this._events.next(new Ge(this.touched,t)),e.onlySelf||this._parent?._updateTouched(e,t)}_onDisabledChange=[];_registerOnCollectionChange(e){this._onCollectionChange=e}_setUpdateStrategy(e){ft(e)&&e.updateOn!=null&&(this._updateOn=e.updateOn)}_parentMarkedDirty(e){return!e&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(e){return null}_assignValidators(e){this._rawValidators=Array.isArray(e)?e.slice():e,this._composedValidatorFn=ra(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(e){this._rawAsyncValidators=Array.isArray(e)?e.slice():e,this._composedAsyncValidatorFn=aa(this._rawAsyncValidators)}_updateHasRequiredValidator(){wr$1(()=>this._hasRequired.set(this.hasValidator(W.required)))}};function Ti(n,e){return Object.hasOwn(n,e)}function Jt(n){return n.tagName===`INPUT`||n.tagName===`SELECT`||n.tagName===`TEXTAREA`}function ki(n){if(n.tagName!==`INPUT`)return!1;let e=n.type;return e===`number`||e===`range`||e===`date`||e===`month`}function Oi(n){return n.tagName===`INPUT`||n.tagName===`TEXTAREA`}function We(n,e,t,i){switch(t){case`name`:n.setAttribute(e,t,i);break;case`disabled`:case`readonly`:case`required`:i?n.setAttribute(e,t,``):n.removeAttribute(e,t);break;case`max`:case`min`:case`minLength`:case`maxLength`:i!==void 0?n.setAttribute(e,t,i.toString()):n.removeAttribute(e,t)}}var Wt=class{kind;context;control;message;constructor({kind:e,context:t,control:i}){this.kind=e,this.context=t,this.control=i}};var Pi=new b(``);var Li=new b(``,{factory:()=>la});var la=`always`;function hi(n,e,t=!0){let i=()=>{};e?.valueAccessor?.registerOnChange(i),e?.valueAccessor?.registerOnTouched(i),ut(n,e),n&&(e._invokeOnDestroyCallbacks(),n._registerOnCollectionChange(()=>{}))}function mt(n,e){n.forEach(t=>{t.registerOnValidatorChange&&t.registerOnValidatorChange(e)})}function en(n,e){let t=Di(n);e.validator!==null?n.setValidators(mi(t,e.validator)):typeof t==`function`&&n.setValidators([t]);let i=Fi(n);e.asyncValidator!==null?n.setAsyncValidators(mi(i,e.asyncValidator)):typeof i==`function`&&n.setAsyncValidators([i]);let r=()=>n.updateValueAndValidity();mt(e._rawValidators,r),mt(e._rawAsyncValidators,r)}function ut(n,e){let t=!1;if(n!==null){if(e.validator!==null){let r=Di(n);if(Array.isArray(r)&&r.length>0){let a=r.filter(o=>o!==e.validator);a.length!==r.length&&(t=!0,n.setValidators(a))}}if(e.asyncValidator!==null){let r=Fi(n);if(Array.isArray(r)&&r.length>0){let a=r.filter(o=>o!==e.asyncValidator);a.length!==r.length&&(t=!0,n.setAsyncValidators(a))}}}let i=()=>{};return mt(e._rawValidators,i),mt(e._rawAsyncValidators,i),t}function zi(n,e){en(n,e)}function da(n,e){return ut(n,e)}function ca(n){return Object.getPrototypeOf(n.constructor)===qr}function Bi(n,e){n._syncPendingControls(),e.forEach(t=>{let i=t.control;i.updateOn===`submit`&&i._pendingChange&&(t.viewToModelUpdate(i._pendingValue),i._pendingChange=!1)})}function tn(n,e){if(!e)return null;let t,i,r;return e.forEach(a=>{a.constructor===vi?t=a:ca(a)?i=a:r=a}),r||i||t||null}function ma(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}var ua=(()=>{class n{_validator=at;_onChange;get _enabled(){return this.enabledReactive()}enabledReactive=Dt$1(void 0);ngOnChanges(t){if(this.inputName in t){let i=this.normalizeInput(t[this.inputName].currentValue),r=this.enabled(i);this.enabledReactive.set(r),this._validator=r?this.createValidator(i):at,this._onChange?.()}}validate(t){return this._validator(t)}registerOnValidatorChange(t){this._onChange=t}enabled(t){return t!=null}static ɵfac=function(i){return new(i||n)};static ɵdir=Me({type:n,features:[Tl]})}return n})();var fa={provide:$e,useExisting:xi$1(()=>ji),multi:!0};var ji=(()=>{class n extends ua{required;inputName=`required`;normalizeInput=St$1;createValidator=t=>_i;enabled(t){return t}static ɵfac=(()=>{let t;return function(r){return(t||(t=ch(n)))(r||n)}})();static ɵdir=Me({type:n,selectors:[[``,`required`,``,`formControlName`,``,3,`type`,`checkbox`],[``,`required`,``,`formControl`,``,3,`type`,`checkbox`],[``,`required`,``,`ngModel`,``,3,`type`,`checkbox`]],hostVars:1,hostBindings:function(i,r){i&2&&Mo(`required`,r._enabled?``:null)},inputs:{required:`required`},standalone:!1,features:[pg([fa]),js]})}return n})();var ve=class extends st{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;customControlHost;userOnReset;resetSubscription;set onReset(e){this.userOnReset=e,this.subscribeToReset(this.control)}subscribeToReset(e){this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,e&&this.userOnReset&&(this.resetSubscription=e.events.subscribe(t=>{if(!(t instanceof Ue)||this.control!==e)return;let i=e.value;this.customControlBindings&&this.customControlHost&&(this.discardPendingCustomValue(e),this.customControlBindings.value=i,this.customControlHost.setCustomControlModelInput(i)),this.userOnReset?.(i)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this.isCustomControlBased?null:this._selectedValueAccessor??=tn(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(e,t,i){if(super(),this.injector=e,this.renderer=t,this.rawValueAccessors=i,i?.length)try{this.valueAccessor=this.selectedValueAccessor}catch{}this.injector?.get(ie)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let e=this.control,t=this.injector?.get(Cg);if(!e||!t)return;en(e,this);let i=t.markForCheck.bind(t);if(this.subscription=new te,this.subscription.add(()=>this.discardPendingCustomValue(e)),typeof e.registerOnChange==`function`){let r=(a,o)=>{this.discardPendingCustomValue(e),o&&this.viewToModelUpdate(a),i()};e.registerOnChange(r),this.subscription.add(()=>e._unregisterOnChange(r))}this.subscription.add(e.valueChanges.subscribe(i)),this.subscription.add(e.statusChanges.subscribe(i)),this.subscribeToReset(e),this.parseErrorsValidator&&e.addValidators(this.parseErrorsValidator)}ngControlCreate(e){!e.nativeElement.hasAttribute?.(`ngNoCva`)&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!e.customControl||(this.isCustomControlBased=!0,this.customControlHost=e,this.valueAccessor=null,this._selectedValueAccessor=null,e.listenToCustomControlModel(r=>{let a=this.control;a&&(a._pendingValue=r,a._pendingChange=!0,a._pendingDirty=!0,this.pendingCustomValue=r,this.hasPendingCustomValue=!0,a.updateOn===`change`&&this.updateControlFromCustom(a))}),e.listenToCustomControlOutput(`touch`,()=>{let r=this.control;r&&(r._pendingTouched=!0,r.updateOn===`blur`&&r._pendingChange&&this.updateControlFromCustom(r),r.updateOn!==`submit`&&r.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=Jt(e.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(r=>r instanceof ji))}updateControlFromCustom(e){let t=e._pendingValue;e._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=t),e._pendingDirty&&e.markAsDirty(),e.setValue(t,{emitModelToViewChange:!1}),this.viewToModelUpdate(e.value)}discardPendingCustomValue(e){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),e._pendingValue=e.value,e._pendingChange=!1,e._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(e){if(!this.isCustomControlBased)return;let t=this.control,i=this.customControlBindings;if(!t||!i)return;this.hasPendingCustomValue&&!t._pendingChange&&(i.value=this.pendingCustomValue,this.clearPendingCustomValue()),t._status(),t._errors(),Object.is(i.value,t.value)||(this.discardPendingCustomValue(t),i.value=t.value,e.setCustomControlModelInput(t.value)),this.bindControlProperty(e,i,`touched`,t.touched),this.bindControlProperty(e,i,`dirty`,t.dirty),this.bindControlProperty(e,i,`valid`,t.valid),this.bindControlProperty(e,i,`invalid`,t.invalid),this.bindControlProperty(e,i,`pending`,t.pending),this.bindControlProperty(e,i,`disabled`,t.disabled);let r=this.requiredValidatorViaDi;if(r){let o=this.isRequired;e.setInputOnDirectives(`required`,o,(d,f)=>f!==r&&d!==o)}else this.bindControlProperty(e,i,`required`,this.isRequired);let a=t.errors;if(i.errors!==a){i.errors=a;let o=this._convertErrors(a);e.setInputOnDirectives(`errors`,o)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}bindControlProperty(e,t,i,r){if(t[i]===r)return;t[i]=r;let a=e.setInputOnDirectives(i,r);this.isNativeFormElement&&!a&&(i===`disabled`||i===`required`)&&this.renderer&&We(this.renderer,e.nativeElement,i,r)}_convertErrors(e){if(e===null)return[];let t=this.control;return Object.entries(e).map(([i,r])=>new Wt({context:r,kind:i,control:t}))}setParseErrorSource(e){if(e===void 0)return;let t=null,i=cw(()=>{let r=e();return r.length===0?null:r.reduce((a,o)=>(a[o.kind]=o,a),{})});this.parseErrorsValidator=()=>(t=wr$1(i),t),ts(()=>{let r=i();r!==t&&(t=r,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(Cg)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(e){this.parseErrorsValidator&&(e?.removeValidators(this.parseErrorsValidator),e?.updateValueAndValidity({emitEvent:!1}))}};var qe=class extends ct{constructor(e,t,i){super(Ai(t),Ii(i,t)),this.controls=e,this._initObservables(),this._setUpdateStrategy(t),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(e,t){return this._find(e)||(this.controls[e]=t,t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange),t)}addControl(e,t,i={}){this.registerControl(e,t),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}removeControl(e,t={}){let i=this._find(e);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[e],this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}setControl(e,t,i={}){let r=this._find(e);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[e],t&&this.registerControl(e,t),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}contains(e){return this._find(e)?.enabled===!0}setValue(e,t={}){wr$1(()=>{sa(this,!0,e),Object.keys(e).forEach(i=>{oa(this,!0,i),this.controls[i].setValue(e[i],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t)})}patchValue(e,t={}){e!=null&&(Object.keys(e).forEach(i=>{let r=this._find(i);r&&r.patchValue(e[i],{onlySelf:!0,emitEvent:t.emitEvent})}),this.updateValueAndValidity(t))}reset(e={},t={}){this._forEachChild((i,r)=>{i.reset(e?e[r]:null,W$1(M({},t),{onlySelf:!0}))}),this._updatePristine(t,this),this._updateTouched(t,this),this.updateValueAndValidity(t),t?.emitEvent!==!1&&this._events.next(new Ue(this))}getRawValue(){return this._reduceChildren({},(e,t,i)=>(e[i]=t.getRawValue(),e))}_syncPendingControls(){let e=this._reduceChildren(!1,(t,i)=>i._syncPendingControls()?!0:t);return e&&this.updateValueAndValidity({onlySelf:!0}),e}_forEachChild(e){Object.keys(this.controls).forEach(t=>{let i=this.controls[t];i&&e(i,t)})}_setUpControls(){this._forEachChild(e=>{e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(e){for(let[t,i]of Object.entries(this.controls))if(this.contains(t)&&e(i))return!0;return!1}_reduceValue(){return this._reduceChildren({},(t,i,r)=>((i.enabled||this.disabled)&&(t[r]=i.value),t))}_reduceChildren(e,t){let i=e;return this._forEachChild((r,a)=>{i=t(i,r,a)}),i}_allControlsDisabled(){for(let e of Object.keys(this.controls))if(this.controls[e].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(e){return Ti(this.controls,e)?this.controls[e]:null}};var ha={provide:ge,useExisting:xi$1(()=>nn)};var je=Promise.resolve();var nn=(()=>{class n extends ge{callSetDisabledState;get submitted(){return wr$1(this.submittedReactive)}_submitted=cw(()=>this.submittedReactive());submittedReactive=Dt$1(!1);_directives=/* @__PURE__ */ new Set;form;ngSubmit=new me;options;constructor(t,i,r){super(),this.callSetDisabledState=r,this.form=new qe({},Zt(t),Qt(i))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(t){je.then(()=>{t.control=this._findContainer(t.path).registerControl(t.name,t.control),t._setupWithForm(this.callSetDisabledState),t.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(t)})}getControl(t){return this.form.get(t.path)}removeControl(t){je.then(()=>{this._findContainer(t.path)?.removeControl(t.name),this._directives.delete(t)})}addFormGroup(t){je.then(()=>{let i=this._findContainer(t.path),r=new qe({});zi(r,t),i.registerControl(t.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(t){je.then(()=>{this._findContainer(t.path)?.removeControl?.(t.name)})}getFormGroup(t){return this.form.get(t.path)}updateModel(t,i){je.then(()=>{this.form.get(t.path).setValue(i)})}setValue(t){this.control.setValue(t)}onSubmit(t){return this.submittedReactive.set(!0),Bi(this.form,this._directives),this.ngSubmit.emit(t),this.form._events.next(new dt(this.control)),t?.target?.method===`dialog`}onReset(){this.resetForm()}resetForm(t=void 0){this.form.reset(t),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(t){return t.pop(),t.length?this.form.get(t):this.form}static ɵfac=function(i){return new(i||n)(zt($e,10),zt(yi,10),zt(Li,8))};static ɵdir=Me({type:n,selectors:[[`form`,3,`ngNoForm`,``,3,`formGroup`,``,3,`formArray`,``],[`ng-form`],[``,`ngForm`,``]],hostBindings:function(i,r){i&1&&Zm(`submit`,function(o){return r.onSubmit(o)})(`reset`,function(){return r.onReset()})},inputs:{options:[0,`ngFormOptions`,`options`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[pg([ha]),js]})}return n})();function pi(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function bi(n){return typeof n==`object`&&n!==null&&Object.keys(n).length===2&&`value`in n&&`disabled`in n}var pa=class extends ct{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(e=null,t,i){super(Ai(t),Ii(i,t)),this._applyFormState(e),this._setUpdateStrategy(t),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),ft(t)&&(t.nonNullable||t.initialValueIsDefault)&&(bi(e)?this.defaultValue=e.value:this.defaultValue=e)}setValue(e,t={}){wr$1(()=>{this.value=this._pendingValue=e,this._onChange.length&&t.emitModelToViewChange!==!1&&this._onChange.forEach(i=>i(this.value,t.emitViewToModelChange!==!1)),this.updateValueAndValidity(t)})}patchValue(e,t={}){this.setValue(e,t)}reset(e=this.defaultValue,t={}){this._applyFormState(e),this.markAsPristine(t),this.markAsUntouched(t),this.setValue(this.value,t),t.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,t?.emitEvent!==!1&&this._events.next(new Ue(this))}_updateValue(){}_anyControls(e){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(e){this._onChange.push(e)}_unregisterOnChange(e){pi(this._onChange,e)}registerOnDisabledChange(e){this._onDisabledChange.push(e)}_unregisterOnDisabledChange(e){pi(this._onDisabledChange,e)}_forEachChild(e){}_syncPendingControls(){return this.updateOn===`submit`&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(e){bi(e)?(this.value=this._pendingValue=e.value,e.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=e}};var ba=n=>n instanceof pa;var ga=(()=>{class n extends ge{callSetDisabledState;get submitted(){return wr$1(this._submittedReactive)}set submitted(t){this._submittedReactive.set(t)}_submitted=cw(()=>this._submittedReactive());_submittedReactive=Dt$1(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(t,i,r){super(),this.callSetDisabledState=r,this._setValidators(t),this._setAsyncValidators(i)}ngOnChanges(t){this.onChanges(t)}ngOnDestroy(){this.onDestroy()}onChanges(t){if(!this.form)throw new y(1052,!1);Object.hasOwn(t,`form`)&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(ut(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(t){let i=this.form.get(t.path);if(!i)throw new y(-1055,!1);return t._setupWithForm(i,this.callSetDisabledState),i.updateValueAndValidity({emitEvent:!1}),this.directives.push(t),i}getControl(t){return this.form.get(t.path)}removeControl(t){hi(t.control||null,t,!1),ma(this.directives,t)}addFormGroup(t){this._setUpFormContainer(t)}removeFormGroup(t){this._cleanUpFormContainer(t)}getFormGroup(t){return this.form.get(t.path)}getFormArray(t){return this.form.get(t.path)}addFormArray(t){this._setUpFormContainer(t)}removeFormArray(t){this._cleanUpFormContainer(t)}updateModel(t,i){this.form.get(t.path).setValue(i)}onReset(){this.resetForm()}resetForm(t=void 0,i={}){this.form.reset(t,i),this._submittedReactive.set(!1)}onSubmit(t){return this.submitted=!0,Bi(this.form,this.directives),this.ngSubmit.emit(t),this.form._events.next(new dt(this.control)),t?.target?.method===`dialog`}_updateDomValue(){this.directives.forEach(t=>{let i=t.control,r=this.form.get(t.path);i!==r&&(hi(i||null,t),ba(r)&&t._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(t){let i=this.form.get(t.path);zi(i,t),i.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(t){let i=this.form?.get(t.path);i&&da(i,t)&&i.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){en(this.form,this),this._oldForm&&ut(this._oldForm,this)}static ɵfac=function(i){return new(i||n)(zt($e,10),zt(yi,10),zt(Li,8))};static ɵdir=Me({type:n,features:[js,Tl]})}return n})();var va={provide:ge,useExisting:xi$1(()=>rn)};var rn=(()=>{class n extends ga{form=null;ngSubmit=new me;get control(){return this.form}static ɵfac=(()=>{let t;return function(r){return(t||(t=ch(n)))(r||n)}})();static ɵdir=Me({type:n,selectors:[[``,`formGroup`,``]],hostBindings:function(i,r){i&1&&Zm(`submit`,function(o){return r.onSubmit(o)})(`reset`,function(){return r.onReset()})},inputs:{form:[0,`formGroup`,`form`]},outputs:{ngSubmit:`ngSubmit`},exportAs:[`ngForm`],standalone:!1,features:[pg([va]),js]})}return n})();var _n=Symbol(`FIELD_TREE`);var an=0;function ya(){return an}function X(n,e){return(...t)=>{try{return an=e,n(...t)}finally{an=0}}}function _a(n){return!n}function Hi(n){return n}function Z(n){return Array.isArray(n)}function pt(n){return(typeof n==`object`||typeof n==`function`)&&n!=null}var ae=Symbol();var St=Symbol();var Ye=class{predicates;fns=[];constructor(e){this.predicates=e}push(e){this.fns.push(Gi(this.predicates,e))}mergeIn(e){let t=this.predicates?e.fns.map(i=>Gi(this.predicates,i)):e.fns;this.fns.push(...t)}hasRules(){return this.fns.length>0}};var bt=class extends Ye{get defaultValue(){return!1}compute(e){return this.fns.some(t=>{let i=t(e);return i&&i!==St})}};var xe=class n extends Ye{ignore;static ignoreNull(e){return new n(e,t=>t===null)}constructor(e,t){super(e),this.ignore=t}get defaultValue(){return[]}compute(e){return this.fns.reduce((t,i)=>{let r=i(e);return r===void 0||r===St?t:Z(r)?[...t,...this.ignore?r.filter(a=>!this.ignore(a)):r]:this.ignore&&this.ignore(r)?t:[...t,r]},[])}};var on=class extends xe{constructor(e){super(e,void 0)}};var sn=class extends Ye{key;get defaultValue(){return this.key.reducer.getInitial()}constructor(e,t){super(e),this.key=t}compute(e){if(this.fns.length===0)return this.key.reducer.getInitial();let t=this.key.reducer.getInitial();for(let i=0;i<this.fns.length;i++){let r=this.fns[i](e);r!==St&&(t=this.key.reducer.reduce(t,r))}return t}};function Gi(n,e){return n.length===0?e:t=>{for(let i of n){let r=t.stateOf(i.path),a=wr$1(r.structure.pathKeys).length-i.depth;for(let o=0;o<a;o++)r=r.structure.parent;if(!i.fn(r.context))return St}return e(t)}}var Ce=class{predicates;hidden;disabledReasons;readonly;syncErrors;syncTreeErrors;asyncErrors;metadata=/* @__PURE__ */ new Map;constructor(e){this.predicates=e,this.hidden=new bt(e),this.disabledReasons=new on(e),this.readonly=new bt(e),this.syncErrors=xe.ignoreNull(e),this.syncTreeErrors=xe.ignoreNull(e),this.asyncErrors=xe.ignoreNull(e)}hasAnyLogic(){return this.hidden.hasRules()||this.disabledReasons.hasRules()||this.readonly.hasRules()||this.syncErrors.hasRules()||this.syncTreeErrors.hasRules()||this.asyncErrors.hasRules()||this.metadata.size>0}hasMetadata(e){return this.metadata.has(e)}hasMetadataKeys(){return this.metadata.size>0}getMetadataKeys(){return this.metadata.keys()}getMetadata(e){return this.metadata.has(e)||this.metadata.set(e,new sn(this.predicates,e)),this.metadata.get(e)}mergeIn(e){this.hidden.mergeIn(e.hidden),this.disabledReasons.mergeIn(e.disabledReasons),this.readonly.mergeIn(e.readonly),this.syncErrors.mergeIn(e.syncErrors),this.syncTreeErrors.mergeIn(e.syncTreeErrors),this.asyncErrors.mergeIn(e.asyncErrors);for(let t of e.getMetadataKeys()){let i=e.metadata.get(t);this.getMetadata(t).mergeIn(i)}}};var gt=class{depth;constructor(e){this.depth=e}build(){return new vt(this,[],0)}};var Se=class n extends gt{constructor(e){super(e)}current;all=[];addHiddenRule(e){this.getCurrent().addHiddenRule(e)}addDisabledReasonRule(e){this.getCurrent().addDisabledReasonRule(e)}addReadonlyRule(e){this.getCurrent().addReadonlyRule(e)}addSyncErrorRule(e){this.getCurrent().addSyncErrorRule(e)}addSyncTreeErrorRule(e){this.getCurrent().addSyncTreeErrorRule(e)}addAsyncErrorRule(e){this.getCurrent().addAsyncErrorRule(e)}addMetadataRule(e,t){this.getCurrent().addMetadataRule(e,t)}getChild(e){if(e===ae){let t=this.getCurrent().children;t.size>(t.has(ae)?1:0)&&(this.current=void 0)}return this.getCurrent().getChild(e)}hasLogic(e){return this===e?!0:this.all.some(({builder:t})=>t.hasLogic(e))}hasRules(){return this.all.length>0}anyChildHasLogic(){return this.all.some(({builder:e})=>e.anyChildHasLogic())}mergeIn(e,t){t?this.all.push({builder:e,predicate:{fn:X(t.fn,this.depth),path:t.path}}):this.all.push({builder:e}),this.current=void 0}getCurrent(){return this.current===void 0&&(this.current=new Xe(this.depth),this.all.push({builder:this.current})),this.current}static newRoot(){return new n(0)}};var Xe=class extends gt{logic=new Ce([]);children=/* @__PURE__ */ new Map;constructor(e){super(e)}addHiddenRule(e){this.logic.hidden.push(X(e,this.depth))}addDisabledReasonRule(e){this.logic.disabledReasons.push(X(e,this.depth))}addReadonlyRule(e){this.logic.readonly.push(X(e,this.depth))}addSyncErrorRule(e){this.logic.syncErrors.push(X(e,this.depth))}addSyncTreeErrorRule(e){this.logic.syncTreeErrors.push(X(e,this.depth))}addAsyncErrorRule(e){this.logic.asyncErrors.push(X(e,this.depth))}addMetadataRule(e,t){this.logic.getMetadata(e).push(X(t,this.depth))}getChild(e){return this.children.has(e)||this.children.set(e,new Se(this.depth+1)),this.children.get(e)}hasLogic(e){return this===e}hasRules(){return this.logic.hasAnyLogic()||this.children.size>0}anyChildHasLogic(){for(let e of this.children.values())if(e.hasRules())return!0;return!1}};var vt=class n{builder;predicates;depth;logic;constructor(e,t,i){this.builder=e,this.predicates=t,this.depth=i,this.logic=e?xa(e,t,i):new Ce([])}getChild(e){let t=this.builder?$i(this.builder,e):[];if(t.length===0)return new n(void 0,[],this.depth+1);if(t.length===1){let{builder:i,predicates:r}=t[0];return new n(i,[...this.predicates,...r.map(a=>dn(a,this.depth))],this.depth+1)}else return new ln(t.map(({builder:r,predicates:a})=>new n(r,[...this.predicates,...a.map(o=>dn(o,this.depth))],this.depth+1)))}hasLogic(e){return this.builder?this.builder.hasLogic(e):!1}hasRules(){return this.builder?this.builder.hasRules():!1}anyChildHasLogic(){return this.builder?this.builder.anyChildHasLogic():!1}};var ln=class n{all;logic;constructor(e){this.all=e,this.logic=new Ce([]);for(let t of e)this.logic.mergeIn(t.logic)}getChild(e){return new n(this.all.flatMap(t=>t.getChild(e)))}hasLogic(e){return this.all.some(t=>t.hasLogic(e))}hasRules(){return this.all.some(e=>e.hasRules())}anyChildHasLogic(){return this.all.some(e=>e.anyChildHasLogic())}};function $i(n,e){if(n instanceof Se)return n.all.flatMap(({builder:t,predicate:i})=>{let r=$i(t,e);return i?r.map(({builder:a,predicates:o})=>({builder:a,predicates:[...o,i]})):r});if(n instanceof Xe)return[...e!==ae&&n.children.has(ae)?[{builder:n.getChild(ae),predicates:[]}]:[],...n.children.has(e)?[{builder:n.getChild(e),predicates:[]}]:[]];throw new y(1909,!1)}function xa(n,e,t){let i=new Ce(e);if(n instanceof Se){let r=n.all.map(({builder:a,predicate:o})=>new vt(a,o?[...e,dn(o,t)]:e,t));for(let a of r)i.mergeIn(a.logic)}else if(n instanceof Xe)i.mergeIn(n.logic);else throw new y(1909,!1);return i}function dn(n,e){return W$1(M({},n),{depth:e})}var Wi=Symbol(`PATH`);var U=class n{keys;parent;keyInParent;root;children=/* @__PURE__ */ new Map;fieldPathProxy=new Proxy(this,Ca);logicBuilder;constructor(e,t,i,r){this.keys=e,this.parent=i,this.keyInParent=r,this.root=t??this,i||(this.logicBuilder=Se.newRoot())}get builder(){return this.logicBuilder?this.logicBuilder:this.parent.builder.getChild(this.keyInParent)}getChild(e){return this.children.has(e)||this.children.set(e,new n([...this.keys,e],this.root,this,e)),this.children.get(e)}mergeIn(e,t){let i=e.compile();this.builder.mergeIn(i.builder,t)}static unwrapFieldPath(e){return e[Wi]}static newRoot(){return new n([],void 0,void 0,void 0)}};var Ca={get(n,e){return e===Wi?n:n.getChild(e).fieldPathProxy}};var ht;var Ke=/* @__PURE__ */ new Map;var yt=class n{schemaFn;constructor(e){this.schemaFn=e}compile(){if(Ke.has(this))return Ke.get(this);let e=U.newRoot();Ke.set(this,e);let t=ht;try{ht=e,this.schemaFn(e.fieldPathProxy)}finally{ht=t}return e}static create(e){return e instanceof n?e:new n(e)}static rootCompile(e){try{return Ke.clear(),e===void 0?U.newRoot():e instanceof n?e.compile():new n(e).compile()}finally{Ke.clear()}}};function Sa(n){return n instanceof yt||typeof n==`function`}function xn(n){if(ht!==U.unwrapFieldPath(n).root)throw new y(1908,!1)}function Cn(n,e,t){return xn(n),U.unwrapFieldPath(n).builder.addMetadataRule(e,t),e}var Ne={list(){return{reduce:(n,e)=>e===void 0?n:[...n,e],getInitial:()=>[]}},min(){return{reduce:(n,e)=>e===void 0||Number.isNaN(Number(e))?n:n===void 0||e<n?e:n,getInitial:()=>{}}},max(){return{reduce:(n,e)=>e===void 0||Number.isNaN(Number(e))?n:n===void 0||e>n?e:n,getInitial:()=>{}}},or(){return{reduce:(n,e)=>n||e,getInitial:()=>!1}},and(){return{reduce:(n,e)=>n&&e,getInitial:()=>!0}},override:Na};function Na(n){return{reduce:(e,t)=>t,getInitial:()=>n?.()}}var Sn=Symbol(`IS_ASYNC_VALIDATION_RESOURCE`);var _t=class{reducer;create;brand;[Sn];constructor(e,t){this.reducer=e,this.create=t}};function Q(n){return new _t(n??Ne.override())}function Nn(){return Q()}var wn=Q(Ne.or());var Ki=Nn();var Yi=Nn();var Xi=Q(Ne.max());var Zi=Q(Ne.min());var Qi=Q(Ne.list());function k(n,e){if(n===e)return!0;if(!n||!e||n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(!Object.is(n[t],e[t]))return!1;return!0}function wa(n){return n.errors().length>0?`invalid`:n.pending()?`unknown`:`valid`}var cn=class{node;constructor(e){this.node=e}rawSyncTreeErrors=cw(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncTreeErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawSyncTreeErrors()??[]],{equal:k});syncErrors=cw(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.syncErrors.compute(this.node.context),...this.syncTreeErrors(),...Ma(this.node.submitState.submissionErrors())],{equal:k});syncValid=cw(()=>this.shouldSkipValidation()?!0:this.node.structure.reduceChildren(this.syncErrors().length===0,(e,t)=>t&&e.validationState.syncValid(),_a));syncTreeErrors=cw(()=>this.rawSyncTreeErrors().filter(e=>e.fieldTree===this.node.fieldTree),{equal:k});rawAsyncErrors=cw(()=>this.shouldSkipValidation()?[]:[...this.node.logicNode.logic.asyncErrors.compute(this.node.context),...this.node.structure.parent?.validationState.rawAsyncErrors()??[]],{equal:k});asyncErrors=cw(()=>this.shouldSkipValidation()?[]:this.rawAsyncErrors().filter(e=>e===`pending`||e.fieldTree===this.node.fieldTree),{equal:k});parseErrors=cw(()=>this.node.formFieldBindings().flatMap(e=>e.parseErrors()),{equal:k});errors=cw(()=>[...this.parseErrors(),...this.syncErrors(),...this.asyncErrors().filter(e=>e!==`pending`)],{equal:k});errorSummary=cw(()=>{let e=this.node.structure.reduceChildren(this.errors(),(t,i)=>[...i,...t.errorSummary()]);return wr$1(()=>e.sort(Ea)),e},{equal:k});pending=cw(()=>this.node.structure.reduceChildren(this.asyncErrors().includes(`pending`),(e,t)=>t||e.validationState.pending()));status=cw(()=>{if(this.shouldSkipValidation())return`valid`;let e=wa(this);return this.node.structure.reduceChildren(e,(t,i)=>i===`invalid`||t.validationState.status()===`invalid`?`invalid`:i===`unknown`||t.validationState.status()===`unknown`?`unknown`:`valid`,t=>t===`invalid`)});valid=cw(()=>this.status()===`valid`);invalid=cw(()=>this.status()===`invalid`);shouldSkipValidation=cw(()=>this.node.hidden()||this.node.disabled()||this.node.readonly()||this.node.structure.isOrphaned())};function Ma(n){return n===void 0?[]:Z(n)?n:[n]}function Ji(n,e){if(Z(n))for(let t of n)t.fieldTree??=e;else n&&(n.fieldTree??=e);return n}function Ui(n){return n.formField?n.formField.element:n.fieldTree().formFieldBindings().reduce((e,t)=>!e||!t.element?e??t.element:e.compareDocumentPosition(t.element)&Node.DOCUMENT_POSITION_PRECEDING?t.element:e,void 0)}function Ea(n,e){let t=Ui(n),i=Ui(e);return t===i?0:t===void 0||i===void 0?t===void 0?1:-1:t.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_PRECEDING?1:-1}var mn=Q();var un=class{node;cache=/* @__PURE__ */ new WeakMap;constructor(e){this.node=e,this.fieldTreeOf=this.fieldTreeOf.bind(this),this.stateOf=this.stateOf.bind(this)}resolve(e){if(!this.cache.has(e)){let t=cw(()=>{let i=U.unwrapFieldPath(e),r=this.node,a=ya();for(;a>0||!r.structure.logic.hasLogic(i.root.builder);)if(a--,r=r.structure.parent,r===void 0)throw new y(1900,!1);for(let o of i.keys)if(r=r.structure.getChild(o),r===void 0)throw new y(1901,!1);return r.fieldTree});this.cache.set(e,t)}return this.cache.get(e)()}get fieldTree(){return this.node.fieldProxy}get state(){return this.node}get value(){return this.node.structure.value}get key(){return this.node.structure.keyInParent}get pathKeys(){return this.node.structure.pathKeys}index=cw(()=>{let e=this.key();if(!Z(wr$1(this.node.structure.parent.value)))throw new y(1906,!1);return Number(e)});fieldTreeOf(e){return this.resolve(e)}stateOf(e){return this.resolve(e)()}valueOf=e=>{let t=this.resolve(e)().value();if(Ri(t))throw new y(1907,!1);return t}};var fn=class{node;metadata=/* @__PURE__ */ new Map;constructor(e){this.node=e}runMetadataCreateLifecycle(){if(!this.node.logicNode.logic.hasMetadataKeys())return;let e=dw();e&&fw(!1);try{wr$1(()=>{for(let t of this.node.logicNode.logic.getMetadataKeys())t.create&&er$1(this.node.structure.injector,()=>{let i=this.node.logicNode.logic.getMetadata(t),r=t.create(this.node,cw(()=>i.compute(this.node.context)));this.metadata.set(t,r)})})}finally{e&&fw(!0)}}get(e){if(this.has(e)&&!this.metadata.has(e)){if(e.create)throw new y(1912,!1);let t=this.node.logicNode.logic.getMetadata(e);this.metadata.set(e,cw(()=>t.compute(this.node.context)))}return this.metadata.get(e)}has(e){return this.node.logicNode.logic.hasMetadata(e)}};var Da={get(n,e,t){if(e===_n)return!0;let i=n(),r=i.structure.getChild(e);if(r!==void 0)return r.fieldTree;let a=wr$1(i.value);if(Z(a)){if(e===`length`)return i.value().length;if(e===Symbol.iterator)return()=>(i.value(),Array.prototype[Symbol.iterator].apply(i.fieldTree))}if(pt(a)&&e===Symbol.iterator)return function*(){for(let o in t)yield[o,t[o]]}},getOwnPropertyDescriptor(n,e){let t=wr$1(n().value),i=Reflect.getOwnPropertyDescriptor(t,e);return i&&!i.configurable&&(i.configurable=!0),i},ownKeys(n){let e=wr$1(n().value);return typeof e==`object`&&e!==null?Reflect.ownKeys(e):[]}};function Fa(n,e){let t=cw(()=>n()[e()]);return t[K$1]=n[K$1],t.set=i=>{Object.is(wr$1(t),i)||n.update(r=>Aa(r,i,e()))},t.update=i=>{t.set(i(wr$1(t)))},t.asReadonly=()=>t,t}function Aa(n,e,t){if(Z(n)){let i=[...n];return i[t]=e,i}else return W$1(M({},n),{[t]:e})}var _e=Symbol(``);var er=cw(()=>!1);var xt=class{logic;node;createChildNode;identitySymbol=Symbol();_injector=void 0;_anyChildHasLogic;get injector(){return this._injector??=q.create({providers:[],parent:this.fieldManager.injector}),this._injector}constructor(e,t,i){this.logic=e,this.node=t,this.createChildNode=i}children(){this.ensureChildrenMap();let e=this.childrenMap();return e===void 0?[]:Array.from(e.byPropertyKey.values()).map(t=>wr$1(t.reader))}materializedChildren(){let e=this.childrenMap();return e===void 0?[]:Array.from(e.byPropertyKey.values()).map(t=>t.node)}_areChildrenMaterialized(){return wr$1(this.childrenMap)!==void 0}ensureChildrenMap(){this._areChildrenMaterialized()||wr$1(()=>{this.childrenMap.update(e=>this.computeChildrenMap(this.value(),e,!0))})}getChild(e){this.ensureChildrenMap();let t=e.toString(),i=wr$1(this.childrenMap)?.byPropertyKey.get(t)?.reader;return i||(i=this.createReader(t)),i()}reduceChildren(e,t,i){let r=this.childrenMap();if(!r)return e;let a=e;for(let o of r.byPropertyKey.values()){if(i?.(a))break;a=t(wr$1(o.reader),a)}return a}destroy(){this._injector?.destroy()}createKeyOrOrphanSignals(e,t,i){if(e===`root`)return{keyInParent:tr,isOrphaned:er};let r=this.parent,a=i,o=cw(()=>{if(r.structure.isOrphaned())return _e;let h=r.structure.childrenMap();if(!h)return _e;let C=h.byPropertyKey.get(a);if(C&&C.node===this.node)return a;if(t===void 0)return _e;for(let[D,ee]of h.byPropertyKey)if(ee.node===this.node)return a=D;return _e}),d=cw(()=>o()===_e);return{keyInParent:cw(()=>{let h=o();if(h===_e)throw t===void 0?new y(-1902,!1):new y(1904,!1);return h}),isOrphaned:d}}createChildrenMap(){return uw({source:this.value,computation:(e,t)=>this.computeChildrenMap(e,t?.value,!1)})}computeChildrenMap(e,t,i){if(!pt(e)||!i&&t===void 0&&!(this._anyChildHasLogic??=this.logic.anyChildHasLogic()))return;t??={byPropertyKey:/* @__PURE__ */ new Map};let r,a=Z(e);t!==void 0&&(a?r=Va(t,e,this.identitySymbol):r=Ra(t,e));for(let o of Object.keys(e)){let d,f=e[o];if(f===void 0){t.byPropertyKey.has(o)&&(r??=M({},t),r.byPropertyKey.delete(o));continue}a&&pt(f)&&!Z(f)&&(d=f[this.identitySymbol]??=Symbol(``));let h;d&&(t.byTrackingKey?.has(d)||(r??=M({},t),r.byTrackingKey??=/* @__PURE__ */ new Map,r.byTrackingKey.set(d,this.createChildNode(o,d,a))),h=(r??t).byTrackingKey.get(d));let C=t.byPropertyKey.get(o);C===void 0?(r??=M({},t),r.byPropertyKey.set(o,{reader:this.createReader(o),node:h??this.createChildNode(o,d,a)})):h&&h!==C.node&&(r??=M({},t),C.node=h)}return r??t}createReader(e){return cw(()=>this.childrenMap()?.byPropertyKey.get(e)?.node)}};var hn=class extends xt{fieldManager;value;get parent(){}get root(){return this.node}get pathKeys(){return Ia}get keyInParent(){return tr}isOrphaned=er;childrenMap;constructor(e,t,i,r,a){super(t,e,a),this.fieldManager=i,this.value=r,this.childrenMap=this.createChildrenMap()}};var pn=class extends xt{logic;parent;root;pathKeys;keyInParent;value;childrenMap;isOrphaned;get fieldManager(){return this.root.structure.fieldManager}constructor(e,t,i,r,a,o){super(t,e,o),this.logic=t,this.parent=i,this.root=this.parent.structure.root;let d=this.createKeyOrOrphanSignals(`child`,r,a);this.isOrphaned=d.isOrphaned,this.keyInParent=d.keyInParent,this.pathKeys=cw(()=>[...i.structure.pathKeys(),this.keyInParent()]),this.value=Fa(this.parent.structure.value,this.keyInParent),this.childrenMap=this.createChildrenMap(),this.fieldManager.structures.add(this)}};var Ia=cw(()=>[]);var tr=cw(()=>{throw new y(1905,!1)});function Va(n,e,t){let i,r=new Set(n.byPropertyKey.keys()),a=n.byTrackingKey&&new Set(n.byTrackingKey.keys());for(let o=0;o<e.length;o++){let d=e[o];r.delete(o.toString()),a&&pt(d)&&Object.hasOwn(d,t)&&a.delete(d[t])}if(r.size>0){i??=M({},n);for(let o of r)i.byPropertyKey.delete(o)}if(a&&a.size>0){i??=M({},n);for(let o of a)i.byTrackingKey.delete(o)}return i}function Ra(n,e){let t;for(let i of n.byPropertyKey.keys())Object.hasOwn(e,i)||(t??=M({},n),t.byPropertyKey.delete(i));return t}var bn=class{node;selfSubmitting=Dt$1(!1);submissionErrors;constructor(e){this.node=e,this.submissionErrors=uw({source:this.node.structure.value,computation:()=>[]})}submitting=cw(()=>this.selfSubmitting()||(this.node.structure.parent?.submitting()??!1))};var Ze=class{structure;validationState;metadataState;nodeState;submitState;fieldAdapter;controlValue;_context=void 0;get context(){return this._context??=new un(this)}fieldProxy=new Proxy(()=>this,Da);pathNode;constructor(e){this.pathNode=e.pathNode,this.fieldAdapter=e.fieldAdapter,this.structure=this.fieldAdapter.createStructure(this,e),this.validationState=this.fieldAdapter.createValidationState(this,e),this.nodeState=this.fieldAdapter.createNodeState(this,e),this.metadataState=new fn(this),this.submitState=new bn(this),this.controlValue=this.controlValueSignal(),this.metadataState.runMetadataCreateLifecycle()}focusBoundControl(e){this.getBindingForFocus()?.focus(e)}getBindingForFocus(){return this.formFieldBindings().filter(t=>t.focus!==void 0).reduce(qi,void 0)||this.structure.children().map(t=>t.getBindingForFocus()).reduce(qi,void 0)}pendingSync=uw({source:()=>this.value(),computation:(e,t)=>{t?.value?.abort()}});get fieldTree(){return this.fieldProxy}get logicNode(){return this.structure.logic}get value(){return this.structure.value}get keyInParent(){return this.structure.keyInParent}get errors(){return this.validationState.errors}get parseErrors(){return this.validationState.parseErrors}get errorSummary(){return this.validationState.errorSummary}get pending(){return this.validationState.pending}get valid(){return this.validationState.valid}get invalid(){return this.validationState.invalid}get dirty(){return this.nodeState.dirty}get touched(){return this.nodeState.touched}get disabled(){return this.nodeState.disabled}get disabledReasons(){return this.nodeState.disabledReasons}get hidden(){return this.nodeState.hidden}get readonly(){return this.nodeState.readonly}get formFieldBindings(){return this.nodeState.formFieldBindings}get submitting(){return this.submitState.submitting}get name(){return this.nodeState.name}get max(){let e=this.metadata(Yi)?.();return e?this.metadata(e):void 0}get maxLength(){return this.metadata(Zi)}get min(){let e=this.metadata(Ki)?.();return e?this.metadata(e):void 0}get minLength(){return this.metadata(Xi)}get pattern(){return this.metadata(Qi)??Ta}get required(){return this.metadata(wn)??ka}metadata(e){return this.metadataState.get(e)}getError(e){return this.errors().find(t=>t.kind===e)}hasMetadata(e){return this.metadataState.has(e)}markAsTouched(e){this.structure.isOrphaned()||wr$1(()=>{this.markAsTouchedInternal(e)})}markAsTouchedInternal(e){if(this.structure.isOrphaned())return;let t=this.validationState.shouldSkipValidation();if(t||this.nodeState.markAsTouched(),this.flushSync(),e?.skipDescendants)return;let i=t?this.structure.materializedChildren():this.structure.children();for(let r of i)r.markAsTouchedInternal()}markAsDirty(){this.nodeState.markAsDirty()}markAsPristine(){this.nodeState.markAsPristine()}markAsUntouched(){this.nodeState.markAsUntouched()}reset(e){wr$1(()=>this._reset(e))}_reset(e){this.pendingSync()?.abort(),e!==void 0&&this.value.set(e),this.controlValue.rawSet(this.value()),this.nodeState.markAsUntouched(),this.nodeState.markAsPristine();for(let t of this.formFieldBindings())t.reset();for(let t of this.structure.materializedChildren())t._reset()}reloadValidation(){wr$1(()=>this._reloadValidation())}_reloadValidation(){let e=this.logicNode.logic.getMetadataKeys();for(let t of e)t[Sn]&&this.metadata(t).reload?.();for(let t of this.structure.children())t._reloadValidation()}controlValueSignal(){let e=uw(this.value);e.rawSet=e.set,e.set=i=>{e.rawSet(i),this.markAsDirty(),this.debounceSync()};let t=e.update;return e.update=i=>{t(i),this.markAsDirty(),this.debounceSync()},e}sync(){this.value.set(this.controlValue())}flushSync(){let e=this.pendingSync();e&&!e.signal.aborted&&(e.abort(),this.sync())}async debounceSync(){let e=wr$1(()=>(this.pendingSync()?.abort(),this.nodeState.debouncer()));if(e){let t=new AbortController,i=e(t.signal);if(i&&(this.pendingSync.set(t),await i,t.signal.aborted))return}this.structure.isOrphaned()||this.sync()}static newRoot(e,t,i,r){return r.newRoot(e,t,i,r)}createStructure(e){return e.kind===`root`?new hn(this,e.logic,e.fieldManager,e.value,this.newChild.bind(this)):new pn(this,e.logic,e.parent,e.identityInParent,e.initialKeyInParent,this.newChild.bind(this))}newChild(e,t,i){let r,a;return i?(r=this.pathNode.getChild(ae),a=this.structure.logic.getChild(ae)):(r=this.pathNode.getChild(e),a=this.structure.logic.getChild(e)),this.fieldAdapter.newChild({kind:`child`,parent:this,pathNode:r,logic:a,initialKeyInParent:e,identityInParent:t,fieldAdapter:this.fieldAdapter})}};var Ta=cw(()=>[]);var ka=cw(()=>!1);function qi(n,e){return n?e&&n.element.compareDocumentPosition(e.element)&Node.DOCUMENT_POSITION_PRECEDING?e:n:e}var gn=class{node;selfTouched=Dt$1(!1);selfDirty=Dt$1(!1);markAsTouched(){this.selfTouched.set(!0)}markAsDirty(){this.selfDirty.set(!0)}markAsPristine(){this.selfDirty.set(!1)}markAsUntouched(){this.selfTouched.set(!1)}formFieldBindings=Dt$1([]);constructor(e){this.node=e}dirty=cw(()=>{let e=this.selfDirty()&&!this.isNonInteractive();return this.node.structure.reduceChildren(e,(t,i)=>i||t.nodeState.dirty(),Hi)});touched=cw(()=>{let e=this.selfTouched()&&!this.isNonInteractive();return this.node.structure.reduceChildren(e,(t,i)=>i||t.nodeState.touched(),Hi)});disabledReasons=cw(()=>[...this.node.structure.parent?.nodeState.disabledReasons()??[],...this.node.logicNode.logic.disabledReasons.compute(this.node.context)],{equal:k});disabled=cw(()=>!!this.disabledReasons().length);readonly=cw(()=>(this.node.structure.parent?.nodeState.readonly()||this.node.logicNode.logic.readonly.compute(this.node.context))??!1);hidden=cw(()=>(this.node.structure.parent?.nodeState.hidden()||this.node.logicNode.logic.hidden.compute(this.node.context))??!1);name=cw(()=>{let e=this.node.structure.parent;return e?`${e.name()}.${this.node.structure.keyInParent()}`:this.node.structure.fieldManager.rootName});debouncer=cw(()=>{if(this.node.logicNode.logic.hasMetadata(mn)){let t=this.node.logicNode.logic.getMetadata(mn).compute(this.node.context);if(t)return i=>t(this.node.context,i)}return this.node.structure.parent?.nodeState.debouncer?.()});isNonInteractive=cw(()=>this.hidden()||this.disabled()||this.readonly())};var vn=class{newRoot(e,t,i,r){return new Ze({kind:`root`,fieldManager:e,value:t,pathNode:i,logic:i.builder.build(),fieldAdapter:r})}newChild(e){return new Ze(e)}createNodeState(e){return new gn(e)}createValidationState(e){return new cn(e)}createStructure(e,t){return e.createStructure(t)}};var yn=class{injector;rootName;submitOptions;constructor(e,t,i){this.injector=e,this.rootName=t??`${this.injector.get(Vt)}.form${Oa++}`,this.submitOptions=i}structures=/* @__PURE__ */ new Set;createFieldManagementEffect(e){ts(()=>{let t=/* @__PURE__ */ new Set;this.markStructuresLive(e,t);for(let i of this.structures)t.has(i)||(this.structures.delete(i),wr$1(()=>i.destroy()))},{injector:this.injector})}markStructuresLive(e,t){t.add(e);for(let i of e.materializedChildren())this.markStructuresLive(i.structure,t)}};var Oa=0;var nr=new b(``);function Pa(n){let e=n[0],t,i;return Sa(n[1])?(t=n[1],i=n[2]):i=n[1]&&n[2]?M(M({},n[1]),n[2]):n[1]??n[2],[e,t,i]}function La(...n){let[e,t,i]=Pa(n),r=i?.injector??h(q),a=er$1(r,()=>yt.rootCompile(t)),o=new yn(r,i?.name,i?.submission),d=i?.adapter??new vn,f=Ze.newRoot(o,e,a,d);o.createFieldManagementEffect(f.structure);let{experimentalWebMcpTool:h$1}=i??{};if(h$1){let C=er$1(r,()=>h(nr,{optional:!0}));C&&er$1(r,()=>C(f.fieldTree,{name:h$1.name,description:h$1.description,annotations:h$1.annotations}))}return f.fieldTree}var Ct=class{kind=`compat`;control;fieldTree;context;message;constructor({context:e,kind:t,control:i}){this.context=e,this.kind=t,this.control=i}};function ir(n){if(n.length===0)return null;let e={};for(let t of n)e[t.kind]=t instanceof Ct?t.context:t;return e}function rr(n,e){return n===null?[]:Object.entries(n).map(([t,i])=>new Ct({context:i,kind:t,control:e}))}function Qe(n){return typeof n==`function`&&n[_n]===!0}var za=new b(``);function ar(n,e){return n instanceof Function?n(e):n}function Ba(n){return typeof n==`number`?!Number.isFinite(n):n===``||n===!1||n==null}function or(n){return n===void 0?[]:Array.isArray(n)?n:[n]}function Fn(n,e){xn(n),U.unwrapFieldPath(n).builder.addSyncErrorRule(i=>Ji(e(i),i.fieldTree))}function ja(n){return new Mn(n)}var Nt=class{__brand=void 0;kind=``;fieldTree;message;constructor(e){e&&Object.assign(this,e)}};var Mn=class extends Nt{kind=`required`};var wt=class extends Nt{kind=`parse`};function _s(n,e){let t=Cn(n,Q(),i=>e?.when?e.when(i):!0);Cn(n,wn,({state:i})=>i.metadata(t)()),Fn(n,i=>{if(i.state.metadata(t)()&&Ba(i.value()))return e?.error?ar(e.error,i):ja({message:ar(e?.message,i)})})}function Ha(n,e,t){let i=uw({source:n,computation:()=>[],equal:k}),r=o=>{let d=t(o);i.set(or(d.error)),d.value!==void 0&&e(d.value),i.set(or(d.error))},a=()=>{i.set([])};return{errors:i.asReadonly(),setRawValue:r,reset:a}}var En=class{field;constructor(e){this.field=e}control=this;get value(){return this.field().controlValue()}get valid(){return this.field().valid()}get invalid(){return this.field().invalid()}get pending(){return this.field().pending()}get disabled(){return this.field().disabled()}get enabled(){return!this.field().disabled()}get errors(){return ir(this.field().errors())}get pristine(){return!this.field().dirty()}get dirty(){return this.field().dirty()}get touched(){return this.field().touched()}get untouched(){return!this.field().touched()}get status(){if(this.field().disabled())return`DISABLED`;if(this.field().valid())return`VALID`;if(this.field().invalid())return`INVALID`;if(this.field().pending())return`PENDING`;throw new y(1910,!1)}valueAccessor=null;hasValidator(e){return e===W.required?this.field().required():!1}updateValueAndValidity(){}};var Dn={disabled:`disabled`,disabledReasons:`disabledReasons`,dirty:`dirty`,errors:`errors`,hidden:`hidden`,invalid:`invalid`,max:`max`,maxLength:`maxLength`,min:`min`,minLength:`minLength`,name:`name`,pattern:`pattern`,pending:`pending`,readonly:`readonly`,required:`required`,touched:`touched`};var Ga=(()=>{let n={};for(let e of Object.keys(Dn))n[Dn[e]]=e;return n})();function An(n,e){return n[Ga[e]]?.()}var In=Object.values(Dn);function Et(){return{}}function J(n,e,t){return Object.is(n[e],t)?!1:(n[e]=t,!0)}function Ua(n,e,t){let i;if(dr(n)&&t.isBadInput(n))return{error:new wt};switch(n.type){case`checkbox`:return{value:n.checked};case`number`:case`range`:case`datetime-local`:if(i=wr$1(e),typeof i==`number`||i===null)return{value:n.value===``?null:n.valueAsNumber};break;case`date`:case`month`:case`time`:case`week`:if(i=wr$1(e),i===null||i instanceof Date)return{value:n.valueAsDate};if(typeof i==`number`)return{value:n.valueAsNumber}}if(n.tagName===`INPUT`&&n.type===`text`&&(i??=wr$1(e),typeof i==`number`||i===null)){if(n.value===``)return{value:null};let r=Number(n.value);return Number.isNaN(r)?{error:new wt}:{value:r}}return{value:n.value}}function sr(n,e){switch(n.type){case`checkbox`:n.checked=e;return;case`radio`:n.checked=e===n.value;return;case`number`:case`range`:case`datetime-local`:if(typeof e==`number`){lr(n,e);return}else if(e===null){n.value=``;return}break;case`date`:case`month`:case`time`:case`week`:if(e===null||e instanceof Date){n.valueAsDate=e;return}else if(typeof e==`number`){lr(n,e);return}}if(n.tagName===`INPUT`&&n.type===`text`){if(typeof e==`number`){n.value=isNaN(e)?``:String(e);return}if(e===null){n.value=``;return}}n.value=e}function lr(n,e){Number.isFinite(e)?n.valueAsNumber=e:n.value=``}function dr(n){return n.tagName===`INPUT`}function qa(n){return n.type===`date`||n.type===`datetime-local`||n.type===`month`||n.type===`time`||n.type===`week`}function $a(n,e){let t=n.getUTCFullYear(),i=String(n.getUTCMonth()+1).padStart(2,`0`);if(e===`month`)return`${t}-${i}`;return`${t}-${i}-${String(n.getUTCDate()).padStart(2,`0`)}`}function Vn(n,e,t){return e instanceof Date&&(n===`min`||n===`max`)&&(t===`date`||t===`month`)?$a(e,t):e}function Wa(n,e){n.listenToCustomControlModel(i=>e.state().controlValue.set(i)),n.listenToCustomControlOutput(`touch`,()=>e.state().markAsTouched()),e.registerAsBinding(n.customControl);let t=Et();return()=>{let i=e.state(),r=i.controlValue();J(t,`controlValue`,r)&&n.setCustomControlModelInput(r);for(let a of In){let o;if(a===`errors`?o=e.errors():o=An(i,a),J(t,a,o)&&(n.setInputOnDirectives(a,o),e.elementAcceptsNativeProperty(a)&&!n.customControlHasInput(a))){let d=Vn(a,o,e.nativeFormElement.type);We(e.renderer,e.nativeFormElement,a,d)}}}}function Ka(n){return typeof n==`object`&&n!==null}function Ya(n,e){let t=Et();e.controlValueAccessor.registerOnChange(r=>{t.controlValue=r,e.state().controlValue.set(r)}),e.controlValueAccessor.registerOnTouched(()=>e.state().markAsTouched());let i=e.injector.get($e,null,{optional:!0,self:!0});if(i){let r;for(let f of i)Ka(f)&&f.registerOnValidatorChange&&(r??=Dt$1(0),f.registerOnValidatorChange(()=>{r.update(h=>h+1)}));let a=i.map(f=>typeof f==`function`?f:f.validate.bind(f)),o=W.compose(a),d=cw(()=>{r?.();return rr(o?o(e.interopNgControl.control):null,e.interopNgControl.control)});e.parseErrorsSource.set(d)}return e.registerAsBinding({reset:()=>{let r=e.state().value();t.controlValue=r,wr$1(()=>e.controlValueAccessor.writeValue(r))}}),()=>{let r=e.state(),a=r.controlValue();J(t,`controlValue`,a)&&wr$1(()=>e.controlValueAccessor.writeValue(a));for(let o of In){let d=An(r,o);if(J(t,o,d)){let f=n.setInputOnDirectives(o,d,o===`name`?Xa:void 0);if(o===`disabled`&&e.controlValueAccessor.setDisabledState)wr$1(()=>e.controlValueAccessor.setDisabledState(d));else if(!f&&e.elementAcceptsNativeProperty(o)){let h=Vn(o,d,e.nativeFormElement.type);We(e.renderer,e.nativeFormElement,o,h)}}}}}function Xa(n){return n==null}function Za(n,e,t){if(typeof MutationObserver!=`function`)return;let i=new MutationObserver(r=>{r.some(a=>Qa(a))&&e()});i.observe(n,{attributes:!0,attributeFilter:[`value`],characterData:!0,childList:!0,subtree:!0}),t.onDestroy(()=>i.disconnect())}function Qa(n){if(n.type===`childList`){for(let e of n.addedNodes)if(!(e instanceof Comment))return!0;for(let e of n.removedNodes)if(!(e instanceof Comment))return!0;return!1}if(n.type===`characterData`){if(n.target instanceof Comment)return!1;let e=n.target.parentElement?.closest(`option`);return e instanceof HTMLOptionElement&&!e.hasAttribute(`value`)}return n.type===`attributes`&&n.target instanceof HTMLOptionElement}function Ja(n,e,t,i){let r=!1,a=e.nativeFormElement,o=Ha(()=>e.state().value(),D=>e.state().controlValue.set(D),D=>Ua(a,e.state().value,i));t.set(o.errors),e.onReset=()=>{o.reset();let D=e.state().value();C.controlValue=D,sr(a,D)};let d=n.nativeElement,f=()=>o.setRawValue(void 0);d.addEventListener(`input`,f);let h=()=>e.state().markAsTouched();d.addEventListener(`blur`,h),e.destroyRef.onDestroy(()=>{d.removeEventListener(`input`,f),d.removeEventListener(`blur`,h)}),dr(a)&&qa(a)&&i.watchValidity(e.destroyRef,a,()=>o.setRawValue(void 0)),e.registerAsBinding(),a.tagName===`SELECT`&&Za(a,()=>{r&&(a.value=e.state().controlValue())},e.destroyRef);let C=Et();return()=>{let D=e.state();for(let L of In){let Ee=An(D,L);if(J(C,L,Ee)&&(n.setInputOnDirectives(L,Ee),e.elementAcceptsNativeProperty(L))){let Vt=Vn(L,Ee,a.type);We(e.renderer,a,L,Vt)}}let ee=D.controlValue(),we=J(C,`controlValue`,ee),Me=a.type===`radio`&&J(C,`radioValue`,a.value);(we||Me)&&sr(a,ee),r=!0}}var cr=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵprov=O({token:n,factory:t=>eo.ɵfac(t),providedIn:`root`})}return n})();var eo=(()=>{class n extends cr{document=h(P);cspNonce=h(wn$1,{optional:!0});injectedStyles=/* @__PURE__ */ new WeakMap;watchValidity(t,i,r){let a=i.getRootNode();this.injectedStyles.has(a)||this.injectedStyles.set(a,this.createAnimationStyle(a));let o=d=>{let f=d;(f.animationName===`ng-valid`||f.animationName===`ng-invalid`)&&r()};i.addEventListener(`animationstart`,o),t.onDestroy(()=>{i.removeEventListener(`animationstart`,o)})}isBadInput(t){return t.validity?.badInput??!1}createAnimationStyle(t){let i=this.document.createElement(`style`);return this.cspNonce&&(i.nonce=this.cspNonce),i.textContent=`
      @keyframes ng-valid {}
      @keyframes ng-invalid {}
      input:valid, textarea:valid {
        animation: ng-valid 0.001s;
      }
      input:invalid, textarea:invalid {
        animation: ng-invalid 0.001s;
      }
    `,t.nodeType===9?t.head?.appendChild(i):t.appendChild(i),i}ngOnDestroy(){this.injectedStyles.get(this.document)?.remove()}static ɵfac=(()=>{let t;return function(r){return(t||(t=ch(n)))(r||n)}})();static ɵprov=O({token:n,factory:n.ɵfac})}return n})();var to=Symbol();var Mt=new b(``);var xs=(()=>{class n{field=wg.required({alias:`formField`});state=cw(()=>this.field()());renderer=h(xn$1);destroyRef=h(ie);injector=h(q);element=h(ce).nativeElement;elementIsNativeFormElement=Jt(this.element);elementAcceptsTextualValues=Oi(this.element);_elementAcceptsMinMax;nativeFormElement=this.elementIsNativeFormElement?this.element:void 0;focuser=t=>this.element.focus(t);controlValueAccessors=h(Kt,{optional:!0,self:!0});config=h(za,{optional:!0});validityMonitor=h(cr);parseErrorsSource=Dt$1(void 0);_interopNgControl;get interopNgControl(){return this._interopNgControl??=new En(this.state)}parseErrors=cw(()=>this.parseErrorsSource()?.().map(t=>W$1(M({},t),{fieldTree:wr$1(this.state).fieldTree,formField:this}))??[],{equal:k});errors=cw(()=>this.state().errors().filter(t=>!t.formField||t.formField===this),{equal:k});isFieldBinding=!1;resetter=()=>{};parseErrorsResetCallback;setParseErrors(t){this.parseErrorsSource.set(t)}set onReset(t){this.parseErrorsResetCallback=t}get onReset(){return this.parseErrorsResetCallback}get controlValueAccessor(){return!this.controlValueAccessors||this.controlValueAccessors.length===0?this.interopNgControl?.valueAccessor??void 0:tn(this.interopNgControl,this.controlValueAccessors)??void 0}installClassBindingEffect(){let t=Object.entries(this.config?.classes??{}).map(([r,a])=>[r,cw(()=>a(this))]);if(t.length===0)return;let i=Et();tB({write:()=>{if(!this.state().structure.isOrphaned())for(let[r,a]of t){let o=a();J(i,r,o)&&(o?this.renderer.addClass(this.element,r):this.renderer.removeClass(this.element,r))}}},{injector:this.injector})}focus(t){this.focuser(t)}reset(){this.resetter(),this.parseErrorsResetCallback?.(this.state().value())}registerAsBinding(t){if(this.isFieldBinding)throw new y(1913,!1);this.isFieldBinding=!0,this.installClassBindingEffect(),t?.focus&&(this.focuser=i=>t.focus(i)),t?.reset&&(this.resetter=()=>t.reset()),ts(i=>{let r=this.state();r.nodeState.formFieldBindings.update(a=>[...a,this]),i(()=>{let a=r.nodeState.formFieldBindings().filter(o=>o!==this);r.nodeState.formFieldBindings.set(a),a.length===0&&!r.structure.isOrphaned()&&r.flushSync()})},{injector:this.injector})}[to];ɵngControlCreate(t){if(!t.hasPassThrough)if(this.controlValueAccessor)this.ɵngControlUpdate=Ya(t,this);else if(t.customControl)this.ɵngControlUpdate=Wa(t,this);else if(this.elementIsNativeFormElement)this.ɵngControlUpdate=Ja(t,this,this.parseErrorsSource,this.validityMonitor);else throw new y(1914,!1)}ɵngControlUpdate;elementAcceptsNativeProperty(t){if(!this.elementIsNativeFormElement)return!1;switch(t){case`min`:case`max`:return this._elementAcceptsMinMax??=ki(this.element);case`minLength`:case`maxLength`:return this.elementAcceptsTextualValues;case`disabled`:case`required`:case`readonly`:case`name`:return!0;default:return!1}}static ɵfac=function(i){return new(i||n)};static ɵdir=Me({type:n,selectors:[[``,`formField`,``]],inputs:{field:[1,`formField`,`field`]},exportAs:[`formField`],features:[pg([{provide:Mt,useExisting:n},{provide:ve,useFactory:()=>h(n).interopNgControl},{provide:Pi,useFactory:()=>h(Mt,{self:!0})}]),G_(`formField`)]})}return n})();function mr(n){let e=n.trim().replace(`,`,`.`);return/^\d+(\.\d+)?$/.test(e)?Number(e):null}var ur={min:20,max:350,label:`dein Gewicht`,unit:`kg`,example:`72,5`};var fr={min:100,max:250,label:`deine Größe`,unit:`cm`,example:`178`};function Dt(n,e){let t=mr(n);return t!==null&&t>=e.min&&t<=e.max?t:null}function no(n,e){return n.trim()?mr(n)===null?`Bitte gib eine Zahl ein, z. B. ${e.example}.`:Dt(n,e)===null?`Bitte gib einen Wert zwischen ${e.min} und ${e.max} ${e.unit} ein.`:null:`Bitte gib ${e.label} in ${e.unit} an.`}function Es(n,e){Fn(n,({value:t})=>{let i=no(t(),e);return i?{kind:`decimal`,message:i}:null})}var hr={gender:null,ageGroup:null,activityLevel:null,weight:``,height:``};var Ft=class n{profile=Dt$1(hr);clear(...e){this.profile.update(t=>{let i=e.map(r=>[r,hr[r]]);return M(M({},t),Object.fromEntries(i))})}static ɵfac=function(t){return new(t||n)};static ɵprov=O({token:n,factory:n.ɵfac,providedIn:`root`})};var io={male:{"10-18":{factor:17.5,base:651},"19-30":{factor:15.3,base:679},"31-60":{factor:11.6,base:879},"60+":{factor:13.5,base:487}},female:{"10-18":{factor:12.2,base:749},"19-30":{factor:14.7,base:496},"31-60":{factor:8.7,base:829},"60+":{factor:10.5,base:596}}};var ro={male:{1:1.2,2:1.3,3:1.4,4:1.5,5:1.7,6:1.8,7:2.1,8:2.3},female:{1:1.2,2:1.3,3:1.4,4:1.5,5:1.6,6:1.7,7:1.8,8:2}};function br(n,e,t){let{factor:i,base:r}=io[n][e];return i*t+r}function gr(n,e){return ro[n][e]}var ao=[{name:`Kohlenhydrate`,percent:50,kcalPerGram:4},{name:`Fett`,percent:30,kcalPerGram:9},{name:`Eiweiß`,percent:20,kcalPerGram:4}];function vr(n){return ao.map(({name:e,percent:t,kcalPerGram:i})=>{let r=n*t/100;return{name:e,percent:t,kcal:r,grams:r/i}})}var pr=[{label:`Untergewicht`,from:0,range:`unter 18,5`,tone:`low`},{label:`Normalgewicht`,from:18.5,range:`18,5 – 24,9`,tone:`normal`},{label:`Übergewicht`,from:25,range:`25,0 – 29,9`,tone:`raised`},{label:`Adipositas Grad I`,from:30,range:`30,0 – 34,9`,tone:`high`},{label:`Adipositas Grad II`,from:35,range:`35,0 – 39,9`,tone:`high`},{label:`Adipositas Grad III`,from:40,range:`ab 40,0`,tone:`high`}];function yr(n,e){let t=e/100;return Math.round(n/(t*t)*10)/10}function _r(n){return pr.findLast(e=>n>=e.from)??pr[0]}function xr(n){let e=(n/100)**2;return{min:Math.ceil(18.5*e*10)/10,max:Math.floor(24.9*e*10)/10}}var Cr=class n{profile=h(Ft).profile;weight=cw(()=>Dt(this.profile().weight,ur));height=cw(()=>Dt(this.profile().height,fr));rmr=cw(()=>{let{gender:e,ageGroup:t}=this.profile(),i=this.weight();return e&&t&&i!==null?br(e,t,i):null});pal=cw(()=>{let{gender:e,activityLevel:t}=this.profile();return e&&t?gr(e,t):null});total=cw(()=>{let e=this.rmr(),t=this.pal();return e!==null&&t!==null?e*t:null});macros=cw(()=>{let e=this.total();return e!==null?vr(e):[]});bmi=cw(()=>{let e=this.weight(),t=this.height();return e!==null&&t!==null?yr(e,t):null});bmiCategory=cw(()=>{let e=this.bmi();return e!==null?_r(e):null});normalWeight=cw(()=>{let e=this.height();return e!==null?xr(e):null});static ɵfac=function(t){return new(t||n)};static ɵprov=O({token:n,factory:n.ɵfac,providedIn:`root`})};var Rn=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵdir=Me({type:n,selectors:[[`mat-label`]]})}return n})();var Fr=new b(`MatError`);var oo=(()=>{class n{id=h(cd).getId(`mat-mdc-error-`);static ɵfac=function(i){return new(i||n)};static ɵdir=Me({type:n,selectors:[[`mat-error`],[``,`matError`,``]],hostAttrs:[1,`mat-mdc-form-field-error`,`mat-mdc-form-field-bottom-align`],hostVars:1,hostBindings:function(i,r){i&2&&qm(`id`,r.id)},inputs:{id:`id`},features:[pg([{provide:Fr,useExisting:n}])]})}return n})();var Tn=(()=>{class n{align=`start`;id=h(cd).getId(`mat-mdc-hint-`);static ɵfac=function(i){return new(i||n)};static ɵdir=Me({type:n,selectors:[[`mat-hint`]],hostAttrs:[1,`mat-mdc-form-field-hint`,`mat-mdc-form-field-bottom-align`],hostVars:4,hostBindings:function(i,r){i&2&&(qm(`id`,r.id),Mo(`align`,null),Wt$1(`mat-mdc-form-field-hint-end`,r.align===`end`))},inputs:{align:`align`,id:`id`}})}return n})();var so=new b(`MatPrefix`);var Ar=new b(`MatSuffix`);var lo=(()=>{class n{set _isTextSelector(t){this._isText=!0}_isText=!1;static ɵfac=function(i){return new(i||n)};static ɵdir=Me({type:n,selectors:[[``,`matSuffix`,``],[``,`matIconSuffix`,``],[``,`matTextSuffix`,``]],inputs:{_isTextSelector:[0,`matTextSuffix`,`_isTextSelector`]},features:[pg([{provide:Ar,useExisting:n}])]})}return n})();var Ir=new b(`FloatingLabelParent`);var Sr=(()=>{class n{_elementRef=h(ce);get floating(){return this._floating}set floating(t){this._floating=t,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(t){this._monitorResize=t,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=h(Y$);_ngZone=h(F);_parent=h(Ir);_resizeSubscription=new te;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return co(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:`border-box`}).subscribe(()=>this._handleResize())})}static ɵfac=function(i){return new(i||n)};static ɵdir=Me({type:n,selectors:[[`label`,`matFormFieldFloatingLabel`,``]],hostAttrs:[1,`mdc-floating-label`,`mat-mdc-floating-label`],hostVars:2,hostBindings:function(i,r){i&2&&Wt$1(`mdc-floating-label--float-above`,r.floating)},inputs:{floating:`floating`,monitorResize:`monitorResize`}})}return n})();function co(n){let e=n;if(e.offsetParent!==null)return e.scrollWidth;let t=e.cloneNode(!0);t.style.setProperty(`position`,`absolute`),t.style.setProperty(`transform`,`translate(-9999px, -9999px)`),document.documentElement.appendChild(t);let i=t.scrollWidth;return t.remove(),i}var Nr=`mdc-line-ripple--active`;var At=`mdc-line-ripple--deactivating`;var wr=(()=>{class n{_elementRef=h(ce);_cleanupTransitionEnd;constructor(){let t=h(F),i=h(xn$1);t.runOutsideAngular(()=>{this._cleanupTransitionEnd=i.listen(this._elementRef.nativeElement,`transitionend`,this._handleTransitionEnd)})}activate(){let t=this._elementRef.nativeElement.classList;t.remove(At),t.add(Nr)}deactivate(){this._elementRef.nativeElement.classList.add(At)}_handleTransitionEnd=t=>{let i=this._elementRef.nativeElement.classList,r=i.contains(At);t.propertyName===`opacity`&&r&&i.remove(Nr,At)};ngOnDestroy(){this._cleanupTransitionEnd()}static ɵfac=function(i){return new(i||n)};static ɵdir=Me({type:n,selectors:[[`div`,`matFormFieldLineRipple`,``]],hostAttrs:[1,`mdc-line-ripple`]})}return n})();var Mr=(()=>{class n{_elementRef=h(ce);_ngZone=h(F);open=!1;_notch;ngAfterViewInit(){let t=this._elementRef.nativeElement,i=t.querySelector(`.mdc-floating-label`);i?(t.classList.add(`mdc-notched-outline--upgraded`),typeof requestAnimationFrame==`function`&&(i.style.transitionDuration=`0s`,this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>i.style.transitionDuration=``)}))):t.classList.add(`mdc-notched-outline--no-label`)}_setNotchWidth(t){let i=this._notch.nativeElement;!this.open||!t?i.style.width=``:i.style.width=`calc(${t}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(t){this._notch.nativeElement.style.setProperty(`--mat-form-field-notch-max-width`,`calc(100% - ${t}px)`)}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let t=[`notch`];return Ct$1({type:n,selectors:[[`div`,`matFormFieldNotchedOutline`,``]],viewQuery:function(a,o){if(a&1&&Km(t,5),a&2){let d;bI(d=DI())&&(o._notch=d.first)}},hostAttrs:[1,`mdc-notched-outline`],hostVars:2,hostBindings:function(a,o){a&2&&Wt$1(`mdc-notched-outline--notched`,o.open)},inputs:{open:[0,`matFormFieldNotchedOutlineOpen`,`open`]},ngContentSelectors:[`*`],decls:5,vars:0,consts:[[`notch`,``],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__leading`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__notch`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__trailing`]],template:function(a,o){a&1&&(Su(),No(0,`div`,1),Er$1(1,`div`,2,0),Ir$1(3),_r$1(),No(4,`div`,3))},encapsulation:2})})()}return n})();var kn=(()=>{class n{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static ɵfac=function(i){return new(i||n)};static ɵdir=Me({type:n})}return n})();var On=new b(`MatFormField`);var mo=new b(`MAT_FORM_FIELD_DEFAULT_OPTIONS`);var Er=`fill`;var uo=`auto`;var Dr=`fixed`;var fo=`translateY(-50%)`;var Vr=(()=>{class n{_elementRef=h(ce);_changeDetectorRef=h(Cg);_platform=h(et);_idGenerator=h(cd);_ngZone=h(F);_defaults=h(mo,{optional:!0});_currentDirection;_unwrapMaybeSignal(t){return Cn$1(t)?t():t}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Xj(`iconPrefixContainer`);_textPrefixContainerSignal=Xj(`textPrefixContainer`);_iconSuffixContainerSignal=Xj(`iconSuffixContainer`);_textSuffixContainerSignal=Xj(`textSuffixContainer`);_prefixSuffixContainers=cw(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(t=>t?.nativeElement).filter(t=>t!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=Jj(Rn);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(t){this._hideRequiredMarker=r$(t)}_hideRequiredMarker=!1;color=`primary`;get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||uo}set floatLabel(t){t!==this._floatLabel&&(this._floatLabel=t,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(t){let i=t||this._defaults?.appearance||Er;this._appearanceSignal.set(i)}_appearanceSignal=Dt$1(Er);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||Dr}set subscriptSizing(t){this._subscriptSizing=t||this._defaults?.subscriptSizing||Dr}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(t){this._hintLabel=t,this._processHints()}_hintLabel=``;_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId(`mat-mdc-form-field-label-`);_hintLabelId=this._idGenerator.getId(`mat-mdc-hint-`);_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(t){this._explicitFormFieldControl=t}_destroyed=new k$1;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=xr$1();constructor(){let t=this._defaults,i=h(SS);t&&(t.appearance&&(this.appearance=t.appearance),this._hideRequiredMarker=!!t?.hideRequiredMarker,t.color&&(this.color=t.color)),ts(()=>this._currentDirection=i.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-form-field-animations-enabled`)},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=Qe(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!Qe(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=cw(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel=`always`)}_initializeControl(t){let i=this._control,r=`mat-mdc-form-field-type-`;t&&this._elementRef.nativeElement.classList.remove(r+t.controlType),i.controlType&&this._elementRef.nativeElement.classList.add(r+i.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=i.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=i.stateChanges?.pipe(xa$1([void 0,void 0]),ee(()=>[this._unwrapMaybeSignal(i.errorState),i.userAriaDescribedBy]),Dv(),he(([[a,o],[d,f]])=>a!==d||o!==f)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),i.ngControl&&i.ngControl.valueChanges&&!Qe(i.ngField)&&(this._valueChanges=i.ngControl.valueChanges.pipe(cn$1(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(t=>!t._isText),this._hasTextPrefix=!!this._prefixChildren.find(t=>t._isText),this._hasIconSuffix=!!this._suffixChildren.find(t=>!t._isText),this._hasTextSuffix=!!this._suffixChildren.find(t=>t._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),pv(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let t=this._unwrapMaybeSignal(this._control.focused);t&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!t&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle(`mat-focused`,t),this._textField?.nativeElement.classList.toggle(`mdc-text-field--focused`,t)}_syncOutlineLabelOffset(){tB({earlyRead:()=>{if(this._appearanceSignal()!==`outline`)return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let t of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(t,{box:`border-box`})}return this._getOutlinedLabelOffset()},write:t=>this._writeOutlinedLabelStyles(t())})}_shouldAlwaysFloat(){return this.floatLabel===`always`}_hasOutline(){return this.appearance===`outline`}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=cw(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(t){let i=this._control?.ngField||this._control?.ngControl;if(!i)return!1;if(Qe(i)){let r=i();return t===`valid`?r.valid():t===`dirty`?r.dirty():t===`touched`?r.touched():t===`pending`?r.pending():t===`untouched`?!r.touched():t===`pristine`?!r.dirty():t===`invalid`?!r.valid():!1}else{let r=i;return t===`valid`?r.valid:t===`dirty`?r.dirty:t===`touched`?r.touched:t===`pending`?r.pending:t===`untouched`?r.untouched:t===`pristine`?r.pristine:t===`invalid`?r.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?`error`:`hint`}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let t=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy==`string`&&t.push(...this._control.userAriaDescribedBy.split(` `)),this._getSubscriptMessageType()===`hint`){let a=this._hintChildren?this._hintChildren.find(d=>d.align===`start`):null,o=this._hintChildren?this._hintChildren.find(d=>d.align===`end`):null;a?t.push(a.id):this._hintLabel&&t.push(this._hintLabelId),o&&t.push(o.id)}else this._errorChildren&&t.push(...this._errorChildren.map(a=>a.id));let i=this._control.describedByIds,r;if(i){let a=this._describedByIds||t;r=t.concat(i.filter(o=>o&&!a.includes(o)))}else r=t;this._control.setDescribedByIds(r),this._describedByIds=t}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return[``,null];if(!this._isAttachedToDom())return null;let t=this._iconPrefixContainer?.nativeElement,i=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,a=this._textSuffixContainer?.nativeElement,o=t?.getBoundingClientRect().width??0,d=i?.getBoundingClientRect().width??0,f=r?.getBoundingClientRect().width??0,h=a?.getBoundingClientRect().width??0;return[`var(--mat-mdc-form-field-label-transform, ${fo} translateX(${`calc(${this._currentDirection===`rtl`?`-1`:`1`} * (${`${o+d}px`} + var(--mat-mdc-form-field-label-offset-x, 0px)))`}))`,o+d+f+h]}_writeOutlinedLabelStyles(t){if(t!==null){let[i,r]=t;this._floatingLabel&&(this._floatingLabel.element.style.transform=i),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let t=this._elementRef.nativeElement;if(t.getRootNode){let i=t.getRootNode();return i&&i!==t}return document.documentElement.contains(t)}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let t=[`iconPrefixContainer`],i=[`textPrefixContainer`],r=[`iconSuffixContainer`],a=[`textSuffixContainer`],o=[`textField`],d=[`*`,[[`mat-label`]],[[``,`matPrefix`,``],[``,`matIconPrefix`,``]],[[``,`matTextPrefix`,``]],[[``,`matTextSuffix`,``]],[[``,`matSuffix`,``],[``,`matIconSuffix`,``]],[[`mat-error`],[``,`matError`,``]],[[`mat-hint`,3,`align`,`end`]],[[`mat-hint`,`align`,`end`]]],f=[`*`,`mat-label`,`[matPrefix], [matIconPrefix]`,`[matTextPrefix]`,`[matTextSuffix]`,`[matSuffix], [matIconSuffix]`,`mat-error, [matError]`,`mat-hint:not([align='end'])`,`mat-hint[align='end']`];function h(u,b){u&1&&zm(0,`span`,21)}function C(u,b){if(u&1&&(Ss(0,`label`,20),Ir$1(1,1),Du(2,h,1,0,`span`,21),Iu()),u&2){let s=gI(2);$m(`floating`,s._shouldLabelFloat())(`monitorResize`,s._hasOutline())(`id`,s._labelId),Mo(`for`,s._control.disableAutomaticLabeling?null:s._control.id),Kl(2),_u(!s.hideRequiredMarker&&s._unwrapMaybeSignal(s._control.required)?2:-1)}}function D(u,b){if(u&1&&Du(0,C,3,5,`label`,20),u&2){let s=gI();_u(s._hasFloatingLabel()?0:-1)}}function ee(u,b){u&1&&zm(0,`div`,7)}function we(u,b){}function Me(u,b){if(u&1&&Bm(0,we,0,0,`ng-template`,13),u&2){gI(2);let s=_I(1);$m(`ngTemplateOutlet`,s)}}function L(u,b){if(u&1&&(Ss(0,`div`,9),Du(1,Me,1,1,null,13),Iu()),u&2){let s=gI();$m(`matFormFieldNotchedOutlineOpen`,s._shouldLabelFloat()),Kl(),_u(s._forceDisplayInfixLabel()?-1:1)}}function Ee(u,b){u&1&&(Ss(0,`div`,10,2),Ir$1(2,2),Iu())}function Vt(u,b){u&1&&(Ss(0,`div`,11,3),Ir$1(2,3),Iu())}function Or(u,b){}function Pr(u,b){if(u&1&&Bm(0,Or,0,0,`ng-template`,13),u&2){gI();let s=_I(1);$m(`ngTemplateOutlet`,s)}}function Lr(u,b){u&1&&(Ss(0,`div`,14,4),Ir$1(2,4),Iu())}function zr(u,b){u&1&&(Ss(0,`div`,15,5),Ir$1(2,5),Iu())}function Br(u,b){u&1&&zm(0,`div`,16)}function jr(u,b){u&1&&(Ss(0,`div`,18),Ir$1(1,6),Iu())}function Hr(u,b){if(u&1&&(Ss(0,`mat-hint`,22),$I(1),Iu()),u&2){let s=gI(2);$m(`id`,s._hintLabelId),Kl(),cg(s.hintLabel)}}function Gr(u,b){if(u&1&&(Ss(0,`div`,19),Du(1,Hr,2,2,`mat-hint`,22),Ir$1(2,7),zm(3,`div`,23),Ir$1(4,8),Iu()),u&2){let s=gI();Kl(),_u(s.hintLabel?1:-1)}}return Ct$1({type:n,selectors:[[`mat-form-field`]],contentQueries:function(b,s,g){if(b&1&&(Qm(g,s._labelChild,Rn,5),Ym(g,kn,5)(g,so,5)(g,Ar,5)(g,Fr,5)(g,Tn,5)),b&2){EI();let N;bI(N=DI())&&(s._formFieldControl=N.first),bI(N=DI())&&(s._prefixChildren=N),bI(N=DI())&&(s._suffixChildren=N),bI(N=DI())&&(s._errorChildren=N),bI(N=DI())&&(s._hintChildren=N)}},viewQuery:function(b,s){if(b&1&&(Xm(s._iconPrefixContainerSignal,t,5)(s._textPrefixContainerSignal,i,5)(s._iconSuffixContainerSignal,r,5)(s._textSuffixContainerSignal,a,5),Km(o,5)(t,5)(i,5)(r,5)(a,5)(Sr,5)(Mr,5)(wr,5)),b&2){EI(4);let g;bI(g=DI())&&(s._textField=g.first),bI(g=DI())&&(s._iconPrefixContainer=g.first),bI(g=DI())&&(s._textPrefixContainer=g.first),bI(g=DI())&&(s._iconSuffixContainer=g.first),bI(g=DI())&&(s._textSuffixContainer=g.first),bI(g=DI())&&(s._floatingLabel=g.first),bI(g=DI())&&(s._notchedOutline=g.first),bI(g=DI())&&(s._lineRipple=g.first)}},hostAttrs:[1,`mat-mdc-form-field`],hostVars:38,hostBindings:function(b,s){b&2&&Wt$1(`mat-mdc-form-field-label-always-float`,s._shouldAlwaysFloat())(`mat-mdc-form-field-has-icon-prefix`,s._hasIconPrefix)(`mat-mdc-form-field-has-icon-suffix`,s._hasIconSuffix)(`mat-form-field-invalid`,s._unwrapMaybeSignal(s._control.errorState))(`mat-form-field-disabled`,s._unwrapMaybeSignal(s._control.disabled))(`mat-form-field-autofilled`,s._unwrapMaybeSignal(s._control.autofilled))(`mat-form-field-appearance-fill`,s.appearance==`fill`)(`mat-form-field-appearance-outline`,s.appearance==`outline`)(`mat-form-field-hide-placeholder`,s._hasFloatingLabel()&&!s._shouldLabelFloat())(`mat-primary`,s.color!==`accent`&&s.color!==`warn`)(`mat-accent`,s.color===`accent`)(`mat-warn`,s.color===`warn`)(`ng-untouched`,s._shouldForward(`untouched`))(`ng-touched`,s._shouldForward(`touched`))(`ng-pristine`,s._shouldForward(`pristine`))(`ng-dirty`,s._shouldForward(`dirty`))(`ng-valid`,s._shouldForward(`valid`))(`ng-invalid`,s._shouldForward(`invalid`))(`ng-pending`,s._shouldForward(`pending`))},inputs:{hideRequiredMarker:`hideRequiredMarker`,color:`color`,floatLabel:`floatLabel`,appearance:`appearance`,subscriptSizing:`subscriptSizing`,hintLabel:`hintLabel`},exportAs:[`matFormField`],features:[pg([{provide:On,useExisting:n},{provide:Ir,useExisting:n}])],ngContentSelectors:f,decls:18,vars:21,consts:[[`labelTemplate`,``],[`textField`,``],[`iconPrefixContainer`,``],[`textPrefixContainer`,``],[`textSuffixContainer`,``],[`iconSuffixContainer`,``],[1,`mat-mdc-text-field-wrapper`,`mdc-text-field`,3,`click`],[1,`mat-mdc-form-field-focus-overlay`],[1,`mat-mdc-form-field-flex`],[`matFormFieldNotchedOutline`,``,3,`matFormFieldNotchedOutlineOpen`],[1,`mat-mdc-form-field-icon-prefix`],[1,`mat-mdc-form-field-text-prefix`],[1,`mat-mdc-form-field-infix`],[3,`ngTemplateOutlet`],[1,`mat-mdc-form-field-text-suffix`],[1,`mat-mdc-form-field-icon-suffix`],[`matFormFieldLineRipple`,``],[`aria-atomic`,`true`,`aria-live`,`polite`,1,`mat-mdc-form-field-subscript-wrapper`,`mat-mdc-form-field-bottom-align`],[1,`mat-mdc-form-field-error-wrapper`],[1,`mat-mdc-form-field-hint-wrapper`],[`matFormFieldFloatingLabel`,``,3,`floating`,`monitorResize`,`id`],[`aria-hidden`,`true`,1,`mat-mdc-form-field-required-marker`,`mdc-floating-label--required`],[3,`id`],[1,`mat-mdc-form-field-hint-spacer`]],template:function(b,s){if(b&1&&(Su(d),Bm(0,D,1,1,`ng-template`,null,0,iw),Ss(2,`div`,6,1),Zm(`click`,function(N){return s._control.onContainerClick(N)}),Du(4,ee,1,0,`div`,7),Ss(5,`div`,8),Du(6,L,2,2,`div`,9),Du(7,Ee,3,0,`div`,10),Du(8,Vt,3,0,`div`,11),Ss(9,`div`,12),Du(10,Pr,1,1,null,13),Ir$1(11),Iu(),Du(12,Lr,3,0,`div`,14),Du(13,zr,3,0,`div`,15),Iu(),Du(14,Br,1,0,`div`,16),Iu(),Ss(15,`div`,17),Du(16,jr,2,0,`div`,18)(17,Gr,5,1,`div`,19),Iu()),b&2){let g,N=s._unwrapMaybeSignal(s._control.disabled);Kl(2),Wt$1(`mdc-text-field--filled`,!s._hasOutline())(`mdc-text-field--outlined`,s._hasOutline())(`mdc-text-field--no-label`,!s._hasFloatingLabel())(`mdc-text-field--disabled`,N)(`mdc-text-field--invalid`,s._unwrapMaybeSignal(s._control.errorState)),Kl(2),_u(!s._hasOutline()&&!N?4:-1),Kl(2),_u(s._hasOutline()?6:-1),Kl(),_u(s._hasIconPrefix?7:-1),Kl(),_u(s._hasTextPrefix?8:-1),Kl(2),_u(!s._hasOutline()||s._forceDisplayInfixLabel()?10:-1),Kl(2),_u(s._hasTextSuffix?12:-1),Kl(),_u(s._hasIconSuffix?13:-1),Kl(),_u(s._hasOutline()?-1:14),Kl(),Wt$1(`mat-mdc-form-field-subscript-dynamic-size`,s.subscriptSizing===`dynamic`);let Ur=s._getSubscriptMessageType();Kl(),_u((g=Ur)===`error`?16:g===`hint`?17:-1)}},dependencies:[Sr,Mr,Jw,wr,Tn],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})})()}return n})();var cl=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=Gt({type:n});static ɵinj=pt$1({imports:[Vr,U$]})}return n})();var ho=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵcmp=Ct$1({type:n,selectors:[[`ng-component`]],hostAttrs:[`cdk-text-field-style-loader`,``],decls:0,vars:0,template:function(i,r){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return n})();var po={passive:!0};var Rr=(()=>{class n{_platform=h(et);_ngZone=h(F);_renderer=h(Be$1).createRenderer(null,null);_styleLoader=h($o);_monitoredElements=/* @__PURE__ */ new Map;monitor(t){if(!this._platform.isBrowser)return rn$1;this._styleLoader.load(ho);let i=tt(t),r=this._monitoredElements.get(i);if(r)return r.subject;let a=new k$1,o=`cdk-text-field-autofilled`,d=h=>{h.animationName===`cdk-text-field-autofill-start`&&!i.classList.contains(o)?(i.classList.add(o),this._ngZone.run(()=>a.next({target:h.target,isAutofilled:!0}))):h.animationName===`cdk-text-field-autofill-end`&&i.classList.contains(o)&&(i.classList.remove(o),this._ngZone.run(()=>a.next({target:h.target,isAutofilled:!1})))},f=this._ngZone.runOutsideAngular(()=>(i.classList.add(`cdk-text-field-autofill-monitored`),this._renderer.listen(i,`animationstart`,d,po)));return this._monitoredElements.set(i,{subject:a,unlisten:f}),a}stopMonitoring(t){let i=tt(t),r=this._monitoredElements.get(i);r&&(r.unlisten(),r.subject.complete(),i.classList.remove(`cdk-text-field-autofill-monitored`),i.classList.remove(`cdk-text-field-autofilled`),this._monitoredElements.delete(i))}ngOnDestroy(){this._monitoredElements.forEach((t,i)=>this.stopMonitoring(i))}static ɵfac=function(i){return new(i||n)};static ɵprov=L({token:n,factory:n.ɵfac})}return n})();var Tr=new b(`MAT_INPUT_VALUE_ACCESSOR`);var kr=(()=>{class n{isErrorState(t,i){return!!(t&&t.invalid&&(t.touched||i&&i.submitted))}isSignalErrorState(t){if(!t)return!1;let i=t().invalid(),r=t().touched();return i&&r}static ɵfac=function(i){return new(i||n)};static ɵprov=L({token:n,factory:n.ɵfac})}return n})();var It=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(e,t,i,r,a){this._defaultMatcher=e,this._parentFormGroup=i,this._parentForm=r,this._stateChanges=a,t?Cn$1(t.field)&&!t.updateValueAndValidity?(this.formField=t,this.ngControl=null):(this.formField=null,this.ngControl=t):this.ngControl=this.formField=null}updateErrorState(){let e=this.errorState,t=this._getCurrentErrorState(this.matcher||this._defaultMatcher);t!==e&&(this.errorState=t,this._stateChanges.next())}_getCurrentErrorState(e){if(this.formField&&e?.isSignalErrorState)return e.isSignalErrorState(this.formField.field())??!1;let t=this._parentFormGroup||this._parentForm,i=this.ngControl?this.ngControl.control:null;return e?.isErrorState(i,t)??!1}};var bo=[`button`,`checkbox`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`];var go=new b(`MAT_INPUT_CONFIG`);var $l=(()=>{class n{_elementRef=h(ce);_platform=h(et);ngControl=h(ve,{optional:!0,self:!0});_autofillMonitor=h(Rr);_ngZone=h(F);_formField=h(On,{optional:!0});_renderer=h(xn$1);_uid=h(cd).getId(`mat-input-`);_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=h(go,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new k$1;controlType=`mat-input`;autofilled=!1;get disabled(){return this._disabled}set disabled(t){this._disabled=r$(t),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(t){this._id=t||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(W.required)??!1}set required(t){this._required=r$(t)}_required;get type(){return this._type}set type(t){this._type=t||`text`,this._validateType(),!this._isTextarea&&zU().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type=`text`;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(t){this._errorStateTracker.matcher=t}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(t){t!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(t):this._inputValueAccessor.value=t,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(t){this._readonly=r$(t)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(t){this._errorStateTracker.errorState=t}_neverEmptyInputTypes=[`date`,`datetime`,`datetime-local`,`month`,`time`,`week`].filter(t=>zU().has(t));constructor(){let t=h(nn,{optional:!0}),i=h(rn,{optional:!0}),r=h(kr),a=h(Tr,{optional:!0,self:!0}),o=h(Mt,{optional:!0,self:!0}),d=this._elementRef.nativeElement,f=d.nodeName.toLowerCase();a?Cn$1(a.value)?this._signalBasedValueAccessor=a:this._inputValueAccessor=a:this._inputValueAccessor=d,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(d,`keyup`,this._iOSKeyupListener)}),this._errorStateTracker=new It(r,o||this.ngControl,i,t,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=f===`select`,this._isTextarea=f===`textarea`,this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=d.multiple?`mat-native-select-multiple`:`mat-native-select`),this._signalBasedValueAccessor&&ts(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(t=>{this.autofilled=t.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(t){this._elementRef.nativeElement.focus(t)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(t){if(t!==this.focused){if(!this._isNativeSelect&&t&&this.disabled&&this.disabledInteractive){let i=this._elementRef.nativeElement;i.type===`number`?(i.type=`text`,i.setSelectionRange(0,0),i.type=`number`):i.setSelectionRange(0,0)}this.focused=t,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let t=this._elementRef.nativeElement.value;this._previousNativeValue!==t&&(this._previousNativeValue=t,this.stateChanges.next())}_dirtyCheckPlaceholder(){let t=this._getPlaceholder();if(t!==this._previousPlaceholder){let i=this._elementRef.nativeElement;this._previousPlaceholder=t,t?i.setAttribute(`placeholder`,t):i.removeAttribute(`placeholder`)}}_getPlaceholder(){return this.placeholder||null}_validateType(){bo.indexOf(this._type)}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let t=this._elementRef.nativeElement.validity;return t&&t.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let t=this._elementRef.nativeElement,i=t.options[0];return this.focused||t.multiple||!this.empty||!!(t.selectedIndex>-1&&i&&i.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(t){let i=this._elementRef.nativeElement;t.length?i.setAttribute(`aria-describedby`,t.join(` `)):i.removeAttribute(`aria-describedby`)}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let t=this._elementRef.nativeElement;return this._isNativeSelect&&(t.multiple||t.size>1)}_iOSKeyupListener=t=>{let i=t.target;!i.value&&i.selectionStart===0&&i.selectionEnd===0&&(i.setSelectionRange(1,1),i.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?`true`:null}static ɵfac=function(i){return new(i||n)};static ɵdir=Me({type:n,selectors:[[`input`,`matInput`,``],[`textarea`,`matInput`,``],[`select`,`matNativeControl`,``],[`input`,`matNativeControl`,``],[`textarea`,`matNativeControl`,``]],hostAttrs:[1,`mat-mdc-input-element`],hostVars:21,hostBindings:function(i,r){i&1&&Zm(`focus`,function(){return r._focusChanged(!0)})(`blur`,function(){return r._focusChanged(!1)})(`input`,function(){return r._onInput()}),i&2&&(qm(`id`,r.id)(`disabled`,r.disabled&&!r.disabledInteractive)(`required`,r.required),Mo(`name`,r.name||null)(`readonly`,r._getReadonlyAttribute())(`aria-disabled`,r.disabled&&r.disabledInteractive?`true`:null)(`aria-invalid`,r.empty&&r.required?null:r.errorState)(`aria-required`,r.required)(`id`,r.id),Wt$1(`mat-input-server`,r._isServer)(`mat-mdc-form-field-textarea-control`,r._isInFormField&&r._isTextarea)(`mat-mdc-form-field-input-control`,r._isInFormField)(`mat-mdc-input-disabled-interactive`,r.disabledInteractive)(`mdc-text-field__input`,r._isInFormField)(`mat-mdc-native-select-inline`,r._isInlineSelect()))},inputs:{disabled:`disabled`,id:`id`,placeholder:`placeholder`,name:`name`,required:`required`,type:`type`,errorStateMatcher:`errorStateMatcher`,userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],value:`value`,readonly:`readonly`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,St$1]},exportAs:[`matInput`],features:[pg([{provide:kn,useExisting:n}]),Tl]})}return n})();export{pr as _,Kt as a,Tn as c,cl as d,fr as f,oo as g,lo as h,Ft as i,Vr as l,kr as m,Cr as n,La as o,ge as p,Es as r,Rn as s,$l as t,_s as u,ur as v,xs as y};