import{$ as M,$n as xd,An as nn$1,Bn as rp,Bt as Yg,C as Ee,Cn as le,D as Fe,Dn as nS,Dt as WI,En as mu,Et as Vu,Fn as qI,Hn as sw,Ht as ZI,It as Y$1,Jn as uv,Jt as bg,L as Hu,Mn as nw,N as Gu,Nn as op,Nt as Xu,O as Fr,Ot as Wl,Pn as pg,Q as Lr,Sn as kr,St as Ug,Tt as Vs,Un as tS,Vt as Z,Wt as Zw,Xt as cw,Yn as vg,Yt as c8,Zn as vp,_ as Bo,_t as Sd,at as Og,bn as kg,cn as hg,er as yg,et as M8,f as $r,fn as iw,g as At$1,gn as ju,h as Ah,ht as R_,ir as zu,it as O,jt as Xs,k as Ft$1,kt as Wu,lt as Pt$1,nn as fe$1,p as $w,pn as jg,q as Kg,qt as b,rr as zi,rt as Nw,sn as h,st as P$1,t as Vt$1,tn as ew,tr as yp,vt as Sg,w as Eg,wt as Vo,y as CE,yn as k_,z as Hw,zn as ri}from"./main-MTELZJMS.js";import{a as jt$1,o as lt,s as pt,t as Wt$1}from"./chunk-CL9qfo9Z.js";import{D as bd,F as ks,I as kt$1,L as mo,N as kl,O as fo,R as no,S as Vt$2,T as Ze,U as ur,W as xr,b as Ur,c as In,f as On,g as Ps,k as fr,l as Ir,n as As,u as La,v as Tn,w as Xt$1}from"./chunk-B_qk2-xR.js";var Pt=new b(`mat-slide-toggle-default-options`,{providedIn:`root`,factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})});var be=class{source;checked;constructor(t,e){this.source=t,this.checked=e}};var ft=(()=>{class i{_elementRef=h(fe$1);_focusMonitor=h(Sd);_changeDetectorRef=h(Kg);defaults=h(Pt);_injector=h(Y$1);_signalFormField=null;_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new be(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=$r();_focused=!1;name=null;id;labelPosition=`after`;ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new Ee;toggleChange=new Ee;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){h(ri).load(uv);let e=h(new Ug(`tabindex`),{optional:!0}),n=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=n.color||`accent`,this.id=this._uniqueId=h(xd).getId(`mat-mdc-slide-toggle-`),this.hideIcon=n.hideIcon??!1,this.disabledInteractive=n.disabledInteractive??!1,this._labelId=this._uniqueId+`-label`}ngOnInit(){this._signalFormField=this._injector.get(Vt$2,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e===`keyboard`||e===`program`?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new be(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static ɵfac=function(n){return new(n||i)};static ɵcmp=(function(){let e=[`switch`],n=[`*`];function a(r,m){r&1&&(Vs(0,`span`,11),yp(),Vs(1,`svg`,13),hg(2,`path`,14),Hu(),Vs(3,`svg`,15),hg(4,`path`,16),Hu()())}return Ft$1({type:i,selectors:[[`mat-slide-toggle`]],viewQuery:function(m,c){if(m&1&&Eg(e,5),m&2){let b;iw(b=sw())&&(c._switchElement=b.first)}},hostAttrs:[1,`mat-mdc-slide-toggle`],hostVars:15,hostBindings:function(m,c){m&2&&(yg(`id`,c.id),Bo(`tabindex`,null)(`aria-label`,null)(`name`,null)(`aria-labelledby`,null),Gu(c.color?`mat-`+c.color:``),nn$1(`mat-mdc-slide-toggle-focused`,c._focused)(`mat-mdc-slide-toggle-checked`,c.checked)(`mat-slide-toggle-full-width`,c.fullWidth)(`_mat-animation-noopable`,c._noopAnimations))},inputs:{name:`name`,id:`id`,labelPosition:`labelPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],required:[2,`required`,`required`,Pt$1],color:`color`,disabled:[2,`disabled`,`disabled`,Pt$1],fullWidth:[2,`fullWidth`,`fullWidth`,Pt$1],disableRipple:[2,`disableRipple`,`disableRipple`,Pt$1],tabIndex:[2,`tabIndex`,`tabIndex`,r=>r==null?0:Xu(r)],checked:[2,`checked`,`checked`,Pt$1],hideIcon:[2,`hideIcon`,`hideIcon`,Pt$1],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,Pt$1]},outputs:{change:`change`,toggleChange:`toggleChange`},exportAs:[`matSlideToggle`],features:[jg([{provide:Xt$1,useExisting:zi(()=>i),multi:!0},{provide:Ze,useExisting:i,multi:!0}]),Wl],ngContentSelectors:n,decls:14,vars:27,consts:[[`switch`,``],[`mat-internal-form-field`,``,3,`labelPosition`],[`role`,`switch`,`type`,`button`,1,`mdc-switch`,3,`click`,`tabIndex`,`disabled`],[1,`mat-mdc-slide-toggle-touch-target`],[1,`mdc-switch__track`],[1,`mdc-switch__handle-track`],[1,`mdc-switch__handle`],[1,`mdc-switch__shadow`],[1,`mdc-elevation-overlay`],[1,`mdc-switch__ripple`],[`mat-ripple`,``,1,`mat-mdc-slide-toggle-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mdc-switch__icons`],[1,`mdc-label`,3,`click`,`for`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--on`],[`d`,`M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--off`],[`d`,`M20 13H4v-2h16v2z`]],template:function(m,c){if(m&1&&(zu(),Vs(0,`div`,1)(1,`button`,2,0),vg(`click`,function(){return c._handleClick()}),hg(3,`div`,3)(4,`span`,4),Vs(5,`span`,5)(6,`span`,6)(7,`span`,7),hg(8,`span`,8),Hu(),Vs(9,`span`,9),hg(10,`span`,10),Hu(),ju(11,a,5,0,`span`,11),Hu()()(),Vs(12,`label`,12),vg(`click`,function(E){return E.stopPropagation()}),Fr(13),Hu()()),m&2){let b=cw(2);pg(`labelPosition`,c.labelPosition),mu(),nn$1(`mdc-switch--selected`,c.checked)(`mdc-switch--unselected`,!c.checked)(`mdc-switch--checked`,c.checked)(`mdc-switch--disabled`,c.disabled)(`mat-mdc-slide-toggle-disabled-interactive`,c.disabledInteractive),pg(`tabIndex`,c.disabled&&!c.disabledInteractive?-1:c.tabIndex)(`disabled`,c.disabled&&!c.disabledInteractive),Bo(`id`,c.buttonId)(`name`,c.name)(`aria-label`,c.ariaLabel)(`aria-labelledby`,c._getAriaLabelledBy())(`aria-describedby`,c.ariaDescribedby)(`aria-required`,c.required||null)(`aria-checked`,c.checked)(`aria-disabled`,c.disabled&&c.disabledInteractive?`true`:null),mu(9),pg(`matRippleTrigger`,b)(`matRippleDisabled`,c.disableRipple||c.disabled)(`matRippleCentered`,!0),mu(),Vu(c.hideIcon?-1:11),mu(),pg(`for`,c.buttonId),Bo(`id`,c._labelId)}},dependencies:[c8,Wt$1],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--%NS%mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--%NS%mat-slide-toggle-track-height, 32px);
  border-radius: var(--%NS%mat-slide-toggle-track-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--%NS%mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--%NS%mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-track-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-color, var(--%NS%mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--%NS%mat-slide-toggle-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-hover-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-focus-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-track-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--%NS%mat-slide-toggle-selected-track-color, var(--%NS%mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-track-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-track-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--%NS%mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--%NS%mat-slide-toggle-handle-width);
  height: var(--%NS%mat-slide-toggle-handle-height);
  border-radius: var(--%NS%mat-slide-toggle-handle-shape, var(--%NS%mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--%NS%mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--%NS%mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--%NS%selected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-handle-color, var(--%NS%mat-sys-on-primary));
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-handle-color, var(--%NS%mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-handle-color, var(--%NS%mat-sys-surface));
}
.mdc-switch--%NS%unselected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-handle-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--%NS%unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-handle-color, var(--%NS%mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--%NS%mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
  height: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--%NS%unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-selected-icon-color, var(--%NS%mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--%NS%mat-slide-toggle-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-slide-toggle-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-slide-toggle-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-slide-toggle-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-slide-toggle-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-slide-toggle-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--%NS%mat-slide-toggle-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-slide-toggle-full-width {
  width: 100%;
}
.mat-slide-toggle-full-width .mat-internal-form-field {
  width: 100%;
  justify-content: space-between;
}
.mat-slide-toggle-full-width .mat-internal-form-field label {
  margin: 0;
  flex-grow: 1;
  text-align: end;
}
.mat-slide-toggle-full-width .mdc-form-field--align-end label {
  text-align: start;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return i})();function W(i){return Date.parse(`${i}T00:00:00Z`)/864e5}function j(i){return(/* @__PURE__ */ new Date(i*864e5)).toISOString().slice(0,10)}function V(i=/* @__PURE__ */ new Date){return j(Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())/864e5)}function te(i){return/^\d{4}-\d{2}-\d{2}$/.test(i)&&!Number.isNaN(W(i))&&j(W(i))===i&&i>=`1900-01-01`}function _e(i=/* @__PURE__ */ new Date){return[i.getHours(),i.getMinutes()].map(t=>String(t).padStart(2,`0`)).join(`:`)}function xe(i){return/^([01]\d|2[0-3]):[0-5]\d$/.test(i)}function P({date:i,time:t=``}){return`${i} ${t}`.trim()}function ve(i,t){return[...new Map([...i,...t].map(n=>[P(n),n]))].sort(([n],[a])=>n<a?-1:1).map(([,n])=>n)}function Se(i){return i.reduce((t,e)=>t+e,0)/i.length}function wt(i){let t=/* @__PURE__ */ new Map;for(let{date:e,weight:n}of i){let a=t.get(e);a?a.push(n):t.set(e,[n])}return[...t].map(([e,n])=>({date:e,weight:Se(n)}))}var It=7;function kt(i,t=It){let e=wt(i).map(r=>Z(M({},r),{day:W(r.date)})),n=/* @__PURE__ */ new Map,a=0;return e.forEach(({date:r,day:m},c)=>{for(;e[a].day<=m-t;)a++;n.set(r,Se(e.slice(a,c+1).map(({weight:b})=>b)))}),i.map(r=>{let m=W(r.date),[c,b]=(r.time??`00:00`).split(`:`).map(Number);return Z(M({},r),{day:m,position:m+(c*60+b)/1440,average:n.get(r.date)})})}function Dt(i,t){if(t===`month`)return`${i.slice(0,7)}-01`;let e=W(i);return j(e-((e-4)%7+7)%7)}function Ct(i,t){let e=/* @__PURE__ */ new Map;for(let{date:a,weight:r}of wt(i)){let m=Dt(a,t);e.set(m,[...e.get(m)??[],r])}let n=[...e].map(([a,r])=>({start:a,mean:Se(r)}));return n.slice(1).map(({start:a,mean:r},m)=>({start:a,previousStart:n[m].start,mean:r,change:r-n[m].mean}))}function xt(i){return[`Datum;Gewicht (kg)`,...i.map(e=>`${P(e)};${ur(e.weight)}`)].join(`\r
`)+`\r
`}var Ot=/^(?:"([^"]+)"|([^";,\t]+?))\s*[;,\t]\s*"?(\d+(?:[.,]\d+)?)"?\s*(?:[;,\t].*)?$/;var zt=`jan feb mär apr mai jun jul aug sep okt nov dez`.split(` `);function At(i){let[,t=``,e,n]=/^(.+?)(?:[\sT]+(\d{1,2}):(\d{2})(?::\d{2})?)?$/.exec(i.trim())??[],a=e&&`${e.padStart(2,`0`)}:${n}`;if(/^\d{4}-\d{2}-\d{2}$/.test(t))return M({date:t},a&&{time:a});let[,r=``,m=``,c=``]=new RegExp(`^(\\d{1,2})\\.\\s*(\\d{1,2}(?=\\.)|\\p{L}{3,})\\.?\\s*(\\d{4})$`,`u`).exec(t.normalize(`NFC`))??[],b=/^\d/.test(m)?Number(m):zt.indexOf(m.slice(0,3).toLowerCase())+1;return b?M({date:`${c}-${String(b).padStart(2,`0`)}-${r.padStart(2,`0`)}`},a&&{time:a}):null}function St(i,t=V()){let e=i.replace(/^\uFEFF/,``).split(/\r\n|\r|\n/).map(r=>r.trim()).filter(Boolean),n=[],a=0;return e.forEach((r,m)=>{let[,c,b,E=``]=Ot.exec(r)??[],T=At(c??b??``),ne=no(E,ks);T&&te(T.date)&&T.date<=t&&(T.time===void 0||xe(T.time))&&ne!==null?n.push(Z(M({},T),{weight:ne})):(m>0||/^"?\d/.test(r))&&a++}),{entries:ve([],n),skipped:a}}function Ft(i){if(!Array.isArray(i))return[];return ve([],i.filter(n=>typeof n?.date==`string`&&te(n.date)&&typeof n.weight==`number`&&n.weight>=ks.min&&n.weight<=ks.max).map(({date:n,time:a,weight:r})=>typeof a==`string`&&xe(a)?{date:n,time:a,weight:r}:{date:n,weight:r}))}var ye=class i{profile=h(xr).profile;stored=h(kt$1).persisted(`makro.history`,Ft);entries=this.stored.asReadonly();trend=Zw(()=>kt(this.entries()));add(...t){this.replace(ve(this.entries(),t))}remove(t){let e=P(t);this.replace(this.entries().filter(n=>P(n)!==e))}replace(t){let e=this.entries().at(-1),n=t.at(-1);this.stored.set(t),n&&(!e||P(n)!==P(e)||n.weight!==e.weight)&&this.profile.update(a=>Z(M({},a),{weight:ur(n.weight)}))}static ɵfac=function(e){return new(e||i)};static ɵprov=O({token:i,factory:i.ɵfac,providedIn:`root`})};function fe(i,t,e=4){let a=Math.max(t-i,.5)/e,r=10**Math.floor(Math.log10(a)),m=[1,2,5,10].map(T=>T*r).find(T=>T>=a),c=Math.floor(i/m+1e-9),b=Math.max(Math.ceil(t/m-1e-9),c+1),E=Array.from({length:b-c+1},(T,ne)=>Number(((c+ne)*m).toFixed(6)));return{min:E[0],max:E[E.length-1],ticks:E}}var Y=class i{left=40;right=12;width=At$1(640);plotRight=Zw(()=>this.width()-this.right);selected=At$1(null);active=Zw(()=>{let t=this.selected();return t!==null&&t<this.positions().length?t:null});tooltipLeft=Zw(()=>{let e=this.positions()[this.active()??0]??0;return Math.min(Math.max(e,88),Math.max(this.width()-88,88))});constructor(){let t=h(fe$1).nativeElement,e=h(le);CE(()=>{if(typeof ResizeObserver>`u`)return;let n=new ResizeObserver(([a])=>{a.contentRect.width>0&&this.width.set(Math.round(a.contentRect.width))});n.observe(t),e.onDestroy(()=>n.disconnect())})}onPointer(t){let e=t.currentTarget.getBoundingClientRect(),n=t.clientX-e.left,a=this.positions(),r=a.reduce((m,c,b)=>Math.abs(c-n)<Math.abs(a[m]-n)?b:m,0);this.selected.set(a.length?r:null)}onLeave(t){t.pointerType===`mouse`&&this.clear()}onKey(t){let e=this.positions().length-1,n=this.active()??e,a={ArrowLeft:Math.max(n-1,0),ArrowRight:Math.min(n+1,e),Home:0,End:e}[t.key];a!==void 0?(t.preventDefault(),this.selected.set(a)):t.key===`Escape`&&this.clear()}onFocus(){this.active()===null&&this.selected.set(this.positions().length-1)}clear(){this.selected.set(null)}static ɵfac=function(e){return new(e||i)};static ɵdir=Fe({type:i})};var Nt=(i,t)=>t.start;function Rt(i,t){if(i&1&&(yp(),Vo(0,`line`,7),kr(1,`text`,8),Nw(2),Hw(3,`number`),Lr()),i&2){let e=t.$implicit,n=nw();Bo(`x1`,n.left)(`x2`,n.plotRight())(`y1`,n.y(e))(`y2`,n.y(e)),mu(),Bo(`x`,n.left-8)(`y`,n.y(e)+4),mu(),kg(` `,e>0?`+`:``,``,$w(3,8,e,`1.0-2`),` `)}}function $t(i,t){if(i&1&&(yp(),Vo(0,`path`,9)),i&2){let e=t.$implicit,n=t.$index,a=nw();nn$1(`dimmed`,a.active()!==null&&a.active()!==n),Bo(`d`,e.path)}}function Bt(i,t){if(i&1&&(yp(),kr(0,`text`,4),Nw(1),Hw(2,`date`),Lr()),i&2){let e=t.$implicit,n=nw();Bo(`x`,e.x)(`y`,n.height-6),mu(),Wu(` `,$w(2,3,e.start,n.unit()===`week`?`d. MMM`:`MMM yy`),` `)}}function Lt(i,t){if(i&1&&(Nw(0),Hw(1,`date`)),i&2){let e=nw();Wu(` Woche ab `,$w(1,1,e.start,`d. MMM y`),` `)}}function Vt(i,t){if(i&1&&(Nw(0),Hw(1,`date`)),i&2){let e=nw();Wu(` `,$w(1,1,e.start,`MMMM y`),` `)}}function Ht(i,t){if(i&1&&(kr(0,`div`,10)(1,`div`),ju(2,Lt,2,4)(3,Vt,2,4),Lr(),kr(4,`div`)(5,`strong`),Nw(6),Hw(7,`number`),Lr()(),kr(8,`div`),Nw(9),Hw(10,`number`),Lr()()),i&2){let e=t,n=nw();Sg(`left`,n.tooltipLeft(),`px`),mu(2),Vu(n.unit()===`week`?2:3),mu(4),kg(``,e.change>0?`+`:``,``,$w(7,6,e.change,`1.1-1`),` kg`),mu(3),Wu(`im Mittel `,$w(10,9,e.mean,`1.1-1`),` kg`)}}var we=class i extends Y{changes=Yg.required();unit=Yg.required();top=12;bottom=172;height=200;scale=Zw(()=>{let t=this.changes().map(({change:e})=>e);return fe(Math.min(0,...t),Math.max(0,...t),3)});band=Zw(()=>(this.plotRight()-this.left)/Math.max(this.changes().length,1));positions=Zw(()=>this.changes().map((t,e)=>this.left+(e+.5)*this.band()));bars=Zw(()=>{let t=Math.max(Math.min(this.band()-2,24),1),e=this.y(0);return this.changes().map(({start:n,change:a},r)=>{let m=this.positions()[r]-t/2,c=this.y(a),b=Math.min(4,t/2,Math.abs(c-e)),E=c<e?b:-b;return{start:n,path:`M${m},${e}V${c+E}Q${m},${c} ${m+b},${c}H${m+t-b}Q${m+t},${c} ${m+t},${c+E}V${e}Z`}})});labels=Zw(()=>{let t=Math.ceil(56/this.band());return this.changes().map(({start:e},n)=>({start:e,x:this.positions()[n],index:n})).filter(({index:e})=>e%t===0)});activeChange=Zw(()=>{let t=this.active();return t===null?null:this.changes()[t]});y(t){let{min:e,max:n}=this.scale();return this.bottom-(t-e)/(n-e)*(this.bottom-this.top)}static ɵfac=(()=>{let t;return function(n){return(t||(t=Ah(i)))(n||i)}})();static ɵcmp=Ft$1({type:i,selectors:[[`app-change-chart`]],inputs:{changes:[1,`changes`],unit:[1,`unit`]},features:[Xs],decls:11,vars:7,consts:[[`role`,`application`,`tabindex`,`0`,`aria-label`,`Gewichtsveränderung als Diagramm. Mit den Pfeiltasten durch die Zeiträume gehen.`,1,`plot`,3,`pointermove`,`pointerdown`,`pointerleave`,`keydown`,`focus`,`blur`],[`aria-hidden`,`true`],[1,`bar`,`change`,3,`dimmed`],[1,`baseline`],[`text-anchor`,`middle`,1,`tick`],[`aria-live`,`polite`],[1,`tooltip`,3,`left`],[1,`grid`],[`text-anchor`,`end`,1,`tick`],[1,`bar`,`change`],[1,`tooltip`]],template:function(e,n){if(e&1&&(kr(0,`div`,0),bg(`pointermove`,function(r){return n.onPointer(r)})(`pointerdown`,function(r){return n.onPointer(r)})(`pointerleave`,function(r){return n.onLeave(r)})(`keydown`,function(r){return n.onKey(r)})(`focus`,function(){return n.onFocus()})(`blur`,function(){return n.clear()}),yp(),kr(1,`svg`,1),qI(2,Rt,4,11,null,null,WI),qI(4,$t,1,3,`path`,2,Nt),Vo(6,`line`,3),qI(7,Bt,3,6,`text`,4,Nt),Lr()(),vp(),kr(9,`div`,5),ju(10,Ht,11,12,`div`,6),Lr()),e&2){let a;mu(),Bo(`width`,n.width())(`height`,n.height),mu(),ZI(n.scale().ticks),mu(2),ZI(n.bars()),mu(2),Bo(`x1`,n.left)(`x2`,n.plotRight())(`y1`,n.y(0))(`y2`,n.y(0)),mu(),ZI(n.labels()),mu(3),Vu((a=n.activeChange())?10:-1,a)}},dependencies:[tS,nS],styles:[`[_nghost-%COMP%]{position:relative;display:block}.legend[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem 1.25rem;margin-bottom:.5rem;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-medium)}.line[_ngcontent-%COMP%]{display:inline-block;width:1rem;height:.1875rem;margin-right:.5rem;border-radius:.125rem;background:currentColor;vertical-align:middle}.plot[_ngcontent-%COMP%]{position:relative;border-radius:.25rem;cursor:crosshair;touch-action:pan-y}.plot[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%mat-sys-primary);outline-offset:4px}svg[_ngcontent-%COMP%]{max-width:100%;display:block;overflow:visible}.grid[_ngcontent-%COMP%]{stroke:var(--%NS%mat-sys-outline-variant);stroke-width:1;opacity:.6}.baseline[_ngcontent-%COMP%]{stroke:var(--%NS%mat-sys-outline)}.tick[_ngcontent-%COMP%]{fill:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);font-variant-numeric:tabular-nums}.weight[_ngcontent-%COMP%]{color:var(--%NS%chart-1)}.average[_ngcontent-%COMP%]{color:var(--%NS%chart-2)}.change[_ngcontent-%COMP%]{color:var(--%NS%chart-3)}.series[_ngcontent-%COMP%]{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.series.average[_ngcontent-%COMP%]{stroke-width:2.5}.series.muted[_ngcontent-%COMP%]{stroke-width:1.5;opacity:.35}.area[_ngcontent-%COMP%]{fill:currentColor;opacity:.1}.dot[_ngcontent-%COMP%]{fill:currentColor;stroke:var(--%NS%mat-sys-surface-container);stroke-width:2}.dot.small[_ngcontent-%COMP%]{stroke-width:1}.bar[_ngcontent-%COMP%]{fill:currentColor}.bar.dimmed[_ngcontent-%COMP%]{opacity:.45}.crosshair[_ngcontent-%COMP%]{stroke:var(--%NS%mat-sys-on-surface-variant);stroke-width:1}.tooltip[_ngcontent-%COMP%]{position:absolute;top:0;box-sizing:border-box;width:11rem;padding:.5rem .75rem;border-radius:.5rem;background:var(--%NS%mat-sys-surface-container-highest);box-shadow:var(--%NS%mat-sys-level2);font:var(--%NS%mat-sys-body-small);pointer-events:none;transform:translate(-50%)}.tooltip[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small)}.tooltip[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{white-space:nowrap}`]})};var Gt=(i,t)=>t.date;function Wt(i,t){return this.entryKey(t)}function jt(i,t){i&1&&(kr(0,`span`),Vo(1,`span`,8),Nw(2,`7-Tage-Durchschnitt`),Lr())}function qt(i,t){if(i&1&&(yp(),Vo(0,`line`,9),kr(1,`text`,10),Nw(2),Hw(3,`number`),Lr()),i&2){let e=t.$implicit,n=nw();Bo(`x1`,n.left)(`x2`,n.plotRight())(`y1`,n.y(e))(`y2`,n.y(e)),mu(),Bo(`x`,n.left-8)(`y`,n.y(e)+4),mu(),Wu(` `,$w(3,7,e,`1.0-1`),` `)}}function Xt(i,t){if(i&1&&(yp(),kr(0,`text`,4),Nw(1),Hw(2,`date`),Lr()),i&2){let e=t.$implicit,n=nw();Bo(`text-anchor`,e.anchor)(`x`,e.x)(`y`,n.height-6),mu(),Wu(` `,$w(2,4,e.date,n.dateFormat()),` `)}}function Ut(i,t){if(i&1&&(yp(),Vo(0,`path`)(1,`path`,11)),i&2){let e=nw();Gu(`area `+(e.showAverage()?`average`:`weight`)),Bo(`d`,e.areaPath()),mu(),nn$1(`muted`,e.showAverage()),Bo(`d`,e.weightPath())}}function Kt(i,t){if(i&1&&(yp(),Vo(0,`circle`,13)),i&2){let e=t.$implicit,n=t.$index,a=nw(2);nn$1(`small`,a.showAverage()),Bo(`r`,a.showAverage()?3:4)(`cx`,a.positions()[n])(`cy`,a.y(e.weight))}}function Zt(i,t){if(i&1&&qI(0,Kt,1,5,`circle`,12,Wt,!0),i&2){let e=nw();ZI(e.points())}}function Qt(i,t){if(i&1&&(yp(),Vo(0,`path`,5)),i&2){let e=nw();Bo(`d`,e.averagePath())}}function Yt(i,t){if(i&1&&(yp(),Vo(0,`circle`,16)),i&2){let e=nw(),n=nw();Bo(`cx`,e.x)(`cy`,n.y(e.average))}}function Jt(i,t){if(i&1&&(yp(),Vo(0,`line`,14)(1,`circle`,15),ju(2,Yt,1,2,`circle`,16)),i&2){let e=t,n=nw();Bo(`x1`,e.x)(`x2`,e.x)(`y1`,n.top)(`y2`,n.bottom),mu(),Bo(`cx`,e.x)(`cy`,n.y(e.weight)),mu(),Vu(n.showAverage()?2:-1)}}function en(i,t){if(i&1&&(kr(0,`div`),Vo(1,`span`,8),kr(2,`strong`),Nw(3),Hw(4,`number`),Lr(),Nw(5,` Durchschnitt `),Lr()),i&2){let e=nw();mu(3),Wu(``,$w(4,1,e.average,`1.1-1`),` kg`)}}function tn(i,t){if(i&1&&(kr(0,`div`,17)(1,`div`),Nw(2),Hw(3,`date`),Lr(),kr(4,`div`),Vo(5,`span`,1),kr(6,`strong`),Nw(7),Hw(8,`number`),Lr(),Nw(9,` Gewicht `),Lr(),ju(10,en,6,4,`div`),Lr()),i&2){let e=t,n=nw();Sg(`left`,n.tooltipLeft(),`px`),mu(2),kg(``,$w(3,6,e.date,`EE, d. MMM y`),``,e.time?`, `+e.time:``),mu(5),Wu(``,$w(8,9,e.weight,`1.1-2`),` kg`),mu(3),Vu(n.showAverage()?10:-1)}}var ke=class i extends Y{points=Yg.required();showAverage=Yg(!0);entryKey=P;top=12;bottom=232;height=260;scale=Zw(()=>{let t=this.points().flatMap(({weight:e,average:n})=>this.showAverage()?[e,n]:[e]);return fe(Math.min(...t),Math.max(...t))});positions=Zw(()=>{let t=this.points(),e=t[0]?.position??0,n=(t.at(-1)?.position??0)-e,a=this.plotRight()-this.left;return t.map(({position:r})=>this.left+(n?(r-e)/n:.5)*a)});activePoint=Zw(()=>{let t=this.active();return t===null?null:Z(M({},this.points()[t]),{x:this.positions()[t]})});weightPath=Zw(()=>this.line(this.points().map(({weight:t})=>t)));averagePath=Zw(()=>this.line(this.points().map(({average:t})=>t)));areaPath=Zw(()=>{let t=this.positions();return`${this.showAverage()?this.averagePath():this.weightPath()}L${t.at(-1)},${this.bottom}L${t[0]},${this.bottom}Z`});showDots=Zw(()=>this.points().length*9<=this.plotRight()-this.left);dateTicks=Zw(()=>{let t=this.points(),e=t[0],n=t[t.length-1],a=this.plotRight()-this.left;if(e.day===n.day)return[{date:e.date,x:this.left+a/2,anchor:`middle`}];let r=Math.min(n.day-e.day,this.width()<480?2:4);return Array.from({length:r+1},(m,c)=>{let b=c/r,E=e.position+b*(n.position-e.position);return{date:j(Math.floor(E+1e-6)),x:this.left+b*a,anchor:c===0?`start`:c===r?`end`:`middle`}})});dateFormat=Zw(()=>{let t=this.points();return t[t.length-1].day-t[0].day>300?`MMM yy`:`d. MMM`});y(t){let{min:e,max:n}=this.scale();return this.bottom-(t-e)/(n-e)*(this.bottom-this.top)}line(t){let e=this.positions();return t.map((n,a)=>`${a?`L`:`M`}${e[a].toFixed(1)},${this.y(n).toFixed(1)}`).join(``)}static ɵfac=(()=>{let t;return function(n){return(t||(t=Ah(i)))(n||i)}})();static ɵcmp=Ft$1({type:i,selectors:[[`app-trend-chart`]],inputs:{points:[1,`points`],showAverage:[1,`showAverage`]},features:[Xs],decls:17,vars:8,consts:[[`aria-hidden`,`true`,1,`legend`],[1,`line`,`weight`],[`role`,`application`,`tabindex`,`0`,`aria-label`,`Gewichtsverlauf als Diagramm. Mit den Pfeiltasten durch die Einträge gehen.`,1,`plot`,3,`pointermove`,`pointerdown`,`pointerleave`,`keydown`,`focus`,`blur`],[`aria-hidden`,`true`],[1,`tick`],[1,`series`,`average`],[`aria-live`,`polite`],[1,`tooltip`,3,`left`],[1,`line`,`average`],[1,`grid`],[`text-anchor`,`end`,1,`tick`],[1,`series`,`weight`],[1,`dot`,`weight`,3,`small`],[1,`dot`,`weight`],[1,`crosshair`],[`r`,`5`,1,`dot`,`weight`],[`r`,`5`,1,`dot`,`average`],[1,`tooltip`]],template:function(e,n){if(e&1&&(kr(0,`div`,0)(1,`span`),Vo(2,`span`,1),Nw(3,`Gewicht`),Lr(),ju(4,jt,3,0,`span`),Lr(),kr(5,`div`,2),bg(`pointermove`,function(r){return n.onPointer(r)})(`pointerdown`,function(r){return n.onPointer(r)})(`pointerleave`,function(r){return n.onLeave(r)})(`keydown`,function(r){return n.onKey(r)})(`focus`,function(){return n.onFocus()})(`blur`,function(){return n.clear()}),yp(),kr(6,`svg`,3),qI(7,qt,4,10,null,null,WI),qI(9,Xt,3,7,`text`,4,Gt),ju(11,Ut,2,6),ju(12,Zt,2,0),ju(13,Qt,1,1,`path`,5),ju(14,Jt,3,7),Lr()(),vp(),kr(15,`div`,6),ju(16,tn,11,12,`div`,7),Lr()),e&2){let a,r;mu(4),Vu(n.showAverage()?4:-1),mu(2),Bo(`width`,n.width())(`height`,n.height),mu(),ZI(n.scale().ticks),mu(2),ZI(n.dateTicks()),mu(2),Vu(n.points().length>1?11:-1),mu(),Vu(n.showDots()?12:-1),mu(),Vu(n.showAverage()&&n.points().length>1?13:-1),mu(),Vu((a=n.activePoint())?14:-1,a),mu(2),Vu((r=n.activePoint())?16:-1,r)}},dependencies:[tS,nS],styles:[`[_nghost-%COMP%]{position:relative;display:block}.legend[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem 1.25rem;margin-bottom:.5rem;color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-medium)}.line[_ngcontent-%COMP%]{display:inline-block;width:1rem;height:.1875rem;margin-right:.5rem;border-radius:.125rem;background:currentColor;vertical-align:middle}.plot[_ngcontent-%COMP%]{position:relative;border-radius:.25rem;cursor:crosshair;touch-action:pan-y}.plot[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%mat-sys-primary);outline-offset:4px}svg[_ngcontent-%COMP%]{max-width:100%;display:block;overflow:visible}.grid[_ngcontent-%COMP%]{stroke:var(--%NS%mat-sys-outline-variant);stroke-width:1;opacity:.6}.baseline[_ngcontent-%COMP%]{stroke:var(--%NS%mat-sys-outline)}.tick[_ngcontent-%COMP%]{fill:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);font-variant-numeric:tabular-nums}.weight[_ngcontent-%COMP%]{color:var(--%NS%chart-1)}.average[_ngcontent-%COMP%]{color:var(--%NS%chart-2)}.change[_ngcontent-%COMP%]{color:var(--%NS%chart-3)}.series[_ngcontent-%COMP%]{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.series.average[_ngcontent-%COMP%]{stroke-width:2.5}.series.muted[_ngcontent-%COMP%]{stroke-width:1.5;opacity:.35}.area[_ngcontent-%COMP%]{fill:currentColor;opacity:.1}.dot[_ngcontent-%COMP%]{fill:currentColor;stroke:var(--%NS%mat-sys-surface-container);stroke-width:2}.dot.small[_ngcontent-%COMP%]{stroke-width:1}.bar[_ngcontent-%COMP%]{fill:currentColor}.bar.dimmed[_ngcontent-%COMP%]{opacity:.45}.crosshair[_ngcontent-%COMP%]{stroke:var(--%NS%mat-sys-on-surface-variant);stroke-width:1}.tooltip[_ngcontent-%COMP%]{position:absolute;top:0;box-sizing:border-box;width:11rem;padding:.5rem .75rem;border-radius:.5rem;background:var(--%NS%mat-sys-surface-container-highest);box-shadow:var(--%NS%mat-sys-level2);font:var(--%NS%mat-sys-body-small);pointer-events:none;transform:translate(-50%)}.tooltip[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small)}.tooltip[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{white-space:nowrap}`]})};var nn=(i,t)=>t.days;function an(i,t){return this.entryKey(t)}var rn=(i,t)=>t.start;function on(i,t){i&1&&(Vs(0,`mat-hint`),Nw(1),Hw(2,`number`),Hu()),i&2&&(mu(),Wu(`ersetzt `,$w(2,1,t.weight,`1.1-2`),` kg`))}function sn(i,t){i&1&&(Vs(0,`mat-hint`),Nw(1,`z. B. 72,5`),Hu())}function dn(i,t){i&1&&(Vs(0,`p`,8),Nw(1,` Dein Browser konnte die Daten nicht speichern. Exportiere sie, bevor du die App schließt. `),Hu())}function ln(i,t){i&1&&(Vs(0,`section`,9),yp(),Vs(1,`svg`,15),hg(2,`path`,16),Hu(),vp(),Vs(3,`p`),Nw(4,` Trage dein Gewicht ein, am besten morgens und mehrmals pro Woche. Hier siehst du dann deinen Trend. Der neueste Eintrag gilt automatisch auch für Energiebedarf und BMI. `),Hu()())}function cn(i,t){if(i&1&&(Vs(0,`mat-button-toggle`,19),Nw(1),Hu()),i&2){let e=t.$implicit;pg(`value`,e.days),mu(),Og(e.label)}}function mn(i,t){if(i&1&&(Vs(0,`dd`),Nw(1),Hw(2,`number`),Hu()),i&2){let e=nw();mu(),kg(``,e.change>0?`+`:``,``,$w(2,2,e.change,`1.1-1`),` kg`)}}function hn(i,t){i&1&&(Vs(0,`dd`),Nw(1,`–`),Hu())}function gn(i,t){if(i&1&&(Vs(0,`tr`)(1,`th`,31),Nw(2),Hw(3,`date`),Hu(),Vs(4,`td`,32),Nw(5),Hw(6,`number`),Hu(),Vs(7,`td`,32),Nw(8),Hw(9,`number`),Hu()()),i&2){let e=t.$implicit,n=nw(4);mu(2),Wu(` `,$w(3,4,e.start,n.unit()===`week`?`d. MMM y`:`MMMM y`),` `),mu(3),Wu(``,$w(6,7,e.mean,`1.1-1`),` kg`),mu(3),kg(` `,e.change>0?`+`:``,``,$w(9,10,e.change,`1.1-1`),` kg `)}}function pn(i,t){if(i&1&&(Vs(0,`section`,25)(1,`h2`,29),Nw(2),Hu(),hg(3,`app-change-chart`,30),Vs(4,`details`)(5,`summary`),Nw(6,`Als Tabelle anzeigen`),Hu(),Vs(7,`table`)(8,`thead`)(9,`tr`)(10,`th`,26),Nw(11),Hu(),Vs(12,`th`,27),Nw(13,`Mittel`),Hu(),Vs(14,`th`,27),Nw(15,`Veränderung`),Hu()()(),Vs(16,`tbody`),qI(17,gn,10,13,`tr`,null,rn),Hu()()()()),i&2){let e=nw(3);mu(2),Wu(`Veränderung pro `,e.unit()===`week`?`Woche`:`Monat`,` in kg`),mu(),pg(`changes`,e.changes())(`unit`,e.unit()),mu(8),Og(e.unit()===`week`?`Woche ab`:`Monat`),mu(6),ZI(e.changes().toReversed())}}function un(i,t){if(i&1&&(Vs(0,`span`,33),Nw(1),Hu()),i&2){let e=nw().$implicit;mu(),Og(e.time)}}function bn(i,t){if(i&1){let e=ew();Vs(0,`tr`)(1,`th`,31),Nw(2),Hw(3,`date`),ju(4,un,2,1,`span`,33),Hu(),Vs(5,`td`,32),Nw(6),Hw(7,`number`),Hu(),Vs(8,`td`,32),Nw(9),Hw(10,`number`),Hu(),Vs(11,`td`,34)(12,`button`,35),Hw(13,`date`),vg(`click`,function(){let a=rp(e).$implicit,r=nw(3);return op(r.remove(a))}),yp(),Vs(14,`svg`,36),hg(15,`path`,37),Hu()()()()}if(i&2){let e=t.$implicit;mu(2),Wu(` `,$w(3,5,e.date,`d. MMM y`),` `),mu(2),Vu(e.time?4:-1),mu(2),Wu(``,$w(7,8,e.weight,`1.1-2`),` kg`),mu(3),Wu(``,$w(10,11,e.average,`1.1-1`),` kg`),mu(3),Bo(`aria-label`,`Eintrag vom `+$w(13,14,e.date,`d. MMMM y`)+(e.time?`, `+e.time+` Uhr,`:``)+` löschen`)}}function _n(i,t){if(i&1){let e=ew();Vs(0,`button`,38),vg(`click`,function(){rp(e);let a=nw(3);return op(a.showAll.set(!0))}),Nw(1),Hu()}if(i&2){let e=nw(3);mu(),Wu(` Alle `,e.points().length,` Einträge anzeigen `)}}function vn(i,t){if(i&1&&(Vs(0,`dl`,21)(1,`div`)(2,`dt`),Nw(3),Hu(),Vs(4,`dd`),Nw(5),Hw(6,`number`),Hu(),Vs(7,`dd`,10),Nw(8),Hw(9,`date`),Hu()(),Vs(10,`div`)(11,`dt`),Nw(12,`Veränderung`),Hu(),ju(13,mn,3,5,`dd`)(14,hn,2,0,`dd`),Vs(15,`dd`,10),Nw(16),Hw(17,`date`),Hu()(),Vs(18,`div`)(19,`dt`),Nw(20,`Spanne`),Hu(),Vs(21,`dd`),Nw(22),Hw(23,`number`),Hw(24,`number`),Hu(),Vs(25,`dd`,10),Nw(26,`kg, einzelne Messungen`),Hu()()(),Vs(27,`section`,22)(28,`h2`,23),Nw(29,`Verlauf in kg`),Hu(),hg(30,`app-trend-chart`,24),Hu(),ju(31,pn,19,4,`section`,25),Vs(32,`h2`),Nw(33,`Einträge`),Hu(),Vs(34,`table`)(35,`thead`)(36,`tr`)(37,`th`,26),Nw(38,`Datum`),Hu(),Vs(39,`th`,27),Nw(40,`Gewicht`),Hu(),Vs(41,`th`,27),Nw(42,`7-Tage-Ø`),Hu(),Vs(43,`th`,26),Nw(44,`Löschen`),Hu()()(),Vs(45,`tbody`),qI(46,bn,16,17,`tr`,null,an,!0),Hu()(),ju(48,_n,2,1,`button`,28)),i&2){let e=t,n=nw(2);mu(3),Og(n.showAverage()?`Aktuell (Durchschnitt)`:`Aktuell`),mu(2),Wu(``,$w(6,11,e.current,`1.1-1`),` kg`),mu(3),Wu(`Stand `,$w(9,14,e.latest.date,`d. MMM y`)),mu(5),Vu(e.change!==null?13:14),mu(3),Wu(`seit `,$w(17,17,n.points()[0].date,`d. MMM y`)),mu(6),kg(``,$w(23,20,e.min,`1.1-1`),` – `,$w(24,23,e.max,`1.1-1`)),mu(8),pg(`points`,n.points())(`showAverage`,n.showAverage()),mu(),Vu(n.changes().length?31:-1),mu(15),ZI(n.rows()),mu(2),Vu(n.points().length>n.rows().length?48:-1)}}function yn(i,t){i&1&&(Vs(0,`p`,9),Nw(1,`In diesem Zeitraum gibt es keine Einträge.`),Hu())}function fn(i,t){if(i&1){let e=ew();Vs(0,`div`,17)(1,`mat-button-toggle-group`,18),vg(`change`,function(a){rp(e);let r=nw();return op(r.range.set(a.value))}),qI(2,cn,2,2,`mat-button-toggle`,19,nn),Hu(),Vs(4,`mat-slide-toggle`,20),vg(`change`,function(a){rp(e);let r=nw();return op(r.showAverage.set(a.checked))}),Nw(5,`7-Tage-Durchschnitt`),Hu()(),ju(6,vn,49,26)(7,yn,2,0,`p`,9)}if(i&2){let e,n=nw();mu(),pg(`value`,n.range()),mu(),ZI(n.ranges),mu(2),pg(`checked`,n.showAverage()),mu(2),Vu((e=n.summary())?6:7,e)}}var Et=24;var wn=10;var Tt=class i{history=h(ye);storage=h(kt$1);snackBar=h(Vt$1);document=h(P$1);currentDay=At$1(V());entryKey=P;suggested={date:V(),time:_e()};draft=At$1(Z(M({},this.suggested),{weight:``}));form=La(this.draft,t=>{In(t.date,({value:e})=>te(e())?e()>this.currentDay()?{kind:`date`,message:`Das Datum liegt in der Zukunft.`}:null:{kind:`date`,message:`Bitte gib ein Datum an.`}),Ps(t.weight,ks)});existing=Zw(()=>this.history.entries().find(t=>P(t)===P(this.draft())));ranges=[{days:30,label:`30 Tage`},{days:90,label:`90 Tage`},{days:365,label:`1 Jahr`},{days:0,label:`Alle`}];range=At$1(90);showAverage=At$1(!0);showAll=At$1(!1);from=Zw(()=>this.range()?j(W(this.currentDay())-this.range()+1):``);points=Zw(()=>this.history.trend().filter(({date:t})=>t>=this.from()));rows=Zw(()=>{let t=this.points().toReversed();return this.showAll()?t:t.slice(0,wn)});summary=Zw(()=>{let t=this.points(),e=t.at(-1);if(!e)return null;let n=r=>this.showAverage()?r.average:r.weight,a=t.map(({weight:r})=>r);return{latest:e,current:n(e),change:t.length>1?n(e)-n(t[0]):null,min:Math.min(...a),max:Math.max(...a)}});unit=Zw(()=>{let t=this.points();return(t.length?t[t.length-1].day-t[0].day:0)>Et*7?`month`:`week`});changes=Zw(()=>Ct(this.history.entries(),this.unit()).filter(({start:t})=>t>=this.from()).slice(-Et));constructor(){let t=()=>{this.currentDay.set(V());let{date:e,time:n}=this.draft();e===this.suggested.date&&n===this.suggested.time&&(this.suggested={date:V(),time:_e()},this.draft.update(a=>M(M({},a),this.suggested)))};this.document.addEventListener(`visibilitychange`,t),h(le).onDestroy(()=>this.document.removeEventListener(`visibilitychange`,t))}save(t){t.preventDefault(),this.form().markAsTouched();let{date:e,time:n,weight:a}=this.draft(),r=fr(a);this.form().invalid()||r===null||(this.history.add(Z(M({date:e},n&&{time:n}),{weight:r})),this.suggested={date:V(),time:_e()},this.draft.set(Z(M({},this.suggested),{weight:``})),this.form().reset(),this.snackBar.open(`Gewicht gespeichert.`,void 0,{duration:3e3}))}remove(t){this.withUndo(`Eintrag gelöscht.`,()=>this.history.remove(t))}download(){let t=new Blob([`﻿`,xt(this.history.entries())],{type:`text/csv`}),e=URL.createObjectURL(t),n=this.document.createElement(`a`);n.href=e,n.download=`gewichtsverlauf-${V()}.csv`,n.click(),setTimeout(()=>URL.revokeObjectURL(e),1e4)}async upload(t){let e=t.target,n=e.files?.[0];if(!n)return;let{entries:a,skipped:r}=St(await n.text());if(e.value=``,!a.length){this.snackBar.open(`In der Datei wurden keine Einträge gefunden.`,`OK`,{duration:8e3});return}let m=r?`, ${r} Zeilen \xFCbersprungen`:``;this.withUndo(`${a.length} Eintr\xE4ge importiert${m}.`,()=>this.history.add(...a))}withUndo(t,e){let n=this.history.entries();e(),this.snackBar.open(t,`Rückgängig`,{duration:8e3}).onAction().subscribe(()=>this.history.replace(n))}static ɵfac=function(e){return new(e||i)};static ɵcmp=Ft$1({type:i,selectors:[[`app-history`]],decls:41,vars:9,consts:[[`file`,``],[`novalidate`,``,1,`entry`,3,`submit`],[`appearance`,`outline`],[`matInput`,``,`type`,`date`,3,`formField`],[`matInput`,``,`type`,`time`,3,`formField`],[`matInput`,``,`inputmode`,`decimal`,`autocomplete`,`off`,3,`formField`],[`matTextSuffix`,``],[`mat-flat-button`,``,`type`,`submit`],[`role`,`alert`,1,`field-error`],[1,`empty`],[1,`note`],[1,`backup`],[`mat-stroked-button`,``,`type`,`button`,3,`click`,`disabled`],[`mat-stroked-button`,``,`type`,`button`,3,`click`],[`hidden`,``,`type`,`file`,`accept`,`.csv,text/csv,text/plain`,`aria-label`,`CSV-Datei auswählen`,3,`change`],[`viewBox`,`0 0 120 48`,`aria-hidden`,`true`],[`d`,`M4 12 24 18 44 14 64 28 84 26 116 38`],[1,`filters`],[`aria-label`,`Zeitraum`,`hideSingleSelectionIndicator`,``,3,`change`,`value`],[3,`value`],[3,`change`,`checked`],[1,`tiles`],[`aria-labelledby`,`trend-title`,1,`chart`],[`id`,`trend-title`],[3,`points`,`showAverage`],[`aria-labelledby`,`change-title`,1,`chart`],[`scope`,`col`],[`scope`,`col`,1,`number`],[`mat-button`,``,`type`,`button`],[`id`,`change-title`],[3,`changes`,`unit`],[`scope`,`row`],[1,`number`],[1,`time`],[1,`delete`],[`mat-icon-button`,``,`type`,`button`,3,`click`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`],[`d`,`M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6zM8 9h8v10H8zm7.5-5-1-1h-5l-1 1H5v2h14V4z`],[`mat-button`,``,`type`,`button`,3,`click`]],template:function(e,n){if(e&1){let a=ew();Vs(0,`h1`),Nw(1,`Gewichtsverlauf`),Hu(),Vs(2,`form`,1),vg(`submit`,function(m){return n.save(m)}),Vs(3,`mat-form-field`,2)(4,`mat-label`),Nw(5,`Datum`),Hu(),Vs(6,`input`,3),R_(),Hu(),Vs(7,`mat-error`),Nw(8),Hu()(),Vs(9,`mat-form-field`,2)(10,`mat-label`),Nw(11,`Uhrzeit`),Hu(),Vs(12,`input`,4),R_(),Hu(),Vs(13,`mat-hint`),Nw(14,`optional`),Hu()(),Vs(15,`mat-form-field`,2)(16,`mat-label`),Nw(17,`Gewicht`),Hu(),Vs(18,`input`,5),R_(),Hu(),Vs(19,`span`,6),Nw(20,`kg`),Hu(),ju(21,on,3,4,`mat-hint`)(22,sn,2,0,`mat-hint`),Vs(23,`mat-error`),Nw(24),Hu()(),Vs(25,`button`,7),Nw(26,`Speichern`),Hu()(),ju(27,dn,2,0,`p`,8),ju(28,ln,5,0,`section`,9)(29,fn,8,3),Vs(30,`h2`),Nw(31,`Sicherung`),Hu(),Vs(32,`p`,10),Nw(33,` Dein Verlauf liegt nur in diesem Browser. Exportiere ihn ab und zu, damit er nicht verloren geht, wenn Browserdaten gel\xF6scht werden oder du das Ger\xE4t wechselst.
`),Hu(),Vs(34,`div`,11)(35,`button`,12),vg(`click`,function(){return n.download()}),Nw(36,` Als CSV exportieren `),Hu(),Vs(37,`button`,13),vg(`click`,function(){rp(a);let m=cw(40);return op(m.click())}),Nw(38,`CSV importieren`),Hu(),Vs(39,`input`,14,0),vg(`change`,function(m){return n.upload(m)}),Hu()()}if(e&2){let a;mu(6),pg(`formField`,n.form.date),k_(),mu(2),Og(n.form.date().errors()[0]?.message),mu(4),pg(`formField`,n.form.time),k_(),mu(6),pg(`formField`,n.form.weight),k_(),mu(3),Vu((a=n.existing())?21:22,a),mu(3),Og(n.form.weight().errors()[0]?.message),mu(3),Vu(n.storage.writeFailed()?27:-1),mu(),Vu(n.history.entries().length===0?28:29),mu(7),pg(`disabled`,n.history.entries().length===0)}},dependencies:[we,As,M8,jt$1,pt,lt,kl,Ir,Tn,On,mo,fo,Ur,bd,ft,ke,tS,nS],styles:[`.entry[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(9rem,1fr));align-items:start;gap:.5rem 1rem}.entry[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{height:3.5rem}.filters[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;margin:1.5rem 0 1rem}.tiles[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;margin:0 0 .75rem}.tiles[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{box-sizing:border-box;flex:1 1 9rem;padding:1rem;border-radius:var(--%NS%mat-sys-corner-large);background:var(--%NS%mat-sys-surface-container)}.tiles[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-label-large)}.tiles[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:.25rem 0 0;font:var(--%NS%mat-sys-title-large)}.tiles[_ngcontent-%COMP%]   dd.note[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small)}.chart[_ngcontent-%COMP%]{margin-bottom:.75rem;padding:1rem;border-radius:var(--%NS%mat-sys-corner-large);background:var(--%NS%mat-sys-surface-container)}.chart[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0 0 .75rem;font:var(--%NS%mat-sys-title-medium)}.chart[_ngcontent-%COMP%]   details[_ngcontent-%COMP%]{margin-top:.5rem}.empty[_ngcontent-%COMP%]{margin:1.5rem 0;padding:1.5rem;border-radius:var(--%NS%mat-sys-corner-large);background:var(--%NS%mat-sys-surface-container);text-align:center}.empty[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{width:10rem;fill:none;stroke:var(--%NS%chart-2);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin-bottom:0}.time[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font-weight:400;white-space:nowrap}.delete[_ngcontent-%COMP%]{width:3rem;padding:0;text-align:right}.delete[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{width:1.5rem;height:1.5rem;fill:var(--%NS%mat-sys-on-surface-variant)}.backup[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem}`]})};export{Tt as HistoryComponent};