import{d as K,aB as w,f as u,g as e,j as W,h as I,i as V,aJ as J,aK as q,l as H,G,aL as Q,o as p,n as b,t as s,u as x,p as l,r as T,aM as U,H as X,K as Y,w as j,as as E}from"./index-DxOVeqCd.js";import{g as Z}from"./FormItem-NVD364B7.js";import{a as ee}from"./create-BngmSIhA.js";var oe={thPaddingBorderedSmall:"8px 12px",thPaddingBorderedMedium:"12px 16px",thPaddingBorderedLarge:"16px 24px",thPaddingSmall:"0",thPaddingMedium:"0",thPaddingLarge:"0",tdPaddingBorderedSmall:"8px 12px",tdPaddingBorderedMedium:"12px 16px",tdPaddingBorderedLarge:"16px 24px",tdPaddingSmall:"0 0 8px 0",tdPaddingMedium:"0 0 12px 0",tdPaddingLarge:"0 0 16px 0"};function re(t){const{tableHeaderColor:a,textColor2:d,textColor1:i,cardColor:n,modalColor:g,popoverColor:f,dividerColor:v,borderRadius:c,fontWeightStrong:h,lineHeight:z,fontSizeSmall:r,fontSizeMedium:C,fontSizeLarge:P}=t;return{...oe,lineHeight:z,fontSizeSmall:r,fontSizeMedium:C,fontSizeLarge:P,titleTextColor:i,thColor:w(n,a),thColorModal:w(g,a),thColorPopover:w(f,a),thTextColor:i,thFontWeight:h,tdTextColor:d,tdColor:n,tdColorModal:g,tdColorPopover:f,borderColor:w(n,v),borderColorModal:w(g,v),borderColorPopover:w(f,v),borderRadius:c}}const te={common:K,self:re};function F(t,a="default",d=[]){const{children:i}=t;if(i!==null&&typeof i=="object"&&!Array.isArray(i)){const n=i[a];if(typeof n=="function")return n()}return d}var ne=u([e("descriptions",{fontSize:"var(--n-font-size)"},[e("descriptions-separator",`
 display: inline-block;
 margin: 0 8px 0 2px;
 `),e("descriptions-table-wrapper",[e("descriptions-table",[e("descriptions-table-row",[e("descriptions-table-header",{padding:"var(--n-th-padding)"}),e("descriptions-table-content",{padding:"var(--n-td-padding)"})])])]),W("bordered",[e("descriptions-table-wrapper",[e("descriptions-table",[e("descriptions-table-row",[u("&:last-child",[e("descriptions-table-content",{paddingBottom:0})])])])])]),I("left-label-placement",[e("descriptions-table-content",[u("> *",{verticalAlign:"top"})])]),I("left-label-align",[u("th",{textAlign:"left"})]),I("center-label-align",[u("th",{textAlign:"center"})]),I("right-label-align",[u("th",{textAlign:"right"})]),I("bordered",[e("descriptions-table-wrapper",`
 border-radius: var(--n-border-radius);
 overflow: hidden;
 background: var(--n-merged-td-color);
 border: 1px solid var(--n-merged-border-color);
 `,[e("descriptions-table",[e("descriptions-table-row",[u("&:not(:last-child)",[e("descriptions-table-content",{borderBottom:"1px solid var(--n-merged-border-color)"}),e("descriptions-table-header",{borderBottom:"1px solid var(--n-merged-border-color)"})]),e("descriptions-table-header",`
 font-weight: 400;
 background-clip: padding-box;
 background-color: var(--n-merged-th-color);
 `,[u("&:not(:last-child)",{borderRight:"1px solid var(--n-merged-border-color)"})]),e("descriptions-table-content",[u("&:not(:last-child)",{borderRight:"1px solid var(--n-merged-border-color)"})])])])])]),e("descriptions-header",`
 font-weight: var(--n-th-font-weight);
 font-size: 18px;
 transition: color .3s var(--n-bezier);
 line-height: var(--n-line-height);
 margin-bottom: 16px;
 color: var(--n-title-text-color);
 `),e("descriptions-table-wrapper",`
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `,[e("descriptions-table",`
 width: 100%;
 border-collapse: separate;
 border-spacing: 0;
 box-sizing: border-box;
 `,[e("descriptions-table-row",`
 box-sizing: border-box;
 transition: border-color .3s var(--n-bezier);
 `,[e("descriptions-table-header",`
 font-weight: var(--n-th-font-weight);
 line-height: var(--n-line-height);
 display: table-cell;
 box-sizing: border-box;
 color: var(--n-th-text-color);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `),e("descriptions-table-content",`
 vertical-align: top;
 line-height: var(--n-line-height);
 display: table-cell;
 box-sizing: border-box;
 color: var(--n-td-text-color);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `,[V("content",`
 transition: color .3s var(--n-bezier);
 display: inline-block;
 color: var(--n-td-text-color);
 `)]),V("label",`
 font-weight: var(--n-th-font-weight);
 transition: color .3s var(--n-bezier);
 display: inline-block;
 margin-right: 14px;
 color: var(--n-th-text-color);
 `)])])])]),e("descriptions-table-wrapper",`
 --n-merged-th-color: var(--n-th-color);
 --n-merged-td-color: var(--n-td-color);
 --n-merged-border-color: var(--n-border-color);
 `),J(e("descriptions-table-wrapper",`
 --n-merged-th-color: var(--n-th-color-modal);
 --n-merged-td-color: var(--n-td-color-modal);
 --n-merged-border-color: var(--n-border-color-modal);
 `)),q(e("descriptions-table-wrapper",`
 --n-merged-th-color: var(--n-th-color-popover);
 --n-merged-td-color: var(--n-td-color-popover);
 --n-merged-border-color: var(--n-border-color-popover);
 `))]);const le="DESCRIPTION_ITEM_FLAG";function ie(t){return typeof t=="object"&&t&&!Array.isArray(t)?t.type&&t.type.DESCRIPTION_ITEM_FLAG:!1}const se=["colspan"],ae=["colspan"],de=["colspan"],ce=["colspan"],pe={...G.props,title:String,column:{type:Number,default:3},columns:Number,labelPlacement:{type:String,default:"top"},labelAlign:{type:String,default:"left"},separator:{type:String,default:":"},size:String,bordered:Boolean,labelClass:String,labelStyle:[Object,String],contentClass:String,contentStyle:[Object,String]};var ue=H({name:"Descriptions",props:pe,slots:Object,setup(t){const{mergedClsPrefixRef:a,inlineThemeDisabled:d,mergedComponentPropsRef:i}=X(t),n=j(()=>t.size||i?.value?.Descriptions?.size||"medium"),g=G("Descriptions","-descriptions",ne,te,t,a),f=j(()=>{const{bordered:c}=t,h=n.value,{common:{cubicBezierEaseInOut:z},self:{titleTextColor:r,thColor:C,thColorModal:P,thColorPopover:A,thTextColor:L,thFontWeight:o,tdTextColor:_,tdColor:O,tdColorModal:m,tdColorPopover:y,borderColor:$,borderColorModal:R,borderColorPopover:S,borderRadius:k,lineHeight:B,[E("fontSize",h)]:M,[E(c?"thPaddingBordered":"thPadding",h)]:D,[E(c?"tdPaddingBordered":"tdPadding",h)]:N}}=g.value;return{"--n-title-text-color":r,"--n-th-padding":D,"--n-td-padding":N,"--n-font-size":M,"--n-bezier":z,"--n-th-font-weight":o,"--n-line-height":B,"--n-th-text-color":L,"--n-td-text-color":_,"--n-th-color":C,"--n-th-color-modal":P,"--n-th-color-popover":A,"--n-td-color":O,"--n-td-color-modal":m,"--n-td-color-popover":y,"--n-border-radius":k,"--n-border-color":$,"--n-border-color-modal":R,"--n-border-color-popover":S}}),v=d?Y("descriptions",j(()=>{let c="";const{bordered:h}=t;return h&&(c+="a"),c+=n.value[0],c}),f,t):void 0;return{mergedClsPrefix:a,cssVars:d?void 0:f,themeClass:v?.themeClass,onRender:v?.onRender,compitableColumn:ee(t,["columns","column"]),inlineThemeDisabled:d,mergedSize:n}},render(){const t=this.$slots.default,a=t?Q(t()):[];a.length;const{contentClass:d,labelClass:i,compitableColumn:n,labelPlacement:g,labelAlign:f,mergedSize:v,bordered:c,title:h,cssVars:z,mergedClsPrefix:r,separator:C,onRender:P}=this;P?.();const A=a.filter(o=>ie(o)),L=A.reduce((o,_,O)=>{const m=_.props||{},y=A.length-1===O,$=["label"in m?m.label:F(_,"label")],R=[F(_)],S=m.span||1,k=o.span;o.span+=S;const B=m.labelStyle||m["label-style"]||this.labelStyle,M=m.contentStyle||m["content-style"]||this.contentStyle;if(g==="left")c?o.row.push((p(),b("th",{key:1,class:l([`${r}-descriptions-table-header`,i]),colspan:1,style:x(B)},[s(()=>$)],6)),(p(),b("td",{key:2,class:l([`${r}-descriptions-table-content`,d]),colspan:y?(n-k)*2+1:S*2-1,style:x(M)},[s(()=>R)],14,se))):o.row.push((p(),b("td",{key:3,class:l(`${r}-descriptions-table-content`),colspan:y?(n-k)*2:S*2},[T("span",{class:l([`${r}-descriptions-table-content__label`,i]),style:x(B)},[s(()=>[...$,C&&(p(),b("span",{key:4,class:l(`${r}-descriptions-separator`)},[s(()=>C)],2))])],6),T("span",{class:l([`${r}-descriptions-table-content__content`,d]),style:x(M)},[s(()=>R)],6)],10,ae)));else{const D=y?(n-k)*2:S*2;o.row.push((p(),b("th",{key:5,class:l([`${r}-descriptions-table-header`,i]),colspan:D,style:x(B)},[s(()=>$)],14,de))),o.secondRow.push((p(),b("td",{key:6,class:l([`${r}-descriptions-table-content`,d]),colspan:D,style:x(M)},[s(()=>R)],14,ce)))}return(o.span>=n||y)&&(o.span=0,o.row.length&&(o.rows.push(o.row),o.row=[]),g!=="left"&&o.secondRow.length&&(o.rows.push(o.secondRow),o.secondRow=[])),o},{span:0,row:[],secondRow:[],rows:[]}).rows.map(o=>(p(),b("tr",{class:l(`${r}-descriptions-table-row`)},[s(()=>o)],2)));return p(),b("div",{style:x(z),class:l([`${r}-descriptions`,this.themeClass,`${r}-descriptions--${g}-label-placement`,`${r}-descriptions--${f}-label-align`,`${r}-descriptions--${v}-size`,c&&`${r}-descriptions--bordered`])},[h||this.$slots.header?(p(),b("div",{key:0,class:l(`${r}-descriptions-header`)},[s(()=>h||Z(this,"header"))],2)):s(()=>null),T("div",{class:l(`${r}-descriptions-table-wrapper`)},[T("table",{class:l(`${r}-descriptions-table`)},[T("tbody",null,[s(()=>g==="top"&&(p(),b("tr",{class:l(`${r}-descriptions-table-row`),style:{visibility:"collapse"}},[s(()=>U(n*2,(p(),b("td"))))],2))),s(()=>L)])],2)],2)],6)}});const be={label:String,span:{type:Number,default:1},labelClass:String,labelStyle:[Object,String],contentClass:String,contentStyle:[Object,String]};var fe=H({name:"DescriptionsItem",[le]:!0,props:be,slots:Object,render(){return null}});export{fe as D,ue as a};
