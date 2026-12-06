import{d as N,aB as g,b as h,g as I,i as t,h as E,k as O,f as q,l as J,G as A,o as l,v,C as Q,H as U,aw as X,K as Y,w as $,B as Z,n as T,t as u,aC as ee,p as z,az as oe,I as re,aD as ne,aE as le,aF as te,aG as se,r as ae,ao as ie,y as w,aH as ce,as as i}from"./index-Cqsf-sCs.js";var de={iconMargin:"11px 8px 0 12px",iconMarginRtl:"11px 12px 0 8px",iconSize:"24px",closeIconSize:"16px",closeSize:"20px",closeMargin:"13px 14px 0 0",closeMarginRtl:"13px 0 0 14px",padding:"13px"};function fe(e){const{lineHeight:s,borderRadius:b,fontWeightStrong:p,baseColor:r,dividerColor:_,actionColor:R,textColor1:d,textColor2:c,closeColorHover:f,closeColorPressed:C,closeIconColor:x,closeIconColorHover:m,closeIconColorPressed:n,infoColor:o,successColor:y,warningColor:S,errorColor:P,fontSize:k}=e;return{...de,fontSize:k,lineHeight:s,titleFontWeight:p,borderRadius:b,border:`1px solid ${_}`,color:R,titleTextColor:d,iconColor:c,contentTextColor:c,closeBorderRadius:b,closeColorHover:f,closeColorPressed:C,closeIconColor:x,closeIconColorHover:m,closeIconColorPressed:n,borderInfo:`1px solid ${g(r,h(o,{alpha:.25}))}`,colorInfo:g(r,h(o,{alpha:.08})),titleTextColorInfo:d,iconColorInfo:o,contentTextColorInfo:c,closeColorHoverInfo:f,closeColorPressedInfo:C,closeIconColorInfo:x,closeIconColorHoverInfo:m,closeIconColorPressedInfo:n,borderSuccess:`1px solid ${g(r,h(y,{alpha:.25}))}`,colorSuccess:g(r,h(y,{alpha:.08})),titleTextColorSuccess:d,iconColorSuccess:y,contentTextColorSuccess:c,closeColorHoverSuccess:f,closeColorPressedSuccess:C,closeIconColorSuccess:x,closeIconColorHoverSuccess:m,closeIconColorPressedSuccess:n,borderWarning:`1px solid ${g(r,h(S,{alpha:.33}))}`,colorWarning:g(r,h(S,{alpha:.08})),titleTextColorWarning:d,iconColorWarning:S,contentTextColorWarning:c,closeColorHoverWarning:f,closeColorPressedWarning:C,closeIconColorWarning:x,closeIconColorHoverWarning:m,closeIconColorPressedWarning:n,borderError:`1px solid ${g(r,h(P,{alpha:.25}))}`,colorError:g(r,h(P,{alpha:.08})),titleTextColorError:d,iconColorError:P,contentTextColorError:c,closeColorHoverError:f,closeColorPressedError:C,closeIconColorError:x,closeIconColorHoverError:m,closeIconColorPressedError:n}}const ge={common:N,self:fe};var he=I("alert",`
 line-height: var(--n-line-height);
 border-radius: var(--n-border-radius);
 position: relative;
 transition: background-color .3s var(--n-bezier);
 background-color: var(--n-color);
 text-align: start;
 word-break: break-word;
`,[t("border",`
 border-radius: inherit;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 transition: border-color .3s var(--n-bezier);
 border: var(--n-border);
 pointer-events: none;
 `),E("closable",[I("alert-body",[t("title",`
 padding-right: 24px;
 `)])]),t("icon",{color:"var(--n-icon-color)"}),I("alert-body",{padding:"var(--n-padding)"},[t("title",{color:"var(--n-title-text-color)"}),t("content",{color:"var(--n-content-text-color)"})]),O({originalTransition:"transform .3s var(--n-bezier)",enterToProps:{transform:"scale(1)"},leaveToProps:{transform:"scale(0.9)"}}),t("icon",`
 position: absolute;
 left: 0;
 top: 0;
 align-items: center;
 justify-content: center;
 display: flex;
 width: var(--n-icon-size);
 height: var(--n-icon-size);
 font-size: var(--n-icon-size);
 margin: var(--n-icon-margin);
 `),t("close",`
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 position: absolute;
 right: 0;
 top: 0;
 margin: var(--n-close-margin);
 `),E("show-icon",[I("alert-body",{paddingLeft:"calc(var(--n-icon-margin-left) + var(--n-icon-size) + var(--n-icon-margin-right))"})]),E("right-adjust",[I("alert-body",{paddingRight:"calc(var(--n-close-size) + var(--n-padding) + 2px)"})]),I("alert-body",`
 border-radius: var(--n-border-radius);
 transition: border-color .3s var(--n-bezier);
 `,[t("title",`
 transition: color .3s var(--n-bezier);
 font-size: 16px;
 line-height: 19px;
 font-weight: var(--n-title-font-weight);
 `,[q("& +",[t("content",{marginTop:"9px"})])]),t("content",{transition:"color .3s var(--n-bezier)",fontSize:"var(--n-font-size)"})]),t("icon",{transition:"color .3s var(--n-bezier)"})]);const ue={...A.props,title:String,showIcon:{type:Boolean,default:!0},type:{type:String,default:"default"},bordered:{type:Boolean,default:!0},closable:Boolean,onClose:Function,onAfterLeave:Function,onAfterHide:Function};var ve=J({name:"Alert",inheritAttrs:!1,props:ue,slots:Object,setup(e){const{mergedClsPrefixRef:s,mergedBorderedRef:b,inlineThemeDisabled:p,mergedRtlRef:r}=U(e),_=A("Alert","-alert",he,ge,e,s),R=X("Alert",r,s),d=$(()=>{const{common:{cubicBezierEaseInOut:n},self:o}=_.value,{fontSize:y,borderRadius:S,titleFontWeight:P,lineHeight:k,iconSize:B,iconMargin:H,iconMarginRtl:W,closeIconSize:L,closeBorderRadius:M,closeSize:F,closeMargin:V,closeMarginRtl:j,padding:D}=o,{type:a}=e,{left:G,right:K}=ce(H);return{"--n-bezier":n,"--n-color":o[i("color",a)],"--n-close-icon-size":L,"--n-close-border-radius":M,"--n-close-color-hover":o[i("closeColorHover",a)],"--n-close-color-pressed":o[i("closeColorPressed",a)],"--n-close-icon-color":o[i("closeIconColor",a)],"--n-close-icon-color-hover":o[i("closeIconColorHover",a)],"--n-close-icon-color-pressed":o[i("closeIconColorPressed",a)],"--n-icon-color":o[i("iconColor",a)],"--n-border":o[i("border",a)],"--n-title-text-color":o[i("titleTextColor",a)],"--n-content-text-color":o[i("contentTextColor",a)],"--n-line-height":k,"--n-border-radius":S,"--n-font-size":y,"--n-title-font-weight":P,"--n-icon-size":B,"--n-icon-margin":H,"--n-icon-margin-rtl":W,"--n-close-size":F,"--n-close-margin":V,"--n-close-margin-rtl":j,"--n-padding":D,"--n-icon-margin-left":G,"--n-icon-margin-right":K}}),c=p?Y("alert",$(()=>e.type[0]),d,e):void 0,f=Z(!0),C=()=>{const{onAfterLeave:n,onAfterHide:o}=e;n&&n(),o&&o()};return{rtlEnabled:R,mergedClsPrefix:s,mergedBordered:b,visible:f,handleCloseClick:()=>{Promise.resolve(e.onClose?.()).then(n=>{n!==!1&&(f.value=!1)})},handleAfterLeave:()=>{C()},mergedTheme:_,cssVars:p?void 0:d,themeClass:c?.themeClass,onRender:c?.onRender}},render(){return this.onRender?.(),l(),v(Q,{onAfterLeave:this.handleAfterLeave},{default:()=>{const{mergedClsPrefix:e,$slots:s}=this,b={class:[`${e}-alert`,this.themeClass,this.closable&&`${e}-alert--closable`,this.showIcon&&`${e}-alert--show-icon`,!this.title&&this.closable&&`${e}-alert--right-adjust`,this.rtlEnabled&&`${e}-alert--rtl`],style:this.cssVars,role:"alert"};return this.visible?(l(),T("div",w({key:1},w(this.$attrs,b)),[u(()=>this.closable&&(l(),v(ee,{clsPrefix:e,class:z(`${e}-alert__close`),onClick:this.handleCloseClick},null,8,["clsPrefix","class","onClick"]))),u(()=>this.bordered&&(l(),T("div",{class:z(`${e}-alert__border`)},null,2))),u(()=>this.showIcon&&(l(),T("div",{class:z(`${e}-alert__icon`),"aria-hidden":"true"},[u(()=>oe(s.icon,()=>[(l(),v(re,{clsPrefix:e},{default:()=>{switch(this.type){case"success":return l(),v(se,{key:3});case"info":return l(),v(te,{key:4});case"warning":return l(),v(le,{key:5});case"error":return l(),v(ne,{key:6});default:return null}}},1032,["clsPrefix"]))]))],2))),ae("div",{class:z([`${e}-alert-body`,this.mergedBordered&&`${e}-alert-body--bordered`])},[u(()=>ie(s.header,p=>{const r=p||this.title;return r?(l(),T("div",{key:2,class:z(`${e}-alert-body__title`)},[u(()=>r)],2)):null})),u(()=>s.default&&(l(),T("div",{class:z(`${e}-alert-body__content`)},[u(()=>s.default())],2)))],2)],16)):null}},1032,["onAfterLeave"])}});export{ve as A};
