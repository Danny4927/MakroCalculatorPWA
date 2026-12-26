import{$ as Su,A as KI,At as cI,B as Mu,Bn as zm,Bt as ee,Ct as _I,Dn as uS,Dt as ad,E as Iu,En as tw,Et as aI,Fn as xn$1,Ft as cn,G as QI,H as O,I as Ma,In as xr,It as cw,J as Re,Jt as h,Kt as g$,L as Me,M as Km,Mn as wy,Mt as ce,N as L,Nn as xa,Nt as cg,O as Jw,Ot as b,P as Lf,Pn as xi,Pt as ch,Q as St,Qt as hy,R as Mn$1,Rn as yg,Rt as eS,S as Ff,Sn as tg,St as Zm,T as Ir,Tn as tv,Tt as _u,U as P,Ut as et,Vt as ef,Wt as fv,X as Sa,Y as SS,Yt as hI,Z as Ss,Zt as hr,_n as sI,_t as Xm,a as $o,an as k,at as U$,b as F,bn as tS,bt as Ym,c as Bm,cn as me,dt as WI,en as id,et as T,f as Ct,fn as q,g as Du,gn as rw,gt as Xj,h as Dt$1,ht as XC,i as $m,in as js,it as U,j as Kl,jt as cd,kn as wg,kt as bI,l as Br,ln as pg,m as Dr,mt as Wt,n as h$1,nn as iw,o as Aa,on as ku,ot as Ur,p as DI,pn as qm,pt as Wm,q as Ra,qt as gI,r as $I,rn as jD,rt as Tu,sn as lg,st as Vm,t as V,tt as Tl,u as Cg,un as pt$1,ut as WE,v as EI,w as Gt,wt as _r,x as F$,xn as te,xt as ZE,y as Er,yn as tC,yt as Yf,z as Mo,zt as ed}from"./main-BW3ZS3HJ.js";import{a as Kt,c as Tn$1,d as cl,g as oo,h as lo,i as Ft,l as Vr,m as kr,n as Cr,o as La,p as ge,r as Es,s as Rn$1,t as $l,u as _s,v as ur,y as xs}from"./chunk-BsKIHEIV.js";var kt=(()=>{class n{_elementRef=h(ce);focus(){this._elementRef.nativeElement.focus()}static ɵfac=function(t){return new(t||n)};static ɵdir=Me({type:n,selectors:[[``,`cdkStepHeader`,``]],hostAttrs:[`role`,`tab`]})}return n})();var Mt=(()=>{class n{template=h(hr);static ɵfac=function(t){return new(t||n)};static ɵdir=Me({type:n,selectors:[[``,`cdkStepLabel`,``]]})}return n})();var oe={NUMBER:`number`,EDIT:`edit`,DONE:`done`,ERROR:`error`};var Bn=new b(`STEPPER_GLOBAL_OPTIONS`);var ct=(()=>{class n{_stepperOptions;_stepper=h(Le);_displayDefaultIndicatorType;stepLabel;_childForms;content;stepControl;get interacted(){return this._interacted()}set interacted(e){this._interacted.set(e)}_interacted=Dt$1(!1);interactedStream=new me;label;errorMessage;ariaLabel;ariaLabelledby;get state(){return this._state()}set state(e){this._state.set(e)}_state=Dt$1(void 0);get editable(){return this._editable()}set editable(e){this._editable.set(e)}_editable=Dt$1(!0);optional=!1;get completed(){let e=this._completedOverride(),t=this._interacted();return e??(t&&(!this.stepControl||Gn(this.stepControl)))}set completed(e){this._completedOverride.set(e)}_completedOverride=Dt$1(null);index=Dt$1(-1);isSelected=cw(()=>this._stepper.selectedIndex===this.index());indicatorType=cw(()=>{let e=this.isSelected(),t=this.completed,a=this._state()??oe.NUMBER,i=this._editable();return this._showError()&&this.hasError&&!e?oe.ERROR:this._displayDefaultIndicatorType?!t||e?oe.NUMBER:i?oe.EDIT:oe.DONE:t&&!e?oe.DONE:t&&e?a:i&&e?oe.EDIT:a});isNavigable=cw(()=>{let e=this.isSelected();return this.completed||e||!this._stepper.linear});get hasError(){return this._customError()??this._getDefaultError()}set hasError(e){this._customError.set(e)}_customError=Dt$1(null);_getDefaultError(){return this.interacted&&!!this.stepControl&&Sn(this.stepControl)}constructor(){let e=h(Bn,{optional:!0});this._stepperOptions=e||{},this._displayDefaultIndicatorType=this._stepperOptions.displayDefaultIndicatorType!==!1}select(){this._stepper.selected=this}reset(){this._interacted.set(!1),this._completedOverride()!=null&&this._completedOverride.set(!1),this._customError()!=null&&this._customError.set(!1),this.stepControl&&(this._childForms?.forEach(e=>e.resetForm?.()),qn(this.stepControl))}ngOnChanges(){this._stepper._stateChanged()}_markAsInteracted(){this._interacted()||(this._interacted.set(!0),this.interactedStream.emit(this))}_showError(){return this._stepperOptions.showError??this._customError()!=null}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`*`];function t(a,i){a&1&&Ir(0)}return Ct({type:n,selectors:[[`cdk-step`]],contentQueries:function(i,r,o){if(i&1&&Ym(o,Mt,5)(o,ge,5),i&2){let y;bI(y=DI())&&(r.stepLabel=y.first),bI(y=DI())&&(r._childForms=y)}},viewQuery:function(i,r){if(i&1&&Km(hr,7),i&2){let o;bI(o=DI())&&(r.content=o.first)}},inputs:{stepControl:`stepControl`,label:`label`,errorMessage:`errorMessage`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],state:`state`,editable:[2,`editable`,`editable`,St],optional:[2,`optional`,`optional`,St],completed:[2,`completed`,`completed`,St],hasError:[2,`hasError`,`hasError`,St]},outputs:{interactedStream:`interacted`},exportAs:[`cdkStep`],features:[Tl],ngContentSelectors:e,decls:1,vars:0,template:function(i,r){i&1&&(Su(),Vm(0,t,1,0,`ng-template`))},encapsulation:2})})()}return n})();var Le=(()=>{class n{_dir=h(SS,{optional:!0});_changeDetectorRef=h(Cg);_elementRef=h(ce);_destroyed=new k;_keyManager;_steps;steps=new Mn$1;_stepHeader;_sortedHeaders=new Mn$1;get linear(){return this._linear()}set linear(e){this._linear.set(e)}_linear=Dt$1(!1);get selectedIndex(){return this._selectedIndex()}set selectedIndex(e){this._steps?(this._isValidIndex(e),this.selectedIndex!==e&&(this.selected?._markAsInteracted(),!this._anyControlsInvalidOrPending(e)&&(e>=this.selectedIndex||this.steps.toArray()[e].editable)&&this._updateSelectedItemIndex(e))):this._selectedIndex.set(e)}_selectedIndex=Dt$1(0);get selected(){return this.steps?this.steps.toArray()[this.selectedIndex]:void 0}set selected(e){this.selectedIndex=e&&this.steps?this.steps.toArray().indexOf(e):-1}selectionChange=new me;selectedIndexChange=new me;_groupId=h(cd).getId(`cdk-stepper-`);get orientation(){return this._orientation}set orientation(e){this._orientation=e,this._keyManager&&this._keyManager.withVerticalOrientation(e===`vertical`)}_orientation=`horizontal`;ngAfterContentInit(){this._steps.changes.pipe(xa(this._steps),cn(this._destroyed)).subscribe(e=>{this.steps.reset(e.filter(t=>t._stepper===this)),this.steps.forEach((t,a)=>t.index.set(a)),this.steps.notifyOnChanges()})}ngAfterViewInit(){if(this._stepHeader.changes.pipe(xa(this._stepHeader),cn(this._destroyed)).subscribe(e=>{this._sortedHeaders.reset(e.toArray().sort((t,a)=>t._elementRef.nativeElement.compareDocumentPosition(a._elementRef.nativeElement)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)),this._sortedHeaders.notifyOnChanges()}),this._keyManager=new ad(this._sortedHeaders).withWrap().withHomeAndEnd().withVerticalOrientation(this._orientation===`vertical`),this._keyManager.updateActiveItem(this.selectedIndex),(this._dir?this._dir.change:Br()).pipe(xa(this._layoutDirection()),cn(this._destroyed)).subscribe(e=>this._keyManager?.withHorizontalOrientation(e)),this._keyManager.updateActiveItem(this.selectedIndex),this.steps.changes.subscribe(()=>{this.selected||this._selectedIndex.set(Math.max(this.selectedIndex-1,0))}),this._isValidIndex(this.selectedIndex)||this._selectedIndex.set(0),this.linear&&this.selectedIndex>0){let e=this.steps.toArray().slice(0,this._selectedIndex());for(let t of e)t._markAsInteracted()}}ngOnDestroy(){this._keyManager?.destroy(),this.steps.destroy(),this._sortedHeaders.destroy(),this._destroyed.next(),this._destroyed.complete()}next(){this.selectedIndex=Math.min(this._selectedIndex()+1,this.steps.length-1)}previous(){this.selectedIndex=Math.max(this._selectedIndex()-1,0)}reset(){this._updateSelectedItemIndex(0),this.steps.forEach(e=>e.reset()),this._stateChanged()}_getStepLabelId(e){return`${this._groupId}-label-${e}`}_getStepContentId(e){return`${this._groupId}-content-${e}`}_stateChanged(){this._changeDetectorRef.markForCheck()}_getAnimationDirection(e){let t=e-this._selectedIndex();return t<0?this._layoutDirection()===`rtl`?`next`:`previous`:t>0?this._layoutDirection()===`rtl`?`previous`:`next`:`current`}_getFocusIndex(){return this._keyManager?this._keyManager.activeItemIndex:this._selectedIndex()}_updateSelectedItemIndex(e){let t=this.steps.toArray(),a=this._selectedIndex();this.selectionChange.emit({selectedIndex:e,previouslySelectedIndex:a,selectedStep:t[e],previouslySelectedStep:t[a]}),this._keyManager&&(this._containsFocus()?this._keyManager.setActiveItem(e):this._keyManager.updateActiveItem(e)),this._selectedIndex.set(e),this.selectedIndexChange.emit(e),this._stateChanged()}_onKeydown(e){let t=hy(e),a=e.keyCode,i=this._keyManager;i?.activeItemIndex!=null&&!t&&(a===32||a===13)?(this.selectedIndex=i.activeItemIndex,e.preventDefault()):i?.setFocusOrigin(`keyboard`).onKeydown(e)}_anyControlsInvalidOrPending(e){return this.linear&&e>=0?this.steps.toArray().slice(0,e).some(t=>{let a=t.stepControl;return(a?Sn(a)||Vn(a)||!t.interacted:!t.completed)&&!t.optional&&!t._completedOverride()}):!1}_layoutDirection(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_containsFocus(){let e=this._elementRef.nativeElement,t=eS();return e===t||e.contains(t)}_isValidIndex(e){return e>-1&&(!this.steps||e<this.steps.length)}static ɵfac=function(t){return new(t||n)};static ɵdir=Me({type:n,selectors:[[``,`cdkStepper`,``]],contentQueries:function(t,a,i){if(t&1&&Ym(i,ct,5)(i,kt,5),t&2){let r;bI(r=DI())&&(a._steps=r),bI(r=DI())&&(a._stepHeader=r)}},inputs:{linear:[2,`linear`,`linear`,St],selectedIndex:[2,`selectedIndex`,`selectedIndex`,ku],selected:`selected`,orientation:`orientation`},outputs:{selectionChange:`selectionChange`,selectedIndexChange:`selectedIndexChange`},exportAs:[`cdkStepper`]})}return n})();function pt(n){return typeof n==`function`}function Gn(n){return pt(n)?n().valid():n.valid}function Sn(n){return pt(n)?n().invalid():n.invalid}function Vn(n){return pt(n)?n().pending():n.pending}function qn(n){pt(n)?n().reset():n.reset()}var xn=(()=>{class n{_stepper=h(Le);type=`button`;static ɵfac=function(t){return new(t||n)};static ɵdir=Me({type:n,selectors:[[`button`,`cdkStepperPrevious`,``]],hostVars:1,hostBindings:function(t,a){t&1&&Zm(`click`,function(){return a._stepper.previous()}),t&2&&qm(`type`,a.type)},inputs:{type:`type`}})}return n})();function Cn(n){return Error(`Unable to find icon with the name "${n}"`)}function $n(){return Error(`Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.`)}function In(n){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${n}".`)}function kn(n){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${n}".`)}var K=class{url;svgText;options;svgElement=null;constructor(l,e,t){this.url=l,this.svgText=e,this.options=t}};var En=(()=>{class n{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=/* @__PURE__ */ new Map;_iconSetConfigs=/* @__PURE__ */ new Map;_cachedIconsByUrl=/* @__PURE__ */ new Map;_inProgressUrlFetches=/* @__PURE__ */ new Map;_fontCssClassesByAlias=/* @__PURE__ */ new Map;_resolvers=[];_defaultFontSetClass;constructor(e,t,a,i){this._httpClient=e,this._sanitizer=t,this._errorHandler=i,this._document=a}addSvgIcon(e,t,a){return this.addSvgIconInNamespace(``,e,t,a)}addSvgIconLiteral(e,t,a){return this.addSvgIconLiteralInNamespace(``,e,t,a)}addSvgIconInNamespace(e,t,a,i){return this._addSvgIconConfig(e,t,new K(a,null,i))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,t,a,i){let r=this._sanitizer.sanitize(U.HTML,a);if(!r)throw kn(a);let o=uS(r);return this._addSvgIconConfig(e,t,new K(``,o,i))}addSvgIconSet(e,t){return this.addSvgIconSetInNamespace(``,e,t)}addSvgIconSetLiteral(e,t){return this.addSvgIconSetLiteralInNamespace(``,e,t)}addSvgIconSetInNamespace(e,t,a){return this._addSvgIconSetConfig(e,new K(t,null,a))}addSvgIconSetLiteralInNamespace(e,t,a){let i=this._sanitizer.sanitize(U.HTML,t);if(!i)throw kn(t);let r=uS(i);return this._addSvgIconSetConfig(e,new K(``,r,a))}registerFontClassAlias(e,t=e){return this._fontCssClassesByAlias.set(e,t),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass??=Un(this._document),this._defaultFontSetClass}getSvgIconFromUrl(e){let t=this._sanitizer.sanitize(U.RESOURCE_URL,e);if(!t)throw In(e);let a=this._cachedIconsByUrl.get(t);return a?Br(mt(a)):this._loadSvgIconFromConfig(new K(e,null)).pipe(Ra(i=>this._cachedIconsByUrl.set(t,i)),ee(i=>mt(i)))}getNamedSvgIcon(e,t=``){let a=Mn(t,e),i=this._svgIconConfigs.get(a);if(i)return this._getSvgFromConfig(i);if(i=this._getIconConfigFromResolvers(t,e),i)return this._svgIconConfigs.set(a,i),this._getSvgFromConfig(i);let r=this._iconSetConfigs.get(t);return r?this._getSvgFromIconSetConfigs(e,r):tv(Cn(a))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?Br(mt(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(ee(t=>mt(t)))}_getSvgFromIconSetConfigs(e,t){let a=this._extractIconWithNameFromAnySet(e,t);if(a)return Br(a);let i=t.filter(r=>!r.svgText).map(r=>this._loadSvgIconSetFromConfig(r).pipe(ef(o=>{let k=`Loading icon set URL: ${this._sanitizer.sanitize(U.RESOURCE_URL,r.url)} failed: ${o.message}`;return this._errorHandler.handleError(new Error(k)),Br(null)})));return fv(i).pipe(ee(()=>{let r=this._extractIconWithNameFromAnySet(e,t);if(!r)throw Cn(e);return r}))}_extractIconWithNameFromAnySet(e,t){for(let a=t.length-1;a>=0;a--){let i=t[a];if(i.svgText&&i.svgText.toString().indexOf(e)>-1){let r=this._svgElementFromConfig(i),o=this._extractSvgIconFromSet(r,e,i.options);if(o)return o}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(Ra(t=>e.svgText=t),ee(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?Br(null):this._fetchIcon(e).pipe(Ra(t=>e.svgText=t))}_extractSvgIconFromSet(e,t,a){let i=e.querySelector(`[id="${t}"]`);if(!i)return null;let r=i.cloneNode(!0);if(r.removeAttribute(`id`),r.nodeName.toLowerCase()===`svg`)return this._setSvgAttributes(r,a);if(r.nodeName.toLowerCase()===`symbol`)return this._setSvgAttributes(this._toSvgElement(r),a);let o=this._svgElementFromString(uS(`<svg></svg>`));return o.appendChild(r),this._setSvgAttributes(o,a)}_svgElementFromString(e){let t=this._document.createElement(`DIV`);t.innerHTML=e;let a=t.querySelector(`svg`);if(!a)throw Error(`<svg> tag not found`);return a}_toSvgElement(e){let t=this._svgElementFromString(uS(`<svg></svg>`)),a=e.attributes;for(let i=0;i<a.length;i++){let{name:r,value:o}=a[i],y=r.toLowerCase();y!==`id`&&!y.startsWith(`on`)&&t.setAttribute(r,o)}for(let i=0;i<e.childNodes.length;i++)e.childNodes[i].nodeType===this._document.ELEMENT_NODE&&t.appendChild(e.childNodes[i].cloneNode(!0));return t}_setSvgAttributes(e,t){return e.setAttribute(`fit`,``),e.setAttribute(`height`,`100%`),e.setAttribute(`width`,`100%`),e.setAttribute(`preserveAspectRatio`,`xMidYMid meet`),e.setAttribute(`focusable`,`false`),t&&t.viewBox&&e.setAttribute(`viewBox`,t.viewBox),e}_fetchIcon(e){let{url:t,options:a}=e,i=a?.withCredentials??!1;if(!this._httpClient)throw $n();if(t==null)throw Error(`Cannot fetch icon from URL "${t}".`);let r=this._sanitizer.sanitize(U.RESOURCE_URL,t);if(!r)throw In(t);let o=this._inProgressUrlFetches.get(r);if(o)return o;let y=this._httpClient.get(r,{responseType:`text`,withCredentials:i}).pipe(ee(k=>uS(k)),Sa(()=>this._inProgressUrlFetches.delete(r)),Ma());return this._inProgressUrlFetches.set(r,y),y}_addSvgIconConfig(e,t,a){return this._svgIconConfigs.set(Mn(e,t),a),this}_addSvgIconSetConfig(e,t){let a=this._iconSetConfigs.get(e);return a?a.push(t):this._iconSetConfigs.set(e,[t]),this}_svgElementFromConfig(e){if(!e.svgElement){let t=this._svgElementFromString(e.svgText);this._setSvgAttributes(t,e.options),e.svgElement=t}return e.svgElement}_getIconConfigFromResolvers(e,t){for(let a=0;a<this._resolvers.length;a++){let i=this._resolvers[a](t,e);if(i)return jn(i)?new K(i.url,null,i.options):new K(i,null)}}static ɵfac=function(t){return new(t||n)(T(XC,8),T(ed),T(P,8),T(Re))};static ɵprov=O({token:n,factory:n.ɵfac,providedIn:`root`})}return n})();function mt(n){return n.cloneNode(!0)}function Mn(n,l){return n+`:`+l}function jn(n){return!!(n.url&&n.options)}function Un(n){let l=null,e=!1;return n.fonts&&typeof n.fonts.forEach==`function`&&n.fonts.forEach(t=>{let a=t.family.replace(/['"]/g,``).trim().toLowerCase();(a===`material icons`||a.startsWith(`material icons `))&&(e=!0),a.startsWith(`material symbols rounded`)?l=`rounded`:a.startsWith(`material symbols sharp`)?l=`sharp`:a.startsWith(`material symbols`)&&(l=`outlined`)}),[l&&!e?`material-symbols-${l}`:`material-icons`,`mat-ligature-font`]}var Qn=new b(`MAT_ICON_DEFAULT_OPTIONS`);var Wn=new b(`mat-icon-location`,{providedIn:`root`,factory:()=>{let n=h(P),l=n?n.location:null;return{getPathname:()=>l?l.pathname+l.search:``}}});var Nn=[`clip-path`,`color-profile`,`src`,`cursor`,`fill`,`filter`,`marker`,`marker-start`,`marker-mid`,`marker-end`,`mask`,`stroke`];var Kn=Nn.map(n=>`[${n}]`).join(`, `);var Zn=/^url\(['"]?#(.*?)['"]?\)$/;function wn(n){return n.replace(/[\\']/g,`\\$&`)}var zn=(()=>{class n{_elementRef=h(ce);_iconRegistry=h(En);_location=h(Wn);_errorHandler=h(Re);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let t=this._cleanupFontValue(e);t!==this._fontSet&&(this._fontSet=t,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let t=this._cleanupFontValue(e);t!==this._fontIcon&&(this._fontIcon=t,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=te.EMPTY;constructor(){let e=h(new yg(`aria-hidden`),{optional:!0}),t=h(Qn,{optional:!0});t&&(t.color&&(this.color=this._defaultColor=t.color),t.fontSet&&(this.fontSet=t.fontSet)),e||this._elementRef.nativeElement.setAttribute(`aria-hidden`,`true`)}_splitIconName(e){if(!e)return[``,``];let t=e.split(`:`);switch(t.length){case 1:return[``,t[0]];case 2:return t;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let t=this._location.getPathname();t!==this._previousPath&&(this._previousPath=t,this._prependPathToReferences(t))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let t=this._location.getPathname();this._previousPath=t,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(t),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,t=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();t--;){let a=e.childNodes[t];(a.nodeType!==1||a.nodeName.toLowerCase()===`svg`)&&a.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,t=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(a=>a.length>0);this._previousFontSetClass.forEach(a=>e.classList.remove(a)),t.forEach(a=>e.classList.add(a)),this._previousFontSetClass=t,this.fontIcon!==this._previousFontIconClass&&!t.includes(`mat-ligature-font`)&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e==`string`?e.trim().split(` `)[0]:e}_prependPathToReferences(e){let t=this._elementsWithExternalReferences,i=wn(e.startsWith(`//`)?`/.${e}`:e);t&&t.forEach((r,o)=>{r.forEach(y=>{let k=wn(y.value);o.setAttribute(y.name,`url('${i}#${k}')`)})})}_cacheChildrenWithExternalReferences(e){let t=e.querySelectorAll(Kn),a=this._elementsWithExternalReferences=this._elementsWithExternalReferences||/* @__PURE__ */ new Map;for(let i=0;i<t.length;i++)Nn.forEach(r=>{let o=t[i],y=o.getAttribute(r),k=y?y.match(Zn):null;if(k){let Z=a.get(o);Z||(Z=[],a.set(o,Z)),Z.push({name:r,value:k[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[t,a]=this._splitIconName(e);t&&(this._svgNamespace=t),a&&(this._svgName=a),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(a,t).pipe(Ur(1)).subscribe(i=>this._setSvgElement(i),i=>{let r=`Error retrieving icon ${t}:${a}! ${i.message}`;this._errorHandler.handleError(new Error(r))})}}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){return Ct({type:n,selectors:[[`mat-icon`]],hostAttrs:[`role`,`img`,1,`mat-icon`,`notranslate`],hostVars:10,hostBindings:function(a,i){a&2&&(Mo(`data-mat-icon-type`,i._usingFontIcon()?`font`:`svg`)(`data-mat-icon-name`,i._svgName||i.fontIcon)(`data-mat-icon-namespace`,i._svgNamespace||i.fontSet)(`fontIcon`,i._usingFontIcon()?i.fontIcon:null),Tu(i.color?`mat-`+i.color:``),Wt(`mat-icon-inline`,i.inline)(`mat-icon-no-color`,i.color!==`primary`&&i.color!==`accent`&&i.color!==`warn`))},inputs:{color:`color`,inline:[2,`inline`,`inline`,St],svgIcon:`svgIcon`,fontSet:`fontSet`,fontIcon:`fontIcon`},exportAs:[`matIcon`],ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,i){a&1&&(Su(),Ir(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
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
`],encapsulation:2})})()}return n})();var Et=(()=>{class n extends Mt{static ɵfac=(()=>{let e;return function(a){return(e||(e=ch(n)))(a||n)}})();static ɵdir=Me({type:n,selectors:[[``,`matStepLabel`,``]],features:[js]})}return n})();var Yn=(()=>{class n{changes=new k;optionalLabel=`Optional`;completedLabel=`Completed`;editableLabel=`Editable`;static ɵfac=function(t){return new(t||n)};static ɵprov=L({token:n,factory:n.ɵfac})}return n})();var wt=(()=>{class n extends kt{_intl=h(Yn);_focusMonitor=h(id);_intlSubscription;state;label;errorMessage;iconOverrides;index;selected=!1;active=!1;optional=!1;disableRipple=!1;color;constructor(){super();let e=h($o);e.load(wy),e.load(tS);let t=h(Cg);this._intlSubscription=this._intl.changes.subscribe(()=>t.markForCheck())}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){this._intlSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._elementRef)}focus(e,t){e?this._focusMonitor.focusVia(this._elementRef,e,t):this._elementRef.nativeElement.focus(t)}_stringLabel(){return this.label instanceof Et?null:this.label}_templateLabel(){return this.label instanceof Et?this.label:null}_getHostElement(){return this._elementRef.nativeElement}_getDefaultTextForState(e){return e==`number`?`${this.index+1}`:e==`edit`?`create`:e==`error`?`warning`:e}_hasEmptyLabel(){return!this._stringLabel()&&!this._templateLabel()&&!this._hasOptionalLabel()&&!this._hasErrorLabel()}_hasOptionalLabel(){return this.optional&&this.state!==`error`}_hasErrorLabel(){return this.state===`error`}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=(_,M,h)=>({index:_,active:M,optional:h});function t(_,M){if(_&1&&Wm(0,2),_&2){let h=gI();$m(`ngTemplateOutlet`,h.iconOverrides[h.state])(`ngTemplateOutletContext`,QI(2,e,h.index,h.active,h.optional))}}function a(_,M){if(_&1&&(Ss(0,`span`,7),$I(1),Iu()),_&2){let h=gI(2);Kl(),cg(h._getDefaultTextForState(h.state))}}function i(_,M){if(_&1&&(Ss(0,`span`,8),$I(1),Iu()),_&2){let h=gI(3);Kl(),cg(h._intl.completedLabel)}}function r(_,M){if(_&1&&(Ss(0,`span`,8),$I(1),Iu()),_&2){let h=gI(3);Kl(),cg(h._intl.editableLabel)}}function o(_,M){if(_&1&&(Du(0,i,2,1,`span`,8)(1,r,2,1,`span`,8),Ss(2,`mat-icon`,7),$I(3),Iu()),_&2){let h=gI(2);_u(h.state===`done`?0:h.state===`edit`?1:-1),Kl(3),cg(h._getDefaultTextForState(h.state))}}function y(_,M){if(_&1&&Du(0,a,2,1,`span`,7)(1,o,4,2),_&2){let se=gI();_u(se.state===`number`?0:1)}}function k(_,M){_&1&&(Ss(0,`div`,4),Wm(1,9),Iu()),_&2&&(Kl(),$m(`ngTemplateOutlet`,M.template))}function Z(_,M){if(_&1&&(Ss(0,`div`,4),$I(1),Iu()),_&2){let h=gI();Kl(),cg(h.label)}}function gt(_,M){if(_&1&&(Ss(0,`div`,5),$I(1),Iu()),_&2){let h=gI();Kl(),cg(h._intl.optionalLabel)}}function vt(_,M){if(_&1&&(Ss(0,`div`,6),$I(1),Iu()),_&2){let h=gI();Kl(),cg(h.errorMessage)}}return Ct({type:n,selectors:[[`mat-step-header`]],hostAttrs:[`role`,``,1,`mat-step-header`],hostVars:4,hostBindings:function(M,h){M&2&&(Tu(`mat-`+(h.color||`primary`)),Wt(`mat-step-header-empty-label`,h._hasEmptyLabel()))},inputs:{state:`state`,label:`label`,errorMessage:`errorMessage`,iconOverrides:`iconOverrides`,index:`index`,selected:`selected`,active:`active`,optional:`optional`,disableRipple:`disableRipple`,color:`color`},features:[js],decls:10,vars:17,consts:[[`matRipple`,``,1,`mat-step-header-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`],[1,`mat-step-icon-content`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[1,`mat-step-label`],[1,`mat-step-text-label`],[1,`mat-step-optional`],[1,`mat-step-sub-label-error`],[`aria-hidden`,`true`],[1,`cdk-visually-hidden`],[3,`ngTemplateOutlet`]],template:function(M,h){if(M&1&&(zm(0,`div`,0),Ss(1,`div`)(2,`div`,1),Du(3,t,1,6,`ng-container`,2)(4,y,2,1),Iu()(),Ss(5,`div`,3),Du(6,k,2,1,`div`,4)(7,Z,2,1,`div`,4),Du(8,gt,2,1,`div`,5),Du(9,vt,2,1,`div`,6),Iu()),M&2){let se;$m(`matRippleTrigger`,h._getHostElement())(`matRippleDisabled`,h.disableRipple),Kl(),Tu(WI(`mat-step-icon-state-`,h.state,` mat-step-icon`)),Wt(`mat-step-icon-selected`,h.selected),Kl(2),_u(h.iconOverrides&&h.iconOverrides[h.state]?3:4),Kl(2),Wt(`mat-step-label-active`,h.active)(`mat-step-label-selected`,h.selected)(`mat-step-label-error`,h.state==`error`),Kl(),_u((se=h._templateLabel())?6:h._stringLabel()?7:-1,se),Kl(2),_u(h._hasOptionalLabel()?8:-1),Kl(),_u(h._hasErrorLabel()?9:-1)}},dependencies:[g$,Jw,zn],styles:[`.mat-step-header {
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
`],encapsulation:2})})()}return n})();var Nt=(()=>{class n{templateRef=h(hr);name;static ɵfac=function(t){return new(t||n)};static ɵdir=Me({type:n,selectors:[[`ng-template`,`matStepperIcon`,``]],inputs:{name:[0,`matStepperIcon`,`name`]}})}return n})();var Jn=(()=>{class n{_template=h(hr);static ɵfac=function(t){return new(t||n)};static ɵdir=Me({type:n,selectors:[[`ng-template`,`matStepContent`,``]]})}return n})();var zt=(()=>{class n extends ct{_errorStateMatcher=h(kr,{skipSelf:!0});_viewContainerRef=h(Dr);_isSelected=te.EMPTY;stepLabel=void 0;color;_lazyContent;_portal;ngAfterContentInit(){this._isSelected=this._stepper.steps.changes.pipe(Aa(()=>this._stepper.selectionChange.pipe(ee(e=>e.selectedStep===this),xa(this._stepper.selected===this)))).subscribe(e=>{e&&this._lazyContent&&!this._portal&&(this._portal=new h$1(this._lazyContent._template,this._viewContainerRef))})}ngOnDestroy(){this._isSelected.unsubscribe()}isErrorState(e,t){let a=this._errorStateMatcher.isErrorState(e,t),i=!!(e&&e.invalid&&this.interacted);return a||i}isSignalErrorState(e){let t=this._errorStateMatcher.isSignalErrorState?.(e)??!1,a=!!(e&&e().invalid()&&this.interacted);return t||a}static ɵfac=(()=>{let e;return function(a){return(e||(e=ch(n)))(a||n)}})();static ɵcmp=(function(){let e=[`*`];function t(i,r){}function a(i,r){if(i&1&&(Ir(0),Bm(1,t,0,0,`ng-template`,0)),i&2){let o=gI();Kl(),$m(`cdkPortalOutlet`,o._portal)}}return Ct({type:n,selectors:[[`mat-step`]],contentQueries:function(r,o,y){if(r&1&&Ym(y,Et,5)(y,Jn,5),r&2){let k;bI(k=DI())&&(o.stepLabel=k.first),bI(k=DI())&&(o._lazyContent=k.first)}},hostAttrs:[`hidden`,``],inputs:{color:`color`},exportAs:[`matStep`],features:[pg([{provide:kr,useExisting:n},{provide:ct,useExisting:n}]),js],ngContentSelectors:e,decls:1,vars:0,consts:[[3,`cdkPortalOutlet`]],template:function(r,o){r&1&&(Su(),Bm(0,a,2,1,`ng-template`))},dependencies:[V],encapsulation:2})})()}return n})();var Se=(()=>{class n extends Le{_ngZone=h(F);_renderer=h(xn$1);_animationsDisabled=xr();_cleanupTransition;_isAnimating=Dt$1(!1);_stepHeader=void 0;_animatedContainers;_steps=void 0;steps=new Mn$1;_icons;animationDone=new me;disableRipple=!1;color;labelPosition=`end`;headerPosition=`top`;ariaLabel=null;headerPrefix=wg(null);_iconOverrides={};get animationDuration(){return this._animationDuration}set animationDuration(e){/^[0-9]+(?:\.[0-9]+)?$/.test(e)?this._animationDuration=e+`ms`:/^[0-9]+(?:\.[0-9]+)?(?:ms|s)$/.test(e)?this._animationDuration=e:this._animationDuration=``}_animationDuration=``;_isServer=!h(et).isBrowser;constructor(){super();let t=h(ce).nativeElement.nodeName.toLowerCase();this.orientation=t===`mat-vertical-stepper`?`vertical`:`horizontal`}ngAfterContentInit(){super.ngAfterContentInit(),this._icons.forEach(({name:e,templateRef:t})=>this._iconOverrides[e]=t),this.steps.changes.pipe(cn(this._destroyed)).subscribe(()=>this._stateChanged()),this.selectedIndexChange.pipe(cn(this._destroyed)).subscribe(()=>{let e=this._getAnimationDuration();e===`0ms`||e===`0s`?this._onAnimationDone():this._isAnimating.set(!0)}),this._ngZone.runOutsideAngular(()=>{this._animationsDisabled||setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-stepper-animations-enabled`),this._cleanupTransition=this._renderer.listen(this._elementRef.nativeElement,`transitionend`,this._handleTransitionend)},200)})}ngAfterViewInit(){if(super.ngAfterViewInit(),typeof queueMicrotask==`function`){let e=!1;this._animatedContainers.changes.pipe(xa(null),cn(this._destroyed)).subscribe(()=>queueMicrotask(()=>{e||(e=!0,this.animationDone.emit()),this._stateChanged()}))}}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransition?.()}_getAnimationDuration(){return this._animationsDisabled?`0ms`:this.animationDuration?this.animationDuration:this.orientation===`horizontal`?`500ms`:`225ms`}_handleTransitionend=e=>{let t=e.target;if(!t)return;let a=this.orientation===`horizontal`&&e.propertyName===`transform`&&t.classList.contains(`mat-horizontal-stepper-content-current`),i=this.orientation===`vertical`&&e.propertyName===`grid-template-rows`&&t.classList.contains(`mat-vertical-content-container-active`);(a||i)&&this._animatedContainers.find(o=>o.nativeElement===t)&&this._onAnimationDone()};_onAnimationDone(){this._isAnimating.set(!1),this.animationDone.emit()}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`animatedContainer`],t=[`*`],a=b=>({steps:b}),i=b=>({step:b});function r(b,g){b&1&&Ir(0)}function o(b,g){if(b&1&&(Ss(0,`div`,5),Wm(1,9)(2,6),Iu()),b&2){let s=gI(2),f=_I(6);Kl(),$m(`ngTemplateOutlet`,s.headerPrefix()),Kl(),$m(`ngTemplateOutlet`,f)(`ngTemplateOutletContext`,KI(3,a,s.steps))}}function y(b,g){if(b&1&&Wm(0,6),b&2){let s=gI(2),f=_I(6);$m(`ngTemplateOutlet`,f)(`ngTemplateOutletContext`,KI(2,a,s.steps))}}function k(b,g){if(b&1&&(Ss(0,`div`,10,2),Wm(2,9),Iu()),b&2){let s=g.$implicit,f=g.$index,E=gI(2);Tu(`mat-horizontal-stepper-content-`+E._getAnimationDirection(f)),$m(`id`,E._getStepContentId(f)),Mo(`aria-labelledby`,E._getStepLabelId(f))(`inert`,E.selectedIndex===f?null:``),Kl(2),$m(`ngTemplateOutlet`,s.content)}}function Z(b,g){if(b&1&&(Ss(0,`div`,3),Du(1,o,3,5,`div`,5)(2,y,1,4,`ng-container`,6),Ss(3,`div`,7),aI(4,k,3,6,`div`,8,sI),Iu()()),b&2){let s=gI();Kl(),_u(s.headerPrefix()?1:2),Kl(3),cI(s.steps)}}function gt(b,g){if(b&1&&Wm(0,9),b&2){let s=gI(2);$m(`ngTemplateOutlet`,s.headerPrefix())}}function vt(b,g){if(b&1&&(Ss(0,`div`,11),Wm(1,6),Ss(2,`div`,12,2)(4,`div`,13)(5,`div`,14),Wm(6,9),Iu()()()()),b&2){let s=g.$implicit,f=g.$index,E=g.$index,ke=g.$count,Me=gI(2),Hn=_I(4);Kl(),$m(`ngTemplateOutlet`,Hn)(`ngTemplateOutletContext`,KI(11,i,s)),Kl(),Wt(`mat-stepper-vertical-line`,E!==ke-1)(`mat-vertical-content-container-active`,Me.selectedIndex===f),Mo(`inert`,Me.selectedIndex===f?null:``)(`aria-label`,Me.ariaLabel),Kl(2),$m(`id`,Me._getStepContentId(f)),Mo(`aria-labelledby`,Me._getStepLabelId(f)),Kl(2),$m(`ngTemplateOutlet`,s.content)}}function _(b,g){if(b&1&&(Ss(0,`div`,4),Du(1,gt,1,1,`ng-container`,9),aI(2,vt,7,13,`div`,11,sI),Iu()),b&2){let s=gI();Kl(),_u(s.headerPrefix()?1:-1),Kl(),cI(s.steps)}}function M(b,g){if(b&1){let s=hI();Ss(0,`mat-step-header`,15),Zm(`click`,function(){let E=Lf(s).step;return Ff(E.select())})(`keydown`,function(E){Lf(s);let ke=gI();return Ff(ke._onKeydown(E))}),Iu()}if(b&2){let s=g.step,f=gI();Wt(`mat-horizontal-stepper-header`,f.orientation===`horizontal`)(`mat-vertical-stepper-header`,f.orientation===`vertical`),$m(`tabIndex`,f._getFocusIndex()===s.index()?0:-1)(`id`,f._getStepLabelId(s.index()))(`index`,s.index())(`state`,s.indicatorType())(`label`,s.stepLabel||s.label)(`selected`,s.isSelected())(`active`,s.isNavigable())(`optional`,s.optional)(`errorMessage`,s.errorMessage)(`iconOverrides`,f._iconOverrides)(`disableRipple`,f.disableRipple||!s.isNavigable())(`color`,s.color||f.color),Mo(`role`,f.orientation===`horizontal`?`tab`:`button`)(`aria-posinset`,f.orientation===`horizontal`?s.index()+1:null)(`aria-setsize`,f.orientation===`horizontal`?f.steps.length:null)(`aria-selected`,f.orientation===`horizontal`?s.isSelected():null)(`aria-current`,f.orientation===`vertical`&&s.isSelected()?`step`:null)(`aria-expanded`,f.orientation===`vertical`?s.isSelected():null)(`aria-controls`,f._getStepContentId(s.index()))(`aria-label`,s.ariaLabel||null)(`aria-labelledby`,!s.ariaLabel&&s.ariaLabelledby?s.ariaLabelledby:null)(`aria-disabled`,s.isNavigable()?null:!0)}}function h(b,g){b&1&&zm(0,`div`,17)}function se(b,g){if(b&1&&(Wm(0,6),Du(1,h,1,0,`div`,17)),b&2){let s=g.$implicit,f=g.$index,E=g.$count;gI(2);let ke=_I(4);$m(`ngTemplateOutlet`,ke)(`ngTemplateOutletContext`,KI(3,i,s)),Kl(),_u(f!==E-1?1:-1)}}function Pn(b,g){if(b&1&&(Ss(0,`div`,16),aI(1,se,2,5,null,null,sI),Iu()),b&2){let s=g.steps,f=gI();Mo(`aria-label`,f.ariaLabel),Kl(),cI(s)}}return Ct({type:n,selectors:[[`mat-stepper`],[`mat-vertical-stepper`],[`mat-horizontal-stepper`],[``,`matStepper`,``]],contentQueries:function(g,s,f){if(g&1&&Ym(f,zt,5)(f,Nt,5),g&2){let E;bI(E=DI())&&(s._steps=E),bI(E=DI())&&(s._icons=E)}},viewQuery:function(g,s){if(g&1&&Km(wt,5)(e,5),g&2){let f;bI(f=DI())&&(s._stepHeader=f),bI(f=DI())&&(s._animatedContainers=f)}},hostVars:14,hostBindings:function(g,s){g&2&&(tg(`--%NS%mat-stepper-animation-duration`,s._getAnimationDuration()),Wt(`mat-stepper-horizontal`,s.orientation===`horizontal`)(`mat-stepper-vertical`,s.orientation===`vertical`)(`mat-stepper-label-position-end`,s.orientation===`horizontal`&&s.labelPosition==`end`)(`mat-stepper-label-position-bottom`,s.orientation===`horizontal`&&s.labelPosition==`bottom`)(`mat-stepper-header-position-bottom`,s.headerPosition===`bottom`)(`mat-stepper-animating`,s._isAnimating()))},inputs:{disableRipple:`disableRipple`,color:`color`,labelPosition:`labelPosition`,headerPosition:`headerPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],headerPrefix:[1,`headerPrefix`],animationDuration:`animationDuration`},outputs:{animationDone:`animationDone`},exportAs:[`matStepper`,`matVerticalStepper`,`matHorizontalStepper`],features:[pg([{provide:Le,useExisting:n}]),js],ngContentSelectors:t,decls:7,vars:2,consts:[[`stepTemplate`,``],[`horizontalStepsTemplate`,``],[`animatedContainer`,``],[1,`mat-horizontal-stepper-wrapper`],[1,`mat-vertical-stepper-wrapper`],[1,`mat-horizontal-stepper-header-wrapper`],[3,`ngTemplateOutlet`,`ngTemplateOutletContext`],[1,`mat-horizontal-content-container`],[`role`,`tabpanel`,1,`mat-horizontal-stepper-content`,3,`id`,`class`],[3,`ngTemplateOutlet`],[`role`,`tabpanel`,1,`mat-horizontal-stepper-content`,3,`id`],[1,`mat-step`],[1,`mat-vertical-content-container`],[`role`,`region`,1,`mat-vertical-stepper-content`,3,`id`],[1,`mat-vertical-content`],[3,`click`,`keydown`,`tabIndex`,`id`,`index`,`state`,`label`,`selected`,`active`,`optional`,`errorMessage`,`iconOverrides`,`disableRipple`,`color`],[`aria-orientation`,`horizontal`,`role`,`tablist`,1,`mat-horizontal-stepper-header-container`],[1,`mat-stepper-horizontal-line`]],template:function(g,s){if(g&1&&(Su(),Du(0,r,1,0),Du(1,Z,6,1,`div`,3)(2,_,4,1,`div`,4),Bm(3,M,1,26,`ng-template`,null,0,iw)(5,Pn,3,1,`ng-template`,null,1,iw)),g&2){let f;_u(s._isServer?0:-1),Kl(),_u((f=s.orientation)===`horizontal`?1:f===`vertical`?2:-1)}},dependencies:[Jw,wt],styles:[`.mat-stepper-vertical,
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
`],encapsulation:2})})()}return n})();var Dn=(()=>{class n extends xn{static ɵfac=(()=>{let e;return function(a){return(e||(e=ch(n)))(a||n)}})();static ɵdir=Me({type:n,selectors:[[`button`,`matStepperPrevious`,``]],hostAttrs:[1,`mat-stepper-previous`],hostVars:1,hostBindings:function(t,a){t&2&&qm(`type`,a.type)},features:[js]})}return n})();var Rn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Gt({type:n});static ɵinj=pt$1({providers:[kr],imports:[Se,wt,U$]})}return n})();var ut=class n{static ɵfac=function(e){return new(e||n)};static ɵcmp=Ct({type:n,selectors:[[`app-intro`]],decls:2,vars:0,template:function(e,t){e&1&&(Er(0,`p`),$I(1,` In zwei Schritten berechnest du deinen t\xE4glichen Kalorienbedarf und eine passende Verteilung der Makron\xE4hrstoffe.
`),_r())},encapsulation:2})};var Dt=(()=>{class n{_listeners=[];notify(e,t){for(let a of this._listeners)a(e,t)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(t=>e!==t)}}ngOnDestroy(){this._listeners=[]}static ɵfac=function(t){return new(t||n)};static ɵprov=L({token:n,factory:n.ɵfac})}return n})();var Tn=(()=>{class n{labelPosition=`after`;static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){return Ct({type:n,selectors:[[``,`mat-internal-form-field`,``]],hostAttrs:[1,`mdc-form-field`,`mat-internal-form-field`],hostVars:2,hostBindings:function(a,i){a&2&&Wt(`mdc-form-field--align-end`,i.labelPosition===`before`)},inputs:{labelPosition:`labelPosition`},ngContentSelectors:[`*`],decls:1,vars:0,template:function(a,i){a&1&&(Su(),Ir(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})})()}return n})();var ft=class{source;value;constructor(l,e){this.source=l,this.value=e}};var ea={provide:Kt,useExisting:xi(()=>Pe),multi:!0};var Fn=new b(`MatRadioGroup`);var ta=new b(`mat-radio-default-options`,{providedIn:`root`,factory:()=>({color:`accent`,disabledInteractive:!1})});var Pe=(()=>{class n{_changeDetector=h(Cg);_value=null;_name=h(cd).getId(`mat-radio-group-`);_selected=null;_isInitialized=!1;_labelPosition=`after`;_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new me;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e===`before`?`before`:`after`,this._markRadiosForCheck()}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck()}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck()}_disabledInteractive=!1;ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck()})}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(t=>{t.checked=this.value===t.value,t.checked&&(this._selected=t)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new ft(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck())}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck()}static ɵfac=function(t){return new(t||n)};static ɵdir=Me({type:n,selectors:[[`mat-radio-group`]],contentQueries:function(t,a,i){if(t&1&&Ym(i,xe,5),t&2){let r;bI(r=DI())&&(a._radios=r)}},hostAttrs:[`role`,`radiogroup`,1,`mat-mdc-radio-group`],inputs:{color:`color`,name:`name`,labelPosition:`labelPosition`,value:`value`,selected:`selected`,disabled:[2,`disabled`,`disabled`,St],required:[2,`required`,`required`,St],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,St]},outputs:{change:`change`},exportAs:[`matRadioGroup`],features:[pg([ea,{provide:Fn,useExisting:n}])]})}return n})();var xe=(()=>{class n{_elementRef=h(ce);_changeDetector=h(Cg);_focusMonitor=h(id);_radioDispatcher=h(Dt);_defaultOptions=h(ta,{optional:!0});_ngZone=h(F);_renderer=h(xn$1);_uniqueId=h(cd).getId(`mat-radio-`);_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||(this.checked=this.radioGroup.value===e),this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||`after`}set labelPosition(e){this._labelPosition=e}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||`accent`}set color(e){this._color=e}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new me;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=xr();_injector=h(q);constructor(){h($o).load(wy);let e=h(Fn,{optional:!0}),t=h(new yg(`tabindex`),{optional:!0});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,t&&(this.tabIndex=ku(t,0))}focus(e,t){t?this._focusMonitor.focusVia(this._inputElement,t,e):this._inputElement.nativeElement.focus(e)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,t)=>{e!==this.id&&t===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,`click`,this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new ft(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let t=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),t&&this.radioGroup._emitChangeEvent())}}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck())}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault()};_updateTabIndex(){let e=this.radioGroup,t;if(!e||!e.selected||this.disabled?t=this.tabIndex:t=e.selected===this?this.tabIndex:-1,t!==this._previousTabIndex){let a=this._inputElement?.nativeElement;a&&(a.setAttribute(`tabindex`,t+``),this._previousTabIndex=t,jD(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===a&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===a&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`input`],t=[`formField`];return Ct({type:n,selectors:[[`mat-radio-button`]],viewQuery:function(r,o){if(r&1&&Km(e,5)(t,7,ce),r&2){let y;bI(y=DI())&&(o._inputElement=y.first),bI(y=DI())&&(o._rippleTrigger=y.first)}},hostAttrs:[1,`mat-mdc-radio-button`],hostVars:19,hostBindings:function(r,o){r&1&&Zm(`focus`,function(){return o._inputElement.nativeElement.focus()}),r&2&&(Mo(`id`,o.id)(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null),Wt(`mat-primary`,o.color===`primary`)(`mat-accent`,o.color===`accent`)(`mat-warn`,o.color===`warn`)(`mat-mdc-radio-checked`,o.checked)(`mat-mdc-radio-disabled`,o.disabled)(`mat-mdc-radio-disabled-interactive`,o.disabledInteractive)(`_mat-animation-noopable`,o._noopAnimations))},inputs:{id:`id`,name:`name`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],disableRipple:[2,`disableRipple`,`disableRipple`,St],tabIndex:[2,`tabIndex`,`tabIndex`,i=>i==null?0:ku(i)],checked:[2,`checked`,`checked`,St],value:`value`,labelPosition:`labelPosition`,disabled:[2,`disabled`,`disabled`,St],required:[2,`required`,`required`,St],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,St]},outputs:{change:`change`},exportAs:[`matRadioButton`],ngContentSelectors:[`*`],decls:13,vars:17,consts:[[`formField`,``],[`input`,``],[`mat-internal-form-field`,``,3,`labelPosition`,`for`],[1,`mdc-radio`],[1,`mat-mdc-radio-touch-target`],[`type`,`radio`,`aria-invalid`,`false`,1,`mdc-radio__native-control`,3,`change`,`id`,`checked`,`disabled`,`required`],[`aria-hidden`,`true`,1,`mdc-radio__background`],[1,`mdc-radio__outer-circle`],[1,`mdc-radio__inner-circle`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-radio-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-ripple-element`,`mat-radio-persistent-ripple`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(r,o){r&1&&(Su(),Ss(0,`label`,2,0)(2,`span`,3),zm(3,`span`,4),Ss(4,`input`,5,1),Zm(`change`,function(k){return o._onInputInteraction(k)}),Iu(),Ss(6,`span`,6),zm(7,`span`,7)(8,`span`,8),Iu(),Ss(9,`span`,9),zm(10,`span`,10),Iu()(),Ss(11,`span`,11),Ir(12),Iu()()),r&2&&($m(`labelPosition`,o.labelPosition)(`for`,o.inputId),Kl(2),Wt(`mdc-radio--disabled`,o.disabled),Kl(2),$m(`id`,o.inputId)(`checked`,o.checked)(`disabled`,o.disabled&&!o.disabledInteractive)(`required`,o.required),Mo(`name`,o.name)(`value`,o.value)(`aria-label`,o.ariaLabel)(`aria-labelledby`,o.ariaLabelledby)(`aria-describedby`,o.ariaDescribedby)(`aria-disabled`,o.disabled&&o.disabledInteractive?`true`:null),Kl(5),$m(`matRippleTrigger`,o._rippleTrigger.nativeElement)(`matRippleDisabled`,o._isRippleDisabled())(`matRippleCentered`,!0))},dependencies:[g$,Tn],styles:[`.mat-mdc-radio-button {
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
`],encapsulation:2})})()}return n})();var bt=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=Gt({type:n});static ɵinj=pt$1({imports:[xe,U$]})}return n})();var na=(n,l)=>l.value;function aa(n,l){if(n&1&&$I(0),n&2){let e=gI();Mu(` `,e.form.activityLevel().errors()[0].message,` `)}}function ia(n,l){if(n&1&&(Ss(0,`mat-radio-button`,3)(1,`span`,4),$I(2),Iu(),Ss(3,`span`,5),$I(4),Iu()()),n&2){let e=l.$implicit;$m(`value`,e.value),Kl(2),cg(e.label),Kl(2),cg(e.description)}}var Ce=class n{host=h(ce);levels=[{value:1,label:`Bettruhe`,description:`Du liegst fast den ganzen Tag.`},{value:2,label:`Sitzend`,description:`Du sitzt und bewegst dich kaum.`},{value:3,label:`Primär sitzend`,description:`Büroarbeit, kurze Wege, kein Sport.`},{value:4,label:`Zeitweise leicht aktiv`,description:`Büroarbeit mit gelegentlichem Gehen und Stehen.`},{value:5,label:`Leicht aktiv`,description:`Sitzende Arbeit, zwischendurch viel Gehen und Stehen.`},{value:6,label:`Moderat aktiv`,description:`Überwiegend Gehen und Stehen, z. B. im Verkauf.`},{value:7,label:`Überwiegend aktiv`,description:`Körperliche Arbeit, z. B. im Handwerk.`},{value:8,label:`Sehr aktiv`,description:`Schwere körperliche Arbeit oder intensives tägliches Training.`}];form=La(h(Ft).profile,l=>{_s(l.activityLevel,{message:`Bitte wähle dein Aktivitätslevel aus.`})});validate(){this.form.activityLevel().markAsTouched();let l=this.form.activityLevel().invalid();return l&&this.host.nativeElement.querySelector(`input`)?.focus(),!l}reset(){this.form().reset()}static ɵfac=function(e){return new(e||n)};static ɵcmp=Ct({type:n,selectors:[[`app-pal`]],decls:12,vars:2,consts:[[`id`,`pal-label`],[`id`,`pal-error`,`aria-live`,`polite`,1,`field-error`],[`aria-labelledby`,`pal-label`,`aria-describedby`,`pal-error`,1,`levels`,3,`formField`],[3,`value`],[1,`level-label`],[1,`level-description`]],template:function(e,t){e&1&&(Ss(0,`p`,0),$I(1,`Welches Aktivitätslevel trifft auf dich am meisten zu?`),Iu(),Ss(2,`div`,1),Du(3,aa,1,1),Iu(),Ss(4,`mat-radio-group`,2),WE(),aI(5,ia,5,3,`mat-radio-button`,3,na),Iu(),Ss(7,`details`)(8,`summary`),$I(9,`Was ist das Aktivitätslevel?`),Iu(),Ss(10,`p`),$I(11,` Das Aktivitätslevel (engl. Physical Activity Level, PAL) gibt an, wie viel Energie du durch Arbeit und Bewegung über den Grundumsatz hinaus verbrauchst. `),Iu()()),e&2&&(Kl(3),_u(t.form.activityLevel().touched()&&t.form.activityLevel().invalid()?3:-1),Kl(),$m(`formField`,t.form.activityLevel),ZE(),Kl(),cI(t.levels))},dependencies:[xs,bt,Pe,xe],styles:[`.levels[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.25rem;margin-bottom:1rem}.level-label[_ngcontent-%COMP%], .level-description[_ngcontent-%COMP%]{display:block}.level-label[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-large)}.level-description[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}`]})};var ra=(n,l)=>l.name;function oa(n,l){if(n&1&&(Er(0,`tr`)(1,`th`,5),$I(2),Er(3,`div`,4),$I(4),tw(5,`number`),_r()(),Er(6,`td`,6)(7,`strong`),$I(8),tw(9,`number`),_r()()()),n&2){let e=l.$implicit;Kl(2),Mu(` `,e.name,` `),Kl(2),lg(``,e.percent,` % · `,rw(5,4,e.kcal,`1.0-0`),` kcal`),Kl(4),Mu(``,rw(9,7,e.grams,`1.0-0`),` g`)}}function sa(n,l){if(n&1&&(Er(0,`section`,0)(1,`span`),$I(2,`Dein täglicher Energiebedarf`),_r(),Er(3,`strong`,1),$I(4),tw(5,`number`),_r(),Er(6,`span`),$I(7),tw(8,`number`),tw(9,`number`),_r()(),Er(10,`h2`),$I(11,`Makronährstoffe pro Tag`),_r(),Er(12,`table`)(13,`thead`)(14,`tr`)(15,`th`,2),$I(16,`Nährstoff`),_r(),Er(17,`th`,3),$I(18,`Menge`),_r()()(),Er(19,`tbody`),aI(20,oa,10,10,`tr`,null,ra),_r()(),Er(22,`p`,4),$I(23,` Richtwerte für eine ausgewogene Mischkost. Dein tatsächlicher Bedarf kann abweichen. `),_r()),n&2){let e=gI();Kl(4),Mu(``,rw(5,3,l,`1.0-0`),` kcal`),Kl(3),lg(` Grundumsatz `,rw(8,6,e.calculation.rmr(),`1.0-0`),` kcal × Aktivitätsfaktor `,rw(9,9,e.calculation.pal(),`1.1-1`),` `),Kl(13),cI(e.calculation.macros())}}var _t=class n{calculation=h(Cr);static ɵfac=function(e){return new(e||n)};static ɵcmp=Ct({type:n,selectors:[[`app-result`]],decls:1,vars:1,consts:[[`aria-label`,`Täglicher Energiebedarf`,1,`result-card`],[1,`result-value`],[`scope`,`col`],[`scope`,`col`,1,`number`],[1,`note`],[`scope`,`row`],[1,`number`]],template:function(e,t){if(e&1&&Du(0,sa,24,12),e&2){let a;_u((a=t.calculation.total())?0:-1,a)}},dependencies:[tC],encapsulation:2})};var On=(n,l)=>l.value;function la(n,l){if(n&1&&(Ss(0,`mat-radio-button`,3),$I(1),Iu()),n&2){let e=l.$implicit;$m(`value`,e.value),Kl(),cg(e.label)}}function da(n,l){if(n&1&&$I(0),n&2){let e=gI();Mu(` `,e.form.gender().errors()[0].message,` `)}}function ca(n,l){if(n&1&&(Ss(0,`mat-radio-button`,3),$I(1),Iu()),n&2){let e=l.$implicit;$m(`value`,e.value),Kl(),cg(e.label)}}function pa(n,l){if(n&1&&$I(0),n&2){let e=gI();Mu(` `,e.form.ageGroup().errors()[0].message,` `)}}function ma(n,l){n&1&&($I(0,` Dein Grundumsatz: `),Ss(1,`strong`),$I(2),tw(3,`number`),Iu(),$I(4,` pro Tag `)),n&2&&(Kl(2),Mu(``,rw(3,1,l,`1.0-0`),` kcal`))}var Ie=class n{calculation=h(Cr);host=h(ce);genders=[{value:`female`,label:`weiblich`},{value:`male`,label:`männlich`}];ageGroups=[{value:`10-18`,label:`10–18`},{value:`19-30`,label:`19–30`},{value:`31-60`,label:`31–60`},{value:`60+`,label:`über 60`}];form=La(h(Ft).profile,l=>{_s(l.gender,{message:`Bitte wähle dein Geschlecht aus.`}),_s(l.ageGroup,{message:`Bitte wähle deine Altersgruppe aus.`}),Es(l.weight,ur)});validate(){this.form().markAsTouched();let l=[`gender`,`ageGroup`,`weight`].find(e=>this.form[e]().invalid());return this.host.nativeElement.querySelector(`[data-field="${l}"] input`)?.focus(),!l}reset(){this.form().reset()}static ɵfac=function(e){return new(e||n)};static ɵcmp=Ct({type:n,selectors:[[`app-rmr-step`]],decls:33,vars:7,consts:[[`data-field`,`gender`,1,`field`],[`id`,`gender-label`,1,`field-label`],[`aria-labelledby`,`gender-label`,`aria-describedby`,`gender-error`,1,`inline-options`,3,`formField`],[3,`value`],[`id`,`gender-error`,`aria-live`,`polite`,1,`field-error`],[`data-field`,`ageGroup`,1,`field`],[`id`,`age-label`,1,`field-label`],[`aria-labelledby`,`age-label`,`aria-describedby`,`age-error`,1,`inline-options`,3,`formField`],[`id`,`age-error`,`aria-live`,`polite`,1,`field-error`],[`appearance`,`outline`,`data-field`,`weight`,1,`number-field`],[`matInput`,``,`inputmode`,`decimal`,`autocomplete`,`off`,3,`formField`],[`matTextSuffix`,``],[`aria-live`,`polite`,1,`live-result`]],template:function(e,t){if(e&1&&(Ss(0,`div`,0)(1,`span`,1),$I(2,`Geschlecht`),Iu(),Ss(3,`mat-radio-group`,2),WE(),aI(4,la,2,2,`mat-radio-button`,3,On),Iu(),Ss(6,`div`,4),Du(7,da,1,1),Iu()(),Ss(8,`div`,5)(9,`span`,6),$I(10,`Alter in Jahren`),Iu(),Ss(11,`mat-radio-group`,7),WE(),aI(12,ca,2,2,`mat-radio-button`,3,On),Iu(),Ss(14,`div`,8),Du(15,pa,1,1),Iu()(),Ss(16,`mat-form-field`,9)(17,`mat-label`),$I(18,`Gewicht`),Iu(),Ss(19,`input`,10),WE(),Iu(),Ss(20,`span`,11),$I(21,`kg`),Iu(),Ss(22,`mat-hint`),$I(23,`z. B. 72,5`),Iu(),Ss(24,`mat-error`),$I(25),Iu()(),Ss(26,`div`,12),Du(27,ma,5,4),Iu(),Ss(28,`details`)(29,`summary`),$I(30,`Was ist der Grundumsatz?`),Iu(),Ss(31,`p`),$I(32,` Der Grund- oder Ruheumsatz (engl. Resting Metabolic Rate, RMR) ist die Energiemenge, die dein Körper pro Tag bei völliger Ruhe, bei 28 °C und mit leerem Magen zur Aufrechterhaltung seiner Funktionen benötigt. `),Iu()()),e&2){let a;Kl(3),$m(`formField`,t.form.gender),ZE(),Kl(),cI(t.genders),Kl(3),_u(t.form.gender().touched()&&t.form.gender().invalid()?7:-1),Kl(4),$m(`formField`,t.form.ageGroup),ZE(),Kl(),cI(t.ageGroups),Kl(3),_u(t.form.ageGroup().touched()&&t.form.ageGroup().invalid()?15:-1),Kl(4),$m(`formField`,t.form.weight),ZE(),Kl(6),cg(t.form.weight().errors()[0]?.message),Kl(2),_u((a=t.calculation.rmr())?27:-1,a)}},dependencies:[xs,cl,Vr,Rn$1,Tn$1,oo,lo,$l,bt,Pe,xe,tC],encapsulation:2})};function ua(n,l){n&1&&(Yf(),Ss(0,`svg`,10),zm(1,`path`,11),Iu())}var Ln=class n{calculation=h(Cr);profileService=h(Ft);document=h(P);injector=h(q);stepper=Xj.required(Se);rmrStep=Xj.required(Ie);palStep=Xj.required(Ce);submitRmr(l){l.preventDefault(),this.rmrStep().validate()&&this.advance()}submitPal(l){l.preventDefault(),this.palStep().validate()&&this.advance()}advance(){jD(()=>this.stepper().next(),{injector:this.injector})}restart(){this.profileService.clear(`gender`,`ageGroup`,`activityLevel`,`weight`),this.rmrStep().reset(),this.palStep().reset(),this.stepper().reset()}scrollToTop(){this.document.defaultView?.scrollTo({top:0})}static ɵfac=function(e){return new(e||n)};static ɵcmp=Ct({type:n,selectors:[[`app-energy`]],viewQuery:function(e,t){e&1&&Xm(t.stepper,Se,5)(t.rmrStep,Ie,5)(t.palStep,Ce,5),e&2&&EI(3)},decls:26,vars:2,consts:[[`linear`,``,`labelPosition`,`bottom`,`animationDuration`,`250ms`,3,`selectionChange`],[`matStepperIcon`,`edit`],[`label`,`Grundumsatz`,3,`completed`],[`novalidate`,``,3,`submit`],[1,`actions`],[`mat-flat-button`,``,`type`,`submit`],[`label`,`Aktivität`,3,`completed`],[`mat-button`,``,`type`,`button`,`matStepperPrevious`,``],[`label`,`Ergebnis`],[`mat-stroked-button`,``,`type`,`button`,3,`click`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`step-icon`],[`d`,`M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z`]],template:function(e,t){e&1&&(Ss(0,`h1`),$I(1,`Täglicher Energiebedarf`),Iu(),Ss(2,`mat-stepper`,0),Zm(`selectionChange`,function(){return t.scrollToTop()}),Bm(3,ua,2,0,`ng-template`,1),Ss(4,`mat-step`,2)(5,`form`,3),Zm(`submit`,function(i){return t.submitRmr(i)}),zm(6,`app-intro`)(7,`app-rmr-step`),Ss(8,`div`,4)(9,`button`,5),$I(10,`Weiter`),Iu()()()(),Ss(11,`mat-step`,6)(12,`form`,3),Zm(`submit`,function(i){return t.submitPal(i)}),zm(13,`app-pal`),Ss(14,`div`,4)(15,`button`,7),$I(16,`Zurück`),Iu(),Ss(17,`button`,5),$I(18,`Ergebnis anzeigen`),Iu()()()(),Ss(19,`mat-step`,8),zm(20,`app-result`),Ss(21,`div`,4)(22,`button`,7),$I(23,`Zurück`),Iu(),Ss(24,`button`,9),Zm(`click`,function(){return t.restart()}),$I(25,`Neu berechnen`),Iu()()()()),e&2&&(Kl(4),$m(`completed`,t.calculation.rmr()!==null),Kl(7),$m(`completed`,t.calculation.pal()!==null))},dependencies:[ut,F$,Rn,zt,Se,Dn,Nt,Ce,_t,Ie],styles:[`.step-icon[_ngcontent-%COMP%]{width:1rem;height:1rem;fill:currentColor}.actions[_ngcontent-%COMP%]{display:flex;justify-content:space-between;gap:1rem;margin-top:1.5rem}.actions[_ngcontent-%COMP%] > [_ngcontent-%COMP%]:only-child{margin-left:auto}`]})};export{Ln as EnergyComponent};