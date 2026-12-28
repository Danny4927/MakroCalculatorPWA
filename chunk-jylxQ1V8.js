import{$ as M,$n as xd,$t as dt,A as Fw,An as nn$1,At as Xr,B as If,Bn as rp,Bt as Yg,C as Ee,Ct as Vn,D as Fe,Dn as nS,Dt as WI,En as mu,Et as Vu,Fn as qI,G as Jv,Gn as tn$1,Hn as sw,Ht as ZI,I as He,In as qa$1,It as Y,Jn as uv,K as Ka,Kn as to,Kt as aw,L as Hu,M as Ga$1,Mn as nw,N as Gu,Nn as op,Nt as Xu,O as Fr,On as nT,Ot as Wl,P as Gw,Pn as pg,Pt as Xv,Q as Lr,Qn as wt,R as Hv,Rn as re,Rt as Ya$1,S as Ed,Sn as kr,St as Ug,T as F,Tt as Vs,U as JC,V as Ig,Vt as Z,W as JS,Wn as tT,Wt as Zw,X as L,Xn as vn,Xt as cw,Yn as vg,Yt as c8,Z as Ln,Zt as dT,_ as Bo,_n as k,_t as Sd,a as Ot,at as Og,b as De,bn as kg,bt as T,c as _e,cn as hg,d as Ut,dn as ie,dt as Qa$1,en as ev,er as yg,et as M8,f as $r,fn as iw,ft as Qe$1,g as At$1,gn as ju,gt as Rw,h as Ah,ht as R_,i as F$1,ir as zu,it as O,jt as Xs,k as Ft$1,kn as nV,kt as Wu,l as jt,lt as Pt,mn as jn,n as B,nn as fe,nr as z,nt as Nd,o as Re,on as gg,ot as Or,p as $w,pn as jg,pt as Qv,q as Kg,qn as ug,qt as b,r as Et,rr as zi,rt as Nw,s as Rt$1,sn as h,st as P,tn as ew,tr as yp,tt as Md,u as ve,ut as Pw,v as C$,vn as k8,vt as Sg,w as Eg,wn as lg,x as Dg,xt as TT,y as CE,yn as k_,yt as Sr,z as Hw,zn as ri$1}from"./main-YZVHAC3J.js";import{t as w}from"./chunk-5rmXKlv6.js";import{a as jt$1,i as it,n as at,o as lt$1,r as b$1,s as pt,t as Wt}from"./chunk-BjNsp5My.js";import{B as oo,C as X,D as bd,E as an$1,F as ks,L as mo,N as kl,O as fo,P as kr$1,S as Vt$1,W as xr,_ as Se,a as Es,d as Ln$1,f as On,g as Ps,h as Pn,i as Ce,j as io,l as Ir,m as Ot$1,n as As,p as Os,u as La$1,v as Tn,w as Xt$1,z as on$1}from"./chunk-C19H9WPx.js";var Kt=(()=>{class n{_elementRef=h(fe);focus(){this._elementRef.nativeElement.focus()}static ɵfac=function(t){return new(t||n)};static ɵdir=Fe({type:n,selectors:[[``,`cdkStepHeader`,``]],hostAttrs:[`role`,`tab`]})}return n})();var Yt=(()=>{class n{template=h(Sr);static ɵfac=function(t){return new(t||n)};static ɵdir=Fe({type:n,selectors:[[``,`cdkStepLabel`,``]]})}return n})();var Me={NUMBER:`number`,EDIT:`edit`,DONE:`done`,ERROR:`error`};var Aa=new b(`STEPPER_GLOBAL_OPTIONS`);var Rt=(()=>{class n{_stepperOptions;_stepper=h(ot);_displayDefaultIndicatorType;stepLabel;_childForms;content;stepControl;get interacted(){return this._interacted()}set interacted(e){this._interacted.set(e)}_interacted=At$1(!1);interactedStream=new Ee;label;errorMessage;ariaLabel;ariaLabelledby;get state(){return this._state()}set state(e){this._state.set(e)}_state=At$1(void 0);get editable(){return this._editable()}set editable(e){this._editable.set(e)}_editable=At$1(!0);optional=!1;get completed(){let e=this._completedOverride(),t=this._interacted();return e??(t&&(!this.stepControl||Pa(this.stepControl)))}set completed(e){this._completedOverride.set(e)}_completedOverride=At$1(null);index=At$1(-1);isSelected=Zw(()=>this._stepper.selectedIndex===this.index());indicatorType=Zw(()=>{let e=this.isSelected(),t=this.completed,a=this._state()??Me.NUMBER,i=this._editable();return this._showError()&&this.hasError&&!e?Me.ERROR:this._displayDefaultIndicatorType?!t||e?Me.NUMBER:i?Me.EDIT:Me.DONE:t&&!e?Me.DONE:t&&e?a:i&&e?Me.EDIT:a});isNavigable=Zw(()=>{let e=this.isSelected();return this.completed||e||!this._stepper.linear});get hasError(){return this._customError()??this._getDefaultError()}set hasError(e){this._customError.set(e)}_customError=At$1(null);_getDefaultError(){return this.interacted&&!!this.stepControl&&pa(this.stepControl)}constructor(){let e=h(Aa,{optional:!0});this._stepperOptions=e||{},this._displayDefaultIndicatorType=this._stepperOptions.displayDefaultIndicatorType!==!1}select(){this._stepper.selected=this}reset(){this._interacted.set(!1),this._completedOverride()!=null&&this._completedOverride.set(!1),this._customError()!=null&&this._customError.set(!1),this.stepControl&&(this._childForms?.forEach(e=>e.resetForm?.()),Va(this.stepControl))}ngOnChanges(){this._stepper._stateChanged()}_markAsInteracted(){this._interacted()||(this._interacted.set(!0),this.interactedStream.emit(this))}_showError(){return this._stepperOptions.showError??this._customError()!=null}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`*`];function t(a,i){a&1&&Fr(0)}return Ft$1({type:n,selectors:[[`cdk-step`]],contentQueries:function(i,d,m){if(i&1&&Dg(m,Yt,5)(m,Ce,5),i&2){let b;iw(b=sw())&&(d.stepLabel=b.first),iw(b=sw())&&(d._childForms=b)}},viewQuery:function(i,d){if(i&1&&Eg(Sr,7),i&2){let m;iw(m=sw())&&(d.content=m.first)}},inputs:{stepControl:`stepControl`,label:`label`,errorMessage:`errorMessage`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],state:`state`,editable:[2,`editable`,`editable`,Pt],optional:[2,`optional`,`optional`,Pt],completed:[2,`completed`,`completed`,Pt],hasError:[2,`hasError`,`hasError`,Pt]},outputs:{interactedStream:`interacted`},exportAs:[`cdkStep`],features:[Wl],ngContentSelectors:e,decls:1,vars:0,template:function(i,d){i&1&&(zu(),ug(0,t,1,0,`ng-template`))},encapsulation:2})})()}return n})();var ot=(()=>{class n{_dir=h(TT,{optional:!0});_changeDetectorRef=h(Kg);_elementRef=h(fe);_destroyed=new k;_keyManager;_steps;steps=new jn;_stepHeader;_sortedHeaders=new jn;get linear(){return this._linear()}set linear(e){this._linear.set(e)}_linear=At$1(!1);get selectedIndex(){return this._selectedIndex()}set selectedIndex(e){this._steps?(this._isValidIndex(e),this.selectedIndex!==e&&(this.selected?._markAsInteracted(),!this._anyControlsInvalidOrPending(e)&&(e>=this.selectedIndex||this.steps.toArray()[e].editable)&&this._updateSelectedItemIndex(e))):this._selectedIndex.set(e)}_selectedIndex=At$1(0);get selected(){return this.steps?this.steps.toArray()[this.selectedIndex]:void 0}set selected(e){this.selectedIndex=e&&this.steps?this.steps.toArray().indexOf(e):-1}selectionChange=new Ee;selectedIndexChange=new Ee;_groupId=h(xd).getId(`cdk-stepper-`);get orientation(){return this._orientation}set orientation(e){this._orientation=e,this._keyManager&&this._keyManager.withVerticalOrientation(e===`vertical`)}_orientation=`horizontal`;ngAfterContentInit(){this._steps.changes.pipe(Ya$1(this._steps),vn(this._destroyed)).subscribe(e=>{this.steps.reset(e.filter(t=>t._stepper===this)),this.steps.forEach((t,a)=>t.index.set(a)),this.steps.notifyOnChanges()})}ngAfterViewInit(){if(this._stepHeader.changes.pipe(Ya$1(this._stepHeader),vn(this._destroyed)).subscribe(e=>{this._sortedHeaders.reset(e.toArray().sort((t,a)=>t._elementRef.nativeElement.compareDocumentPosition(a._elementRef.nativeElement)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)),this._sortedHeaders.notifyOnChanges()}),this._keyManager=new Nd(this._sortedHeaders).withWrap().withHomeAndEnd().withVerticalOrientation(this._orientation===`vertical`),this._keyManager.updateActiveItem(this.selectedIndex),(this._dir?this._dir.change:Xr()).pipe(Ya$1(this._layoutDirection()),vn(this._destroyed)).subscribe(e=>this._keyManager?.withHorizontalOrientation(e)),this._keyManager.updateActiveItem(this.selectedIndex),this.steps.changes.subscribe(()=>{this.selected||this._selectedIndex.set(Math.max(this.selectedIndex-1,0))}),this._isValidIndex(this.selectedIndex)||this._selectedIndex.set(0),this.linear&&this.selectedIndex>0){let e=this.steps.toArray().slice(0,this._selectedIndex());for(let t of e)t._markAsInteracted()}}ngOnDestroy(){this._keyManager?.destroy(),this.steps.destroy(),this._sortedHeaders.destroy(),this._destroyed.next(),this._destroyed.complete()}next(){this.selectedIndex=Math.min(this._selectedIndex()+1,this.steps.length-1)}previous(){this.selectedIndex=Math.max(this._selectedIndex()-1,0)}reset(){this._updateSelectedItemIndex(0),this.steps.forEach(e=>e.reset()),this._stateChanged()}_getStepLabelId(e){return`${this._groupId}-label-${e}`}_getStepContentId(e){return`${this._groupId}-content-${e}`}_stateChanged(){this._changeDetectorRef.markForCheck()}_getAnimationDirection(e){let t=e-this._selectedIndex();return t<0?this._layoutDirection()===`rtl`?`next`:`previous`:t>0?this._layoutDirection()===`rtl`?`previous`:`next`:`current`}_getFocusIndex(){return this._keyManager?this._keyManager.activeItemIndex:this._selectedIndex()}_updateSelectedItemIndex(e){let t=this.steps.toArray(),a=this._selectedIndex();this.selectionChange.emit({selectedIndex:e,previouslySelectedIndex:a,selectedStep:t[e],previouslySelectedStep:t[a]}),this._keyManager&&(this._containsFocus()?this._keyManager.setActiveItem(e):this._keyManager.updateActiveItem(e)),this._selectedIndex.set(e),this.selectedIndexChange.emit(e),this._stateChanged()}_onKeydown(e){let t=ev(e),a=e.keyCode,i=this._keyManager;i?.activeItemIndex!=null&&!t&&(a===32||a===13)?(this.selectedIndex=i.activeItemIndex,e.preventDefault()):i?.setFocusOrigin(`keyboard`).onKeydown(e)}_anyControlsInvalidOrPending(e){return this.linear&&e>=0?this.steps.toArray().slice(0,e).some(t=>{let a=t.stepControl;return(a?pa(a)||La(a)||!t.interacted:!t.completed)&&!t.optional&&!t._completedOverride()}):!1}_layoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_containsFocus(){let e=this._elementRef.nativeElement,t=tT();return e===t||e.contains(t)}_isValidIndex(e){return e>-1&&(!this.steps||e<this.steps.length)}static ɵfac=function(t){return new(t||n)};static ɵdir=Fe({type:n,selectors:[[``,`cdkStepper`,``]],contentQueries:function(t,a,i){if(t&1&&Dg(i,Rt,5)(i,Kt,5),t&2){let d;iw(d=sw())&&(a._steps=d),iw(d=sw())&&(a._stepHeader=d)}},inputs:{linear:[2,`linear`,`linear`,Pt],selectedIndex:[2,`selectedIndex`,`selectedIndex`,Xu],selected:`selected`,orientation:`orientation`},outputs:{selectionChange:`selectionChange`,selectedIndexChange:`selectedIndexChange`},exportAs:[`cdkStepper`]})}return n})();function zt(n){return typeof n==`function`}function Pa(n){return zt(n)?n().valid():n.valid}function pa(n){return zt(n)?n().invalid():n.invalid}function La(n){return zt(n)?n().pending():n.pending}function Va(n){zt(n)?n().reset():n.reset()}var ma=(()=>{class n{_stepper=h(ot);type=`button`;static ɵfac=function(t){return new(t||n)};static ɵdir=Fe({type:n,selectors:[[`button`,`cdkStepperPrevious`,``]],hostVars:1,hostBindings:function(t,a){t&1&&vg(`click`,function(){return a._stepper.previous()}),t&2&&yg(`type`,a.type)},inputs:{type:`type`}})}return n})();function ua(n){return Error(`Unable to find icon with the name "${n}"`)}function Ba(){return Error(`Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.`)}function ha(n){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${n}".`)}function fa(n){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${n}".`)}var me=class{url;svgText;options;svgElement=null;constructor(o,e,t){this.url=o,this.svgText=e,this.options=t}};var ga=(()=>{class n{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=/* @__PURE__ */ new Map;_iconSetConfigs=/* @__PURE__ */ new Map;_cachedIconsByUrl=/* @__PURE__ */ new Map;_inProgressUrlFetches=/* @__PURE__ */ new Map;_fontCssClassesByAlias=/* @__PURE__ */ new Map;_resolvers=[];_defaultFontSetClass;constructor(e,t,a,i){this._httpClient=e,this._sanitizer=t,this._errorHandler=i,this._document=a}addSvgIcon(e,t,a){return this.addSvgIconInNamespace(``,e,t,a)}addSvgIconLiteral(e,t,a){return this.addSvgIconLiteralInNamespace(``,e,t,a)}addSvgIconInNamespace(e,t,a,i){return this._addSvgIconConfig(e,t,new me(a,null,i))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,t,a,i){let d=this._sanitizer.sanitize(z.HTML,a);if(!d)throw fa(a);let m=dT(d);return this._addSvgIconConfig(e,t,new me(``,m,i))}addSvgIconSet(e,t){return this.addSvgIconSetInNamespace(``,e,t)}addSvgIconSetLiteral(e,t){return this.addSvgIconSetLiteralInNamespace(``,e,t)}addSvgIconSetInNamespace(e,t,a){return this._addSvgIconSetConfig(e,new me(t,null,a))}addSvgIconSetLiteralInNamespace(e,t,a){let i=this._sanitizer.sanitize(z.HTML,t);if(!i)throw fa(t);let d=dT(i);return this._addSvgIconSetConfig(e,new me(``,d,a))}registerFontClassAlias(e,t=e){return this._fontCssClassesByAlias.set(e,t),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass??=Ha(this._document),this._defaultFontSetClass}getSvgIconFromUrl(e){let t=this._sanitizer.sanitize(z.RESOURCE_URL,e);if(!t)throw ha(e);let a=this._cachedIconsByUrl.get(t);return a?Xr(Ft(a)):this._loadSvgIconFromConfig(new me(e,null)).pipe(Qa$1(i=>this._cachedIconsByUrl.set(t,i)),re(i=>Ft(i)))}getNamedSvgIcon(e,t=``){let a=ba(t,e),i=this._svgIconConfigs.get(a);if(i)return this._getSvgFromConfig(i);if(i=this._getIconConfigFromResolvers(t,e),i)return this._svgIconConfigs.set(a,i),this._getSvgFromConfig(i);let d=this._iconSetConfigs.get(t);return d?this._getSvgFromIconSetConfigs(e,d):Hv(ua(a))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?Xr(Ft(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(re(t=>Ft(t)))}_getSvgFromIconSetConfigs(e,t){let a=this._extractIconWithNameFromAnySet(e,t);if(a)return Xr(a);let i=t.filter(d=>!d.svgText).map(d=>this._loadSvgIconSetFromConfig(d).pipe(If(m=>{let C=`Loading icon set URL: ${this._sanitizer.sanitize(z.RESOURCE_URL,d.url)} failed: ${m.message}`;return this._errorHandler.handleError(new Error(C)),Xr(null)})));return Xv(i).pipe(re(()=>{let d=this._extractIconWithNameFromAnySet(e,t);if(!d)throw ua(e);return d}))}_extractIconWithNameFromAnySet(e,t){for(let a=t.length-1;a>=0;a--){let i=t[a];if(i.svgText&&i.svgText.toString().indexOf(e)>-1){let d=this._svgElementFromConfig(i),m=this._extractSvgIconFromSet(d,e,i.options);if(m)return m}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(Qa$1(t=>e.svgText=t),re(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?Xr(null):this._fetchIcon(e).pipe(Qa$1(t=>e.svgText=t))}_extractSvgIconFromSet(e,t,a){let i=e.querySelector(`[id="${t}"]`);if(!i)return null;let d=i.cloneNode(!0);if(d.removeAttribute(`id`),d.nodeName.toLowerCase()===`svg`)return this._setSvgAttributes(d,a);if(d.nodeName.toLowerCase()===`symbol`)return this._setSvgAttributes(this._toSvgElement(d),a);let m=this._svgElementFromString(dT(`<svg></svg>`));return m.appendChild(d),this._setSvgAttributes(m,a)}_svgElementFromString(e){let t=this._document.createElement(`DIV`);t.innerHTML=e;let a=t.querySelector(`svg`);if(!a)throw Error(`<svg> tag not found`);return a}_toSvgElement(e){let t=this._svgElementFromString(dT(`<svg></svg>`)),a=e.attributes;for(let i=0;i<a.length;i++){let{name:d,value:m}=a[i],b=d.toLowerCase();b!==`id`&&!b.startsWith(`on`)&&t.setAttribute(d,m)}for(let i=0;i<e.childNodes.length;i++)e.childNodes[i].nodeType===this._document.ELEMENT_NODE&&t.appendChild(e.childNodes[i].cloneNode(!0));return t}_setSvgAttributes(e,t){return e.setAttribute(`fit`,``),e.setAttribute(`height`,`100%`),e.setAttribute(`width`,`100%`),e.setAttribute(`preserveAspectRatio`,`xMidYMid meet`),e.setAttribute(`focusable`,`false`),t&&t.viewBox&&e.setAttribute(`viewBox`,t.viewBox),e}_fetchIcon(e){let{url:t,options:a}=e,i=a?.withCredentials??!1;if(!this._httpClient)throw Ba();if(t==null)throw Error(`Cannot fetch icon from URL "${t}".`);let d=this._sanitizer.sanitize(z.RESOURCE_URL,t);if(!d)throw ha(t);let m=this._inProgressUrlFetches.get(d);if(m)return m;let b=this._httpClient.get(d,{responseType:`text`,withCredentials:i}).pipe(re(C=>dT(C)),Ga$1(()=>this._inProgressUrlFetches.delete(d)),qa$1());return this._inProgressUrlFetches.set(d,b),b}_addSvgIconConfig(e,t,a){return this._svgIconConfigs.set(ba(e,t),a),this}_addSvgIconSetConfig(e,t){let a=this._iconSetConfigs.get(e);return a?a.push(t):this._iconSetConfigs.set(e,[t]),this}_svgElementFromConfig(e){if(!e.svgElement){let t=this._svgElementFromString(e.svgText);this._setSvgAttributes(t,e.options),e.svgElement=t}return e.svgElement}_getIconConfigFromResolvers(e,t){for(let a=0;a<this._resolvers.length;a++){let i=this._resolvers[a](t,e);if(i)return Ga(i)?new me(i.url,null,i.options):new me(i,null)}}static ɵfac=function(t){return new(t||n)(T(JS,8),T(Ed),T(P,8),T(He))};static ɵprov=O({token:n,factory:n.ɵfac,providedIn:`root`})}return n})();function Ft(n){return n.cloneNode(!0)}function ba(n,o){return n+`:`+o}function Ga(n){return!!(n.url&&n.options)}function Ha(n){let o=null,e=!1;return n.fonts&&typeof n.fonts.forEach==`function`&&n.fonts.forEach(t=>{let a=t.family.replace(/['"]/g,``).trim().toLowerCase();(a===`material icons`||a.startsWith(`material icons `))&&(e=!0),a.startsWith(`material symbols rounded`)?o=`rounded`:a.startsWith(`material symbols sharp`)?o=`sharp`:a.startsWith(`material symbols`)&&(o=`outlined`)}),[o&&!e?`material-symbols-${o}`:`material-icons`,`mat-ligature-font`]}var qa=new b(`MAT_ICON_DEFAULT_OPTIONS`);var ja=new b(`mat-icon-location`,{providedIn:`root`,factory:()=>{let n=h(P),o=n?n.location:null;return{getPathname:()=>o?o.pathname+o.search:``}}});var va=[`clip-path`,`color-profile`,`src`,`cursor`,`fill`,`filter`,`marker`,`marker-start`,`marker-mid`,`marker-end`,`mask`,`stroke`];var Wa=va.map(n=>`[${n}]`).join(`, `);var $a=/^url\(['"]?#(.*?)['"]?\)$/;function _a(n){return n.replace(/[\\']/g,`\\$&`)}var ya=(()=>{class n{_elementRef=h(fe);_iconRegistry=h(ga);_location=h(ja);_errorHandler=h(He);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let t=this._cleanupFontValue(e);t!==this._fontSet&&(this._fontSet=t,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let t=this._cleanupFontValue(e);t!==this._fontIcon&&(this._fontIcon=t,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=ie.EMPTY;constructor(){let e=h(new Ug(`aria-hidden`),{optional:!0}),t=h(qa,{optional:!0});t&&(t.color&&(this.color=this._defaultColor=t.color),t.fontSet&&(this.fontSet=t.fontSet)),e||this._elementRef.nativeElement.setAttribute(`aria-hidden`,`true`)}_splitIconName(e){if(!e)return[``,``];let t=e.split(`:`);switch(t.length){case 1:return[``,t[0]];case 2:return t;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let t=this._location.getPathname();t!==this._previousPath&&(this._previousPath=t,this._prependPathToReferences(t))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let t=this._location.getPathname();this._previousPath=t,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(t),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,t=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();t--;){let a=e.childNodes[t];(a.nodeType!==1||a.nodeName.toLowerCase()===`svg`)&&a.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,t=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(a=>a.length>0);this._previousFontSetClass.forEach(a=>e.classList.remove(a)),t.forEach(a=>e.classList.add(a)),this._previousFontSetClass=t,this.fontIcon!==this._previousFontIconClass&&!t.includes(`mat-ligature-font`)&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e==`string`?e.trim().split(` `)[0]:e}_prependPathToReferences(e){let t=this._elementsWithExternalReferences,i=_a(e.startsWith(`//`)?`/.${e}`:e);t&&t.forEach((d,m)=>{d.forEach(b=>{let C=_a(b.value);m.setAttribute(b.name,`url('${i}#${C}')`)})})}_cacheChildrenWithExternalReferences(e){let t=e.querySelectorAll(Wa),a=this._elementsWithExternalReferences=this._elementsWithExternalReferences||/* @__PURE__ */ new Map;for(let i=0;i<t.length;i++)va.forEach(d=>{let m=t[i],b=m.getAttribute(d),C=b?b.match($a):null;if(C){let S=a.get(m);S||(S=[],a.set(m,S)),S.push({name:d,value:C[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[t,a]=this._splitIconName(e);t&&(this._svgNamespace=t),a&&(this._svgName=a),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(a,t).pipe(to(1)).subscribe(i=>this._setSvgElement(i),i=>{let d=`Error retrieving icon ${t}:${a}! ${i.message}`;this._errorHandler.handleError(new Error(d))})}}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){return Ft$1({type:n,selectors:[[`mat-icon`]],hostAttrs:[`role`,`img`,1,`mat-icon`,`notranslate`],hostVars:10,hostBindings:function(a,i){a&2&&(Bo(`data-mat-icon-type`,i._usingFontIcon()?`font`:`svg`)(`data-mat-icon-name`,i._svgName||i.fontIcon)(`data-mat-icon-namespace`,i._svgNamespace||i.fontSet)(`fontIcon`,i._usingFontIcon()?i.fontIcon:null),Gu(i.color?`mat-`+i.color:``),nn$1(`mat-icon-inline`,i.inline)(`mat-icon-no-color`,i.color!==`primary`&&i.color!==`accent`&&i.color!==`warn`))},inputs:{color:`color`,inline:[2,`inline`,`inline`,Pt],svgIcon:`svgIcon`,fontSet:`fontSet`,fontIcon:`fontIcon`},exportAs:[`matIcon`],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,i){a&1&&(zu(),Fr(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--%NS%mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2})})()}return n})();var Zt=(()=>{class n extends Yt{static ɵfac=(()=>{let e;return function(a){return(e||(e=Ah(n)))(a||n)}})();static ɵdir=Fe({type:n,selectors:[[``,`matStepLabel`,``]],features:[Xs]})}return n})();var Ua=(()=>{class n{changes=new k;optionalLabel=`Optional`;completedLabel=`Completed`;editableLabel=`Editable`;static ɵfac=function(t){return new(t||n)};static ɵprov=L({token:n,factory:n.ɵfac})}return n})();var Xt=(()=>{class n extends Kt{_intl=h(Ua);_focusMonitor=h(Sd);_intlSubscription;state;label;errorMessage;iconOverrides;index;selected=!1;active=!1;optional=!1;disableRipple=!1;color;constructor(){super();let e=h(ri$1);e.load(uv),e.load(nT);let t=h(Kg);this._intlSubscription=this._intl.changes.subscribe(()=>t.markForCheck())}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){this._intlSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._elementRef)}focus(e,t){e?this._focusMonitor.focusVia(this._elementRef,e,t):this._elementRef.nativeElement.focus(t)}_stringLabel(){return this.label instanceof Zt?null:this.label}_templateLabel(){return this.label instanceof Zt?this.label:null}_getHostElement(){return this._elementRef.nativeElement}_getDefaultTextForState(e){return e==`number`?`${this.index+1}`:e==`edit`?`create`:e==`error`?`warning`:e}_hasEmptyLabel(){return!this._stringLabel()&&!this._templateLabel()&&!this._hasOptionalLabel()&&!this._hasErrorLabel()}_hasOptionalLabel(){return this.optional&&this.state!==`error`}_hasErrorLabel(){return this.state===`error`}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=(s,x,f)=>({index:s,active:x,optional:f});function t(s,x){if(s&1&&gg(0,2),s&2){let f=nw();pg(`ngTemplateOutlet`,f.iconOverrides[f.state])(`ngTemplateOutletContext`,Pw(2,e,f.index,f.active,f.optional))}}function a(s,x){if(s&1&&(Vs(0,`span`,7),Nw(1),Hu()),s&2){let f=nw(2);mu(),Og(f._getDefaultTextForState(f.state))}}function i(s,x){if(s&1&&(Vs(0,`span`,8),Nw(1),Hu()),s&2){let f=nw(3);mu(),Og(f._intl.completedLabel)}}function d(s,x){if(s&1&&(Vs(0,`span`,8),Nw(1),Hu()),s&2){let f=nw(3);mu(),Og(f._intl.editableLabel)}}function m(s,x){if(s&1&&(ju(0,i,2,1,`span`,8)(1,d,2,1,`span`,8),Vs(2,`mat-icon`,7),Nw(3),Hu()),s&2){let f=nw(2);Vu(f.state===`done`?0:f.state===`edit`?1:-1),mu(3),Og(f._getDefaultTextForState(f.state))}}function b(s,x){if(s&1&&ju(0,a,2,1,`span`,7)(1,m,4,2),s&2){let ue=nw();Vu(ue.state===`number`?0:1)}}function C(s,x){s&1&&(Vs(0,`div`,4),gg(1,9),Hu()),s&2&&(mu(),pg(`ngTemplateOutlet`,x.template))}function S(s,x){if(s&1&&(Vs(0,`div`,4),Nw(1),Hu()),s&2){let f=nw();mu(),Og(f.label)}}function w(s,x){if(s&1&&(Vs(0,`div`,5),Nw(1),Hu()),s&2){let f=nw();mu(),Og(f._intl.optionalLabel)}}function R(s,x){if(s&1&&(Vs(0,`div`,6),Nw(1),Hu()),s&2){let f=nw();mu(),Og(f.errorMessage)}}return Ft$1({type:n,selectors:[[`mat-step-header`]],hostAttrs:[`role`,``,1,`mat-step-header`],hostVars:4,hostBindings:function(x,f){x&2&&(Gu(`mat-`+(f.color||`primary`)),nn$1(`mat-step-header-empty-label`,f._hasEmptyLabel()))},inputs:{state:`state`,label:`label`,errorMessage:`errorMessage`,iconOverrides:`iconOverrides`,index:`index`,selected:`selected`,active:`active`,optional:`optional`,disableRipple:`disableRipple`,color:`color`},features:[Xs],decls:10,vars:17,consts:[[`matRipple`,``,1,`mat-step-header-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mat-step-icon-content`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[1,`mat-step-label`],[1,`mat-step-text-label`],[1,`mat-step-optional`],[1,`mat-step-sub-label-error`],[`aria-hidden`,`true`],[1,`cdk-visually-hidden`],[3,`ngTemplateOutlet`]],template:function(x,f){if(x&1&&(hg(0,`div`,0),Vs(1,`div`)(2,`div`,1),ju(3,t,1,6,`ng-container`,2)(4,b,2,1),Hu()(),Vs(5,`div`,3),ju(6,C,2,1,`div`,4)(7,S,2,1,`div`,4),ju(8,w,2,1,`div`,5),ju(9,R,2,1,`div`,6),Hu()),x&2){let ue;pg(`matRippleTrigger`,f._getHostElement())(`matRippleDisabled`,f.disableRipple),mu(),Gu(Rw(`mat-step-icon-state-`,f.state,` mat-step-icon`)),nn$1(`mat-step-icon-selected`,f.selected),mu(2),Vu(f.iconOverrides&&f.iconOverrides[f.state]?3:4),mu(2),nn$1(`mat-step-label-active`,f.active)(`mat-step-label-selected`,f.selected)(`mat-step-label-error`,f.state==`error`),mu(),Vu((ue=f._templateLabel())?6:f._stringLabel()?7:-1,ue),mu(2),Vu(f._hasOptionalLabel()?8:-1),mu(),Vu(f._hasErrorLabel()?9:-1)}},dependencies:[c8,JC,ya],styles:[`.mat-step-header {
  overflow: hidden;
  outline: none;
  cursor: pointer;
  position: relative;
  box-sizing: content-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-step-header:focus-visible .mat-focus-indicator::before {
  content: "";
}
.mat-step-header:hover[aria-disabled=true] {
  cursor: default;
}
.mat-step-header:hover:not([aria-disabled]), .mat-step-header:hover[aria-disabled=false] {
  background-color: var(--%NS%mat-stepper-header-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
  border-radius: var(--%NS%mat-stepper-header-hover-state-layer-shape, var(--%NS%mat-sys-corner-medium));
}
.mat-step-header:hover:not([aria-disabled]) .mat-step-header-ripple::before, .mat-step-header:hover[aria-disabled=false] .mat-step-header-ripple::before {
  border-radius: var(--%NS%mat-stepper-header-hover-state-layer-shape, var(--%NS%mat-sys-corner-medium));
}
.mat-step-header.cdk-keyboard-focused, .mat-step-header.cdk-program-focused {
  background-color: var(--%NS%mat-stepper-header-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  border-radius: var(--%NS%mat-stepper-header-focus-state-layer-shape, var(--%NS%mat-sys-corner-medium));
}
.mat-step-header.cdk-keyboard-focused .mat-step-header-ripple::before, .mat-step-header.cdk-program-focused .mat-step-header-ripple::before {
  border-radius: var(--%NS%mat-stepper-header-focus-state-layer-shape, var(--%NS%mat-sys-corner-medium));
}
@media (hover: none) {
  .mat-step-header:hover {
    background: none;
  }
}
@media (forced-colors: active) {
  .mat-step-header {
    outline: solid 1px;
  }
  .mat-step-header[aria-selected=true] .mat-step-label {
    text-decoration: underline;
  }
  .mat-step-header[aria-disabled=true] {
    outline-color: GrayText;
  }
  .mat-step-header[aria-disabled=true] .mat-step-label,
  .mat-step-header[aria-disabled=true] .mat-step-icon,
  .mat-step-header[aria-disabled=true] .mat-step-optional {
    color: GrayText;
  }
}

.mat-step-optional {
  font-size: 12px;
  color: var(--%NS%mat-stepper-header-optional-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}

.mat-step-sub-label-error {
  font-size: 12px;
  font-weight: normal;
}

.mat-step-icon {
  border-radius: var(--%NS%mat-stepper-header-icon-shape, var(--%NS%mat-sys-corner-full));
  height: 24px;
  width: 24px;
  flex-shrink: 0;
  position: relative;
  color: var(--%NS%mat-stepper-header-icon-foreground-color, var(--%NS%mat-sys-surface));
  background-color: var(--%NS%mat-stepper-header-icon-background-color, var(--%NS%mat-sys-on-surface-variant));
}

.mat-step-icon-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
}

.mat-step-icon .mat-icon {
  font-size: 16px;
  height: 16px;
  width: 16px;
}

.mat-step-icon-state-error {
  background-color: var(--%NS%mat-stepper-header-error-state-icon-background-color, transparent);
  color: var(--%NS%mat-stepper-header-error-state-icon-foreground-color, var(--%NS%mat-sys-error));
}
.mat-step-icon-state-error .mat-icon {
  font-size: 24px;
  height: 24px;
  width: 24px;
}

.mat-step-label {
  display: inline-block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 50px;
  vertical-align: middle;
  font-family: var(--%NS%mat-stepper-header-label-text-font, var(--%NS%mat-sys-title-small-font));
  font-size: var(--%NS%mat-stepper-header-label-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-stepper-header-label-text-weight, var(--%NS%mat-sys-title-small-weight));
  color: var(--%NS%mat-stepper-header-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-step-label.mat-step-label-active {
  color: var(--%NS%mat-stepper-header-selected-state-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-step-label.mat-step-label-error {
  color: var(--%NS%mat-stepper-header-error-state-label-text-color, var(--%NS%mat-sys-error));
  font-size: var(--%NS%mat-stepper-header-error-state-label-text-size, var(--%NS%mat-sys-title-small-size));
}
.mat-step-label.mat-step-label-selected {
  font-size: var(--%NS%mat-stepper-header-selected-state-label-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-stepper-header-selected-state-label-text-weight, var(--%NS%mat-sys-title-small-weight));
}
.mat-step-header-empty-label .mat-step-label {
  min-width: 0;
}

.mat-step-text-label {
  text-overflow: ellipsis;
  overflow: hidden;
}

.mat-step-header .mat-step-header-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-step-icon-selected {
  background-color: var(--%NS%mat-stepper-header-selected-state-icon-background-color, var(--%NS%mat-sys-primary));
  color: var(--%NS%mat-stepper-header-selected-state-icon-foreground-color, var(--%NS%mat-sys-on-primary));
}

.mat-step-icon-state-done {
  background-color: var(--%NS%mat-stepper-header-done-state-icon-background-color, var(--%NS%mat-sys-primary));
  color: var(--%NS%mat-stepper-header-done-state-icon-foreground-color, var(--%NS%mat-sys-on-primary));
}

.mat-step-icon-state-edit {
  background-color: var(--%NS%mat-stepper-header-edit-state-icon-background-color, var(--%NS%mat-sys-primary));
  color: var(--%NS%mat-stepper-header-edit-state-icon-foreground-color, var(--%NS%mat-sys-on-primary));
}
`],encapsulation:2})})()}return n})();var Jt=(()=>{class n{templateRef=h(Sr);name;static ɵfac=function(t){return new(t||n)};static ɵdir=Fe({type:n,selectors:[[`ng-template`,`matStepperIcon`,``]],inputs:{name:[0,`matStepperIcon`,`name`]}})}return n})();var Qa=(()=>{class n{_template=h(Sr);static ɵfac=function(t){return new(t||n)};static ɵdir=Fe({type:n,selectors:[[`ng-template`,`matStepContent`,``]]})}return n})();var en=(()=>{class n extends Rt{_errorStateMatcher=h(kr$1,{skipSelf:!0});_viewContainerRef=h(Or);_isSelected=ie.EMPTY;stepLabel=void 0;color;_lazyContent;_portal;ngAfterContentInit(){this._isSelected=this._stepper.steps.changes.pipe(Ka(()=>this._stepper.selectionChange.pipe(re(e=>e.selectedStep===this),Ya$1(this._stepper.selected===this)))).subscribe(e=>{e&&this._lazyContent&&!this._portal&&(this._portal=new B(this._lazyContent._template,this._viewContainerRef))})}ngOnDestroy(){this._isSelected.unsubscribe()}isErrorState(e,t){let a=this._errorStateMatcher.isErrorState(e,t),i=!!(e&&e.invalid&&this.interacted);return a||i}isSignalErrorState(e){let t=this._errorStateMatcher.isSignalErrorState?.(e)??!1,a=!!(e&&e().invalid()&&this.interacted);return t||a}static ɵfac=(()=>{let e;return function(a){return(e||(e=Ah(n)))(a||n)}})();static ɵcmp=(function(){let e=[`*`];function t(i,d){}function a(i,d){if(i&1&&(Fr(0),lg(1,t,0,0,`ng-template`,0)),i&2){let m=nw();mu(),pg(`cdkPortalOutlet`,m._portal)}}return Ft$1({type:n,selectors:[[`mat-step`]],contentQueries:function(d,m,b){if(d&1&&Dg(b,Zt,5)(b,Qa,5),d&2){let C;iw(C=sw())&&(m.stepLabel=C.first),iw(C=sw())&&(m._lazyContent=C.first)}},hostAttrs:[`hidden`,``],inputs:{color:`color`},exportAs:[`matStep`],features:[jg([{provide:kr$1,useExisting:n},{provide:Rt,useExisting:n}]),Xs],ngContentSelectors:e,decls:1,vars:0,consts:[[3,`cdkPortalOutlet`]],template:function(d,m){d&1&&(zu(),lg(0,a,2,1,`ng-template`))},dependencies:[Re],encapsulation:2})})()}return n})();var Ue=(()=>{class n extends ot{_ngZone=h(F);_renderer=h(Vn);_animationsDisabled=$r();_cleanupTransition;_isAnimating=At$1(!1);_stepHeader=void 0;_animatedContainers;_steps=void 0;steps=new jn;_icons;animationDone=new Ee;disableRipple=!1;color;labelPosition=`end`;headerPosition=`top`;ariaLabel=null;headerPrefix=Yg(null);_iconOverrides={};get animationDuration(){return this._animationDuration}set animationDuration(e){/^[0-9]+(?:\.[0-9]+)?$/.test(e)?this._animationDuration=e+`ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(e)?this._animationDuration=e:this._animationDuration=``}_animationDuration=``;_isServer=!h(dt).isBrowser;constructor(){super();let t=h(fe).nativeElement.nodeName.toLowerCase();this.orientation=t===`mat-vertical-stepper`?`vertical`:`horizontal`}ngAfterContentInit(){super.ngAfterContentInit(),this._icons.forEach(({name:e,templateRef:t})=>this._iconOverrides[e]=t),this.steps.changes.pipe(vn(this._destroyed)).subscribe(()=>this._stateChanged()),this.selectedIndexChange.pipe(vn(this._destroyed)).subscribe(()=>{let e=this._getAnimationDuration();e===`0ms`||e===`0s`?this._onAnimationDone():this._isAnimating.set(!0)}),this._ngZone.runOutsideAngular(()=>{this._animationsDisabled||setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-stepper-animations-enabled`),this._cleanupTransition=this._renderer.listen(this._elementRef.nativeElement,`transitionend`,this._handleTransitionend)},200)})}ngAfterViewInit(){if(super.ngAfterViewInit(),typeof queueMicrotask==`function`){let e=!1;this._animatedContainers.changes.pipe(Ya$1(null),vn(this._destroyed)).subscribe(()=>queueMicrotask(()=>{e||(e=!0,this.animationDone.emit()),this._stateChanged()}))}}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransition?.()}_getAnimationDuration(){return this._animationsDisabled?`0ms`:this.animationDuration?this.animationDuration:this.orientation===`horizontal`?`500ms`:`225ms`}_handleTransitionend=e=>{let t=e.target;if(!t)return;let a=this.orientation===`horizontal`&&e.propertyName===`transform`&&t.classList.contains(`mat-horizontal-stepper-content-current`),i=this.orientation===`vertical`&&e.propertyName===`grid-template-rows`&&t.classList.contains(`mat-vertical-content-container-active`);(a||i)&&this._animatedContainers.find(m=>m.nativeElement===t)&&this._onAnimationDone()};_onAnimationDone(){this._isAnimating.set(!1),this.animationDone.emit()}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`animatedContainer`],t=[`*`],a=y=>({steps:y}),i=y=>({step:y});function d(y,k){y&1&&Fr(0)}function m(y,k){if(y&1&&(Vs(0,`div`,5),gg(1,9)(2,6),Hu()),y&2){let h=nw(2),g=cw(6);mu(),pg(`ngTemplateOutlet`,h.headerPrefix()),mu(),pg(`ngTemplateOutlet`,g)(`ngTemplateOutletContext`,Fw(3,a,h.steps))}}function b(y,k){if(y&1&&gg(0,6),y&2){let h=nw(2),g=cw(6);pg(`ngTemplateOutlet`,g)(`ngTemplateOutletContext`,Fw(2,a,h.steps))}}function C(y,k){if(y&1&&(Vs(0,`div`,10,2),gg(2,9),Hu()),y&2){let h=k.$implicit,g=k.$index,P=nw(2);Gu(`mat-horizontal-stepper-content-`+P._getAnimationDirection(g)),pg(`id`,P._getStepContentId(g)),Bo(`aria-labelledby`,P._getStepLabelId(g))(`inert`,P.selectedIndex===g?null:``),mu(2),pg(`ngTemplateOutlet`,h.content)}}function S(y,k){if(y&1&&(Vs(0,`div`,3),ju(1,m,3,5,`div`,5)(2,b,1,4,`ng-container`,6),Vs(3,`div`,7),qI(4,C,3,6,`div`,8,WI),Hu()()),y&2){let h=nw();mu(),Vu(h.headerPrefix()?1:2),mu(3),ZI(h.steps)}}function w(y,k){if(y&1&&gg(0,9),y&2){let h=nw(2);pg(`ngTemplateOutlet`,h.headerPrefix())}}function R(y,k){if(y&1&&(Vs(0,`div`,11),gg(1,6),Vs(2,`div`,12,2)(4,`div`,13)(5,`div`,14),gg(6,9),Hu()()()()),y&2){let h=k.$implicit,g=k.$index,P=k.$index,Ze=k.$count,Xe=nw(2),Fa=cw(4);mu(),pg(`ngTemplateOutlet`,Fa)(`ngTemplateOutletContext`,Fw(11,i,h)),mu(),nn$1(`mat-stepper-vertical-line`,P!==Ze-1)(`mat-vertical-content-container-active`,Xe.selectedIndex===g),Bo(`inert`,Xe.selectedIndex===g?null:``)(`aria-label`,Xe.ariaLabel),mu(2),pg(`id`,Xe._getStepContentId(g)),Bo(`aria-labelledby`,Xe._getStepLabelId(g)),mu(2),pg(`ngTemplateOutlet`,h.content)}}function s(y,k){if(y&1&&(Vs(0,`div`,4),ju(1,w,1,1,`ng-container`,9),qI(2,R,7,13,`div`,11,WI),Hu()),y&2){let h=nw();mu(),Vu(h.headerPrefix()?1:-1),mu(),ZI(h.steps)}}function x(y,k){if(y&1){let h=ew();Vs(0,`mat-step-header`,15),vg(`click`,function(){let P=rp(h).step;return op(P.select())})(`keydown`,function(P){rp(h);let Ze=nw();return op(Ze._onKeydown(P))}),Hu()}if(y&2){let h=k.step,g=nw();nn$1(`mat-horizontal-stepper-header`,g.orientation===`horizontal`)(`mat-vertical-stepper-header`,g.orientation===`vertical`),pg(`tabIndex`,g._getFocusIndex()===h.index()?0:-1)(`id`,g._getStepLabelId(h.index()))(`index`,h.index())(`state`,h.indicatorType())(`label`,h.stepLabel||h.label)(`selected`,h.isSelected())(`active`,h.isNavigable())(`optional`,h.optional)(`errorMessage`,h.errorMessage)(`iconOverrides`,g._iconOverrides)(`disableRipple`,g.disableRipple||!h.isNavigable())(`color`,h.color||g.color),Bo(`role`,g.orientation===`horizontal`?`tab`:`button`)(`aria-posinset`,g.orientation===`horizontal`?h.index()+1:null)(`aria-setsize`,g.orientation===`horizontal`?g.steps.length:null)(`aria-selected`,g.orientation===`horizontal`?h.isSelected():null)(`aria-current`,g.orientation===`vertical`&&h.isSelected()?`step`:null)(`aria-expanded`,g.orientation===`vertical`?h.isSelected():null)(`aria-controls`,g._getStepContentId(h.index()))(`aria-label`,h.ariaLabel||null)(`aria-labelledby`,!h.ariaLabel&&h.ariaLabelledby?h.ariaLabelledby:null)(`aria-disabled`,h.isNavigable()?null:!0)}}function f(y,k){y&1&&hg(0,`div`,17)}function ue(y,k){if(y&1&&(gg(0,6),ju(1,f,1,0,`div`,17)),y&2){let h=k.$implicit,g=k.$index,P=k.$count;nw(2);let Ze=cw(4);pg(`ngTemplateOutlet`,Ze)(`ngTemplateOutletContext`,Fw(3,i,h)),mu(),Vu(g!==P-1?1:-1)}}function za(y,k){if(y&1&&(Vs(0,`div`,16),qI(1,ue,2,5,null,null,WI),Hu()),y&2){let h=k.steps,g=nw();Bo(`aria-label`,g.ariaLabel),mu(),ZI(h)}}return Ft$1({type:n,selectors:[[`mat-stepper`],[`mat-vertical-stepper`],[`mat-horizontal-stepper`],[``,`matStepper`,``]],contentQueries:function(k,h,g){if(k&1&&Dg(g,en,5)(g,Jt,5),k&2){let P;iw(P=sw())&&(h._steps=P),iw(P=sw())&&(h._icons=P)}},viewQuery:function(k,h){if(k&1&&Eg(Xt,5)(e,5),k&2){let g;iw(g=sw())&&(h._stepHeader=g),iw(g=sw())&&(h._animatedContainers=g)}},hostVars:14,hostBindings:function(k,h){k&2&&(Sg(`--%NS%mat-stepper-animation-duration`,h._getAnimationDuration()),nn$1(`mat-stepper-horizontal`,h.orientation===`horizontal`)(`mat-stepper-vertical`,h.orientation===`vertical`)(`mat-stepper-label-position-end`,h.orientation===`horizontal`&&h.labelPosition==`end`)(`mat-stepper-label-position-bottom`,h.orientation===`horizontal`&&h.labelPosition==`bottom`)(`mat-stepper-header-position-bottom`,h.headerPosition===`bottom`)(`mat-stepper-animating`,h._isAnimating()))},inputs:{disableRipple:`disableRipple`,color:`color`,labelPosition:`labelPosition`,headerPosition:`headerPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],headerPrefix:[1,`headerPrefix`],animationDuration:`animationDuration`},outputs:{animationDone:`animationDone`},exportAs:[`matStepper`,`matVerticalStepper`,`matHorizontalStepper`],features:[jg([{provide:ot,useExisting:n}]),Xs],ngContentSelectors:t,decls:7,vars:2,consts:[[`stepTemplate`,``],[`horizontalStepsTemplate`,``],[`animatedContainer`,``],[1,`mat-horizontal-stepper-wrapper`],[1,`mat-vertical-stepper-wrapper`],[1,`mat-horizontal-stepper-header-wrapper`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[1,`mat-horizontal-content-container`],[`role`,`tabpanel`,1,`mat-horizontal-stepper-content`,3,`id`,`class`],[3,`ngTemplateOutlet`],[`role`,`tabpanel`,1,`mat-horizontal-stepper-content`,3,`id`],[1,`mat-step`],[1,`mat-vertical-content-container`],[`role`,`region`,1,`mat-vertical-stepper-content`,3,`id`],[1,`mat-vertical-content`],[3,`click`,`keydown`,`tabIndex`,`id`,`index`,`state`,`label`,`selected`,`active`,`optional`,`errorMessage`,`iconOverrides`,`disableRipple`,`color`],[`aria-orientation`,`horizontal`,`role`,`tablist`,1,`mat-horizontal-stepper-header-container`],[1,`mat-stepper-horizontal-line`]],template:function(k,h){if(k&1&&(zu(),ju(0,d,1,0),ju(1,S,6,1,`div`,3)(2,s,4,1,`div`,4),lg(3,x,1,26,`ng-template`,null,0,Gw)(5,za,3,1,`ng-template`,null,1,Gw)),k&2){let g;Vu(h._isServer?0:-1),mu(),Vu((g=h.orientation)===`horizontal`?1:g===`vertical`?2:-1)}},dependencies:[JC,Xt],styles:[`.mat-stepper-vertical,
.mat-stepper-horizontal {
  display: block;
  font-family: var(--%NS%mat-stepper-container-text-font, var(--%NS%mat-sys-body-medium-font));
  background: var(--%NS%mat-stepper-container-color, var(--%NS%mat-sys-surface));
}

.mat-horizontal-stepper-header-wrapper {
  align-items: center;
  display: flex;
}

.mat-horizontal-stepper-header-container {
  white-space: nowrap;
  display: flex;
  align-items: center;
  flex-grow: 1;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header-container {
  align-items: flex-start;
}
.mat-stepper-header-position-bottom .mat-horizontal-stepper-header-container {
  order: 1;
}

.mat-stepper-horizontal-line {
  border-top-width: 1px;
  border-top-style: solid;
  flex: auto;
  height: 0;
  margin: 0 -16px;
  min-width: 32px;
  border-top-color: var(--%NS%mat-stepper-line-color, var(--%NS%mat-sys-outline));
}
.mat-stepper-label-position-bottom .mat-stepper-horizontal-line {
  margin: 0;
  min-width: 0;
  position: relative;
  top: calc(calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2) + 12px);
}

.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before, .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after {
  border-top-width: 1px;
  border-top-style: solid;
  content: "";
  display: inline-block;
  height: 0;
  position: absolute;
  width: calc(50% - 20px);
}

.mat-horizontal-stepper-header {
  display: flex;
  overflow: hidden;
  align-items: center;
  padding: 0 24px;
  height: var(--%NS%mat-stepper-header-height, 72px);
}
.mat-horizontal-stepper-header .mat-step-icon {
  margin-right: 8px;
  flex: none;
}
[dir=rtl] .mat-horizontal-stepper-header .mat-step-icon {
  margin-right: 0;
  margin-left: 8px;
}
.mat-horizontal-stepper-header.mat-step-header-empty-label .mat-step-icon {
  margin: 0;
}
.mat-horizontal-stepper-header::before, .mat-horizontal-stepper-header::after {
  border-top-color: var(--%NS%mat-stepper-line-color, var(--%NS%mat-sys-outline));
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header {
  padding: calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2) 24px;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header::before, .mat-stepper-label-position-bottom .mat-horizontal-stepper-header::after {
  top: calc(calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2) + 12px);
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header {
  box-sizing: border-box;
  flex-direction: column;
  height: auto;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after {
  right: 0;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before {
  left: 0;
}
[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:last-child::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:first-child::after {
  display: none;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-icon {
  margin-right: 0;
  margin-left: 0;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-label {
  padding: 16px 0 0 0;
  text-align: center;
  width: 100%;
}

.mat-vertical-stepper-header {
  display: flex;
  align-items: center;
  height: 24px;
  padding: calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2) 24px;
}
.mat-vertical-stepper-header .mat-step-icon {
  margin-right: 12px;
}
[dir=rtl] .mat-vertical-stepper-header .mat-step-icon {
  margin-right: 0;
  margin-left: 12px;
}

.mat-horizontal-stepper-wrapper {
  display: flex;
  flex-direction: column;
}

.mat-horizontal-stepper-content {
  visibility: hidden;
  overflow: hidden;
  outline: 0;
  height: 0;
}
.mat-stepper-animations-enabled .mat-horizontal-stepper-content {
  transition: transform var(--%NS%mat-stepper-animation-duration, 0) cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-horizontal-stepper-content.mat-horizontal-stepper-content-previous {
  transform: translate3d(-100%, 0, 0);
}
.mat-horizontal-stepper-content.mat-horizontal-stepper-content-next {
  transform: translate3d(100%, 0, 0);
}
.mat-horizontal-stepper-content.mat-horizontal-stepper-content-current {
  visibility: visible;
  transform: none;
  height: auto;
}
.mat-stepper-horizontal:not(.mat-stepper-animating) .mat-horizontal-stepper-content.mat-horizontal-stepper-content-current {
  overflow: visible;
}

.mat-horizontal-content-container {
  overflow: hidden;
  padding: 0 24px 24px 24px;
}
@media (forced-colors: active) {
  .mat-horizontal-content-container {
    outline: solid 1px;
  }
}
.mat-stepper-header-position-bottom .mat-horizontal-content-container {
  padding: 24px 24px 0 24px;
}

.mat-vertical-content-container {
  display: grid;
  grid-template-rows: minmax(0, 0fr);
  grid-template-columns: 100%;
  margin-left: 36px;
  border: 0;
  position: relative;
}
.mat-stepper-animations-enabled .mat-vertical-content-container {
  transition: grid-template-rows var(--%NS%mat-stepper-animation-duration, 0) cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-vertical-content-container.mat-vertical-content-container-active {
  grid-template-rows: minmax(0, 1fr);
}
.mat-step:last-child .mat-vertical-content-container {
  border: none;
}
@media (forced-colors: active) {
  .mat-vertical-content-container {
    outline: solid 1px;
  }
}
[dir=rtl] .mat-vertical-content-container {
  margin-left: 0;
  margin-right: 36px;
}
@supports not (grid-template-rows: minmax(0, 0fr)) {
  .mat-vertical-content-container {
    height: 0;
  }
  .mat-vertical-content-container.mat-vertical-content-container-active {
    height: auto;
  }
}

.mat-stepper-vertical-line::before {
  content: "";
  position: absolute;
  left: 0;
  border-left-width: 1px;
  border-left-style: solid;
  border-left-color: var(--%NS%mat-stepper-line-color, var(--%NS%mat-sys-outline));
  top: calc(8px - calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2));
  bottom: calc(8px - calc((var(--%NS%mat-stepper-header-height, 72px) - 24px) / 2));
}
[dir=rtl] .mat-stepper-vertical-line::before {
  left: auto;
  right: 0;
}

.mat-vertical-stepper-content {
  overflow: hidden;
  outline: 0;
  visibility: hidden;
}
.mat-stepper-animations-enabled .mat-vertical-stepper-content {
  transition: visibility var(--%NS%mat-stepper-animation-duration, 0) linear;
}
.mat-vertical-content-container-active > .mat-vertical-stepper-content {
  visibility: visible;
}

.mat-vertical-content {
  padding: 0 24px 24px 24px;
}
`],encapsulation:2})})()}return n})();var xa=(()=>{class n extends ma{static ɵfac=(()=>{let e;return function(a){return(e||(e=Ah(n)))(a||n)}})();static ɵdir=Fe({type:n,selectors:[[`button`,`matStepperPrevious`,``]],hostAttrs:[1,`mat-stepper-previous`],hostVars:1,hostBindings:function(t,a){t&2&&yg(`type`,a.type)},features:[Xs]})}return n})();var Sa=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=tn$1({type:n});static ɵinj=wt({providers:[kr$1],imports:[Ue,Xt,k8]})}return n})();var At=class n{static ɵfac=function(e){return new(e||n)};static ɵcmp=Ft$1({type:n,selectors:[[`app-intro`]],decls:2,vars:0,template:function(e,t){e&1&&(kr(0,`p`),Nw(1,` In zwei Schritten berechnest du deinen t\xE4glichen Kalorienbedarf und eine passende Verteilung der Makron\xE4hrstoffe.
`),Lr())},encapsulation:2})};var Lt=class{source;value;constructor(o,e){this.source=o,this.value=e}};var Ya={provide:Xt$1,useExisting:zi(()=>lt),multi:!0};var Ca=new b(`MatRadioGroup`);var Za=new b(`mat-radio-default-options`,{providedIn:`root`,factory:()=>({color:`accent`,disabledInteractive:!1})});var lt=(()=>{class n{_changeDetector=h(Kg);_value=null;_name=h(xd).getId(`mat-radio-group-`);_selected=null;_isInitialized=!1;_labelPosition=`after`;_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new Ee;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e===`before`?`before`:`after`,this._markRadiosForCheck()}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck()}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck()}_disabledInteractive=!1;ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck()})}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(t=>{t.checked=this.value===t.value,t.checked&&(this._selected=t)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new Lt(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck())}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck()}static ɵfac=function(t){return new(t||n)};static ɵdir=Fe({type:n,selectors:[[`mat-radio-group`]],contentQueries:function(t,a,i){if(t&1&&Dg(i,Qe,5),t&2){let d;iw(d=sw())&&(a._radios=d)}},hostAttrs:[`role`,`radiogroup`,1,`mat-mdc-radio-group`],inputs:{color:`color`,name:`name`,labelPosition:`labelPosition`,value:`value`,selected:`selected`,disabled:[2,`disabled`,`disabled`,Pt],required:[2,`required`,`required`,Pt],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Pt]},outputs:{change:`change`},exportAs:[`matRadioGroup`],features:[jg([Ya,{provide:Ca,useExisting:n}])]})}return n})();var Qe=(()=>{class n{_elementRef=h(fe);_changeDetector=h(Kg);_focusMonitor=h(Sd);_radioDispatcher=h(it);_defaultOptions=h(Za,{optional:!0});_ngZone=h(F);_renderer=h(Vn);_uniqueId=h(xd).getId(`mat-radio-`);_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||(this.checked=this.radioGroup.value===e),this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||`after`}set labelPosition(e){this._labelPosition=e}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||`accent`}set color(e){this._color=e}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new Ee;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=$r();_injector=h(Y);constructor(){h(ri$1).load(uv);let e=h(Ca,{optional:!0}),t=h(new Ug(`tabindex`),{optional:!0});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,t&&(this.tabIndex=Xu(t,0))}focus(e,t){t?this._focusMonitor.focusVia(this._inputElement,t,e):this._inputElement.nativeElement.focus(e)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,t)=>{e!==this.id&&t===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,`click`,this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new Lt(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let t=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),t&&this.radioGroup._emitChangeEvent())}}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck())}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault()};_updateTabIndex(){let e=this.radioGroup,t;if(!e||!e.selected||this.disabled?t=this.tabIndex:t=e.selected===this?this.tabIndex:-1,t!==this._previousTabIndex){let a=this._inputElement?.nativeElement;a&&(a.setAttribute(`tabindex`,t+``),this._previousTabIndex=t,CE(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===a&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===a&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`input`],t=[`formField`];return Ft$1({type:n,selectors:[[`mat-radio-button`]],viewQuery:function(d,m){if(d&1&&Eg(e,5)(t,7,fe),d&2){let b;iw(b=sw())&&(m._inputElement=b.first),iw(b=sw())&&(m._rippleTrigger=b.first)}},hostAttrs:[1,`mat-mdc-radio-button`],hostVars:19,hostBindings:function(d,m){d&1&&vg(`focus`,function(){return m._inputElement.nativeElement.focus()}),d&2&&(Bo(`id`,m.id)(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null),nn$1(`mat-primary`,m.color===`primary`)(`mat-accent`,m.color===`accent`)(`mat-warn`,m.color===`warn`)(`mat-mdc-radio-checked`,m.checked)(`mat-mdc-radio-disabled`,m.disabled)(`mat-mdc-radio-disabled-interactive`,m.disabledInteractive)(`_mat-animation-noopable`,m._noopAnimations))},inputs:{id:`id`,name:`name`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],disableRipple:[2,`disableRipple`,`disableRipple`,Pt],tabIndex:[2,`tabIndex`,`tabIndex`,i=>i==null?0:Xu(i)],checked:[2,`checked`,`checked`,Pt],value:`value`,labelPosition:`labelPosition`,disabled:[2,`disabled`,`disabled`,Pt],required:[2,`required`,`required`,Pt],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Pt]},outputs:{change:`change`},exportAs:[`matRadioButton`],ngContentSelectors:[`*`],decls:13,vars:17,consts:[[`formField`,``],[`input`,``],[`mat-internal-form-field`,``,3,`labelPosition`,`for`],[1,`mdc-radio`],[1,`mat-mdc-radio-touch-target`],[`type`,`radio`,`aria-invalid`,`false`,1,`mdc-radio__native-control`,3,`change`,`id`,`checked`,`disabled`,`required`],[`aria-hidden`,`true`,1,`mdc-radio__background`],[1,`mdc-radio__outer-circle`],[1,`mdc-radio__inner-circle`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-radio-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-ripple-element`,`mat-radio-persistent-ripple`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(d,m){d&1&&(zu(),Vs(0,`label`,2,0)(2,`span`,3),hg(3,`span`,4),Vs(4,`input`,5,1),vg(`change`,function(C){return m._onInputInteraction(C)}),Hu(),Vs(6,`span`,6),hg(7,`span`,7)(8,`span`,8),Hu(),Vs(9,`span`,9),hg(10,`span`,10),Hu()(),Vs(11,`span`,11),Fr(12),Hu()()),d&2&&(pg(`labelPosition`,m.labelPosition)(`for`,m.inputId),mu(2),nn$1(`mdc-radio--disabled`,m.disabled),mu(2),pg(`id`,m.inputId)(`checked`,m.checked)(`disabled`,m.disabled&&!m.disabledInteractive)(`required`,m.required),Bo(`name`,m.name)(`value`,m.value)(`aria-label`,m.ariaLabel)(`aria-labelledby`,m.ariaLabelledby)(`aria-describedby`,m.ariaDescribedby)(`aria-disabled`,m.disabled&&m.disabledInteractive?`true`:null),mu(5),pg(`matRippleTrigger`,m._rippleTrigger.nativeElement)(`matRippleDisabled`,m._isRippleDisabled())(`matRippleCentered`,!0))},dependencies:[c8,Wt],styles:[`.mat-mdc-radio-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-radio-button .mdc-radio {
  display: inline-block;
  position: relative;
  flex: 0 0 auto;
  box-sizing: content-box;
  width: 20px;
  height: 20px;
  will-change: opacity, transform, border-color, color;
  padding: calc((var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]):not(:focus) ~ .mdc-radio__background::before {
  opacity: 0.04;
  transform: scale(1);
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-pressed-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__background {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  position: absolute;
  transform: scale(0, 0);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  content: "";
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
  top: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  left: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-radio-button .mdc-radio__outer-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-width: 2px;
  border-style: solid;
  border-radius: 50%;
  transition: border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-radio-button .mdc-radio__inner-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  transform: scale(0);
  border-radius: 50%;
  transition: transform 90ms cubic-bezier(0.4, 0, 0.6, 1), background-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
@media (forced-colors: active) {
  .mat-mdc-radio-button .mdc-radio__inner-circle {
    background-color: CanvasText !important;
  }
}
.mat-mdc-radio-button .mdc-radio__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  top: 0;
  right: 0;
  left: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:focus + .mdc-radio__background::before {
  transform: scale(1);
  opacity: 0.12;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  cursor: default;
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  transform: scale(0.5);
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled {
  pointer-events: auto;
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__background::before,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__outer-circle,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__inner-circle {
  transition: none !important;
}
.mat-mdc-radio-button .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.mat-mdc-radio-checked .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-checked-ripple-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mat-internal-form-field {
  color: var(--%NS%mat-radio-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-radio-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-radio-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-radio-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-radio-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-radio-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio--disabled + .mat-internal-form-field-label {
  color: var(--%NS%mat-radio-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-radio-button .mat-radio-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
}
.mat-mdc-radio-button .mat-radio-ripple > .mat-ripple-element {
  opacity: 0.14;
}
.mat-mdc-radio-button .mat-radio-ripple::before {
  border-radius: 50%;
}
.mat-mdc-radio-button .mdc-radio > .mdc-radio__native-control:focus:enabled:not(:checked) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.cdk-focused .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-radio-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-radio-disabled.mat-mdc-radio-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-radio-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-radio-touch-target-size, 48px);
  width: var(--%NS%mat-radio-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-radio-touch-target-display, block);
}
[dir=rtl] .mat-mdc-radio-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return n})();var Vt=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=tn$1({type:n});static ɵinj=wt({imports:[Qe,k8]})}return n})();var Xa=(n,o)=>o.value;function Ja(n,o){if(n&1&&Nw(0),n&2){let e=nw();Wu(` `,e.form.activityLevel().errors()[0].message,` `)}}function ei(n,o){if(n&1&&(Vs(0,`mat-radio-button`,3)(1,`span`,4),Nw(2),Hu(),Vs(3,`span`,5),Nw(4),Hu()()),n&2){let e=o.$implicit;pg(`value`,e.value),mu(2),Og(e.label),mu(2),Og(e.description)}}var Ke=class n{host=h(fe);levels=[{value:1,label:`Bettruhe`,description:`Du liegst fast den ganzen Tag.`},{value:2,label:`Sitzend`,description:`Du sitzt und bewegst dich kaum.`},{value:3,label:`Primär sitzend`,description:`Büroarbeit, kurze Wege, kein Sport.`},{value:4,label:`Zeitweise leicht aktiv`,description:`Büroarbeit mit gelegentlichem Gehen und Stehen.`},{value:5,label:`Leicht aktiv`,description:`Sitzende Arbeit, zwischendurch viel Gehen und Stehen.`},{value:6,label:`Moderat aktiv`,description:`Überwiegend Gehen und Stehen, z. B. im Verkauf.`},{value:7,label:`Überwiegend aktiv`,description:`Körperliche Arbeit, z. B. im Handwerk.`},{value:8,label:`Sehr aktiv`,description:`Schwere körperliche Arbeit oder intensives tägliches Training.`}];form=La$1(h(xr).profile,o=>{Es(o.activityLevel,{message:`Bitte wähle dein Aktivitätslevel aus.`})});validate(){this.form.activityLevel().markAsTouched();let o=this.form.activityLevel().invalid();return o&&this.host.nativeElement.querySelector(`input`)?.focus(),!o}reset(){this.form().reset()}static ɵfac=function(e){return new(e||n)};static ɵcmp=Ft$1({type:n,selectors:[[`app-pal`]],decls:12,vars:2,consts:[[`id`,`pal-label`],[`id`,`pal-error`,`aria-live`,`polite`,1,`field-error`],[`aria-labelledby`,`pal-label`,`aria-describedby`,`pal-error`,1,`levels`,3,`formField`],[3,`value`],[1,`level-label`],[1,`level-description`]],template:function(e,t){e&1&&(Vs(0,`p`,0),Nw(1,`Welches Aktivitätslevel trifft auf dich am meisten zu?`),Hu(),Vs(2,`div`,1),ju(3,Ja,1,1),Hu(),Vs(4,`mat-radio-group`,2),R_(),qI(5,ei,5,3,`mat-radio-button`,3,Xa),Hu(),Vs(7,`details`)(8,`summary`),Nw(9,`Was ist das Aktivitätslevel?`),Hu(),Vs(10,`p`),Nw(11,` Das Aktivitätslevel (engl. Physical Activity Level, PAL) gibt an, wie viel Energie du durch Arbeit und Bewegung über den Grundumsatz hinaus verbrauchst. `),Hu()()),e&2&&(mu(3),Vu(t.form.activityLevel().touched()&&t.form.activityLevel().invalid()?3:-1),mu(),pg(`formField`,t.form.activityLevel),k_(),mu(),ZI(t.levels))},dependencies:[As,Vt,lt,Qe],styles:[`.levels[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.25rem;margin-bottom:1rem}.level-label[_ngcontent-%COMP%], .level-description[_ngcontent-%COMP%]{display:block}.level-label[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-large)}.level-description[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}`]})};var nn=new b(`MAT_OPTION_PARENT_COMPONENT`);var an=new b(`MatOptgroup`);var tn=class{source;isUserInput;constructor(o,e=!1){this.source=o,this.isUserInput=e}};var we=(()=>{class n{_element=h(fe);_changeDetectorRef=h(Kg);_parent=h(nn,{optional:!0});group=h(an,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=h(xd).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=At$1(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new Ee;_text;_stateChanges=new k;constructor(){let e=h(ri$1);e.load(uv),e.load(nT),this._signalDisableRipple=!!this._parent&&Ln(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let a=this._getHostElement();typeof a.focus==`function`&&a.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!ev(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new tn(this,e))}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`text`],t=[[[`mat-icon`]],`*`],a=[`mat-icon`,`*`];function i(b,C){if(b&1&&hg(0,`mat-pseudo-checkbox`,1),b&2){let S=nw();pg(`disabled`,S.disabled)(`state`,S.selected?`checked`:`unchecked`)}}function d(b,C){if(b&1&&hg(0,`mat-pseudo-checkbox`,3),b&2){let S=nw();pg(`disabled`,S.disabled)}}function m(b,C){if(b&1&&(Vs(0,`span`,4),Nw(1),Hu()),b&2){let S=nw();mu(),Wu(`(`,S.group.label,`)`)}}return Ft$1({type:n,selectors:[[`mat-option`]],viewQuery:function(C,S){if(C&1&&Eg(e,7),C&2){let w;iw(w=sw())&&(S._text=w.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(C,S){C&1&&vg(`click`,function(){return S._selectViaInteraction()})(`keydown`,function(R){return S._handleKeydown(R)}),C&2&&(yg(`id`,S.id),Bo(`aria-selected`,S.selected)(`aria-disabled`,S.disabled.toString()),nn$1(`mdc-list-item--selected`,S.selected)(`mat-mdc-option-multiple`,S.multiple)(`mat-mdc-option-active`,S.active)(`mdc-list-item--disabled`,S.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,Pt]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:a,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(C,S){C&1&&(zu(t),ju(0,i,1,2,`mat-pseudo-checkbox`,1),Fr(1),Vs(2,`span`,2,0),Fr(4,1),Hu(),ju(5,d,1,1,`mat-pseudo-checkbox`,3),ju(6,m,2,1,`span`,4),hg(7,`div`,5)),C&2&&(Vu(S.multiple?0:-1),mu(5),Vu(!S.multiple&&S.selected&&!S.hideSingleSelectionIndicator?5:-1),mu(),Vu(S.group&&S.group._inert?6:-1),mu(),pg(`matRippleTrigger`,S._getHostElement())(`matRippleDisabled`,S.disabled||S.disableRipple))},dependencies:[at,c8],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return n})();function Ia(n,o,e){if(e.length){let t=o.toArray(),a=e.toArray(),i=0;for(let d=0;d<n+1;d++)t[d].group&&t[d].group===a[i]&&i++;return i}return 0}function Ma(n,o,e,t){return n<e?n:n+o>e+t?Math.max(0,n-t+o):e}var ri=new b(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=h(Y);return()=>Rt$1(n)}});var oi=new b(`MAT_SELECT_CONFIG`);var li=new b(`MatSelectTrigger`);var rn=class{source;value;constructor(o,e){this.source=o,this.value=e}};var on=(()=>{class n{_viewportRuler=h(F$1);_changeDetectorRef=h(Kg);_elementRef=h(fe);_dir=h(TT,{optional:!0});_idGenerator=h(xd);_renderer=h(Vn);_parentFormField=h(Ln$1,{optional:!0});ngControl=h(Se,{self:!0,optional:!0});_liveAnnouncer=h(C$);_defaultOptions=h(oi,{optional:!0});_animationsDisabled=$r();_popoverLocation;_initialized=new k;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let a=this.panel.nativeElement,i=Ia(e,this.options,this.optionGroups),d=t._getHostElement();e===0&&i===1?a.scrollTop=0:a.scrollTop=Ma(d.offsetTop,d.offsetHeight,a.scrollTop,a.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new rn(this,e)}_scrollStrategyFactory=h(ri);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new k;_errorStateTracker;stateChanges=new k;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=At$1(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(X.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=Qv(()=>{let e=this.options;return e?e.changes.pipe(Ya$1(e),Ka(()=>Jv(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(Ka(()=>this.optionSelectionChanges))});openedChange=new Ee;_openedStream=this.openedChange.pipe(De(e=>e),re(()=>{}));_closedStream=this.openedChange.pipe(De(e=>!e),re(()=>{}));selectionChange=new Ee;valueChange=new Ee;constructor(){let e=h(kr$1),t=h(an$1,{optional:!0}),a=h(on$1,{optional:!0}),i=h(new Ug(`tabindex`),{optional:!0}),d=h(Et,{optional:!0}),m=h(Vt$1,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new Ot$1(e,m||this.ngControl,a,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=i==null?0:parseInt(i)||0,this._popoverLocation=d?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new b$1(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(vn(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(vn(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(Ya$1(null),vn(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let a=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?a.setAttribute(`aria-labelledby`,e):a.removeAttribute(`aria-labelledby`)}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(to(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(a),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,`animationend`,i=>{i.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),a=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,a=t===40||t===38||t===37||t===39,i=t===13||t===32,d=this._keyManager;if(!d.isTyping()&&i&&!ev(e)||(this.multiple||e.altKey)&&a)e.preventDefault(),this.open();else if(!this.multiple){let m=this.selected;d.onKeydown(e);let b=this.selected;b&&m!==b&&this._liveAnnouncer.announce(b.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,a=e.keyCode,i=a===40||a===38,d=t.isTyping();if(i&&e.altKey)e.preventDefault(),this.close();else if(!d&&(a===13||a===32)&&t.activeItem&&!ev(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!d&&this._multiple&&a===65&&e.ctrlKey){e.preventDefault();let m=this.options.some(b=>!b.disabled&&!b.selected);this.options.forEach(b=>{b.disabled||(m?b.select():b.deselect())})}else{let m=t.activeItemIndex;t.onKeydown(e),this._multiple&&i&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==m&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!ev(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(a=>{if(this._selectionModel.isSelected(a))return!1;try{return(a.value!=null||this.canSelectNullableOptions)&&this._compareWith(a.value,e)}catch{return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof Ot?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new Md(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=Jv(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(vn(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),Jv(...this.options.map(t=>t._stateChanges)).pipe(vn(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let a=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(a!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),a!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,a)=>this.sortComparator?this.sortComparator(t,a,e):e.indexOf(t)-e.indexOf(a)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(a=>a.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+` `:``;return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(e){let t=Qe$1(e);t&&(t.tagName===`MAT-OPTION`||t.classList.contains(`cdk-overlay-backdrop`)||t.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`trigger`],t=[`panel`],a=[[[`mat-select-trigger`]],`*`],i=[`mat-select-trigger`,`*`];function d(w,R){if(w&1&&(Vs(0,`span`,4),Nw(1),Hu()),w&2){let s=nw();mu(),Og(s.placeholder)}}function m(w,R){w&1&&Fr(0)}function b(w,R){if(w&1&&(Vs(0,`span`,11),Nw(1),Hu()),w&2){let s=nw(2);mu(),Og(s.triggerValue)}}function C(w,R){if(w&1&&(Vs(0,`span`,5),ju(1,m,1,0)(2,b,2,1,`span`,11),Hu()),w&2){let s=nw();mu(),Vu(s.customTrigger?1:2)}}function S(w,R){if(w&1){let s=ew();Vs(0,`div`,12,1),vg(`keydown`,function(f){rp(s);let ue=nw();return op(ue._handleKeydown(f))}),Fr(2,1),Hu()}if(w&2){let s=nw();Gu(s.panelClass),nn$1(`mat-select-panel-animations-enabled`,!s._animationsDisabled)(`mat-primary`,s._parentFormField?.color===`primary`)(`mat-accent`,s._parentFormField?.color===`accent`)(`mat-warn`,s._parentFormField?.color===`warn`)(`mat-undefined`,!s._parentFormField?.color),Bo(`id`,s.id+`-panel`)(`aria-multiselectable`,s.multiple)(`aria-label`,s.ariaLabel||null)(`aria-labelledby`,s._getPanelAriaLabelledby())}}return Ft$1({type:n,selectors:[[`mat-select`]],contentQueries:function(R,s,x){if(R&1&&Dg(x,li,5)(x,we,5)(x,an,5),R&2){let f;iw(f=sw())&&(s.customTrigger=f.first),iw(f=sw())&&(s.options=f),iw(f=sw())&&(s.optionGroups=f)}},viewQuery:function(R,s){if(R&1&&Eg(e,5)(t,5)(_e,5),R&2){let x;iw(x=sw())&&(s.trigger=x.first),iw(x=sw())&&(s.panel=x.first),iw(x=sw())&&(s._overlayDir=x.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(R,s){R&1&&vg(`keydown`,function(f){return s._handleKeydown(f)})(`focus`,function(){return s._onFocus()})(`blur`,function(){return s._onBlur()}),R&2&&(Bo(`id`,s.id)(`tabindex`,s.disabled?-1:s.tabIndex)(`aria-controls`,s.panelOpen?s.id+`-panel`:null)(`aria-expanded`,s.panelOpen)(`aria-label`,s.ariaLabel||null)(`aria-required`,s.required.toString())(`aria-disabled`,s.disabled.toString())(`aria-invalid`,s.errorState)(`aria-activedescendant`,s._getAriaActiveDescendant()),nn$1(`mat-mdc-select-disabled`,s.disabled)(`mat-mdc-select-invalid`,s.errorState)(`mat-mdc-select-required`,s.required)(`mat-mdc-select-empty`,s.empty)(`mat-mdc-select-multiple`,s.multiple)(`mat-select-open`,s.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,Pt],disableRipple:[2,`disableRipple`,`disableRipple`,Pt],tabIndex:[2,`tabIndex`,`tabIndex`,w=>w==null?0:Xu(w)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,Pt],placeholder:`placeholder`,required:[2,`required`,`required`,Pt],multiple:[2,`multiple`,`multiple`,Pt],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,Pt],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,Xu],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,Pt]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[jg([{provide:Pn,useExisting:n},{provide:nn,useExisting:n}]),Wl],ngContentSelectors:i,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(R,s){if(R&1&&(zu(a),Vs(0,`div`,2,0),vg(`click`,function(){return s.open()}),Vs(3,`div`,3),ju(4,d,2,1,`span`,4)(5,C,3,1,`span`,5),Hu(),Vs(6,`div`,6)(7,`div`,7),yp(),Vs(8,`svg`,8),hg(9,`path`,9),Hu()()()(),lg(10,S,3,16,`ng-template`,10),vg(`detach`,function(){return s.close()})(`backdropClick`,function(){return s.close()})(`overlayKeydown`,function(f){return s._handleOverlayKeydown(f)})),R&2){let x=cw(1);mu(3),Bo(`id`,s._valueId),mu(),Vu(s.empty?4:5),mu(6),pg(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,s._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,s._scrollStrategy)(`cdkConnectedOverlayOrigin`,s._preferredOverlayOrigin||x)(`cdkConnectedOverlayPositions`,s._positions)(`cdkConnectedOverlayWidth`,s._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,s._popoverLocation)}},dependencies:[Ot,_e],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-select-enabled-trigger-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-select-trigger-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-select-trigger-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-select-trigger-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-select-trigger-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-select-trigger-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--%NS%mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-select-invalid-arrow-color, var(--%NS%mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--%NS%mat-select-enabled-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-focused-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-disabled-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--%NS%mat-select-panel-background-color, var(--%NS%mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear forwards;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--%NS%mat-select-placeholder-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--%NS%mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})})()}return n})();var ln=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=tn$1({type:n});static ɵinj=wt({imports:[we,k8]})}return n})();var Oa=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=tn$1({type:n});static ɵinj=wt({imports:[ve,ln,k8,jt,kl,ln]})}return n})();var Na=(n,o)=>o.value;var Ta=(n,o)=>o.key;function ci(n,o){if(n&1&&(Vs(0,`mat-button-toggle`,1),Nw(1),Hu()),n&2){let e=o.$implicit,t=nw(2);pg(`value`,e.value)(`disabled`,e.value===`lose`&&t.calculation.loseBlocked()!==null),mu(),Og(e.label)}}function pi(n,o){n&1&&(Vs(0,`p`,2),Nw(1,` Kinder und Jugendliche sollten nur mit ärztlicher Begleitung abnehmen. Das Ziel ist deshalb gesperrt. `),Hu())}function mi(n,o){n&1&&(Vs(0,`p`,2),Nw(1,`Dein BMI liegt im Untergewicht. „Abnehmen“ ist deshalb gesperrt.`),Hu())}function ui(n,o){n&1&&(Vs(0,`p`,2),Nw(1,` Gib im `),Vs(2,`a`,10),Nw(3,`BMI-Rechner`),Hu(),Nw(4,` deine Größe an, um zu prüfen, ob Abnehmen für dich sinnvoll ist. `),Hu())}function hi(n,o){if(n&1&&(Vs(0,`span`),Nw(1),Hw(2,`number`),Hu()),n&2){let e=nw(2);mu(),kg(`Energiebedarf `,$w(2,2,e.calculation.total(),`1.0-0`),` kcal `,o)}}function fi(n,o){if(n&1&&(Vs(0,`mat-option`,8),Nw(1),Hu()),n&2){let e=o.$implicit;pg(`value`,e.value),mu(),Og(e.label)}}function bi(n,o){if(n&1&&(Vs(0,`mat-form-field`,9)(1,`mat-label`),Nw(2,`Eiweiß pro kg`),Hu(),Vs(3,`input`,11),R_(),Hu(),Vs(4,`span`,12),Nw(5,`g`),Hu(),Vs(6,`mat-hint`),Nw(7,`Viel Sport: 1,6 bis 2,2 g`),Hu(),Vs(8,`mat-error`),Nw(9),Hu()()),n&2){let e=nw(2);mu(3),pg(`formField`,e.form.proteinPerKg),k_(),mu(6),Og(e.proteinError())}}function gi(n,o){if(n&1&&(Vs(0,`span`),Nw(1),Hw(2,`number`),Hu()),n&2){let e=o.$implicit;Gu(`part `+e.key),Sg(`flex-grow`,e.percent),mu(),Wu(``,$w(2,5,e.percent,`1.0-0`),` %`)}}function _i(n,o){if(n&1&&(Vs(0,`tr`)(1,`th`,17),hg(2,`span`,18),Nw(3),Vs(4,`div`,2),Nw(5),Hw(6,`number`),Hw(7,`number`),Hu()(),Vs(8,`td`,19)(9,`strong`),Nw(10),Hw(11,`number`),Hu()()()),n&2){let e=o.$implicit;mu(2),Gu(`key `+e.key),mu(),Wu(``,e.name,` `),mu(2),kg(` `,$w(6,6,e.percent,`1.0-0`),` % · `,$w(7,9,e.kcal,`1.0-0`),` kcal `),mu(5),Wu(``,$w(11,12,e.grams,`1.0-0`),` g`)}}function vi(n,o){if(n&1&&(Vs(0,`div`,13),qI(1,gi,3,8,`span`,14,Ta),Hu(),Vs(3,`table`)(4,`thead`)(5,`tr`)(6,`th`,15),Nw(7,`Nährstoff`),Hu(),Vs(8,`th`,16),Nw(9,`Menge`),Hu()()(),Vs(10,`tbody`),qI(11,_i,12,15,`tr`,null,Ta),Hu()()),n&2){let e=nw(2);mu(),ZI(e.calculation.macros()),mu(10),ZI(e.calculation.macros())}}function yi(n,o){if(n&1&&(Vs(0,`p`,2),Nw(1),Hu()),n&2){let e=nw(2);mu(),Wu(`Eiweiß ist auf `,e.maxProtein,` % deiner Energie begrenzt.`)}}function xi(n,o){if(n&1){let e=ew();Vs(0,`mat-button-toggle-group`,0),vg(`change`,function(a){rp(e);let i=nw();return op(i.setGoal(a.value))}),qI(1,ci,2,3,`mat-button-toggle`,1,Na),Hu(),ju(3,pi,2,0,`p`,2)(4,mi,2,0,`p`,2)(5,ui,5,0,`p`,2),Vs(6,`section`,3)(7,`span`),Nw(8),Hu(),Vs(9,`strong`,4),Nw(10),Hw(11,`number`),Hu(),ju(12,hi,3,5,`span`),Vs(13,`span`),Nw(14),Hw(15,`number`),Hw(16,`number`),Hu()(),Vs(17,`h2`),Nw(18,`Makronährstoffe pro Tag`),Hu(),Vs(19,`div`,5)(20,`mat-form-field`,6)(21,`mat-label`),Nw(22,`Verteilung`),Hu(),Vs(23,`mat-select`,7),R_(),qI(24,fi,2,2,`mat-option`,8,Na),Hu()(),ju(26,bi,10,2,`mat-form-field`,9),Hu(),ju(27,vi,13,0),ju(28,yi,2,1,`p`,2),Vs(29,`p`,2),Nw(30,` Richtwerte für gesunde Menschen. Dein tatsächlicher Bedarf kann abweichen, zum Beispiel in Schwangerschaft und Stillzeit. `),Hu()}if(n&2){let e,t=nw();pg(`value`,t.calculation.goal()),mu(),ZI(t.goals),mu(2),Vu(t.calculation.loseBlocked()===`minor`?3:t.calculation.loseBlocked()===`underweight`?4:t.calculation.goal()===`lose`&&t.calculation.bmi()===null?5:-1),mu(5),Og(t.heading()),mu(2),Wu(``,$w(11,11,o,`1.0-0`),` kcal`),mu(2),Vu((e=t.adjustment())?12:-1,e),mu(2),kg(` Grundumsatz `,$w(15,14,t.calculation.rmr(),`1.0-0`),` kcal × Aktivitätsfaktor `,$w(16,17,t.calculation.pal(),`1.1-1`),` `),mu(9),pg(`formField`,t.form.macroPlan),k_(),mu(),ZI(t.plans),mu(2),Vu(t.form.macroPlan().value()===`perKg`?26:-1),mu(),Vu(t.calculation.macros().length?27:-1),mu(),Vu(t.calculation.proteinCapped()?28:-1)}}var Bt=class n{calculation=h(w);profile=h(xr).profile;maxProtein=40;goals=[{value:`lose`,label:`Abnehmen`},{value:`maintain`,label:`Halten`},{value:`gain`,label:`Zunehmen`}];plans=[{value:`balanced`,label:`Ausgewogen (50/30/20)`},{value:`highProtein`,label:`Eiweißreich (40/30/30)`},{value:`lowCarb`,label:`Low Carb (25/45/30)`},{value:`perKg`,label:`Eiweiß nach Gewicht`}];form=La$1(this.profile,o=>{Ps(o.proteinPerKg,Os)});heading=Zw(()=>({lose:`Dein Tagesziel zum Abnehmen`,maintain:`Dein täglicher Energiebedarf`,gain:`Dein Tagesziel zum Zunehmen`})[this.calculation.goal()]);adjustment=Zw(()=>{let o=oo[this.calculation.goal()];return o?`${o<0?`−`:`+`} ${Math.abs(o)} %`:null});proteinError=Zw(()=>io(this.profile().proteinPerKg,Os));setGoal(o){this.profile.update(e=>Z(M({},e),{goal:o}))}static ɵfac=function(e){return new(e||n)};static ɵcmp=Ft$1({type:n,selectors:[[`app-result`]],decls:1,vars:1,consts:[[`aria-label`,`Dein Ziel`,`hideSingleSelectionIndicator`,``,1,`goals`,3,`change`,`value`],[3,`value`,`disabled`],[1,`note`],[`aria-label`,`Täglicher Energiebedarf`,1,`result-card`],[1,`result-value`],[1,`plan`],[`appearance`,`outline`],[3,`formField`],[3,`value`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[`routerLink`,`/bmi`],[`matInput`,``,`inputmode`,`decimal`,`autocomplete`,`off`,3,`formField`],[`matTextSuffix`,``],[`aria-hidden`,`true`,1,`split`],[3,`class`,`flex-grow`],[`scope`,`col`],[`scope`,`col`,1,`number`],[`scope`,`row`],[`aria-hidden`,`true`],[1,`number`]],template:function(e,t){if(e&1&&ju(0,xi,31,20),e&2){let a;Vu((a=t.calculation.target())?0:-1,a)}},dependencies:[As,jt$1,pt,lt$1,kl,Ir,Tn,On,mo,fo,bd,Oa,on,we,Ut,nS],styles:[`.goals[_ngcontent-%COMP%]{display:flex;margin-top:.5rem}.goals[_ngcontent-%COMP%] > *[_ngcontent-%COMP%]{flex:1}.plan[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:0 1rem;margin-top:1rem}.split[_ngcontent-%COMP%]{display:flex;gap:2px;margin:.75rem 0 .5rem}.part[_ngcontent-%COMP%]{box-sizing:border-box;flex-basis:0;min-width:0;height:1.75rem;padding-left:.5rem;border-radius:.25rem;color:#000;font:var(--%NS%mat-sys-label-large);line-height:1.75rem;white-space:nowrap}.key[_ngcontent-%COMP%]{display:inline-block;width:.75rem;height:.75rem;margin-right:.5rem;border-radius:.1875rem}.carbs[_ngcontent-%COMP%]{background:var(--%NS%chart-1)}.fat[_ngcontent-%COMP%]{background:var(--%NS%chart-2)}.protein[_ngcontent-%COMP%]{background:var(--%NS%chart-3)}a[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-primary)}`]})};var Da=(n,o)=>o.value;function Si(n,o){if(n&1&&(Vs(0,`mat-radio-button`,3),Nw(1),Hu()),n&2){let e=o.$implicit;pg(`value`,e.value),mu(),Og(e.label)}}function Ci(n,o){if(n&1&&Nw(0),n&2){let e=nw();Wu(` `,e.form.gender().errors()[0].message,` `)}}function ki(n,o){if(n&1&&(Vs(0,`mat-radio-button`,3),Nw(1),Hu()),n&2){let e=o.$implicit;pg(`value`,e.value),mu(),Og(e.label)}}function Ii(n,o){if(n&1&&Nw(0),n&2){let e=nw();Wu(` `,e.form.ageGroup().errors()[0].message,` `)}}function Mi(n,o){n&1&&(Nw(0,` Dein Grundumsatz: `),Vs(1,`strong`),Nw(2),Hw(3,`number`),Hu(),Nw(4,` pro Tag `)),n&2&&(mu(2),Wu(``,$w(3,1,o,`1.0-0`),` kcal`))}var Ye=class n{calculation=h(w);host=h(fe);genders=[{value:`female`,label:`weiblich`},{value:`male`,label:`männlich`}];ageGroups=[{value:`10-18`,label:`10–18`},{value:`19-30`,label:`19–30`},{value:`31-60`,label:`31–60`},{value:`60+`,label:`über 60`}];form=La$1(h(xr).profile,o=>{Es(o.gender,{message:`Bitte wähle dein Geschlecht aus.`}),Es(o.ageGroup,{message:`Bitte wähle deine Altersgruppe aus.`}),Ps(o.weight,ks)});validate(){this.form().markAsTouched();let o=[`gender`,`ageGroup`,`weight`].find(e=>this.form[e]().invalid());return this.host.nativeElement.querySelector(`[data-field="${o}"] input`)?.focus(),!o}reset(){this.form().reset()}static ɵfac=function(e){return new(e||n)};static ɵcmp=Ft$1({type:n,selectors:[[`app-rmr-step`]],decls:33,vars:7,consts:[[`data-field`,`gender`,1,`field`],[`id`,`gender-label`,1,`field-label`],[`aria-labelledby`,`gender-label`,`aria-describedby`,`gender-error`,1,`inline-options`,3,`formField`],[3,`value`],[`id`,`gender-error`,`aria-live`,`polite`,1,`field-error`],[`data-field`,`ageGroup`,1,`field`],[`id`,`age-label`,1,`field-label`],[`aria-labelledby`,`age-label`,`aria-describedby`,`age-error`,1,`inline-options`,3,`formField`],[`id`,`age-error`,`aria-live`,`polite`,1,`field-error`],[`appearance`,`outline`,`data-field`,`weight`,1,`number-field`],[`matInput`,``,`inputmode`,`decimal`,`autocomplete`,`off`,3,`formField`],[`matTextSuffix`,``],[`aria-live`,`polite`,1,`live-result`]],template:function(e,t){if(e&1&&(Vs(0,`div`,0)(1,`span`,1),Nw(2,`Geschlecht`),Hu(),Vs(3,`mat-radio-group`,2),R_(),qI(4,Si,2,2,`mat-radio-button`,3,Da),Hu(),Vs(6,`div`,4),ju(7,Ci,1,1),Hu()(),Vs(8,`div`,5)(9,`span`,6),Nw(10,`Alter in Jahren`),Hu(),Vs(11,`mat-radio-group`,7),R_(),qI(12,ki,2,2,`mat-radio-button`,3,Da),Hu(),Vs(14,`div`,8),ju(15,Ii,1,1),Hu()(),Vs(16,`mat-form-field`,9)(17,`mat-label`),Nw(18,`Gewicht`),Hu(),Vs(19,`input`,10),R_(),Hu(),Vs(20,`span`,11),Nw(21,`kg`),Hu(),Vs(22,`mat-hint`),Nw(23,`z. B. 72,5`),Hu(),Vs(24,`mat-error`),Nw(25),Hu()(),Vs(26,`div`,12),ju(27,Mi,5,4),Hu(),Vs(28,`details`)(29,`summary`),Nw(30,`Was ist der Grundumsatz?`),Hu(),Vs(31,`p`),Nw(32,` Der Grund- oder Ruheumsatz (engl. Resting Metabolic Rate, RMR) ist die Energiemenge, die dein Körper pro Tag bei völliger Ruhe, bei 28 °C und mit leerem Magen zur Aufrechterhaltung seiner Funktionen benötigt. `),Hu()()),e&2){let a;mu(3),pg(`formField`,t.form.gender),k_(),mu(),ZI(t.genders),mu(3),Vu(t.form.gender().touched()&&t.form.gender().invalid()?7:-1),mu(4),pg(`formField`,t.form.ageGroup),k_(),mu(),ZI(t.ageGroups),mu(3),Vu(t.form.ageGroup().touched()&&t.form.ageGroup().invalid()?15:-1),mu(4),pg(`formField`,t.form.weight),k_(),mu(6),Og(t.form.weight().errors()[0]?.message),mu(2),Vu((a=t.calculation.rmr())?27:-1,a)}},dependencies:[As,kl,Ir,Tn,On,mo,fo,bd,Vt,lt,Qe,nS],encapsulation:2})};function wi(n,o){n&1&&(yp(),Vs(0,`svg`,10),hg(1,`path`,11),Hu())}var Ra=class n{calculation=h(w);profileService=h(xr);document=h(P);injector=h(Y);stepper=nV.required(Ue);rmrStep=nV.required(Ye);palStep=nV.required(Ke);initialStep=this.calculation.total()!==null?2:0;submitRmr(o){o.preventDefault(),this.rmrStep().validate()&&this.advance()}submitPal(o){o.preventDefault(),this.palStep().validate()&&this.advance()}advance(){CE(()=>this.stepper().next(),{injector:this.injector})}restart(){this.profileService.clear(`gender`,`ageGroup`,`activityLevel`,`weight`,`goal`,`macroPlan`,`proteinPerKg`),this.rmrStep().reset(),this.palStep().reset(),this.stepper().reset()}scrollToTop(){this.document.defaultView?.scrollTo({top:0})}static ɵfac=function(e){return new(e||n)};static ɵcmp=Ft$1({type:n,selectors:[[`app-energy`]],viewQuery:function(e,t){e&1&&Ig(t.stepper,Ue,5)(t.rmrStep,Ye,5)(t.palStep,Ke,5),e&2&&aw(3)},decls:26,vars:3,consts:[[`linear`,``,`labelPosition`,`bottom`,`animationDuration`,`250ms`,3,`selectionChange`,`selectedIndex`],[`matStepperIcon`,`edit`],[`label`,`Grundumsatz`,3,`completed`],[`novalidate`,``,3,`submit`],[1,`actions`],[`mat-flat-button`,``,`type`,`submit`],[`label`,`Aktivität`,3,`completed`],[`mat-button`,``,`type`,`button`,`matStepperPrevious`,``],[`label`,`Ergebnis`],[`mat-stroked-button`,``,`type`,`button`,3,`click`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`step-icon`],[`d`,`M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z`]],template:function(e,t){e&1&&(Vs(0,`h1`),Nw(1,`Täglicher Energiebedarf`),Hu(),Vs(2,`mat-stepper`,0),vg(`selectionChange`,function(){return t.scrollToTop()}),lg(3,wi,2,0,`ng-template`,1),Vs(4,`mat-step`,2)(5,`form`,3),vg(`submit`,function(i){return t.submitRmr(i)}),hg(6,`app-intro`)(7,`app-rmr-step`),Vs(8,`div`,4)(9,`button`,5),Nw(10,`Weiter`),Hu()()()(),Vs(11,`mat-step`,6)(12,`form`,3),vg(`submit`,function(i){return t.submitPal(i)}),hg(13,`app-pal`),Vs(14,`div`,4)(15,`button`,7),Nw(16,`Zurück`),Hu(),Vs(17,`button`,5),Nw(18,`Ergebnis anzeigen`),Hu()()()(),Vs(19,`mat-step`,8),hg(20,`app-result`),Vs(21,`div`,4)(22,`button`,7),Nw(23,`Zurück`),Hu(),Vs(24,`button`,9),vg(`click`,function(){return t.restart()}),Nw(25,`Neu berechnen`),Hu()()()()),e&2&&(mu(2),pg(`selectedIndex`,t.initialStep),mu(2),pg(`completed`,t.calculation.rmr()!==null),mu(7),pg(`completed`,t.calculation.pal()!==null))},dependencies:[At,M8,Sa,en,Ue,xa,Jt,Ke,Bt,Ye],styles:[`.step-icon[_ngcontent-%COMP%]{width:1rem;height:1rem;fill:currentColor}.actions[_ngcontent-%COMP%]{display:flex;justify-content:space-between;gap:1rem;margin-top:1.5rem}.actions[_ngcontent-%COMP%] > [_ngcontent-%COMP%]:only-child{margin-left:auto}`]})};export{Ra as EnergyComponent};