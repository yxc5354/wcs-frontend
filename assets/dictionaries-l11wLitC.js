import{O as ue,ay as a,Q as ge,aA as m,ad as S,aB as B,P as _,d as Ce,S as q,a0 as j,o as P,c as H,a1 as x,T as y,e as be,l as ve,bQ as fe,ae as K,U as pe,Y as me,af as ke,k as D,x as p,Z as Se,ag as h,aH as xe,bR as Q,ai as ye,a6 as Ie,az as ze,p as Pe,bS as Te,g as Be}from"./index-2z6Sapqk.js";import{W as _e,a as He,L as $e,D as Oe,T as Me}from"./dictionaries-4ryrr2VE.js";var Re={closeIconSizeTiny:"12px",closeIconSizeSmall:"12px",closeIconSizeMedium:"14px",closeIconSizeLarge:"14px",closeSizeTiny:"16px",closeSizeSmall:"16px",closeSizeMedium:"18px",closeSizeLarge:"18px",padding:"0 7px",closeMargin:"0 0 0 4px"};function Ee(e){const{textColor2:u,primaryColorHover:C,primaryColorPressed:v,primaryColor:c,infoColor:n,successColor:t,warningColor:s,errorColor:i,baseColor:b,borderColor:I,opacityDisabled:k,tagColor:z,closeIconColor:l,closeIconColorHover:r,closeIconColorPressed:o,borderRadiusSmall:d,fontSizeMini:f,fontSizeTiny:g,fontSizeSmall:$,fontSizeMedium:O,heightMini:M,heightTiny:R,heightSmall:E,heightMedium:w,closeColorHover:W,closeColorPressed:A,buttonColor2Hover:U,buttonColor2Pressed:N,fontWeightStrong:F}=e;return{...Re,closeBorderRadius:d,heightTiny:M,heightSmall:R,heightMedium:E,heightLarge:w,borderRadius:d,opacityDisabled:k,fontSizeTiny:f,fontSizeSmall:g,fontSizeMedium:$,fontSizeLarge:O,fontWeightStrong:F,textColorCheckable:u,textColorHoverCheckable:u,textColorPressedCheckable:u,textColorChecked:b,colorCheckable:"#0000",colorHoverCheckable:U,colorPressedCheckable:N,colorChecked:c,colorCheckedHover:C,colorCheckedPressed:v,border:`1px solid ${I}`,textColor:u,color:z,colorBordered:"rgb(250, 250, 252)",closeIconColor:l,closeIconColorHover:r,closeIconColorPressed:o,closeColorHover:W,closeColorPressed:A,borderPrimary:`1px solid ${a(c,{alpha:.3})}`,textColorPrimary:c,colorPrimary:a(c,{alpha:.12}),colorBorderedPrimary:a(c,{alpha:.1}),closeIconColorPrimary:c,closeIconColorHoverPrimary:c,closeIconColorPressedPrimary:c,closeColorHoverPrimary:a(c,{alpha:.12}),closeColorPressedPrimary:a(c,{alpha:.18}),borderInfo:`1px solid ${a(n,{alpha:.3})}`,textColorInfo:n,colorInfo:a(n,{alpha:.12}),colorBorderedInfo:a(n,{alpha:.1}),closeIconColorInfo:n,closeIconColorHoverInfo:n,closeIconColorPressedInfo:n,closeColorHoverInfo:a(n,{alpha:.12}),closeColorPressedInfo:a(n,{alpha:.18}),borderSuccess:`1px solid ${a(t,{alpha:.3})}`,textColorSuccess:t,colorSuccess:a(t,{alpha:.12}),colorBorderedSuccess:a(t,{alpha:.1}),closeIconColorSuccess:t,closeIconColorHoverSuccess:t,closeIconColorPressedSuccess:t,closeColorHoverSuccess:a(t,{alpha:.12}),closeColorPressedSuccess:a(t,{alpha:.18}),borderWarning:`1px solid ${a(s,{alpha:.35})}`,textColorWarning:s,colorWarning:a(s,{alpha:.15}),colorBorderedWarning:a(s,{alpha:.12}),closeIconColorWarning:s,closeIconColorHoverWarning:s,closeIconColorPressedWarning:s,closeColorHoverWarning:a(s,{alpha:.12}),closeColorPressedWarning:a(s,{alpha:.18}),borderError:`1px solid ${a(i,{alpha:.23})}`,textColorError:i,colorError:a(i,{alpha:.1}),colorBorderedError:a(i,{alpha:.08}),closeIconColorError:i,closeIconColorHoverError:i,closeIconColorPressedError:i,closeColorHoverError:a(i,{alpha:.12}),closeColorPressedError:a(i,{alpha:.18})}}const we={common:ue,self:Ee};var We={color:Object,type:{type:String,default:"default"},round:Boolean,size:String,closable:Boolean,disabled:{type:Boolean,default:void 0}},Ae=ge("tag",`
 --n-close-margin: var(--n-close-margin-top) var(--n-close-margin-right) var(--n-close-margin-bottom) var(--n-close-margin-left);
 white-space: nowrap;
 position: relative;
 box-sizing: border-box;
 cursor: default;
 display: inline-flex;
 align-items: center;
 flex-wrap: nowrap;
 padding: var(--n-padding);
 border-radius: var(--n-border-radius);
 color: var(--n-text-color);
 background-color: var(--n-color);
 transition: 
 border-color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 line-height: 1;
 height: var(--n-height);
 font-size: var(--n-font-size);
`,[m("strong",`
 font-weight: var(--n-font-weight-strong);
 `),S("border",`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 border-radius: inherit;
 border: var(--n-border);
 transition: border-color .3s var(--n-bezier);
 `),S("icon",`
 display: flex;
 margin: 0 4px 0 0;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 font-size: var(--n-avatar-size-override);
 `),S("avatar",`
 display: flex;
 margin: 0 6px 0 0;
 `),S("close",`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),m("round",`
 padding: 0 calc(var(--n-height) / 3);
 border-radius: calc(var(--n-height) / 2);
 `,[S("icon",`
 margin: 0 4px 0 calc((var(--n-height) - 8px) / -2);
 `),S("avatar",`
 margin: 0 6px 0 calc((var(--n-height) - 8px) / -2);
 `),m("closable",`
 padding: 0 calc(var(--n-height) / 4) 0 calc(var(--n-height) / 3);
 `)]),m("icon, avatar",[m("round",`
 padding: 0 calc(var(--n-height) / 3) 0 calc(var(--n-height) / 2);
 `)]),m("disabled",`
 cursor: not-allowed !important;
 opacity: var(--n-opacity-disabled);
 `),m("checkable",`
 cursor: pointer;
 box-shadow: none;
 color: var(--n-text-color-checkable);
 background-color: var(--n-color-checkable);
 `,[B("disabled",[_("&:hover","background-color: var(--n-color-hover-checkable);",[B("checked","color: var(--n-text-color-hover-checkable);")]),_("&:active","background-color: var(--n-color-pressed-checkable);",[B("checked","color: var(--n-text-color-pressed-checkable);")])]),m("checked",`
 color: var(--n-text-color-checked);
 background-color: var(--n-color-checked);
 `,[B("disabled",[_("&:hover","background-color: var(--n-color-checked-hover);"),_("&:active","background-color: var(--n-color-checked-pressed);")])])])]);const Ue=["onClick","onMouseenter","onMouseleave"],Ne={...q.props,...We,bordered:{type:Boolean,default:void 0},checked:Boolean,checkable:Boolean,strong:Boolean,triggerClickOnClose:Boolean,onClose:[Array,Function],onMouseenter:Function,onMouseleave:Function,"onUpdate:checked":Function,onUpdateChecked:Function,internalCloseFocusable:{type:Boolean,default:!0},internalCloseIsButtonTag:{type:Boolean,default:!0},onCheckedChange:Function},Fe=ze("n-tag");var je=Ce({name:"Tag",props:Ne,slots:Object,setup(e){const u=p(null),{mergedBorderedRef:C,mergedClsPrefixRef:v,inlineThemeDisabled:c,mergedRtlRef:n,mergedComponentPropsRef:t}=pe(e),s=D(()=>e.size||t?.value?.Tag?.size||"medium"),i=q("Tag","-tag",Ae,we,e,v);ye(Fe,{roundRef:Ie(e,"round")});function b(){if(!e.disabled&&e.checkable){const{checked:o,onCheckedChange:d,onUpdateChecked:f,"onUpdate:checked":g}=e;f&&f(!o),g&&g(!o),d&&d(!o)}}function I(o){if(e.triggerClickOnClose||o.stopPropagation(),!e.disabled){const{onClose:d}=e;d&&Se(d,o)}}const k={setTextContent(o){const{value:d}=u;d&&(d.textContent=o)}},z=me("Tag",n,v),l=D(()=>{const{type:o,color:{color:d,textColor:f}={}}=e,g=s.value,{common:{cubicBezierEaseInOut:$},self:{padding:O,closeMargin:M,borderRadius:R,opacityDisabled:E,textColorCheckable:w,textColorHoverCheckable:W,textColorPressedCheckable:A,textColorChecked:U,colorCheckable:N,colorHoverCheckable:F,colorPressedCheckable:J,colorChecked:Y,colorCheckedHover:Z,colorCheckedPressed:G,closeBorderRadius:X,fontWeightStrong:ee,[h("colorBordered",o)]:oe,[h("closeSize",g)]:re,[h("closeIconSize",g)]:ae,[h("fontSize",g)]:le,[h("height",g)]:L,[h("color",o)]:ce,[h("textColor",o)]:se,[h("border",o)]:ne,[h("closeIconColor",o)]:V,[h("closeIconColorHover",o)]:te,[h("closeIconColorPressed",o)]:ie,[h("closeColorHover",o)]:de,[h("closeColorPressed",o)]:he}}=i.value,T=xe(M);return{"--n-font-weight-strong":ee,"--n-avatar-size-override":`calc(${L} - 8px)`,"--n-bezier":$,"--n-border-radius":R,"--n-border":ne,"--n-close-icon-size":ae,"--n-close-color-pressed":he,"--n-close-color-hover":de,"--n-close-border-radius":X,"--n-close-icon-color":V,"--n-close-icon-color-hover":te,"--n-close-icon-color-pressed":ie,"--n-close-icon-color-disabled":V,"--n-close-margin-top":T.top,"--n-close-margin-right":T.right,"--n-close-margin-bottom":T.bottom,"--n-close-margin-left":T.left,"--n-close-size":re,"--n-color":d||(C.value?oe:ce),"--n-color-checkable":N,"--n-color-checked":Y,"--n-color-checked-hover":Z,"--n-color-checked-pressed":G,"--n-color-hover-checkable":F,"--n-color-pressed-checkable":J,"--n-font-size":le,"--n-height":L,"--n-opacity-disabled":E,"--n-padding":O,"--n-text-color":f||se,"--n-text-color-checkable":w,"--n-text-color-checked":U,"--n-text-color-hover-checkable":W,"--n-text-color-pressed-checkable":A}}),r=c?ke("tag",D(()=>{let o="";const{type:d,color:{color:f,textColor:g}={}}=e;return o+=d[0],o+=s.value[0],f&&(o+=`a${Q(f)}`),g&&(o+=`b${Q(g)}`),C.value&&(o+="c"),o}),l,e):void 0;return{...k,rtlEnabled:z,mergedClsPrefix:v,contentRef:u,mergedBordered:C,handleClick:b,handleCloseClick:I,cssVars:c?void 0:l,themeClass:r?.themeClass,onRender:r?.onRender}},render(){const{mergedClsPrefix:e,rtlEnabled:u,closable:C,color:{borderColor:v}={},round:c,onRender:n,$slots:t}=this;n?.();const s=j(t.avatar,b=>b&&(P(),H("div",{class:y(`${e}-tag__avatar`)},[x(()=>b)],2))),i=j(t.icon,b=>b&&(P(),H("div",{class:y(`${e}-tag__icon`)},[x(()=>b)],2)));return P(),H("div",{class:y([`${e}-tag`,this.themeClass,{[`${e}-tag--rtl`]:u,[`${e}-tag--strong`]:this.strong,[`${e}-tag--disabled`]:this.disabled,[`${e}-tag--checkable`]:this.checkable,[`${e}-tag--checked`]:this.checkable&&this.checked,[`${e}-tag--round`]:c,[`${e}-tag--avatar`]:s,[`${e}-tag--icon`]:i,[`${e}-tag--closable`]:C}]),style:K(this.cssVars),onClick:this.handleClick,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},[x(()=>i||s),be("span",{class:y(`${e}-tag__content`),ref:"contentRef"},[x(()=>this.$slots.default?.())],2),!this.checkable&&C?(P(),ve(fe,{key:0,clsPrefix:e,class:y(`${e}-tag__close`),disabled:this.disabled,onClick:this.handleCloseClick,focusable:this.internalCloseFocusable,round:c,isButtonTag:this.internalCloseIsButtonTag,absolute:!0},null,8,["clsPrefix","class","disabled","onClick","focusable","round","isButtonTag"])):x(()=>null),!this.checkable&&this.mergedBordered?(P(),H("div",{key:2,class:y(`${e}-tag__border`),style:K({borderColor:v})},null,6)):x(()=>null)],46,Ue)}});function De(){return Pe("/dictionaries")}const Ke=Te("dictionaries",()=>{const e=p([..._e]),u=p([...He]),C=p([...$e]),v=p([...Oe]),c=p([...Me]),n=p(!1),t=p(!1),s=p("");function i(l,r){return r==null||r===""?"—":l.find(o=>o.value===r)?.label??`未知值（${r}）`}function b(l,r){return!r||l.some(o=>o.value===r)?[...l]:[...l,{value:r,label:`未知值（${r}）`,tagType:"default"}]}function I(l,r){return r?l.find(o=>o.value===r)?.tagType??"default":"default"}async function k(){if(n.value)return!1;n.value=!0,s.value="";try{const l=await De();return e.value=l.warehouseAutomationTypes.map(r=>({...r})),u.value=l.warehouseStatuses.map(r=>({...r})),C.value=l.locationStatuses.map(r=>({...r})),v.value=l.deviceStatuses.map(r=>({...r})),c.value=l.taskStatuses.map(r=>({...r})),t.value=!0,!0}catch(l){return s.value=Be(l),!1}finally{n.value=!1}}async function z(){t.value||await k()}return{warehouseAutomationOptions:e,warehouseStatusOptions:u,locationStatusOptions:C,deviceStatusOptions:v,taskStatusOptions:c,loading:n,loaded:t,errorMessage:s,labelFor:i,withCurrentValue:b,tagTypeFor:I,refresh:k,ensureLoaded:z}});export{je as T,Ke as u};
