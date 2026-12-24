(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const Ih=n=>!!n.summer,fi=n=>{var t;return((t=n.summer)==null?void 0:t.model)==="Elkington Corner"},ka=n=>n.walls.left.frameLengthIn*2,rn=n=>!!n.studio,hc=n=>/upvc/i.test(n.type??""),Lh=n=>/composite/i.test(n.cladding??""),lr=n=>{var t;return((t=n.studio)==null?void 0:t.fascia)??(Lh(n)?"Anthracite":"Match cladding")},fo=n=>{var t;return((t=n.studio)==null?void 0:t.upvc)??"Anthracite"},uc=n=>n.covering||(n.studio?"EPDM rubber":/super/i.test(n.cladding??"")&&!n.summer?"Black 40kg felt":"Green mineral felt"),Bp=n=>rn(n)&&n.studio.units!=="ft",se=["front","back","left","right"],He=n=>n.roof==="pent"||n.roof==="reverse pent";function fc(n){var i;const t=[],e=n;if(!e||typeof e!="object")return["not a design record"];["apex","reverse apex","pent","reverse pent"].includes(e.roof)||t.push(`unknown roof "${e.roof}"`);for(const s of se){const o=(i=e.walls)==null?void 0:i[s];if(!o){t.push(`missing ${s} wall`);continue}const r=[...o.openings??[]].sort((a,l)=>a.fromLeftIn-l.fromLeftIn);r.forEach((a,l)=>{(a.fromLeftIn<0||a.fromLeftIn+a.widthIn>o.frameLengthIn+.01)&&t.push(`${s}: ${a.label??a.kind} runs off the wall`),l&&r[l-1].fromLeftIn+r[l-1].widthIn>a.fromLeftIn+.01&&t.push(`${s}: openings overlap`)})}return t}const Zg=n=>{const t=Math.floor(n/12+1e-9),e=Math.round((n-t*12)*2)/2;return e?`${t}ft ${e}in`:`${t}ft`};function zp(n,t){const e=n.walls[t].frameLengthIn,s=(He(n)?t==="front"||t==="back":t==="left"||t==="right")&&!n.summer&&/super|22mm/i.test(n.cladding??"")&&e>117;if(rn(n)||!(e>142||s))return null;const o=(e-3)/2;return[[0,o],[e-o,e]]}const El={w:100/25.4,d:12/25.4};function Jg(n,t){if(!zp(n,t))return[];const i=n.walls[t].frameLengthIn,s=i/2,o=El.w/2,r=n.walls[t].openings,a=r.find(c=>c.kind==="door"&&c.fromLeftIn<s&&c.fromLeftIn+c.widthIn>s);return(a?a.fromLeftIn>85?[81.5,i-81.5]:[a.fromLeftIn-3,a.fromLeftIn+a.widthIn+3]:[s]).filter(c=>c>o+6&&c<i-o-6&&!r.some(d=>d.fromLeftIn<c+o&&d.fromLeftIn+d.widthIn>c-o))}const na=n=>Math.round((n+2)/12);function ia(n,t){if(fi(n)){const o=Math.round((ka(n)+2)/12*12)/12;return t==="back"?o:t==="front"?Math.round(n.walls.front.frameLengthIn)/12:o/2}const e=He(n)?t==="front"||t==="back":t==="left"||t==="right",i=(n.walls[t].frameLengthIn+(e?5:2))/12,s=Math.round(i);return Math.abs(i-s)<.3?s:Math.round(i*12)/12}const $p=n=>`${(n*.3048).toFixed(2).replace(/0$/,"")}m`,ha=n=>{const t=Math.floor(n+1e-6),e=Math.round((n-t)*12);return e?`${t}ft ${e}in`:`${t}ft`},In=(n,t)=>{var i;const e=n.walls[t].frameLengthIn;return Bp(n)?`${(e*.0254).toFixed(e*.0254<10?2:1).replace(/0$/,"")}m`:rn(n)?ha(((i=n.studio.soldFt)==null?void 0:i[t==="front"||t==="back"?0:1])??na(e)):(n.metres?$p:ha)(ia(n,t))},_o=n=>{var s;if((s=n.studio)!=null&&s.soldFt)return`${In(n,"front")} x ${In(n,"left")}`;if(rn(n))return Bp(n)?`${In(n,"front")} x ${In(n,"left")}`:`${ha(Math.max(na(n.walls.front.frameLengthIn),na(n.walls.left.frameLengthIn)))} x ${ha(Math.min(na(n.walls.front.frameLengthIn),na(n.walls.left.frameLengthIn)))}`;const t=n.metres?$p:ha;if(fi(n))return`${t(ia(n,"back"))} x ${t(ia(n,"back"))}`;const e=ia(n,"front"),i=ia(n,"left");return n.summer?He(n)?`${t(e)} x ${t(i)}`:`${t(i)} x ${t(e)}`:`${t(Math.max(e,i))} x ${t(Math.min(e,i))}`},Gi=(n,t)=>rn(n)?`${Math.round(t*25.4)}mm`:`${Math.round(t*10)/10}in`;function Hp(n,t,e){if(e&&n/2<8&&t<9)return 0;const i=(e?n/2:n)*t;return i>99?2:i>59?1:0}const wr=1/25.4,as=n=>Math.round(n*100)/100,gs=1.5,hs={Kelmarsh:{label:"Kelmarsh",door:"d_kelmarsh",doorLabel:"Kelmarsh double doors",win:"w_kelmarsh",winLabel:"Kelmarsh window",perSide:1,sides:!0,frontOpens:!1,sideOpens:!0},Elkington:{label:"Elkington",door:"d_elkington",doorLabel:"Elkington double doors",win:"w_elkington",winLabel:"Elkington window",perSide:1,sides:!0,frontOpens:!0,sideOpens:!0},Welford:{label:"Welford",door:"d_welford",doorLabel:"Welford double doors",win:"w_welford",winLabel:"Welford window",perSide:2,sides:!0,frontOpens:!0,sideOpens:!0,group:!0,pent:!0},Stamford:{label:"Stamford",door:"d_stamford",doorLabel:"Stamford door",win:"w_stamford",winLabel:"Stamford window",perSide:1,sides:!1,frontOpens:!1,sideOpens:!1},Dodd:{label:"Dodd",door:"d_dodd",doorLabel:"Dodd double doors",win:"w_dodd",winLabel:"Dodd window",perSide:1,sides:!0,frontOpens:!1,sideOpens:!0,sideMid:!0},"Elkington Corner":{label:"Elkington Corner",door:"d_elkington",doorLabel:"Elkington double doors",win:"w_elkington",winLabel:"Elkington window",perSide:0,sides:!0,frontOpens:!0,sideOpens:!0,sideMid:!0}},Tl=[7,8,9,10],Nr={d_kelmarsh:{w:1100,h:1780,sill:0},d_elkington:{w:1100,h:1780,sill:0},d_welford:{w:1100,h:1780,sill:0},d_elkcorner:{w:1100,h:1780,sill:0},d_dodd:{w:1100,h:1780,sill:0},d_stamford:{w:760,h:1780,sill:0},w_kelmarsh:{w:507,h:1040,sill:700},w_elkington:{w:483,h:1321,sill:457},w_welford:{w:483,h:1321,sill:457},w_stamford:{w:468,h:684,sill:1056},w_dodd:{w:507,h:725,sill:1015}};function Md(n,t){const e=(n.type??"").replace(/_(f|o)$/,"");return!t.summer||!Nr[e]?null:t.summer.model==="Elkington Corner"?n.kind==="door"?"d_elkcorner":e.replace("_welford","_elkington"):t.summer.model==="Elkington"?e.replace("_welford","_elkington"):e}function Gp(n){var i;if(n.summer||n.studio||!n.walls)return n;const t=(i=Object.values(n.walls).flatMap(s=>(s==null?void 0:s.openings)??[]).find(s=>s.kind==="door"&&Nr[s.type??""]))==null?void 0:i.type;if(!t)return n;const e=Object.keys(hs).find(s=>hs[s].door===t);return n.summer={model:e==="Welford"&&!/pent/.test(n.roof)?"Elkington":e},n}const Qg=n=>Nr[n].sill*wr,t0=n=>{var t,e;return((t=n.summer)==null?void 0:t.model)==="Elkington Corner"?1:Math.max(18.5,(e=n.summer)!=null&&e.verandahFt?n.summer.verandahFt*12+2.5:0)},Ph=n=>{const t=hs[n],e=Nr[t.door];return{kind:"door",type:t.door,label:t.doorLabel,widthIn:as(e.w*wr),heightIn:as(e.h*wr),fromLeftIn:0,hinges:"R"}},wa=(n,t)=>{const e=hs[n],i=Nr[e.win];return{kind:"window",type:e.win,label:e.winLabel+(t?", opening":""),widthIn:as(i.w*wr),heightIn:as(i.h*wr),fromLeftIn:0,opening:t,hinges:"R"}},e0={4:44,5:56,6:68,7:80,8:91,9:103,10:116,11:127,12:139,13:151,14:163,15:175},n0={3:35,4:47,5:59,6:70,7:82,8:94,9:106,10:118},Dh=n=>e0[n]??Math.round((n*12-5)*10)/10,kh=n=>n0[n]??Math.round((n*12-2)*10)/10;function i0(n,t){const e=n*12-2,i=(r,a)=>({...r,fromLeftIn:as((a-r.widthIn)/2)}),s=as(e/Math.SQRT2),o=()=>i(wa("Elkington Corner",!0),e/2);return{roof:"apex",cladding:t,eavesMm:1880,ridgeMm:2184,summer:{model:"Elkington Corner"},walls:{front:{frameLengthIn:s,openings:[i(Ph("Elkington Corner"),s)]},back:{frameLengthIn:e,openings:[]},left:{frameLengthIn:e/2,openings:[o()]},right:{frameLengthIn:e/2,openings:[o()]}}}}function Vp(n){if(n.model==="Elkington Corner")return i0(n.lengthFt,n.cladding);const t=hs[n.model],e=n.roof?n.roof==="pent":!!t.pent,i=Dh(n.lengthFt),s=kh(n.widthFt),o=e?i:s,r=e?s:i,a=Ph(n.model);a.fromLeftIn=as((o-a.widthIn)/2);const l=[],c=Nr[t.win].w*wr;for(let u=0;u<t.perSide;u++)for(const p of[-1,1]){const g=wa(n.model,t.frontOpens),m=t.group?a.fromLeftIn-(u+1)*(c+gs):gs+u*(c+gs);m<gs-.01||m+c+gs>a.fromLeftIn+.01||(g.fromLeftIn=as(p<0?m:o-m-c),l.push(g))}const d=[...l,a].sort((u,p)=>u.fromLeftIn-p.fromLeftIn),h=u=>{if(!t.sides||r<c+2*gs)return[];const p=wa(n.model,t.sideOpens);return p.fromLeftIn=as(t.sideMid?(r-c)/2:u==="left"?r-gs-c:gs),[p]};return{roof:e?"pent":"apex",cladding:n.cladding,eavesMm:1880,ridgeMm:2184,summer:{model:n.model,...n.verandahFt?{verandahFt:n.verandahFt}:{}},walls:{front:{frameLengthIn:o,openings:d},back:{frameLengthIn:o,openings:[]},left:{frameLengthIn:r,openings:h("left")},right:{frameLengthIn:r,openings:h("right")}}}}const Ui=1/25.4,Nn={1:507*Ui,2:980*Ui,3:1450*Ui,4:1922*Ui},s0={1:63,2:74,3:84,4:105},is={shiplapWindow:27,opening:32,door:42,doubleDoor:69,superDutyDoor:126,superDutyDoubleDoor:252},Xt=1.5,Pu=3,mn=n=>Math.round(n*100)/100,Ua=n=>/heavy|super/i.test(n.cladding??""),pi=n=>n.kind==="window"&&(n.panes!==void 0||/joinery/.test(n.type??""));function Zn(n){return JSON.parse(JSON.stringify(n))}function o0(n){return He(n)?["front","back"]:["left","right"]}function pc(n){if(rn(n))return 0;const[t,e]=He(n)?[n.walls.front.frameLengthIn,n.walls.left.frameLengthIn]:[n.walls.left.frameLengthIn,n.walls.front.frameLengthIn],i=!!Io(n,He(n)?"front":"left"),s=Hp(Math.round((t+5)/12*4)/4,Math.round((e+2)/12*4)/4,i);return i?s*2:s}function mc(n,t){const e=pc(n);if(!o0(n).includes(t)||!e)return[];const i=n.walls[t].frameLengthIn,s=Io(n,t),o=e/2;return(s?s.flatMap(([a,l])=>Array.from({length:o},(c,d)=>a+(l-a)*(d+1)/(o+1))):Array.from({length:e},(a,l)=>i*(l+1)/(e+1))).map(a=>[a-Pu/2,a+Pu/2])}function r0(n){return n.map((t,e)=>({o:t,i:e})).sort((t,e)=>t.o.fromLeftIn-e.o.fromLeftIn)}function Io(n,t){return Ih(n)?null:zp(n,t)}function Wp(n,t,e){const i=Io(n,t);return i?e.fromLeftIn+e.widthIn/2<(i[0][1]+i[1][0])/2?i[0]:i[1]:[0,n.walls[t].frameLengthIn]}function xr(n,t,e){const[i,s]=Wp(n,t,e);return s-i<88?3:4}function gc(n,t,e){const i=n.walls[t],s=i.openings[e],[o,r]=Wp(n,t,s);let a=o+Xt,l=r-Xt;for(const[c,d]of i.openings.entries())c!==e&&(d.fromLeftIn+d.widthIn<=s.fromLeftIn+.01?a=Math.max(a,d.fromLeftIn+d.widthIn+Xt):d.fromLeftIn>=s.fromLeftIn+s.widthIn-.01&&(l=Math.min(l,d.fromLeftIn-Xt)));return[a,l]}const je=n=>({ok:!1,why:n}),sn={ok:!0};function Uh(n,t,e,i){const s=n.walls[t].openings[e],[o,r]=gc(n,t,e),a=Math.min(Math.max(s.fromLeftIn+i,o),r-s.widthIn);return Math.abs(a-s.fromLeftIn)<.01?je(i<0?"It can't go further left.":"It can't go further right."):(s.fromLeftIn=mn(a),sn)}function Nh(n,t,e,i){const s=n.walls[t].openings[e];if(!pi(s))return je("Only heavy duty windows have panes.");if(!Nn[i])return je("A window has 1 to 4 panes.");if(i>xr(n,t,s))return je(`This part of the wall takes a window of up to ${xr(n,t,s)} panes.`);const o=Nn[i],[r,a]=gc(n,t,e);if(a-r<o-.01)return je(`A ${i}-pane window needs ${Math.round(o)}in and there's only ${Math.floor(a-r)}in here.`);let l=s.fromLeftIn;return l+o>a&&(l=a-o),l<r&&(l=r),Object.assign(s,{fromLeftIn:mn(l),widthIn:mn(o),panes:i,type:`joinery_window_${i}_pane`,label:`${i}-pane window`}),sn}function Xp(n,t,e){var s;const i=n.walls[t].openings[e];if(i.kind!=="window")return je("Only windows open.");if(n.summer)return i.opening=!i.opening,i.label=hs[n.summer.model].winLabel+(i.opening?", opening":""),sn;if(hc(i))return i.casement||i.topHung?je("This window always opens."):(i.opening=!i.opening,i.opening?((s=n.studio)==null?void 0:s.model)!=="Foxton"&&(i.transomIn=mn(1300*Ui)):delete i.transomIn,i.label=i.opening?"UPVC window":"UPVC window, fixed",sn);if(/^w_pot/.test(i.type??""))return i.opening=!i.opening,i.type=i.opening?"w_pot_o":"w_pot_f",sn;if(!pi(i)){const o=Nn[1],[r,a]=gc(n,t,e);if(a-r<o-.01)return je(`An opening window needs ${Math.round(o)}in and there's only ${Math.floor(a-r)}in here.`);let l=i.fromLeftIn;return l+o>a&&(l=a-o),l<r&&(l=r),Object.assign(i,{fromLeftIn:mn(l),widthIn:mn(o),panes:1,type:"joinery_window_1_pane",label:"1-pane window",opening:!0}),sn}return i.opening=!i.opening,sn}const a0=["Match cladding","Anthracite","White","Black"];function l0(n,t){return n.studio?(n.studio.fascia=t,sn):je("Shed fascias are made from the cladding.")}const c0=["Anthracite","White","Black"];function d0(n,t){return n.studio?(n.studio.upvc=t,sn):je("Only garden rooms have UPVC doors and windows.")}function h0(n,t,e){const i=n.walls[t].openings[e];return i.kind==="window"?je("Our windows are hung from the top."):(i.hinges=i.hinges==="L"?"R":"L",sn)}function qp(n,t,e){const i=se.reduce((s,o)=>s+n.walls[o].openings.filter(r=>r.kind==="door").length,0);return n.walls[t].openings[e].kind==="door"&&i===1?je("A building needs at least one door."):(n.walls[t].openings.splice(e,1),sn)}function Du(n,t,e,i){const s=n.walls[t],o=r0(s.openings).map(({o:l})=>[l.fromLeftIn-Xt,l.fromLeftIn+l.widthIn+Xt]);if(i&&pc(n)===1)for(const l of mc(n,t))o.push([l[0]-Xt,l[1]+Xt]);const r=Io(n,t);r&&o.push([r[0][1]-Xt,r[1][0]+Xt]),o.sort((l,c)=>l[0]-c[0]);let a=Xt;for(const[l,c]of o){if(a+e<=l+.01)return mn(a);a=Math.max(a,c)}return a+e<=s.frameLengthIn-Xt+.01?mn(a):null}const u0=[0,2,3,4],Yp=n=>{var t,e,i;return((t=n.summer)==null?void 0:t.model)==="Kelmarsh"||((e=n.summer)==null?void 0:e.model)==="Welford"||((i=n.summer)==null?void 0:i.model)==="Elkington"};function f0(n,t){return!n.summer||!Yp(n)?je("This building doesn't come with a verandah."):(t?n.summer.verandahFt=t:delete n.summer.verandahFt,sn)}const sa=18.8,jp=n=>({kind:"window",type:n?"w_pot_o":"w_pot_f",label:"Potting window",widthIn:sa,heightIn:41.3,fromLeftIn:0,opening:n,hinges:"R"});function Oh(n){if(n.summer){const o=n.summer.model,r=hs[o];return[{key:r.door,kind:"door",label:r.doorLabel,make:()=>Ph(o)},{key:`${r.win}_f`,kind:"window",label:`${r.winLabel}, fixed`,make:()=>wa(o,!1)},{key:`${r.win}_o`,kind:"window",label:`${r.winLabel}, opening`,make:()=>wa(o,!0)}]}if(rn(n)){const o=mn(1930*Ui),r=(l,c,d)=>()=>({kind:"window",type:"upvc_window",label:`UPVC window${c?"":", fixed"}`,widthIn:mn(l*Ui),heightIn:o,fromLeftIn:0,opening:c,hinges:"R",...d?{transomIn:mn(d*Ui)}:{}}),a=n.studio.model==="Foxton";return[{key:"upvc_dbl",kind:"door",label:"UPVC double doors (1500mm)",make:()=>({kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:mn(1500*Ui),heightIn:o,fromLeftIn:0,hinges:"R"})},{key:"sd_dbl",kind:"door",label:"Super Duty double doors",make:()=>({kind:"door",type:"sd_dbl",label:"Super Duty double doors",widthIn:mn(1500*Ui),heightIn:o,fromLeftIn:0,hinges:"R"})},...a?[{key:"upvc_win",kind:"window",label:"UPVC window, top opening (600mm)",make:r(600,!0)}]:[{key:"upvc_fix10",kind:"window",label:"UPVC window, fixed (1000mm)",make:r(1e3,!1)},{key:"upvc_top10",kind:"window",label:"UPVC window, top opening (1000mm)",make:r(1e3,!0,1300)}]]}const t=Ua(n),e=(o,r,a)=>()=>({kind:"door",type:o,label:r,widthIn:a,heightIn:68.5,fromLeftIn:0,hinges:"R"}),i=(o,r)=>()=>({kind:"window",type:`joinery_window_${o}_pane`,label:`${o}-pane window`,widthIn:mn(Nn[o]),heightIn:25.98,fromLeftIn:0,panes:o,opening:r,hinges:"R"}),s=/super|22mm/i.test(n.cladding??"")?[{key:"d_sd_dbl",kind:"door",label:"Super Duty double doors (60in)",make:e("d_sd_dbl","Super Duty Double Door",60.5)},{key:"d_sd",kind:"door",label:"Super Duty single door (30in)",make:e("d_sd","Super Duty Door",30)}]:[{key:"d_std",kind:"door",label:"Single door",make:e("d_std","Standard Shed Door",25.98)},{key:"d_std30",kind:"door",label:"Wide single door (30in)",make:e("d_std30","Standard Shed Door (30in)",30)},{key:"d_std_dbl",kind:"door",label:"Double doors",make:e("d_std_dbl","Double Shed Door",53.5)}];if(n.potting)for(const o of[!1,!0])s.push({key:o?"w_pot_o":"w_pot_f",kind:"window",label:`Potting window, ${o?"opening":"fixed"}`,make:()=>jp(o)});else if(t)for(const o of[1,2,3,4])s.push({key:`w${o}`,kind:"window",label:`${o}-pane window`,make:i(o,!1)});else s.push({key:"w_std",kind:"window",label:"Window",make:()=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:0,opening:!1,hinges:"R"})}),s.push({key:"w_open",kind:"window",label:"Opening window",make:i(1,!0)});return s}function Kp(n,t,e){const i=Oh(n).find(o=>o.key===e);if(!i)return je("That item isn't available on this building.");const s=i.make();if(s.kind==="window"&&pi(s)&&(s.panes??1)>1){const o=Du(n,t,s.widthIn,!1);if(o===null)return je(`There's no room for a ${s.panes}-pane window on this wall.`);if(s.fromLeftIn=o,s.panes>xr(n,t,s))return je(`This part of the wall takes a window of up to ${xr(n,t,s)} panes.`)}else{const o=Du(n,t,s.widthIn,s.kind==="window"&&!pi(s)&&!n.summer);if(o===null)return je(`There's no room for ${s.kind==="door"?"a door":"another window"} on this wall.`);s.fromLeftIn=o}if(s.kind==="door"&&!n.summer){const o=n.walls[t].frameLengthIn,r=mn(o-Xt-s.widthIn),a=n.walls[t].openings.some(d=>d.fromLeftIn<r+s.widthIn+Xt&&d.fromLeftIn+d.widthIn+Xt>r),l=Io(n,t),c=l&&r<l[0][1]&&r+s.widthIn>l[1][0];!a&&!c&&(s.fromLeftIn=r)}return s.added=!0,n.walls[t].openings.push(s),sn}const us=(n,t)=>n.walls[t].openings.filter(e=>e.kind==="window").sort((e,i)=>e.fromLeftIn-i.fromLeftIn);function Fh(n,t,e){const i=n.walls[t],s=i.frameLengthIn,o=us(n,t),r=Io(n,t),a=Xt/2;if(!o.length)return je("There are no windows on this wall.");const l=i.openings.filter(g=>g.kind!=="window").map(g=>[g.fromLeftIn-Xt,g.fromLeftIn+g.widthIn+Xt]);if(!n.summer&&pc(n)===1&&!o.every(pi))for(const[g,m]of mc(n,t))l.push([g-a,m+a]);r&&l.push([r[0][1]-Xt,r[1][0]+Xt]),l.sort((g,m)=>g[0]-m[0]);const c=[];let d=Xt;for(const[g,m]of l)g-d>1&&c.push([d,g]),d=Math.max(d,m);s-Xt-d>1&&c.push([d,s-Xt]);const h=g=>g.reduce((m,_)=>m+_.widthIn,0)+(g.length-1)*Xt,u=(g,m,_)=>{const f=[],x=_?[...g].reverse():g,w=_?[...m].reverse():m;let v=0;for(const[E,A]of w){let T=_?A:E;for(;v<x.length&&(_?T-x[v].widthIn>=E-.01:T+x[v].widthIn<=A+.01);)f.push(_?T-x[v].widthIn:T),T+=(_?-1:1)*(x[v].widthIn+Xt),v++}return v<x.length?null:_?f.reverse():f};let p=null;if(e!=="middle")p=u(o,c,e==="right");else{const g=s/2,m=h(o),_=c.find(([x,w])=>x<=g-m/2+.01&&w>=g+m/2-.01),f=l.find(([x,w])=>x<g&&w>g);if(_)p=u(o,[[g-m/2,g+m/2]],!1);else if(f){const x=c.filter(v=>v[1]<=f[0]+.01),w=c.filter(v=>v[0]>=f[1]-.01);for(const v of[Math.ceil(o.length/2),Math.floor(o.length/2),...o.map((E,A)=>A),o.length]){const E=v?u(o.slice(0,v),x,!0):[],A=v<o.length?u(o.slice(v),w,!1):[];if(E&&A){p=[...E,...A];break}}}if(!p){const x=c.filter(([w,v])=>v-w>=m-.01).map(([w,v])=>Math.min(Math.max(g-m/2,w),v-m)).sort((w,v)=>Math.abs(w+m/2-g)-Math.abs(v+m/2-g));p=x.length?u(o,[[x[0],x[0]+m+.01]],!1):u(o,c,!1)}}return p?(o.every((g,m)=>Math.abs(g.fromLeftIn-p[m])<.02)||o.forEach((g,m)=>{g.fromLeftIn=mn(p[m])}),sn):je("They won't all fit there. Take one off first.")}const p0=n=>se.reduce((t,e)=>t+us(n,e).reduce((i,s)=>i+(pi(s)?s.panes??1:1),0),0),m0=n=>se.reduce((t,e)=>t+us(n,e).filter(i=>i.opening).length,0),Bh=n=>[...se].sort((t,e)=>us(n,e).length-us(n,t).length);function g0(n){const t=Bh(n);if(Ua(n)&&!n.summer&&!n.potting){for(const i of t)for(const s of us(n,i))if(Nh(n,i,n.walls[i].openings.indexOf(s),(s.panes??1)+1).ok)return sn}const e=Oh(n).find(i=>i.kind==="window").key;for(const i of t)if(Kp(n,i,e).ok)return sn;return je("There's no room left for another window.")}function _0(n){const t=Bh(n)[0],e=us(n,t).pop();if(!e)return je("There are no windows to take off.");const i=n.walls[t].openings.indexOf(e);return pi(e)&&Ua(n)&&(e.panes??1)>1?Nh(n,t,i,(e.panes??1)-1):qp(n,t,i)}function Zp(n,t,e,i){const s=n.walls[t].openings[e];if(!!s.opening===i)return sn;if(i||Ua(n)||n.summer||n.studio||!pi(s))return Xp(n,t,e);const o=s.fromLeftIn+s.widthIn/2;return delete s.panes,Object.assign(s,{type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:mn(o-8.76),opening:!1}),sn}function v0(n,t){let e=t>0?"They all open already.":"None of them open.";for(const i of Bh(n))for(const s of t>0?us(n,i):us(n,i).reverse()){if(!!s.opening==t>0)continue;const o=Zp(n,i,n.walls[i].openings.indexOf(s),t>0);if(o.ok)return o;e=o.why}return je(e)}function w0(n,t){for(const e of se){const i=n.walls[e].openings.findIndex(h=>h.kind==="door");if(i<0)continue;const s=n.walls[e].openings[i],o=n.walls[e].frameLengthIn,[r,a]=gc(n,e,i),l=s.fromLeftIn+s.widthIn/2;if(a-r<t.widthIn-.01)return je(`That door needs ${Math.round(t.widthIn)}in and there's only ${Math.floor(a-r)}in here. Move or take off a window first.`);const c=o-s.fromLeftIn-s.widthIn<3,d=c?o-Xt-t.widthIn:s.fromLeftIn<3?Xt:l-t.widthIn/2;return Object.assign(s,t,{fromLeftIn:mn(Math.min(Math.max(d,r),a-t.widthIn))}),sn}return je("There's no door to change.")}function zh(n){const t=[];for(const e of se){const i=Io(n,e);for(const s of n.walls[e].openings)i&&s.fromLeftIn<i[0][1]&&s.fromLeftIn+s.widthIn>i[1][0]&&t.push(`${e}: the ${s.label??s.kind} crosses the join in the middle of the wall.`),pi(s)&&(s.panes??1)>xr(n,e,s)&&t.push(`${e}: a ${s.panes}-pane window is too wide for this part of the wall; ${xr(n,e,s)} panes is the most.`)}if(!n.summer)for(const e of se)for(const i of n.walls[e].openings)i.kind==="window"&&!pi(i)&&pc(n)===1&&mc(n,e).some(s=>i.fromLeftIn<s[1]&&i.fromLeftIn+i.widthIn>s[0])&&t.push(`${e}: ${i.label??"window"} sits where the truss goes. Move it to one side.`);return t}function ku(n){return rn(n)?"Garden room changes are priced by the office once you've saved them.":Ih(n)?"Summer house changes are priced by the office once you've saved them.":null}function x0(n){const t=n.type??"";return/sd_dbl/.test(t)?is.superDutyDoubleDoor:/sd/.test(t)?is.superDutyDoor:/dbl/.test(t)?is.doubleDoor:/std30|stable/.test(t)?is.door+35:is.door}function y0(n){return pi(n)?s0[n.panes??1]+(n.opening?is.opening:0):is.shiplapWindow+(n.opening?is.opening:0)}const Al=n=>n.kind==="door"?x0(n):y0(n),$r={summerWindow:79,summerSingle:242,summerDouble:305,potting:90,pottingOpen:120};function Jp(n,t,e=!0){return n.summer?t.kind==="door"?t.widthIn<36?$r.summerSingle:$r.summerDouble:$r.summerWindow+(t.opening&&e?is.opening:0):/^w_pot/.test(t.type??"")?t.opening?$r.pottingOpen:$r.potting:Al(t)}function M0(n,t,e){const i=u=>se.flatMap(p=>u.walls[p].openings),s=i(n),o=i(t),r=u=>s.find(p=>p.id===u.id),a=u=>Jp(t,u,e),l=s.filter(u=>!o.some(p=>p.id===u.id)).sort((u,p)=>a(p)-a(u)),c=[],d=(u,p)=>{if(p<=0)return;const g=c.find(m=>m.label===u&&m.price/m.n===p);g?(g.n++,g.price+=p):c.push({label:u,price:p,n:1})},h=u=>`${u.label??u.kind}${u.opening&&!/opening/i.test(u.label??"")?", opening":""}`;for(const u of[...o].sort((p,g)=>a(g)-a(p))){let p=r(u);if(!p){const g=l.findIndex(m=>m.kind===u.kind);g>=0&&(p=l.splice(g,1)[0])}d(p?`${h(u)} instead of ${h(p).toLowerCase()}`:`Extra ${h(u).toLowerCase()}`,a(u)-(p?a(p):0))}return c.map(u=>({label:u.n>1?`${u.label}, ${u.n} of them`:u.label,price:u.price,what:u.label,n:u.n}))}function $h(n,t,e){var o,r;const i=[];let s=0;if(e){const a=M0(n,t,e.openers);return{total:a.reduce((l,c)=>l+c.price,0),lines:i,priced:a}}if(rn(t)||Ih(t)){const a=((o=t.summer)==null?void 0:o.verandahFt)??0;a!==(((r=n.summer)==null?void 0:r.verandahFt)??0)&&i.push(a?`${a}ft verandah, priced by the office`:"No verandah"),lr(t)!==lr(n)&&i.push(`Fascias: ${lr(t).toLowerCase()}`),fo(t)!==fo(n)&&i.push(`UPVC: ${fo(t).toLowerCase()} outside`);for(const l of se){const c=n.walls[l].openings;for(const d of t.walls[l].openings)c.some(h=>h.id===d.id)||i.push(`${l}: added ${d.label??d.kind}, priced by the office`);if(t.summer)for(const d of t.walls[l].openings){const h=c.find(u=>u.id===d.id);h&&!!d.opening!=!!h.opening&&d.opening&&i.push(`${l}: window made to open, priced by the office`)}}return{total:0,lines:i}}for(const a of se){const l=n.walls[a].openings;for(const c of t.walls[a].openings){const d=c.id,h=d!==void 0?l.find(p=>p.id===d):void 0,u=h?Math.max(0,Al(c)-Al(h)):Al(c);u>0&&(s+=u,i.push(`${a}: ${h?"changed":"added"} ${c.label??c.kind}, £${u}`))}}return{total:s,lines:i}}function Qp(n){let t=0;for(const e of se)for(const i of n.walls[e].openings)i.id??(i.id=`o${t++}`);return n}function Hs(n){const t=Zn(n);for(const e of se)for(const i of t.walls[e].openings)delete i.id,delete i.added;return t}const Uu=(n,t=1)=>t<=0?[]:Array.from({length:t},(e,i)=>-n/2+n*(i+1)/(t+1)),qe=1.5;function b0(n,t){const e=JSON.parse(JSON.stringify(n)),i=[],{isPent:s}=t;if(s&&e.walls.front)for(const o of e.walls.front.openings.filter(r=>r.kind==="door")){const r=e.walls.front.frameLengthIn,a=r-o.fromLeftIn-o.widthIn;a>2&&a<12&&(o.fromLeftIn=r-qe-o.widthIn,i.push("front: door moved hard right"))}if(s&&Math.floor(t.lengthFeet)===6&&e.walls.front){const o=e.walls.front,r=o.openings.filter(a=>a.kind==="window");r.length>1&&(o.openings=o.openings.filter(a=>a.kind!=="window"||a===r[0]),i.push("front: 6ft pent front, one window"))}for(const[o,r]of Object.entries(e.walls)){const a=r.frameLengthIn,l=r.openings;if(a>142||!l.length)continue;const c=l.find(g=>g.kind==="door");if(c){const m=(s?["front","back"]:["left","right"]).includes(o)&&Number(t.truss)===1?Uu(a,Number(t.truss)).map(w=>[w+a/2-qe,w+a/2+qe]):[],_=l.filter(w=>w.kind==="window"&&w.fromLeftIn<c.fromLeftIn).sort((w,v)=>w.fromLeftIn-v.fromLeftIn);let f=qe,x=!1;for(const w of _){for(const[v,E]of m)f-qe/2<E-.05&&f+w.widthIn+qe/2>v+.05&&(f=E+qe/2);Math.abs(w.fromLeftIn-f)>.05&&(x=!0),w.fromLeftIn=f,f+=w.widthIn+qe}x&&i.push(`${o}: windows hard left`);continue}const d=[...l].sort((g,m)=>g.fromLeftIn-m.fromLeftIn);if(!d.every((g,m)=>!m||g.fromLeftIn-(d[m-1].fromLeftIn+d[m-1].widthIn)<=3.1))continue;const h=d[0].fromLeftIn,u=d[d.length-1].fromLeftIn+d[d.length-1].widthIn-h,p=[qe,(a-u)/2,a-qe-u].sort((g,m)=>Math.abs(g-h)-Math.abs(m-h))[0];if(Math.abs(p-h)>.05){for(const g of d)g.fromLeftIn+=p-h;i.push(`${o}: windows ${p===qe?"hard left":Math.abs(p-(a-qe-u))<.01?"hard right":"centred"}`)}}if(Number(t.truss)===1)for(const o of s?["front","back"]:["left","right"]){const r=e.walls[o];if(!r)continue;const a=r.frameLengthIn;if(a>142)continue;const l=Uu(a,Number(t.truss)).flatMap(h=>[h+a/2-qe,h+a/2+qe]),c=[...r.openings].sort((h,u)=>h.fromLeftIn-u.fromLeftIn),d=[];for(const h of c){const u=d[d.length-1],p=u==null?void 0:u[u.length-1];h.kind==="window"&&(p==null?void 0:p.kind)==="window"&&h.fromLeftIn-(p.fromLeftIn+p.widthIn)<=3.1?u.push(h):d.push([h])}for(const h of d){if(h[0].kind!=="window")continue;const u=h[0].fromLeftIn,p=h[h.length-1].fromLeftIn+h[h.length-1].widthIn;if(!l.some(f=>f>u-qe/2-4&&f<p+qe/2+4&&Math.abs(f-(u-qe/2))>.05&&Math.abs(f-(p+qe/2))>.05))continue;const m=l.flatMap(f=>[f-qe/2-p,f+qe/2-u]).filter(f=>{const x=u+f,w=p+f;return x>=qe&&w<=a-qe&&!l.some(v=>v>x&&v<w)&&!c.some(v=>!h.includes(v)&&v.fromLeftIn<w+qe&&v.fromLeftIn+v.widthIn>x-qe)});if(!m.length){i.push(`${o}: windows clash with the truss and cannot move clear, check`);continue}const _=m.sort((f,x)=>Math.abs(f)-Math.abs(x))[0];for(const f of h)f.fromLeftIn+=_;i.push(`${o}: windows moved ${Math.abs(_).toFixed(1)}in so the truss upright is their side`)}}return{record:e,notes:i}}const Nu=[[4,3,44,35,1],[4,4,44,47,1],[5,5,56,59,2],[6,4,68,47,2],[7,5,80,59,3],[6,6,68,70,2],[8,5,91,59,4],[8,6,91,70,4],[7,7,80,82,3],[9,7,103,82,4],[10,6,116,70,4],[8,8,91,94,4],[10,8,116,94,4],[12,8,139,94,6],[12,5,139,59,4],[14,8,163,94,6],[7,9,80,106,3],[12,6,139,70,6],[10,10,116,118,4],[12,10,139,118,6]].map(([n,t,e,i,s])=>({lengthFeet:n,widthFeet:t,lengthIn:e,widthIn:i,windows:s})),zn=17.52,S0=25.98,$n=n=>Math.round(n*100)/100;function Ou(n){const t=/^\s*(\d+(?:\.\d+)?)\s*mm/i.exec(n),e=/^\s*(\d+(?:\.\d+)?)\s*m(?![a-z])/i.exec(n);if(t)return Math.round(Number(t[1])/304.8*100)/100;if(e)return Math.round(Number(e[1])/.3048*100)/100;const i=/^\s*(\d+(?:\.\d+)?)\s*(?:ft|feet|foot|'(?!'))?\s*,?\s*(?:(\d+(?:\.\d+)?)\s*(?:"|''|in|\u2033|$))?/i.exec(n);return i?Number(i[1])+(i[2]?Number(i[2])/12:0):null}const E0={3:1,4:1,5:2,6:2,7:3,8:4,9:4,10:4,11:4,12:6,13:6};function tm(n){const t=Math.floor(n+.01);return t>=14?2*tm(Math.min(13,Math.floor(t/2))):E0[Math.max(3,t)]??1}const Fu=40;function xa(n){var o;const[t,e]=(n||"").replace(/[\u2018\u2019\u2032]/g,"'").replace(/[\u201c\u201d\u2033]/g,'"').split(/\s*[x\u00d7]\s*/i);if(!t||!e)return null;const i=Ou(t),s=Ou(e);return!i||!s||i<2||s<2||i>Fu||s>Fu?null:Nu.find(r=>r.lengthFeet===i&&r.widthFeet===s)??{lengthFeet:i,widthFeet:s,lengthIn:Dh(i),widthIn:kh(s),windows:((o=Nu.find(r=>r.lengthFeet===i))==null?void 0:o.windows)??tm(i)}}function T0(n,t,e,i,s,o,r=!1){const a=(n-3)/2,l=t/2,c=[],d=(g,m)=>({kind:"window",type:`joinery_window_${g}_pane`,label:`${g}-pane window`,widthIn:$n(Nn[g]),heightIn:25.98,fromLeftIn:$n(m),panes:g,opening:!1,hinges:"R"}),h=g=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:zn,heightIn:23.5,fromLeftIn:$n(g),opening:!1,hinges:"R"}),u=g=>g*zn+(g-1)*Xt,p=g=>Math.max(0,Math.floor((g+Xt)/(zn+Xt)));return[0,n-a].forEach((g,m)=>{const _=g+a/2,f=o&&m===1,x=f?g+a-Xt-o.widthIn-Xt:g+a-Xt,w=g+Xt;if(i){const E=Math.floor(l+.01);let A=r?[f?1:3]:f?E<=4?[]:E<=6?[1]:E===7?[2]:E<=9?[3]:E<=11?[4]:[3,1]:E<=4?[1]:E<=6?[2]:E===7?[3]:E<=11?[4]:[3,3];const T=M=>M.reduce((y,b)=>y+Nn[b],0)+(M.length-1)*Xt;for(;A.length&&T(A)>x-w+.01;)A=A[0]>1?[A[0]-1,...A.slice(1)]:A.slice(1);if(!A.length)return;if(A.length===2&&!f){const M=Nn[A[0]];c.push(d(A[0],_-2.25-M),d(A[1],_+2.25));return}let I=o?w:r?m?w:x-T(A):_-T(A)/2;for(const M of A)c.push(d(M,I)),I+=Nn[M]+Xt;return}const v=Math.min(o?Math.ceil(e/2):Math.round(e/2),p(x-w));if(v)if(o){let E=w,A=v;const T=_-1.5,I=_+1.5;for(;A&&E+zn<=x+.01;){if(s&&E+zn+Xt/2>T+.05&&E<I){E=I+Xt/2;continue}c.push(h(E)),E+=zn+Xt,A--}}else if(s&&v%2===0)for(let E=0;E<v/2;E++)c.push(h(_-2.25-u(v/2)+E*(zn+Xt)),h(_+2.25+E*(zn+Xt)));else for(let E=0;E<v;E++)c.push(h((s?_-u(v)/2:m?g+.75:g+a-.75-u(v))+E*(zn+Xt)))}),c.sort((g,m)=>g.fromLeftIn-m.fromLeftIn)}function A0(n,t,e,i){const s=t>142?[[e,(t-3)/2],[t-(t-3)/2,i]]:[[e,i]],o=[];let r=n;return s.forEach(([a,l],c)=>{const d=l-a<88-2*Xt?3:4;let h=Math.min(d,c===s.length-1?r:Math.ceil(r/(s.length-c)));for(;h>0&&Nn[h]>l-a-2*Xt;)h--;if(h<1)return;r-=h;const u=Nn[h];o.push({kind:"window",type:`joinery_window_${h}_pane`,label:`${h}-pane window`,widthIn:$n(u),heightIn:25.98,fromLeftIn:$n(a+(l-a-u)/2),panes:h,opening:!1,hinges:"R"})}),o}function Hh(n){var x,w,v;let t=xa(n.size);if(!t)return null;const e=/pent/i.test(n.roof);!e&&t.widthFeet>14&&t.widthFeet>t.lengthFeet&&(t=xa(`${t.widthFeet} x ${t.lengthFeet}`));const i=/heavy|super|loglap/i.test(n.cladding);t.lengthFeet*t.widthFeet>59;const s=t.lengthIn,o=t.widthIn,r={front:{frameLengthIn:e?s:o,openings:[]},back:{frameLengthIn:e?s:o,openings:[]},left:{frameLengthIn:e?o:s,openings:[]},right:{frameLengthIn:e?o:s,openings:[]}},a=((x=n.door)==null?void 0:x.widthIn)??S0,l={kind:"door",type:((w=n.door)==null?void 0:w.type)??"d_std",label:((v=n.door)==null?void 0:v.label)??"Standard Shed Door",widthIn:a,heightIn:68.5,fromLeftIn:0,hinges:"R"};t.lengthFeet*t.widthFeet,Math.max(t.lengthFeet,t.widthFeet),Math.min(t.lengthFeet,t.widthFeet);const c=/super|22mm/i.test(n.cladding)&&t.lengthFeet>10&&s<=142,d=s>142||c,h=Hp(t.lengthFeet,t.widthFeet,d),u=d?h*2:h,p=E=>{if(E<=142)return u!==1?[]:[[E/2-1.5,E/2+1.5]];const A=(E-3)/2;return[[A-.75,E-A+.75]].sort((I,M)=>I[0]-M[0])},g=(E,A)=>Array.from({length:E},(T,I)=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:zn,heightIn:23.5,fromLeftIn:$n(A+I*(zn+Xt)),opening:!1,hinges:"R"})),m=(E,A)=>Math.max(0,Math.floor((A-E+Xt)/(zn+Xt)));if(d){l.fromLeftIn=$n(e?s-Xt-a:(o-a)/2);const E=T0(s,t.lengthFeet,t.windows,i,h,e?l:null,c);e?r.front.openings=[...E,l]:(r.front.openings=[l],r.right.openings=E)}else if(e){l.fromLeftIn=$n(s-Xt-a);const E=l.fromLeftIn-Xt;let A=t.lengthFeet===6?1:t.lengthFeet===12&&!i?u>=2?4:5:t.lengthFeet===10&&!i?3:t.windows,T=[];if(i){const I=Math.floor(t.lengthFeet+.01),M=I<=4?[]:I<=6?[1]:I===7?[2]:I<=9?[3]:I<=11?[4]:[3,1],y=(P,k)=>({kind:"window",type:`joinery_window_${P}_pane`,label:`${P}-pane window`,widthIn:$n(Nn[P]),heightIn:25.98,fromLeftIn:$n(k),panes:P,opening:!1,hinges:"R"}),b=(P,k)=>{for(;P>0&&Nn[P]>k+.01;)P--;return P};if(u===1&&M.length){const P=s/2,k=b(M[0],Math.min(P-2.25,E)-Xt),C=M[0]-k>1||M.length>1?b(1,E-(P+2.25)):0;k&&T.push(y(k,Xt)),C&&T.push(y(1,P+2.25))}else{let P=Xt;for(const k of M){const C=b(k,E-P);C&&(T.push(y(C,P)),P+=Nn[C]+Xt)}}r.front.openings=[...T,l]}else{const I=p(s);let M=Xt;for(const[y,b]of[...I,[E+Xt,E+Xt]]){const P=Math.min(A,m(M,y-Xt/2));if(T.push(...g(P,M)),A-=P,M=b+Xt/2,!A)break}}for(const I of T)I.kind==="window"&&!i&&(I.fromLeftIn=$n(I.fromLeftIn));r.front.openings=[...T,l]}else if(l.fromLeftIn=$n((o-a)/2),r.front.openings=[l],i&&t.lengthFeet===12&&s<=142){const E=Nn[3],A=s/2,T=A-1.5,I=A+1.5,M=y=>({kind:"window",type:"joinery_window_3_pane",label:"3-pane window",widthIn:$n(E),heightIn:25.98,fromLeftIn:$n(y),panes:3,opening:!1,hinges:"R"});r.right.openings=[M(T-.75-E),M(I+.75)]}else if(i)r.right.openings=A0(t.windows,s,Xt,s-Xt);else{const E=p(s);if(E.length){const A=[0,...E.flatMap(([b,P])=>[b,P]),s],T=[];for(let b=0;b<A.length;b+=2)T.push([A[b]+(b?.75:Xt),A[b+1]-(b+1<A.length-1?.75:Xt)]);let I=t.windows;const M=T.map(()=>0);for(;I>0;){let b=-1;if(T.forEach(([P,k],C)=>{M[C]<m(P,k)&&(b<0||M[C]<M[b])&&(b=C)}),b<0)break;M[b]++,I--}const y=[];T.forEach(([b,P],k)=>{const C=M[k];if(!C)return;const z=C*zn+(C-1)*Xt,V=k===0?P-z:b;y.push(...g(C,V))}),r.right.openings=y}else{const A=Math.min(t.windows,m(Xt,s-Xt)),T=A*zn+(A-1)*Xt;r.right.openings=g(A,(s-T)/2)}}const _=/weather|feather|sawn/i.test(n.cladding)&&t.widthFeet<10?-204:/super|22mm/i.test(n.cladding)?101:0,f={roof:e?"pent":"apex",cladding:n.cladding,eavesMm:1880+_,ridgeMm:2184+_,walls:r};return d||e&&i?f:b0(f,{isPent:e,lengthFeet:t.lengthFeet,truss:u}).record}const R0="https://vsjamjfbrjonlzeccgyk.supabase.co/functions/v1/customer-order",Bu="sb_publishable_vccWIAc5BR2Mj79krrqFYQ_ydAMi5-y",zu="https://crm.insheds.uk",bd="01858 575618";function C0(n){const t=/(?:^#|&)order=([0-9a-f]{64})(?:&|$)/.exec(n);return t?t[1]:null}async function ko(n){const t=await fetch(R0,{method:"POST",headers:{"Content-Type":"application/json",apikey:Bu,Authorization:`Bearer ${Bu}`},body:JSON.stringify(n)});let e=null;try{e=await t.json()}catch{}if(!t.ok)throw new Error((e==null?void 0:e.message)||`Something went wrong. Please call us on ${bd}.`);return e}const ni=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Uo=n=>`£${(Math.round(n*100)/100).toLocaleString("en-GB",{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})}`,I0=n=>n?new Date(n+"T12:00:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}):"",L0={view:"Have a look at your building and add any extras. Nothing to pay now: we'll email you a week before we build it to confirm and pay the balance.",confirm:"Please check your building and confirm it. Once confirmed, you can pay the balance.",pay:"Thanks for confirming. You can now pay the balance.",locked:"Your order is confirmed and paid. To change anything, please call us."};async function P0(n,t,e){let i=null,s=!1,o="",r=!1;const a=c=>{if(r=!1,!c&&(i!=null&&i.standard)){const d=Hh(i.standard);if(d){e.show(d,!1);return}}e.show(c,!!(i!=null&&i.canEditDesign)&&!!c)};e.onChange(()=>{i!=null&&i.canEditDesign&&!r&&(r=!0,l())});const l=()=>{if(!i)return;const c=i,d=c.addons.filter(h=>h.price!=null);t.innerHTML=`
      <div class="head">Hello ${ni(c.firstName)}</div>
      <div class="sub">Your ${ni(c.building)} · order ${ni(c.reference)}</div>
      <p class="note">${ni(L0[c.stage])}</p>
      ${o?`<div class="msg">${ni(o)}</div>`:""}
      <div class="wall"><b>Your order</b>
        <table class="ord">${c.lines.map(h=>`<tr><td>${ni(h.description)}</td><td>${Uo(h.total)}</td></tr>`).join("")}
          <tr class="tot"><td>Total</td><td>${Uo(c.total)}</td></tr>
          <tr><td>Paid</td><td>${Uo(c.paid)}</td></tr>
          <tr class="tot"><td>Balance</td><td>${Uo(c.balance)}</td></tr></table>
        ${c.balanceDue&&c.balance>0?`<div class="note">Balance due by ${ni(I0(c.balanceDue))}.</div>`:""}
      </div>
      ${d.length?`<div class="wall"><b>Extras you can add</b>
        ${c.addonsLine?`<div class="note">${ni(c.addonsLine)}</div>`:""}
        ${d.map(h=>`<div class="addon"><div><b>${ni(h.label)}</b> · ${Uo(h.price)}<div class="note">${ni(h.pitch)}</div></div>
          ${h.available&&c.addonsOpen?`<button class="b go" data-add="${ni(h.code)}" ${s?"disabled":""}>Add</button>`:`<span class="note">${h.blocked==="already_added"?"On your order":"Not available"}</span>`}</div>`).join("")}
        <div class="note">Extras go on your bill; you pay for them with the balance.</div></div>`:""}
      ${!c.design&&c.standard?`<p class="note">The 3D shows the standard layout for your size. If yours is different, we have it on your order; call us if you'd like to change it.</p>`:""}
      ${c.canEditDesign&&c.design?`<div class="wall"><b>Change your doors and windows</b>
        <div class="note">Move, add or change them in the list below. Moving is free; anything extra is added to your bill when you save.</div>
        ${r?`<div class="msg">You have changes that aren't saved yet.</div><button class="big" data-act="save" ${s?"disabled":""}>Save my changes</button><button class="b" data-act="undo" ${s?"disabled":""}>Undo my changes</button>`:""}</div>`:""}
      ${c.canConfirm?`<button class="big" data-act="confirm" ${r?'disabled title="Save or undo your changes first"':""} ${s?"disabled":""}>Confirm my building</button>`:""}
      ${c.canPay?`<button class="big" data-act="pay" ${s?"disabled":""}>Pay ${Uo(c.balance)} now</button>`:""}
      <p class="note">Questions? Call us on ${bd}.</p>`};if(t.addEventListener("click",async c=>{const d=c.target,h=d.dataset.add,u=d.dataset.act;if(!(!h&&!u||s)){s=!0,o="",l();try{if(h)i=(await ko({action:"add-extra",token:n,code:h})).order,o="Added to your order.";else if(u==="save")try{i=(await ko({action:"save_design",token:n,baseVersion:i.designVersion,record:e.working()})).order,o="Your changes are saved.",a(i.design)}catch(p){const g=p.message;throw/stale|changed since|reload/i.test(g)&&(i=await ko({action:"load",token:n}),a(i.design)),p}else if(u==="undo")a(i.design),o="";else if(u==="confirm"){const p=await ko({action:"confirm",token:n});i=p.order,o="Thank you, your building is confirmed.",a(i.design),p.payPath&&location.assign(zu+p.payPath)}else if(u==="pay"){const p=await ko({action:"pay",token:n});p.payPath&&location.assign(zu+p.payPath)}}catch(p){o=p.message}s=!1,l()}}),!/^[0-9a-f]{64}$/.test(n)){t.innerHTML=`<div class="head">This link isn't working</div><p class="note">Please check you copied the whole link from your email, or call us on ${bd}.</p>`,a(null);return}t.innerHTML='<p class="note">Loading your order…</p>';try{i=await ko({action:"load",token:n}),l(),a(i.design)}catch(c){t.innerHTML=`<div class="head">This link isn't working</div><p class="note">${ni(c.message)}</p>`,a(null)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gh="170",cr={ROTATE:0,DOLLY:1,PAN:2},tr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},D0=0,$u=1,k0=2,em=1,nm=2,ts=3,fs=0,On=1,xn=2,ks=0,dr=1,Sd=2,Hu=3,Gu=4,U0=5,io=100,N0=101,O0=102,F0=103,B0=104,z0=200,$0=201,H0=202,G0=203,Ed=204,Td=205,V0=206,W0=207,X0=208,q0=209,Y0=210,j0=211,K0=212,Z0=213,J0=214,Ad=0,Rd=1,Cd=2,yr=3,Id=4,Ld=5,Pd=6,Dd=7,im=0,Q0=1,t_=2,Us=0,e_=1,n_=2,i_=3,sm=4,s_=5,o_=6,r_=7,om=300,Mr=301,br=302,kd=303,Ud=304,_c=306,di=1e3,ao=1001,Nd=1002,Kn=1003,a_=1004,Va=1005,Ni=1006,Ic=1007,lo=1008,ps=1009,rm=1010,am=1011,ya=1012,Vh=1013,vo=1014,Oi=1015,Na=1016,Wh=1017,Xh=1018,Sr=1020,lm=35902,cm=1021,dm=1022,Ei=1023,hm=1024,um=1025,hr=1026,Er=1027,qh=1028,Yh=1029,fm=1030,jh=1031,Kh=1033,Rl=33776,Cl=33777,Il=33778,Ll=33779,Od=35840,Fd=35841,Bd=35842,zd=35843,$d=36196,Hd=37492,Gd=37496,Vd=37808,Wd=37809,Xd=37810,qd=37811,Yd=37812,jd=37813,Kd=37814,Zd=37815,Jd=37816,Qd=37817,th=37818,eh=37819,nh=37820,ih=37821,Pl=36492,sh=36494,oh=36495,pm=36283,rh=36284,ah=36285,lh=36286,l_=3200,c_=3201,mm=0,d_=1,Is="",Ve="srgb",Or="srgb-linear",vc="linear",Ne="srgb",No=7680,Vu=519,h_=512,u_=513,f_=514,gm=515,p_=516,m_=517,g_=518,__=519,Wu=35044,Xu="300 es",ss=2e3,Vl=2001;class Lo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dl=Math.PI/180,ch=180/Math.PI;function Fr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function yn(n,t,e){return Math.max(t,Math.min(e,n))}function v_(n,t){return(n%t+t)%t}function Lc(n,t,e){return(1-e)*n+e*t}function Hr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Fn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const w_={DEG2RAD:Dl};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(yn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ve{constructor(t,e,i,s,o,r,a,l,c){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],p=i[5],g=i[8],m=s[0],_=s[3],f=s[6],x=s[1],w=s[4],v=s[7],E=s[2],A=s[5],T=s[8];return o[0]=r*m+a*x+l*E,o[3]=r*_+a*w+l*A,o[6]=r*f+a*v+l*T,o[1]=c*m+d*x+h*E,o[4]=c*_+d*w+h*A,o[7]=c*f+d*v+h*T,o[2]=u*m+p*x+g*E,o[5]=u*_+p*w+g*A,o[8]=u*f+p*v+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*a*c-i*o*d+i*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*r-a*c,u=a*l-d*o,p=c*o-r*l,g=e*h+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return t[0]=h*m,t[1]=(s*c-d*i)*m,t[2]=(a*i-s*r)*m,t[3]=u*m,t[4]=(d*e-s*l)*m,t[5]=(s*o-a*e)*m,t[6]=p*m,t[7]=(i*l-c*e)*m,t[8]=(r*e-i*o)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pc=new ve;function _m(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function x_(){const n=Wl("canvas");return n.style.display="block",n}const qu={};function oa(n){n in qu||(qu[n]=!0,console.warn(n))}function y_(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function M_(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function b_(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Pe={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ne&&(n.r=ls(n.r),n.g=ls(n.g),n.b=ls(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ne&&(n.r=ur(n.r),n.g=ur(n.g),n.b=ur(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Is?vc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Yu=[.64,.33,.3,.6,.15,.06],ju=[.2126,.7152,.0722],Ku=[.3127,.329],Zu=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ju=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pe.define({[Or]:{primaries:Yu,whitePoint:Ku,transfer:vc,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:ju,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:Yu,whitePoint:Ku,transfer:Ne,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:ju,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}});let Oo;class S_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Oo===void 0&&(Oo=Wl("canvas")),Oo.width=t.width,Oo.height=t.height;const i=Oo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Oo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wl("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ls(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ls(e[i]/255)*255):e[i]=ls(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let E_=0;class vm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Dc(s[r].image)):o.push(Dc(s[r]))}else o=Dc(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Dc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?S_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let T_=0;class Ln extends Lo{constructor(t=Ln.DEFAULT_IMAGE,e=Ln.DEFAULT_MAPPING,i=ao,s=ao,o=Ni,r=lo,a=Ei,l=ps,c=Ln.DEFAULT_ANISOTROPY,d=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=Fr(),this.name="",this.source=new vm(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==om)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case ao:t.x=t.x<0?0:1;break;case Nd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case ao:t.y=t.y<0?0:1;break;case Nd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=om;Ln.DEFAULT_ANISOTROPY=1;class tn{constructor(t=0,e=0,i=0,s=1){tn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],g=l[9],m=l[2],_=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-m)<.01&&Math.abs(g-_)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+m)<.1&&Math.abs(g+_)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,v=(p+1)/2,E=(f+1)/2,A=(d+u)/4,T=(h+m)/4,I=(g+_)/4;return w>v&&w>E?w<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(w),s=A/i,o=T/i):v>E?v<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),i=A/s,o=I/s):E<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(E),i=T/o,s=I/o),this.set(i,s,o,e),this}let x=Math.sqrt((_-g)*(_-g)+(h-m)*(h-m)+(u-d)*(u-d));return Math.abs(x)<.001&&(x=1),this.x=(_-g)/x,this.y=(h-m)/x,this.z=(u-d)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class A_ extends Lo{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new Ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new vm(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wo extends A_{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class wm extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ao,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class R_ extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=ao,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xo{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3];const u=o[r+0],p=o[r+1],g=o[r+2],m=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=m;return}if(h!==m||l!==u||c!==p||d!==g){let _=1-a;const f=l*u+c*p+d*g+h*m,x=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){const E=Math.sqrt(w),A=Math.atan2(E,f*x);_=Math.sin(_*A)/E,a=Math.sin(a*A)/E}const v=a*x;if(l=l*_+u*v,c=c*_+p*v,d=d*_+g*v,h=h*_+m*v,_===1-a){const E=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=E,c*=E,d*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=o[r],u=o[r+1],p=o[r+2],g=o[r+3];return t[e]=a*g+d*h+l*p-c*u,t[e+1]=l*g+d*u+c*h-a*p,t[e+2]=c*g+d*p+a*u-l*h,t[e+3]=d*g-a*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),h=a(o/2),u=l(i/2),p=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"YZX":this._x=u*d*h+c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h-u*p*g;break;case"XZY":this._x=u*d*h-c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+a+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(yn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+r*a+s*c-o*l,this._y=s*d+r*l+o*a-i*c,this._z=o*d+r*c+i*l-s*a,this._w=r*d-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=r*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,i=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),d=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*c+r*h-a*d,this.y=i+l*d+a*c-o*h,this.z=s+l*h+o*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(yn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kc=new N,Qu=new xo;class Ys{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,gi):gi.fromBufferAttribute(o,r),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wa.copy(i.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gr),Xa.subVectors(this.max,Gr),Fo.subVectors(t.a,Gr),Bo.subVectors(t.b,Gr),zo.subVectors(t.c,Gr),_s.subVectors(Bo,Fo),vs.subVectors(zo,Bo),js.subVectors(Fo,zo);let e=[0,-_s.z,_s.y,0,-vs.z,vs.y,0,-js.z,js.y,_s.z,0,-_s.x,vs.z,0,-vs.x,js.z,0,-js.x,-_s.y,_s.x,0,-vs.y,vs.x,0,-js.y,js.x,0];return!Uc(e,Fo,Bo,zo,Xa)||(e=[1,0,0,0,1,0,0,0,1],!Uc(e,Fo,Bo,zo,Xa))?!1:(qa.crossVectors(_s,vs),e=[qa.x,qa.y,qa.z],Uc(e,Fo,Bo,zo,Xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const qi=[new N,new N,new N,new N,new N,new N,new N,new N],gi=new N,Wa=new Ys,Fo=new N,Bo=new N,zo=new N,_s=new N,vs=new N,js=new N,Gr=new N,Xa=new N,qa=new N,Ks=new N;function Uc(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Ks.fromArray(n,o);const a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=t.dot(Ks),c=e.dot(Ks),d=i.dot(Ks);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const C_=new Ys,Vr=new N,Nc=new N;class Oa{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):C_.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);const e=Vr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Vr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Nc)),this.expandByPoint(Vr.copy(t.center).sub(Nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yi=new N,Oc=new N,Ya=new N,ws=new N,Fc=new N,ja=new N,Bc=new N;class Zh{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Oc.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),ws.copy(this.origin).sub(Oc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ya),a=ws.dot(this.direction),l=-ws.dot(Ya),c=ws.lengthSq(),d=Math.abs(1-r*r);let h,u,p,g;if(d>0)if(h=r*l-a,u=r*a-l,g=o*d,h>=0)if(u>=-g)if(u<=g){const m=1/d;h*=m,u*=m,p=h*(h+r*u+2*a)+u*(r*h+u+2*l)+c}else u=o,h=Math.max(0,-(r*u+a)),p=-h*h+u*(u+2*l)+c;else u=-o,h=Math.max(0,-(r*u+a)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-l),o),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-o,-l),o),p=u*(u+2*l)+c):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-l),o),p=-h*h+u*(u+2*l)+c);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),p=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Oc).addScaledVector(Ya,u),p}intersectSphere(t,e){Yi.subVectors(t.center,this.origin);const i=Yi.dot(this.direction),s=Yi.dot(Yi)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,i,s,o){Fc.subVectors(e,t),ja.subVectors(i,t),Bc.crossVectors(Fc,ja);let r=this.direction.dot(Bc),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ws.subVectors(this.origin,t);const l=a*this.direction.dot(ja.crossVectors(ws,ja));if(l<0)return null;const c=a*this.direction.dot(Fc.cross(ws));if(c<0||l+c>r)return null;const d=-a*ws.dot(Bc);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,i,s,o,r,a,l,c,d,h,u,p,g,m,_){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,d,h,u,p,g,m,_)}set(t,e,i,s,o,r,a,l,c,d,h,u,p,g,m,_){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=g,f[11]=m,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/$o.setFromMatrixColumn(t,0).length(),o=1/$o.setFromMatrixColumn(t,1).length(),r=1/$o.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,p=r*h,g=a*d,m=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=u-m*c,e[9]=-a*l,e[2]=m-u*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,p=l*h,g=c*d,m=c*h;e[0]=u+m*a,e[4]=g*a-p,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=p*a-g,e[6]=m+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,p=l*h,g=c*d,m=c*h;e[0]=u-m*a,e[4]=-r*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*d,e[9]=m-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,p=r*h,g=a*d,m=a*h;e[0]=l*d,e[4]=g*c-p,e[8]=u*c+m,e[1]=l*h,e[5]=m*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,p=r*c,g=a*l,m=a*c;e[0]=l*d,e[4]=m-u*h,e[8]=g*h+p,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-c*d,e[6]=p*h+g,e[10]=u-m*h}else if(t.order==="XZY"){const u=r*l,p=r*c,g=a*l,m=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+m,e[5]=r*d,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*d,e[10]=m*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(I_,t,L_)}lookAt(t,e,i){const s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),xs.crossVectors(i,Wn),xs.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),xs.crossVectors(i,Wn)),xs.normalize(),Ka.crossVectors(Wn,xs),s[0]=xs.x,s[4]=Ka.x,s[8]=Wn.x,s[1]=xs.y,s[5]=Ka.y,s[9]=Wn.y,s[2]=xs.z,s[6]=Ka.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],p=i[13],g=i[2],m=i[6],_=i[10],f=i[14],x=i[3],w=i[7],v=i[11],E=i[15],A=s[0],T=s[4],I=s[8],M=s[12],y=s[1],b=s[5],P=s[9],k=s[13],C=s[2],z=s[6],V=s[10],Z=s[14],W=s[3],nt=s[7],bt=s[11],Ct=s[15];return o[0]=r*A+a*y+l*C+c*W,o[4]=r*T+a*b+l*z+c*nt,o[8]=r*I+a*P+l*V+c*bt,o[12]=r*M+a*k+l*Z+c*Ct,o[1]=d*A+h*y+u*C+p*W,o[5]=d*T+h*b+u*z+p*nt,o[9]=d*I+h*P+u*V+p*bt,o[13]=d*M+h*k+u*Z+p*Ct,o[2]=g*A+m*y+_*C+f*W,o[6]=g*T+m*b+_*z+f*nt,o[10]=g*I+m*P+_*V+f*bt,o[14]=g*M+m*k+_*Z+f*Ct,o[3]=x*A+w*y+v*C+E*W,o[7]=x*T+w*b+v*z+E*nt,o[11]=x*I+w*P+v*V+E*bt,o[15]=x*M+w*k+v*Z+E*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],p=t[14],g=t[3],m=t[7],_=t[11],f=t[15];return g*(+o*l*h-s*c*h-o*a*u+i*c*u+s*a*p-i*l*p)+m*(+e*l*p-e*c*u+o*r*u-s*r*p+s*c*d-o*l*d)+_*(+e*c*h-e*a*p-o*r*h+i*r*p+o*a*d-i*c*d)+f*(-s*a*d-e*l*h+e*a*u+s*r*h-i*r*u+i*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],p=t[11],g=t[12],m=t[13],_=t[14],f=t[15],x=h*_*c-m*u*c+m*l*p-a*_*p-h*l*f+a*u*f,w=g*u*c-d*_*c-g*l*p+r*_*p+d*l*f-r*u*f,v=d*m*c-g*h*c+g*a*p-r*m*p-d*a*f+r*h*f,E=g*h*l-d*m*l-g*a*u+r*m*u+d*a*_-r*h*_,A=e*x+i*w+s*v+o*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=x*T,t[1]=(m*u*o-h*_*o-m*s*p+i*_*p+h*s*f-i*u*f)*T,t[2]=(a*_*o-m*l*o+m*s*c-i*_*c-a*s*f+i*l*f)*T,t[3]=(h*l*o-a*u*o-h*s*c+i*u*c+a*s*p-i*l*p)*T,t[4]=w*T,t[5]=(d*_*o-g*u*o+g*s*p-e*_*p-d*s*f+e*u*f)*T,t[6]=(g*l*o-r*_*o-g*s*c+e*_*c+r*s*f-e*l*f)*T,t[7]=(r*u*o-d*l*o+d*s*c-e*u*c-r*s*p+e*l*p)*T,t[8]=v*T,t[9]=(g*h*o-d*m*o-g*i*p+e*m*p+d*i*f-e*h*f)*T,t[10]=(r*m*o-g*a*o+g*i*c-e*m*c-r*i*f+e*a*f)*T,t[11]=(d*a*o-r*h*o-d*i*c+e*h*c+r*i*p-e*a*p)*T,t[12]=E*T,t[13]=(d*m*s-g*h*s+g*i*u-e*m*u-d*i*_+e*h*_)*T,t[14]=(g*a*s-r*m*s-g*i*l+e*m*l+r*i*_-e*a*_)*T,t[15]=(r*h*s-d*a*s+d*i*l-e*h*l-r*i*u+e*a*u)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,d=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*r,0,c*l-s*a,d*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,d=r+r,h=a+a,u=o*c,p=o*d,g=o*h,m=r*d,_=r*h,f=a*h,x=l*c,w=l*d,v=l*h,E=i.x,A=i.y,T=i.z;return s[0]=(1-(m+f))*E,s[1]=(p+v)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(p-v)*A,s[5]=(1-(u+f))*A,s[6]=(_+x)*A,s[7]=0,s[8]=(g+w)*T,s[9]=(_-x)*T,s[10]=(1-(u+m))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=$o.set(s[0],s[1],s[2]).length();const r=$o.set(s[4],s[5],s[6]).length(),a=$o.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],_i.copy(this);const c=1/o,d=1/r,h=1/a;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=d,_i.elements[5]*=d,_i.elements[6]*=d,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,e.setFromRotationMatrix(_i),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=ss){const l=this.elements,c=2*o/(e-t),d=2*o/(i-s),h=(e+t)/(e-t),u=(i+s)/(i-s);let p,g;if(a===ss)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Vl)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=ss){const l=this.elements,c=1/(e-t),d=1/(i-s),h=1/(r-o),u=(e+t)*c,p=(i+s)*d;let g,m;if(a===ss)g=(r+o)*h,m=-2*h;else if(a===Vl)g=o*h,m=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=m,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const $o=new N,_i=new de,I_=new N(0,0,0),L_=new N(1,1,1),xs=new N,Ka=new N,Wn=new N,tf=new de,ef=new xo;class Wi{constructor(t=0,e=0,i=0,s=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(yn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(yn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-yn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(yn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-yn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ef.setFromEuler(this),this.setFromQuaternion(ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class Jh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let P_=0;const nf=new N,Ho=new xo,ji=new de,Za=new N,Wr=new N,D_=new N,k_=new xo,sf=new N(1,0,0),of=new N(0,1,0),rf=new N(0,0,1),af={type:"added"},U_={type:"removed"},Go={type:"childadded",child:null},zc={type:"childremoved",child:null};class gn extends Lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const t=new N,e=new Wi,i=new xo,s=new N(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ve}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ho.setFromAxisAngle(t,e),this.quaternion.multiply(Ho),this}rotateOnWorldAxis(t,e){return Ho.setFromAxisAngle(t,e),this.quaternion.premultiply(Ho),this}rotateX(t){return this.rotateOnAxis(sf,t)}rotateY(t){return this.rotateOnAxis(of,t)}rotateZ(t){return this.rotateOnAxis(rf,t)}translateOnAxis(t,e){return nf.copy(t).applyQuaternion(this.quaternion),this.position.add(nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sf,t)}translateY(t){return this.translateOnAxis(of,t)}translateZ(t){return this.translateOnAxis(rf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Za.copy(t):Za.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Wr,Za,this.up):ji.lookAt(Za,Wr,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Ho.setFromRotationMatrix(ji),this.quaternion.premultiply(Ho.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(af),Go.child=t,this.dispatchEvent(Go),Go.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(U_),zc.child=t,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(af),Go.child=t,this.dispatchEvent(Go),Go.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,D_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,k_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}gn.DEFAULT_UP=new N(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vi=new N,Ki=new N,$c=new N,Zi=new N,Vo=new N,Wo=new N,lf=new N,Hc=new N,Gc=new N,Vc=new N,Wc=new tn,Xc=new tn,qc=new tn;class Si{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),vi.subVectors(t,e),s.cross(vi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){vi.subVectors(s,e),Ki.subVectors(i,e),$c.subVectors(t,e);const r=vi.dot(vi),a=vi.dot(Ki),l=vi.dot($c),c=Ki.dot(Ki),d=Ki.dot($c),h=r*c-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,p=(c*l-a*d)*u,g=(r*d-a*l)*u;return o.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Zi.x),l.addScaledVector(r,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return Wc.setScalar(0),Xc.setScalar(0),qc.setScalar(0),Wc.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,i),qc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Wc,o.x),r.addScaledVector(Xc,o.y),r.addScaledVector(qc,o.z),r}static isFrontFacing(t,e,i,s){return vi.subVectors(i,e),Ki.subVectors(t,e),vi.cross(Ki).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),vi.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Si.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return Si.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return Si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;Vo.subVectors(s,i),Wo.subVectors(o,i),Hc.subVectors(t,i);const l=Vo.dot(Hc),c=Wo.dot(Hc);if(l<=0&&c<=0)return e.copy(i);Gc.subVectors(t,s);const d=Vo.dot(Gc),h=Wo.dot(Gc);if(d>=0&&h<=d)return e.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(i).addScaledVector(Vo,r);Vc.subVectors(t,o);const p=Vo.dot(Vc),g=Wo.dot(Vc);if(g>=0&&p<=g)return e.copy(o);const m=p*c-l*g;if(m<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Wo,a);const _=d*g-p*h;if(_<=0&&h-d>=0&&p-g>=0)return lf.subVectors(o,s),a=(h-d)/(h-d+(p-g)),e.copy(s).addScaledVector(lf,a);const f=1/(_+m+u);return r=m*f,a=u*f,e.copy(i).addScaledVector(Vo,r).addScaledVector(Wo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function Yc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ce{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Pe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Pe.workingColorSpace){if(t=v_(t,1),e=yn(e,0,1),i=yn(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Yc(r,o,t+1/3),this.g=Yc(r,o,t),this.b=Yc(r,o,t-1/3)}return Pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ve){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const i=xm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Pe.fromWorkingColorSpace(En.copy(this),t),Math.round(yn(En.r*255,0,255))*65536+Math.round(yn(En.g*255,0,255))*256+Math.round(yn(En.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.fromWorkingColorSpace(En.copy(this),e);const i=En.r,s=En.g,o=En.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const d=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=d<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Pe.workingColorSpace){return Pe.fromWorkingColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Ve){Pe.fromWorkingColorSpace(En.copy(this),t);const e=En.r,i=En.g,s=En.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+e,ys.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ys),t.getHSL(Ja);const i=Lc(ys.h,Ja.h,e),s=Lc(ys.s,Ja.s,e),o=Lc(ys.l,Ja.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new ce;ce.NAMES=xm;let N_=0;class Fa extends Lo{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N_++}),this.uuid=Fr(),this.name="",this.blending=dr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ed,this.blendDst=Td,this.blendEquation=io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(i.blending=this.blending),this.side!==fs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ed&&(i.blendSrc=this.blendSrc),this.blendDst!==Td&&(i.blendDst=this.blendDst),this.blendEquation!==io&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==No&&(i.stencilFail=this.stencilFail),this.stencilZFail!==No&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==No&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class er extends Fa{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=im,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const nn=new N,Qa=new yt;class Ci{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wu,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Hr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Fn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),i=Fn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),i=Fn(i,this.array),s=Fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),i=Fn(i,this.array),s=Fn(s,this.array),o=Fn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wu&&(t.usage=this.usage),t}}class ym extends Ci{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Mm extends Ci{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ae extends Ci{constructor(t,e,i){super(new Float32Array(t),e,i)}}let O_=0;const ii=new de,jc=new gn,Xo=new N,Xn=new Ys,Xr=new Ys,fn=new N;class _n extends Lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O_++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_m(t)?Mm:ym)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new ve().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return jc.lookAt(t),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xo).negate(),this.translate(Xo.x,Xo.y,Xo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ae(i,3))}else{for(let i=0,s=e.count;i<s;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];Xn.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Xn.min,Xr.min),Xn.expandByPoint(fn),fn.addVectors(Xn.max,Xr.max),Xn.expandByPoint(fn)):(Xn.expandByPoint(Xr.min),Xn.expandByPoint(Xr.max))}Xn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)fn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(fn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)fn.fromBufferAttribute(a,c),l&&(Xo.fromBufferAttribute(t,c),fn.add(Xo)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ci(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new N,l[I]=new N;const c=new N,d=new N,h=new N,u=new yt,p=new yt,g=new yt,m=new N,_=new N;function f(I,M,y){c.fromBufferAttribute(i,I),d.fromBufferAttribute(i,M),h.fromBufferAttribute(i,y),u.fromBufferAttribute(o,I),p.fromBufferAttribute(o,M),g.fromBufferAttribute(o,y),d.sub(c),h.sub(c),p.sub(u),g.sub(u);const b=1/(p.x*g.y-g.x*p.y);isFinite(b)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(b),_.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(b),a[I].add(m),a[M].add(m),a[y].add(m),l[I].add(_),l[M].add(_),l[y].add(_))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,M=x.length;I<M;++I){const y=x[I],b=y.start,P=y.count;for(let k=b,C=b+P;k<C;k+=3)f(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const w=new N,v=new N,E=new N,A=new N;function T(I){E.fromBufferAttribute(s,I),A.copy(E);const M=a[I];w.copy(M),w.sub(E.multiplyScalar(E.dot(M))).normalize(),v.crossVectors(A,M);const b=v.dot(l[I])<0?-1:1;r.setXYZW(I,w.x,w.y,w.z,b)}for(let I=0,M=x.length;I<M;++I){const y=x[I],b=y.start,P=y.count;for(let k=b,C=b+P;k<C;k+=3)T(t.getX(k+0)),T(t.getX(k+1)),T(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ci(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new N,o=new N,r=new N,a=new N,l=new N,c=new N,d=new N,h=new N;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),m=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let p=0,g=0;for(let m=0,_=l.length;m<_;m++){a.isInterleavedBufferAttribute?p=l[m]*a.data.stride+a.offset:p=l[m]*d;for(let f=0;f<d;f++)u[g++]=c[p++]}return new Ci(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _n,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],p=t(u,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(s[l]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const o=t.morphAttributes;for(const c in o){const d=[],h=o[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cf=new de,Zs=new Zh,tl=new Oa,df=new N,el=new N,nl=new N,il=new N,Kc=new N,sl=new N,hf=new N,ol=new N;class qt extends gn{constructor(t=new _n,e=new er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){sl.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const d=a[l],h=o[l];d!==0&&(Kc.fromBufferAttribute(h,t),r?sl.addScaledVector(Kc,d):sl.addScaledVector(Kc.sub(e),d))}e.add(sl)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tl.copy(i.boundingSphere),tl.applyMatrix4(o),Zs.copy(t.ray).recast(t.near),!(tl.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(tl,df)===null||Zs.origin.distanceToSquared(df)>(t.far-t.near)**2))&&(cf.copy(o).invert(),Zs.copy(t.ray).applyMatrix4(cf),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,m=u.length;g<m;g++){const _=u[g],f=r[_.materialIndex],x=Math.max(_.start,p.start),w=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let v=x,E=w;v<E;v+=3){const A=a.getX(v),T=a.getX(v+1),I=a.getX(v+2);s=rl(this,f,t,i,c,d,h,A,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let _=g,f=m;_<f;_+=3){const x=a.getX(_),w=a.getX(_+1),v=a.getX(_+2);s=rl(this,r,t,i,c,d,h,x,w,v),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,m=u.length;g<m;g++){const _=u[g],f=r[_.materialIndex],x=Math.max(_.start,p.start),w=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let v=x,E=w;v<E;v+=3){const A=v,T=v+1,I=v+2;s=rl(this,f,t,i,c,d,h,A,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);for(let _=g,f=m;_<f;_+=3){const x=_,w=_+1,v=_+2;s=rl(this,r,t,i,c,d,h,x,w,v),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}}function F_(n,t,e,i,s,o,r,a){let l;if(t.side===On?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===fs,a),l===null)return null;ol.copy(a),ol.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ol);return c<e.near||c>e.far?null:{distance:c,point:ol.clone(),object:n}}function rl(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,el),n.getVertexPosition(l,nl),n.getVertexPosition(c,il);const d=F_(n,t,e,i,el,nl,il,hf);if(d){const h=new N;Si.getBarycoord(hf,el,nl,il,h),s&&(d.uv=Si.getInterpolatedAttribute(s,a,l,c,h,new yt)),o&&(d.uv1=Si.getInterpolatedAttribute(o,a,l,c,h,new yt)),r&&(d.normal=Si.getInterpolatedAttribute(r,a,l,c,h,new N),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new N,materialIndex:0};Si.getNormal(el,nl,il,u.normal),d.face=u,d.barycoord=h}return d}class xe extends _n{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,p=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(h,2));function g(m,_,f,x,w,v,E,A,T,I,M){const y=v/T,b=E/I,P=v/2,k=E/2,C=A/2,z=T+1,V=I+1;let Z=0,W=0;const nt=new N;for(let bt=0;bt<V;bt++){const Ct=bt*b-k;for(let dt=0;dt<z;dt++){const Pt=dt*y-P;nt[m]=Pt*x,nt[_]=Ct*w,nt[f]=C,c.push(nt.x,nt.y,nt.z),nt[m]=0,nt[_]=0,nt[f]=A>0?1:-1,d.push(nt.x,nt.y,nt.z),h.push(dt/T),h.push(1-bt/I),Z+=1}}for(let bt=0;bt<I;bt++)for(let Ct=0;Ct<T;Ct++){const dt=u+Ct+z*bt,Pt=u+Ct+z*(bt+1),H=u+(Ct+1)+z*(bt+1),it=u+(Ct+1)+z*bt;l.push(dt,Pt,it),l.push(Pt,H,it),W+=6}a.addGroup(p,W,M),p+=W,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Tr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Pn(n){const t={};for(let e=0;e<n.length;e++){const i=Tr(n[e]);for(const s in i)t[s]=i[s]}return t}function B_(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bm(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}const z_={clone:Tr,merge:Pn};var $_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gs extends Fa{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$_,this.fragmentShader=H_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=B_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Sm extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=ss}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ms=new N,uf=new yt,ff=new yt;class li extends Sm{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ch*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ch*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,uf,ff),e.subVectors(ff,uf)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Dl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qo=-90,Yo=1;class G_ extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new li(qo,Yo,t,e);s.layers=this.layers,this.add(s);const o=new li(qo,Yo,t,e);o.layers=this.layers,this.add(o);const r=new li(qo,Yo,t,e);r.layers=this.layers,this.add(r);const a=new li(qo,Yo,t,e);a.layers=this.layers,this.add(a);const l=new li(qo,Yo,t,e);l.layers=this.layers,this.add(l);const c=new li(qo,Yo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===ss)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,d),t.setRenderTarget(h,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Em extends Ln{constructor(t,e,i,s,o,r,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:Mr,super(t,e,i,s,o,r,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class V_ extends wo{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Em(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xe(5,5,5),o=new Gs({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:ks});o.uniforms.tEquirect.value=e;const r=new qt(s,o),a=e.minFilter;return e.minFilter===lo&&(e.minFilter=Ni),new G_(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}const Zc=new N,W_=new N,X_=new ve;class bi{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Zc.subVectors(i,e).cross(W_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Zc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||X_.getNormalMatrix(t),s=this.coplanarPoint(Zc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Js=new Oa,al=new N;class Qh{constructor(t=new bi,e=new bi,i=new bi,s=new bi,o=new bi,r=new bi){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ss){const i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],d=s[5],h=s[6],u=s[7],p=s[8],g=s[9],m=s[10],_=s[11],f=s[12],x=s[13],w=s[14],v=s[15];if(i[0].setComponents(l-o,u-c,_-p,v-f).normalize(),i[1].setComponents(l+o,u+c,_+p,v+f).normalize(),i[2].setComponents(l+r,u+d,_+g,v+x).normalize(),i[3].setComponents(l-r,u-d,_-g,v-x).normalize(),i[4].setComponents(l-a,u-h,_-m,v-w).normalize(),e===ss)i[5].setComponents(l+a,u+h,_+m,v+w).normalize();else if(e===Vl)i[5].setComponents(a,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){return Js.center.set(0,0,0),Js.radius=.7071067811865476,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(al.x=s.normal.x>0?t.max.x:t.min.x,al.y=s.normal.y>0?t.max.y:t.min.y,al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Tm(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function q_(n){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){const g=h[u],m=h[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++u,h[u]=m)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){const m=h[p];n.bufferSubData(c,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class Ar extends _n{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,h=t/a,u=e/l,p=[],g=[],m=[],_=[];for(let f=0;f<d;f++){const x=f*u-r;for(let w=0;w<c;w++){const v=w*h-o;g.push(v,-x,0),m.push(0,0,1),_.push(w/a),_.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){const w=x+c*f,v=x+c*(f+1),E=x+1+c*(f+1),A=x+1+c*f;p.push(w,v,A),p.push(v,E,A)}this.setIndex(p),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(m,3)),this.setAttribute("uv",new Ae(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.width,t.height,t.widthSegments,t.heightSegments)}}var Y_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j_=`#ifdef USE_ALPHAHASH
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
#endif`,K_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tv=`#ifdef USE_AOMAP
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
#endif`,ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nv=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,iv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ov=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,av=`#ifdef USE_IRIDESCENCE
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
#endif`,lv=`#ifdef USE_BUMPMAP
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_v=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,vv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wv=`vec3 transformedNormal = objectNormal;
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
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tv=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Av=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uv=`#ifdef USE_GRADIENTMAP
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
}`,Nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bv=`uniform bool receiveShadow;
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
#endif`,zv=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,$v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Xv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ew=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iw=`#if defined( USE_POINTS_UV )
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
#endif`,sw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ow=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cw=`#ifdef USE_MORPHTARGETS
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
#endif`,dw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gw=`#ifdef USE_NORMALMAP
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
#endif`,_w=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ww=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,bw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ew=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Aw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Iw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,Pw=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Dw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kw=`#ifdef USE_SKINNING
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
#endif`,Uw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nw=`#ifdef USE_SKINNING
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
#endif`,Ow=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$w=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hw=`#ifdef USE_TRANSMISSION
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
#endif`,Gw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yw=`uniform sampler2D t2D;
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
}`,jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kw=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qw=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ex=`#define DISTANCE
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
}`,nx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,dx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,hx=`#define MATCAP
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
}`,ux=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,px=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
}`,_x=`#define STANDARD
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
}`,vx=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,wx=`#define TOON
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
}`,xx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,yx=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Sx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ex=`uniform float rotation;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Y_,alphahash_pars_fragment:j_,alphamap_fragment:K_,alphamap_pars_fragment:Z_,alphatest_fragment:J_,alphatest_pars_fragment:Q_,aomap_fragment:tv,aomap_pars_fragment:ev,batching_pars_vertex:nv,batching_vertex:iv,begin_vertex:sv,beginnormal_vertex:ov,bsdfs:rv,iridescence_fragment:av,bumpmap_pars_fragment:lv,clipping_planes_fragment:cv,clipping_planes_pars_fragment:dv,clipping_planes_pars_vertex:hv,clipping_planes_vertex:uv,color_fragment:fv,color_pars_fragment:pv,color_pars_vertex:mv,color_vertex:gv,common:_v,cube_uv_reflection_fragment:vv,defaultnormal_vertex:wv,displacementmap_pars_vertex:xv,displacementmap_vertex:yv,emissivemap_fragment:Mv,emissivemap_pars_fragment:bv,colorspace_fragment:Sv,colorspace_pars_fragment:Ev,envmap_fragment:Tv,envmap_common_pars_fragment:Av,envmap_pars_fragment:Rv,envmap_pars_vertex:Cv,envmap_physical_pars_fragment:zv,envmap_vertex:Iv,fog_vertex:Lv,fog_pars_vertex:Pv,fog_fragment:Dv,fog_pars_fragment:kv,gradientmap_pars_fragment:Uv,lightmap_pars_fragment:Nv,lights_lambert_fragment:Ov,lights_lambert_pars_fragment:Fv,lights_pars_begin:Bv,lights_toon_fragment:$v,lights_toon_pars_fragment:Hv,lights_phong_fragment:Gv,lights_phong_pars_fragment:Vv,lights_physical_fragment:Wv,lights_physical_pars_fragment:Xv,lights_fragment_begin:qv,lights_fragment_maps:Yv,lights_fragment_end:jv,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:Zv,logdepthbuf_pars_vertex:Jv,logdepthbuf_vertex:Qv,map_fragment:tw,map_pars_fragment:ew,map_particle_fragment:nw,map_particle_pars_fragment:iw,metalnessmap_fragment:sw,metalnessmap_pars_fragment:ow,morphinstance_vertex:rw,morphcolor_vertex:aw,morphnormal_vertex:lw,morphtarget_pars_vertex:cw,morphtarget_vertex:dw,normal_fragment_begin:hw,normal_fragment_maps:uw,normal_pars_fragment:fw,normal_pars_vertex:pw,normal_vertex:mw,normalmap_pars_fragment:gw,clearcoat_normal_fragment_begin:_w,clearcoat_normal_fragment_maps:vw,clearcoat_pars_fragment:ww,iridescence_pars_fragment:xw,opaque_fragment:yw,packing:Mw,premultiplied_alpha_fragment:bw,project_vertex:Sw,dithering_fragment:Ew,dithering_pars_fragment:Tw,roughnessmap_fragment:Aw,roughnessmap_pars_fragment:Rw,shadowmap_pars_fragment:Cw,shadowmap_pars_vertex:Iw,shadowmap_vertex:Lw,shadowmask_pars_fragment:Pw,skinbase_vertex:Dw,skinning_pars_vertex:kw,skinning_vertex:Uw,skinnormal_vertex:Nw,specularmap_fragment:Ow,specularmap_pars_fragment:Fw,tonemapping_fragment:Bw,tonemapping_pars_fragment:zw,transmission_fragment:$w,transmission_pars_fragment:Hw,uv_pars_fragment:Gw,uv_pars_vertex:Vw,uv_vertex:Ww,worldpos_vertex:Xw,background_vert:qw,background_frag:Yw,backgroundCube_vert:jw,backgroundCube_frag:Kw,cube_vert:Zw,cube_frag:Jw,depth_vert:Qw,depth_frag:tx,distanceRGBA_vert:ex,distanceRGBA_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:ox,linedashed_frag:rx,meshbasic_vert:ax,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:dx,meshmatcap_vert:hx,meshmatcap_frag:ux,meshnormal_vert:fx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:_x,meshphysical_frag:vx,meshtoon_vert:wx,meshtoon_frag:xx,points_vert:yx,points_frag:Mx,shadow_vert:bx,shadow_frag:Sx,sprite_vert:Ex,sprite_frag:Tx},Ut={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Di={basic:{uniforms:Pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ce(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Pn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Pn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ce(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Pn([Ut.points,Ut.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Pn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Pn([Ut.common,Ut.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Pn([Ut.sprite,Ut.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:Pn([Ut.common,Ut.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:Pn([Ut.lights,Ut.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Di.physical={uniforms:Pn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const ll={r:0,b:0,g:0},Qs=new Wi,Ax=new de;function Rx(n,t,e,i,s,o,r){const a=new ce(0);let l=o===!0?0:1,c,d,h=null,u=0,p=null;function g(x){let w=x.isScene===!0?x.background:null;return w&&w.isTexture&&(w=(x.backgroundBlurriness>0?e:t).get(w)),w}function m(x){let w=!1;const v=g(x);v===null?f(a,l):v&&v.isColor&&(f(v,1),w=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,w){const v=g(w);v&&(v.isCubeTexture||v.mapping===_c)?(d===void 0&&(d=new qt(new xe(1,1,1),new Gs({name:"BackgroundCubeMaterial",uniforms:Tr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Qs.copy(w.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(Qs)),d.material.toneMapped=Pe.getTransfer(v.colorSpace)!==Ne,(h!==v||u!==v.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,h=v,u=v.version,p=n.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new qt(new Ar(2,2),new Gs({name:"BackgroundMaterial",uniforms:Tr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Pe.getTransfer(v.colorSpace)!==Ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,w){x.getRGB(ll,bm(n)),i.buffers.color.setClear(ll.r,ll.g,ll.b,w,r)}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),l=w,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(a,l)},render:m,addToRenderList:_}}function Cx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let o=s,r=!1;function a(y,b,P,k,C){let z=!1;const V=h(k,P,b);o!==V&&(o=V,c(o.object)),z=p(y,k,P,C),z&&g(y,k,P,C),C!==null&&t.update(C,n.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,v(y,b,P,k),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function d(y){return n.deleteVertexArray(y)}function h(y,b,P){const k=P.wireframe===!0;let C=i[y.id];C===void 0&&(C={},i[y.id]=C);let z=C[b.id];z===void 0&&(z={},C[b.id]=z);let V=z[k];return V===void 0&&(V=u(l()),z[k]=V),V}function u(y){const b=[],P=[],k=[];for(let C=0;C<e;C++)b[C]=0,P[C]=0,k[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:P,attributeDivisors:k,object:y,attributes:{},index:null}}function p(y,b,P,k){const C=o.attributes,z=b.attributes;let V=0;const Z=P.getAttributes();for(const W in Z)if(Z[W].location>=0){const bt=C[W];let Ct=z[W];if(Ct===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Ct=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Ct=y.instanceColor)),bt===void 0||bt.attribute!==Ct||Ct&&bt.data!==Ct.data)return!0;V++}return o.attributesNum!==V||o.index!==k}function g(y,b,P,k){const C={},z=b.attributes;let V=0;const Z=P.getAttributes();for(const W in Z)if(Z[W].location>=0){let bt=z[W];bt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor));const Ct={};Ct.attribute=bt,bt&&bt.data&&(Ct.data=bt.data),C[W]=Ct,V++}o.attributes=C,o.attributesNum=V,o.index=k}function m(){const y=o.newAttributes;for(let b=0,P=y.length;b<P;b++)y[b]=0}function _(y){f(y,0)}function f(y,b){const P=o.newAttributes,k=o.enabledAttributes,C=o.attributeDivisors;P[y]=1,k[y]===0&&(n.enableVertexAttribArray(y),k[y]=1),C[y]!==b&&(n.vertexAttribDivisor(y,b),C[y]=b)}function x(){const y=o.newAttributes,b=o.enabledAttributes;for(let P=0,k=b.length;P<k;P++)b[P]!==y[P]&&(n.disableVertexAttribArray(P),b[P]=0)}function w(y,b,P,k,C,z,V){V===!0?n.vertexAttribIPointer(y,b,P,C,z):n.vertexAttribPointer(y,b,P,k,C,z)}function v(y,b,P,k){m();const C=k.attributes,z=P.getAttributes(),V=b.defaultAttributeValues;for(const Z in z){const W=z[Z];if(W.location>=0){let nt=C[Z];if(nt===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){const bt=nt.normalized,Ct=nt.itemSize,dt=t.get(nt);if(dt===void 0)continue;const Pt=dt.buffer,H=dt.type,it=dt.bytesPerElement,Mt=H===n.INT||H===n.UNSIGNED_INT||nt.gpuType===Vh;if(nt.isInterleavedBufferAttribute){const ht=nt.data,Yt=ht.stride,It=nt.offset;if(ht.isInstancedInterleavedBuffer){for(let Jt=0;Jt<W.locationSize;Jt++)f(W.location+Jt,ht.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Jt=0;Jt<W.locationSize;Jt++)_(W.location+Jt);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let Jt=0;Jt<W.locationSize;Jt++)w(W.location+Jt,Ct/W.locationSize,H,bt,Yt*it,(It+Ct/W.locationSize*Jt)*it,Mt)}else{if(nt.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)f(W.location+ht,nt.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ht=0;ht<W.locationSize;ht++)_(W.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let ht=0;ht<W.locationSize;ht++)w(W.location+ht,Ct/W.locationSize,H,bt,Ct*it,Ct/W.locationSize*ht*it,Mt)}}else if(V!==void 0){const bt=V[Z];if(bt!==void 0)switch(bt.length){case 2:n.vertexAttrib2fv(W.location,bt);break;case 3:n.vertexAttrib3fv(W.location,bt);break;case 4:n.vertexAttrib4fv(W.location,bt);break;default:n.vertexAttrib1fv(W.location,bt)}}}}x()}function E(){I();for(const y in i){const b=i[y];for(const P in b){const k=b[P];for(const C in k)d(k[C].object),delete k[C];delete b[P]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;const b=i[y.id];for(const P in b){const k=b[P];for(const C in k)d(k[C].object),delete k[C];delete b[P]}delete i[y.id]}function T(y){for(const b in i){const P=i[b];if(P[y.id]===void 0)continue;const k=P[y.id];for(const C in k)d(k[C].object),delete k[C];delete P[y.id]}}function I(){M(),r=!0,o!==s&&(o=s,c(o.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:m,enableAttribute:_,disableUnusedAttributes:x}}function Ix(n,t,e){let i;function s(c){i=c}function o(c,d){n.drawArrays(i,c,d),e.update(d,i,1)}function r(c,d,h){h!==0&&(n.drawArraysInstanced(i,c,d,h),e.update(d,i,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];e.update(p,i,1)}function l(c,d,h,u){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,h);let g=0;for(let m=0;m<h;m++)g+=d[m]*u[m];e.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lx(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==Ei&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const I=T===Na&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ps&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Oi&&!I)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:E,maxSamples:A}}function Px(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new bi,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||i!==0||s;return s=u,i=h.length,p},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,p){const g=h.clippingPlanes,m=h.clipIntersection,_=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||o&&!_)o?d(null):c();else{const x=o?0:i,w=x*4;let v=f.clippingState||null;l.value=v,v=d(g,u,w,p);for(let E=0;E!==w;++E)v[E]=e[E];f.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,p,g){const m=h!==null?h.length:0;let _=null;if(m!==0){if(_=l.value,g!==!0||_===null){const f=p+m*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(_===null||_.length<f)&&(_=new Float32Array(f));for(let w=0,v=p;w!==m;++w,v+=4)r.copy(h[w]).applyMatrix4(x,a),r.normal.toArray(_,v),_[v+3]=r.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,_}}function Dx(n){let t=new WeakMap;function e(r,a){return a===kd?r.mapping=Mr:a===Ud&&(r.mapping=br),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===kd||a===Ud)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new V_(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}class Am extends Sm{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const nr=4,pf=[.125,.215,.35,.446,.526,.582],so=20,Jc=new Am,mf=new ce;let Qc=null,td=0,ed=0,nd=!1;const no=(1+Math.sqrt(5))/2,jo=1/no,gf=[new N(-no,jo,0),new N(no,jo,0),new N(-jo,0,no),new N(jo,0,no),new N(0,no,-jo),new N(0,no,jo),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class _f{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Qc=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qc,td,ed),this._renderer.xr.enabled=nd,t.scissorTest=!1,cl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Mr||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qc=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Na,format:Ei,colorSpace:Or,depthBuffer:!1},s=vf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vf(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kx(o)),this._blurMaterial=Ux(o,t,e)}return s}_compileMaterial(t){const e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,Jc)}_sceneToCubeUV(t,e,i,s){const a=new li(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(mf),d.toneMapping=Us,d.autoClear=!1;const p=new er({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),g=new qt(new xe,p);let m=!1;const _=t.background;_?_.isColor&&(p.color.copy(_),t.background=null,m=!0):(p.color.copy(mf),m=!0);for(let f=0;f<6;f++){const x=f%3;x===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):x===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const w=this._cubeSize;cl(s,x*w,f>2?w:0,w,w),d.setRenderTarget(s),m&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=_}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Mr||t.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wf());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new qt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;cl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Jc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=gf[(s-o-1)%gf.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new qt(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*so-1),m=o/g,_=isFinite(o)?1+Math.floor(d*m):so;_>so&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${so}`);const f=[];let x=0;for(let T=0;T<so;++T){const I=T/m,M=Math.exp(-I*I/2);f.push(M),T===0?x+=M:T<_&&(x+=2*M)}for(let T=0;T<f.length;T++)f[T]=f[T]/x;u.envMap.value=t.texture,u.samples.value=_,u.weights.value=f,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:w}=this;u.dTheta.value=g,u.mipInt.value=w-i;const v=this._sizeLods[s],E=3*v*(s>w-nr?s-w+nr:0),A=4*(this._cubeSize-v);cl(e,E,A,3*v,2*v),l.setRenderTarget(e),l.render(h,Jc)}}function kx(n){const t=[],e=[],i=[];let s=n;const o=n-nr+1+pf.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>n-nr?l=pf[r-n+nr-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,m=3,_=2,f=1,x=new Float32Array(m*g*p),w=new Float32Array(_*g*p),v=new Float32Array(f*g*p);for(let A=0;A<p;A++){const T=A%3*2/3-1,I=A>2?0:-1,M=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];x.set(M,m*g*A),w.set(u,_*g*A);const y=[A,A,A,A,A,A];v.set(y,f*g*A)}const E=new _n;E.setAttribute("position",new Ci(x,m)),E.setAttribute("uv",new Ci(w,_)),E.setAttribute("faceIndex",new Ci(v,f)),t.push(E),s>nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function vf(n,t,e){const i=new wo(n,t,e);return i.texture.mapping=_c,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ux(n,t,e){const i=new Float32Array(so),s=new N(0,1,0);return new Gs({name:"SphericalGaussianBlur",defines:{n:so,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tu(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function wf(){return new Gs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function xf(){return new Gs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ks,depthTest:!1,depthWrite:!1})}function tu(){return`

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
	`}function Nx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===kd||l===Ud,d=l===Mr||l===br;if(c||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new _f(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&s(p)?(e===null&&(e=new _f(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Ox(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&oa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Fx(n,t,e,i){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const m=u.morphAttributes[g];for(let _=0,f=m.length;_<f;_++)t.remove(m[_])}u.removeEventListener("dispose",r),delete s[u.id];const p=o.get(u);p&&(t.remove(p),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const g in u)t.update(u[g],n.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const m=p[g];for(let _=0,f=m.length;_<f;_++)t.update(m[_],n.ARRAY_BUFFER)}}function c(h){const u=[],p=h.index,g=h.attributes.position;let m=0;if(p!==null){const x=p.array;m=p.version;for(let w=0,v=x.length;w<v;w+=3){const E=x[w+0],A=x[w+1],T=x[w+2];u.push(E,A,A,T,T,E)}}else if(g!==void 0){const x=g.array;m=g.version;for(let w=0,v=x.length/3-1;w<v;w+=3){const E=w+0,A=w+1,T=w+2;u.push(E,A,A,T,T,E)}}else return;const _=new(_m(u)?Mm:ym)(u,1);_.version=m;const f=o.get(h);f&&t.remove(f),o.set(h,_)}function d(h){const u=o.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Bx(n,t,e){let i;function s(u){i=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,p){n.drawElements(i,p,o,u*r),e.update(p,i,1)}function c(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,u*r,g),e.update(p,i,g))}function d(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,u,0,g);let _=0;for(let f=0;f<g;f++)_+=p[f];e.update(_,i,1)}function h(u,p,g,m){if(g===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let f=0;f<u.length;f++)c(u[f]/r,p[f],m[f]);else{_.multiDrawElementsInstancedWEBGL(i,p,0,o,u,0,m,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*m[x];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function zx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $x(n,t,e){const i=new WeakMap,s=new tn;function o(r,a,l){const c=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let M=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let w=0;p===!0&&(w=1),g===!0&&(w=2),m===!0&&(w=3);let v=a.attributes.position.count*w,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const A=new Float32Array(v*E*4*h),T=new wm(A,v,E,h);T.type=Oi,T.needsUpdate=!0;const I=w*4;for(let y=0;y<h;y++){const b=_[y],P=f[y],k=x[y],C=v*E*4*y;for(let z=0;z<b.count;z++){const V=z*I;p===!0&&(s.fromBufferAttribute(b,z),A[C+V+0]=s.x,A[C+V+1]=s.y,A[C+V+2]=s.z,A[C+V+3]=0),g===!0&&(s.fromBufferAttribute(P,z),A[C+V+4]=s.x,A[C+V+5]=s.y,A[C+V+6]=s.z,A[C+V+7]=0),m===!0&&(s.fromBufferAttribute(k,z),A[C+V+8]=s.x,A[C+V+9]=s.y,A[C+V+10]=s.z,A[C+V+11]=k.itemSize===4?s.w:1)}}u={count:h,texture:T,size:new yt(v,E)},i.set(a,u),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function Hx(n,t,e,i){let s=new WeakMap;function o(l){const c=i.render.frame,d=l.geometry,h=t.get(l,d);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class Rm extends Ln{constructor(t,e,i,s,o,r,a,l,c,d=hr){if(d!==hr&&d!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===hr&&(i=vo),i===void 0&&d===Er&&(i=Sr),super(null,s,o,r,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Kn,this.minFilter=l!==void 0?l:Kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Cm=new Ln,yf=new Rm(1,1),Im=new wm,Lm=new R_,Pm=new Em,Mf=[],bf=[],Sf=new Float32Array(16),Ef=new Float32Array(9),Tf=new Float32Array(4);function Br(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Mf[s];if(o===void 0&&(o=new Float32Array(s),Mf[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function hn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function un(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wc(n,t){let e=bf[t];e===void 0&&(e=new Int32Array(t),bf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Gx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Vx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2fv(this.addr,t),un(e,t)}}function Wx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;n.uniform3fv(this.addr,t),un(e,t)}}function Xx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4fv(this.addr,t),un(e,t)}}function qx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;Tf.set(i),n.uniformMatrix2fv(this.addr,!1,Tf),un(e,i)}}function Yx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;Ef.set(i),n.uniformMatrix3fv(this.addr,!1,Ef),un(e,i)}}function jx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;Sf.set(i),n.uniformMatrix4fv(this.addr,!1,Sf),un(e,i)}}function Kx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2iv(this.addr,t),un(e,t)}}function Jx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3iv(this.addr,t),un(e,t)}}function Qx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4iv(this.addr,t),un(e,t)}}function ty(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ey(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2uiv(this.addr,t),un(e,t)}}function ny(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3uiv(this.addr,t),un(e,t)}}function iy(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4uiv(this.addr,t),un(e,t)}}function sy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(yf.compareFunction=gm,o=yf):o=Cm,e.setTexture2D(t||o,s)}function oy(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Lm,s)}function ry(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Pm,s)}function ay(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Im,s)}function ly(n){switch(n){case 5126:return Gx;case 35664:return Vx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return jx;case 5124:case 35670:return Kx;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Qx;case 5125:return ty;case 36294:return ey;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return ay}}function cy(n,t){n.uniform1fv(this.addr,t)}function dy(n,t){const e=Br(t,this.size,2);n.uniform2fv(this.addr,e)}function hy(n,t){const e=Br(t,this.size,3);n.uniform3fv(this.addr,e)}function uy(n,t){const e=Br(t,this.size,4);n.uniform4fv(this.addr,e)}function fy(n,t){const e=Br(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function py(n,t){const e=Br(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function my(n,t){const e=Br(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function gy(n,t){n.uniform1iv(this.addr,t)}function _y(n,t){n.uniform2iv(this.addr,t)}function vy(n,t){n.uniform3iv(this.addr,t)}function wy(n,t){n.uniform4iv(this.addr,t)}function xy(n,t){n.uniform1uiv(this.addr,t)}function yy(n,t){n.uniform2uiv(this.addr,t)}function My(n,t){n.uniform3uiv(this.addr,t)}function by(n,t){n.uniform4uiv(this.addr,t)}function Sy(n,t,e){const i=this.cache,s=t.length,o=wc(e,s);hn(i,o)||(n.uniform1iv(this.addr,o),un(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Cm,o[r])}function Ey(n,t,e){const i=this.cache,s=t.length,o=wc(e,s);hn(i,o)||(n.uniform1iv(this.addr,o),un(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Lm,o[r])}function Ty(n,t,e){const i=this.cache,s=t.length,o=wc(e,s);hn(i,o)||(n.uniform1iv(this.addr,o),un(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Pm,o[r])}function Ay(n,t,e){const i=this.cache,s=t.length,o=wc(e,s);hn(i,o)||(n.uniform1iv(this.addr,o),un(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Im,o[r])}function Ry(n){switch(n){case 5126:return cy;case 35664:return dy;case 35665:return hy;case 35666:return uy;case 35674:return fy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return _y;case 35668:case 35672:return vy;case 35669:case 35673:return wy;case 5125:return xy;case 36294:return yy;case 36295:return My;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ay}}class Cy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ly(e.type)}}class Iy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ry(e.type)}}class Ly{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const id=/(\w+)(\])?(\[|\.)?/g;function Af(n,t){n.seq.push(t),n.map[t.id]=t}function Py(n,t,e){const i=n.name,s=i.length;for(id.lastIndex=0;;){const o=id.exec(i),r=id.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Af(e,c===void 0?new Cy(a,n,t):new Iy(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Ly(a),Af(e,h)),e=h}}}class kl{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Py(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Rf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Dy=37297;let ky=0;function Uy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Cf=new ve;function Ny(n){Pe._getMatrix(Cf,Pe.workingColorSpace,n);const t=`mat3( ${Cf.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(n)){case vc:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function If(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Uy(n.getShaderSource(t),r)}else return s}function Oy(n,t){const e=Ny(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fy(n,t){let e;switch(t){case e_:e="Linear";break;case n_:e="Reinhard";break;case i_:e="Cineon";break;case sm:e="ACESFilmic";break;case o_:e="AgX";break;case r_:e="Neutral";break;case s_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const dl=new N;function By(){Pe.getLuminanceCoefficients(dl);const n=dl.x.toFixed(4),t=dl.y.toFixed(4),e=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function $y(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Hy(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function ra(n){return n!==""}function Lf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(n){return n.replace(Gy,Wy)}const Vy=new Map;function Wy(n,t){let e=we[t];if(e===void 0){const i=Vy.get(t);if(i!==void 0)e=we[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return dh(e)}const Xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Df(n){return n.replace(Xy,qy)}function qy(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function kf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Yy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===em?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===nm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ts&&(t="SHADOWMAP_TYPE_VSM"),t}function jy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mr:case br:t="ENVMAP_TYPE_CUBE";break;case _c:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ky(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case br:t="ENVMAP_MODE_REFRACTION";break}return t}function Zy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case im:t="ENVMAP_BLENDING_MULTIPLY";break;case Q0:t="ENVMAP_BLENDING_MIX";break;case t_:t="ENVMAP_BLENDING_ADD";break}return t}function Jy(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Qy(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Yy(e),c=jy(e),d=Ky(e),h=Zy(e),u=Jy(e),p=zy(e),g=$y(o),m=s.createProgram();let _,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ra).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ra).join(`
`),f.length>0&&(f+=`
`)):(_=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),f=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Us?"#define TONE_MAPPING":"",e.toneMapping!==Us?we.tonemapping_pars_fragment:"",e.toneMapping!==Us?Fy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Oy("linearToOutputTexel",e.outputColorSpace),By(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),r=dh(r),r=Lf(r,e),r=Pf(r,e),a=dh(a),a=Lf(a,e),a=Pf(a,e),r=Df(r),a=Df(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const w=x+_+r,v=x+f+a,E=Rf(s,s.VERTEX_SHADER,w),A=Rf(s,s.FRAGMENT_SHADER,v);s.attachShader(m,E),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(b){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(m).trim(),k=s.getShaderInfoLog(E).trim(),C=s.getShaderInfoLog(A).trim();let z=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,E,A);else{const Z=If(s,E,"vertex"),W=If(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+Z+`
`+W)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(k===""||C==="")&&(V=!1);V&&(b.diagnostics={runnable:z,programLog:P,vertexShader:{log:k,prefix:_},fragmentShader:{log:C,prefix:f}})}s.deleteShader(E),s.deleteShader(A),I=new kl(s,m),M=Hy(s,m)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(m,Dy)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ky++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=A,this}let tM=0;class eM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new nM(t),e.set(t,i)),i}}class nM{constructor(t){this.id=tM++,this.code=t,this.usedTimes=0}}function iM(n,t,e,i,s,o,r){const a=new Jh,l=new eM,c=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return c.add(M),M===0?"uv":`uv${M}`}function _(M,y,b,P,k){const C=P.fog,z=k.geometry,V=M.isMeshStandardMaterial?P.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||V),W=Z&&Z.mapping===_c?Z.image.height:null,nt=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const bt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ct=bt!==void 0?bt.length:0;let dt=0;z.morphAttributes.position!==void 0&&(dt=1),z.morphAttributes.normal!==void 0&&(dt=2),z.morphAttributes.color!==void 0&&(dt=3);let Pt,H,it,Mt;if(nt){const gt=Di[nt];Pt=gt.vertexShader,H=gt.fragmentShader}else Pt=M.vertexShader,H=M.fragmentShader,l.update(M),it=l.getVertexShaderID(M),Mt=l.getFragmentShaderID(M);const ht=n.getRenderTarget(),Yt=n.state.buffers.depth.getReversed(),It=k.isInstancedMesh===!0,Jt=k.isBatchedMesh===!0,fe=!!M.map,Y=!!M.matcap,ct=!!Z,D=!!M.aoMap,Ft=!!M.lightMap,at=!!M.bumpMap,Gt=!!M.normalMap,St=!!M.displacementMap,Kt=!!M.emissiveMap,Nt=!!M.metalnessMap,L=!!M.roughnessMap,R=M.anisotropy>0,$=M.clearcoat>0,tt=M.dispersion>0,ut=M.iridescence>0,et=M.sheen>0,jt=M.transmission>0,Dt=R&&!!M.anisotropyMap,Vt=$&&!!M.clearcoatMap,ye=$&&!!M.clearcoatNormalMap,wt=$&&!!M.clearcoatRoughnessMap,$t=ut&&!!M.iridescenceMap,ie=ut&&!!M.iridescenceThicknessMap,ne=et&&!!M.sheenColorMap,Ot=et&&!!M.sheenRoughnessMap,Se=!!M.specularMap,me=!!M.specularColorMap,Ue=!!M.specularIntensityMap,B=jt&&!!M.transmissionMap,kt=jt&&!!M.thicknessMap,J=!!M.gradientMap,ot=!!M.alphaMap,Ht=M.alphaTest>0,Bt=!!M.alphaHash,ue=!!M.extensions;let Be=Us;M.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Be=n.toneMapping);const q={shaderID:nt,shaderType:M.type,shaderName:M.name,vertexShader:Pt,fragmentShader:H,defines:M.defines,customVertexShaderID:it,customFragmentShaderID:Mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Jt,batchingColor:Jt&&k._colorsTexture!==null,instancing:It,instancingColor:It&&k.instanceColor!==null,instancingMorph:It&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Or,alphaToCoverage:!!M.alphaToCoverage,map:fe,matcap:Y,envMap:ct,envMapMode:ct&&Z.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:Ft,bumpMap:at,normalMap:Gt,displacementMap:u&&St,emissiveMap:Kt,normalMapObjectSpace:Gt&&M.normalMapType===d_,normalMapTangentSpace:Gt&&M.normalMapType===mm,metalnessMap:Nt,roughnessMap:L,anisotropy:R,anisotropyMap:Dt,clearcoat:$,clearcoatMap:Vt,clearcoatNormalMap:ye,clearcoatRoughnessMap:wt,dispersion:tt,iridescence:ut,iridescenceMap:$t,iridescenceThicknessMap:ie,sheen:et,sheenColorMap:ne,sheenRoughnessMap:Ot,specularMap:Se,specularColorMap:me,specularIntensityMap:Ue,transmission:jt,transmissionMap:B,thicknessMap:kt,gradientMap:J,opaque:M.transparent===!1&&M.blending===dr&&M.alphaToCoverage===!1,alphaMap:ot,alphaTest:Ht,alphaHash:Bt,combine:M.combine,mapUv:fe&&m(M.map.channel),aoMapUv:D&&m(M.aoMap.channel),lightMapUv:Ft&&m(M.lightMap.channel),bumpMapUv:at&&m(M.bumpMap.channel),normalMapUv:Gt&&m(M.normalMap.channel),displacementMapUv:St&&m(M.displacementMap.channel),emissiveMapUv:Kt&&m(M.emissiveMap.channel),metalnessMapUv:Nt&&m(M.metalnessMap.channel),roughnessMapUv:L&&m(M.roughnessMap.channel),anisotropyMapUv:Dt&&m(M.anisotropyMap.channel),clearcoatMapUv:Vt&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:ye&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&m(M.sheenRoughnessMap.channel),specularMapUv:Se&&m(M.specularMap.channel),specularColorMapUv:me&&m(M.specularColorMap.channel),specularIntensityMapUv:Ue&&m(M.specularIntensityMap.channel),transmissionMapUv:B&&m(M.transmissionMap.channel),thicknessMapUv:kt&&m(M.thicknessMap.channel),alphaMapUv:ot&&m(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Gt||R),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!z.attributes.uv&&(fe||ot),fog:!!C,useFog:M.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Yt,skinning:k.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:dt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Be,decodeVideoTexture:fe&&M.map.isVideoTexture===!0&&Pe.getTransfer(M.map.colorSpace)===Ne,decodeVideoTextureEmissive:Kt&&M.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(M.emissiveMap.colorSpace)===Ne,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xn,flipSided:M.side===On,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ue&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&M.extensions.multiDraw===!0||Jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return q.vertexUv1s=c.has(1),q.vertexUv2s=c.has(2),q.vertexUv3s=c.has(3),c.clear(),q}function f(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const b in M.defines)y.push(b),y.push(M.defines[b]);return M.isRawShaderMaterial===!1&&(x(y,M),w(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function x(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function w(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const y=g[M.type];let b;if(y){const P=Di[y];b=z_.clone(P.uniforms)}else b=M.uniforms;return b}function E(M,y){let b;for(let P=0,k=d.length;P<k;P++){const C=d[P];if(C.cacheKey===y){b=C,++b.usedTimes;break}}return b===void 0&&(b=new Qy(n,y,M,o),d.push(b)),b}function A(M){if(--M.usedTimes===0){const y=d.indexOf(M);d[y]=d[d.length-1],d.pop(),M.destroy()}}function T(M){l.remove(M)}function I(){l.dispose()}return{getParameters:_,getProgramCacheKey:f,getUniforms:v,acquireProgram:E,releaseProgram:A,releaseShaderCache:T,programs:d,dispose:I}}function sM(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function oM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Uf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Nf(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(h,u,p,g,m,_){let f=n[t];return f===void 0?(f={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:m,group:_},n[t]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=m,f.group=_),t++,f}function a(h,u,p,g,m,_){const f=r(h,u,p,g,m,_);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(h,u,p,g,m,_){const f=r(h,u,p,g,m,_);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(h,u){e.length>1&&e.sort(h||oM),i.length>1&&i.sort(u||Uf),s.length>1&&s.sort(u||Uf)}function d(){for(let h=t,u=n.length;h<u;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:d,sort:c}}function rM(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Nf,n.set(i,[r])):s>=o.length?(r=new Nf,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function aM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ce};break;case"SpotLight":e={position:new N,direction:new N,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function lM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let cM=0;function dM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function hM(n){const t=new aM,e=lM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,o=new de,r=new de;function a(c){let d=0,h=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,m=0,_=0,f=0,x=0,w=0,v=0,E=0,A=0,T=0;c.sort(dM);for(let M=0,y=c.length;M<y;M++){const b=c[M],P=b.color,k=b.intensity,C=b.distance,z=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)d+=P.r*k,h+=P.g*k,u+=P.b*k;else if(b.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(b.sh.coefficients[V],k);T++}else if(b.isDirectionalLight){const V=t.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const Z=b.shadow,W=e.get(b);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=b.shadow.matrix,x++}i.directional[p]=V,p++}else if(b.isSpotLight){const V=t.get(b);V.position.setFromMatrixPosition(b.matrixWorld),V.color.copy(P).multiplyScalar(k),V.distance=C,V.coneCos=Math.cos(b.angle),V.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),V.decay=b.decay,i.spot[m]=V;const Z=b.shadow;if(b.map&&(i.spotLightMap[E]=b.map,E++,Z.updateMatrices(b),b.castShadow&&A++),i.spotLightMatrix[m]=Z.matrix,b.castShadow){const W=e.get(b);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.spotShadow[m]=W,i.spotShadowMap[m]=z,v++}m++}else if(b.isRectAreaLight){const V=t.get(b);V.color.copy(P).multiplyScalar(k),V.halfWidth.set(b.width*.5,0,0),V.halfHeight.set(0,b.height*.5,0),i.rectArea[_]=V,_++}else if(b.isPointLight){const V=t.get(b);if(V.color.copy(b.color).multiplyScalar(b.intensity),V.distance=b.distance,V.decay=b.decay,b.castShadow){const Z=b.shadow,W=e.get(b);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=b.shadow.matrix,w++}i.point[g]=V,g++}else if(b.isHemisphereLight){const V=t.get(b);V.skyColor.copy(b.color).multiplyScalar(k),V.groundColor.copy(b.groundColor).multiplyScalar(k),i.hemi[f]=V,f++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const I=i.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==m||I.rectAreaLength!==_||I.hemiLength!==f||I.numDirectionalShadows!==x||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=m,i.rectArea.length=_,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=v+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,I.directionalLength=p,I.pointLength=g,I.spotLength=m,I.rectAreaLength=_,I.hemiLength=f,I.numDirectionalShadows=x,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=T,i.version=cM++)}function l(c,d){let h=0,u=0,p=0,g=0,m=0;const _=d.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){const w=c[f];if(w.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),h++}else if(w.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),p++}else if(w.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(_),r.identity(),o.copy(w.matrixWorld),o.premultiply(_),r.extractRotation(o),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(w.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(_),u++}else if(w.isHemisphereLight){const v=i.hemi[m];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:i}}function Of(n){const t=new hM(n),e=[],i=[];function s(d){c.camera=d,e.length=0,i.length=0}function o(d){e.push(d)}function r(d){i.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function uM(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Of(n),t.set(s,[a])):o>=r.length?(a=new Of(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class fM extends Fa{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=l_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pM extends Fa{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const mM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _M(n,t,e){let i=new Qh;const s=new yt,o=new yt,r=new tn,a=new fM({depthPacking:c_}),l=new pM,c={},d=e.maxTextureSize,h={[fs]:On,[On]:fs,[xn]:xn},u=new Gs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:mM,fragmentShader:gM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new _n;g.setAttribute("position",new Ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new qt(g,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=em;let f=this.type;this.render=function(A,T,I){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;const M=n.getRenderTarget(),y=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),P=n.state;P.setBlending(ks),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const k=f!==ts&&this.type===ts,C=f===ts&&this.type!==ts;for(let z=0,V=A.length;z<V;z++){const Z=A[z],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const nt=W.getFrameExtents();if(s.multiply(nt),o.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/nt.x),s.x=o.x*nt.x,W.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/nt.y),s.y=o.y*nt.y,W.mapSize.y=o.y)),W.map===null||k===!0||C===!0){const Ct=this.type!==ts?{minFilter:Kn,magFilter:Kn}:{};W.map!==null&&W.map.dispose(),W.map=new wo(s.x,s.y,Ct),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const bt=W.getViewportCount();for(let Ct=0;Ct<bt;Ct++){const dt=W.getViewport(Ct);r.set(o.x*dt.x,o.y*dt.y,o.x*dt.z,o.y*dt.w),P.viewport(r),W.updateMatrices(Z,Ct),i=W.getFrustum(),v(T,I,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===ts&&x(W,I),W.needsUpdate=!1}f=this.type,_.needsUpdate=!1,n.setRenderTarget(M,y,b)};function x(A,T){const I=t.update(m);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new wo(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,I,u,m,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,I,p,m,null)}function w(A,T,I,M){let y=null;const b=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)y=b;else if(y=I.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const P=y.uuid,k=T.uuid;let C=c[P];C===void 0&&(C={},c[P]=C);let z=C[k];z===void 0&&(z=y.clone(),C[k]=z,T.addEventListener("dispose",E)),y=z}if(y.visible=T.visible,y.wireframe=T.wireframe,M===ts?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const P=n.properties.get(y);P.light=I}return y}function v(A,T,I,M,y){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===ts)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const k=t.update(A),C=A.material;if(Array.isArray(C)){const z=k.groups;for(let V=0,Z=z.length;V<Z;V++){const W=z[V],nt=C[W.materialIndex];if(nt&&nt.visible){const bt=w(A,nt,M,y);A.onBeforeShadow(n,A,T,I,k,bt,W),n.renderBufferDirect(I,null,k,bt,A,W),A.onAfterShadow(n,A,T,I,k,bt,W)}}}else if(C.visible){const z=w(A,C,M,y);A.onBeforeShadow(n,A,T,I,k,z,null),n.renderBufferDirect(I,null,k,z,A,null),A.onAfterShadow(n,A,T,I,k,z,null)}}const P=A.children;for(let k=0,C=P.length;k<C;k++)v(P[k],T,I,M,y)}function E(A){A.target.removeEventListener("dispose",E);for(const I in c){const M=c[I],y=A.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const vM={[Ad]:Rd,[Cd]:Pd,[Id]:Dd,[yr]:Ld,[Rd]:Ad,[Pd]:Cd,[Dd]:Id,[Ld]:yr};function wM(n,t){function e(){let B=!1;const kt=new tn;let J=null;const ot=new tn(0,0,0,0);return{setMask:function(Ht){J!==Ht&&!B&&(n.colorMask(Ht,Ht,Ht,Ht),J=Ht)},setLocked:function(Ht){B=Ht},setClear:function(Ht,Bt,ue,Be,q){q===!0&&(Ht*=Be,Bt*=Be,ue*=Be),kt.set(Ht,Bt,ue,Be),ot.equals(kt)===!1&&(n.clearColor(Ht,Bt,ue,Be),ot.copy(kt))},reset:function(){B=!1,J=null,ot.set(-1,0,0,0)}}}function i(){let B=!1,kt=!1,J=null,ot=null,Ht=null;return{setReversed:function(Bt){if(kt!==Bt){const ue=t.get("EXT_clip_control");kt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);const Be=Ht;Ht=null,this.setClear(Be)}kt=Bt},getReversed:function(){return kt},setTest:function(Bt){Bt?ht(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(Bt){J!==Bt&&!B&&(n.depthMask(Bt),J=Bt)},setFunc:function(Bt){if(kt&&(Bt=vM[Bt]),ot!==Bt){switch(Bt){case Ad:n.depthFunc(n.NEVER);break;case Rd:n.depthFunc(n.ALWAYS);break;case Cd:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case Id:n.depthFunc(n.EQUAL);break;case Ld:n.depthFunc(n.GEQUAL);break;case Pd:n.depthFunc(n.GREATER);break;case Dd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=Bt}},setLocked:function(Bt){B=Bt},setClear:function(Bt){Ht!==Bt&&(kt&&(Bt=1-Bt),n.clearDepth(Bt),Ht=Bt)},reset:function(){B=!1,J=null,ot=null,Ht=null,kt=!1}}}function s(){let B=!1,kt=null,J=null,ot=null,Ht=null,Bt=null,ue=null,Be=null,q=null;return{setTest:function(gt){B||(gt?ht(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(gt){kt!==gt&&!B&&(n.stencilMask(gt),kt=gt)},setFunc:function(gt,vt,mt){(J!==gt||ot!==vt||Ht!==mt)&&(n.stencilFunc(gt,vt,mt),J=gt,ot=vt,Ht=mt)},setOp:function(gt,vt,mt){(Bt!==gt||ue!==vt||Be!==mt)&&(n.stencilOp(gt,vt,mt),Bt=gt,ue=vt,Be=mt)},setLocked:function(gt){B=gt},setClear:function(gt){q!==gt&&(n.clearStencil(gt),q=gt)},reset:function(){B=!1,kt=null,J=null,ot=null,Ht=null,Bt=null,ue=null,Be=null,q=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,p=[],g=null,m=!1,_=null,f=null,x=null,w=null,v=null,E=null,A=null,T=new ce(0,0,0),I=0,M=!1,y=null,b=null,P=null,k=null,C=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Z=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=Z>=2);let nt=null,bt={};const Ct=n.getParameter(n.SCISSOR_BOX),dt=n.getParameter(n.VIEWPORT),Pt=new tn().fromArray(Ct),H=new tn().fromArray(dt);function it(B,kt,J,ot){const Ht=new Uint8Array(4),Bt=n.createTexture();n.bindTexture(B,Bt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<J;ue++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(kt,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,Ht):n.texImage2D(kt+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ht);return Bt}const Mt={};Mt[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),Mt[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Mt[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ht(n.DEPTH_TEST),r.setFunc(yr),at(!1),Gt($u),ht(n.CULL_FACE),D(ks);function ht(B){d[B]!==!0&&(n.enable(B),d[B]=!0)}function Yt(B){d[B]!==!1&&(n.disable(B),d[B]=!1)}function It(B,kt){return h[B]!==kt?(n.bindFramebuffer(B,kt),h[B]=kt,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=kt),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=kt),!0):!1}function Jt(B,kt){let J=p,ot=!1;if(B){J=u.get(kt),J===void 0&&(J=[],u.set(kt,J));const Ht=B.textures;if(J.length!==Ht.length||J[0]!==n.COLOR_ATTACHMENT0){for(let Bt=0,ue=Ht.length;Bt<ue;Bt++)J[Bt]=n.COLOR_ATTACHMENT0+Bt;J.length=Ht.length,ot=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ot=!0);ot&&n.drawBuffers(J)}function fe(B){return g!==B?(n.useProgram(B),g=B,!0):!1}const Y={[io]:n.FUNC_ADD,[N0]:n.FUNC_SUBTRACT,[O0]:n.FUNC_REVERSE_SUBTRACT};Y[F0]=n.MIN,Y[B0]=n.MAX;const ct={[z0]:n.ZERO,[$0]:n.ONE,[H0]:n.SRC_COLOR,[Ed]:n.SRC_ALPHA,[Y0]:n.SRC_ALPHA_SATURATE,[X0]:n.DST_COLOR,[V0]:n.DST_ALPHA,[G0]:n.ONE_MINUS_SRC_COLOR,[Td]:n.ONE_MINUS_SRC_ALPHA,[q0]:n.ONE_MINUS_DST_COLOR,[W0]:n.ONE_MINUS_DST_ALPHA,[j0]:n.CONSTANT_COLOR,[K0]:n.ONE_MINUS_CONSTANT_COLOR,[Z0]:n.CONSTANT_ALPHA,[J0]:n.ONE_MINUS_CONSTANT_ALPHA};function D(B,kt,J,ot,Ht,Bt,ue,Be,q,gt){if(B===ks){m===!0&&(Yt(n.BLEND),m=!1);return}if(m===!1&&(ht(n.BLEND),m=!0),B!==U0){if(B!==_||gt!==M){if((f!==io||v!==io)&&(n.blendEquation(n.FUNC_ADD),f=io,v=io),gt)switch(B){case dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sd:n.blendFunc(n.ONE,n.ONE);break;case Hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sd:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}x=null,w=null,E=null,A=null,T.set(0,0,0),I=0,_=B,M=gt}return}Ht=Ht||kt,Bt=Bt||J,ue=ue||ot,(kt!==f||Ht!==v)&&(n.blendEquationSeparate(Y[kt],Y[Ht]),f=kt,v=Ht),(J!==x||ot!==w||Bt!==E||ue!==A)&&(n.blendFuncSeparate(ct[J],ct[ot],ct[Bt],ct[ue]),x=J,w=ot,E=Bt,A=ue),(Be.equals(T)===!1||q!==I)&&(n.blendColor(Be.r,Be.g,Be.b,q),T.copy(Be),I=q),_=B,M=!1}function Ft(B,kt){B.side===xn?Yt(n.CULL_FACE):ht(n.CULL_FACE);let J=B.side===On;kt&&(J=!J),at(J),B.blending===dr&&B.transparent===!1?D(ks):D(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),o.setMask(B.colorWrite);const ot=B.stencilWrite;a.setTest(ot),ot&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Kt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function at(B){y!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),y=B)}function Gt(B){B!==D0?(ht(n.CULL_FACE),B!==b&&(B===$u?n.cullFace(n.BACK):B===k0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),b=B}function St(B){B!==P&&(V&&n.lineWidth(B),P=B)}function Kt(B,kt,J){B?(ht(n.POLYGON_OFFSET_FILL),(k!==kt||C!==J)&&(n.polygonOffset(kt,J),k=kt,C=J)):Yt(n.POLYGON_OFFSET_FILL)}function Nt(B){B?ht(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function L(B){B===void 0&&(B=n.TEXTURE0+z-1),nt!==B&&(n.activeTexture(B),nt=B)}function R(B,kt,J){J===void 0&&(nt===null?J=n.TEXTURE0+z-1:J=nt);let ot=bt[J];ot===void 0&&(ot={type:void 0,texture:void 0},bt[J]=ot),(ot.type!==B||ot.texture!==kt)&&(nt!==J&&(n.activeTexture(J),nt=J),n.bindTexture(B,kt||Mt[B]),ot.type=B,ot.texture=kt)}function $(){const B=bt[nt];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function tt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ut(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function jt(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Vt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $t(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(B){Pt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Pt.copy(B))}function Ot(B){H.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),H.copy(B))}function Se(B,kt){let J=c.get(kt);J===void 0&&(J=new WeakMap,c.set(kt,J));let ot=J.get(B);ot===void 0&&(ot=n.getUniformBlockIndex(kt,B.name),J.set(B,ot))}function me(B,kt){const ot=c.get(kt).get(B);l.get(kt)!==ot&&(n.uniformBlockBinding(kt,ot,B.__bindingPointIndex),l.set(kt,ot))}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},nt=null,bt={},h={},u=new WeakMap,p=[],g=null,m=!1,_=null,f=null,x=null,w=null,v=null,E=null,A=null,T=new ce(0,0,0),I=0,M=!1,y=null,b=null,P=null,k=null,C=null,Pt.set(0,0,n.canvas.width,n.canvas.height),H.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ht,disable:Yt,bindFramebuffer:It,drawBuffers:Jt,useProgram:fe,setBlending:D,setMaterial:Ft,setFlipSided:at,setCullFace:Gt,setLineWidth:St,setPolygonOffset:Kt,setScissorTest:Nt,activeTexture:L,bindTexture:R,unbindTexture:$,compressedTexImage2D:tt,compressedTexImage3D:ut,texImage2D:$t,texImage3D:ie,updateUBOMapping:Se,uniformBlockBinding:me,texStorage2D:ye,texStorage3D:wt,texSubImage2D:et,texSubImage3D:jt,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Vt,scissor:ne,viewport:Ot,reset:Ue}}function Ff(n,t,e,i){const s=xM(i);switch(e){case cm:return n*t;case hm:return n*t;case um:return n*t*2;case qh:return n*t/s.components*s.byteLength;case Yh:return n*t/s.components*s.byteLength;case fm:return n*t*2/s.components*s.byteLength;case jh:return n*t*2/s.components*s.byteLength;case dm:return n*t*3/s.components*s.byteLength;case Ei:return n*t*4/s.components*s.byteLength;case Kh:return n*t*4/s.components*s.byteLength;case Rl:case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Il:case Ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fd:case zd:return Math.max(n,16)*Math.max(t,8)/4;case Od:case Bd:return Math.max(n,8)*Math.max(t,8)/2;case $d:case Hd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wd:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xd:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qd:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Yd:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jd:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kd:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Zd:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jd:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Qd:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case eh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ih:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Pl:case sh:case oh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pm:case rh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ah:case lh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xM(n){switch(n){case ps:case rm:return{byteLength:1,components:1};case ya:case am:case Na:return{byteLength:2,components:1};case Wh:case Xh:return{byteLength:2,components:4};case vo:case Vh:case Oi:return{byteLength:4,components:1};case lm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function yM(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,d=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return p?new OffscreenCanvas(L,R):Wl("canvas")}function m(L,R,$){let tt=1;const ut=Nt(L);if((ut.width>$||ut.height>$)&&(tt=$/Math.max(ut.width,ut.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const et=Math.floor(tt*ut.width),jt=Math.floor(tt*ut.height);h===void 0&&(h=g(et,jt));const Dt=R?g(et,jt):h;return Dt.width=et,Dt.height=jt,Dt.getContext("2d").drawImage(L,0,0,et,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+et+"x"+jt+")."),Dt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),L;return L}function _(L){return L.generateMipmaps}function f(L){n.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(L,R,$,tt,ut=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let et=R;if(R===n.RED&&($===n.FLOAT&&(et=n.R32F),$===n.HALF_FLOAT&&(et=n.R16F),$===n.UNSIGNED_BYTE&&(et=n.R8)),R===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(et=n.R8UI),$===n.UNSIGNED_SHORT&&(et=n.R16UI),$===n.UNSIGNED_INT&&(et=n.R32UI),$===n.BYTE&&(et=n.R8I),$===n.SHORT&&(et=n.R16I),$===n.INT&&(et=n.R32I)),R===n.RG&&($===n.FLOAT&&(et=n.RG32F),$===n.HALF_FLOAT&&(et=n.RG16F),$===n.UNSIGNED_BYTE&&(et=n.RG8)),R===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(et=n.RG8UI),$===n.UNSIGNED_SHORT&&(et=n.RG16UI),$===n.UNSIGNED_INT&&(et=n.RG32UI),$===n.BYTE&&(et=n.RG8I),$===n.SHORT&&(et=n.RG16I),$===n.INT&&(et=n.RG32I)),R===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(et=n.RGB8UI),$===n.UNSIGNED_SHORT&&(et=n.RGB16UI),$===n.UNSIGNED_INT&&(et=n.RGB32UI),$===n.BYTE&&(et=n.RGB8I),$===n.SHORT&&(et=n.RGB16I),$===n.INT&&(et=n.RGB32I)),R===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),$===n.UNSIGNED_INT&&(et=n.RGBA32UI),$===n.BYTE&&(et=n.RGBA8I),$===n.SHORT&&(et=n.RGBA16I),$===n.INT&&(et=n.RGBA32I)),R===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),R===n.RGBA){const jt=ut?vc:Pe.getTransfer(tt);$===n.FLOAT&&(et=n.RGBA32F),$===n.HALF_FLOAT&&(et=n.RGBA16F),$===n.UNSIGNED_BYTE&&(et=jt===Ne?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(L,R){let $;return L?R===null||R===vo||R===Sr?$=n.DEPTH24_STENCIL8:R===Oi?$=n.DEPTH32F_STENCIL8:R===ya&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===vo||R===Sr?$=n.DEPTH_COMPONENT24:R===Oi?$=n.DEPTH_COMPONENT32F:R===ya&&($=n.DEPTH_COMPONENT16),$}function E(L,R){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==Kn&&L.minFilter!==Ni?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function A(L){const R=L.target;R.removeEventListener("dispose",A),I(R),R.isVideoTexture&&d.delete(R)}function T(L){const R=L.target;R.removeEventListener("dispose",T),y(R)}function I(L){const R=i.get(L);if(R.__webglInit===void 0)return;const $=L.source,tt=u.get($);if(tt){const ut=tt[R.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&M(L),Object.keys(tt).length===0&&u.delete($)}i.remove(L)}function M(L){const R=i.get(L);n.deleteTexture(R.__webglTexture);const $=L.source,tt=u.get($);delete tt[R.__cacheKey],r.memory.textures--}function y(L){const R=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(R.__webglFramebuffer[tt]))for(let ut=0;ut<R.__webglFramebuffer[tt].length;ut++)n.deleteFramebuffer(R.__webglFramebuffer[tt][ut]);else n.deleteFramebuffer(R.__webglFramebuffer[tt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[tt])}else{if(Array.isArray(R.__webglFramebuffer))for(let tt=0;tt<R.__webglFramebuffer.length;tt++)n.deleteFramebuffer(R.__webglFramebuffer[tt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let tt=0;tt<R.__webglColorRenderbuffer.length;tt++)R.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[tt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const $=L.textures;for(let tt=0,ut=$.length;tt<ut;tt++){const et=i.get($[tt]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),r.memory.textures--),i.remove($[tt])}i.remove(L)}let b=0;function P(){b=0}function k(){const L=b;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),b+=1,L}function C(L){const R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function z(L,R){const $=i.get(L);if(L.isVideoTexture&&St(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){const tt=L.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H($,L,R);return}}e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+R)}function V(L,R){const $=i.get(L);if(L.version>0&&$.__version!==L.version){H($,L,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+R)}function Z(L,R){const $=i.get(L);if(L.version>0&&$.__version!==L.version){H($,L,R);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+R)}function W(L,R){const $=i.get(L);if(L.version>0&&$.__version!==L.version){it($,L,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+R)}const nt={[di]:n.REPEAT,[ao]:n.CLAMP_TO_EDGE,[Nd]:n.MIRRORED_REPEAT},bt={[Kn]:n.NEAREST,[a_]:n.NEAREST_MIPMAP_NEAREST,[Va]:n.NEAREST_MIPMAP_LINEAR,[Ni]:n.LINEAR,[Ic]:n.LINEAR_MIPMAP_NEAREST,[lo]:n.LINEAR_MIPMAP_LINEAR},Ct={[h_]:n.NEVER,[__]:n.ALWAYS,[u_]:n.LESS,[gm]:n.LEQUAL,[f_]:n.EQUAL,[g_]:n.GEQUAL,[p_]:n.GREATER,[m_]:n.NOTEQUAL};function dt(L,R){if(R.type===Oi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ni||R.magFilter===Ic||R.magFilter===Va||R.magFilter===lo||R.minFilter===Ni||R.minFilter===Ic||R.minFilter===Va||R.minFilter===lo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,nt[R.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,nt[R.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,nt[R.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,bt[R.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,bt[R.minFilter]),R.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ct[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Kn||R.minFilter!==Va&&R.minFilter!==lo||R.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Pt(L,R){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",A));const tt=R.source;let ut=u.get(tt);ut===void 0&&(ut={},u.set(tt,ut));const et=C(R);if(et!==L.__cacheKey){ut[et]===void 0&&(ut[et]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,$=!0),ut[et].usedTimes++;const jt=ut[L.__cacheKey];jt!==void 0&&(ut[L.__cacheKey].usedTimes--,jt.usedTimes===0&&M(R)),L.__cacheKey=et,L.__webglTexture=ut[et].texture}return $}function H(L,R,$){let tt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(tt=n.TEXTURE_3D);const ut=Pt(L,R),et=R.source;e.bindTexture(tt,L.__webglTexture,n.TEXTURE0+$);const jt=i.get(et);if(et.version!==jt.__version||ut===!0){e.activeTexture(n.TEXTURE0+$);const Dt=Pe.getPrimaries(Pe.workingColorSpace),Vt=R.colorSpace===Is?null:Pe.getPrimaries(R.colorSpace),ye=R.colorSpace===Is||Dt===Vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let wt=m(R.image,!1,s.maxTextureSize);wt=Kt(R,wt);const $t=o.convert(R.format,R.colorSpace),ie=o.convert(R.type);let ne=w(R.internalFormat,$t,ie,R.colorSpace,R.isVideoTexture);dt(tt,R);let Ot;const Se=R.mipmaps,me=R.isVideoTexture!==!0,Ue=jt.__version===void 0||ut===!0,B=et.dataReady,kt=E(R,wt);if(R.isDepthTexture)ne=v(R.format===Er,R.type),Ue&&(me?e.texStorage2D(n.TEXTURE_2D,1,ne,wt.width,wt.height):e.texImage2D(n.TEXTURE_2D,0,ne,wt.width,wt.height,0,$t,ie,null));else if(R.isDataTexture)if(Se.length>0){me&&Ue&&e.texStorage2D(n.TEXTURE_2D,kt,ne,Se[0].width,Se[0].height);for(let J=0,ot=Se.length;J<ot;J++)Ot=Se[J],me?B&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Ot.width,Ot.height,$t,ie,Ot.data):e.texImage2D(n.TEXTURE_2D,J,ne,Ot.width,Ot.height,0,$t,ie,Ot.data);R.generateMipmaps=!1}else me?(Ue&&e.texStorage2D(n.TEXTURE_2D,kt,ne,wt.width,wt.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt.width,wt.height,$t,ie,wt.data)):e.texImage2D(n.TEXTURE_2D,0,ne,wt.width,wt.height,0,$t,ie,wt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){me&&Ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,ne,Se[0].width,Se[0].height,wt.depth);for(let J=0,ot=Se.length;J<ot;J++)if(Ot=Se[J],R.format!==Ei)if($t!==null)if(me){if(B)if(R.layerUpdates.size>0){const Ht=Ff(Ot.width,Ot.height,R.format,R.type);for(const Bt of R.layerUpdates){const ue=Ot.data.subarray(Bt*Ht/Ot.data.BYTES_PER_ELEMENT,(Bt+1)*Ht/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,Bt,Ot.width,Ot.height,1,$t,ue)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ot.width,Ot.height,wt.depth,$t,Ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,ne,Ot.width,Ot.height,wt.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ot.width,Ot.height,wt.depth,$t,ie,Ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,ne,Ot.width,Ot.height,wt.depth,0,$t,ie,Ot.data)}else{me&&Ue&&e.texStorage2D(n.TEXTURE_2D,kt,ne,Se[0].width,Se[0].height);for(let J=0,ot=Se.length;J<ot;J++)Ot=Se[J],R.format!==Ei?$t!==null?me?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Ot.width,Ot.height,$t,Ot.data):e.compressedTexImage2D(n.TEXTURE_2D,J,ne,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?B&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Ot.width,Ot.height,$t,ie,Ot.data):e.texImage2D(n.TEXTURE_2D,J,ne,Ot.width,Ot.height,0,$t,ie,Ot.data)}else if(R.isDataArrayTexture)if(me){if(Ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,ne,wt.width,wt.height,wt.depth),B)if(R.layerUpdates.size>0){const J=Ff(wt.width,wt.height,R.format,R.type);for(const ot of R.layerUpdates){const Ht=wt.data.subarray(ot*J/wt.data.BYTES_PER_ELEMENT,(ot+1)*J/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,wt.width,wt.height,1,$t,ie,Ht)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,$t,ie,wt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,wt.width,wt.height,wt.depth,0,$t,ie,wt.data);else if(R.isData3DTexture)me?(Ue&&e.texStorage3D(n.TEXTURE_3D,kt,ne,wt.width,wt.height,wt.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,$t,ie,wt.data)):e.texImage3D(n.TEXTURE_3D,0,ne,wt.width,wt.height,wt.depth,0,$t,ie,wt.data);else if(R.isFramebufferTexture){if(Ue)if(me)e.texStorage2D(n.TEXTURE_2D,kt,ne,wt.width,wt.height);else{let J=wt.width,ot=wt.height;for(let Ht=0;Ht<kt;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,ne,J,ot,0,$t,ie,null),J>>=1,ot>>=1}}else if(Se.length>0){if(me&&Ue){const J=Nt(Se[0]);e.texStorage2D(n.TEXTURE_2D,kt,ne,J.width,J.height)}for(let J=0,ot=Se.length;J<ot;J++)Ot=Se[J],me?B&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,$t,ie,Ot):e.texImage2D(n.TEXTURE_2D,J,ne,$t,ie,Ot);R.generateMipmaps=!1}else if(me){if(Ue){const J=Nt(wt);e.texStorage2D(n.TEXTURE_2D,kt,ne,J.width,J.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$t,ie,wt)}else e.texImage2D(n.TEXTURE_2D,0,ne,$t,ie,wt);_(R)&&f(tt),jt.__version=et.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function it(L,R,$){if(R.image.length!==6)return;const tt=Pt(L,R),ut=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+$);const et=i.get(ut);if(ut.version!==et.__version||tt===!0){e.activeTexture(n.TEXTURE0+$);const jt=Pe.getPrimaries(Pe.workingColorSpace),Dt=R.colorSpace===Is?null:Pe.getPrimaries(R.colorSpace),Vt=R.colorSpace===Is||jt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);const ye=R.isCompressedTexture||R.image[0].isCompressedTexture,wt=R.image[0]&&R.image[0].isDataTexture,$t=[];for(let ot=0;ot<6;ot++)!ye&&!wt?$t[ot]=m(R.image[ot],!0,s.maxCubemapSize):$t[ot]=wt?R.image[ot].image:R.image[ot],$t[ot]=Kt(R,$t[ot]);const ie=$t[0],ne=o.convert(R.format,R.colorSpace),Ot=o.convert(R.type),Se=w(R.internalFormat,ne,Ot,R.colorSpace),me=R.isVideoTexture!==!0,Ue=et.__version===void 0||tt===!0,B=ut.dataReady;let kt=E(R,ie);dt(n.TEXTURE_CUBE_MAP,R);let J;if(ye){me&&Ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Se,ie.width,ie.height);for(let ot=0;ot<6;ot++){J=$t[ot].mipmaps;for(let Ht=0;Ht<J.length;Ht++){const Bt=J[Ht];R.format!==Ei?ne!==null?me?B&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht,0,0,Bt.width,Bt.height,ne,Bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht,Se,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht,0,0,Bt.width,Bt.height,ne,Ot,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht,Se,Bt.width,Bt.height,0,ne,Ot,Bt.data)}}}else{if(J=R.mipmaps,me&&Ue){J.length>0&&kt++;const ot=Nt($t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,kt,Se,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(wt){me?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,$t[ot].width,$t[ot].height,ne,Ot,$t[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Se,$t[ot].width,$t[ot].height,0,ne,Ot,$t[ot].data);for(let Ht=0;Ht<J.length;Ht++){const ue=J[Ht].image[ot].image;me?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht+1,0,0,ue.width,ue.height,ne,Ot,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht+1,Se,ue.width,ue.height,0,ne,Ot,ue.data)}}else{me?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,ne,Ot,$t[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Se,ne,Ot,$t[ot]);for(let Ht=0;Ht<J.length;Ht++){const Bt=J[Ht];me?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht+1,0,0,ne,Ot,Bt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht+1,Se,ne,Ot,Bt.image[ot])}}}_(R)&&f(n.TEXTURE_CUBE_MAP),et.__version=ut.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Mt(L,R,$,tt,ut,et){const jt=o.convert($.format,$.colorSpace),Dt=o.convert($.type),Vt=w($.internalFormat,jt,Dt,$.colorSpace),ye=i.get(R),wt=i.get($);if(wt.__renderTarget=R,!ye.__hasExternalTextures){const $t=Math.max(1,R.width>>et),ie=Math.max(1,R.height>>et);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,et,Vt,$t,ie,R.depth,0,jt,Dt,null):e.texImage2D(ut,et,Vt,$t,ie,0,jt,Dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Gt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,ut,wt.__webglTexture,0,at(R)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,ut,wt.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(L,R,$){if(n.bindRenderbuffer(n.RENDERBUFFER,L),R.depthBuffer){const tt=R.depthTexture,ut=tt&&tt.isDepthTexture?tt.type:null,et=v(R.stencilBuffer,ut),jt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=at(R);Gt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,et,R.width,R.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,et,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,et,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,jt,n.RENDERBUFFER,L)}else{const tt=R.textures;for(let ut=0;ut<tt.length;ut++){const et=tt[ut],jt=o.convert(et.format,et.colorSpace),Dt=o.convert(et.type),Vt=w(et.internalFormat,jt,Dt,et.colorSpace),ye=at(R);$&&Gt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,Vt,R.width,R.height):Gt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,Vt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Vt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=i.get(R.depthTexture);tt.__renderTarget=R,(!tt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),z(R.depthTexture,0);const ut=tt.__webglTexture,et=at(R);if(R.depthTexture.format===hr)Gt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(R.depthTexture.format===Er)Gt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function It(L){const R=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){const tt=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),tt){const ut=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,tt.removeEventListener("dispose",ut)};tt.addEventListener("dispose",ut),R.__depthDisposeCallback=ut}R.__boundDepthTexture=tt}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Yt(R.__webglFramebuffer,L)}else if($){R.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[tt]),R.__webglDepthbuffer[tt]===void 0)R.__webglDepthbuffer[tt]=n.createRenderbuffer(),ht(R.__webglDepthbuffer[tt],L,!1);else{const ut=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=R.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,et)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ht(R.__webglDepthbuffer,L,!1);else{const tt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(L,R,$){const tt=i.get(L);R!==void 0&&Mt(tt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&It(L)}function fe(L){const R=L.texture,$=i.get(L),tt=i.get(R);L.addEventListener("dispose",T);const ut=L.textures,et=L.isWebGLCubeRenderTarget===!0,jt=ut.length>1;if(jt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=R.version,r.memory.textures++),et){$.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer[Dt]=[];for(let Vt=0;Vt<R.mipmaps.length;Vt++)$.__webglFramebuffer[Dt][Vt]=n.createFramebuffer()}else $.__webglFramebuffer[Dt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer=[];for(let Dt=0;Dt<R.mipmaps.length;Dt++)$.__webglFramebuffer[Dt]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(jt)for(let Dt=0,Vt=ut.length;Dt<Vt;Dt++){const ye=i.get(ut[Dt]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),r.memory.textures++)}if(L.samples>0&&Gt(L)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Dt=0;Dt<ut.length;Dt++){const Vt=ut[Dt];$.__webglColorRenderbuffer[Dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Dt]);const ye=o.convert(Vt.format,Vt.colorSpace),wt=o.convert(Vt.type),$t=w(Vt.internalFormat,ye,wt,Vt.colorSpace,L.isXRRenderTarget===!0),ie=at(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,$t,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,$.__webglColorRenderbuffer[Dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),ht($.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),dt(n.TEXTURE_CUBE_MAP,R);for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Vt=0;Vt<R.mipmaps.length;Vt++)Mt($.__webglFramebuffer[Dt][Vt],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Vt);else Mt($.__webglFramebuffer[Dt],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);_(R)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(jt){for(let Dt=0,Vt=ut.length;Dt<Vt;Dt++){const ye=ut[Dt],wt=i.get(ye);e.bindTexture(n.TEXTURE_2D,wt.__webglTexture),dt(n.TEXTURE_2D,ye),Mt($.__webglFramebuffer,L,ye,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,0),_(ye)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let Dt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Dt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Dt,tt.__webglTexture),dt(Dt,R),R.mipmaps&&R.mipmaps.length>0)for(let Vt=0;Vt<R.mipmaps.length;Vt++)Mt($.__webglFramebuffer[Vt],L,R,n.COLOR_ATTACHMENT0,Dt,Vt);else Mt($.__webglFramebuffer,L,R,n.COLOR_ATTACHMENT0,Dt,0);_(R)&&f(Dt),e.unbindTexture()}L.depthBuffer&&It(L)}function Y(L){const R=L.textures;for(let $=0,tt=R.length;$<tt;$++){const ut=R[$];if(_(ut)){const et=x(L),jt=i.get(ut).__webglTexture;e.bindTexture(et,jt),f(et),e.unbindTexture()}}}const ct=[],D=[];function Ft(L){if(L.samples>0){if(Gt(L)===!1){const R=L.textures,$=L.width,tt=L.height;let ut=n.COLOR_BUFFER_BIT;const et=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,jt=i.get(L),Dt=R.length>1;if(Dt)for(let Vt=0;Vt<R.length;Vt++)e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Vt=0;Vt<R.length;Vt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),Dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,jt.__webglColorRenderbuffer[Vt]);const ye=i.get(R[Vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,$,tt,0,0,$,tt,ut,n.NEAREST),l===!0&&(ct.length=0,D.length=0,ct.push(n.COLOR_ATTACHMENT0+Vt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ct.push(et),D.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Dt)for(let Vt=0;Vt<R.length;Vt++){e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,jt.__webglColorRenderbuffer[Vt]);const ye=i.get(R[Vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,ye,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const R=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function at(L){return Math.min(s.maxSamples,L.samples)}function Gt(L){const R=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function St(L){const R=r.render.frame;d.get(L)!==R&&(d.set(L,R),L.update())}function Kt(L,R){const $=L.colorSpace,tt=L.format,ut=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Or&&$!==Is&&(Pe.getTransfer($)===Ne?(tt!==Ei||ut!==ps)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),R}function Nt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=P,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=Jt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Gt}function MM(n,t){function e(i,s=Is){let o;const r=Pe.getTransfer(s);if(i===ps)return n.UNSIGNED_BYTE;if(i===Wh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rm)return n.BYTE;if(i===am)return n.SHORT;if(i===ya)return n.UNSIGNED_SHORT;if(i===Vh)return n.INT;if(i===vo)return n.UNSIGNED_INT;if(i===Oi)return n.FLOAT;if(i===Na)return n.HALF_FLOAT;if(i===cm)return n.ALPHA;if(i===dm)return n.RGB;if(i===Ei)return n.RGBA;if(i===hm)return n.LUMINANCE;if(i===um)return n.LUMINANCE_ALPHA;if(i===hr)return n.DEPTH_COMPONENT;if(i===Er)return n.DEPTH_STENCIL;if(i===qh)return n.RED;if(i===Yh)return n.RED_INTEGER;if(i===fm)return n.RG;if(i===jh)return n.RG_INTEGER;if(i===Kh)return n.RGBA_INTEGER;if(i===Rl||i===Cl||i===Il||i===Ll)if(r===Ne)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Rl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Il)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ll)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Rl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Il)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ll)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Od||i===Fd||i===Bd||i===zd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Od)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bd)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$d||i===Hd||i===Gd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===$d||i===Hd)return r===Ne?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Gd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vd||i===Wd||i===Xd||i===qd||i===Yd||i===jd||i===Kd||i===Zd||i===Jd||i===Qd||i===th||i===eh||i===nh||i===ih)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Vd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===th)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eh)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nh)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ih)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===sh||i===oh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Pl)return r===Ne?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pm||i===rh||i===ah||i===lh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Pl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===rh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ah)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class bM extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class oi extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const SM={type:"move"};class sd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const m of t.hand.values()){const _=e.getJointPose(m,i),f=this._getHandJoint(c,m);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(SM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new oi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const EM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TM=`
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

}`;class AM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Ln,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Gs({vertexShader:EM,fragmentShader:TM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new Ar(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class RM extends Lo{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,g=null;const m=new AM,_=e.getContextAttributes();let f=null,x=null;const w=[],v=[],E=new yt;let A=null;const T=new li;T.viewport=new tn;const I=new li;I.viewport=new tn;const M=[T,I],y=new bM;let b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let it=w[H];return it===void 0&&(it=new sd,w[H]=it),it.getTargetRaySpace()},this.getControllerGrip=function(H){let it=w[H];return it===void 0&&(it=new sd,w[H]=it),it.getGripSpace()},this.getHand=function(H){let it=w[H];return it===void 0&&(it=new sd,w[H]=it),it.getHandSpace()};function k(H){const it=v.indexOf(H.inputSource);if(it===-1)return;const Mt=w[it];Mt!==void 0&&(Mt.update(H.inputSource,H.frame,c||r),Mt.dispatchEvent({type:H.type,data:H.inputSource}))}function C(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",z);for(let H=0;H<w.length;H++){const it=v[H];it!==null&&(v[H]=null,w[H].disconnect(it))}b=null,P=null,m.reset(),t.setRenderTarget(f),p=null,u=null,h=null,s=null,x=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){o=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",C),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){const it={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new wo(p.framebufferWidth,p.framebufferHeight,{format:Ei,type:ps,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let it=null,Mt=null,ht=null;_.depth&&(ht=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=_.stencil?Er:hr,Mt=_.stencil?Sr:vo);const Yt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(Yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new wo(u.textureWidth,u.textureHeight,{format:Ei,type:ps,depthTexture:new Rm(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(H){for(let it=0;it<H.removed.length;it++){const Mt=H.removed[it],ht=v.indexOf(Mt);ht>=0&&(v[ht]=null,w[ht].disconnect(Mt))}for(let it=0;it<H.added.length;it++){const Mt=H.added[it];let ht=v.indexOf(Mt);if(ht===-1){for(let It=0;It<w.length;It++)if(It>=v.length){v.push(Mt),ht=It;break}else if(v[It]===null){v[It]=Mt,ht=It;break}if(ht===-1)break}const Yt=w[ht];Yt&&Yt.connect(Mt)}}const V=new N,Z=new N;function W(H,it,Mt){V.setFromMatrixPosition(it.matrixWorld),Z.setFromMatrixPosition(Mt.matrixWorld);const ht=V.distanceTo(Z),Yt=it.projectionMatrix.elements,It=Mt.projectionMatrix.elements,Jt=Yt[14]/(Yt[10]-1),fe=Yt[14]/(Yt[10]+1),Y=(Yt[9]+1)/Yt[5],ct=(Yt[9]-1)/Yt[5],D=(Yt[8]-1)/Yt[0],Ft=(It[8]+1)/It[0],at=Jt*D,Gt=Jt*Ft,St=ht/(-D+Ft),Kt=St*-D;if(it.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Kt),H.translateZ(St),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Yt[10]===-1)H.projectionMatrix.copy(it.projectionMatrix),H.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Nt=Jt+St,L=fe+St,R=at-Kt,$=Gt+(ht-Kt),tt=Y*fe/L*Nt,ut=ct*fe/L*Nt;H.projectionMatrix.makePerspective(R,$,tt,ut,Nt,L),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function nt(H,it){it===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(it.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let it=H.near,Mt=H.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),y.near=I.near=T.near=it,y.far=I.far=T.far=Mt,(b!==y.near||P!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,P=y.far),T.layers.mask=H.layers.mask|2,I.layers.mask=H.layers.mask|4,y.layers.mask=T.layers.mask|I.layers.mask;const ht=H.parent,Yt=y.cameras;nt(y,ht);for(let It=0;It<Yt.length;It++)nt(Yt[It],ht);Yt.length===2?W(y,T,I):y.projectionMatrix.copy(T.projectionMatrix),bt(H,y,ht)};function bt(H,it,Mt){Mt===null?H.matrix.copy(it.matrixWorld):(H.matrix.copy(Mt.matrixWorld),H.matrix.invert(),H.matrix.multiply(it.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(it.projectionMatrix),H.projectionMatrixInverse.copy(it.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ch*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(y)};let Ct=null;function dt(H,it){if(d=it.getViewerPose(c||r),g=it,d!==null){const Mt=d.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let ht=!1;Mt.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let It=0;It<Mt.length;It++){const Jt=Mt[It];let fe=null;if(p!==null)fe=p.getViewport(Jt);else{const ct=h.getViewSubImage(u,Jt);fe=ct.viewport,It===0&&(t.setRenderTargetTextures(x,ct.colorTexture,u.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(x))}let Y=M[It];Y===void 0&&(Y=new li,Y.layers.enable(It),Y.viewport=new tn,M[It]=Y),Y.matrix.fromArray(Jt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Jt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(fe.x,fe.y,fe.width,fe.height),It===0&&(y.matrix.copy(Y.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push(Y)}const Yt=s.enabledFeatures;if(Yt&&Yt.includes("depth-sensing")){const It=h.getDepthInformation(Mt[0]);It&&It.isValid&&It.texture&&m.init(t,It,s.renderState)}}for(let Mt=0;Mt<w.length;Mt++){const ht=v[Mt],Yt=w[Mt];ht!==null&&Yt!==void 0&&Yt.update(ht,it,c||r)}Ct&&Ct(H,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}const Pt=new Tm;Pt.setAnimationLoop(dt),this.setAnimationLoop=function(H){Ct=H},this.dispose=function(){}}}const to=new Wi,CM=new de;function IM(n,t){function e(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,bm(n)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function s(_,f,x,w,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(_,f):f.isMeshToonMaterial?(o(_,f),h(_,f)):f.isMeshPhongMaterial?(o(_,f),d(_,f)):f.isMeshStandardMaterial?(o(_,f),u(_,f),f.isMeshPhysicalMaterial&&p(_,f,v)):f.isMeshMatcapMaterial?(o(_,f),g(_,f)):f.isMeshDepthMaterial?o(_,f):f.isMeshDistanceMaterial?(o(_,f),m(_,f)):f.isMeshNormalMaterial?o(_,f):f.isLineBasicMaterial?(r(_,f),f.isLineDashedMaterial&&a(_,f)):f.isPointsMaterial?l(_,f,x,w):f.isSpriteMaterial?c(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,e(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===On&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,e(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===On&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,e(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,e(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);const x=t.get(f),w=x.envMap,v=x.envMapRotation;w&&(_.envMap.value=w,to.copy(v),to.x*=-1,to.y*=-1,to.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(to.y*=-1,to.z*=-1),_.envMapRotation.value.setFromMatrix4(CM.makeRotationFromEuler(to)),_.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,_.aoMapTransform))}function r(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform))}function a(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function l(_,f,x,w){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*x,_.scale.value=w*.5,f.map&&(_.map.value=f.map,e(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function d(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function h(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function u(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function p(_,f,x){_.ior.value=f.ior,f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===On&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=x.texture,_.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,f){f.matcap&&(_.matcap.value=f.matcap)}function m(_,f){const x=t.get(f).light;_.referencePosition.value.setFromMatrixPosition(x.matrixWorld),_.nearDistance.value=x.shadow.camera.near,_.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function LM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,w){const v=w.program;i.uniformBlockBinding(x,v)}function c(x,w){let v=s[x.id];v===void 0&&(g(x),v=d(x),s[x.id]=v,x.addEventListener("dispose",_));const E=w.program;i.updateUBOMapping(x,E);const A=t.render.frame;o[x.id]!==A&&(u(x),o[x.id]=A)}function d(x){const w=h();x.__bindingPointIndex=w;const v=n.createBuffer(),E=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,v),v}function h(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const w=s[x.id],v=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,T=v.length;A<T;A++){const I=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,y=I.length;M<y;M++){const b=I[M];if(p(b,A,M,E)===!0){const P=b.__offset,k=Array.isArray(b.value)?b.value:[b.value];let C=0;for(let z=0;z<k.length;z++){const V=k[z],Z=m(V);typeof V=="number"||typeof V=="boolean"?(b.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,P+C,b.__data)):V.isMatrix3?(b.__data[0]=V.elements[0],b.__data[1]=V.elements[1],b.__data[2]=V.elements[2],b.__data[3]=0,b.__data[4]=V.elements[3],b.__data[5]=V.elements[4],b.__data[6]=V.elements[5],b.__data[7]=0,b.__data[8]=V.elements[6],b.__data[9]=V.elements[7],b.__data[10]=V.elements[8],b.__data[11]=0):(V.toArray(b.__data,C),C+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,w,v,E){const A=x.value,T=w+"_"+v;if(E[T]===void 0)return typeof A=="number"||typeof A=="boolean"?E[T]=A:E[T]=A.clone(),!0;{const I=E[T];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return E[T]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(x){const w=x.uniforms;let v=0;const E=16;for(let T=0,I=w.length;T<I;T++){const M=Array.isArray(w[T])?w[T]:[w[T]];for(let y=0,b=M.length;y<b;y++){const P=M[y],k=Array.isArray(P.value)?P.value:[P.value];for(let C=0,z=k.length;C<z;C++){const V=k[C],Z=m(V),W=v%E,nt=W%Z.boundary,bt=W+nt;v+=nt,bt!==0&&E-bt<Z.storage&&(v+=E-bt),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=Z.storage}}}const A=v%E;return A>0&&(v+=E-A),x.__size=v,x.__cache={},this}function m(x){const w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function _(x){const w=x.target;w.removeEventListener("dispose",_);const v=r.indexOf(w.__bindingPointIndex);r.splice(v,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function f(){for(const x in s)n.deleteBuffer(s[x]);r=[],s={},o={}}return{bind:l,update:c,dispose:f}}class PM{constructor(t={}){const{canvas:e=x_(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),m=new Int32Array(4);let _=null,f=null;const x=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=Us,this.toneMappingExposure=1;const v=this;let E=!1,A=0,T=0,I=null,M=-1,y=null;const b=new tn,P=new tn;let k=null;const C=new ce(0);let z=0,V=e.width,Z=e.height,W=1,nt=null,bt=null;const Ct=new tn(0,0,V,Z),dt=new tn(0,0,V,Z);let Pt=!1;const H=new Qh;let it=!1,Mt=!1;const ht=new de,Yt=new de,It=new N,Jt=new tn,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Y=!1;function ct(){return I===null?W:1}let D=i;function Ft(S,O){return e.getContext(S,O)}try{const S={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gh}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),D===null){const O="webgl2";if(D=Ft(O,S),D===null)throw Ft(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let at,Gt,St,Kt,Nt,L,R,$,tt,ut,et,jt,Dt,Vt,ye,wt,$t,ie,ne,Ot,Se,me,Ue,B;function kt(){at=new Ox(D),at.init(),me=new MM(D,at),Gt=new Lx(D,at,t,me),St=new wM(D,at),Gt.reverseDepthBuffer&&u&&St.buffers.depth.setReversed(!0),Kt=new zx(D),Nt=new sM,L=new yM(D,at,St,Nt,Gt,me,Kt),R=new Dx(v),$=new Nx(v),tt=new q_(D),Ue=new Cx(D,tt),ut=new Fx(D,tt,Kt,Ue),et=new Hx(D,ut,tt,Kt),ne=new $x(D,Gt,L),wt=new Px(Nt),jt=new iM(v,R,$,at,Gt,Ue,wt),Dt=new IM(v,Nt),Vt=new rM,ye=new uM(at),ie=new Rx(v,R,$,St,et,p,l),$t=new _M(v,et,Gt),B=new LM(D,Kt,Gt,St),Ot=new Ix(D,at,Kt),Se=new Bx(D,at,Kt),Kt.programs=jt.programs,v.capabilities=Gt,v.extensions=at,v.properties=Nt,v.renderLists=Vt,v.shadowMap=$t,v.state=St,v.info=Kt}kt();const J=new RM(v,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const S=at.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=at.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(V,Z,!1))},this.getSize=function(S){return S.set(V,Z)},this.setSize=function(S,O,G=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,Z=O,e.width=Math.floor(S*W),e.height=Math.floor(O*W),G===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(V*W,Z*W).floor()},this.setDrawingBufferSize=function(S,O,G){V=S,Z=O,W=G,e.width=Math.floor(S*G),e.height=Math.floor(O*G),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(Ct)},this.setViewport=function(S,O,G,F){S.isVector4?Ct.set(S.x,S.y,S.z,S.w):Ct.set(S,O,G,F),St.viewport(b.copy(Ct).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(dt)},this.setScissor=function(S,O,G,F){S.isVector4?dt.set(S.x,S.y,S.z,S.w):dt.set(S,O,G,F),St.scissor(P.copy(dt).multiplyScalar(W).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(S){St.setScissorTest(Pt=S)},this.setOpaqueSort=function(S){nt=S},this.setTransparentSort=function(S){bt=S},this.getClearColor=function(S){return S.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(S=!0,O=!0,G=!0){let F=0;if(S){let U=!1;if(I!==null){const K=I.texture.format;U=K===Kh||K===jh||K===Yh}if(U){const K=I.texture.type,rt=K===ps||K===vo||K===ya||K===Sr||K===Wh||K===Xh,X=ie.getClearColor(),j=ie.getClearAlpha(),Tt=X.r,pt=X.g,Q=X.b;rt?(g[0]=Tt,g[1]=pt,g[2]=Q,g[3]=j,D.clearBufferuiv(D.COLOR,0,g)):(m[0]=Tt,m[1]=pt,m[2]=Q,m[3]=j,D.clearBufferiv(D.COLOR,0,m))}else F|=D.COLOR_BUFFER_BIT}O&&(F|=D.DEPTH_BUFFER_BIT),G&&(F|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Vt.dispose(),ye.dispose(),Nt.dispose(),R.dispose(),$.dispose(),et.dispose(),Ue.dispose(),B.dispose(),jt.dispose(),J.dispose(),J.removeEventListener("sessionstart",lt),J.removeEventListener("sessionend",zt),Et.stop()};function ot(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const S=Kt.autoReset,O=$t.enabled,G=$t.autoUpdate,F=$t.needsUpdate,U=$t.type;kt(),Kt.autoReset=S,$t.enabled=O,$t.autoUpdate=G,$t.needsUpdate=F,$t.type=U}function Bt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ue(S){const O=S.target;O.removeEventListener("dispose",ue),Be(O)}function Be(S){q(S),Nt.remove(S)}function q(S){const O=Nt.get(S).programs;O!==void 0&&(O.forEach(function(G){jt.releaseProgram(G)}),S.isShaderMaterial&&jt.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,G,F,U,K){O===null&&(O=fe);const rt=U.isMesh&&U.matrixWorld.determinant()<0,X=Rt(S,O,G,F,U);St.setMaterial(F,rt);let j=G.index,Tt=1;if(F.wireframe===!0){if(j=ut.getWireframeAttribute(G),j===void 0)return;Tt=2}const pt=G.drawRange,Q=G.attributes.position;let At=pt.start*Tt,te=(pt.start+pt.count)*Tt;K!==null&&(At=Math.max(At,K.start*Tt),te=Math.min(te,(K.start+K.count)*Tt)),j!==null?(At=Math.max(At,0),te=Math.min(te,j.count)):Q!=null&&(At=Math.max(At,0),te=Math.min(te,Q.count));const le=te-At;if(le<0||le===1/0)return;Ue.setup(U,F,X,G,j);let re,ae=Ot;if(j!==null&&(re=tt.get(j),ae=Se,ae.setIndex(re)),U.isMesh)F.wireframe===!0?(St.setLineWidth(F.wireframeLinewidth*ct()),ae.setMode(D.LINES)):ae.setMode(D.TRIANGLES);else if(U.isLine){let Lt=F.linewidth;Lt===void 0&&(Lt=1),St.setLineWidth(Lt*ct()),U.isLineSegments?ae.setMode(D.LINES):U.isLineLoop?ae.setMode(D.LINE_LOOP):ae.setMode(D.LINE_STRIP)}else U.isPoints?ae.setMode(D.POINTS):U.isSprite&&ae.setMode(D.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ae.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ae.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Lt=U._multiDrawStarts,vn=U._multiDrawCounts,Ie=U._multiDrawCount,bn=j?tt.get(j).bytesPerElement:1,Ii=Nt.get(F).currentProgram.getUniforms();for(let ge=0;ge<Ie;ge++)Ii.setValue(D,"_gl_DrawID",ge),ae.render(Lt[ge]/bn,vn[ge])}else if(U.isInstancedMesh)ae.renderInstances(At,le,U.count);else if(G.isInstancedBufferGeometry){const Lt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,vn=Math.min(G.instanceCount,Lt);ae.renderInstances(At,le,vn)}else ae.render(At,le)};function gt(S,O,G){S.transparent===!0&&S.side===xn&&S.forceSinglePass===!1?(S.side=On,S.needsUpdate=!0,_t(S,O,G),S.side=fs,S.needsUpdate=!0,_t(S,O,G),S.side=xn):_t(S,O,G)}this.compile=function(S,O,G=null){G===null&&(G=S),f=ye.get(G),f.init(O),w.push(f),G.traverseVisible(function(U){U.isLight&&U.layers.test(O.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),S!==G&&S.traverseVisible(function(U){U.isLight&&U.layers.test(O.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const F=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const K=U.material;if(K)if(Array.isArray(K))for(let rt=0;rt<K.length;rt++){const X=K[rt];gt(X,G,U),F.add(X)}else gt(K,G,U),F.add(K)}),w.pop(),f=null,F},this.compileAsync=function(S,O,G=null){const F=this.compile(S,O,G);return new Promise(U=>{function K(){if(F.forEach(function(rt){Nt.get(rt).currentProgram.isReady()&&F.delete(rt)}),F.size===0){U(S);return}setTimeout(K,10)}at.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let vt=null;function mt(S){vt&&vt(S)}function lt(){Et.stop()}function zt(){Et.start()}const Et=new Tm;Et.setAnimationLoop(mt),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(S){vt=S,J.setAnimationLoop(S),S===null?Et.stop():Et.start()},J.addEventListener("sessionstart",lt),J.addEventListener("sessionend",zt),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,O,I),f=ye.get(S,w.length),f.init(O),w.push(f),Yt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),H.setFromProjectionMatrix(Yt),Mt=this.localClippingEnabled,it=wt.init(this.clippingPlanes,Mt),_=Vt.get(S,x.length),_.init(),x.push(_),J.enabled===!0&&J.isPresenting===!0){const K=v.xr.getDepthSensingMesh();K!==null&&Wt(K,O,-1/0,v.sortObjects)}Wt(S,O,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(nt,bt),Y=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Y&&ie.addToRenderList(_,S),this.info.render.frame++,it===!0&&wt.beginShadows();const G=f.state.shadowsArray;$t.render(G,S,O),it===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const F=_.opaque,U=_.transmissive;if(f.setupLights(),O.isArrayCamera){const K=O.cameras;if(U.length>0)for(let rt=0,X=K.length;rt<X;rt++){const j=K[rt];pe(F,U,S,j)}Y&&ie.render(S);for(let rt=0,X=K.length;rt<X;rt++){const j=K[rt];he(_,S,j,j.viewport)}}else U.length>0&&pe(F,U,S,O),Y&&ie.render(S),he(_,S,O);I!==null&&(L.updateMultisampleRenderTarget(I),L.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,O),Ue.resetDefaultState(),M=-1,y=null,w.pop(),w.length>0?(f=w[w.length-1],it===!0&&wt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?_=x[x.length-1]:_=null};function Wt(S,O,G,F){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||H.intersectsSprite(S)){F&&Jt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Yt);const rt=et.update(S),X=S.material;X.visible&&_.push(S,rt,X,G,Jt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||H.intersectsObject(S))){const rt=et.update(S),X=S.material;if(F&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Jt.copy(S.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),Jt.copy(rt.boundingSphere.center)),Jt.applyMatrix4(S.matrixWorld).applyMatrix4(Yt)),Array.isArray(X)){const j=rt.groups;for(let Tt=0,pt=j.length;Tt<pt;Tt++){const Q=j[Tt],At=X[Q.materialIndex];At&&At.visible&&_.push(S,rt,At,G,Jt.z,Q)}}else X.visible&&_.push(S,rt,X,G,Jt.z,null)}}const K=S.children;for(let rt=0,X=K.length;rt<X;rt++)Wt(K[rt],O,G,F)}function he(S,O,G,F){const U=S.opaque,K=S.transmissive,rt=S.transparent;f.setupLightsView(G),it===!0&&wt.setGlobalState(v.clippingPlanes,G),F&&St.viewport(b.copy(F)),U.length>0&&Le(U,O,G),K.length>0&&Le(K,O,G),rt.length>0&&Le(rt,O,G),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function pe(S,O,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[F.id]===void 0&&(f.state.transmissionRenderTarget[F.id]=new wo(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Na:ps,minFilter:lo,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const K=f.state.transmissionRenderTarget[F.id],rt=F.viewport||b;K.setSize(rt.z,rt.w);const X=v.getRenderTarget();v.setRenderTarget(K),v.getClearColor(C),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),Y&&ie.render(G);const j=v.toneMapping;v.toneMapping=Us;const Tt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),f.setupLightsView(F),it===!0&&wt.setGlobalState(v.clippingPlanes,F),Le(S,G,F),L.updateMultisampleRenderTarget(K),L.updateRenderTargetMipmap(K),at.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Q=0,At=O.length;Q<At;Q++){const te=O[Q],le=te.object,re=te.geometry,ae=te.material,Lt=te.group;if(ae.side===xn&&le.layers.test(F.layers)){const vn=ae.side;ae.side=On,ae.needsUpdate=!0,Re(le,G,F,re,ae,Lt),ae.side=vn,ae.needsUpdate=!0,pt=!0}}pt===!0&&(L.updateMultisampleRenderTarget(K),L.updateRenderTargetMipmap(K))}v.setRenderTarget(X),v.setClearColor(C,z),Tt!==void 0&&(F.viewport=Tt),v.toneMapping=j}function Le(S,O,G){const F=O.isScene===!0?O.overrideMaterial:null;for(let U=0,K=S.length;U<K;U++){const rt=S[U],X=rt.object,j=rt.geometry,Tt=F===null?rt.material:F,pt=rt.group;X.layers.test(G.layers)&&Re(X,O,G,j,Tt,pt)}}function Re(S,O,G,F,U,K){S.onBeforeRender(v,O,G,F,U,K),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(v,O,G,F,S,K),U.transparent===!0&&U.side===xn&&U.forceSinglePass===!1?(U.side=On,U.needsUpdate=!0,v.renderBufferDirect(G,O,F,U,S,K),U.side=fs,U.needsUpdate=!0,v.renderBufferDirect(G,O,F,U,S,K),U.side=xn):v.renderBufferDirect(G,O,F,U,S,K),S.onAfterRender(v,O,G,F,U,K)}function _t(S,O,G){O.isScene!==!0&&(O=fe);const F=Nt.get(S),U=f.state.lights,K=f.state.shadowsArray,rt=U.state.version,X=jt.getParameters(S,U.state,K,O,G),j=jt.getProgramCacheKey(X);let Tt=F.programs;F.environment=S.isMeshStandardMaterial?O.environment:null,F.fog=O.fog,F.envMap=(S.isMeshStandardMaterial?$:R).get(S.envMap||F.environment),F.envMapRotation=F.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Tt===void 0&&(S.addEventListener("dispose",ue),Tt=new Map,F.programs=Tt);let pt=Tt.get(j);if(pt!==void 0){if(F.currentProgram===pt&&F.lightsStateVersion===rt)return xt(S,X),pt}else X.uniforms=jt.getUniforms(S),S.onBeforeCompile(X,v),pt=jt.acquireProgram(X,j),Tt.set(j,pt),F.uniforms=X.uniforms;const Q=F.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Q.clippingPlanes=wt.uniform),xt(S,X),F.needsLights=oe(S),F.lightsStateVersion=rt,F.needsLights&&(Q.ambientLightColor.value=U.state.ambient,Q.lightProbe.value=U.state.probe,Q.directionalLights.value=U.state.directional,Q.directionalLightShadows.value=U.state.directionalShadow,Q.spotLights.value=U.state.spot,Q.spotLightShadows.value=U.state.spotShadow,Q.rectAreaLights.value=U.state.rectArea,Q.ltc_1.value=U.state.rectAreaLTC1,Q.ltc_2.value=U.state.rectAreaLTC2,Q.pointLights.value=U.state.point,Q.pointLightShadows.value=U.state.pointShadow,Q.hemisphereLights.value=U.state.hemi,Q.directionalShadowMap.value=U.state.directionalShadowMap,Q.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Q.spotShadowMap.value=U.state.spotShadowMap,Q.spotLightMatrix.value=U.state.spotLightMatrix,Q.spotLightMap.value=U.state.spotLightMap,Q.pointShadowMap.value=U.state.pointShadowMap,Q.pointShadowMatrix.value=U.state.pointShadowMatrix),F.currentProgram=pt,F.uniformsList=null,pt}function ft(S){if(S.uniformsList===null){const O=S.currentProgram.getUniforms();S.uniformsList=kl.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function xt(S,O){const G=Nt.get(S);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Rt(S,O,G,F,U){O.isScene!==!0&&(O=fe),L.resetTextureUnits();const K=O.fog,rt=F.isMeshStandardMaterial?O.environment:null,X=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Or,j=(F.isMeshStandardMaterial?$:R).get(F.envMap||rt),Tt=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pt=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Q=!!G.morphAttributes.position,At=!!G.morphAttributes.normal,te=!!G.morphAttributes.color;let le=Us;F.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(le=v.toneMapping);const re=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ae=re!==void 0?re.length:0,Lt=Nt.get(F),vn=f.state.lights;if(it===!0&&(Mt===!0||S!==y)){const Je=S===y&&F.id===M;wt.setState(F,S,Je)}let Ie=!1;F.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==vn.state.version||Lt.outputColorSpace!==X||U.isBatchedMesh&&Lt.batching===!1||!U.isBatchedMesh&&Lt.batching===!0||U.isBatchedMesh&&Lt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Lt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Lt.instancing===!1||!U.isInstancedMesh&&Lt.instancing===!0||U.isSkinnedMesh&&Lt.skinning===!1||!U.isSkinnedMesh&&Lt.skinning===!0||U.isInstancedMesh&&Lt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Lt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Lt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Lt.instancingMorph===!1&&U.morphTexture!==null||Lt.envMap!==j||F.fog===!0&&Lt.fog!==K||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==wt.numPlanes||Lt.numIntersection!==wt.numIntersection)||Lt.vertexAlphas!==Tt||Lt.vertexTangents!==pt||Lt.morphTargets!==Q||Lt.morphNormals!==At||Lt.morphColors!==te||Lt.toneMapping!==le||Lt.morphTargetsCount!==ae)&&(Ie=!0):(Ie=!0,Lt.__version=F.version);let bn=Lt.currentProgram;Ie===!0&&(bn=_t(F,O,U));let Ii=!1,ge=!1,Me=!1;const _e=bn.getUniforms(),Te=Lt.uniforms;if(St.useProgram(bn.program)&&(Ii=!0,ge=!0,Me=!0),F.id!==M&&(M=F.id,ge=!0),Ii||y!==S){St.buffers.depth.getReversed()?(ht.copy(S.projectionMatrix),M_(ht),b_(ht),_e.setValue(D,"projectionMatrix",ht)):_e.setValue(D,"projectionMatrix",S.projectionMatrix),_e.setValue(D,"viewMatrix",S.matrixWorldInverse);const mi=_e.map.cameraPosition;mi!==void 0&&mi.setValue(D,It.setFromMatrixPosition(S.matrixWorld)),Gt.logarithmicDepthBuffer&&_e.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&_e.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,ge=!0,Me=!0)}if(U.isSkinnedMesh){_e.setOptional(D,U,"bindMatrix"),_e.setOptional(D,U,"bindMatrixInverse");const Je=U.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),_e.setValue(D,"boneTexture",Je.boneTexture,L))}U.isBatchedMesh&&(_e.setOptional(D,U,"batchingTexture"),_e.setValue(D,"batchingTexture",U._matricesTexture,L),_e.setOptional(D,U,"batchingIdTexture"),_e.setValue(D,"batchingIdTexture",U._indirectTexture,L),_e.setOptional(D,U,"batchingColorTexture"),U._colorsTexture!==null&&_e.setValue(D,"batchingColorTexture",U._colorsTexture,L));const ti=G.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ne.update(U,G,bn),(ge||Lt.receiveShadow!==U.receiveShadow)&&(Lt.receiveShadow=U.receiveShadow,_e.setValue(D,"receiveShadow",U.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(Te.envMap.value=j,Te.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&O.environment!==null&&(Te.envMapIntensity.value=O.environmentIntensity),ge&&(_e.setValue(D,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&Qt(Te,Me),K&&F.fog===!0&&Dt.refreshFogUniforms(Te,K),Dt.refreshMaterialUniforms(Te,F,W,Z,f.state.transmissionRenderTarget[S.id]),kl.upload(D,ft(Lt),Te,L)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(kl.upload(D,ft(Lt),Te,L),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&_e.setValue(D,"center",U.center),_e.setValue(D,"modelViewMatrix",U.modelViewMatrix),_e.setValue(D,"normalMatrix",U.normalMatrix),_e.setValue(D,"modelMatrix",U.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){const Je=F.uniformsGroups;for(let mi=0,ei=Je.length;mi<ei;mi++){const Lu=Je[mi];B.update(Lu,bn),B.bind(Lu,bn)}}return bn}function Qt(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function oe(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,O,G){Nt.get(S.texture).__webglTexture=O,Nt.get(S.depthTexture).__webglTexture=G;const F=Nt.get(S);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=G===void 0,F.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){const G=Nt.get(S);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,G=0){I=S,A=O,T=G;let F=!0,U=null,K=!1,rt=!1;if(S){const j=Nt.get(S);if(j.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(D.FRAMEBUFFER,null),F=!1;else if(j.__webglFramebuffer===void 0)L.setupRenderTarget(S);else if(j.__hasExternalTextures)L.rebindTextures(S,Nt.get(S.texture).__webglTexture,Nt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Q=S.depthTexture;if(j.__boundDepthTexture!==Q){if(Q!==null&&Nt.has(Q)&&(S.width!==Q.image.width||S.height!==Q.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(S)}}const Tt=S.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(rt=!0);const pt=Nt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(pt[O])?U=pt[O][G]:U=pt[O],K=!0):S.samples>0&&L.useMultisampledRTT(S)===!1?U=Nt.get(S).__webglMultisampledFramebuffer:Array.isArray(pt)?U=pt[G]:U=pt,b.copy(S.viewport),P.copy(S.scissor),k=S.scissorTest}else b.copy(Ct).multiplyScalar(W).floor(),P.copy(dt).multiplyScalar(W).floor(),k=Pt;if(St.bindFramebuffer(D.FRAMEBUFFER,U)&&F&&St.drawBuffers(S,U),St.viewport(b),St.scissor(P),St.setScissorTest(k),K){const j=Nt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,j.__webglTexture,G)}else if(rt){const j=Nt.get(S.texture),Tt=O||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,j.__webglTexture,G||0,Tt)}M=-1},this.readRenderTargetPixels=function(S,O,G,F,U,K,rt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let X=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&rt!==void 0&&(X=X[rt]),X){St.bindFramebuffer(D.FRAMEBUFFER,X);try{const j=S.texture,Tt=j.format,pt=j.type;if(!Gt.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-F&&G>=0&&G<=S.height-U&&D.readPixels(O,G,F,U,me.convert(Tt),me.convert(pt),K)}finally{const j=I!==null?Nt.get(I).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,j)}}},this.readRenderTargetPixelsAsync=async function(S,O,G,F,U,K,rt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let X=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&rt!==void 0&&(X=X[rt]),X){const j=S.texture,Tt=j.format,pt=j.type;if(!Gt.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-F&&G>=0&&G<=S.height-U){St.bindFramebuffer(D.FRAMEBUFFER,X);const Q=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Q),D.bufferData(D.PIXEL_PACK_BUFFER,K.byteLength,D.STREAM_READ),D.readPixels(O,G,F,U,me.convert(Tt),me.convert(pt),0);const At=I!==null?Nt.get(I).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,At);const te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await y_(D,te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Q),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,K),D.deleteBuffer(Q),D.deleteSync(te),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,G=0){S.isTexture!==!0&&(oa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);const F=Math.pow(2,-G),U=Math.floor(S.image.width*F),K=Math.floor(S.image.height*F),rt=O!==null?O.x:0,X=O!==null?O.y:0;L.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,rt,X,U,K),St.unbindTexture()},this.copyTextureToTexture=function(S,O,G=null,F=null,U=0){S.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1],O=arguments[2],U=arguments[3]||0,G=null);let K,rt,X,j,Tt,pt,Q,At,te;const le=S.isCompressedTexture?S.mipmaps[U]:S.image;G!==null?(K=G.max.x-G.min.x,rt=G.max.y-G.min.y,X=G.isBox3?G.max.z-G.min.z:1,j=G.min.x,Tt=G.min.y,pt=G.isBox3?G.min.z:0):(K=le.width,rt=le.height,X=le.depth||1,j=0,Tt=0,pt=0),F!==null?(Q=F.x,At=F.y,te=F.z):(Q=0,At=0,te=0);const re=me.convert(O.format),ae=me.convert(O.type);let Lt;O.isData3DTexture?(L.setTexture3D(O,0),Lt=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(L.setTexture2DArray(O,0),Lt=D.TEXTURE_2D_ARRAY):(L.setTexture2D(O,0),Lt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const vn=D.getParameter(D.UNPACK_ROW_LENGTH),Ie=D.getParameter(D.UNPACK_IMAGE_HEIGHT),bn=D.getParameter(D.UNPACK_SKIP_PIXELS),Ii=D.getParameter(D.UNPACK_SKIP_ROWS),ge=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,le.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,le.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,j),D.pixelStorei(D.UNPACK_SKIP_ROWS,Tt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,pt);const Me=S.isDataArrayTexture||S.isData3DTexture,_e=O.isDataArrayTexture||O.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const Te=Nt.get(S),ti=Nt.get(O),Je=Nt.get(Te.__renderTarget),mi=Nt.get(ti.__renderTarget);St.bindFramebuffer(D.READ_FRAMEBUFFER,Je.__webglFramebuffer),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let ei=0;ei<X;ei++)Me&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(S).__webglTexture,U,pt+ei),S.isDepthTexture?(_e&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(O).__webglTexture,U,te+ei),D.blitFramebuffer(j,Tt,K,rt,Q,At,K,rt,D.DEPTH_BUFFER_BIT,D.NEAREST)):_e?D.copyTexSubImage3D(Lt,U,Q,At,te+ei,j,Tt,K,rt):D.copyTexSubImage2D(Lt,U,Q,At,te+ei,j,Tt,K,rt);St.bindFramebuffer(D.READ_FRAMEBUFFER,null),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else _e?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Lt,U,Q,At,te,K,rt,X,re,ae,le.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Lt,U,Q,At,te,K,rt,X,re,le.data):D.texSubImage3D(Lt,U,Q,At,te,K,rt,X,re,ae,le):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,U,Q,At,K,rt,re,ae,le.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,U,Q,At,le.width,le.height,re,le.data):D.texSubImage2D(D.TEXTURE_2D,U,Q,At,K,rt,re,ae,le);D.pixelStorei(D.UNPACK_ROW_LENGTH,vn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ie),D.pixelStorei(D.UNPACK_SKIP_PIXELS,bn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ii),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ge),U===0&&O.generateMipmaps&&D.generateMipmap(Lt),St.unbindTexture()},this.copyTextureToTexture3D=function(S,O,G=null,F=null,U=0){return S.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,F=arguments[1]||null,S=arguments[2],O=arguments[3],U=arguments[4]||0),oa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,O,G,F,U)},this.initRenderTarget=function(S){Nt.get(S).__webglFramebuffer===void 0&&L.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?L.setTextureCube(S,0):S.isData3DTexture?L.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?L.setTexture2DArray(S,0):L.setTexture2D(S,0),St.unbindTexture()},this.resetState=function(){A=0,T=0,I=null,St.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}}class eu{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ce(t),this.near=e,this.far=i}clone(){return new eu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class DM extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class kM extends Ln{constructor(t=null,e=1,i=1,s,o,r,a,l,c=Kn,d=Kn,h,u){super(null,r,a,l,c,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bf extends Ci{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ko=new de,zf=new de,hl=[],$f=new Ys,UM=new de,qr=new qt,Yr=new Oa;class fr extends qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,UM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ys),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ko),$f.copy(t.boundingBox).applyMatrix4(Ko),this.boundingBox.union($f)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oa),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ko),Yr.copy(t.boundingSphere).applyMatrix4(Ko),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(i),t.ray.intersectsSphere(Yr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ko),zf.multiplyMatrices(i,Ko),qr.matrixWorld=zf,qr.raycast(t,hl);for(let r=0,a=hl.length;r<a;r++){const l=hl[r];l.instanceId=o,l.object=this,e.push(l)}hl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Bf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new kM(new Float32Array(s*this.count),s,this.count,qh,Oi));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class hi extends Ln{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);const d=i[s],u=i[s+1]-d,p=(r-d)/u;return(s+p)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new yt:new N);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new N,s=[],o=[],r=[],a=new N,l=new de;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new N)}o[0]=new N,r[0]=new N;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(yn(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,g))}r[p].crossVectors(s[p],o[p])}if(e===!0){let p=Math.acos(yn(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(p=-p);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class nu extends Xi{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*h+this.aX,c=u*h+p*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class NM extends nu{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function iu(){let n=0,t=0,e=0,i=0;function s(o,r,a,l){n=o,t=a,e=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,d,h){let u=(r-o)/c-(a-o)/(c+d)+(a-r)/d,p=(a-r)/d-(l-r)/(d+h)+(l-a)/h;u*=d,p*=d,s(r,a,u,p)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const ul=new N,od=new iu,rd=new iu,ad=new iu;class OM extends Xi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%o]:(ul.subVectors(s[0],s[1]).add(s[0]),c=ul);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(ul.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=ul),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p);m<1e-4&&(m=1),g<1e-4&&(g=m),_<1e-4&&(_=m),od.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,m,_),rd.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,m,_),ad.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,m,_)}else this.curveType==="catmullrom"&&(od.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),rd.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),ad.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return i.set(od.calc(l),rd.calc(l),ad.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hf(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+o+r)*l+(-3*e+3*i-2*o-r)*a+o*n+e}function FM(n,t){const e=1-n;return e*e*t}function BM(n,t){return 2*(1-n)*n*t}function zM(n,t){return n*n*t}function ua(n,t,e,i){return FM(n,t)+BM(n,e)+zM(n,i)}function $M(n,t){const e=1-n;return e*e*e*t}function HM(n,t){const e=1-n;return 3*e*e*n*t}function GM(n,t){return 3*(1-n)*n*n*t}function VM(n,t){return n*n*n*t}function fa(n,t,e,i,s){return $M(n,t)+HM(n,e)+GM(n,i)+VM(n,s)}class Dm extends Xi{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(fa(t,s.x,o.x,r.x,a.x),fa(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class WM extends Xi{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(fa(t,s.x,o.x,r.x,a.x),fa(t,s.y,o.y,r.y,a.y),fa(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class km extends Xi{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class XM extends Xi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Um extends Xi{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(ua(t,s.x,o.x,r.x),ua(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qM extends Xi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(ua(t,s.x,o.x,r.x),ua(t,s.y,o.y,r.y),ua(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nm extends Xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return i.set(Hf(a,l.x,c.x,d.x,h.x),Hf(a,l.y,c.y,d.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new yt().fromArray(s))}return this}}var hh=Object.freeze({__proto__:null,ArcCurve:NM,CatmullRomCurve3:OM,CubicBezierCurve:Dm,CubicBezierCurve3:WM,EllipseCurve:nu,LineCurve:km,LineCurve3:XM,QuadraticBezierCurve:Um,QuadraticBezierCurve3:qM,SplineCurve:Nm});class YM extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hh[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new hh[s.type]().fromJSON(s))}return this}}class uh extends YM{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new km(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new Um(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new Dm(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Nm(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,i,s,o,r,a,l),this}absellipse(t,e,i,s,o,r,a,l){const c=new nu(t,e,i,s,o,r,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class xc extends _n{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new N,d=new yt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const p=i+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(a,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class oo extends _n{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],p=[];let g=0;const m=[],_=i/2;let f=0;x(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(p,2));function x(){const v=new N,E=new N;let A=0;const T=(e-t)/i;for(let I=0;I<=o;I++){const M=[],y=I/o,b=y*(e-t)+t;for(let P=0;P<=s;P++){const k=P/s,C=k*l+a,z=Math.sin(C),V=Math.cos(C);E.x=b*z,E.y=-y*i+_,E.z=b*V,h.push(E.x,E.y,E.z),v.set(z,T,V).normalize(),u.push(v.x,v.y,v.z),p.push(k,1-y),M.push(g++)}m.push(M)}for(let I=0;I<s;I++)for(let M=0;M<o;M++){const y=m[M][I],b=m[M+1][I],P=m[M+1][I+1],k=m[M][I+1];(t>0||M!==0)&&(d.push(y,b,k),A+=3),(e>0||M!==o-1)&&(d.push(b,P,k),A+=3)}c.addGroup(f,A,0),f+=A}function w(v){const E=g,A=new yt,T=new N;let I=0;const M=v===!0?t:e,y=v===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,_*y,0),u.push(0,y,0),p.push(.5,.5),g++;const b=g;for(let P=0;P<=s;P++){const C=P/s*l+a,z=Math.cos(C),V=Math.sin(C);T.x=M*V,T.y=_*y,T.z=M*z,h.push(T.x,T.y,T.z),u.push(0,y,0),A.x=z*.5+.5,A.y=V*.5*y+.5,p.push(A.x,A.y),g++}for(let P=0;P<s;P++){const k=E+P,C=b+P;v===!0?d.push(C,C+1,k):d.push(C+1,C,k),I+=3}c.addGroup(f,I,v===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oo(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yc extends uh{constructor(t){super(t),this.uuid=Fr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new uh().fromJSON(s))}return this}}const jM={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=Om(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,d,h,u,p;if(i&&(o=t1(n,t,o,e)),n.length>80*e){a=c=n[0],l=d=n[1];for(let g=e;g<s;g+=e)h=n[g],u=n[g+1],h<a&&(a=h),u<l&&(l=u),h>c&&(c=h),u>d&&(d=u);p=Math.max(c-a,d-l),p=p!==0?32767/p:0}return Ma(o,r,e,a,l,p,0),r}};function Om(n,t,e,i,s){let o,r;if(s===h1(n,t,e,i)>0)for(o=t;o<e;o+=i)r=Gf(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=Gf(o,n[o],n[o+1],r);return r&&Mc(r,r.next)&&(Sa(r),r=r.next),r}function yo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Mc(e,e.next)||Ze(e.prev,e,e.next)===0)){if(Sa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ma(n,t,e,i,s,o,r){if(!n)return;!r&&o&&o1(n,i,s,o);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?ZM(n,i,s,o):KM(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Sa(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=JM(yo(n),t,e),Ma(n,t,e,i,s,o,2)):r===2&&QM(n,t,e,i,s,o):Ma(yo(n),t,e,i,s,o,1);break}}}function KM(n){const t=n.prev,e=n,i=n.next;if(Ze(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,l=e.y,c=i.y,d=s<o?s<r?s:r:o<r?o:r,h=a<l?a<c?a:c:l<c?l:c,u=s>o?s>r?s:r:o>r?o:r,p=a>l?a>c?a:c:l>c?l:c;let g=i.next;for(;g!==t;){if(g.x>=d&&g.x<=u&&g.y>=h&&g.y<=p&&ir(s,a,o,l,r,c,g.x,g.y)&&Ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ZM(n,t,e,i){const s=n.prev,o=n,r=n.next;if(Ze(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,d=s.y,h=o.y,u=r.y,p=a<l?a<c?a:c:l<c?l:c,g=d<h?d<u?d:u:h<u?h:u,m=a>l?a>c?a:c:l>c?l:c,_=d>h?d>u?d:u:h>u?h:u,f=fh(p,g,t,e,i),x=fh(m,_,t,e,i);let w=n.prevZ,v=n.nextZ;for(;w&&w.z>=f&&v&&v.z<=x;){if(w.x>=p&&w.x<=m&&w.y>=g&&w.y<=_&&w!==s&&w!==r&&ir(a,d,l,h,c,u,w.x,w.y)&&Ze(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=p&&v.x<=m&&v.y>=g&&v.y<=_&&v!==s&&v!==r&&ir(a,d,l,h,c,u,v.x,v.y)&&Ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=f;){if(w.x>=p&&w.x<=m&&w.y>=g&&w.y<=_&&w!==s&&w!==r&&ir(a,d,l,h,c,u,w.x,w.y)&&Ze(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=x;){if(v.x>=p&&v.x<=m&&v.y>=g&&v.y<=_&&v!==s&&v!==r&&ir(a,d,l,h,c,u,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function JM(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!Mc(s,o)&&Fm(s,i,i.next,o)&&ba(s,o)&&ba(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),Sa(i),Sa(i.next),i=n=o),i=i.next}while(i!==n);return yo(i)}function QM(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&l1(r,a)){let l=Bm(r,a);r=yo(r,r.next),l=yo(l,l.next),Ma(r,t,e,i,s,o,0),Ma(l,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function t1(n,t,e,i){const s=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*i,l=o<r-1?t[o+1]*i:n.length,c=Om(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(a1(c));for(s.sort(e1),o=0;o<s.length;o++)e=n1(s[o],e);return e}function e1(n,t){return n.x-t.x}function n1(n,t){const e=i1(n,t);if(!e)return t;const i=Bm(e,n);return yo(i,i.next),yo(e,e.next)}function i1(n,t){let e=t,i=-1/0,s;const o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let d=1/0,h;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&ir(r<c?o:i,r,l,c,r<c?i:o,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(o-e.x),ba(e,n)&&(h<d||h===d&&(e.x>s.x||e.x===s.x&&s1(s,e)))&&(s=e,d=h)),e=e.next;while(e!==a);return s}function s1(n,t){return Ze(n.prev,n,t.prev)<0&&Ze(t.next,n,n.next)<0}function o1(n,t,e,i){let s=n;do s.z===0&&(s.z=fh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,r1(s)}function r1(n){let t,e,i,s,o,r,a,l,c=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,c*=2}while(r>1);return n}function fh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function a1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ir(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function l1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!c1(n,t)&&(ba(n,t)&&ba(t,n)&&d1(n,t)&&(Ze(n.prev,n,t.prev)||Ze(n,t.prev,t))||Mc(n,t)&&Ze(n.prev,n,n.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Mc(n,t){return n.x===t.x&&n.y===t.y}function Fm(n,t,e,i){const s=pl(Ze(n,t,e)),o=pl(Ze(n,t,i)),r=pl(Ze(e,i,n)),a=pl(Ze(e,i,t));return!!(s!==o&&r!==a||s===0&&fl(n,e,t)||o===0&&fl(n,i,t)||r===0&&fl(e,n,i)||a===0&&fl(e,t,i))}function fl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function pl(n){return n>0?1:n<0?-1:0}function c1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Fm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ba(n,t){return Ze(n.prev,n,n.next)<0?Ze(n,t,n.next)>=0&&Ze(n,n.prev,t)>=0:Ze(n,t,n.prev)<0||Ze(n,n.next,t)<0}function d1(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Bm(n,t){const e=new ph(n.i,n.x,n.y),i=new ph(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Gf(n,t,e,i){const s=new ph(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Sa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ph(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function h1(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class Ns{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Ns.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];Vf(t),Wf(i,t);let r=t.length;e.forEach(Vf);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,Wf(i,e[l]);const a=jM.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function Vf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Wf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class pa extends _n{constructor(t=new yc([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:u1;let w,v=!1,E,A,T,I;f&&(w=f.getSpacedPoints(d),v=!0,u=!1,E=f.computeFrenetFrames(d,!1),A=new N,T=new N,I=new N),u||(_=0,p=0,g=0,m=0);const M=a.extractPoints(c);let y=M.shape;const b=M.holes;if(!Ns.isClockWise(y)){y=y.reverse();for(let Y=0,ct=b.length;Y<ct;Y++){const D=b[Y];Ns.isClockWise(D)&&(b[Y]=D.reverse())}}const k=Ns.triangulateShape(y,b),C=y;for(let Y=0,ct=b.length;Y<ct;Y++){const D=b[Y];y=y.concat(D)}function z(Y,ct,D){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ct,D)}const V=y.length,Z=k.length;function W(Y,ct,D){let Ft,at,Gt;const St=Y.x-ct.x,Kt=Y.y-ct.y,Nt=D.x-Y.x,L=D.y-Y.y,R=St*St+Kt*Kt,$=St*L-Kt*Nt;if(Math.abs($)>Number.EPSILON){const tt=Math.sqrt(R),ut=Math.sqrt(Nt*Nt+L*L),et=ct.x-Kt/tt,jt=ct.y+St/tt,Dt=D.x-L/ut,Vt=D.y+Nt/ut,ye=((Dt-et)*L-(Vt-jt)*Nt)/(St*L-Kt*Nt);Ft=et+St*ye-Y.x,at=jt+Kt*ye-Y.y;const wt=Ft*Ft+at*at;if(wt<=2)return new yt(Ft,at);Gt=Math.sqrt(wt/2)}else{let tt=!1;St>Number.EPSILON?Nt>Number.EPSILON&&(tt=!0):St<-Number.EPSILON?Nt<-Number.EPSILON&&(tt=!0):Math.sign(Kt)===Math.sign(L)&&(tt=!0),tt?(Ft=-Kt,at=St,Gt=Math.sqrt(R)):(Ft=St,at=Kt,Gt=Math.sqrt(R/2))}return new yt(Ft/Gt,at/Gt)}const nt=[];for(let Y=0,ct=C.length,D=ct-1,Ft=Y+1;Y<ct;Y++,D++,Ft++)D===ct&&(D=0),Ft===ct&&(Ft=0),nt[Y]=W(C[Y],C[D],C[Ft]);const bt=[];let Ct,dt=nt.concat();for(let Y=0,ct=b.length;Y<ct;Y++){const D=b[Y];Ct=[];for(let Ft=0,at=D.length,Gt=at-1,St=Ft+1;Ft<at;Ft++,Gt++,St++)Gt===at&&(Gt=0),St===at&&(St=0),Ct[Ft]=W(D[Ft],D[Gt],D[St]);bt.push(Ct),dt=dt.concat(Ct)}for(let Y=0;Y<_;Y++){const ct=Y/_,D=p*Math.cos(ct*Math.PI/2),Ft=g*Math.sin(ct*Math.PI/2)+m;for(let at=0,Gt=C.length;at<Gt;at++){const St=z(C[at],nt[at],Ft);ht(St.x,St.y,-D)}for(let at=0,Gt=b.length;at<Gt;at++){const St=b[at];Ct=bt[at];for(let Kt=0,Nt=St.length;Kt<Nt;Kt++){const L=z(St[Kt],Ct[Kt],Ft);ht(L.x,L.y,-D)}}}const Pt=g+m;for(let Y=0;Y<V;Y++){const ct=u?z(y[Y],dt[Y],Pt):y[Y];v?(T.copy(E.normals[0]).multiplyScalar(ct.x),A.copy(E.binormals[0]).multiplyScalar(ct.y),I.copy(w[0]).add(T).add(A),ht(I.x,I.y,I.z)):ht(ct.x,ct.y,0)}for(let Y=1;Y<=d;Y++)for(let ct=0;ct<V;ct++){const D=u?z(y[ct],dt[ct],Pt):y[ct];v?(T.copy(E.normals[Y]).multiplyScalar(D.x),A.copy(E.binormals[Y]).multiplyScalar(D.y),I.copy(w[Y]).add(T).add(A),ht(I.x,I.y,I.z)):ht(D.x,D.y,h/d*Y)}for(let Y=_-1;Y>=0;Y--){const ct=Y/_,D=p*Math.cos(ct*Math.PI/2),Ft=g*Math.sin(ct*Math.PI/2)+m;for(let at=0,Gt=C.length;at<Gt;at++){const St=z(C[at],nt[at],Ft);ht(St.x,St.y,h+D)}for(let at=0,Gt=b.length;at<Gt;at++){const St=b[at];Ct=bt[at];for(let Kt=0,Nt=St.length;Kt<Nt;Kt++){const L=z(St[Kt],Ct[Kt],Ft);v?ht(L.x,L.y+w[d-1].y,w[d-1].x+D):ht(L.x,L.y,h+D)}}}H(),it();function H(){const Y=s.length/3;if(u){let ct=0,D=V*ct;for(let Ft=0;Ft<Z;Ft++){const at=k[Ft];Yt(at[2]+D,at[1]+D,at[0]+D)}ct=d+_*2,D=V*ct;for(let Ft=0;Ft<Z;Ft++){const at=k[Ft];Yt(at[0]+D,at[1]+D,at[2]+D)}}else{for(let ct=0;ct<Z;ct++){const D=k[ct];Yt(D[2],D[1],D[0])}for(let ct=0;ct<Z;ct++){const D=k[ct];Yt(D[0]+V*d,D[1]+V*d,D[2]+V*d)}}i.addGroup(Y,s.length/3-Y,0)}function it(){const Y=s.length/3;let ct=0;Mt(C,ct),ct+=C.length;for(let D=0,Ft=b.length;D<Ft;D++){const at=b[D];Mt(at,ct),ct+=at.length}i.addGroup(Y,s.length/3-Y,1)}function Mt(Y,ct){let D=Y.length;for(;--D>=0;){const Ft=D;let at=D-1;at<0&&(at=Y.length-1);for(let Gt=0,St=d+_*2;Gt<St;Gt++){const Kt=V*Gt,Nt=V*(Gt+1),L=ct+Ft+Kt,R=ct+at+Kt,$=ct+at+Nt,tt=ct+Ft+Nt;It(L,R,$,tt)}}}function ht(Y,ct,D){l.push(Y),l.push(ct),l.push(D)}function Yt(Y,ct,D){Jt(Y),Jt(ct),Jt(D);const Ft=s.length/3,at=x.generateTopUV(i,s,Ft-3,Ft-2,Ft-1);fe(at[0]),fe(at[1]),fe(at[2])}function It(Y,ct,D,Ft){Jt(Y),Jt(ct),Jt(Ft),Jt(ct),Jt(D),Jt(Ft);const at=s.length/3,Gt=x.generateSideWallUV(i,s,at-6,at-3,at-2,at-1);fe(Gt[0]),fe(Gt[1]),fe(Gt[3]),fe(Gt[1]),fe(Gt[2]),fe(Gt[3])}function Jt(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function fe(Y){o.push(Y.x),o.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return f1(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hh[s.type]().fromJSON(s)),new pa(i,t.options)}}const u1={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new yt(o,r),new yt(a,l),new yt(c,d)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],d=t[i*3+1],h=t[i*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],m=t[o*3],_=t[o*3+1],f=t[o*3+2];return Math.abs(a-d)<Math.abs(r-c)?[new yt(r,1-l),new yt(c,1-h),new yt(u,1-g),new yt(m,1-f)]:[new yt(a,1-l),new yt(d,1-h),new yt(p,1-g),new yt(_,1-f)]}};function f1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class su extends _n{constructor(t=new yc([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(r,2));function c(d){const h=s.length/3,u=d.extractPoints(e);let p=u.shape;const g=u.holes;Ns.isClockWise(p)===!1&&(p=p.reverse());for(let _=0,f=g.length;_<f;_++){const x=g[_];Ns.isClockWise(x)===!0&&(g[_]=x.reverse())}const m=Ns.triangulateShape(p,g);for(let _=0,f=g.length;_<f;_++){const x=g[_];p=p.concat(x)}for(let _=0,f=p.length;_<f;_++){const x=p[_];s.push(x.x,x.y,0),o.push(0,0,1),r.push(x.x,x.y)}for(let _=0,f=m.length;_<f;_++){const x=m[_],w=x[0]+h,v=x[1]+h,E=x[2]+h;i.push(w,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return p1(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new su(i,t.curveSegments)}}function p1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class co extends _n{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const d=[],h=new N,u=new N,p=[],g=[],m=[],_=[];for(let f=0;f<=i;f++){const x=[],w=f/i;let v=0;f===0&&r===0?v=.5/e:f===i&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const A=E/e;h.x=-t*Math.cos(s+A*o)*Math.sin(r+w*a),h.y=t*Math.cos(r+w*a),h.z=t*Math.sin(s+A*o)*Math.sin(r+w*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),_.push(A+v,1-w),x.push(c++)}d.push(x)}for(let f=0;f<i;f++)for(let x=0;x<e;x++){const w=d[f][x+1],v=d[f][x],E=d[f+1][x],A=d[f+1][x+1];(f!==0||r>0)&&p.push(w,v,A),(f!==i-1||l<Math.PI)&&p.push(v,E,A)}this.setIndex(p),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(m,3)),this.setAttribute("uv",new Ae(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new co(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ou extends _n{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],l=[],c=[],d=new N,h=new N,u=new N;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const m=g/s*o,_=p/i*Math.PI*2;h.x=(t+e*Math.cos(_))*Math.cos(m),h.y=(t+e*Math.cos(_))*Math.sin(m),h.z=e*Math.sin(_),a.push(h.x,h.y,h.z),d.x=t*Math.cos(m),d.y=t*Math.sin(m),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const m=(s+1)*p+g-1,_=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,x=(s+1)*p+g;r.push(m,_,x),r.push(_,f,x)}this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ou(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ee extends Fa{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mm,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zm extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class m1 extends zm{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ld=new de,Xf=new N,qf=new N;class g1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qh,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Xf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xf),qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qf),e.updateMatrixWorld(),ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ld),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ld)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class _1 extends g1{constructor(){super(new Am(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $m extends zm{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new _1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Yf=new de;class v1{constructor(t,e,i=0,s=1/0){this.ray=new Zh(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Jh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yf),this}intersectObject(t,e=!0,i=[]){return mh(t,this,i,e),i.sort(jf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)mh(t[s],this,i,e);return i.sort(jf),i}}function jf(n,t){return n.distance-t.distance}function mh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)mh(o[r],t,e,!0)}}class Kf{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(yn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class w1 extends Lo{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gh);const Zf={type:"change"},ru={type:"start"},Hm={type:"end"},ml=new Zh,Jf=new bi,x1=Math.cos(70*w_.DEG2RAD),ln=new N,Bn=2*Math.PI,Oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cd=1e-6;class y1 extends w1{constructor(t,e=null){super(t,e),this.state=Oe.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cr.ROTATE,MIDDLE:cr.DOLLY,RIGHT:cr.PAN},this.touches={ONE:tr.ROTATE,TWO:tr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new xo,this._lastTargetPosition=new N,this._quat=new xo().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Kf,this._sphericalDelta=new Kf,this._scale=1,this._panOffset=new N,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new N,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=b1.bind(this),this._onPointerDown=M1.bind(this),this._onPointerUp=S1.bind(this),this._onContextMenu=L1.bind(this),this._onMouseWheel=A1.bind(this),this._onKeyDown=R1.bind(this),this._onTouchStart=C1.bind(this),this._onTouchMove=I1.bind(this),this._onMouseDown=E1.bind(this),this._onMouseMove=T1.bind(this),this._interceptControlDown=P1.bind(this),this._interceptControlUp=D1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zf),this.update(),this.state=Oe.NONE}update(t=null){const e=this.object.position;ln.copy(e).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Bn:i>Math.PI&&(i-=Bn),s<-Math.PI?s+=Bn:s>Math.PI&&(s-=Bn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),e.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=ln.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ml.origin.copy(this.object.position),ml.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ml.direction))<x1?this.object.lookAt(this.target):(Jf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ml.intersectPlane(Jf,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>cd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cd||this._lastTargetPosition.distanceToSquared(this.target)>cd?(this.dispatchEvent(Zf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Bn/60*this.autoRotateSpeed*t:Bn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ln.setFromMatrixColumn(e,0),ln.multiplyScalar(-t),this._panOffset.add(ln)}_panUp(t,e){this.screenSpacePanning===!0?ln.setFromMatrixColumn(e,1):(ln.setFromMatrixColumn(e,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(t),this._panOffset.add(ln)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;ln.copy(s).sub(this.target);let o=ln.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,r=i.width,a=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function M1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function b1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function S1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hm),this.state=Oe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function E1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Oe.DOLLY;break;case cr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Oe.ROTATE}break;case cr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Oe.PAN}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(ru)}function T1(n){switch(this.state){case Oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function A1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Oe.NONE||(n.preventDefault(),this.dispatchEvent(ru),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Hm))}function R1(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function C1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case tr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Oe.TOUCH_ROTATE;break;case tr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Oe.TOUCH_PAN;break;default:this.state=Oe.NONE}break;case 2:switch(this.touches.TWO){case tr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Oe.TOUCH_DOLLY_PAN;break;case tr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Oe.TOUCH_DOLLY_ROTATE;break;default:this.state=Oe.NONE}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(ru)}function I1(n){switch(this._trackPointer(n),this.state){case Oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Oe.NONE}}function L1(n){this.enabled!==!1&&n.preventDefault()}function P1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function D1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class k1 extends gn{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new yt(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}}const Zo=new N,Qf=new de,tp=new de,ep=new N,np=new N;class U1{constructor(t={}){const e=this;let i,s,o,r;const a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(g,m){g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),m.parent===null&&m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),Qf.copy(m.matrixWorldInverse),tp.multiplyMatrices(m.projectionMatrix,Qf),d(g,g,m),p(g)},this.setSize=function(g,m){i=g,s=m,o=i/2,r=s/2,l.style.width=g+"px",l.style.height=m+"px"};function c(g){g.isCSS2DObject&&(g.element.style.display="none");for(let m=0,_=g.children.length;m<_;m++)c(g.children[m])}function d(g,m,_){if(g.visible===!1){c(g);return}if(g.isCSS2DObject){Zo.setFromMatrixPosition(g.matrixWorld),Zo.applyMatrix4(tp);const f=Zo.z>=-1&&Zo.z<=1&&g.layers.test(_.layers)===!0,x=g.element;x.style.display=f===!0?"":"none",f===!0&&(g.onBeforeRender(e,m,_),x.style.transform="translate("+-100*g.center.x+"%,"+-100*g.center.y+"%)translate("+(Zo.x*o+o)+"px,"+(-Zo.y*r+r)+"px)",x.parentNode!==l&&l.appendChild(x),g.onAfterRender(e,m,_));const w={distanceToCameraSquared:h(_,g)};a.objects.set(g,w)}for(let f=0,x=g.children.length;f<x;f++)d(g.children[f],m,_)}function h(g,m){return ep.setFromMatrixPosition(g.matrixWorld),np.setFromMatrixPosition(m.matrixWorld),ep.distanceToSquared(np)}function u(g){const m=[];return g.traverseVisible(function(_){_.isCSS2DObject&&m.push(_)}),m}function p(g){const m=u(g).sort(function(f,x){if(f.renderOrder!==x.renderOrder)return x.renderOrder-f.renderOrder;const w=a.objects.get(f).distanceToCameraSquared,v=a.objects.get(x).distanceToCameraSquared;return w-v}),_=m.length;for(let f=0,x=m.length;f<x;f++)m[f].element.style.zIndex=_-f}}}const on=1/25.4,an=n=>Math.round(n*100)/100,Ea=150*on,Ba=["Hartwell","Foxton","Kilworth","Brampton","Harrington"],Ti={loglap:{label:"22mm Loglap",note:"Horizontal boards, hand painted",record:"22mm Loglap",colours:"paint"},heavy:{label:"15mm Heavy Duty",note:"Vertical boards, hand painted",record:"Heavy Duty T&G",colours:"paint"},cedar:{label:"Cedar",note:"Vertical boards, UV clear coat",record:"Western Red Cedar",colours:null},composite:{label:"Composite",note:"Vertical boards, colour through",record:"Composite",colours:"composite"}},Fi={essential:{label:"Essential",laminate:!1,includes:n=>["Fully insulated walls, roof and floor","EPDM rubber roof",...n==="composite"?[]:[n==="cedar"?"UV protective clear coat applied":"Hand painted finish"],"Timber lined inside"]},plus:{label:"Plus",laminate:!0,includes:()=>["Everything in Essential","Wall mounted electrical package","Laminate flooring"]},ultimate:{label:"Ultimate",laminate:!0,includes:()=>["Everything in Essential","Spotlight electrical package","Laminate flooring","Plasterboard internals, decorated, with skirting and architrave"]}},Xl={"Portland Oak":10192751,"Terra Oak":9799023,"Everest Oak":11370578,"Nordic Oak":12434098},ql={Stone:"#7d858c",Granite:"#3e4247",Oak:"#857d73","Silver Birch":"#c4b8ac",Walnut:"#8a6236"},Mo={Anthracite:"#343642","Battleship Grey":"#44555f",Black:"#1a1a1b","Forest Green":"#4b5b51","French Grey":"#bcc1a1",Gardenia:"#fff9e3","Light Grey":"#a9b0b8","Sage Green":"#8c9e9b"},Ta={model:"Hartwell",length:14,depth:8,clad:"loglap",colour:"Anthracite",pack:"essential",floor:"Portland Oak",base:!1,metres:!1},Aa={Hartwell:[14,8],Foxton:[12,8],Kilworth:[12,8],Brampton:[8,8],Harrington:[8,8]},Yl={full:"Fully glazed",half:"Half glazed",solid:"Solid"},pr=n=>n.glass??"full",gh=1930,dd=(n,t,e={})=>({kind:"door",type:t>1e3?"upvc_french_door":"upvc_door",label:n,widthIn:an(t*on),heightIn:an(gh*on),fromLeftIn:0,hinges:"R",...e}),gl=(n,t,e,i={})=>({kind:"window",type:"upvc_window",label:n,widthIn:an(t*on),heightIn:an(e*on),fromLeftIn:0,opening:!1,hinges:"R",...i}),pn={win1000:{label:"Full height window",size:"1000 × 1930mm",from:"Hartwell and Kilworth",make:()=>gl("Full height window",1e3,gh)},win600:{label:"Slim opening window",size:"600 × 1930mm",from:"Foxton",make:()=>gl("Slim opening window",600,gh,{opening:!0})},winLeaded:{label:"Leaded window",size:"1200 × 1000mm",from:"Harrington",make:()=>gl("Leaded window",1200,1e3,{opening:!0,casement:!0,leaded:!0,sillIn:an(930*on)})},corner:{label:"Corner window",size:"1200 + 600mm",from:"Brampton",make:()=>gl("Corner window",1200,1e3,{opening:!0,sillIn:an(930*on),lightIn:an(620*on)})},doorDouble:{label:"Double doors",size:"1500 × 1930mm",from:"Hartwell, Foxton and Kilworth",make:()=>dd("Double doors",1500)},doorLeaded:{label:"Leaded double doors",size:"1500 × 1930mm",from:"Harrington",make:()=>dd("Leaded double doors",1500,{leaded:!0,glass:"half"})},doorSingle:{label:"Single door",size:"762 × 1930mm",from:"Brampton",make:()=>dd("Single door",762)}};function au(n,t,e){const i=n.walls.front.frameLengthIn,s=n.walls[t].frameLengthIn,o=t==="right",r={...pn.corner.make(),corner:o?"R":"L",id:e},a={...pn.corner.make(),widthIn:an(600*on),opening:!1,corner:o?"L":"R",id:e};delete a.lightIn,r.fromLeftIn=o?an(i-r.widthIn):0,a.fromLeftIn=o?0:an(s-a.widthIn),n.walls.front.openings.push(r),n.walls[t].openings.push(a)}function lu(n){const t=n.length*12,e=n.depth*12,i=h=>({frameLengthIn:an(h),openings:[]}),s=n.model==="Harrington",o=n.model==="Foxton"?{front:24,back:4,left:0,right:0}:s?{front:24,back:1,left:4,right:4}:{front:6,back:4,left:6,right:6},r={roof:s?"apex":"pent",eavesMm:2019,ridgeMm:s?2310:2223,covering:"EPDM rubber",studio:{model:n.model,overhangIn:o},walls:{front:i(t),back:i(t),left:i(e),right:i(e)}},a=(h,u,p,g)=>{u.fromLeftIn=an(p-u.widthIn/2),u.id=g,r.walls[h].openings.push(u)},l=Ea,c=1e3*on,d=1500*on;if(n.model==="Hartwell"||n.model==="Foxton"){const h=n.model==="Foxton"?"win600":"win1000",u=(t-d)/2;a("front",pn[h].make(),u/2,"s1"),a("front",pn.doorDouble.make(),t/2,"s0"),a("front",pn[h].make(),t-u/2,"s2")}else if(n.model==="Kilworth"){const h=t-l-c/2;a("front",pn.doorDouble.make(),Math.min(t/2,h-c/2-l-d/2),"s0"),a("front",pn.win1000.make(),h,"s1"),a("right",pn.win1000.make(),l+c/2,"s2")}else if(n.model==="Brampton"){const h=pn.doorSingle.make();h.hinges="L",a("front",h,l+h.widthIn/2,"s0"),au(r,"right","s1")}else a("front",pn.doorLeaded.make(),t/2,"s0"),a("left",pn.winLeaded.make(),e/2,"s1");return Gm(r,n)}function Gm(n,t){const e=n.studio,i=Ti[t.clad];return n.cladding=i.record,n.treatment=i.colours?t.colour:"UV protective clear coat",e.boards=t.clad==="loglap"?"horizontal":"vertical",e.pack=t.pack,e.floor=Fi[t.pack].laminate?t.floor:"Timber boards",e.groundScrews=t.base,e.units=t.metres?"m":"ft",e.soldFt=[t.length,t.depth],n}function Vm(n,t=Object.keys(Mo),e=Object.keys(ql)){const i=Ti[n.clad].colours==="paint"?t:Ti[n.clad].colours?e:[];i.length&&!i.includes(n.colour)&&(n.colour=i[0])}function ms(n){var o;const t=JSON.parse(JSON.stringify(n)),e={L:"R",R:"L"},i=r=>r==="left"?"right":r==="right"?"left":r,s=r=>({frameLengthIn:t.walls[r].frameLengthIn,openings:t.walls[r].openings.map(a=>({...a,fromLeftIn:an(t.walls[r].frameLengthIn-a.fromLeftIn-a.widthIn),hinges:e[a.hinges??""]??a.hinges,...a.corner?{corner:e[a.corner]}:{}}))});return t.walls={front:s("front"),back:s("back"),left:s("right"),right:s("left")},(o=t.studio)!=null&&o.outside&&(t.studio.outside=t.studio.outside.map(r=>({...r,wall:i(r.wall),atIn:an(t.walls[i(r.wall)].frameLengthIn-r.atIn)}))),t}const ip=n=>{var t;return se.map(e=>n.walls[e].openings.map(i=>`${i.label}@${Math.round(i.fromLeftIn*5)}`).sort().join()).join("|")+(((t=n.studio)==null?void 0:t.outside)??[]).map(e=>`${e.kind}${e.wall}${Math.round(e.atIn*5)}`).sort().join()},sp=n=>ip(ms(n))!==ip(n),Gn=n=>({ok:!1,why:n}),bo={ok:!0},Vn={light:{label:"Up/down light",note:"Outside wall light",widthIn:90*on,clear:50*on,most:12},ac:{label:"Air conditioning",note:"Unit outside and unit inside",widthIn:900*on,clear:Ea,most:1}},Ra={front:"front",back:"back",left:"left side",right:"right side"};function So(n,t,e,i,s=Ea,o=!1){var d;const r=n.walls[t].frameLengthIn,a=[[-1,0],[r,r+1]];for(const h of n.walls[t].openings)h!==i&&a.push([h.fromLeftIn,h.fromLeftIn+h.widthIn]);if(o){for(const h of((d=n.studio)==null?void 0:d.outside)??[])if(h!==i&&h.wall===t){const u=Vn[h.kind].widthIn/2;a.push([h.atIn-u,h.atIn+u])}}a.sort((h,u)=>h[0]-u[0]);const l=[];let c=a[0][1];for(const[h,u]of a.slice(1)){const p=c+s,g=h-s-e;g>=p-.05&&l.push([p,Math.max(p,g)]),c=Math.max(c,u)}return l}const Ca=(n,t)=>n.map(([e,i])=>Math.min(Math.max(t,e),i)).sort((e,i)=>Math.abs(e-t)-Math.abs(i-t))[0]??null,jl=n=>{const t=[...n].sort((e,i)=>i[1]-i[0]-(e[1]-e[0]))[0];return t?(t[0]+t[1])/2:null},Po=(n,t)=>{for(const e of se){const i=n.walls[e].openings.findIndex(s=>s.id===t);if(i>=0)return{wall:e,i,o:n.walls[e].openings[i]}}return null};function Wm(n,t,e,i){var l,c;const s=(c=(l=n.studio)==null?void 0:l.outside)==null?void 0:c.find(d=>d.id===t);if(s){const d=Vn[s.kind],h=So(n,e,d.widthIn,s,d.clear,!0),u=i===null?jl(h):Ca(h,i);return u===null?Gn("There's no room on that wall, so it stays where it is."):(s.wall=e,s.atIn=an(u+d.widthIn/2),bo)}const o=Po(n,t);if(!o)return Gn("That's no longer there.");if(o.o.corner)return Gn("A corner window stays on its corner.");const r=So(n,e,o.o.widthIn,o.o),a=i===null?jl(r):Ca(r,i);return a===null?Gn("There's no room on that wall, so it stays where it is."):(n.walls[o.wall].openings.splice(o.i,1),o.o.fromLeftIn=an(a),n.walls[e].openings.push(o.o),Rr(n),bo)}function Rr(n){var t;for(const e of[...((t=n.studio)==null?void 0:t.outside)??[]]){const i=Vn[e.kind],s=Ca(So(n,e.wall,i.widthIn,e,i.clear,!0),e.atIn-i.widthIn/2);s!==null?e.atIn=an(s+i.widthIn/2):n.studio.outside.splice(n.studio.outside.indexOf(e),1)}}const Kl=(n,t)=>{if(se.some(a=>n.walls[a].openings.some(l=>l.corner)))return!1;const e=n.walls.front.frameLengthIn,i=n.walls[t].frameLengthIn,s=1200*on+Ea,o=600*on+Ea,r=t==="right";return!n.walls.front.openings.some(a=>r?a.fromLeftIn+a.widthIn>e-s+.05:a.fromLeftIn<s-.05)&&!n.walls[t].openings.some(a=>r?a.fromLeftIn<o-.05:a.fromLeftIn+a.widthIn>i-o+.05)};function N1(n,t,e,i){var r;const s=["front","right","back","left"],o=s.map((a,l)=>s[(s.indexOf(e)+l)%4]);if(t==="light"||t==="ac"){const a=Vn[t],l=(r=n.studio).outside??(r.outside=[]);if(l.filter(c=>c.kind===t).length>=a.most)return Gn(t==="ac"?"Air conditioning is already on this design.":"That's as many lights as we can show. Tell us about any more when you ask for a quote.");for(const c of t==="ac"&&e==="front"?["back","left","right","front"]:o){const d=So(n,c,a.widthIn,null,a.clear,!0);if(!d.length)continue;let h=null;if(t==="light")for(const u of n.walls[c].openings.filter(p=>p.kind==="door"))for(const p of[u.fromLeftIn+u.widthIn+500*on,u.fromLeftIn-500*on]){const g=Ca(d,p-a.widthIn/2);h===null&&g!==null&&Math.abs(g+a.widthIn/2-p)<450*on&&!l.some(m=>m.kind==="light"&&m.wall===c&&Math.abs(m.atIn-g)<700*on)&&(h=g)}if(h??(h=jl(d)),h!==null)return l.push({kind:t,wall:c,atIn:an(h+a.widthIn/2),id:i}),{ok:!0,wall:c}}return Gn("There's no clear wall left for that. Move or take something off first.")}if(t==="corner"){const a=["right","left"].filter(l=>Kl(n,l)).sort((l,c)=>e==="left"?l==="left"?-1:1:l==="right"?-1:c==="right"?1:0)[0];return a?(au(n,a,i),Rr(n),{ok:!0,wall:"front"}):Gn("A corner window needs a clear front corner, and a studio can have one. Move or take something off first.")}for(const a of o){const l=pn[t].make(),c=jl(So(n,a,l.widthIn,null));if(c!==null)return l.fromLeftIn=an(c),l.id=i,n.walls[a].openings.push(l),Rr(n),{ok:!0,wall:a}}return Gn("There's no clear wall left for that. Move or take something off first.")}const O1=(n,t)=>t==="corner"?Kl(n,"left")||Kl(n,"right"):se.some(e=>So(n,e,pn[t].make().widthIn,null).length);function F1(n,t){var s,o;const e=((o=(s=n.studio)==null?void 0:s.outside)==null?void 0:o.findIndex(r=>r.id===t))??-1;if(e>=0)return n.studio.outside.splice(e,1),bo;const i=Po(n,t);if(!i)return Gn("That's no longer there.");if(i.o.kind==="door"&&se.reduce((r,a)=>r+n.walls[a].openings.filter(l=>l.kind==="door").length,0)<2)return Gn("A studio needs at least one door, so this one stays.");for(const r of se)n.walls[r].openings=n.walls[r].openings.filter(a=>a.id!==t);return bo}function B1(n,t,e){const i=Po(t,e);if(!i)return Gn("That's no longer there.");if(i.o.corner){const o=["left","right"].find(r=>t.walls[r].openings.some(a=>a.corner));return Kl(n,o)?(au(n,o,e),Rr(n),bo):Gn("That corner isn't clear. Move or take something off first.")}const s=Ca(So(n,i.wall,i.o.widthIn,null),i.o.fromLeftIn);return s===null?Gn("There's no room to put that back. Move or take something off first."):(n.walls[i.wall].openings.push({...i.o,fromLeftIn:an(s)}),Rr(n),bo)}function z1(n,t,e){const i=Po(n,t);return!i||i.o.kind!=="door"?Gn("That's not a door."):(i.o.glass=e,bo)}const Xm=n=>new Map(se.flatMap(t=>n.walls[t].openings.map(e=>[e.id,{wall:t,o:e}])).reverse()),cs=n=>se.flatMap(t=>[...n.walls[t].openings].sort((e,i)=>e.fromLeftIn-i.fromLeftIn).map(e=>({wall:t,o:e,id:e.id}))).filter((t,e,i)=>i.findIndex(s=>s.id===t.id)===e),cu=(n,t)=>cs(n).filter(e=>!Xm(t).has(e.id));function $1(n,t){var s;const e=Xm(n),i=[];for(const o of cs(t)){const r=e.get(o.id);r?!!r.o.opening!=!!o.o.opening&&i.push(`${o.o.opening?"Opening":"Fixed"} window`):i.push(`${o.o.label} added`)}for(const o of cu(n,t))i.push(`${o.o.label} taken out`);for(const o of((s=t.studio)==null?void 0:s.outside)??[])i.push(Vn[o.kind].label);return i}const H1=n=>Ym(qm(n)),qm=n=>{try{return JSON.parse(decodeURIComponent(escape(atob(n.slice(0,12e3).replace(/-/g,"+").replace(/_/g,"/")))))}catch{return null}};function Ym(n){if(!n||typeof n!="object"||!(+n.l>0)||!(+n.d>0))return null;const t=String(n.c??""),e=/cedar/i.test(t)?"cedar":/composite/i.test(t)?"composite":/heavy|15/i.test(t)?"heavy":"loglap";return{length:+n.l,depth:+n.d,clad:e,colour:typeof n.col=="string"?n.col.slice(0,30):Ta.colour,pack:/plus/i.test(n.p)?"plus":/ultimate/i.test(n.p)?"ultimate":"essential",floor:typeof n.f=="string"?n.f:Ta.floor,base:Array.isArray(n.a)&&n.a.some(i=>/ground\s*screw/i.test(String(i))),metres:n.u==="m"}}const op=9,G1=.02;function V1(n,t,e,i,s,o){const r=[],a=[],l=[],c=Math.max(...t.flatMap(u=>[u.h0,u.h1])),d=(u,p,g)=>{const m=i/2,_=Math.max(-1,Math.min(1,(p-g*i-m)/m)),f=Math.sqrt(Math.max(0,1-_*_));r.push(u,p,G1+s*f);const x=_*.8/m,w=Math.max(.35,f)/s,v=Math.hypot(x,w);a.push(0,x/v,w/v),l.push((u+g*17.3)/o.w,p/o.h)};for(let u=0;u*i<c;u++){const p=u*i,g=p+i,m=[p,g,...e.flatMap(f=>[f.v0,f.v1]).filter(f=>f>p+.01&&f<g-.01)].sort((f,x)=>f-x),_=Array.from({length:op+1},(f,x)=>p+i/2*(1-Math.cos(Math.PI*x/op)));for(let f=0;f<m.length-1;f++){const x=m[f],w=m[f+1],v=(x+w)/2,E=[x,..._.filter(M=>M>x+.01&&M<w-.01),w],A=e.filter(M=>v>M.v0&&v<M.v1).sort((M,y)=>M.u0-y.u0),T=[];let I=0;for(const M of A)M.u0>I&&T.push([I,M.u0]),I=Math.max(I,M.u1);I<n&&T.push([I,n]);for(const[M,y]of T)for(const b of t){const P=Math.max(M,b.u0),k=Math.min(y,b.u1);if(k-P<.01)continue;const C=(b.h1-b.h0)/(b.u1-b.u0),z=Z=>b.h0+C*(Z-b.u0),V=[P,k,...C?E.map(Z=>b.u0+(Z-b.h0)/C).filter(Z=>Z>P+.01&&Z<k-.01):[]].sort((Z,W)=>Z-W);for(let Z=0;Z<V.length-1;Z++){const W=V[Z],nt=V[Z+1],bt=z(W),Ct=z(nt);for(let dt=0;dt<E.length-1;dt++){const Pt=Math.min(E[dt],bt),H=Math.min(E[dt+1],bt),it=Math.min(E[dt],Ct),Mt=Math.min(E[dt+1],Ct);H-Pt<1e-4&&Mt-it<1e-4||(d(W,Pt,u),d(nt,it,u),d(nt,Mt,u),d(W,Pt,u),d(nt,Mt,u),d(W,H,u))}}}}}const h=new _n;return h.setAttribute("position",new Ae(r,3)),h.setAttribute("normal",new Ae(a,3)),h.setAttribute("uv",new Ae(l,2)),h}function hd(n,t){const e=Math.max(2,Math.round((t-n)/22)+1);return Array.from({length:e},(i,s)=>n+(t-n)*s/(e-1))}const _h=16,vh=120,ud=5.625,rp=96,Ul=1.2;class wn{constructor(t=1){this.seed=t,this.pos=[],this.nor=[],this.uv=[]}rnd(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}jog(){return{board:Math.floor(this.rnd()*_h),at:this.rnd()*vh,up:this.rnd()}}tri(t,e,i,s,o,r,a){this.pos.push(...t,...e,...i),this.nor.push(...s,...s,...s),this.uv.push(...o,...r,...a)}quad(t,e,i,s,o=!1,r=this.jog(),a=0){const l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],d=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]],h=Math.hypot(...d)||1,u=d.map(E=>E/h),p=E=>o?E[1]:E[0],g=E=>(o?E[0]:E[1]+a*E[0])+E[2],m=Math.min(g(t),g(e),g(i),g(s)),_=Math.max(g(t),g(e),g(i),g(s))-m,f=ud-.5,x=Math.max(1,_/f),w=r.board*ud+.25+r.up*Math.max(0,f-_/x),v=E=>[(p(E)/x+r.at)/vh,(w+(g(E)-m)/x)/(_h*ud)];this.tri(t,e,i,u,v(t),v(e),v(i)),this.tri(t,i,s,u,v(t),v(i),v(s))}board(t,e,i,s,o,r,a=!1){if(e-t<.01||s-i<.01)return;const l=this.jog();this.quad([t,i,r],[e,i,r],[e,s,r],[t,s,r],a,l),this.quad([t,i,o],[t,i,r],[t,s,r],[t,s,o],a,l),this.quad([e,i,r],[e,i,o],[e,s,o],[e,s,r],a,l),this.quad([t,s,r],[e,s,r],[e,s,o],[t,s,o],a,l),this.quad([t,i,o],[e,i,o],[e,i,r],[t,i,r],a,l)}slope(t,e,i,s,o,r,a){const l=o,c=[[t,i],[e,i],[e,s],[t,s]],d=[[t+l,i+l],[e-l,i+l],[e-l,s-l],[t+l,s-l]];for(let h=0;h<4;h++){const u=(h+1)%4;this.quad([...c[h],r],[...c[u],r],[...d[u],a],[...d[h],a],h%2===1)}}face(t,e,i,s,o,r=!1){this.quad([t,i,o],[e,i,o],[e,s,o],[t,s,o],r)}mitred(t,e,i,s,o,r,a,l,c,d){const h=[[t-o,i-a],[e+r,i-a],[e+r,s+l],[t-o,s+l]],u=[[t,i],[e,i],[e,s],[t,s]],p=[a,r,l,o];for(let g=0;g<4;g++){if(p[g]<.05)continue;const m=(g+1)%4,_=g%2===1;this.quad([...h[g],d],[...h[m],d],[...u[m],d],[...u[g],d],_),this.quad([...h[g],c],[...h[m],c],[...h[m],d],[...h[g],d],_),this.quad([...u[m],c],[...u[g],c],[...u[g],d],[...u[m],d],_)}}disc(t,e,i,s,o,r=12){for(let a=0;a<r;a++){const l=a/r*Math.PI*2,c=(a+1)/r*Math.PI*2,d=[t+i*Math.cos(l),e+i*Math.sin(l)],h=[t+i*Math.cos(c),e+i*Math.sin(c)];this.tri([t,e,o],[...d,o],[...h,o],[0,0,1],[0,0],[0,0],[0,0]),this.quad([...d,s],[...h,s],[...h,o],[...d,o])}}poly(t,e,i){for(let s=1;s<t.length-1;s++)this.tri([...t[0],i],[...t[s],i],[...t[s+1],i],[0,0,1],[0,0],[0,0],[0,0]);t.forEach((s,o)=>{const r=t[(o+1)%t.length];this.quad([...s,e],[...r,e],[...r,i],[...s,i])})}get empty(){return!this.pos.length}geometry(){const t=new _n;return t.setAttribute("position",new Ae(this.pos,3)),t.setAttribute("normal",new Ae(this.nor,3)),t.setAttribute("uv",new Ae(this.uv,2)),t}}const fd=(n=1)=>({timber:new wn(n),glass:new wn,iron:new wn,stud:new wn,dark:new wn}),W1={d_elkington:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"raised",hinges:["strap","strap","strap"],hingeAt:[.045,.225,.962]},d_elkcorner:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"raised",hinges:["strap","butterfly","strap"],hingeAt:[.045,.5,.962]},d_welford:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.045,.225,.962]},d_kelmarsh:{stile:3.2,top:3.1,bottom:5.5,glassFrom:5.5,rows:5,cols:2,mid:0,panel:"none",hinges:["strap","butterfly","strap"],hingeAt:[.04,.47,.962]},d_dodd:{stile:3.4,top:3.1,bottom:5.3,glassFrom:33.5,rows:2,cols:2,mid:3.8,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.05,.445,.955]},d_stamford:{stile:3.4,top:3.1,bottom:5.3,glassFrom:30.5,rows:3,cols:2,mid:3.8,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.05,.4,.955]}},X1={w_elkington:{rows:1,cols:1},w_welford:{rows:1,cols:1},w_kelmarsh:{rows:3,cols:2},w_stamford:{rows:2,cols:2},w_dodd:{rows:2,cols:2}},bs=.85,Ia=.32;function jm(n,t,e,i,s,o,r,a){const l=(e-t-bs*(r-1))/r,c=(s-i-bs*(o-1))/o,d=a-.62;for(let p=1;p<r;p++)n.timber.board(t+p*l+(p-1)*bs,t+p*(l+bs),i,s,d-.3,a-.06,!0);for(let p=1;p<o;p++)n.timber.board(t,e,i+p*c+(p-1)*bs,i+p*(c+bs),d-.3,a-.06);for(let p=0;p<r;p++)for(let g=0;g<o;g++){const m=t+p*(l+bs),_=i+g*(c+bs);n.timber.slope(m,m+l,_,_+c,r>1||o>1?.3:.5,a-(r>1||o>1?.06:0),d)}const h=d-.02,u=(p,g)=>[(p-t)/(e-t),(g-i)/(s-i)];n.glass.tri([t,i,h],[e,i,h],[e,s,h],[0,0,1],u(t,i),u(e,i),u(e,s)),n.glass.tri([t,i,h],[e,s,h],[t,s,h],[0,0,1],u(t,i),u(e,s),u(t,s))}function q1(n,t,e,i,s){const o=Ia,r=n.iron,a=o-.02,l=o+.16,c=(u,p,g,m=l)=>r.board(Math.min(t+i*u,t+i*p),Math.max(t+i*u,t+i*p),e-g,e+g,a-.2,m);c(-1.05,-.12,1.2);for(const u of[-1,1])r.disc(t-i*.58,e+u*1.42,.42,a-.2,l),r.disc(t-i*.58,e+u*1.95,.24,a-.2,l);c(-.16,.16,1.05,l+.16),c(.1,1.5,.62);for(const u of[-1,1])r.disc(t+i*.7,e+u*.85,.46,a,l),r.disc(t+i*1.5,e+u*.62,.4,a,l);for(const[u,p]of[[-.58,.6],[-.58,-.6],[.75,.5],[.75,-.5]])n.stud.disc(t+i*u,e+p,.13,l,l+.07,8);if(!s)return;const d=9.2,h=[[t+i*1.4,e-.34],[t+i*d,e-.24],[t+i*d,e+.24],[t+i*1.4,e+.34]];r.poly(i>0?h:h.reverse(),a,l),r.disc(t+i*(d+.1),e+.42,.36,a,l),r.disc(t+i*(d+.1),e-.42,.36,a,l),r.disc(t+i*(d+.55),e,.34,a,l);for(const u of[2.6,6])n.stud.disc(t+i*u,e,.13,l,l+.07,8)}function wh(n,t,e,i){const s=n.iron,o=Ia-.05,r=Ia+.18;s.board(t-.52,t+.52,e-2.1,e+2.1,o,r);for(const l of[-1,1])s.disc(t,e+l*2.2,.74,o,r),s.disc(t-.55,e+l*2.75,.36,o,r),s.disc(t+.55,e+l*2.75,.36,o,r),s.poly(l>0?[[t-.4,e+2.8],[t+.4,e+2.8],[t,e+4]]:[[t+.4,e-2.8],[t-.4,e-2.8],[t,e-4]],o,r);s.disc(t,e+.55,.5,r,r+.9);const a=[[t-i*.3,e+.25],[t+i*2.2,e+.42],[t+i*3.5,e+.1],[t+i*3.7,e+.45],[t+i*2.3,e+.9],[t-i*.3,e+.85]];s.poly(i>0?a:a.reverse(),r+.75,r+1.1)}function Y1(n,t,e,i,s,o){const r=n.timber,a=Ia,l=-1.3,c=e+t.stile,d=i-t.stile,h=s+t.glassFrom,u=o-t.top;if(r.board(e,c,s,o,l,a,!0),r.board(d,i,s,o,l,a,!0),r.board(c,d,u,o,l,a-.015),r.board(c,d,s,s+t.bottom,l,a-.015),jm(n,c,d,h,u,t.rows,t.cols,a),t.panel==="none")return;const p=s+t.bottom,g=h-t.mid;if(r.board(c,d,g,h,l,a-.015),t.panel==="raised"){const m=a-.62;r.slope(c,d,p,g,.45,a-.015,m),r.slope(c+.45,d-.45,p+.45,g-.45,1.35,m,a-.12),r.face(c+1.8,d-1.8,p+1.8,g-1.8,a-.12)}else{const m=a-.5,_=Math.max(2,Math.round((d-c)/3.7)),f=(d-c)/_;n.dark.face(c,d,p,g,m-.25);for(let x=0;x<_;x++)r.board(c+x*f+.05,c+(x+1)*f-.05,p,g,m-.25,m,!0);r.slope(c,d,p,g,.32,a-.015,m+.02)}}function j1(n,t,e,i,s){const o=W1[t],r=e.u1-e.u0>36,a=s.left,l=s.right,c=.12;n.timber.board(e.u0-a,e.u0,e.v0-.5,e.v1+.9,-.7,.42,!0),n.timber.board(e.u1,e.u1+l,e.v0-.5,e.v1+.9,-.7,.42,!0),n.timber.board(e.u0,e.u1,e.v1,e.v1+.9,-.7,.42),n.timber.board(e.u0,e.u1,e.v0-.5,e.v0,-.9,.5),n.timber.board(e.u0-a,e.u1+l,e.v1+.9,e.v1+1.6,-.2,1);const d=(e.u0+e.u1)/2,h=e.v1-e.v0,u=r?[[e.u0+c,d-c/2,!0],[d+c/2,e.u1-c,!1]]:[[e.u0+c,e.u1-c,(i??"R")==="L"]];for(const[p,g,m]of u)Y1(n,o,p,g,e.v0+c,e.v1-c),o.hinges.forEach((_,f)=>q1(n,m?p:g,e.v0+h*o.hingeAt[f],m?1:-1,_==="strap"));if(r)wh(n,u[1][0]+o.stile/2,e.v0+38.5,1);else{const p=u[0][2];wh(n,p?u[0][1]-o.stile/2:u[0][0]+o.stile/2,e.v0+38.5,p?-1:1)}}function K1(n,t,e,i,s,o=!1){const r=X1[t],a=n.timber,l=.14,c=1.85;a.mitred(e.u0,e.u1,e.v0,e.v1,s.left,s.right,1.5,1.5,-.7,.5),a.board(e.u0-s.left,e.u1+s.right,e.v0-1.5,e.v0-.75,.4,.95);const d=e.u0+l,h=e.u1-l,u=e.v0+l,p=e.v1-l-(i?.25:0),g=Ia+(i?.12:0),m=-1;i&&!o&&n.dark.face(e.u0,e.u1,e.v1-.6,e.v1,m-.02);const _=[a.pos.length,n.glass.pos.length];if(a.board(d,d+c,u,p,m,g,!0),a.board(h-c,h,u,p,m,g,!0),a.board(d+c,h-c,p-c,p,m,g-.015),a.board(d+c,h-c,u,u+c,m,g-.015),jm(n,d+c,h-c,u+c,p-c,r.rows,r.cols,g),i&&o&&(ki(a,_[0],p,14),ki(n.glass,_[1],p,14)),i)for(const f of[.22,.78]){const x=d+(h-d)*f;n.stud.board(x-1.1,x+1.1,p-.05,p+.42,g-.3,g+.14)}}function ki(n,t,e,i){const s=Math.tan(i*Math.PI/180);for(let o=t;o<n.pos.length;o+=3)n.pos[o+2]+=Math.max(0,e-n.pos[o+1])*s}function Z1(n,t,e){const i=new wn,s=t/3*2;i.pos=n.pos.splice(t),i.nor=n.nor.splice(t),i.uv=n.uv.splice(s);for(let o=0;o<i.pos.length;o+=3)i.pos[o]-=e;return i}function J1(n,t,e){const i=n.timber,s=-.5,o=.62;i.mitred(t.u0,t.u1,t.v0,t.v1,Math.min(.75,e.left),Math.min(.75,e.right),.9,.75,-.6,.2),i.mitred(t.u0+o,t.u1-o,t.v0+o,t.v1-o,o,o,o,o,-.6,.06),Zl(n,t.u0+o,t.u1-o,t.v0+o,t.v1-o,s)}function Zl(n,t,e,i,s,o){n.glass.tri([t,i,o],[e,i,o],[e,s,o],[0,0,1],[0,0],[1,0],[1,1]),n.glass.tri([t,i,o],[e,s,o],[t,s,o],[0,0,1],[0,0],[1,1],[0,1])}const Q1=n=>n===3?1:n===4?2:0;function tb(n,t,e,i,s,o=!1){const r=n.timber,a=Math.min(1.1,s.left),l=Math.min(1.1,s.right),c=1.25,d=.34,h=1.7;r.mitred(t.u0+c,t.u1-c,t.v0+c,t.v1-c,c+a,c+l,c+.4,c+.4,-1,d),r.board(t.u0-a-.5,t.u1+l+.5,t.v0-1.1,t.v0-.25,-.5,1.25);const u=t.u0+c,p=t.u1-c,g=t.v0+c,m=t.v1-c,_=(p-u-h*(e-1))/e;for(let f=1;f<e;f++)r.board(u+f*_+(f-1)*h,u+f*(_+h),g,m,-1,d,!0);for(let f=0;f<e;f++){const x=u+f*(_+h),w=x+_;if(!i||f!==Q1(e)){r.slope(x,w,g,m,.35,d,d-.55),Zl(n,x,w,g,m,d-.6);continue}const v=1.75,E=.75,A=x-E,T=w+E,I=g-E,M=m+E*.7,y=d+.75,b=y-.6,P=[r.pos.length,n.glass.pos.length];r.board(A,A+v,I,M,d,y,!0),r.board(T-v,T,I,M,d,y,!0),r.board(A+v,T-v,M-v,M,d,y-.015),r.board(A+v,T-v,I,I+v,d,y-.015),r.slope(A+v,T-v,I+v,M-v,.4,y,b),Zl(n,A+v,T-v,I+v,M-v,b-.02),o&&(ki(r,P[0],M,16),ki(n.glass,P[1],M,16));for(const k of[.22,.78]){const C=A+(T-A)*k;n.stud.board(C-1.1,C+1.1,M-.05,M+.4,y-.4,y+.08)}}}function eb(n,t,e,i,s,o){const r=n.stud,a=s>12?1.2:1,l=d=>t+i*d;r.board(Math.min(l(-.95),l(-.05)),Math.max(l(-.95),l(-.05)),e-2.1*a,e+2.1*a,o-.1,o+.14),r.board(Math.min(l(-.12),l(.3)),Math.max(l(-.12),l(.3)),e-.95*a,e+.95*a,o,o+.3);const c=[[l(.2),e-.95*a],[l(s-.3),e-.34],[l(s),e-.16],[l(s),e+.16],[l(s-.3),e+.34],[l(.2),e+.95*a]];r.poly(i>0?c:c.reverse(),o-.05,o+.13);for(const[d,h]of[[s*.96,0],[s*.52,0],[s*.2,.4],[s*.2,-.4],[-.5,1.4*a],[-.5,-1.4*a]])n.iron.disc(l(d),e+h,.13,o+.1,o+.17,7)}function nb(n,t,e,i,s,o){const r=n.stud,a=c=>t+i*c,l=(c,d,h,u,p)=>r.board(Math.min(a(c),a(d)),Math.max(a(c),a(d)),h,u,o-.1,p);l(-1.35,.15,e-1.9,e+1.9,o+.12);for(const c of[-1,1])r.disc(a(-.6),e+c*2.2,.75,o-.1,o+.12),r.disc(a(-.6),e+c*1.55,.55,o,o+.75),l(-1,-.2,e+c*1.55-.4,e+c*1.55+.4,o+.6);l(-1,1.2,e-.95,e+.95,o+.62),l(.2,s-.5,e-.95,e+.95,o+.26),r.disc(a(s-.5),e,.95,o-.05,o+.26);for(const c of[2.6,s*.36,s*.68,s-.9])n.iron.disc(a(c),e,c<3?.3:.16,o+.24,o+(c<3?.42:.3),8)}function ib(n,t,e,i){const s=n.timber,o=.22,r=.16,a=(t.u0+t.u1)/2,l=t.v1-t.v0,c=e.ironwork==="tee9"?3.6:4.4;n.dark.face(t.u0,t.u1,t.v0,t.v1,-.72);const d=e.pair?[[t.u0+r,a-r*.6,!0],[a+r*.6,t.u1-r,!1]]:[[t.u0+r,t.u1-r,e.hinges==="L"]],h=1.45,u=v=>v?s.board(t.u0-Math.min(h,i.left),t.u0,t.v0-.4,t.v1+.3,-.5,.24,!0):s.board(t.u1,t.u1+Math.min(h,i.right),t.v0-.4,t.v1+.3,-.5,.24,!0);for(const[v,E,A]of d){e.strips&&u(A);const T=e.stable?[[t.v0+r,t.v0+l*.52],[t.v0+l*.52+.3,t.v1-r]]:[[t.v0+r,t.v1-r]];for(const[b,P]of T)for(let k=0;k<E-v-.05;k+=c){const C=A?v+k:Math.max(v,E-k-c),z=A?Math.min(E,v+k+c):E-k;z-C>.3&&(s.board(C+.05,z-.05,b,P,-.6,o,!0),s.quad([C+.05,b,o],[C+.05,P,o],[C-.02,P,o-.12],[C-.02,b,o-.12],!0))}const I=A?v:E,M=A?1:-1,y=E-v;if(e.ironwork==="band")for(const b of[.06,.94])nb(n,I,t.v0+l*b,M,Math.min(22,y*.76),o);else for(const b of e.stable?[.1,.42,.62,.9]:[.13,.5,.88])eb(n,I,t.v0+l*b,M,Math.min(e.ironwork==="tee15"?14:9,y*.62),o)}const p=d[d.length-1],g=e.pair?a:p[2]?p[1]:p[0],m=e.pair?1:p[2]?-1:1;if(e.ironwork==="band"){wh(n,g+m*1.9,t.v0+38.5,m);return}const _=n.stud,f=o,x=(v,E,A,T,I)=>_.board(Math.min(g+m*v,g+m*E),Math.max(g+m*v,g+m*E),A,T,f-.1,I),w=t.v0+36;x(.7,3.4,w-.62,w+.62,f+.12),x(-1.3,.8,w-.5,w+.5,f+.2),x(-1.7,-.5,w-.95,w+.95,f+.1),_.disc(g-m*1.05,w,.32,f+.1,f+.7);for(const v of[.1,.9]){const E=t.v0+l*v;x(-1.5,.9,E-.34,E+.34,f+.24),_.disc(g-m*.9,E,.24,f+.2,f+.34,8)}}function _l(n,t,e,i,s){for(const o of e)n.timber.board(Math.min(t-i*.5,t+i*3.4),Math.max(t-i*.5,t+i*3.4),o-1.05,o+1.05,s-.1,s+.55),n.timber.disc(t+i*3.4,o,1.05,s-.1,s+.55,14),n.timber.board(t-.42,t+.42,o-1.6,o+1.6,s-.1,s+.95)}function Ss(n,t,e,i,s,o){n.timber.slope(t,e,i,s,.6,o,o-.45),n.dark.mitred(t+.85,e-.85,i+.85,s-.85,.25,.25,.25,.25,o-.8,o-.44),Zl(n,t+.6,e-.6,i+.6,s-.6,o-.55)}function sb(n,t,e,i=!1){const s=[],o=n.timber,r=-.1,a=.5,l=1.25,c=t.v0+l,d=-2.8;o.board(t.u0-(e.corner==="L"?1.9:.5),t.u1+(e.corner==="R"?1.9:.5),t.v0,c,d,1.9);const h=(T,I,M,y,b)=>{if(!e.leaded)return s;const P=Math.max(2,Math.round((I-T)/6)),k=Math.max(2,Math.round((y-M)/6.6)),C=.13,z=b-.55,V=b-.44;for(let Z=1;Z<P;Z++){const W=T+(I-T)*Z/P;n.stud.board(W-C,W+C,M,y,z,V,!0)}for(let Z=1;Z<k;Z++){const W=M+(y-M)*Z/k;n.stud.board(T,I,W-C,W+C,z,V)}},u=e.door?1.3:2;o.mitred(t.u0+u,t.u1-u,c+u,t.v1-u,u,u,u,u,d,r);const p=(T,I,M,y,b,P=b)=>{const k=T+b,C=I-b;o.mitred(k,C,M+P,y-b,b,b,P,b,r-.6,a),Ss(n,k,C,M+P,y-b,a),h(k+.9,C-.9,M+P+.9,y-b-.9,a)},g=(T,I,M,y,b,P)=>{const k=T+b,C=I-b,z=M+P,V=y-b,Z=t.v0+36;o.mitred(k,C,z,V,b,b,P,b,r-.6,a);const W=(nt,bt)=>{o.slope(k,C,nt,bt,.6,a,a-.45);const Ct=k+.6,dt=C-.6,Pt=Math.max(2,Math.round((dt-Ct)/3.6));for(let H=0;H<Pt;H++)o.board(Ct+(dt-Ct)*H/Pt+.07,Ct+(dt-Ct)*(H+1)/Pt-.07,nt+.6,bt-.6,r-.6,a-.45,!0);n.dark.board(Ct,dt,nt+.6,bt-.6,r-.7,a-.62)};if(e.glass==="solid")return W(z,V),s;o.board(k,C,Z-1.9,Z+1.9,r-.6,a),W(z,Z-1.9),Ss(n,k,C,Z+1.9,V,a),h(k+.9,C-.9,Z+2.8,V-.9,a)},m=(T,I,M,y,b,P)=>(e.glass&&e.glass!=="full"?g:p)(T,I,M,y,b,P),_=()=>[o,n.glass,n.dark,n.stud],f=()=>_().map(T=>T.pos.length),x=(T,I,M)=>{const[y,b,P,k]=_().map((C,z)=>Z1(C,T[z],I));s.push({u:I,deg:M,timber:y,glass:b,dark:P,stud:k})},w=(T,I,M)=>{n.stud.board(T-.55,T+.55,I-5.6,I+3.4,a-.05,a+.35),n.stud.board(T-.4,T+.4,I-.4,I+.4,a+.3,a+1.5),n.stud.board(Math.min(T-M*.35,T+M*4.6),Math.max(T-M*.35,T+M*4.6),I-.38,I+.38,a+1.25,a+1.75)};if(e.door&&e.midrailIn){const T=c+1.1,I=t.v1-1.1,M=e.hinge??1,y=3.7,b=t.v0+e.midrailIn,P=t.u0+1.1,k=t.u1-1.1,C=f();return o.mitred(P+y,k-y,T+4.4,I-y,y,y,4.4,y,r-.6,a),o.board(P+y,k-y,b-1.9,b+1.9,r-.6,a),Ss(n,P+y,k-y,b+1.9,I-y,a),o.slope(P+y,k-y,T+4.4,b-1.9,.6,a,a-.45),o.board(P+y+.6,k-y-.6,T+5,b-2.5,r-.6,a-.45),w(M>0?k-1.75:P+1.75,t.v0+41.5,-M),x(C,M>0?P:k,M*78),_l(n,M>0?t.u0+1:t.u1-1,[9.4,37.4,65.1].map(z=>t.v1-z),M,a-.2),s}if(e.corner){const I=e.corner==="R",M=I?t.u1:t.u0,y=I?t.u0+2:t.u0+4.7,b=I?t.u1-4.7:t.u1-2;if(o.board(I?M-4.7:M-.9,I?M+.9:M+4.7,c,t.v1,d,.9,!0),e.lightIn){const P=I?t.u0+e.lightIn:t.u1-e.lightIn;o.board(P-1.1,P+1.1,c+2,t.v1-2,d,r,!0),Ss(n,I?P+1.1:y,I?b:P-1.1,c+2,t.v1-2,r),p(I?t.u0+1:P-.4,I?P+.4:t.u1-1,c+1,t.v1-1,2.7)}else Ss(n,y,b,c+2,t.v1-2,r);return s}if(e.casement){const T=(t.u0+t.u1)/2;return o.board(T-1.3,T+1.3,c+u,t.v1-u,d,r),p(t.u0+1,T-.5,c+1,t.v1-1,2.7),p(T+.5,t.u1-1,c+1,t.v1-1,2.7),s}if(e.topHung){const T=[o.pos.length,n.glass.pos.length,n.dark.pos.length],I=t.v1-1;return p(t.u0+1,t.u1-1,c+1,I,2.7),i&&(ki(o,T[0],I,14),ki(n.glass,T[1],I,14),ki(n.dark,T[2],I,14)),s}if(e.door){const T=(t.u0+t.u1)/2,I=c+1.1,M=t.v1-1.1,y=[9.4,37.4,65.1].map(b=>t.v1-b).filter(b=>b>c+4);if(t.u1-t.u0<45){const b=e.hinge??1,P=f();return m(t.u0+1.1,t.u1-1.1,I,M,3.7,4.4),w(b>0?t.u1-2.85:t.u0+2.85,t.v0+41.5,-b),x(P,b>0?t.u0+1.1:t.u1-1.1,b*78),_l(n,b>0?t.u0+1:t.u1-1,y,b,a-.2),s}for(const b of[-1,1]){const P=f();m(b<0?t.u0+1.1:T+.06,b<0?T-.06:t.u1-1.1,I,M,3.7,4.4),w(T+b*1.75,t.v0+41.5,b),x(P,b<0?t.u0+1.1:t.u1-1.1,-b*78)}return _l(n,t.u0+1,y,1,a-.2),_l(n,t.u1-1,y,-1,a-.2),s}const v=e.opening||e.transomIn?t.v0+(e.transomIn??(t.v1-t.v0)/2):null;if(v===null)return Ss(n,t.u0+u,t.u1-u,c+u,t.v1-u,r),s;if(o.board(t.u0+u,t.u1-u,v-1.2,v+1.2,d,r),Ss(n,t.u0+u,t.u1-u,c+u,v-1.2,r),!e.opening)return Ss(n,t.u0+u,t.u1-u,v+1.2,t.v1-u,r),s;const E=[o.pos.length,n.glass.pos.length,n.dark.pos.length],A=t.v1-.9;return p(t.u0+1,t.u1-1,v-.2,A,3.2),i&&(ki(o,E[0],A,14),ki(n.glass,E[1],A,14),ki(n.dark,E[2],A,14)),s}const ob=""+new URL("timber-D3LakhHl.webp",import.meta.url).href;let ho=null;const rb=new Promise(n=>{if(typeof Image>"u")return n();const t=new Image;t.onload=()=>{ho=t,n()},t.onerror=()=>n(),t.src=ob}),ab=2.6,vl=.8,lb={front:["left","right"],back:["right","left"],left:["back","front"],right:["front","back"]},ap={front:"back",back:"front",left:"right",right:"left"};function du(n){if(!n.potting)return null;const t=He(n)?"front":"left",e=c=>n.walls[c].openings.filter(d=>d.kind==="window").length,i=e(ap[t])>e(t)?ap[t]:t;if(n.walls[i].openings.some(c=>c.kind==="door"))return null;const[s,o]=lb[i],r=[{w:s,near:c=>n.walls[s].frameLengthIn-c.fromLeftIn-c.widthIn},{w:o,near:c=>c.fromLeftIn}];let a=0,l=n.walls[s].frameLengthIn*.6;for(const c of r)for(const d of n.walls[c.w].openings){const h=c.near(d);d.kind==="door"?l=Math.min(l,h-1):h<8&&(a=Math.max(a,h+d.widthIn))}return a=Math.min(a||20.5,l),a>=9?{wall:i,depth:a}:null}const hu=1/25.4,os=95*hu,ai=45*hu,Ls=2.6,lp=32,uu=n=>{var t;return!!((t=n.studio)!=null&&t.groundScrews||n.groundScrews)},cb=n=>n-os-Ls,xh=n=>{const t=Math.round(n/12*4)/4*.3048;return Math.max(Math.ceil((t-.05)/1.5),Math.floor(t))+1};let jr=null;function db(){if(jr||typeof document>"u")return jr;const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,8,32,32,32);return e.addColorStop(0,"rgba(74,62,48,0.9)"),e.addColorStop(.55,"rgba(96,82,64,0.55)"),e.addColorStop(1,"rgba(120,106,86,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),jr=new hi(n),jr.colorSpace=Ve,jr}function hb(n){const t=[],e=[],i=[],o=-Ls-lp,r=o+13,a=new ce(10988200),l=new ce(13619144),c=new ce,d=(g,m)=>{for(const _ of[0,1,2,0,2,3])t.push(...g[_]),e.push(...m[_]),n==="above"?i.push(.62,.65,.68):(c.copy(a).lerp(l,Math.min(1,Math.max(0,(-Ls-g[_][1])/lp))**1.3),i.push(c.r,c.g,c.b))},h=g=>g>r?1.45:Math.max(.12,1.45*(g-o)/(r-o)),u=(g,m,_,f,x=14)=>{for(let w=0;w<x;w++){const v=w/x*Math.PI*2,E=(w+1)/x*Math.PI*2,A=(I,M,y)=>[Math.cos(I)*M,y,Math.sin(I)*M],T=I=>[Math.cos(I),0,Math.sin(I)];d([A(E,_,g),A(v,_,g),A(v,f,m),A(E,f,m)],[T(E),T(v),T(v),T(E)])}};if(n==="above"){u(-Ls-.4,-.3,1.45,1.45),u(-.45,0,3.1,3.1,20);const g=20;for(let m=0;m<g;m++){const _=m/g*Math.PI*2,f=(m+1)/g*Math.PI*2,x=[0,-1,0];d([[0,-.45,0],[Math.cos(_)*3.1,-.45,Math.sin(_)*3.1],[Math.cos(f)*3.1,-.45,Math.sin(f)*3.1],[0,-.45,0]],[x,x,x,x])}}else{u(r,-Ls,1.45,1.45),u(o,r,.12,1.45);const g=-Ls-9,m=o+1.5,_=7,f=20*_;for(let x=0;x<f;x++){const w=I=>{const M=g+(m-g)*I/f,y=I/20*Math.PI*2,b=h(M),P=b+1.25*Math.min(1,(M-o)/7+.25);return[[Math.cos(y)*b*.9,M+.3,Math.sin(y)*b*.9],[Math.cos(y)*P,M,Math.sin(y)*P],[Math.cos(y)*b*.9,M-.3,Math.sin(y)*b*.9]]},v=w(x),E=w(x+1),A=[0,1,0],T=[0,-1,0];d([v[0],E[0],E[1],v[1]],[A,A,A,A]),d([v[1],E[1],E[2],v[2]],[T,T,T,T])}}const p=new _n;return p.setAttribute("position",new Ae(t,3)),p.setAttribute("normal",new Ae(e,3)),p.setAttribute("color",new Ae(i,3)),p}function ub(n,t,e,i,s,o,r){const a=new ee({color:9077848,roughness:.95}),l=s-os,c=s-os/2,d=(T,I,M,y,b,P,k)=>{const C=new qt(new xe(T,I,M),k);return C.position.set(y,b,P),C.castShadow=C.receiveShadow=!0,n.add(C),C};for(const T of[-1,1])d(t,os,ai,0,c,i+T*(e/2-ai/2),a);const h=Math.max(1,Math.round((t-ai)/24.5));for(let T=0;T<=h;T++)d(ai,os,e-ai*2,-t/2+ai/2+(t-ai)*T/h,c,i,a);const u=28*hu,p=o-l+.15,g=T=>{const I=r();return I.repeat.set(T/40,.25),I.offset.set(T%7/7,.25*(Math.round(T)%4)),new ee({map:I,roughness:.92})},m=new ee({color:9732703,roughness:.95}),_=o-p/2,f=.1,x=g(t+u*2),w=g(e);for(const T of[-1,1])d(t+(u+f)*2,p,u,0,_,i+T*(e/2+f+u/2),[m,m,m,m,x,x]),d(u,p,e+f*2,T*(t/2+f+u/2),_,i,[w,w,m,m,m,m]);const v=xh(t),E=xh(e),A=[];for(let T=0;T<v;T++)for(let I=0;I<E;I++)A.push(new N(-t/2+1.6+(t-3.2)*T/(v-1),l,i-e/2+1.6+(e-3.2)*I/(E-1)));return Km(n,A),l-Ls}function Km(n,t){const e=t.length,i=t.map(o=>new de().makeTranslation(o));for(const o of["above","below"]){const r=new fr(hb(o),new ee({vertexColors:!0,roughness:o==="above"?.45:.9,metalness:o==="above"?.35:0,side:xn}),e);i.forEach((a,l)=>r.setMatrixAt(l,a)),r.castShadow=o==="above",r.receiveShadow=o==="above",r.userData.screws=e,n.add(r)}const s=new fr(new xc(4.6,20).rotateX(-Math.PI/2),new ee({map:db(),transparent:!0,depthWrite:!1,roughness:1}),e);i.forEach((o,r)=>s.setMatrixAt(r,new de().makeTranslation(0,-Ls+.05,0).multiply(o))),n.add(s)}const fb=1/25.4,Jl=new N(0,1,0),Rn=Math.SQRT2,Zm=["front","back","left","right","back2"],pb=n=>({width:n*Rn,depth:1.5*n/Rn}),pd=(n,t=0)=>[[-t,-t],[n+t,-t],[n+t,n/2+t*(Rn-1)],[n/2+t*(Rn-1),n+t],[-t,n+t]],mr=(n,t,e,i=0)=>new N((t-e)/Rn,i,(t+e)/Rn-.75*n/Rn);function Nl(n,t){const[e,i]={front:[[t/2,t],[t,t/2]],left:[[0,t],[t/2,t]],right:[[t,t/2],[t,0]],back:[[t,0],[0,0]],back2:[[0,0],[0,t]]}[n],s=mr(t,...e),o=mr(t,...i).sub(s).normalize(),r=o.clone().cross(Jl),a=new de().makeBasis(o,Jl,r.clone().negate());return a.setPosition(s),{o:s,u:o,n:r,m:a}}const Jm=(n,t,e)=>(e-t)/(.75*n);function Jo(n,t,e,i){const s=[],o=[],r=(l,c,d,h=l,u=c)=>{const p=mr(n,l,c,d);s.push(p.x,p.y,p.z),o.push(h,u)};for(let l=1;l<t.length-1;l++){for(const c of[0,l+1,l])r(...t[c],i(...t[c]));for(const c of[0,l,l+1])r(...t[c],e(...t[c]))}t.forEach((l,c)=>{const d=t[(c+1)%t.length],h=Math.hypot(d[0]-l[0],d[1]-l[1]),u=[[l,!1],[l,!0],[d,!0],[l,!1],[d,!0],[d,!1]];for(const[p,g]of u){const m=(g?i:e)(...p);r(...p,m,p===l?0:h,m)}});const a=new _n;return a.setAttribute("position",new Ae(s,3)),a.setAttribute("uv",new Ae(o,2)),a.computeVertexNormals(),a}const cp=n=>n.map(([t,e])=>[e,t]).reverse(),md=(n,t,e=0)=>[-e,Math.min(n+e,1.5*n+e*Rn-t)];function mb(n,t,e,i,s,o,r){const a=ka(t),l=Jm(a,e,i),c=dt=>()=>dt,d=(dt,Pt)=>e+l*Math.min(dt,Pt);r.add(new qt(Jo(a,pd(a,.3),c(-1.1),c(0)),r.edge)),r.add(new qt(Jo(a,pd(a,-.8),c(.02),c(.07)),r.boards),!1);const h=(dt,Pt,H,it,Mt,ht,Yt)=>r.add(new qt(Jo(a,[[dt,H-ht/2],[Pt,H-ht/2],[Math.min(Pt,md(a,H+ht/2)[1]),H+ht/2],[dt,H+ht/2]],c(it-Mt/2),c(it+Mt/2)),Yt)),u=Math.round(a/12)+1;for(let dt=0;dt<u;dt++){const Pt=1+dt*(a-2)/(u-1),[H,it]=md(a,Pt);h(H,it,Pt,-2.3,2.4,1.6,r.bearer)}if(o){const dt=new ee({color:9077848,roughness:.95}),Pt=s-os/2,H=s-os,it=(Y,ct,D,Ft,at,Gt,St)=>{const Kt=Nl(Y,a),Nt=new qt(new xe(ct,D,Ft),St);Nt.applyMatrix4(new de().makeBasis(Kt.u,Jl,Kt.n)),Nt.position.copy(Kt.o).addScaledVector(Kt.u,(Y==="front"?a/Rn:Y==="left"||Y==="right"?a/2:a)/2).addScaledVector(Kt.n,Gt).setY(at),r.add(Nt)},Mt=new ee({color:9732703,roughness:.95}),ht=28*fb,Yt=s+2,It=Yt-H+.15;for(const Y of Zm){const ct=Y==="front"?a/Rn:Y==="left"||Y==="right"?a/2:a,D=Y==="front"?.8:Y==="back"||Y==="back2"?2:1.4;it(Y,ct,os,ai,Pt,-ai/2,dt);const Ft=r.deck();Ft.repeat.set(ct/40,.25),Ft.offset.set(ct%7/7,.25*(Math.round(ct)%4));const at=new ee({map:Ft,roughness:.92});it(Y,ct+(ht+.1)*D,It,ht,Yt-It/2,.1+ht/2,[Mt,Mt,Mt,Mt,at,at])}for(let Y=24.5;Y<a-12;Y+=24.5){const[ct,D]=md(a,Y);h(ct+ai,D-ai,Y,Pt,os,ai,dt)}const Jt=xh(a),fe=[];for(let Y=0;Y<Jt;Y++)for(let ct=0;ct<Jt;ct++){let D=1.6+(a-3.2)*Y/(Jt-1),Ft=1.6+(a-3.2)*ct/(Jt-1);const at=D+Ft-(1.5*a-2.4);at>0&&(D-=at/2,Ft-=at/2),fe.push(mr(a,D,Ft,H))}Km(n,fe)}else{const dt=new qt(Jo(a,pd(a,15),c(-3.7),c(-3.4)),new ee({color:14276301,roughness:1}));dt.receiveShadow=!0,n.add(dt)}const p=4,g=1,m=r.roofT,_=1.5*a+g*Rn,f=(dt,Pt=1/0)=>{const H=Math.max(-p,dt),it=_/2,Mt=a/2+g*(Rn-1);return H<Mt?[[H,H],[a+g,H],[a+g,Mt],[it,it]]:[[H,H],[_-H,H],[it,it]]},x=dt=>(Pt,H)=>d(Pt,H)+dt,w=(dt,Pt,H,it)=>{for(const Mt of[dt,cp(dt)])r.add(new qt(Jo(a,Mt,x(Pt),x(H)),it))},v=r.felt(1,1);w(f(-p),.2,.2+m,v),w(f(-p),.2+m,.3+m,v),w(f(32),.3+m,.39+m,v);const E=19.7*Rn,A=(_+E)/2;w([[-p,-p],[-p+E,-p],...A>a+g?[[a+g,a+g-E],[a+g,_-a-g]]:[[A,A-E]],[_/2,_/2]],.39+m,.48+m,v),w([[-p-.35,-p-.35],[a+g,-p-.35],[a+g,-p],[-p,-p]],m+.3-3.7,m+.3,v);for(const dt of[[[.8,.8],[a-.8,.8],[a-.8,a/2],[.75*a-.8,.75*a-.8]]])for(const Pt of[dt,cp(dt)])r.add(new qt(Jo(a,Pt,x(-.5),x(-.4)),r.lining),!1);const T=[];for(let dt=0;dt<a;dt+=6)for(const Pt of[1,0])T.push(Pt?mr(a,dt,-p-.4,e-l*p+m-1.5):mr(a,-p-.4,dt,e-l*p+m-1.5));const I=new fr(new co(.2,6,4),new ee({color:12172477,roughness:.5,metalness:.4}),T.length);T.forEach((dt,Pt)=>I.setMatrixAt(Pt,new de().makeTranslation(dt))),n.add(I);const M=.8,y=5.3,b=Rn-1,P=.2+m+.7,k=(dt,Pt,H,it,Mt)=>{const ht=r.plank(),Yt=Nl(dt,a),It=(fe,Y,ct)=>[fe,it(fe)+P-(Y?y:0),ct?g+M:g];ht.quad(It(Pt[1],!0,!0),It(H[1],!0,!0),It(H[1],!1,!0),It(Pt[1],!1,!0),!1,void 0,-Mt),ht.quad(It(Pt[0],!0,!1),It(Pt[0],!1,!1),It(H[0],!1,!1),It(H[0],!0,!1),!1,void 0,-Mt),ht.quad(It(Pt[1],!1,!0),It(H[1],!1,!0),It(H[0],!1,!1),It(Pt[0],!1,!1),!1,void 0,-Mt),ht.quad(It(Pt[0],!0,!1),It(H[0],!0,!1),It(H[1],!0,!0),It(Pt[1],!0,!0),!1,void 0,-Mt),ht.quad(It(Pt[0],!0,!1),It(Pt[1],!0,!0),It(Pt[1],!1,!0),It(Pt[0],!1,!1),!0),ht.quad(It(H[0],!0,!1),It(H[0],!1,!1),It(H[1],!1,!0),It(H[1],!0,!0),!0);const Jt=r.add(new qt(ht.geometry(),r.join));Jt.applyMatrix4(new de().makeBasis(Yt.u,Jl,Yt.n)),Jt.position.copy(Yt.o)},C=a/2,z=a/Rn,V=[g*b,(g+M)*b],Z=V.map(dt=>-dt),W=p+1.4,nt=l/Rn;k("left",[-W,-W],[C+V[0],C+V[1]],dt=>e+l*dt,l),k("right",Z,[C+W,C+W],dt=>e+l*(C-dt),-l),k("front",Z,[z/2-.02,z/2-.02],dt=>e+l*C+nt*dt,nt),k("front",[z/2+.02,z/2+.02],[z+V[0],z+V[1]],dt=>e+l*C+nt*(z-dt),-nt);const bt=Nl("front",a);r.add(new qt(r.diamond(5,3),r.join)).position.copy(bt.o).addScaledVector(bt.u,z/2).addScaledVector(bt.n,g+M).setY(i-.9)}const ke=1/25.4,Kr=.75,gb=3,dp=4,Qm=1.5,ze=1.2,hp=68.5,Zr=.5,Pi=new N(0,1,0);function _b(){Ql.clear(),tc.clear()}const vb=()=>[...[...Ql.values()].map(n=>n.tex),...tc.values(),...yh.values(),...[aa,Rs].filter(n=>!!n)],wb=[[/anthracite/i,4211535],[/battleship/i,5070701],[/black/i,2171172],[/forest/i,5465183],[/french/i,12370849],[/gardenia|cream/i,16775651],[/light grey|light gray/i,10596287],[/sage/i,8295578],[/green/i,5465183],[/grey|gray/i,9080207]],up=[[/silver birch/i,12892332],[/walnut/i,9069110],[/granite/i,4080199],[/oak/i,8748403],[/stone/i,8226188]],xb=[[/silver birch/i,11049870],[/walnut/i,7294506],[/granite/i,3093303],[/oak/i,7235422],[/stone/i,6581363]],fp={Anthracite:3685954,White:15921645,Black:1513498},yb=11893066,wl={Anthracite:2500651,White:15658214,Black:1382170},Mb=14268810,bb=12748122;function Sb(n){const t=n.treatment??"";if(Lh(n)){for(const[e,i]of up)if(e.test(`${t} ${n.cladding}`))return{colour:i,painted:!0};return{colour:up[4][1],painted:!0}}for(const[e,i]of wb)if(e.test(t))return{colour:i,painted:!0};return tg(n)?{colour:yb,painted:!1}:/golden|complete/i.test(t)?{colour:bb,painted:!1}:{colour:Mb,painted:!1}}function Eb(n){const t=uc(n).toLowerCase();return t.includes("green")?5661775:t.includes("epdm")?2500650:3882303}const tg=n=>/cedar/i.test(n.cladding??"");function Tb(n){const t=n.cladding??"";return Lh(n)?"composite":tg(n)?"cedar":/weather|feather/i.test(t)?"weatherboard":/super|loglap/i.test(t)?"loglap":/heavy/i.test(t)?"tg":"shiplap"}const bc={shiplap:4.5,weatherboard:4.5,tg:4.5,loglap:4.5,composite:150*ke,cedar:3.5},Ji=.5,pp={weatherboard:[38,19],shiplap:[31,12],tg:[34,15],loglap:[62,22]};function zr(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Eo=n=>`#${n.getHexString()}`,Ql=new Map;function wi(n,t,e,i=!1){const s=[n,t,e,i].join("|");let o=Ql.get(s);o||Ql.set(s,o=Cb(n,t,e,i));const r=o.tex.clone();return r.version++,{...o,tex:r}}function eg(n,t,e,i){const s=new ce(i),o=a=>Math.min(255,Math.round(a*255*Ul)),r={r:0,g:0,b:0};s.getRGB(r,Ve),n.globalCompositeOperation="multiply",n.fillStyle=`rgb(${o(r.r)},${o(r.g)},${o(r.b)})`,n.fillRect(0,0,t,e),n.globalCompositeOperation="source-over"}const ng=`rgb(${Math.round(255/Ul)},${Math.round(255/Ul)},${Math.round(255/Ul)})`,ig=n=>n==="cedar"?.85:1;function Ab(n,t,e,i){const s=_h,o=2048,r=77,a=s*r,l=document.createElement("canvas");l.width=o,l.height=a;const c=l.getContext("2d"),d=zr(t.length*131+(i?991:0));c.fillStyle=ng,c.fillRect(0,0,o,a),c.globalAlpha=ig(t);for(let u=0;u<s;u++){const p=(u*7+3)%s,g=Math.round(d()*o),m=d()>.5;c.save(),m?(c.translate(o,u*r),c.scale(-1,1)):c.translate(0,u*r);for(const _ of[g-o,g])c.drawImage(ho,0,p*rp+(rp-r)/2,o,r,_,0,o,r);c.restore()}if(c.globalAlpha=1,t==="cedar")for(let u=0;u<s;u++){const p=d();c.fillStyle=p>.5?`rgba(70,32,14,${(p-.5)*.55})`:`rgba(255,226,190,${(.5-p)*.34})`,c.fillRect(0,u*r,o,r)}eg(c,o,a,n);for(let u=0;u<s;u++)fu(c,t,e,u*r,r,o);const h=new hi(l);return h.wrapS=h.wrapT=di,h.colorSpace=Ve,h.anisotropy=8,i&&(h.rotation=Math.PI/2,h.center.set(0,0)),{tex:h,tileW:vh,tileH:s*bc[t]}}function fu(n,t,e,i,s,o){let r;if(t==="weatherboard")r=n.createLinearGradient(0,i,0,i+s),r.addColorStop(0,"rgba(0,0,0,0.38)"),r.addColorStop(.14,"rgba(0,0,0,0.16)"),r.addColorStop(.5,"rgba(0,0,0,0.02)"),r.addColorStop(.95,"rgba(255,255,255,0.12)"),r.addColorStop(1,"rgba(255,255,255,0.06)"),n.fillStyle=r,n.fillRect(0,i,o,s),n.fillStyle="rgba(0,0,0,0.5)",n.fillRect(0,i+s-3,o,3);else if(t==="shiplap"){const a=s*.2;r=n.createLinearGradient(0,i,0,i+a),r.addColorStop(0,"rgba(0,0,0,0.34)"),r.addColorStop(.55,"rgba(0,0,0,0.12)"),r.addColorStop(1,"rgba(255,255,255,0.07)"),n.fillStyle=r,n.fillRect(0,i,o,a),n.fillStyle="rgba(0,0,0,0.34)",n.fillRect(0,i+s-3,o,2),n.fillStyle="rgba(255,255,255,0.14)",n.fillRect(0,i+s-1,o,1)}else if(t==="loglap"){r=n.createLinearGradient(0,i,0,i+s);const a=[[0,.62],[.035,.4],[.1,.14],[.2,.02],[.8,.02],[.9,.12],[.965,.36],[1,.62]];for(const[l,c]of a)r.addColorStop(l,`rgba(0,0,0,${e?c*.72:c})`);n.fillStyle=r,n.fillRect(0,i,o,s)}else n.fillStyle="rgba(255,255,255,0.10)",n.fillRect(0,i+s-6,o,2),n.fillStyle="rgba(0,0,0,0.42)",n.fillRect(0,i+s-4,o,3),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,i+s-1,o,1),n.fillRect(0,i,o,2)}function Rb(n,t,e){const r=document.createElement("canvas");r.width=16,r.height=8*77;const a=r.getContext("2d");a.fillStyle=Eo(new ce(n)),a.fillRect(0,0,16,8*77);for(let c=0;c<8;c++)fu(a,t,!0,c*77,77,16);const l=new hi(r);return l.wrapS=l.wrapT=di,l.colorSpace=Ve,l.anisotropy=8,e&&(l.rotation=Math.PI/2,l.center.set(0,0)),{tex:l,tileW:60,tileH:8*bc[t]}}function Cb(n,t,e,i){if(e&&t!=="composite")return Rb(n,t,i);if(ho&&t!=="composite")return Ab(n,t,e,i);const s=10,o=1024,r=o/s,a=document.createElement("canvas");a.width=a.height=o;const l=a.getContext("2d"),c=zr(n^(e?77:3)^(i?991:0)^t.length*131),d=new ce(n),h=e?.05:.11;for(let m=0;m<s;m++){const _=Math.round(m*r),f=1+(c()-.5)*(e?.05:t==="cedar"?.34:.14),x=(c()-.5)*(e?0:.035),w=d.clone().multiplyScalar(f);w.r=Math.min(1,w.r+x),w.b=Math.max(0,w.b-x),l.fillStyle=Eo(w),l.fillRect(0,_,o,r+1);for(let v=0;v<46;v++){const E=_+4+c()*(r-8),A=c()*o,T=160+c()*700,I=h*(.3+c()*.9);l.fillStyle=c()>.3?`rgba(60,36,14,${I})`:`rgba(255,244,220,${I*.8})`;const M=c()>.85?2:1;l.fillRect(A,E,T,M),A+T>o&&l.fillRect(A-o,E,T,M)}if(!e&&t!=="cedar"&&c()<.3){const v=40+c()*(o-80),E=_+r*(.3+c()*.4),A=5+c()*7,T=l.createRadialGradient(v,E,0,v,E,A*2.2);T.addColorStop(0,"rgba(70,40,15,0.55)"),T.addColorStop(.45,"rgba(80,48,20,0.25)"),T.addColorStop(1,"rgba(80,48,20,0)"),l.fillStyle=T,l.beginPath(),l.ellipse(v,E,A*2.6,A*1.5,0,0,Math.PI*2),l.fill()}fu(l,t,e,_,r,o)}const u=new hi(a);u.wrapS=u.wrapT=di,u.colorSpace=Ve,u.anisotropy=8;const p=60,g=s*bc[t];return i&&(u.rotation=Math.PI/2,u.center.set(0,0)),{tex:u,tileW:p,tileH:g}}const tc=new Map;function mp(n,t){const e=`${n}|${t}`;let i=tc.get(e);return i||tc.set(e,i=Ib(n,t)),i=i.clone(),i.version++,i}function Ib(n,t){if(t){const c=document.createElement("canvas");c.width=c.height=8;const d=c.getContext("2d");d.fillStyle=Eo(new ce(n)),d.fillRect(0,0,8,8);const h=new hi(c);return h.wrapS=h.wrapT=di,h.colorSpace=Ve,h}if(ho){const c=document.createElement("canvas");c.width=ho.width,c.height=ho.height;const d=c.getContext("2d");d.fillStyle=ng,d.fillRect(0,0,c.width,c.height),d.globalAlpha=ig(null),d.drawImage(ho,0,0),d.globalAlpha=1,eg(d,c.width,c.height,n);const h=new hi(c);return h.wrapS=h.wrapT=di,h.colorSpace=Ve,h.anisotropy=8,h}const e=1024,i=document.createElement("canvas");i.width=e,i.height=e/2;const s=i.getContext("2d"),o=zr(n^4242),r=i.height,a=t?.035:.12;s.fillStyle=Eo(new ce(n)),s.fillRect(0,0,e,r);for(let c=0;c<26&&!t;c++)s.fillStyle=o()>.5?`rgba(120,66,20,${.05*o()})`:`rgba(255,236,200,${.08*o()})`,s.fillRect(0,o()*r,e,8+o()*40);for(let c=0;c<900;c++){const d=o()*r,h=o()*e,u=120+o()*640,p=a*(.25+o());s.fillStyle=o()>.32?`rgba(88,46,14,${p})`:`rgba(255,240,212,${p*.8})`,s.fillRect(h,d,u,o()>.9?2:1),h+u>e&&s.fillRect(h-e,d,u,1)}if(!t)for(let c=0;c<7;c++){const d=o()*e,h=o()*r,u=5+o()*5,p=s.createRadialGradient(d,h,0,d,h,u*2);p.addColorStop(0,"rgba(84,42,12,0.6)"),p.addColorStop(.5,"rgba(96,52,18,0.26)"),p.addColorStop(1,"rgba(96,52,18,0)"),s.fillStyle=p,s.beginPath(),s.ellipse(d,h,u*2.4,u*1.4,0,0,Math.PI*2),s.fill()}const l=new hi(i);return l.wrapS=l.wrapT=di,l.colorSpace=Ve,l.anisotropy=8,l}let aa=null;function Lb(){if(!aa){const t=document.createElement("canvas");t.width=4,t.height=128;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(112,126,134,0.5)"),i.addColorStop(.35,"rgba(58,66,70,0.44)"),i.addColorStop(1,"rgba(26,28,28,0.42)"),e.fillStyle=i,e.fillRect(0,0,4,128),aa=new hi(t),aa.colorSpace=Ve}const n=aa.clone();return n.version++,n}let gd=null;function gp(){if(!gd){const e=document.createElement("canvas");e.width=e.height=128;const i=e.getContext("2d"),s=i.createImageData(128,128);for(let o=0;o<128;o++)for(let r=0;r<128;r++){const a=(o+.5)/128,l=.06+.42*Math.pow(a,.62),c=Math.abs((r+.5)/128-.5)/l,d=Math.pow(Math.max(0,1-c*c),1.25)*Math.pow(1-a,1.5)*(.85+.15*Math.max(0,1-a*6)),h=(o*128+r)*4;s.data[h]=s.data[h+1]=s.data[h+2]=255*Math.min(1,d),s.data[h+3]=255}i.putImageData(s,0,0),gd=new hi(e)}const n=gd.clone();return n.version++,n}let Rs=null;function _d(){if(!Rs){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),s=zr(909),o=512/4;for(let r=0;r<4;r++){const a=new ce(10259047).multiplyScalar(.94+s()*.12);i.fillStyle=Eo(a),i.fillRect(0,r*o,512,o);for(let l=0;l<90;l++)i.fillStyle=`rgba(${s()>.5?"60,48,28":"240,226,196"},${.03+s()*.07})`,i.fillRect(s()*512,r*o+s()*o,60+s()*260,1);for(let l=9;l<o-8;l+=9)i.fillStyle="rgba(38,28,14,0.3)",i.fillRect(0,r*o+l,512,3),i.fillStyle="rgba(255,246,222,0.13)",i.fillRect(0,r*o+l+3,512,2);i.fillStyle="rgba(22,16,8,0.8)",i.fillRect(0,r*o+o-5,512,5)}Rs=new hi(e),Rs.wrapS=Rs.wrapT=di,Rs.colorSpace=Ve,Rs.anisotropy=8}const n=Rs.clone();return n.version++,n}function Pb(n){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),s=zr(n),o=512/4;for(let a=0;a<4;a++)for(let l=0;l<2;l++){const c=(a*.37+l*.5)%1*512,d=Eo(new ce(n).multiplyScalar(.93+s()*.14));for(const h of[c,c-512])i.fillStyle=d,i.fillRect(h,a*o,512/2,o);for(let h=0;h<60;h++){const u=a*o+s()*o,p=60+s()*180,g=c+s()*(512/2-p);i.fillStyle=`rgba(${s()>.4?"60,42,26":"255,246,226"},${.03+s()*.06})`;for(const m of[g,g-512])i.fillRect(m,u,p,1+s())}i.fillStyle="rgba(40,28,18,0.35)";for(const h of[c,c-512])i.fillRect(h,a*o,1.5,o);i.fillRect(0,a*o,512,1.5)}const r=new hi(e);return r.wrapS=r.wrapT=di,r.colorSpace=Ve,r.anisotropy=8,r}const yh=new Map;function Db(n){let t=yh.get(n);return t||yh.set(n,t=kb(n)),t}function kb(n){const e=document.createElement("canvas");e.width=e.height=256;const i=e.getContext("2d"),s=zr(n);i.fillStyle=Eo(new ce(n)),i.fillRect(0,0,256,256);for(let r=0;r<5200;r++)i.fillStyle=s()>.5?`rgba(255,255,255,${.03+s()*.07})`:`rgba(0,0,0,${.04+s()*.1})`,i.fillRect(s()*256,s()*256,1+s(),1+s());const o=new hi(e);return o.wrapS=o.wrapT=di,o.colorSpace=Ve,o}function jn(n,t,e,i,s,o){if(fi(n)){const r=ka(n),a=Jm(r,s,o);return t==="left"?s+a*e:t==="right"?s+a*(i-e):t==="front"?o-Math.abs(e-i/2)*(a/Math.SQRT2):s}if(He(n)){if(t==="front")return o;if(t==="back")return s;const r=e/i;return t==="left"?s+r*(o-s):o-r*(o-s)}return t==="left"||t==="right"?s:e<=i/2?s+e/(i/2)*(o-s):s+(i-e)/(i/2)*(o-s)}const sg=(n,t)=>!He(n)&&(t==="front"||t==="back"&&!fi(n));function og(n,t,e,i,s){const o=jn(n,t,0,e,i,s);return sg(n,t)?[{u0:0,u1:e/2,h0:o,h1:s},{u0:e/2,u1:e,h0:s,h1:o}]:[{u0:0,u1:e,h0:jn(n,t,0,e,i,s),h1:jn(n,t,e,e,i,s)}]}function Ub(n,t,e,i,s,o=0){const r=new yc,a=o,l=e-o,c=d=>jn(n,t,d,e,i,s);return r.moveTo(a,0),r.lineTo(l,0),r.lineTo(l,c(l)),sg(n,t)&&r.lineTo(e/2,s),r.lineTo(a,c(a)),r.lineTo(a,0),r}function Ol(n,t=!1,e=null){if(e){const s=Zr+Qg(e);return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:s,v1:s+n.heightIn}}if(t&&(n.kind==="door"||hc(n))){const s=Zr+(n.sillIn??0);return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:s,v1:n.heightIn+s}}if(n.kind==="door")return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:Zr,v1:Math.min(n.heightIn,hp)+Zr};const i=hp+Zr;return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:i-n.heightIn,v1:i}}function _p(n,t,e){const i={front:{o:new N(-t/2,0,e/2),u:new N(1,0,0),n:new N(0,0,1)},back:{o:new N(t/2,0,-e/2),u:new N(-1,0,0),n:new N(0,0,-1)},left:{o:new N(-t/2,0,-e/2),u:new N(0,0,1),n:new N(-1,0,0)},right:{o:new N(t/2,0,e/2),u:new N(0,0,-1),n:new N(1,0,0)}}[n],s=new de().makeBasis(i.u,Pi,i.n.clone().negate());return s.setPosition(i.o),{...i,m:s}}function Nb(n,t="lbl"){const e=document.createElement("div");return e.className=t,e.textContent=n,new k1(e)}function Ob(n,t,e=0){var B,kt,J,ot,Ht,Bt,ue,Be;const i=[],s=new oi,o=[],r=fi(n),a=r?ka(n):0,l=pb(a),c=rn(n)||r?0:Qm,d=r?l.width:n.walls.front.frameLengthIn+(He(n)?c*2:0),h=r?l.depth:n.walls.left.frameLengthIn+(He(n)?0:c*2),u=(n.eavesMm??1880)*ke,p=(n.ridgeMm??2184)*ke,g=Tb(n),m=g==="tg"||g==="loglap",{colour:_,painted:f}=Sb(n),x=new ce(_),w=q=>x.clone().multiplyScalar(q),v=f?.7:.86,E=wi(_,g,f,((B=n.studio)==null?void 0:B.boards)==="vertical");E.tex.repeat.set(1/E.tileW,1/E.tileH);const A=g==="loglap",T=A?new ee({color:w(.42),roughness:1}):new ee({map:E.tex,roughness:v}),I=new ee({map:E.tex,roughness:v}),M=new ee({color:w(.72),roughness:.95}),y=new ee({color:2893859,roughness:1}),b=new ee({color:13225168,roughness:.38,metalness:.55}),P=new ee({color:fp[fo(n)],roughness:.45,side:fs}),k=new ee({color:fp.White,roughness:.45,side:On}),C=rn(n),z=!!n.summer,V=(q,gt,vt,mt)=>{const lt=Ol(q,C,z?Md(q,n):null);if(lt.u0+=mt,lt.u1+=mt,C||z||q.kind==="door")return lt;const zt=Math.max(0,lt.v1-(Math.min(jn(n,gt,lt.u0,vt,u,p),jn(n,gt,lt.u1,vt,u,p))-1.2));return{...lt,v0:lt.v0-zt,v1:lt.v1-zt}},Z=A?Ji+.1:.12,W=z?t0(n):Z,nt=(kt=n.summer)!=null&&kt.verandahFt?n.summer.verandahFt*12:0,bt=C?-1.1-45*ke:-3.5,Ct=uu(n),dt=Ct?cb(bt):-3.7,Pt=mp(w(f?1:1.03).getHex(),f),H=new ee({map:Pt,roughness:f?.62:.74,side:xn}),it=new ee({color:1776153,roughness:.48,metalness:.35}),Mt=new ee({map:Lb(),transparent:!0,depthWrite:!1,roughness:1,envMapIntensity:.2,side:xn}),ht=wi(13081187,"tg",!1);ht.tex.repeat.set(1/ht.tileW,1/ht.tileH);const Yt=!rn(n)||!!n.studio.pack&&n.studio.pack!=="ultimate",It=wi(13081187,"tg",!1,((J=n.studio)==null?void 0:J.boards)==="vertical");It.tex.repeat.set(1/It.tileW,1/It.tileH);const Jt=Yt?new ee({map:It.tex,color:11577500,roughness:.95,side:xn}):null,fe=Yt?new ee({map:ht.tex,color:11577500,roughness:.95,side:xn}):new ee({color:n.studio.pack?14210509:12170926,roughness:1,side:xn}),Y=g==="composite",ct=((ot=xb.find(([q])=>q.test(`${n.treatment??""} ${n.cladding??""}`)))==null?void 0:ot[1])??6581363,D=new ee({color:Y?ct:w(g==="cedar"?.9:1),roughness:v}),Ft=50*ke,at=A?Ji+.08:14*ke,Gt=A?100*ke:50*ke,St=A?19*ke:14*ke,Kt=[],Nt={},L=!!((Ht=n.studio)!=null&&Ht.pack),R=110*ke,$=(q,gt=!0)=>(q.castShadow=gt,q.receiveShadow=!0,s.add(q),q),tt=r?Zm:se;for(const q of tt){let gt=function(X){const j=zt(X),Tt=j.u1-j.u0,pt=j.v1-j.v0;j.u0+Tt/2,j.v0+pt/2;const Q=vt.openings.filter(ge=>ge!==X).map(zt),At=(ge,Me,_e)=>{const Te=Math.min(1e9,...ge.filter(ti=>ti>-.01));return Te<Me?Te<_e?Te/2:1.5:Me<3?Me:1.5},te=ge=>Math.min(1e9,...S.map(ge).filter(Me=>Me>-.01)),le=mt?pp[g][0]*ke:0,re=ge=>({left:Math.min(At(Q.map(Me=>j.u0-Me.u1),j.u0-le,ge),te(Me=>j.u0-Me[1])),right:Math.min(At(Q.map(Me=>Me.u0-j.u1),lt-j.u1-le,ge),te(Me=>Me[0]-j.u1))}),ae=ge=>{const Me=A?Ji-.1:0;for(const[_e,Te]of[[ge.dark,y],[ge.timber,H],[ge.glass,Mt],[ge.iron,it],[ge.stud,b]])_e.empty||Rt(_e.geometry(),Te,Me)},Lt=11+se.indexOf(q)*977+vt.openings.indexOf(X)*131,vn=!!t&&X.id===t,Ie=z?Md(X,n):null;if(Ie){const ge=fd(Lt),Me=re(5.2);X.kind==="door"?j1(ge,Ie,j,X.hinges,Me):K1(ge,Ie,j,!!X.opening,Me,vn),ae(ge);return}if(C){const ge=(Te,ti)=>Math.max(.3,Math.min(Ft,ti-Gt,...Te.filter(Je=>Je>=0).map(Je=>Je/2))),Me=X.corner==="L"?0:ge(Q.map(Te=>j.u0-Te.u1),j.u0),_e=X.corner==="R"?0:ge(Q.map(Te=>Te.u0-j.u1),lt-j.u1);{const Te=new wn(90+pe*7+vt.openings.indexOf(X));Te.mitred(j.u0,j.u1,j.v0,j.v1,Me,_e,X.sillIn?Ft:0,Ft,0,at),Rt(Te.geometry(),Y?D:H)}if(Y){for(const Te of hd(j.v0+6,j.v1-4))Me>1&&Qt(j.u0-Me/2,Te,at),_e>1&&Qt(j.u1+_e/2,Te,at);for(const Te of hd(j.u0+4,j.u1-4))Qt(Te,j.v1+Ft/2,at),X.sillIn&&Qt(Te,j.v0-Ft/2,at)}}if(hc(X)){const ge=fd();sb(ge,j,{door:X.kind==="door",opening:!!X.opening,transomIn:X.transomIn,casement:X.casement,topHung:X.topHung,midrailIn:X.midrailIn,hinge:X.hinges==="L"?1:-1,glass:X.glass,leaded:X.leaded,corner:X.corner,lightIn:X.lightIn},vn).forEach(Me=>{const _e=new oi,Te=new oi;_e.add(Te),_e.applyMatrix4(new de().makeBasis(_t.u,Pi,_t.n)),_e.position.copy(_t.o).addScaledVector(_t.u,Me.u);for(const[Je,mi]of[[Me.timber,P],[Me.glass,Mt],[Me.dark,y],[Me.stud,fo(n)==="White"?P:b]])if(!Je.empty){const ei=new qt(Je.geometry(),mi);ei.castShadow=mi!==Mt,ei.receiveShadow=!0,Te.add(ei)}{const Je=new qt(Me.timber.geometry(),k);Je.receiveShadow=!0,Te.add(Je)}const ti=-Me.deg*Math.PI/180;Te.rotation.y=ti*e,i.push({leaf:Te,turn:ti}),s.add(_e)});for(const[Me,_e]of[[ge.timber,P],[ge.glass,Mt],[ge.dark,y],[ge.stud,fo(n)==="White"?P:b]])Me.empty||Rt(Me.geometry(),_e);Rt(ge.timber.geometry(),k);return}const bn=fd(Lt),Ii=re(3.2);X.kind==="door"?ib(bn,j,{pair:Tt>40,hinges:X.hinges,strips:!C,stable:/stable/i.test(`${X.type} ${X.label}`),ironwork:A||/sd/i.test(X.type??"")?"band":g==="tg"?"tee15":"tee9"},Ii):m||X.panes||X.opening?tb(bn,j,X.panes??1,!!X.opening,Ii,vn):J1(bn,j,Ii),ae(bn)};const vt=n.walls[q]??{frameLengthIn:a,openings:[]},mt=(q==="front"||q==="back")===He(n)?c:0,lt=vt.frameLengthIn+mt*2,zt=X=>V(X,q,lt,mt),Et=X=>{const j=Ub(n,q,lt,u,p,X);for(const Tt of vt.openings){const pt=zt(Tt),Q=new uh;Tt.corner&&(pt.u0=Math.max(X+.03,pt.u0),pt.u1=Math.min(lt-X-.03,pt.u1)),Q.moveTo(pt.u0,pt.v0),Q.lineTo(pt.u1,pt.v0),Q.lineTo(pt.u1,pt.v1),Q.lineTo(pt.u0,pt.v1),Q.lineTo(pt.u0,pt.v0),j.holes.push(Q)}return j},Wt=Et(0),he=new pa(Wt,{depth:Kr,bevelEnabled:!1}),pe=tt.indexOf(q),Le=X=>{var Tt;const j=X.clone();if(X.map){j.map=X.map.clone(),j.map.version++;const pt=((Tt=n.studio)==null?void 0:Tt.boards)==="vertical",Q=pe*.29,At=pe*5/16;j.map.offset.set(pt?At:Q,pt?Q:At)}return j},Re=new qt(he,[Le(T),M]),_t=r?Nl(q,a):_p(q,d,h);Nt[q]={o:_t.o.clone().addScaledVector(_t.u,mt),u:_t.u.clone(),n:_t.n.clone()},Re.applyMatrix4(_t.m),$(Re);const ft=new qt(L?new pa(Et(Kr+.1),{depth:R-Kr,bevelEnabled:!1}):new su(Wt),Jt??fe);ft.applyMatrix4(new de().makeTranslation(0,0,Kr+.05)),ft.applyMatrix4(_t.m),$(ft);const xt=(X,j,Tt,pt,Q,At,te,le=!0)=>{const re=new qt(new xe(X,j,Tt),pt);return re.applyMatrix4(new de().makeBasis(_t.u,Pi,_t.n)),re.position.copy(_t.o).addScaledVector(_t.u,Q).addScaledVector(Pi,At).addScaledVector(_t.n,te),$(re,le)},Rt=(X,j,Tt=0)=>{const pt=new qt(X,j);return pt.applyMatrix4(new de().makeBasis(_t.u,Pi,_t.n)),pt.position.copy(_t.o).addScaledVector(_t.n,Tt),$(pt,j!==Mt)},Qt=(X,j,Tt)=>Kt.push(_t.o.clone().addScaledVector(_t.u,X).addScaledVector(Pi,j).addScaledVector(_t.n,Tt));A&&Rt(V1(lt,og(n,q,lt,u,p),vt.openings.map(X=>zt(X)),bc.loglap,Ji,{w:1,h:1}),Le(I));const oe=q==="front"||q==="back";for(const X of[0,1]){const j=jn(n,q,X*lt,lt,u,p),Tt=pt=>X?lt-pt:pt;if(C){const pt=oe?St:0,Q=Gt-(oe?0:St),At=new wn(60+pe*7+X),te=X?lt-Q+pt:-pt,le=vt.openings.find(Lt=>Lt.corner===(X?"R":"L")),re=le&&zt(le),ae=re?[[0,re.v0],[re.v1,j]]:[[0,j]];for(const[Lt,vn]of ae)At.board(te,te+Q,Lt,vn,0,St,!0);if(Rt(At.geometry(),Y?D:H),Y)for(const Lt of hd(7,j-9))(!re||Lt<re.v0-1||Lt>re.v1+1)&&Qt(Tt(Gt*.42),Lt,St)}else if(r&&q==="front"){const pt=new wn(60+pe*7+X),Q=2,At=(A?Ji:0)+.6;pt.board(X?lt-Q:-.2,X?lt+.2:Q,0,j-.1,-.2,At,!0),Rt(pt.geometry(),H)}else if(r?q==="back"||q==="back2":oe===He(n)){const[pt,Q]=pp[g].map(le=>le*ke),At=A?Ji+.05:.1,te=new wn(60+pe*7+X);te.board(X?lt-pt:-At,X?lt+At:pt,0,j,-Q,At,!0),Rt(te.geometry(),H),xt(.12,j,.06,M,Tt(pt+.05),j/2,(A?Ji*.6:0)+.03,!1)}}const S=(r?[]:Jg(n,q)).map(X=>[mt+X-El.w/2,mt+X+El.w/2]);S.forEach(([X,j],Tt)=>{const pt=new wn(90+pe*7+Tt),Q=Math.min(jn(n,q,X,lt,u,p),jn(n,q,j,lt,u,p));pt.board(X,j,0,Q,0,El.d+(A?Ji:0),!0),Rt(pt.geometry(),H)}),vt.openings.forEach((X,j)=>{const Tt=s.children.length;gt(X);for(let pt=Tt;pt<s.children.length;pt++)s.children[pt].userData.opening={wall:q,idx:j}});const O=r?{front:"Front",left:"Left",right:"Right",back:"Back right",back2:"Back left"}[q]:He(n)?{front:"Front · high side",back:"Back · low side",left:"Left end",right:"Right end"}[q]:q[0].toUpperCase()+q.slice(1),G=15+(q==="front"?nt:0),F=new er({color:5989458}),U=new oi,K=(X,j,Tt,pt)=>{const Q=new qt(new xe(X,.12,j),F);Q.position.set(Tt,0,pt),U.add(Q)};K(lt,.7,0,0),K(.7,9,-lt/2,0),K(.7,9,lt/2,0),U.applyMatrix4(new de().makeBasis(_t.u,Pi,_t.n)),U.position.copy(_t.o).addScaledVector(_t.u,lt/2).addScaledVector(_t.n,G).setY(dt+.4),U.userData.normal=_t.n.clone(),s.add(U);const rt=Nb(`${O} · ${In(n,q==="back2"?"back":q)}${(Bt=n.studio)!=null&&Bt.onSite&&(q==="front"||q==="back")?` · ${n.studio.onSite}`:""}`);rt.position.copy(_t.o).addScaledVector(_t.u,lt/2).addScaledVector(_t.n,G+9).setY(dt+.4),rt.userData.normal=_t.n.clone(),s.add(rt)}if(Kt.length){const q=new fr(new co(.14,8,6),new ee({color:new ce(ct).multiplyScalar(.6),roughness:.6}),Kt.length);Kt.forEach((gt,vt)=>q.setMatrixAt(vt,new de().makeTranslation(gt))),s.add(q)}Ct&&!r&&ub(s,d,h+nt,nt/2,bt,bt+(C?1.6:2),_d);const ut=new ee({color:8219216,roughness:1}),et=new ee({color:w(.7),roughness:1});r||($(new qt(new xe(d+.6,1.1,h+.6),et)).position.y=-.55);const jt=Xl[((ue=n.studio)==null?void 0:ue.floor)??""],Dt=jt?(()=>{const q=Pb(jt);return q.repeat.set(d/48,h/32),new ee({map:q,roughness:.75})})():(()=>{const q=wi(13081187,"tg",!1,!0);return q.tex.repeat.set(h/q.tileW,d/q.tileH),new ee({map:q.tex,color:12893360,roughness:.95})})();if(r||($(new qt(new xe(d-1.6,.06,h-1.6),Dt),!1).position.y=.04),!r){const q=z?2.4:.4,gt=d/2-.85,vt=h/2-.85,mt=[],lt=[],zt=Wt=>{for(const he of[0,1,2,0,2,3])mt.push(...Wt[he]),lt.push(Wt[he][0],Wt[he][2])};if(He(n))zt([[-gt,u-q,-vt],[gt,u-q,-vt],[gt,p-q,vt],[-gt,p-q,vt]]);else for(const Wt of[-1,1])zt([[0,p-q,-vt],[0,p-q,vt],[Wt*gt,u-q,vt],[Wt*gt,u-q,-vt]]);const Et=new _n;Et.setAttribute("position",new Ae(mt,3)),Et.setAttribute("uv",new Ae(lt,2)),Et.computeVertexNormals(),o.push($(new qt(Et,fe),!1))}if(C&&Ue(),C){const q=new ee({color:9077848,roughness:.95}),gt=45*ke,vt=45*ke,mt=-1.1-gt/2,lt=[];for(let zt=0;zt<h-vt-.5;zt+=12)lt.push(zt);lt.push(h-vt);for(const zt of lt)$(new qt(new xe(d-vt*2,gt,vt),q)).position.set(0,mt,-h/2+vt/2+zt);for(const zt of[-1,1])$(new qt(new xe(vt,gt,h),q)).position.set(zt*(d/2-vt/2),mt,0)}else if(!r){const q=He(n),gt=q?d:h,vt=q?h:d,mt=Math.max(3,Math.round(vt/12)+1);for(let lt=0;lt<mt;lt++){const zt=$(new qt(q?new xe(gt+.2,2.4,1.6):new xe(1.6,2.4,gt+.2),ut)),Et=-vt/2+1+lt*(vt-2)/(mt-1);q?zt.position.set(0,-2.3,Et):zt.position.set(Et,-2.3,0)}}let Vt=400;const ye=(q,gt,vt)=>{const mt=new wn(++Vt),lt=q>=vt,zt=lt?q:vt,Et=lt?vt:q;mt.board(-zt/2,zt/2,-gt/2,gt/2,-Et/2,Et/2),mt.quad([zt/2,-gt/2,-Et/2],[-zt/2,-gt/2,-Et/2],[-zt/2,gt/2,-Et/2],[zt/2,gt/2,-Et/2]);const Wt=new qt(mt.geometry(),H);return lt||(Wt.rotation.y=Math.PI/2),Wt},wt=Db(Eb(n)),$t=(q,gt)=>{const vt=wt.clone();return vt.version++,vt.repeat.set(q/26,gt/26),new ee({map:vt,roughness:.97})},ie=.4,ne=125*ke;if(r)mb(s,n,u,p,bt,Ct,{add:$,felt:$t,join:H,lining:fe,bearer:ut,edge:et,boards:(()=>{const q=wi(13081187,"tg",!1,!0);return q.tex.repeat.set(1/q.tileW,1/q.tileH),new ee({map:q.tex,color:12893360,roughness:.95})})(),plank:()=>new wn(++Vt),diamond:Se,deck:_d,roofT:ze});else if(He(n)&&C){const q={front:24,back:4,left:0,right:0,...((Be=n.studio)==null?void 0:Be.overhangIn)??{}},gt=p-u,vt=h,mt=Math.atan2(gt,vt),lt=Math.cos(mt),zt=190*ke,Et=Math.sqrt(gt*gt+vt*vt)+(q.front+q.back)/lt,Wt=d+q.left+q.right,he=new ee({color:2434858,roughness:.82}),pe=lr(n),Le=new ee({color:w(f?.95:.8),roughness:v}),Re=pe==="Match cladding"?Le:new ee({color:wl[pe],roughness:.55}),_t=new oi;_t.add(new qt(new xe(Wt,ze,Et),he));const ft=Q=>{const At=wi(_,"tg",!1);return At.tex.repeat.set(Q/At.tileW,.25),At.tex.offset.y=Q%7/8,new ee({map:At.tex,roughness:v})},xt=(Q,At,te,le)=>{const re=new qt(new xe(Q,zt,At),g==="cedar"&&pe==="Match cladding"?ft(Math.max(Q,At)):Re);re.position.set(te,-zt/2+ze/2+.4,le),_t.add(re)};xt(Wt+1.6,.8,0,Et/2+.4),xt(Wt+1.6,.8,0,-Et/2-.4),xt(.8,Et+1.6,-Wt/2-.4,0),xt(.8,Et+1.6,Wt/2+.4,0);const Rt=ze/2+.4-zt;if(Y&&pe!=="Match cladding"){const Q=ze/2+.4-zt/2,At=[];for(const re of[-1,1])for(const ae of[-1,1]){const Lt=new qt(new xe(2.4,zt+.1,2.4),Re);Lt.position.set(re*(Wt/2-.3),Q,ae*(Et/2-.3)),_t.add(Lt)}const te=re=>Array.from({length:Math.max(2,Math.round(re/30))},(ae,Lt,vn=Math.max(2,Math.round(re/30)))=>-re/2+7+Lt*(re-14)/(vn-1));for(const re of[-.7,.7]){for(const ae of te(Wt))for(const Lt of[-1,1])At.push(new N(ae,Q+re,Lt*(Et/2+.82)));for(const ae of te(Et))for(const Lt of[-1,1])At.push(new N(Lt*(Wt/2+.82),Q+re,ae))}const le=new fr(new co(.24,10,6),Re,At.length);At.forEach((re,ae)=>le.setMatrixAt(ae,new de().makeTranslation(re))),_t.add(le)}const Qt=new ee({color:Y&&pe!=="Match cladding"?wl[pe]:wl.Anthracite,roughness:.55}),oe=38*ke,S=28*ke,O=-Et/2-.8,G=new qt(new xe(Wt+1.6,oe,S),Qt);G.position.set(0,Rt+oe/2,O-S/2),_t.add(G);const F=new qt(new xe(Wt+1.6,S,32*ke),Qt);F.rotation.x=Math.PI/5,F.position.set(0,Rt+.24,O-S/2-.6),_t.add(F);const U=Y&&pe!=="Match cladding",K=(Q,At,te=!1)=>{const le=wi(_,"tg",f,te);return le.tex.repeat.set((te?At:Q)/le.tileW,(te?Q:At)/le.tileH),new qt(new xe(Q,.7,At),U?Re:new ee({map:le.tex,roughness:v}))},rt=q.front/lt,X=q.back/lt,j=Et-rt-X;for(const[Q,At]of[[q.left,-1],[q.right,1]])if(Q>0){const te=K(Q,j,!0);te.position.set(At*(Wt/2-Q/2),Rt+.35,(X-rt)/2),_t.add(te)}if(rt>0){const Q=K(Wt,rt);Q.position.set(0,Rt+.35,Et/2-rt/2),_t.add(Q)}if(X>0){const Q=K(Wt,X);Q.position.set(0,Rt+.35,-Et/2+X/2),_t.add(Q)}_t.rotation.x=-mt;const Tt=.4,pt=new N((q.right-q.left)/2,(p+u)/2-Tt-Rt/lt,0).add(new N(0,Math.sin(mt),Math.cos(mt)).multiplyScalar((q.front-q.back)/lt/2));_t.position.copy(pt),_t.traverse(Q=>{Q.isMesh&&(Q.castShadow=!0,Q.receiveShadow=!0)}),s.add(_t),o.push(_t)}else if(C)me();else if(He(n)){const q=p-u,gt=h,vt=Math.atan2(q,gt),mt=(W-dp)/2,lt=(gt+W+dp)/Math.cos(vt),zt=d+Z*2,Et=.8,Wt=new oi,he=(xt,Rt,Qt,oe)=>{xt.position.set(Rt,Qt,oe),Wt.add(xt)};he(new qt(new xe(zt,ze,lt),$t(zt,lt)),0,0,0),he(ye(zt+Et*2,ne,Et),0,ze/2+ie-ne/2,lt/2+Et/2);for(const xt of[-1,1])he(ye(Et,ne,lt+1.4),xt*(zt/2+Et/2),ze/2+ie-ne/2,-.7);he(new qt(new xe(zt,3.7,.4),$t(zt,3.7)),0,ze/2-1.8,-lt/2-.2);const pe=zt,Le=lt+.4,Re=-.2;he(new qt(new xe(pe,.1,Le),$t(pe,Le)),0,ze/2+.05,Re),he(new qt(new xe(pe,.1,Le/2),$t(pe,Le/2)),0,ze/2+.14,Re+Le/4),Wt.rotation.x=-vt;const _t=1;if(Wt.position.set(0,(p+u)/2+_t+ze/(2*Math.cos(vt))+Math.tan(vt)*mt,mt),z){const xt=wi(_,"tg",f);xt.tex.repeat.set(zt/xt.tileW,lt/xt.tileH);const Rt=new qt(new xe(zt-.9,.3,lt-.9),new ee({map:xt.tex,roughness:v}));Rt.position.y=-ze/2-.15,Wt.add(Rt);const Qt=W/Math.cos(vt)+.6,oe=wi(_,"tg",f);oe.tex.repeat.set(zt/oe.tileW,Qt/oe.tileH);const S=new qt(new xe(zt,.5,Qt),new ee({map:oe.tex,roughness:v}));S.position.set(0,ze/2-ne+.35,lt/2-Qt/2),Wt.add(S)}const ft=new ee({color:w(.78),roughness:.95});for(const[xt,Rt]of[[h/2-.75,p],[-h/2+.75,u]])$(new qt(new xe(d,_t,1.5),ft)).position.set(0,Rt+_t/2,xt);for(const xt of[-d/2+.75,d/2-.75]){const Rt=$(new qt(new xe(1.5,_t,Math.hypot(q,gt)),ft));Rt.rotation.x=-vt,Rt.position.set(xt,(p+u)/2+_t/2,0)}Wt.traverse(xt=>{xt.isMesh&&(xt.castShadow=!0,xt.receiveShadow=!0)}),s.add(Wt)}else{const q=p-u,gt=d/2,vt=Math.atan2(q,gt),mt=Math.sqrt(q*q+gt*gt)+gb,lt=Z,zt=W,Et=h+lt+zt,Wt=(zt-lt)/2,he=.8,pe=Et,Le=z?wi(_,"tg",f):null;Le&&Le.tex.repeat.set(mt/Le.tileW,Et/Le.tileH);const Re=Le?new ee({map:Le.tex,roughness:v}):null,_t=new ee({color:w(f?.9:.8),roughness:.9}),ft=[];for(const xt of[-1,1]){const Rt=new oi;Rt.add(new qt(new xe(mt,ze,Et),$t(mt,Et)));const Qt=new qt(new xe(.35,3.8,Et),$t(3.8,Et));Qt.position.set(xt*(mt/2+.15),ze/2-1.85,0),Qt.rotation.z=xt*vt,Rt.add(Qt);const oe=Math.cos(vt),S=Math.sin(vt),O=oe*mt+.4,G=p-S*mt+ze/2-1.6;for(let U=-Et/2+3;U<Et/2;U+=6)ft.push(new N(xt*O,G,U+Wt));if(z){const U=new qt(new xe(mt-.6,.5,Et-1),Re);U.position.set(0,-ze/2-.2,0),Rt.add(U);for(const K of[.06,.36,.68,.95]){const rt=new qt(new xe(1.75,1.75,Et-1.6),_t);rt.position.set(xt*mt*(K-.5),-ze/2-1.3,0),Rt.add(rt)}}const F=(U,K,rt)=>{const X=Math.tan(vt)*(ze/2+rt+.1),j=K+X,Tt=new qt(new xe(j,.1,pe),$t(j,pe));Tt.position.set(xt*(-mt/2+U-X+j/2),ze/2+rt,0),Rt.add(Tt)};F(0,mt+.3,.05),F(0,Math.min(19.7,mt*.48),.14),Rt.rotation.z=-xt*vt,Rt.position.set(xt*Math.cos(vt)*(mt/2),p-Math.sin(vt)*(mt/2)+ze/2+.2,Wt),Rt.traverse(U=>{U.isMesh&&(U.castShadow=!0,U.receiveShadow=!0)}),s.add(Rt)}{const xt=Math.tan(vt),Rt=Math.cos(vt)*mt+.4+1,Qt=p+ze/2+.2+(ze/2+ie)/Math.cos(vt),oe=(z?5.3:ne)/Math.cos(vt);for(const S of[1,-1])for(const O of[-1,1]){const G=new wn(++Vt),F=(j,Tt,pt)=>[j,Qt-Math.abs(j)*xt-(Tt?oe:0),pt],[U,K]=O<0?[-Rt,-.02]:[.02,Rt],rt=O<0?U:K;G.quad(F(U,!0,he),F(K,!0,he),F(K,!1,he),F(U,!1,he),!1,void 0,xt*O),G.quad(F(U,!0,0),F(U,!1,0),F(K,!1,0),F(K,!0,0),!1,void 0,xt*O),G.quad(F(U,!1,he),F(K,!1,he),F(K,!1,0),F(U,!1,0),!1,void 0,xt*O),G.quad(F(U,!0,0),F(K,!0,0),F(K,!0,he),F(U,!0,he),!1,void 0,xt*O),G.quad(F(rt,!0,0),F(rt,!0,he),F(rt,!1,he),F(rt,!1,0),!0);const X=$(new qt(G.geometry(),H));X.position.z=S*(Et/2)+Wt,S<0&&(X.rotation.y=Math.PI)}}if(g!=="weatherboard")for(const xt of[1,-1]){const Rt=$(new qt(Se(5.2,2.1),H));Rt.position.set(0,p-1.2,xt*(Et/2+he)+Wt),xt<0&&(Rt.rotation.y=Math.PI)}if(ft.length){const xt=new fr(new co(.2,6,4),new ee({color:12172477,roughness:.5,metalness:.4}),ft.length);ft.forEach((Rt,Qt)=>xt.setMatrixAt(Qt,new de().makeTranslation(Rt))),s.add(xt)}}const Ot=du(n);if(Ot){const q=_p(Ot.wall,d,h),gt=Ot.wall==="front"||Ot.wall==="back"?d:h,vt=Math.min(...n.walls[Ot.wall].openings.filter(_t=>_t.kind==="window").map(_t=>Ol(_t,!1,null).v0),27.7),mt=new wn(5077),lt=.9,zt=.8,Et=vt-.35,Wt=Math.max(3,Math.round((Ot.depth-lt+vl)/(ab+vl))),he=(Ot.depth-lt+vl)/Wt;for(let _t=0;_t<Wt;_t++)mt.board(lt,gt-lt,Et-zt,Et,-lt-_t*he-(he-vl),-lt-_t*he);const pe=Math.max(2,Math.ceil((gt-4)/34)+1);for(let _t=0;_t<pe;_t++){const ft=lt+1+(gt-lt*2-3.8)*_t/(pe-1);mt.board(ft,ft+1.77,Et-zt-1.77,Et-zt,-Ot.depth+.4,-lt),mt.board(ft,ft+1.77,.05,Et-zt-1.77,-Ot.depth+.4,-Ot.depth+2.17,!0)}const Le=mt.geometry(),Re=new qt(Le,new ee({map:mp(11036474,!1),roughness:.85,side:xn}));Re.applyMatrix4(new de().makeBasis(q.u,Pi,q.n)),Re.position.copy(q.o),$(Re)}if(nt){const q=h/2+.2,gt=-.15,vt=n.summer.model!=="Kelmarsh",mt=_d();vt?(mt.rotation=Math.PI/2,mt.repeat.set(nt/40,Math.round(d/4.9)/4)):mt.repeat.set(d/40,Math.round(nt/4.9)/4);const lt=new ee({color:9732703,roughness:.95});$(new qt(new xe(d,1.1,nt),[lt,lt,new ee({map:mt,roughness:.92}),lt,lt,lt])).position.set(0,gt-.55,q+nt/2);for(const[Et,Wt,he,pe]of[[d,1.7,0,nt-.85],[d,1.7,0,nt/2],[1.7,nt,-d/2+.85,nt/2],[1.7,nt,d/2-.85,nt/2]])$(new qt(new xe(Et,2.2,Wt),lt)).position.set(he,gt-2.2,q+pe);{const Wt=(Re,_t,ft,xt,Rt,Qt,oe=!1)=>{const S=new wn;S.board(-ft/2,ft/2,-_t/2,_t/2,-Re/2,Re/2,oe),S.quad([-ft/2,_t/2,-Re/2],[ft/2,_t/2,-Re/2],[ft/2,-_t/2,-Re/2],[-ft/2,-_t/2,-Re/2],oe);const O=new qt(S.geometry(),H);return O.rotation.y=Math.PI/2,O.position.set(xt,Rt,Qt),$(O)},he=(p-u)/h,pe=Re=>p+1+(Re-h/2)*he+(ze-ne+.1)*Math.hypot(1,he),Le=Re=>He(n)?pe(q+nt-2.75/2)+.15:u+(p-u)*(1-Math.abs(Re)/(d/2))-.3;for(const Re of[-1,1]){const _t=Re*(d/2-1.375),ft=q+nt-2.75/2,xt=Le(_t)-gt;Wt(2.75,xt,2.75,_t,gt+xt/2,ft,!0);const Rt=nt-2.75,Qt=q+Rt/2,oe=29;Wt(2.75,1.9,Rt,_t,gt+oe,Qt),Wt(2.75,1.9,Rt,_t,gt+1,Qt);const S=Math.max(1,Math.round(Rt/9)-1);for(let O=0;O<=S;O++)Wt(1.9,oe-2.8,1.9,_t,gt+1.9+(oe-2.8)/2,q+.95+(Rt-1.9)*O/(S+1),!0)}}}function Se(q,gt,vt=.6){const mt=new wn(++Vt),lt=[[0,-q],[gt,0],[0,q],[-gt,0]];mt.quad([...lt[0],vt],[...lt[1],vt],[...lt[2],vt],[...lt[3],vt],!0);for(let zt=0;zt<4;zt++){const Et=(zt+1)%4;mt.quad([...lt[zt],0],[...lt[Et],0],[...lt[Et],vt],[...lt[zt],vt],!0)}return mt.geometry()}function me(){var U;const q={front:24,back:1,left:4,right:4,...((U=n.studio)==null?void 0:U.overhangIn)??{}},gt=190*ke,vt=.4,mt=.8,lt=d/2,zt=(p-u)/lt,Et=Math.cos(Math.atan(zt)),Wt=gt/Et,he=h/2+q.front,pe=-h/2-q.back,Le=he-pe,Re=(he+pe)/2,_t=lt+q.left,ft=lt+q.right,xt=K=>p-Math.abs(K)*zt-vt,Rt=new oi,Qt=lr(n),oe=Qt==="Match cladding",S=new ee({color:oe?w(f?.95:.8):wl[Qt],roughness:oe?v:.55}),O=new ee({color:2434858,roughness:.82}),G=(K,rt,X,j,Tt,pt,Q)=>{const At=new yc;At.moveTo(-X,K(X)),At.lineTo(0,K(0)),At.lineTo(j,K(j)),At.lineTo(j,rt(j)),At.lineTo(0,rt(0)),At.lineTo(-X,rt(X)),At.closePath();const te=new qt(new pa(At,{depth:pt,bevelEnabled:!1}),Q);te.position.z=Tt,Rt.add(te)};G(xt,K=>xt(K)+Wt,_t+mt,ft+mt,he,mt,S),G(xt,K=>xt(K)+Wt,_t+mt,ft+mt,pe-mt,mt,S),G(K=>xt(K)+Wt-1.6,K=>xt(K)+Wt-.35,_t,ft,pe,Le,O);for(const[K,rt]of[[_t,-1],[ft,1]]){const X=new qt(new xe(mt,Wt,Le),S);X.position.set(rt*(K+mt/2),xt(K)+Wt/2,Re),Rt.add(X)}const F=S.clone();F.color.multiplyScalar(.86);for(const K of[1,-1]){const rt=new qt(Se(Wt/2+3.6,3.2,1.1),F);rt.position.set(0,xt(0)+Wt/2,K>0?he+mt:pe-mt),K<0&&(rt.rotation.y=Math.PI),Rt.add(rt)}for(const[K,rt]of[[_t,-1],[ft,1]]){const X=K/Et,j=-rt*Math.atan(zt),Tt=(Q,At,te,le)=>{const re=wi(_,"tg",f);re.tex.repeat.set(Q/re.tileW,At/re.tileH);const ae=new qt(new xe(Q,.6,At),!oe&&Y?S:new ee({map:re.tex,roughness:v}));ae.rotation.z=j,ae.position.set(rt*te*Et,xt(te*Et)+.35,le),Rt.add(ae)};Tt(X,q.front,X/2,h/2+q.front/2);const pt=rt<0?q.left:q.right;pt>0&&Tt(pt/Et,h,X-pt/Et/2,0)}Rt.traverse(K=>{K.isMesh&&(K.castShadow=!0,K.receiveShadow=!0)}),s.add(Rt),o.push(Rt)}function Ue(){const q=n.studio.pack,gt=new ee({color:15921644,roughness:.6}),vt=new er({color:16774358}),mt=(ft,xt,Rt,Qt,oe,S,O,G)=>{const F=Nt[ft],U=new qt(G??new xe(...oe),S);return U.applyMatrix4(new de().makeBasis(F.u,Pi,F.n)),U.position.copy(F.o).addScaledVector(F.u,xt).addScaledVector(Pi,Rt).addScaledVector(F.n,Qt),O&&(U.userData.outside={wall:ft,id:O}),$(U)},lt=-((L?R:Kr)+.4),zt=(ft,xt,Rt,Qt=9)=>!n.walls[ft].openings.some(oe=>{const S=Ol(oe,!0);return xt>S.u0-Qt&&xt<S.u1+Qt&&Rt>S.v0-Qt&&Rt<S.v1+Qt});if(q==="plus"||q==="ultimate"){for(let ft=0;ft<4;ft++){const xt=d*(ft+.5)/4;zt("back",xt,450*ke)&&mt("back",xt,450*ke,lt,[5.8,3.4,.5],gt)}if(zt("back",d-600*ke,1600*ke)&&mt("back",d-600*ke,1600*ke,lt-1,[9,8,3],gt),q==="plus")for(const ft of["left","right"]){const xt=h/2,Rt=1750*ke;zt(ft,xt,Rt,5)&&(mt(ft,xt,Rt,lt-.6,[4.5,4.5,1],gt),mt(ft,xt,Rt+2.4,lt-2.4,[3.6,3.6,3.6],vt,void 0,new co(2,16,12)))}else for(const ft of[-d/3,0,d/3])for(const xt of[-h/4,h/4]){const Rt=He(n)?u+(xt+h/2)/h*(p-u):p-Math.abs(ft)/(d/2)*(p-u),Qt=new qt(new oo(1.7,1.7,.4,20),vt);Qt.position.set(ft,Rt-.7,xt),s.add(Qt),o.push(Qt)}}if(q==="ultimate")for(const ft of se){let xt=1;const Rt=n.walls[ft].frameLengthIn,Qt=n.walls[ft].openings.filter(oe=>!oe.sillIn).map(oe=>[oe.fromLeftIn,oe.fromLeftIn+oe.widthIn]).sort((oe,S)=>oe[0]-S[0]);for(const[oe,S]of[...Qt,[Rt-1,Rt]])oe-xt>1&&mt(ft,(oe+xt)/2,2.4,lt,[oe-xt,4.8,.7],gt),xt=S}const Et=new ee({color:15001059,roughness:.55}),Wt=g==="loglap"?Ji:.1,he=new er({color:16774876,toneMapped:!1}),pe=x.getHSL({h:0,s:0,l:0},Ve).l>.62,Le=ft=>new er({...pe?{alphaMap:gp(),color:16764782}:{map:gp(),color:16765088,blending:Sd},transparent:!0,opacity:ft,depthWrite:!1,side:xn,toneMapped:!1}),Re=Le(pe?.75:.5),_t=Le(pe?.25:.12);for(const ft of n.studio.outside??[])if(ft.kind==="light"){const xt=1800*ke;mt(ft.wall,ft.atIn,xt,Wt+.3,[0,0,0],it,ft.id,new oo(1.5,1.5,.6,20)).rotateX(Math.PI/2),mt(ft.wall,ft.atIn,xt,Wt+1,[.9,.9,1.6],it,ft.id),mt(ft.wall,ft.atIn,xt,Wt+2.7,[0,0,0],it,ft.id,new oo(1.45,1.45,6.6,24));for(const Qt of[-1,1]){mt(ft.wall,ft.atIn,xt+Qt*3.34,Wt+2.7,[0,0,0],he,ft.id,new oo(1.25,1.25,.1,20));const oe=jn(n,ft.wall,ft.atIn,n.walls[ft.wall].frameLengthIn,u,p)-(xt+3.3),S=Qt>0?Math.max(6,Math.min(30,oe)):42,O=new Ar(Math.min(42*.8,2*Math.min(ft.atIn,n.walls[ft.wall].frameLengthIn-ft.atIn)),S);Qt>0&&O.attributes.uv.array.forEach((U,K,rt)=>{K%2&&(rt[K]=1-rt[K]*(S/30))}),Qt>0&&(O.attributes.uv.needsUpdate=!0);const G=mt(ft.wall,ft.atIn,xt+Qt*(3.3+S/2),Wt+.55,[0,0,0],Re,ft.id,O);G.castShadow=G.receiveShadow=!1,G.renderOrder=3,G.userData.glow=!0;const F=mt(ft.wall,ft.atIn,xt+Qt*(3.3+S*.3),Wt+2.7,[0,0,0],_t,ft.id,new Ar(S*.42,S*.6).rotateZ(Qt>0?Math.PI:0));F.castShadow=F.receiveShadow=!1,F.renderOrder=4,F.userData.glow=!0}}else{const S=Wt+4+5.75;mt(ft.wall,ft.atIn,9.6,S,[32,22,11.5],Et,ft.id),mt(ft.wall,ft.atIn-5,9.6,S+11.5/2+.05,[0,0,0],y,ft.id,new oo(8.6,8.6,.3,32)).rotateX(Math.PI/2);for(let U=0;U<4;U++)mt(ft.wall,ft.atIn-5,9.6,S+11.5/2+.3,[0,0,0],Et,ft.id,new ou(2.2+U*2.1,.13,6,36));for(const U of[-1,1])mt(ft.wall,ft.atIn+U*11,-2.2,S,[2,1.8,11.5+1],y,ft.id);const G=n.walls[ft.wall].frameLengthIn,F=jn(n,ft.wall,ft.atIn,G,u,p)-11;mt(ft.wall,ft.atIn,F,lt-4,[33,11,8],gt)}}return{group:s,width:d,depth:h,ridge:p,eaves:u,walls:Nt,porch:nt,lid:o,doors:i,ground:dt,low:z,ownPad:r}}function Fb(n,t){const e=rn(n),i=(t==="front"||t==="back")===He(n)&&!e&&!fi(n)?Qm:0,s=n.walls[t].frameLengthIn+i*2,o=(n.eavesMm??1880)*ke,r=(n.ridgeMm??2184)*ke,a=og(n,t,s,o,r).flatMap(c=>[[c.u0,c.h0],[c.u1,c.h1]]),l=n.walls[t].openings.map(c=>{const d=Ol(c,e,n.summer?Md(c,n):null);d.u0+=i,d.u1+=i;const h=e||n.summer||c.kind==="door"?0:Math.max(0,d.v1-(Math.min(jn(n,t,d.u0,s,o,r),jn(n,t,d.u1,s,o,r))-1.2));return{o:c,u0:d.u0,u1:d.u1,v0:d.v0-h,v1:d.v1-h}});return{len:s,top:a,boxes:l}}const Sc={kind:"shed",model:"Kelmarsh",roof:"apex",clad:"shiplap",length:8,gable:6,extraIn:0,door:"single",treatment:"complete",paint:null,felt:"20kg",verandahFt:0,picks:{},metres:!1},Vs={single:{type:"d_std",label:"Standard Shed Door",widthIn:25.98,button:"26 Inch"},stable:{type:"d_stable",label:"Stable Door (26in)",widthIn:25.98,button:"26 Inch Stable"},wide:{type:"d_std30",label:"Standard Shed Door (30in)",widthIn:30,button:"30 Inch"},double:{type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,button:"53 Inch Double"},sd2:{type:"d_sd_dbl",label:"Super Duty Double Door",widthIn:60.5,button:"60 Inch Double, standard"},sd:{type:"d_sd",label:"Super Duty Door",widthIn:30,button:"30 Inch Single"}},Cr={weatherboard:{button:"Weatherboard (Overlap)",record:"Weatherboard"},shiplap:{button:"Shiplap T&G",record:"Shiplap T&G"},heavy:{button:"Heavy Duty T&G (Flat)",record:"Heavy Duty T&G"},super:{button:"Super Duty 22mm Loglap",record:"22mm Loglap (Super Duty)"}},Ir={pent:"Pent",rpent:"Reverse Pent",apex:"Apex",rapex:"Reverse Apex"},Bb=[[0,"Standard Height"],[4,"+4in Extra Height"],[8,"+8in Extra Height"],[12,"+12in Extra Height"]],sr={Kelmarsh:{length:8,gable:8,roof:"apex"},Elkington:{length:8,gable:8,roof:"apex"},Welford:{length:12,gable:8,roof:"pent"},Stamford:{length:6,gable:8,roof:"apex"},"Elkington Corner":{length:8,gable:8,roof:"apex"}},pu=["Kelmarsh","Elkington","Welford","Stamford","Elkington Corner"],Lr=n=>n.kind==="summer"&&n.model==="Elkington Corner",vp=n=>{try{return JSON.parse(decodeURIComponent(escape(atob(n.slice(0,12e3).replace(/-/g,"+").replace(/_/g,"/")))))}catch{return null}};function zb(n,t=""){const e=vp(n),i=t?vp(t):null;e&&i&&typeof i=="object"&&!Array.isArray(i)&&(e.o={...e.o??{},...i});const s=+(e==null?void 0:e.w),o=+(e==null?void 0:e.d),r=["pent","rpent","apex","rapex"].find(h=>h===(e==null?void 0:e.r)),a={weatherboard:"weatherboard",shiplap:"shiplap",hd_tg:"heavy",loglap:"super"}[e==null?void 0:e.c];if(!(s>=3&&s<=40&&o>=3&&o<=40)||!r||!a)return null;const l={h4:4,h8:8,h12:12}[e.h]??0,c=r==="apex"||r==="rapex",d={length:c?o:s,gable:c?s:o};if(e.b==="summer"){const h=pu.find(u=>u.toLowerCase().replace(" ","_")===e.sm);return h?{kind:"summer",model:h,roof:r,clad:a==="heavy"?"heavy":"shiplap",extraIn:l,...d,...wp(e)}:null}return e.b==="shed"||e.b==="potting"?{kind:e.b,roof:r,clad:a,extraIn:l,...d,...wp(e)}:null}function wp(n){const t={},e={};typeof n.p=="string"&&n.p!=="natural"&&(t.paint=n.p.replace(/_/g," ").replace(/\b[a-z]/g,i=>i.toUpperCase()));for(const[i,s]of Object.entries(n.o&&typeof n.o=="object"&&!Array.isArray(n.o)?n.o:{})){const o=(Array.isArray(s)?s:[s]).filter(a=>typeof a=="string").flatMap(a=>a.split(/,\s+|\s\|\s/)).map(a=>a.replace(/\s*[([][^()[\]]*£[^()[\]]*[)\]]\s*$/,"").trim()).filter(Boolean),r=o[0];r&&(/^treatment/i.test(i)?/base/i.test(r)&&(t.treatment="base"):/paint/i.test(i)?/^no/i.test(r)||(t.paint=r):/^door$/i.test(i)?t.door=/stable/i.test(r)?"stable":/53|double/i.test(r)?"double":/\b30\b/.test(r)?"wide":"single":/felt/i.test(i)?t.felt=/epdm|rubber/i.test(r)?"epdm":/40|heavy/i.test(r)?"40kg":"20kg":/veranda|balcony/i.test(i)?t.verandahFt=parseInt(r,10)||0:/^(cladding|type)$/i.test(i)?/heavy/i.test(r)&&(t.clad="heavy"):/^roof ?type$|opening window/i.test(i)||(e[i]=o))}return Object.keys(e).length&&(t.picks=e),t}const Ec=n=>n.roof==="apex"?n.gable:n.length,Tc=n=>n.roof==="apex"?n.length:n.gable;function $b(n,t){n.roof==="apex"?n.gable=t:n.length=t}function Hb(n,t){n.roof==="apex"?n.length=t:n.gable=t}const xp=n=>n.roof==="pent"||n.roof==="rpent",Gb=n=>(n.roof==="apex"?kh(n.gable):Dh(n.length))-2*Xt,ec=(n,t)=>Vs[t].widthIn<=Gb(n)+.01&&(t!=="double"||n.kind!=="potting"),rg=n=>n.clad==="weatherboard"&&n.kind==="shed"&&n.gable<10&&n.extraIn<8;function yi(n){const t=[];if(n.kind==="summer"&&(n.clad!=="heavy"&&(n.clad="shiplap"),n.roof==="rpent"&&(n.roof="pent"),n.roof==="rapex"&&(n.roof="apex")),Lr(n)){n.roof="apex",n.extraIn=0;const e=Math.max(n.length,n.gable),i=Tl.find(s=>s>=e)??Tl[Tl.length-1];(n.length!==i||n.gable!==i)&&(n.length=n.gable=i,t.push(`The Elkington Corner is as wide as it is deep, from 7 x 7 up to 10 x 10, so it's been set to ${i} x ${i}.`))}if(n.kind==="potting"&&(n.clad==="weatherboard"&&(n.clad="shiplap"),n.roof==="rpent"&&(n.roof="pent"),n.roof==="rapex"&&(n.roof="apex")),(n.roof==="rpent"||n.roof==="rapex")&&rg(n)&&(n.roof=n.roof==="rpent"?"pent":"apex",t.push("The low side of a weatherboard shed is too low for a door, so the door has gone back on the high side. Add 8in of height to have it reversed.")),n.kind!=="summer"){const e=n.clad==="super"&&n.kind==="shed";if(e&&!/^sd/.test(n.door)?n.door="sd2":!e&&/^sd/.test(n.door)&&(n.door="single"),!ec(n,n.door)){const i=(e?["sd","single"]:["wide","single"]).find(s=>ec(n,s))??"single";i!==n.door&&(n.door=i,t.push("That door is too wide for this size, so it's gone back to a smaller one."))}}return n.kind==="shed"&&n.clad==="super"&&n.felt==="20kg"&&(n.felt="40kg"),(n.kind!=="summer"||n.model==="Stamford"||Lr(n))&&(n.verandahFt=0),t}function nc(n,t){n.cladding=Cr[t.clad].record,n.treatment=t.paint??(t.treatment==="complete"||t.kind==="summer"?"Complete 'golden brown' treatment":t.treatment==="base"?"Base Only":"No"),n.covering=t.felt==="epdm"?"EPDM rubber":t.felt==="40kg"?"Black 40kg felt":"Green mineral felt",Object.values(t.picks).some(i=>i.some(s=>/ground\s*screw/i.test(s)))?n.groundScrews=!0:delete n.groundScrews,t.metres?n.metres=!0:delete n.metres,n.summer&&(t.verandahFt?n.summer.verandahFt=t.verandahFt:delete n.summer.verandahFt);const e=ag(t);return n.eavesMm=e.eavesMm+t.extraIn*25.4,n.ridgeMm=e.ridgeMm+t.extraIn*25.4,n}const Vb=n=>({...n,extraIn:0});function ag(n){if(n.kind==="summer")return Vp({model:n.model,lengthFt:n.length,widthFt:n.gable,cladding:Cr[n.clad].record,roof:xp(n)?"pent":"apex"});const t=`${n.length} x ${n.gable}`,e=Vs[n.door],i=a=>Wb(Hh({size:t,roof:a,cladding:Cr[n.clad].record,door:e}));if(n.kind==="potting")return Xb(n,i(xp(n)?"pent":"apex"));if(n.roof==="apex"||n.roof==="pent")return i(n.roof);const s=i("pent"),o=s.walls.front.openings;if(n.roof==="rpent")return s.roof="reverse pent",s.walls.front.openings=[],s.walls.back.openings=o,s;const r=i("apex");return r.walls.front.openings=[],r.walls.right.openings=o,r}function Wb(n){for(const t of se)for(let e=0;e<12&&n.walls[t].openings.some(i=>i.kind==="window")&&!(!fc(n).some(a=>a.startsWith(t))&&!zh(n).some(a=>a.startsWith(t)));e++){const i=Zn(n);if(Fh(i,t,"left").ok){n.walls[t].openings=i.walls[t].openings;break}const s=n.walls[t].openings,o=s.filter(a=>a.kind==="window").sort((a,l)=>a.fromLeftIn-l.fromLeftIn).pop(),r=(o.panes??1)-1;r?Object.assign(o,{panes:r,widthIn:Math.round(Nn[r]*100)/100,type:`joinery_window_${r}_pane`,label:`${r}-pane window`}):s.splice(s.indexOf(o),1)}return n}function Xb(n,t){const e=n.roof==="pent"?"front":"left",i={kind:"door",...Vs[n.door],heightIn:68.5,fromLeftIn:0,hinges:"R"};delete i.button,t.potting=!0;for(const h of se)t.walls[h].openings=[];const s=n.roof==="pent"?"right":"front",o=n.roof==="pent"?"left":"back",r=Xt,a=t.walls[s].frameLengthIn,l=h=>({...jp(!1),fromLeftIn:Math.round(h*100)/100}),c=a-r-i.widthIn,d=r*2+sa;i.fromLeftIn=Math.round((n.roof==="pent"?c:d<=c?Math.max((a-i.widthIn)/2,d):c)*100)/100,t.walls[s].openings=[...i.fromLeftIn-2*r>=sa?[l(r)]:[],i],a>=sa+2*r&&(t.walls[o].openings=[l(a-r-sa)]);for(let h=4;h>0&&(t.walls[e].openings=Array.from({length:h},(u,p)=>l(p*1e3)),!Fh(t,e,"middle").ok);h--)t.walls[e].openings=[];return t}const lg=n=>Qp(nc(ag(Vb(n)),n)),cg={kelmarsh:"Kelmarsh",elkington:"Elkington",welford:"Welford",stamford:"Stamford",elkington_corner:"Elkington Corner"},dg={hartwell_studio:"Hartwell",foxton_studio:"Foxton",kilworth_studio:"Kilworth",brampton:"Brampton",harrington:"Harrington"},qb={weatherboard:"weatherboard",shiplap:"shiplap",standard:"shiplap",heavy_duty:"heavy",heavy_duty_upgrade:"heavy",super_duty:"super",loglap:"super"},Yb={loglap_22mm:"loglap",loglap:"loglap",heavy_duty:"heavy",cedar:"cedar",composite:"composite"},mu="The size on the order can't be read.",jb=/\b(back|rear|side|left|right|extra|additional|second|barn|wide|wider|custom|bespoke|move|moved|middle|centre|center|instead)\b/,Cn=n=>`${n.code??""} ${n.description??""}`.replace(new RegExp("_|(?<=[a-z])-(?=[a-z])","gi")," ").toLowerCase(),Pr=n=>/discount|\boff\b|refund|goodwill|credit/i.test(n.description??""),Kb=n=>{var t;return Math.max(1,Math.round(Number(n.quantity)||1),Number(((t=/^\s*(\d)\s*x\b/i.exec(n.description??""))==null?void 0:t[1])??1))};function hg(n,t,e){for(const i of n)if(t.test(Cn(i))){const s=e.find(o=>Cn(i).includes(o.toLowerCase()));if(s)return s}return null}function ug(n){const t=e=>n.some(i=>!Pr(i)&&e.test(Cn(i)));return{treatment:t(/base treatment/)?"base":t(/\btreatment\b|\btreated\b(?! under)/)?"complete":"no",paint:hg(n,/paint/,Object.keys(Mo)),felt:t(/epdm|rubber roof/)?"epdm":t(/heavy duty (roof(ing)? )?felt|offer felt|40 ?kg/)?"40kg":"20kg",picks:t(/ground ?screw/)?{Groundworks:["Groundscrew base"]}:{}}}function fg(n,t){return n.filter(e=>!t.has(e)&&!Pr(e)&&/door|window|joinery|opener/.test(Cn(e))&&!/no windows?|toughened|:\s*no\s*$|included|internal|upgraded framework/.test(Cn(e))).map(e=>(e.description||e.code||"").trim()).filter(Boolean)}function vd(n,t,e){var m,_;const i=xa(n.size??"");if(!i)return{ok:!1,why:mu};const s=/pent/i.test(n.roof??""),o=/reverse/i.test(n.roof??""),r=[],a=new Set,l=ug(e),c={...Sc,kind:t,roof:s?o?"rpent":"pent":o?"rapex":"apex",clad:qb[n.cladding??""]??"shiplap",length:i.lengthFeet,gable:i.widthFeet,...l};t==="summer"&&(c.model=cg[n.design]);const d=Number(((m=/(\d+)/.exec(n.height??""))==null?void 0:m[1])??0);(d===4||d===8||d===12)&&(c.extraIn=d);const h=e.find(f=>/verand/.test(Cn(f))&&!Pr(f));if(h&&(c.verandahFt=Number(((_=/(\d)\s*(?:ft|')/.exec(Cn(h)))==null?void 0:_[1])??0)),t!=="summer"){const f=e.filter(v=>!Pr(v)&&/door/.test(Cn(v))&&!/window|:\s*no\s*$|summer house|upvc|door:?\s*26/.test(Cn(v))),x=v=>{const E=Cn(v);return/super ?duty/.test(E)?/double/.test(E)?"sd2":"sd":/double/.test(E)?"double":/stable/.test(E)?"stable":/\b30\b/.test(E)?"wide":null},w=f.find(x);w&&(c.door=x(w),Kb(w)===1&&!jb.test(Cn(w))&&a.add(w),c.clad==="super"&&(c.door=c.door==="double"?"sd2":c.door==="wide"?"sd":c.door))}const u={door:c.door,clad:c.clad,length:c.length,gable:c.gable};if((c.verandahFt<2||c.verandahFt>4)&&(c.verandahFt=0),yi(c),/^sd/.test(u.door)&&t==="shed"&&ec(c,u.door)&&(c.door=u.door),t==="summer"&&c.model==="Elkington Corner"&&(u.length!==c.length||u.gable!==c.gable))return{ok:!1,why:"We only draw the Elkington Corner from 7 x 7 to 10 x 10."};c.door!==u.door&&Zb(u.door,c.door)&&r.push(`The ${Vs[u.door].label.toLowerCase()} doesn't fit this size, so a ${Vs[c.door].label.toLowerCase()} is drawn`);const p=Hs(lg(c));if(n.noWindows||e.some(f=>/\bno windows?\b/.test(Cn(f)))){let f=!1;for(const x of se){const w=p.walls[x].openings.length;p.walls[x].openings=p.walls[x].openings.filter(v=>v.kind!=="window"),f||(f=p.walls[x].openings.length<w)}f&&r.push("No windows, as the order says")}const g=fg(e,a);return g.length&&r.push(`On the order but not placed: ${g.join("; ")}`),{ok:!0,record:p,notes:r}}const Zb=(n,t)=>n!==t&&!(n==="single"&&/^sd/.test(t));function Jb(n,t){const e=dg[n.design],i=xa(n.size??""),s=[];if(!i)return{ok:!1,why:mu};const o={...Ta,model:e,length:i.lengthFeet,depth:i.widthFeet,clad:Yb[n.cladding??""]??"loglap",metres:/\d\s*m/i.test(n.size??"")},r=Aa[e];if(o.length<r[0]-2||o.depth<r[1]-2)return{ok:!1,why:`That's smaller than a ${e} can be drawn.`};const a=Ti[o.clad].colours,l=a==="paint"?Object.keys(Mo):a?Object.keys(ql):[],c=l.length?hg(t,a==="paint"?/paint/:/composite/,l):null;c?o.colour=c:l.length&&s.push(`The order doesn't say which colour, so it's drawn in ${o.colour=l.includes(o.colour)?o.colour:l[0]}`),o.pack=t.some(u=>/plasterboard/.test(Cn(u))&&!Pr(u))?"ultimate":"essential",o.base=t.some(u=>/ground ?(works|screw)/.test(Cn(u))&&!Pr(u));let d=lu(o);e==="Brampton"&&t.some(u=>/window left/.test(Cn(u)))&&(d=ms(d));const h=fg(t.filter(u=>!/upvc (included |foxton|kilworth|hartwell|brampton|harrington)|brampton (window|door)/.test(Cn(u))),new Set);return h.length&&s.push(`On the order but not placed: ${h.join("; ")}`),{ok:!0,record:Hs(d),notes:s}}function pg(n){const t=(n.lines??[]).filter(s=>s&&(s.code||s.description)),e=n.design??"",i=dg[e]?Jb(n,t):cg[e]?vd(n,"summer",t):e==="potting_shed"?vd(n,"potting",t):e==="standard_shed"?vd(n,"shed",t):{ok:!1,why:"We don't draw that building in 3D yet."};return i.ok?fc(i.record).length?{ok:!1,why:mu}:(n.number&&(i.record.job=String(n.number)),i):i}function Qb(n,t){const e=Gp(Zn(n)),i=((t==null?void 0:t.lines)??[]).filter(Boolean);if(t!=null&&t.number&&(e.job=String(t.number)),!i.length||e.studio)return e;const s=ug(i);return e.treatment=s.paint??(s.treatment==="complete"||e.summer?"Complete 'golden brown' treatment":s.treatment==="base"?"Base Only":"No"),e.covering=s.felt==="epdm"?"EPDM rubber":s.felt==="40kg"||/super|22mm/i.test(e.cladding??"")?"Black 40kg felt":"Green mineral felt",s.picks.Groundworks?e.groundScrews=!0:delete e.groundScrews,e}function tS(n,t){if(!t)return[];const e=pg(t);if(!e.ok)return[];const i=e.record,s=[],o=a=>`${Math.round(a.walls.front.frameLengthIn)} x ${Math.round(a.walls.left.frameLengthIn)}in`;["front","left"].some(a=>Math.abs(n.walls[a].frameLengthIn-i.walls[a].frameLengthIn)>1.5)&&s.push(`size (design ${o(n)}, order ${o(i)})`),/pent/.test(n.roof)!==/pent/.test(i.roof)&&s.push(`roof (design ${n.roof}, order ${i.roof})`);const r=a=>{const l=(a.cladding??"").toLowerCase();return/super|22mm|loglap/.test(l)?"super":/heavy/.test(l)?"heavy":/weather|overlap/.test(l)?"weather":/composite/.test(l)?"composite":/cedar/.test(l)?"cedar":l?"shiplap":""};return r(n)&&r(n)!==r(i)&&s.push(`cladding (design ${n.cladding}, order ${i.cladding})`),t.noWindows&&se.some(a=>n.walls[a].openings.some(l=>l.kind==="window"))&&s.push("windows (the order says no windows)"),s}function mg(n){const t=n.order&&typeof n.order=="object"?n.order:null,e=n.record;if(e&&typeof e=="object"&&e.walls)return{ok:!0,record:Qb(e,t),notes:[],standard:!1,outOfStep:tS(e,t)};if(!t)return{ok:!1,why:"There's no design or order to draw."};const i=pg(t);return i.ok?{...i,standard:!0,outOfStep:[]}:i}const xl=["front","right","back","left"];function eS(n,t=!1){var g;const e=(m,_)=>n.walls[m].openings.filter(f=>f.kind===_).length,i=m=>{var _;return e(m,"door")*10+e(m,"window")+(((_=n.studio)==null?void 0:_.outside)??[]).filter(f=>f.wall===m).length},s=se.filter(m=>e(m,"door")),o=s.find(m=>e(m,"window"))??s[0]??"front",r=xl.indexOf(o),a=xl[(r+1)%4],l=xl[(r+3)%4],c=i(l)>i(a)?l:a,d=c===a?-.6:.6,h=((g=n.summer)==null?void 0:g.model)==="Elkington Corner",u=[{wall:o,swing:h?d*.6:d,shows:h?["front","left","right"]:[o,c]}],p=se.filter(m=>!u[0].shows.includes(m));return(t||p.some(m=>i(m)))&&u.push({wall:xl[(r+2)%4],swing:d,shows:p}),u}const es=1200,Cs=800;async function nS(n,t,e,i){const o=e.length?30+e.length*30:0,r=document.createElement("canvas");r.width=es,r.height=Cs+84+o;const a=r.getContext("2d"),l=new Image,c=(d,h=!1)=>{a.font=`${h?"700 ":""}${d}px 'Segoe UI', Roboto, Arial, sans-serif`};if(l.src=n,await l.decode(),a.fillStyle="#fff",a.fillRect(0,0,es,r.height),a.drawImage(l,0,0,es,Cs),a.fillStyle="#243f34",c(28,!0),a.fillText(t[0],28,Cs+37,es-250),a.fillStyle="#5b6452",c(22),a.fillText(t[1],28,Cs+67,es-250),i.naturalWidth){const h=52*i.naturalWidth/i.naturalHeight;a.drawImage(i,es-28-h,Cs+16,h,52)}return o&&(a.fillStyle="#fdf0c8",a.fillRect(0,Cs+84,es,o),a.fillStyle="#6b4b00",e.forEach((d,h)=>{c(22,!h),a.fillText(d,28,Cs+84+34+h*30,es-56)})),r.toDataURL("image/jpeg",.86)}function iS(n,t){const e=new Image;e.src="/logo.png";let i=t.ready;const s=(r,a)=>window.parent.postMessage(a,r);async function o(r,a){var g;const l=a.id,c=mg(a);if(!c.ok){s(r,{type:"insheds-picture-done",id:l,ok:!1,why:c.why});return}await e.decode().catch(()=>{}),t.open(c.record,!1);const d=c.outOfStep.length?[`THIS PICTURE DOESN'T MATCH THE ORDER: ${c.outOfStep.join(", ")}`]:[],h=a.checked===!0?d:d.length?[...d,"Go by the order."]:[c.standard?"Our standard layout for this size. NOT CHECKED YET: go by the notes on the order.":"NOT CHECKED YET: go by the notes on the order.",...c.notes.filter(m=>!/^No windows/.test(m)).slice(0,3)],u=[],p=c.record.backPicture===!0||(((g=a.order)==null?void 0:g.lines)??[]).some(m=>/\b(back|rear)\b/i.test((m==null?void 0:m.description)??""));for(const m of eS(c.record,p))t.look(m.wall,m.swing),u.push(await nS(t.picture(es,Cs),t.title(c.record),h,e));s(r,{type:"insheds-picture-done",id:l,ok:!0,pictures:u,notes:c.notes,standard:c.standard,outOfStep:c.outOfStep})}window.addEventListener("message",r=>{var c;if(!n(r.origin)||((c=r.data)==null?void 0:c.type)!=="insheds-picture")return;const a=r.origin,l=r.data;i=i.then(()=>o(a,l)).catch(d=>{console.error(d),s(a,{type:"insheds-picture-done",id:l.id,ok:!1,why:"The picture couldn't be taken."})})})}const uo=25.4,si=115,Jr=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Li="#243f34",Qo="#5b6452",sS="#e6e7e1",yp="#cfe3ee",oS="#e05f24",rS="#f5c542",ro={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};function aS(n,t,e){const i=n.walls[t].frameLengthIn*uo,s=e.fromLeftIn*uo,o=s+e.widthIn*uo;return t==="back"||t==="right"?[i-o,i-s]:[s,o]}function lS(n){var s,o,r,a,l,c,d;const t=h=>Number(h)||0,e=h=>({...h,x:t(h.x),y:t(h.y),w:t(h.w),d:t(h.d)}),i=h=>[t(h[0]),t(h[1])];return{partitions:(s=n.partitions)==null?void 0:s.map(e),fittings:(o=n.fittings)==null?void 0:o.map(e),doors:(r=n.doors)==null?void 0:r.filter(h=>h.open in ro&&h.shut in ro).map(h=>({...h,x:t(h.x),y:t(h.y),w:t(h.w)})),rooms:(a=n.rooms)==null?void 0:a.map(h=>({...h,x:t(h.x),y:t(h.y)})),sockets:(l=n.sockets)==null?void 0:l.map(i),spots:(c=n.spots)==null?void 0:c.map(i),switches:(d=n.switches)==null?void 0:d.map(i),consumer:n.consumer&&i(n.consumer)}}const cS={left:900,right:900,top:800,bottom:1150};function dS(n){var p,g;const t=n.walls.front.frameLengthIn*uo,e=n.walls.left.frameLengthIn*uo,i=lS(((p=n.studio)==null?void 0:p.plan)??{}),s=[],o=cS,r=(m,_,f,x,w,v="")=>s.push(`<rect x="${m}" y="${_}" width="${f}" height="${x}" fill="${w}" ${v}/>`),a=(m,_,f,x=105,w="")=>s.push(`<text x="${m}" y="${_}" font-size="${x}" text-anchor="middle" fill="${Li}" ${w}>${Jr(f)}</text>`),l=(m,_="",f=Li)=>s.push(`<path d="${m}" fill="none" stroke="${f}" stroke-width="12" ${_}/>`);r(0,0,t,e,Li),r(si,si,t-2*si,e-2*si,"#fbf7ee");for(const m of i.fittings??[]){const _=m.notIncluded?'stroke="#a3a69b" stroke-width="10" stroke-dasharray="46 34"':'stroke="#9a9d92" stroke-width="12"',f=m.notIncluded?"none":sS;if(m.kind==="wc"?(r(m.x+m.w*.08,m.y,m.w*.84,m.d*.3,f,`rx="25" ${_}`),s.push(`<ellipse cx="${m.x+m.w/2}" cy="${m.y+m.d*.64}" rx="${m.w*.4}" ry="${m.d*.36}" fill="${f}" ${_}/>`)):m.kind==="basin"?s.push(`<circle cx="${m.x+m.w/2}" cy="${m.y+m.d/2}" r="${m.w/2}" fill="${f}" ${_}/>`):r(m.x,m.y,m.w,m.d,f,_),m.kind==="shower"&&l(`M${m.x} ${m.y+m.d} L${m.x+m.w} ${m.y}`,m.notIncluded?'stroke-dasharray="46 34"':"","#a3a69b"),m.label){const x=m.x+m.w/2+35,w=m.y+m.d/2;s.push(`<text transform="translate(${x} ${w}) rotate(-90)" font-size="105" font-weight="700" text-anchor="middle" fill="${Li}">${Jr(m.label)}</text>`,`<text transform="translate(${x+125} ${w}) rotate(-90)" font-size="88" text-anchor="middle" ${m.notIncluded?'font-weight="700" fill="#b3402a">NOT INCLUDED':`fill="${Qo}">`}</text>`)}}for(const m of i.partitions??[])r(m.x,m.y,m.w,m.d,Qo);const c=(m,_,f,x,w)=>{const[v,E]=[m+x[0]*f,_+x[1]*f],[A,T]=[m+w[0]*f,_+w[1]*f];l(`M${m} ${_} L${v} ${E}`),l(`M${v} ${E} A${f} ${f} 0 0 ${x[0]*w[1]-x[1]*w[0]>0?1:0} ${A} ${T}`,'stroke-dasharray="40 30"')};for(const m of i.doors??[])c(m.x,m.y,m.w,ro[m.open],ro[m.shut]);for(const m of["front","back","left","right"])for(const _ of n.walls[m].openings){const[f,x]=aS(n,m,_),w=m==="front"||m==="back",v=(f+x)/2,E=`${Math.round(_.widthIn*uo)} x ${Math.round(_.heightIn*uo)}`,A=m==="front"?e-si:m==="right"?t-si:0,T=(M,y="")=>w?r(f,A,x-f,si,M,y):r(A,f,si,x-f,M,y);if(_.kind==="door"){T("#fbf7ee");const M=_.hinges==="L";m==="front"&&c(M?f:x,e,x-f,ro.down,M?ro.right:ro.left)}else T("#fff"),w?r(f,A+22,x-f,si-44,yp,`stroke="${Li}" stroke-width="10"`):r(A+22,f,si-44,x-f,yp,`stroke="${Li}" stroke-width="10"`),_.casement&&l(w?`M${v} ${A+22} v${si-44}`:`M${A+22} ${v} h${si-44}`);const I=m==="front"?e+(_.kind==="door"?x-f+130:150):-75;w?(a(v,I,E),_.kind==="door"&&a(v,I+115,`opens out, hinged ${_.hinges==="L"?"left":"right"}`,88,'fill-opacity="0.75"')):s.push(`<text transform="translate(${m==="left"?-70:t+150} ${v}) rotate(-90)" font-size="105" text-anchor="middle" fill="${Li}">${E}</text>`)}for(const[m,_]of i.spots??[])s.push(`<circle cx="${m}" cy="${_}" r="62" fill="${rS}" stroke="#8a6d00" stroke-width="10"/>`);(i.sockets??[]).forEach(([m,_],f)=>{r(m-68,_-68,136,136,oS,'rx="22"'),s.push(`<text x="${m}" y="${_+36}" font-size="100" font-weight="700" text-anchor="middle" fill="#fff">${f+1}</text>`)});for(const[m,_]of i.switches??[])s.push(`<circle cx="${m}" cy="${_}" r="58" fill="#fff" stroke="${Li}" stroke-width="14"/><text x="${m}" y="${_+30}" font-size="82" font-weight="700" text-anchor="middle" fill="${Li}">S</text>`);if(i.consumer){const[m,_]=i.consumer;r(m-95,_-66,190,132,Qo,'rx="14"'),s.push(`<text x="${m}" y="${_+32}" font-size="86" font-weight="700" text-anchor="middle" fill="#fff">CU</text>`)}for(const m of i.rooms??[]){if(m.x<0){s.push(`<text transform="translate(-70 ${m.y}) rotate(-90)" font-size="100" font-weight="700" text-anchor="middle" fill="${Li}">${Jr(m.name)}</text>`),(m.lines??[]).forEach((_,f)=>s.push(`<text transform="translate(${-200-f*120} ${m.y}) rotate(-90)" font-size="82" text-anchor="middle" fill="${Qo}">${Jr(_)}</text>`));continue}a(m.x,m.y,m.name,150,'font-weight="700"'),(m.lines??[]).forEach((_,f)=>a(m.x,m.y+150+f*125,_,100,'fill-opacity="0.75"'))}const d=`stroke="${Qo}" stroke-width="9"`,h=`fill="${Qo}"`;s.push(`<path d="M0 -330 H${t} M0 -380 v100 M${t} -380 v100 M${t+420} 0 V${e} M${t+370} 0 h100 M${t+370} ${e} h100" fill="none" ${d}/>`);const u=m=>Math.round(m).toLocaleString("en-GB");return s.push(`<text x="${t/2}" y="-400" font-size="125" text-anchor="middle" ${h}>${u(t)}${(g=n.studio)!=null&&g.onSite?` (${Jr(n.studio.onSite)})`:""}</text>`,`<text transform="translate(${t+580} ${e/2}) rotate(-90)" font-size="125" text-anchor="middle" ${h}>${u(e)}</text>`),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-900 -800 ${t+o.left+o.right} ${e+o.top+o.bottom}" font-family="Inter, 'Segoe UI', Arial, sans-serif">${s.join("")}</svg>`}const ic="https://insheds.co.uk/products/",hS={"weatherboard apex":"weatherboard-apex","weatherboard pent":"weatherboard-pent","shiplap apex":"shiplap-apex","shiplap pent":"shiplap-pent","heavy apex":"heavy-duty-apex","heavy pent":"heavy-duty-pent","super apex":"super-duty-apex","super pent":"super-duty-apex","potting apex":"potting-shed-apex-1","potting pent":"potting-shed-pent",Kelmarsh:"summerhouse-kelmarsh-summer-room-shiplap",Elkington:"summerhouse-elkington-summer-room",Welford:"welford-summerhouse",Stamford:"summerhouse-stamford","Elkington Corner":"elkington-corner-summer-room"};function gg(n){const t=n.roof==="pent"||n.roof==="rpent"?"pent":"apex";return hS[n.kind==="summer"?n.model:n.kind==="potting"?`potting ${t}`:`${n.clad} ${t}`]??null}function uS(n,t){let e=t;const i=()=>{throw new Error(`can't read the options at ${e}`)},s=()=>{for(;;){for(;/\s/.test(n[e]??"");)e++;if(n.startsWith("//",e))for(;e<n.length&&n[e]!==`
`;)e++;else if(n.startsWith("/*",e)){const a=n.indexOf("*/",e);e=a<0?i():a+2}else return}},o=()=>{const a=n[e++];let l="";for(;;){e>=n.length&&i();const c=n[e++];if(c===a)return l;if(c!=="\\"){l+=c;continue}const d=n[e++];d==="u"?(l+=String.fromCharCode(parseInt(n.slice(e,e+4),16)),e+=4):d==="x"?(l+=String.fromCharCode(parseInt(n.slice(e,e+2),16)),e+=2):d!==`
`&&(l+={n:`
`,t:"	",r:"\r",b:"\b",f:"\f"}[d]??d)}},r=()=>{s();const a=n[e];if(a==="["){const c=[];for(e++;;){if(s(),n[e]==="]")return e++,c;if(n[e]===","){e++;continue}c.push(r()),s(),n[e]!==","&&n[e]!=="]"&&i()}}if(a==="{"){const c=Object.create(null);for(e++;;){if(s(),n[e]==="}")return e++,c;if(n[e]===","){e++;continue}let d;if(n[e]==='"'||n[e]==="'")d=o();else{const h=/^[\w$-]+/.exec(n.slice(e,e+80));h||i(),d=h[0],e+=d.length}s(),n[e++]!==":"&&i(),c[d]=r(),s(),n[e]!==","&&n[e]!=="}"&&i()}}if(a==='"'||a==="'"||a==="`")return o();const l=/^-?[\w.+$]+/.exec(n.slice(e,e+60));return l||i(),e+=l[0].length,{true:!0,false:!1,null:null,undefined:void 0}[l[0]]??(isNaN(Number(l[0]))?null:/^(true|false|null|undefined)$/.test(l[0])?!1:Number(l[0]))};return r()}const Mp=n=>{try{return JSON.parse(String(n??""))}catch{return null}};function _g(n,t,e,i){var o,r,a,l;const s="option_sets_searchable";for(let c=n.indexOf(s);c>=0;c=n.indexOf(s,c+s.length)){const d=n.indexOf("=",c+s.length);if(d<0||d-c-s.length>9)continue;const h=n.indexOf("[",d);let u;try{u=uS(n,h)}catch{continue}const p=(o=u.filter(f=>{var x,w,v;return(v=(w=(x=f==null?void 0:f.conditions)==null?void 0:x.option_set_products)==null?void 0:w.some)==null?void 0:v.call(w,E=>(E==null?void 0:E.product_id)===`gid://shopify/Product/${t}`)}).sort((f,x)=>{var w,v;return(+((w=x==null?void 0:x.data)==null?void 0:w.option_set_id)||0)-(+((v=f==null?void 0:f.data)==null?void 0:v.option_set_id)||0)})[0])==null?void 0:o.data;if(!Array.isArray(p==null?void 0:p.options))continue;i&&(i.id=p.option_set_id===void 0?void 0:String(p.option_set_id));const g=f=>Array.isArray(f==null?void 0:f.option_types)&&f.option_types.length>0,m=f=>{const x=String(f.title??"").replace(/balcony/gi,"Verandah"),w=f.option_types.length===1,v=f.type==="checkbox"||+f.multi_select==1||!+f.is_required&&w&&!/paint/i.test(x);return{title:x,multi:v,values:f.option_types.filter(E=>!(v&&/opening window/i.test(E.label??""))).map(E=>{var A;return{label:String(E.label??"").replace(/balcony/gi,"Verandah"),price:+E.additional_price||0,def:!!E.is_default,colour:(A=/#[0-9a-f]{6}/i.exec(String(E.color_code??E.colour_code??"")))==null?void 0:A[0]}})}},_={};for(const f of p.options){if(f.type!=="group")continue;const x=(a=(((r=Mp(f.conditions_serialized))==null?void 0:r.conditionOptions)??[]).find(v=>v.id==="variant"))==null?void 0:a.value;if(!x)continue;const w=((l=Mp(f.metadata))==null?void 0:l.childOptions)??[];_[x]=w.map(v=>p.options.find(E=>E.id===v)).filter(g).map(m)}if(!Object.keys(_).length&&!p.options.some(f=>f.type==="group"))for(const f of e)_[f]=p.options.filter(x=>x.is_active_option!==0&&g(x)).map(m);return _}return null}const yl={};function fS(n){return yl[n]??(yl[n]=(async()=>{const t=async a=>{const l=await fetch(a,{credentials:"omit",signal:AbortSignal.timeout(15e3)});if(!l.ok)throw new Error(`${l.status}`);return l},[e,i]=await Promise.all([t(`${ic}${n}.js`).then(a=>a.json()),t(`${ic}${n}`).then(a=>a.text())]),s=(e.variants??[]).flatMap(a=>{const l=/^\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*$/i.exec(a.title??"");return l?[{title:a.title,a:Math.max(+l[1],+l[2]),b:Math.min(+l[1],+l[2]),pounds:a.price/100,id:a.id,first:+l[1]}]:[]}),o={},r=_g(i,e.id,s.map(a=>a.title),o);if(!s.length||!r)throw new Error("no prices on the page");return{variants:s,groups:r,setId:o.id}})().catch(t=>{throw delete yl[n],t}))}function Ac(n,t){const e=Math.max(t.length,t.gable),i=Math.min(t.length,t.gable);return n.variants.find(s=>s.a===e&&s.b===i)??n.variants.filter(s=>s.a>=e&&s.b>=i).sort((s,o)=>s.a*s.b-o.a*o.b||s.pounds-o.pounds)[0]??null}function za(n,t){const e=Ac(n,t),i=t.length*t.gable;if(e)return n.groups[e.title]??[];const s=[...n.variants].sort((o,r)=>Math.abs(o.a*o.b-i)-Math.abs(r.a*r.b-i))[0];return(n.groups[s==null?void 0:s.title]??[]).map(o=>({...o,values:o.values.map(r=>({...r,price:0}))}))}const Tn=(n,t)=>t.test(n.title.trim()),or=(n,t)=>n.find(e=>Tn(e,t)),$e={treatment:/^treatment/i,paint:/paint/i,door:/^door$/i,felt:/roof(ing)? felt/i,roof:/^roof ?type$/i,opening:/opening window/i,verandah:/verandah|veranda/i,cladding:/^(cladding|type)$/i},gu=n=>/stable/i.test(n)?"stable":/53|double/i.test(n)?"double":/\b30\b/.test(n)?"wide":/\b26\b/.test(n)?"single":null,sc=n=>/epdm|rubber/i.test(n)?"epdm":/40|heavy/i.test(n)?"40kg":"20kg",oc=n=>/15\s*mm\s*heavy\s*duty/i.test(n.label),vg=(n,t)=>t.values.find(e=>n.clad==="heavy"?/heavy/i.test(e.label):n.clad==="super"?/super|loglap/i.test(e.label):/shiplap/i.test(e.label)),pS={"4x3":[1,0],"4x4":[1,1],"5x5":[2,1],"6x4":[2,2],"7x5":[3,2],"6x6":[2,1],"8x5":[4,2],"8x6":[4,3],"7x7":[3,2],"9x7":[4,3],"10x6":[4,3],"8x8":[4,3],"10x8":[4,3],"12x8":[6,4],"12x5":[4,4],"14x8":[6,5]},Mh=n=>/toughened/i.test(n.label);function wg(n,t,e){var s;const i=t?(s=pS[`${t.a}x${t.b}`])==null?void 0:s[e.roof==="pent"||e.roof==="rpent"?1:0]:0;return i&&n.price?Math.round(n.price/i*100)/100:n.price?8:0}const bp=n=>se.reduce((t,e)=>t+n.walls[e].openings.reduce((i,s)=>i+(s.kind==="window"?s.panes??1:0),0),0),mS=n=>se.some(t=>n.walls[t].openings.some(e=>e.kind==="window"&&e.opening));function _u(n,t){const e=za(n,t),i=[],s=or(e,$e.paint),o=or(e,$e.door),r=or(e,$e.felt),a=or(e,$e.verandah);return e.length&&(t.paint&&!(s!=null&&s.values.some(l=>l.label===t.paint))&&(t.paint=null,i.push("We don't hand paint this one, so the paint has come off.")),o&&!/^sd/.test(t.door)&&!o.values.some(l=>gu(l.label)===t.door)&&(t.door="single",i.push("That door isn't offered at this size, so it's gone back to the 26 inch one.")),r&&!r.values.some(l=>sc(l.label)===t.felt)&&(t.felt=sc(r.values[0].label),i.push("That roof covering isn't offered on this one, so it's gone back to the standard felt.")),t.verandahFt&&!(a!=null&&a.values.some(l=>parseInt(l.label,10)===t.verandahFt))&&(t.verandahFt=0,i.push("There's no verandah on this one."))),i}function vu(n,t,e,i){var _;const s=Ac(n,t);if(!s)return{total:null,lines:[],why:"This is bigger than our standard sizes. We'll quote for your complete design."};const o=za(n,t),r=t.kind==="summer"?`${t.model} summer house`:t.kind==="potting"?"Potting shed":`${{weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy duty",super:"Super Duty"}[t.clad]} shed`,a=`${Math.max(t.length,t.gable)} x ${Math.min(t.length,t.gable)}`,l=s.a===Math.max(t.length,t.gable)&&s.b===Math.min(t.length,t.gable),c=[{label:`${r}, ${a}${l?"":", made to size"}`,price:s.pounds}],d=[];let h=s.pounds;const u=(f,x)=>{x>0&&c.push({label:f,price:Math.round(x*100)/100})};if(t.extraIn){const f=Math.round(s.pounds*5*(t.extraIn/4))/100;u(`${t.extraIn}in extra height`,f),d.push({title:"Extra height",label:`+${t.extraIn}in Extra Height`,price:f})}let p;for(const f of o){let x;if(!Tn(f,$e.roof)){if(Tn(f,$e.opening)){if(t.kind==="summer"&&t.model==="Stamford"&&mS(i)){const w=((_=f.values.find(v=>/^yes/i.test(v.label)))==null?void 0:_.price)??0;u("Opening windows",w),d.push({title:"Opening joinery windows",label:"Yes",price:w})}continue}if(Tn(f,$e.paint))x=t.paint?f.values.find(w=>w.label===t.paint):void 0;else if(Tn(f,$e.treatment))x=t.paint?void 0:f.values.find(w=>(t.treatment==="complete"?/complete/i:t.treatment==="base"?/base/i:/^no\b/i).test(w.label));else if(Tn(f,$e.door))x=f.values.find(w=>gu(w.label)===t.door);else if(Tn(f,$e.felt))x=f.values.find(w=>sc(w.label)===t.felt);else if(Tn(f,$e.verandah))x=t.verandahFt?f.values.find(w=>parseInt(w.label,10)===t.verandahFt):void 0;else if(Tn(f,$e.cladding))x=vg(t,f);else{const w=t.picks[f.title]??(f.multi?[]:f.values.filter(v=>v.def).map(v=>v.label));for(const v of f.values)if(w.includes(v.label)){const E=Mh(v)?wg(v,s,t)*bp(i):v.price;u(Mh(v)?`Toughened glass, ${bp(i)} panes`:f.multi||/delivery/i.test(f.title)?v.label:`${f.title}: ${v.label}`,E),/^no(ne)?\b/i.test(v.label)||d.push({title:f.title,label:v.label,price:Math.round(E*100)/100})}if(t.kind==="summer"&&t.clad==="heavy"){const v=f.values.find(oc);v&&(u("15mm heavy duty cladding",v.price),h+=v.price)}continue}x&&Tn(f,$e.cladding)?h+=x.price:x&&!/^no\b/i.test(x.label)&&d.push({title:Tn(f,$e.paint)?"Hand Painted":f.title,label:x.label,price:x.price}),x&&u(Tn(f,$e.paint)?`Hand painted ${x.label}`:Tn(f,$e.felt)?t.felt==="epdm"?"EPDM rubber roof":`${x.label} felt`:Tn(f,$e.door)?`${x.label} door`:x.label,x.price)}}t.kind==="summer"&&t.model!=="Stamford"&&t.clad==="heavy"&&!o.some(f=>f.values.some(oc))&&(p="Heavy duty on this summer house is priced by the office.");const g=$h(e,i,{openers:!(t.kind==="summer"&&t.model==="Stamford")});t.kind!=="summer"&&/^sd/.test(t.door)&&d.push({title:"Door",label:t.door==="sd2"?"Super Duty Double Door":"Super Duty Door",price:0});for(const f of g.priced??[])c.push({label:f.label,price:f.price}),d.push({title:"Builder extras",label:f.what,price:f.price,n:f.n});const m=c.find(f=>/golden brown|^complete$/i.test(f.label));return m&&(c[0]={label:`${c[0].label}, treated golden brown`,price:Math.round((c[0].price+m.price)*100)/100},c.splice(c.indexOf(m),1)),p?{total:null,lines:[],why:p}:{total:Math.round(c.reduce((f,x)=>f+x.price,0)*100)/100,lines:c,base:h,chosen:d}}const Os=n=>`£${n.toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2})}`,gS=n=>/loglap/i.test(n)?"loglap":/heavy/i.test(n)?"heavy":/cedar/i.test(n)?"cedar":/composite/i.test(n)?"composite":null,Ml={};function _S(n){const t=`${n.toLowerCase()}-studio`;return Ml[t]??(Ml[t]=(async()=>{const e=async r=>{const a=await fetch(r,{credentials:"omit",signal:AbortSignal.timeout(15e3)});if(!a.ok)throw new Error(`${a.status}`);return a},[i,s]=await Promise.all([e(`${ic}${t}.js`).then(r=>r.json()),e(`${ic}${t}`).then(r=>r.text())]),o=vS(i);if(!o.length)throw new Error("no sizes");return{variants:o,groups:_g(s,i.id,[...new Set(o.map(r=>`${r.length}x${r.depth}`))])??{}}})().catch(e=>{throw delete Ml[t],e}))}function vS(n){return(n.variants??[]).flatMap(t=>{var o;const e=/^\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*$/i.exec(t.option1??""),i=gS(t.option2??""),s=(o=/^\s*(essential|plus|ultimate)/i.exec(t.option3??""))==null?void 0:o[1].toLowerCase();return e&&i&&s&&t.available!==!1?[{id:+t.id,length:+e[1],depth:+e[2],clad:i,pack:s,pounds:+t.price/100,was:(+t.compare_at_price||0)/100}]:[]})}const wu=(n,t,e=t.pack)=>n.variants.find(i=>i.length===t.length&&i.depth===t.depth&&i.clad===t.clad&&i.pack===e)??null,$a=(n,t)=>!n||n.variants.some(e=>e.length===t.length&&e.depth===t.depth);function xg(n,t){const e=[...n.variants].sort((i,s)=>Math.abs(i.length-t.length)+Math.abs(i.depth-t.depth)-Math.abs(s.length-t.length)-Math.abs(s.depth-t.depth))[0];return e?n.groups[`${e.length}x${e.depth}`]??[]:[]}const xu=(n,t)=>xg(n,t).flatMap(e=>e.values).find(e=>/ground\s*screw/i.test(e.label))??null,Fl=(n,t,e)=>{var i;return n?((i=xg(n,t).find(s=>e.test(s.title)))==null?void 0:i.values)??[]:[]},rs=n=>`£${n.toLocaleString("en-GB",Number.isInteger(n)?{}:{minimumFractionDigits:2,maximumFractionDigits:2})}`,Bi=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),bh=(n,t,e,i)=>`<button type="button" class="sw${i?" sel":""}" data-c="${n}" data-v="${Bi(t)}"${i?' aria-pressed="true"':""}><i style="background:${e}"></i>${Bi(t)}</button>`,Qe=(n,t,e,i=!1,s="")=>`<button type="button" class="optbtn${i?" sel":""}" data-c="${n}" data-v="${Bi(t)}"${i?' aria-pressed="true"':""}${s}>${e}</button>`,Dn=(n,t="")=>`<div class="optrow${t}">${n}</div>`,Hn=n=>`<div class="plbl">${Bi(n)}</div>`,Fs=n=>`<div class="tip">${n}</div>`,la=n=>n>0?` <span class="pr">+${Os(n)}</span>`:"",Qr=(n,t,e,i)=>`<details class="acc" ${n.open.has(t)?"open":""} data-sec="${t}"><summary>${e}</summary><div class="accbody">${i}</div></details>`;function yg(n){return`<div class="topchoice">${Hn("Building type")}${Dn(Qe("kind","shed","Shed",n==="shed")+Qe("kind","summer","Summer House",n==="summer")+Qe("kind","potting","Potting Shed",n==="potting"))}
    ${Dn(Qe("kind","garden","Garden Rooms",n==="garden"))}</div>`}function wS(n,t,e){if(n.state==="loading")return'<b class="big-price wait">Getting the price</b>';if(!n.product)return`<b class="big-price">Contact us for a price</b><small>We couldn't reach the price list just now. Your design still works.</small>`;const i=vu(n.product,n.c,t,n.rec);return i.total===null?`<b class="big-price">Contact us for a quote</b><small>${Bi(i.why)}</small>`:`<b class="big-price">${Os(i.total)}</b><button type="button" class="link" data-c="summary" aria-expanded="${e}">${e?"Hide what's included ▴":"See what's included ▾"}</button>
    ${e?`<div class="sum">${i.lines.map(s=>`<div><span>${Bi(s.label)}</span><span>${Os(s.price)}</span></div>`).join("")}</div>`:""}`}function xS(n){const{c:t}=n,e=t.metres,i=r=>e?(r*.3048).toFixed(2):String(Math.round(r*100)/100),s=(r,a,l)=>`<label class="field"><span>${a} (${e?"m":"ft"})</span><input type="number" name="${r}" value="${i(l)}" min="${e?.9:3}" max="${e?12:40}" step="${e?.1:1}" inputmode="decimal"></label>`,o=Dn(Qe("unit","ft","Feet",!e)+Qe("unit","m","Metres",e));return Lr(t)?o+Dn(Tl.map(r=>Qe("corner",String(r),`${i(r)} x ${i(r)}`,t.length===r)).join(""))+Fs("The size is along each of the two back walls, from the corner it stands in."):o+`<div class="fields">${s("width","Width",Ec(t))}${s("depth","Depth",Tc(t))}</div>`}function yS(n){if(Lr(n.c))return Hn("Doors and windows")+Fs("Double doors across the corner, and a tall opening window in the middle of each side. They come as they are on this one.");const{rec:t,c:e}=n,i=p0(t),s=m0(t),o=Ua(t)&&!t.summer&&!t.potting,r=(c,d,h,u)=>Dn(`${Qe(c,"-1","−",!1,` aria-label="${h}"`)}<span class="optbtn sel count" aria-live="polite">${d}</span>${Qe(c,"1","+",!1,` aria-label="${u}"`)}`);let a=Hn("Windows")+r("windows",`${i} window${i===1?"":"s"}`,"One fewer window","One more window")+Fs(o?"Windows side by side are made as one frame of up to four. Drag a window along its wall to move it.":"Use + and − to change how many, then drag them along the walls to where you want them.");const l=se.filter(c=>t.walls[c].openings.some(d=>d.kind==="window"));if(l.length){const c=d=>He(t)&&(d==="left"||d==="right")?`${d==="left"?"Left":"Right"} end`:`${d[0].toUpperCase()}${d.slice(1)} wall`;a+=`<div class="aligns">${Hn("Position windows")}${l.map(d=>{const h=t.walls[d].openings.reduce((p,g)=>p+(g.kind==="window"?o?g.panes??1:1:0),0),u=d==="left"?[["right","Towards front"],["middle","Centre"],["left","Towards back"]]:d==="right"?[["left","Towards front"],["middle","Centre"],["right","Towards back"]]:[["left","Towards left"],["middle","Centre"],["right","Towards right"]];return`<div class="atitle">${c(d)} · ${h} window${h===1?"":"s"}</div>${Dn(u.map(([p,g])=>Qe("align",`${d}:${p}`,g)).join(""))}`}).join("")}</div>`,a+=Hn("Opening windows")+r("openers",`${s} of ${t.summer||t.potting||!o?i:se.reduce((d,h)=>d+t.walls[h].openings.filter(u=>u.kind==="window").length,0)} opening`,"One fewer opening window","One more opening window")+Fs(`Click any window on the building to choose which ones open.${e.kind==="shed"&&!o?" Standard windows are fixed, so an opening one is made as a joinery window.":""}`)}return a}const MS={No:"None"};function bS(n){var u,p;const{c:t,product:e}=n,i=e?za(e,t):SS(t),s=e?Ac(e,t):null;let o=yS(n);const r=g=>or(i,g),a=g=>g>4?" wrap":"",l=r($e.treatment),c=r($e.paint);if(t.kind==="summer")o+=Hn("Treatment")+Fs("Every summer house is treated before it leaves us, so there's nothing to add.");else if(l){const g=((u=l.values.find(_=>/complete/i.test(_.label)))==null?void 0:u.price)??0,m=_=>g>_?` <span class="pr">−${Os(g-_)}</span>`:"";o+=Hn(l.title)+(t.paint?Dn('<span class="optbtn sel">Full treatment, included with paint</span>'):Dn([...l.values].sort((_,f)=>f.price-_.price).map(_=>{const f=/complete/i.test(_.label)?"complete":/base/i.test(_.label)?"base":"no";return Qe("treatment",f,f==="complete"?"Golden brown, as standard":f==="base"?`Base only${m(_.price)}`:`Untreated${m(_.price)}`,t.treatment===f)}).join("")))}if(c){const g=((p=c.values[0])==null?void 0:p.price)??0;o+=Hn(c.title)+Dn(Qe("paint","","None",!t.paint))+`<div class="swatches">${c.values.map(m=>bh("paint",m.label,Mo[m.label]??m.colour??"#ccc",t.paint===m.label)).join("")}</div>`+Fs(`${g?`Hand painting is +${Os(g)} at this size${t.kind==="summer"?"":", and includes full treatment"}.`:""}`)}if(t.kind!=="summer"){const g=r($e.door),m=t.clad==="super"&&t.kind==="shed"?["sd2","sd"]:["single","stable","wide","double"],_=g&&!/^sd/.test(m[0])?g.values.flatMap(f=>{const x=gu(f.label);return x?[{k:x,label:f.label,price:f.price}]:[]}):m.map(f=>({k:f,label:Vs[f].button,price:0}));o+=Hn("Door")+Dn(_.filter(f=>ec(t,f.k)).map(f=>Qe("door",f.k,Bi(f.label)+la(f.price),t.door===f.k)).join(""))}const d=r($e.verandah);d&&t.kind==="summer"&&t.model!=="Stamford"&&(o+=Hn(d.title)+Dn(d.values.map(g=>{const m=parseInt(g.label,10)||0;return Qe("verandah",String(m),Bi(m?`${m}ft`:"None")+la(g.price),t.verandahFt===m)}).join("")));const h=r($e.felt);h&&(o+=Hn(h.title)+Dn(h.values.map(g=>{const m=sc(g.label);return Qe("felt",m,Bi(g.label.replace(/ upgrade$/i,""))+la(g.price),t.felt===m)}).join("")));for(const g of i){if(Object.values($e).some(f=>Tn(g,f)))continue;const m=g.values.filter(f=>!oc(f));if(!m.length)continue;const _=t.picks[g.title]??[];o+=Hn(g.title)+Dn(m.map(f=>{const x=g.multi||_.length?_.includes(f.label):f.def||!m.some(v=>v.def)&&f===m[0],w=Mh(f)?f.price?` <span class="pr">+${Os(wg(f,s,t))} per window</span>`:"":la(f.price);return Qe("pick",`${g.multi?"m":"s"}:${g.title}:${f.label}`,Bi(MS[f.label]??f.label)+w,x)}).join(""),a(m.length))}return o}const SS=n=>{const t=(s,o,...r)=>({title:s,multi:o,values:r.map((a,l)=>({label:a,price:0,def:!o&&l===0}))}),e={title:"Hand Painted",multi:!1,values:[["Anthracite","#343643"],["Battleship Grey","#515662"],["Black","#1e191b"],["Forest Green","#5a685c"],["French Grey","#c8c8ab"],["Gardenia","#fffbe8"],["Light Grey","#c4c3c8"],["Sage Green","#97a58c"]].map(([s,o])=>({label:s,price:0,def:!1,colour:o}))},i=[t("Delivery and Assembly",!1,"Delivery Only","Delivery & Assembly"),t("Groundworks",!0,"Groundscrew Base")];return Lr(n)?[e,t("Roofing Felt",!1,"20kg","40kg","EPDM Rubber roof upgrade"),t("Add-ons",!0,"Timber Frame Base"),...i]:n.kind==="summer"?[e,t("Verandah",!1,"No Verandah","2' Verandah","3' Verandah","4' Verandah"),t("Roofing Felt",!1,"20kg","40kg","EPDM Rubber roof upgrade"),...i]:[t("Treatment",!1,"No","Base Only","Complete 'golden brown' treatment"),e,t("Roofing Felt",!1,...n.clad==="super"?[]:["20kg"],"40kg","EPDM Rubber roof upgrade"),t("Full Length Shelf",!1,"No","1","2"),t("Add-ons",!0,"3×3 Treated Bearers","Internal Breathable Lining","Toughened Glass"),...i]};function ES(n){const{c:t}=n,e=h=>`<div class="optstack">${h}</div>`,i=rg(t),s=t.kind==="shed"?["pent","rpent","apex","rapex"]:["pent","apex"],o=n.product?za(n.product,t):[],r=or(o,$e.cladding),a=o.flatMap(h=>h.values).find(oc),l=h=>{var u;return la(r&&((u=vg({...t,clad:h},r))==null?void 0:u.price)||(t.kind==="summer"&&h==="heavy"?(a==null?void 0:a.price)??0:0))},c=t.kind==="summer"?`<div class="topchoice">${Hn("Summer house")}${Dn(pu.map(h=>Qe("model",h,h,t.model===h)).join("")," wrap")}</div>`:"";let d=yg(t.kind)+c+Qr(n,"size","Size",xS(n));return Lr(t)||(d+=Qr(n,"height","Height",e(Bb.map(([h,u])=>Qe("height",String(h),u,t.extraIn===h)).join(""))+Fs("Extra height adds 5% of the building price for every 4in."))+Qr(n,"roof","Roof type",e(s.map(h=>Qe("roof",h,Ir[h],t.roof===h,i&&/^r/.test(h)?" disabled":"")).join(""))+(t.kind==="shed"?Fs(i?"The low side of a weatherboard shed is 5ft 6in, too low for a door. Add 8in of height to have the roof reversed.":"Reverse Pent has the door on the low side. Reverse Apex has it on the long side, under the eaves."):""))),t.kind==="summer"?d+=`<div class="topchoice">${Hn("Cladding")}${Dn(Qe("clad","shiplap","Shiplap 12mm",t.clad!=="heavy")+Qe("clad","heavy","Heavy Duty 15mm"+l("heavy"),t.clad==="heavy"))}</div>`:d+=Qr(n,"clad","Cladding",e((t.kind==="potting"?["shiplap","heavy","super"]:["weatherboard","shiplap","heavy","super"]).map(h=>Qe("clad",h,Cr[h].button+l(h),t.clad===h)).join(""))),d+Qr(n,"options","Options &amp; extras",bS(n))}const ds=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Es=(n,t,e,i=!1,s="")=>`<button type="button" class="optbtn${i?" sel":""}" data-c="${n}" data-v="${ds(t)}"${i?' aria-pressed="true"':""}${s}>${e}</button>`,Ts=n=>`<div class="plbl">${ds(n)}</div>`,Sp=n=>`<div class="tip">${n}</div>`,Bl=n=>{const t=Math.floor(n+1e-6),e=Math.round((n-t)*12);return e?`${t}ft ${e}in`:`${t}ft`},zl=n=>`${(n*.3048).toFixed(2)}m`,Sh=n=>{const t=n.metres?zl:Bl;return`${t(n.length)} x ${t(n.depth)}`},yu=n=>[...$a(n.product,n.c)?[]:["Your own size"],...$1(n.standard,n.rec)];function TS(n){const{c:t,product:e}=n,i=yu(n);if(i.length)return`<b class="big-price">Contact us for a quote</b><small>We price these ourselves: ${ds([...new Set(i)].join(", ").toLowerCase())}. Carry on until it's how you want it, then press the button at the bottom, or call us on <a href="tel:01858575618">01858 575618</a>, and we'll quote for the lot.</small>`;if(n.state==="loading")return'<b class="big-price wait">Getting the price</b>';if(!e)return`<b class="big-price">Contact us for a price</b><small>We couldn't reach the price list just now. Your design still works.</small>`;const s=wu(e,t),o=t.base?xu(e,t):null;return s?`<b class="big-price">${rs(s.pounds+((o==null?void 0:o.price)??0))}</b><small>${t.model} Studio ${Sh(t)}, ${Ti[t.clad].label}, ${Fi[t.pack].label}${o?` (${rs(s.pounds)} + ${ds(o.label.toLowerCase())} ${rs(o.price)})`:""}.${s.was>s.pounds?` Was ${rs(s.was+((o==null?void 0:o.price)??0))}.`:""} Includes VAT.</small>`:`<b class="big-price">Contact us for a price</b><small>We don't have a price for this combination. Try another cladding or package.</small>`}const Qi=n=>`<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M0 8h64v48H0z" fill="#e4e5df"/><path d="M0 16h64M0 24h64M0 32h64M0 40h64M0 48h64" stroke="#cfd1c8"/><path d="M0 0h64v8H0z" fill="#5b6452"/>${n}</svg>`,eo=(n,t,e,i,s="")=>`<rect x="${n}" y="${t}" width="${e}" height="${i}" fill="#a9bcc0" stroke="#2f3639" stroke-width="2.6"/>${s}`,As=(n,t=2.2)=>`<path d="${n}" stroke="#2f3639" stroke-width="${t}" fill="none"/>`,bl=(n,t,e,i)=>{let s="";for(let o=1;o<3;o++)s+=`M${n+e*o/3} ${t}v${i}`;for(let o=1;o<3;o++)s+=`M${n} ${t+i*o/3}h${e}`;return`<path d="${s}" stroke="#eef1ef" stroke-width=".8"/>`},AS={win1000:Qi(eo(21,14,22,41)),win600:Qi(eo(25,14,14,41,As("M25 34h14"))),winLeaded:Qi(eo(17,17,30,22,bl(19,19,12,18)+bl(33,19,12,18)+As("M32 17v22"))),corner:Qi(`<path d="M44 8h20v48H44z" fill="#d3d5cd"/>${eo(14,18,30,21,As("M29 18v21"))}<path d="M44 18l14 2v17l-14 2z" fill="#8fa3a8" stroke="#2f3639" stroke-width="2.4"/>${As("M44 17v23",4)}`),doorDouble:Qi(eo(16,14,32,41,As("M32 14v41",4)+As("M29 35v4M35 35v4",1.6))),doorLeaded:Qi(eo(16,14,32,41,bl(18,16,12,17)+bl(34,16,12,17)+'<path d="M16 35h32v20H16z" fill="#3c4447"/>'+As("M32 14v41",3))),doorSingle:Qi(eo(23,14,18,41,As("M38 35v4",1.8))),light:Qi('<path d="M29 24h6v14h-6z" fill="#1c1b1a"/><path d="M29 24l-5-11h16l-5 11zM29 38l-6 14h18l-6-14z" fill="#fff0c2" opacity=".85"/>'),ac:Qi('<rect x="13" y="28" width="38" height="24" rx="2" fill="#f3f4f2" stroke="#9aa09c"/><circle cx="26" cy="40" r="9" fill="#3a3d3c"/><circle cx="26" cy="40" r="5.5" fill="none" stroke="#e8eae7"/><path d="M40 33h8M40 37h8M40 41h8" stroke="#b9beb9"/>')},Eh=(n,t,e)=>e?`at the front ${e==="R"?"right":"left"} corner`:`on the ${Ra[t]}`;function RS(n){var k;const{c:t,product:e,rec:i}=n,s=(C,z,V)=>`<details class="acc" ${n.open.has(C)?"open":""} data-sec="${C}"><summary>${z}</summary><div class="accbody">${V}</div></details>`,o=Ti[t.clad],r=yu(n);let a=yg("garden")+`<div class="topchoice">${Ts("Studio")}<div class="optgrid three">${Ba.map(C=>Es("studio",C,C,t.model===C)).join("")}</div></div>`;const l=C=>t.metres?`${zl(C)}<small>${Bl(C)}</small>`:`${Bl(C)}<small>${zl(C)}</small>`,c=(C,z)=>C-z,d=e?[...new Set(e.variants.map(C=>C.length))].sort(c):[t.length],h=e?[...new Set(e.variants.filter(C=>C.length===t.length||!d.includes(t.length)).map(C=>C.depth))].sort(c):[t.depth],u=ma(e,t),p=C=>t.metres?(C*.3048).toFixed(2):String(Math.round(C*100)/100),g=t.metres?"m":"ft",m=t.metres?zl:Bl,_=(C,z,V)=>`<label class="field"><span>${z} (${g})</span><input type="number" name="${C}" value="${p(V)}" step="${t.metres?.1:.5}" inputmode="decimal"></label>`;a+=s("size","Size",`<div class="optrow">${Es("runit","ft","Feet",!t.metres)}${Es("runit","m","Metres",t.metres)}</div>
    ${Ts("Length, across the front")}<div class="optgrid five">${d.map(C=>Es("rlength",String(C),l(C),t.length===C)).join("")}</div>
    ${Ts("Depth, front to back")}<div class="optgrid five">${h.map(C=>Es("rdepth",String(C),l(C),t.depth===C)).join("")}</div>
    ${Ts("Or type your own size")}<div class="fields">${_("rlength","Length",t.length)}${_("rdepth","Depth",t.depth)}</div>
    <p class="note">${$a(e,t)?`Any size from ${m(u[0])} x ${m(u[1])} up to ${m(40)} x ${m(40)}. We quote for anything that isn't one of the sizes above.`:"This is your own size, so we'll quote for it. Press a size above to go back to a priced one."}</p>`);const f=Fl(e,t,/paint/i),x=Fl(e,t,/composite/i),w=o.colours==="paint"?f.length?f.map(C=>[C.label,Mo[C.label]??C.colour??"#ccc"]):Object.entries(Mo):o.colours?x.length?x.map(C=>[C.label,ql[C.label]??"#999"]):Object.entries(ql):[];a+=s("clad","Cladding and colour",`<div class="optgrid two">${Object.keys(Ti).map(C=>Es("rclad",C,`${Ti[C].label}<small>${Ti[C].note}</small>`,t.clad===C)).join("")}</div>
    ${w.length?`${Ts("Colour")}<div class="swatches">${w.map(([C,z])=>bh("rcolour",C,z,t.colour===C)).join("")}</div>`:'<p class="note">Cedar is finished with a UV protective clear coat.</p>'}`);const v=Fl(e,t,/laminate/i).map(C=>C.label),E=C=>`#${C.toString(16).padStart(6,"0")}`;a+=s("pack","Package",`<div class="packs">${Object.keys(Fi).map(C=>{const z=!r.length&&e?wu(e,t,C):null;return`<button type="button" class="pack${t.pack===C?" sel":""}" data-c="rpack" data-v="${C}"${t.pack===C?' aria-pressed="true"':""}><span class="pk"><b>${Fi[C].label}</b><b>${z?rs(z.pounds):""}</b></span><ul>${Fi[C].includes(t.clad).map(V=>`<li>${V}</li>`).join("")}</ul></button>`}).join("")}</div>${Fi[t.pack].laminate?`${Ts("Laminate floor")}<div class="swatches">${(v.length?v:Object.keys(Xl)).map(C=>bh("rfloor",C,E(Xl[C]??12101004),t.floor===C)).join("")}</div>`:""}
    <p class="note">Electrical packages are the wiring inside. Connecting it to your house is arranged separately. Press Roof off to see inside.</p>`);const A=e?xu(e,t):null;a+=s("base","Base",`<button type="button" class="tickrow${t.base?" sel":""}" data-c="rbase" data-v="" role="checkbox" aria-checked="${t.base}"><i></i><span>${ds((A==null?void 0:A.label)??"Groundscrew Base")}</span><b>${A&&!r.includes("Your own size")?`+ ${rs(A.price)}`:""}</b></button>
    <p class="note">${t.base?"On a timber frame on ground screws, which we supply and fit.":"It needs a firm, level base. Add the ground screw base and we'll supply and fit it."}</p>`);const T=new Map(cs(n.standard).map(C=>[C.id,C])),I=cs(i).map(C=>{const z=T.get(C.id),V=z&&(z.wall!==C.wall||Math.abs(z.o.fromLeftIn-C.o.fromLeftIn)>.2),Z=C.o.corner?"1200 + 600":`${Math.round(C.o.widthIn*25.4)} × ${Math.round(C.o.heightIn*25.4)}`;return`<div class="placed${n.selected===C.id?" sel":""}"><div class="row" data-c="rselect" data-v="${C.id}"><span class="nm">${ds(C.o.label??C.o.kind)}<br><small>${Z}mm, ${Eh(n,C.wall,C.o.corner)}${z?V?" · moved":"":" · added"}</small></span>
      ${C.o.kind==="door"?Mg(C.id,C.o):""}<button type="button" class="rm" data-c="rremove" data-v="${C.id}">Remove</button></div></div>`}).join(""),M=cu(n.standard,i),y=(C,z,V,Z,W)=>`<button type="button" class="tile${W?" off":""}" data-c="radd" data-v="${C}"${W?' aria-disabled="true"':""}>${AS[C]}<b>${z}</b><small>${V}</small>${Z?`<small class="fr">${Z}</small>`:""}${W?`<small class="why">${W}</small>`:""}</button>`,b=r.some(C=>C!=="Your own size")||cs(i).some(C=>{const z=T.get(C.id);return!z||z.wall!==C.wall||Math.abs(z.o.fromLeftIn-C.o.fromLeftIn)>.2||pr(z.o)!==pr(C.o)});a+=s("items","Doors and windows",`${Sp("Drag a door or window along the wall, or round the corner onto the next one. Moving them doesn't change your price. Adding one or taking one out means we'll quote for it.")}
    <div class="gaptop">${I}</div>
    ${M.length?Ts("Taken out")+M.map(C=>`<div class="placed"><div class="row still"><span class="nm">${ds(C.o.label??C.o.kind)}<br><small>was ${Eh(n,C.wall,C.o.corner)}</small></span><button type="button" class="b" data-c="rback" data-v="${C.id}">Put back</button></div></div>`).join(""):""}
    ${sp(i)||b?`<div class="optrow gaptop">${sp(i)?Es("rflip","","Flip left to right"):""}${b?Es("rreset","","Back to the standard layout"):""}</div>`:""}
    ${Ts("Add a door or window")}<p class="note">Press one to put it on the wall you're looking at, then drag it where you want it.</p>
    <div class="tiles">${Object.keys(pn).map(C=>y(C,pn[C].label,pn[C].size,pn[C].from,O1(i,C)?"":C==="corner"?"Needs a clear front corner":"No room left")).join("")}</div>`);const P=((k=i.studio)==null?void 0:k.outside)??[];return a+=s("extras","Lights and air conditioning",`${Sp("We price these ourselves, so adding one means we'll quote for it.")}
    <div class="gaptop">${P.map(C=>`<div class="placed${n.selected===C.id?" sel":""}"><div class="row" data-c="rselect" data-v="${C.id}"><span class="nm">${Vn[C.kind].label}<br><small>${C.kind==="ac"?"unit outside and unit inside, ":"outside, "}on the ${Ra[C.wall]}</small></span><button type="button" class="rm" data-c="rremove" data-v="${C.id}">Remove</button></div></div>`).join("")}</div>
    <div class="tiles">${["light","ac"].map(C=>y(C,Vn[C].label,Vn[C].note,"",P.filter(z=>z.kind===C).length>=Vn[C].most?C==="ac"?"Already added":"No more can be shown":"")).join("")}</div>`),a}const ma=(n,t)=>n?[Math.min(...n.variants.map(e=>e.length)),Math.min(...n.variants.map(e=>e.depth))]:Aa[t.model],Mg=(n,t)=>`<select class="glass" data-glass="${n}" aria-label="Glass in the ${ds(t.label??"door").toLowerCase()}">${Object.keys(Yl).map(e=>`<option value="${e}"${pr(t)===e?" selected":""}>${Yl[e]}</option>`).join("")}</select>`;function CS(n){var r,a;const t=(a=(r=n.rec.studio)==null?void 0:r.outside)==null?void 0:a.find(l=>l.id===n.selected),e=cs(n.rec).find(l=>l.id===n.selected);if(!t&&!e)return null;const i=(t==null?void 0:t.wall)??e.wall,s=e==null?void 0:e.o.corner,o=[["front","Front"],["right","Right"],["back","Back"],["left","Left"]];return`<div class="bar-h"><b>${ds(t?Vn[t.kind].label:e.o.label??e.o.kind)}</b> <span>${Eh(n,i,s)}.${s?"":" Drag it to move it."}</span><button type="button" class="rm" data-c="rremove" data-v="${n.selected}">Remove</button><button type="button" class="x" data-c="rselect" data-v="${n.selected}" aria-label="Close">&times;</button></div>
    ${s?"":`<div class="op-c"><div class="fld"><span>Wall</span><div class="seg">${o.map(([l,c])=>`<button type="button" class="s${l===i?" on":""}" data-c="rwall" data-v="${n.selected}:${l}">${c}</button>`).join("")}</div></div>${(e==null?void 0:e.o.kind)==="door"?`<div class="fld"><span>Glass</span>${Mg(e.id,e.o)}</div>`:""}</div>`}`}const IS=["widthIn","heightIn","fromLeftIn","panes","transomIn","sillIn","midrailIn","lightIn"],LS=["opening","casement","topHung","leaded","added"],PS=["type","label","hinges","glass","corner","id"],rc=(n,t=60)=>typeof n=="string"?n.replace(/[^\w .,()'×+/-]/g,"").slice(0,t):"",Dr=(n,t,e)=>typeof n=="number"&&Number.isFinite(n)?Math.min(e,Math.max(t,n)):null,qn=(n,t,e)=>t.includes(n)?n:e;function DS(n){if(!n||typeof n!="object"||n.kind!=="door"&&n.kind!=="window")return null;const t={kind:n.kind};for(const e of IS){const i=Dr(n[e],0,480);i!==null&&(t[e]=i)}for(const e of LS)typeof n[e]=="boolean"&&(t[e]=n[e]);for(const e of PS){const i=rc(n[e]);i&&(t[e]=i)}return t.glass&&!(t.glass in Yl)&&delete t.glass,t.corner&&t.corner!=="L"&&t.corner!=="R"&&delete t.corner,t.widthIn>5&&t.heightIn>5&&t.fromLeftIn!==void 0&&t.id?t:null}function Ep(n){if(!n||typeof n!="object")return;const t={};for(const e of se){if(!Array.isArray(n[e])||n[e].length>40)return;const i=n[e].map(DS).filter(s=>!!s);if(i.length!==n[e].length)return;t[e]=i}return t}const kS=Object.keys(Mo);function bg(n){const t=Sc,e={...t,picks:{}};if(e.kind=qn(n==null?void 0:n.kind,["shed","summer","potting"],"shed"),e.model=qn(n==null?void 0:n.model,pu,t.model),e.roof=qn(n==null?void 0:n.roof,Object.keys(Ir),"apex"),e.clad=qn(n==null?void 0:n.clad,Object.keys(Cr),"shiplap"),e.length=Dr(n==null?void 0:n.length,3,40)??t.length,e.gable=Dr(n==null?void 0:n.gable,3,40)??t.gable,e.extraIn=qn(n==null?void 0:n.extraIn,[0,4,8,12],0),e.door=qn(n==null?void 0:n.door,Object.keys(Vs),"single"),e.treatment=qn(n==null?void 0:n.treatment,["no","base","complete"],"complete"),e.paint=kS.includes(n==null?void 0:n.paint)?n.paint:null,e.felt=qn(n==null?void 0:n.felt,["20kg","40kg","epdm"],"20kg"),e.verandahFt=qn(n==null?void 0:n.verandahFt,[0,2,3,4],0),e.metres=(n==null?void 0:n.metres)===!0,n!=null&&n.picks&&typeof n.picks=="object")for(const[i,s]of Object.entries(n.picks).slice(0,20))Array.isArray(s)&&!/^(__proto__|constructor|prototype)$/.test(i)&&(e.picks[i.slice(0,80)]=s.filter(o=>typeof o=="string").slice(0,12).map(o=>o.slice(0,80)));return yi(e),e}function Mu(n){const t=Ta,e=qn(n==null?void 0:n.model,Ba,t.model),[i,s]=Aa[e],o={model:e,length:Dr(n==null?void 0:n.length,i,40)??i,depth:Dr(n==null?void 0:n.depth,s,40)??s,clad:qn(n==null?void 0:n.clad,Object.keys(Ti),t.clad),colour:rc(n==null?void 0:n.colour,30),pack:qn(n==null?void 0:n.pack,Object.keys(Fi),t.pack),floor:qn(n==null?void 0:n.floor,Object.keys(Xl),t.floor),base:(n==null?void 0:n.base)===!0,metres:(n==null?void 0:n.metres)===!0};return Vm(o),o}const US=n=>(Array.isArray(n)?n:[]).slice(0,13).flatMap(t=>{const e=Dr(t==null?void 0:t.atIn,0,480);return e!==null&&(t.kind==="light"||t.kind==="ac")&&se.includes(t.wall)&&rc(t.id)?[{kind:t.kind,wall:t.wall,atIn:e,id:rc(t.id)}]:[]});function NS(n,t){if(!t)return n;const e=JSON.parse(JSON.stringify(n));for(const i of se)e.walls[i].openings=t[i];return fc(e).length?n:e}const OS=n=>btoa(Array.from(n,t=>String.fromCharCode(t)).join("")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),FS=n=>Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0)),Sg=async(n,t,e=1/0)=>{const i=new Blob([n]).stream().pipeThrough(t).getReader(),s=[];let o=0;for(;;){const{done:l,value:c}=await i.read();if(l)break;if(o+=c.length,o>e)throw i.cancel(),new Error("too big");s.push(c)}const r=new Uint8Array(o);let a=0;for(const l of s)r.set(l,a),a+=l.length;return r},BS=(n,t)=>n==="added"||t===!1&&n!=="opening"?void 0:typeof t=="number"?Math.round(t*100)/100:t;async function zS(n){return OS(await Sg(new TextEncoder().encode(JSON.stringify(n,BS)),new CompressionStream("deflate-raw")))}async function Eg(n){try{if(!/^[\w-]{4,12000}$/.test(n))return null;const t=JSON.parse(new TextDecoder().decode(await Sg(FS(n),new DecompressionStream("deflate-raw"),6e4)));return t!=null&&t.room?{room:{c:Mu(t.room.c),flipped:t.room.flipped===!0,openings:Ep(t.room.openings),outside:US(t.room.outside)}}:t!=null&&t.shed?{shed:{c:bg(t.shed.c),openings:Ep(t.shed.openings)}}:null}catch{return null}}const xi=n=>n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ai="#243f34",zi="#5b6452",bu="#cfe3ea",ac="#dcc9a4",La=(n,t)=>t==="front"?"Front":t==="back"?fi(n)?"Both back walls":"Back":He(n)?`${t==="left"?"Left":"Right"} end`:`${t==="left"?"Left":"Right"} side`,Yn=(n,t,e,i,s="middle",o=Ai,r="")=>`<text x="${n}" y="${t}" text-anchor="${s}" font-size="${i}" fill="${o}" ${r}>${xi(e)}</text>`,Tg=(n,t,e,i,s)=>`<path d="M${n} ${e}H${t}M${n} ${e-2.5}v5M${t} ${e-2.5}v5" stroke="${zi}" stroke-width=".7" fill="none"/>${Yn((n+t)/2,e+s*1.25,i,s)}`;function $S(n,t){const e=Fb(n,t),i=Math.max(...e.top.map(l=>l[1])),s=l=>Math.round((i-l)*100)/100,o=l=>Math.round(l*100)/100,r=Math.max(5,e.len/26),a=[`<path d="M0 ${o(i)}${e.top.map(([l,c])=>`L${o(l)} ${s(c)}`).join("")}L${o(e.len)} ${o(i)}Z" fill="#f1ede2" stroke="${Ai}" stroke-width="1.2"/>`];for(const l of e.boxes){const c=o(l.u1-l.u0),d=o(l.v1-l.v0),h=l.o.kind==="window"||hc(l.o)&&l.o.glass!=="solid",u=o((l.u0+l.u1)/2);a.push(`<rect x="${o(l.u0)}" y="${s(l.v1)}" width="${c}" height="${d}" fill="${h?bu:ac}" stroke="${Ai}" stroke-width=".9"/>`),h&&l.o.kind==="door"&&l.o.glass==="half"&&a.push(`<rect x="${o(l.u0)}" y="${s(l.v0+d*.47)}" width="${c}" height="${o(d*.47)}" fill="${ac}" stroke="${Ai}" stroke-width=".6"/>`);const p=l.o.kind==="door"?c>36?2:1:l.o.panes??(l.o.casement?2:1);for(let g=1;g<p;g++)a.push(`<path d="M${o(l.u0+c*g/p)} ${s(l.v1)}v${d}" stroke="${Ai}" stroke-width=".6"/>`);l.o.kind==="window"&&l.o.opening&&a.push(`<path d="M${o(l.u0)} ${s(l.v0)}L${u} ${s(l.v1)}L${o(l.u1)} ${s(l.v0)}" stroke="${zi}" stroke-width=".45" stroke-dasharray="2 1.6" fill="none"/>`)}return a.push(Tg(0,o(e.len),o(i+8),In(n,t),r)),`<svg viewBox="-6 -6 ${o(e.len+12)} ${o(i+18+r*1.4)}" role="img" aria-label="${La(n,t)}">${a.join("")}</svg>`}function HS(n){const t=ka(n),e=2.4,i=Math.SQRT2,s=t*i,o=1.5*t/i,r=s/26,a=u=>Math.round(u*100)/100,l=(u,p)=>`${a((u-p)/i+s/2)} ${a((u+p)/i)}`,c=u=>`M${[l(u,u),l(t-u,u),l(t-u,t/2-u*(i-1)),l(t/2-u*(i-1),t-u),l(u,t-u)].join("L")}Z`,d=[`<path d="${c(0)}" fill="#8d968a"/><path d="${c(e)}" fill="#fbfaf6"/>`],h=(u,p,g)=>{const m=Math.hypot(p[0]-u[0],p[1]-u[1]),_=[(p[0]-u[0])/m,(p[1]-u[1])/m],f=[_[1],-_[0]];for(const x of n.walls[g].openings){const w=(A,T)=>l(u[0]+_[0]*A+f[0]*T,u[1]+_[1]*A+f[1]*T),v=x.fromLeftIn,E=v+x.widthIn;d.push(`<path d="M${w(v,0)}L${w(E,0)}L${w(E,e)}L${w(v,e)}Z" fill="${x.kind==="window"?bu:ac}" stroke="${Ai}" stroke-width=".6"/>`)}};h([0,t],[t/2,t],"left"),h([t/2,t],[t,t/2],"front"),h([t,t/2],[t,0],"right"),d.push(Yn(s/2,o*.58,_o(n),r*1.3,"middle",Ai,'font-weight="700"'),Yn(s/2,o+r*1.6,`Doors · ${In(n,"front")} across`,r));for(const[u,p,g]of[[t/2,-r*.9,45],[-r*.9,t/2,-45]]){const[m,_]=l(u,p).split(" ");d.push(`<g transform="translate(${m} ${_}) rotate(${g})">${Yn(0,0,`Back wall · ${In(n,"back")}`,r)}</g>`)}for(const[u,p,g]of[[t+r*1.4,t/4,-45],[t/4,t+r*1.4,45]]){const[m,_]=l(u,p).split(" ");d.push(`<g transform="translate(${m} ${_}) rotate(${g})">${Yn(0,0,In(n,"right"),r)}</g>`)}return`<svg viewBox="${a(-r*2.5)} ${a(-r*2.5)} ${a(s+r*5)} ${a(o+r*6)}" role="img" aria-label="Floor plan">${d.join("")}</svg>`}function GS(n){if(fi(n))return HS(n);const t=n.walls.front.frameLengthIn,e=n.walls.left.frameLengthIn,i=rn(n)?4.5:2.4,s=Math.max(t,e)/26,o=l=>Math.round(l*100)/100,r=[];r.push(`<rect width="${t}" height="${e}" fill="#8d968a"/><rect x="${i}" y="${i}" width="${o(t-2*i)}" height="${o(e-2*i)}" fill="#fbfaf6"/>`);const a=du(n);if(a){const l=a.depth,c=a.wall,[d,h,u,p]=c==="front"?[i,e-i-l,t-2*i,l]:c==="back"?[i,i,t-2*i,l]:c==="left"?[i,i,l,e-2*i]:[t-i-l,i,l,e-2*i],g=c==="front"||c==="back",m=Math.round(l/3.4);r.push(`<rect x="${o(d)}" y="${o(h)}" width="${o(u)}" height="${o(p)}" fill="#efe3cf" stroke="${zi}" stroke-width=".5"/>`);for(let _=1;_<m;_++)r.push(g?`<path d="M${o(d)} ${o(h+p*_/m)}h${o(u)}" stroke="${zi}" stroke-width=".3"/>`:`<path d="M${o(d+u*_/m)} ${o(h)}v${o(p)}" stroke="${zi}" stroke-width=".3"/>`);r.push(g?Yn(d+u/2,h+p/2+s*.3,"Potting bench",s*.8):`<g transform="translate(${o(d+u/2-s*.3)} ${o(h+p/2)}) rotate(90)">${Yn(0,0,"Potting bench",s*.8)}</g>`)}for(const l of se)for(const c of n.walls[l].openings){const d=n.walls[l].frameLengthIn,h=l==="back"||l==="right"?d-c.fromLeftIn-c.widthIn:c.fromLeftIn,u=c.kind==="window"?bu:ac,p=l==="front"||l==="back",g=p?h:l==="left"?0:t-i,m=p?l==="back"?0:e-i:h;r.push(`<rect x="${o(g)}" y="${o(m)}" width="${p?o(c.widthIn):i}" height="${p?i:o(c.widthIn)}" fill="${u}" stroke="${Ai}" stroke-width=".6"/>`)}return r.push(Yn(t/2,e/2+s/3,_o(n),s*1.3,"middle",Ai,'font-weight="700"'),Yn(t/2,o(-s*.5),"Back",s),Yn(t/2,o(e+s*1.4),"Front",s)),r.push(Yn(o(-s*.7),e/2,"Left",s,"end"),Yn(o(t+s*.7),e/2,"Right",s,"start")),r.push(Tg(0,t,o(e+s*2.6),In(n,"front"),s),`<g transform="translate(${o(t+s*4.4)} 0) rotate(90)"><path d="M0 0H${o(e)}M0 -2.5v5M${o(e)} -2.5v5" stroke="${zi}" stroke-width=".7" fill="none"/>${Yn(e/2,-s*.5,In(n,"left"),s)}</g>`),`<svg viewBox="${o(-s*3.6)} ${o(-s*1.8)} ${o(t+s*9.8)} ${o(e+s*6.6)}" role="img" aria-label="Floor plan">${r.join("")}</svg>`}const Tp=n=>{const t=Math.round(n),e=Math.floor(t/12),i=t%12;return i?`${e}ft ${i}in`:`${e}ft`},VS=n=>rn(n)?"":`${Tp((n.eavesMm??1880)/25.4)} at the low side, ${Tp((n.ridgeMm??2184)/25.4)} at the top`;function WS(n,t,e,i,s="/logo.png"){const o=`<header><img src="${s}" alt="IN Sheds"><span>${xi(i)}</span></header>`,r="<footer>IN Sheds Ltd, Woodside Farm, Welford, Northamptonshire NN6 6HG · 01858 575618 · insheds.co.uk</footer>",a=n.price===null?"To be quoted":`£${n.price.toLocaleString("en-GB",{minimumFractionDigits:Number.isInteger(n.price)?0:2,maximumFractionDigits:2})} including VAT`,l=(c,d)=>`<section>${o}<h1>${c}</h1>${d}${r}</section>`;return`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${xi(n.title)}: plan pack</title><style>
*{box-sizing:border-box}body{margin:0;background:#e7e9e4;color:${Ai};font:14px/1.5 "Segoe UI",system-ui,Arial,sans-serif}.bar{position:sticky;top:0;display:flex;gap:14px;align-items:center;justify-content:center;padding:12px;background:${Ai};color:#fff}.bar button{border:0;border-radius:9px;background:#ff763d;color:#fff;font:700 14px/1 inherit;font-family:inherit;padding:11px 22px;cursor:pointer}
section{position:relative;width:210mm;max-width:100%;min-height:296mm;margin:18px auto;background:#fff;padding:14mm 15mm 20mm}header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d9ddd3;padding-bottom:8px;color:${zi}}header img{height:40px}h1{font-size:23px;margin:14px 0 6px}h2{font-size:15px;margin:20px 0 6px}.pic{width:100%;border-radius:8px;display:block;margin:10px 0}footer{position:absolute;left:15mm;right:15mm;bottom:9mm;border-top:1px solid #d9ddd3;padding-top:6px;font-size:11px;color:${zi}}
table{width:100%;border-collapse:collapse}td{padding:6px 0;border-bottom:1px solid #e8ebe4;vertical-align:top}td:first-child{width:38%;color:${zi}}ul{margin:0;padding-left:18px}.plan svg{display:block;width:100%;max-height:205mm}.sides{display:grid;grid-template-columns:1fr 1fr;gap:10mm 9mm;margin-top:8mm}.sides svg{display:block;width:100%;max-height:68mm}.many{columns:2;column-gap:9mm;font-size:12px}.sides b{display:block;margin-bottom:4px}.money{font-size:19px;font-weight:700}.small{font-size:12px;color:${zi}}a{color:inherit;overflow-wrap:anywhere}
@media print{body{background:#fff}.bar{display:none}section{margin:0;width:auto;min-height:0;height:296mm;page-break-after:always}section:last-child{page-break-after:auto}@page{size:A4;margin:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body><div class="bar"><button onclick="print()">Print or save as a PDF</button></div>
${l(xi(n.title),`${t?`<img class="pic" src="${t}" alt="Your building">`:""}<p class="money">${a}</p>${n.price===null&&n.why?`<p>${xi(n.why)}</p>`:""}<h2>What you've chosen</h2><table>${n.rows.map(([c,d])=>`<tr><td>${xi(c)}</td><td>${xi(d)}</td></tr>`).join("")}</table>`)}
${l("Floor plan",`<p class="small">Seen from above. The sizes are ${n.garden?"the outside of the building":"the size it's sold as"}, and the roof comes out further. Check your base size with us before you lay one.</p><div class="plan">${GS(n.rec)}</div>`)}
${l("All four sides",`<p class="small">Each one is seen from outside, facing it. Roofs, trims and overhangs aren't drawn. A dashed V is a window that opens.</p><div class="sides">${se.map(c=>`<div><b>${La(n.rec,c)}</b>${$S(n.rec,c)}</div>`).join("")}</div>${n.items.length?`<h2>Doors and windows</h2><ul${n.items.length>7?' class="many"':""}>${n.items.map(c=>`<li>${xi(c)}</li>`).join("")}</ul>`:""}<p class="small">This is your design, not an order. We go through it with you before anything's made.${e?` Open it again: <a href="${xi(e)}">your design link</a>.`:""}</p>`)}
</body></html>`}function XS(n,t,e){const i=n.price===null?"To be quoted":`Price shown: £${n.price.toLocaleString("en-GB")}`;return{subject:`Quote request: ${n.title}`,body:["Quote request","",`Name: ${t.name}`,`Email: ${t.email}`,`Phone: ${t.phone}`,`Postcode: ${t.postcode}`,"",...t.note?["What I'd like:",t.note,""]:[],n.title,...n.rows.filter(([s])=>s!=="Size"&&s!=="Building").map(([s,o])=>`${s}: ${o}`),...n.items,i,"","My design:",e].join(`\r
`)}}const Ag=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),qS={weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy Duty",super:"Super Duty"};function YS(n,t,e,i){const s=n.kind==="summer"?`${n.model} summer house`:n.kind==="potting"?"Potting shed":`${qS[n.clad]} shed`,o=_o(t),r=i?vu(i,n,e,t):null,a=[["Building",s],["Size",o],["Roof",Ir[n.roof]],["Height",VS(t)]];n.kind!=="shed"&&a.push(["Cladding",n.kind==="summer"?n.clad==="heavy"?"15mm Heavy Duty":"12mm Shiplap":Cr[n.clad].button]),a.push(["Finish",n.paint?`Hand painted ${n.paint}`:n.kind==="summer"?"Treated":n.treatment==="complete"?"Golden brown treatment":n.treatment==="base"?"Base treated only":"Untreated"],["Roof covering",uc(t)]),n.kind==="potting"&&a.push(["Potting bench",du(t)?"Slatted, the full length under the windows":"Ask us where it can go with the door there"]),n.verandahFt&&a.push(["Verandah",`${n.verandahFt}ft`]);for(const c of i?za(i,n):[]){if(Object.values($e).some(u=>Tn(c,u)))continue;const d=n.picks[c.title]??(c.multi?[]:c.values.filter(u=>u.def).map(u=>u.label)),h=c.values.filter(u=>d.includes(u.label)&&!/^no(ne)?$/i.test(u.label)).map(u=>u.label);h.length&&a.push([c.title,h.join(", ")])}const l=[];for(const c of se){const d=new Map;for(const h of[...t.walls[c].openings].sort((u,p)=>u.fromLeftIn-p.fromLeftIn)){const u=`${h.label??h.kind}${h.opening&&!/opening/i.test(h.label??"")?", opening":""}`;d.set(u,[...d.get(u)??[],h.fromLeftIn])}for(const[h,u]of d)l.push(`${u.length>1?`${u.length} x `:""}${h}, ${La(t,c).toLowerCase()}, ${u.map(p=>Gi(t,p)).join(", ")} from the left`)}return{title:`${o} ${s}${n.kind==="shed"?`, ${Ir[n.roof].toLowerCase()}`:""}`,file:Ag(`${s} ${o}`),rec:t,rows:a,items:l,price:(r==null?void 0:r.total)??null,why:r==null?void 0:r.why,garden:!1}}function jS(n,t,e,i){var u;const s=_o(t),o=Ti[n.clad],r=yu({c:n,rec:t,standard:e,product:i}),a=i&&!r.length?wu(i,n):null,l=i&&n.base?xu(i,n):null,c=[["Building",`${n.model} Studio`],["Size",s],["Cladding",o.label],["Colour",o.colours?n.colour:"UV protective clear coat"],["Package",Fi[n.pack].label]];Fi[n.pack].laminate&&c.push(["Floor",`${n.floor} laminate`]),c.push(["Base",n.base?"Groundscrew base, supplied and fitted":"By you, firm and level"]);const d=new Map(cs(e).map(p=>[p.id,p])),h=cs(t).map(p=>{const g=p.o,m=d.get(p.id),_=m&&(m.wall!==p.wall||Math.abs(m.o.fromLeftIn-g.fromLeftIn)>.2),f=g.kind==="door"&&(!m||pr(m.o)!==pr(g))?`, ${Yl[pr(g)].toLowerCase()}`:"";return`${g.label}${f}, ${g.corner?`front ${g.corner==="R"?"right":"left"} corner`:`${La(t,p.wall).toLowerCase()}, ${Gi(t,g.fromLeftIn)} from the left`}${m?_?" (moved)":"":" (added)"}`});for(const p of cu(e,t))h.push(`${p.o.label} (taken out)`);for(const p of((u=t.studio)==null?void 0:u.outside)??[])h.push(`${Vn[p.kind].label}, ${La(t,p.wall).toLowerCase()}, ${Gi(t,p.atIn)} from the left (added)`);return{title:`${n.model} Studio ${s}`,file:Ag(`${n.model} studio ${s}`),rec:t,rows:c,items:h,price:a?a.pounds+((l==null?void 0:l.price)??0):null,basePrice:a&&l?l.price:void 0,why:r.length?`We price these ourselves: ${[...new Set(r)].join(", ").toLowerCase()}.`:void 0,garden:!0}}const KS={"shiplap-apex":{id:45629039542295,handle:"made-to-order-shiplap-apex"},"shiplap-pent":{id:45629028925463,handle:"made-to-order-shiplap-pent-shed"},"weatherboard-apex":{id:45629043277847,handle:"made-to-order-weatherboard-apex"},"weatherboard-pent":{id:45629043343383,handle:"made-to-order-weatherboard-pent"},"heavy-duty-apex":{id:45629045342231,handle:"made-to-order-heavy-duty-apex"},"heavy-duty-pent":{id:45629045899287,handle:"made-to-order-heavy-duty-pent"},"super-duty-apex":{id:45629046194199,handle:"made-to-order-22mm-super-duty-shed-apex-or-pent"}},ZS={Kelmarsh:"kelmarsh",Elkington:"elkington",Welford:"welford",Stamford:"stamford","Elkington Corner":"elkington_corner"},JS=n=>n.kind==="summer"?ZS[n.model]:n.kind==="potting"?"potting_shed":"standard_shed",QS={weatherboard:"Weatherboard (Overlap)",shiplap:"Shiplap T&G",heavy:"Heavy Duty T&G (Flat)",super:"Super Duty 22mm"},tE={front:"F",back:"B",left:"L",right:"R"},eE=Os,nE=n=>Math.round(n*10)/10;function iE(n,t){const e=t.roof==="rpent"?{front:"back",back:"front",left:"right",right:"left"}:t.roof==="rapex"?{front:"left",right:"front",back:"right",left:"back"}:{front:"front",back:"back",left:"left",right:"right"};return se.flatMap(i=>n.walls[i].openings.map(s=>{const o=(s.fromLeftIn+s.widthIn/2-n.walls[i].frameLengthIn/2)/12,r=e[i];return{type:s.type??s.kind,label:`${s.label??s.kind}${s.opening&&!/opening/i.test(s.label??"")?" (opening)":""}`,wall:tE[r],offsetFeet:nE((r==="back"||r==="right"?-o:o)*10)/10,hinges:s.hinges??"",widthMm:Math.round(s.widthIn*25.4),heightMm:Math.round(s.heightIn*25.4)}}))}function sE(n,t,e){const i=Hs(t),s=JSON.stringify(i.walls)===JSON.stringify(Hs(e).walls);return{from:"IN Sheds builder",design:JS(n),orderSize:`${n.length}ft x ${n.gable}ft`,sizeFirstFeet:n.length,sizeSecondFeet:n.gable,widthFeet:Ec(n),depthFeet:Tc(n),roof:Ir[n.roof],cladding:QS[n.clad],covering:t.covering,paint:n.paint??(n.kind==="summer"||n.treatment==="complete"?"Complete 'golden brown' treatment":n.treatment==="base"?"Base Only":"Untreated"),extraHeightIn:n.extraIn,...n.verandahFt?{verandahFt:n.verandahFt}:{},layout:s?"standard":"changed",openings:iE(t,n),record:i}}function oE(n,t,e,i,s){const o=vu(n,t,e,i),r=Ac(n,t),a=gg(t);if(o.total===null||!o.chosen||o.base===void 0||!r||!a)return null;const l=t.kind==="shed"?KS[a]:void 0,c=(l==null?void 0:l.id)??r.id;if(!c)return null;const d={},h=new Map,u=[],p=f=>`${f.label}${f.n&&f.n>1?` ×${f.n}`:""}${f.price>0?` (${eE(f.price)})`:""}`;for(const f of o.chosen)h.set(f.title,[...h.get(f.title)??[],p(f)]),f.price>0&&u.push(f.price);for(const[f,x]of h)d[f]=x.join(" | ");const g=t.kind==="summer"?`${t.model} Summer House`:t.kind==="potting"?"Potting Shed":`${{weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy Duty",super:"Super Duty"}[t.clad]} Shed`,m=r.a===Math.max(t.length,t.gable)&&r.b===Math.min(t.length,t.gable),_=`${Ec(t)}ft wide × ${Tc(t)}ft deep`;return Object.assign(d,{Size:`${t.length}ft x ${t.gable}ft`,"Order type":"Made to order",Building:`${g}${t.kind==="shed"?"":t.clad==="heavy"?", 15mm Heavy Duty":t.clad==="super"?", Super Duty":", 12mm Shiplap"} — ${Ir[t.roof]}`,"__Building specification":JSON.stringify(sE(t,i,e)),"__Made to size":m?`Build to ${_}.`:`CUT TO ${_}, not to the size it was charged as (${r.title}).`,"__Pricing source variant":String(r.id??""),"__Design link":s,"__Built with":"3D Shed Builder (new)"}),{handle:(l==null?void 0:l.handle)??a,variant:c,pence:0,total:o.total,notes:d,addons:u}}const Rg=()=>{var n;return((n=crypto.randomUUID)==null?void 0:n.call(crypto))??`b-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`};function rE(n,t,e="",i){const s={...n.notes,...i?{__custom_image:i}:{}},o=Math.round(n.total*100)-t-n.addons.reduce((l,c)=>l+Math.round(c*100),0);if(!Number.isSafeInteger(o)||o<0)throw new Error("the building costs less than the product it's sold as");const r=[...o?[o/100]:[],...n.addons].map(l=>({id:Rg(),price:l,variantQty:1,properties:[{key:"_tpo_option_value_id",value:"builder"}]})),a={...s,"_po:items:addon":JSON.stringify([r]),"_po:items:properties":JSON.stringify(s),_tpo_add_by:e};return{id:String(n.variant),quantity:"1",return_to:"/cart",...Object.fromEntries(Object.entries(a).map(([l,c])=>[`properties[${l}]`,c]))}}const Ap="https://hzakyejcwyrazibwiowx.supabase.co/storage/v1/object",aE="sb_publishable_QlS-woDTtnCxrTTtwdUn_g_UiAIONTi";async function Rp(n,t){try{const e=`builder-snapshots/${new Date().toISOString().slice(0,10)}/${t}-${Rg().slice(0,8)}.jpg`,i=await fetch(n).then(o=>o.blob());return(await fetch(`${Ap}/${e}`,{method:"POST",headers:{apikey:aE,"Content-Type":"image/jpeg"},body:i,signal:AbortSignal.timeout(6e3)})).ok?`${Ap}/public/${e}`:null}catch{return null}}const ta="https://insheds.co.uk",Cp=["sales@insheds.co.uk","office@insheds.co.uk"],lE=n=>{const t=new URLSearchParams;return new URLSearchParams(n).forEach((e,i)=>{/^(utm_\w+|gclid|gbraid|wbraid|gad_\w+|fbclid|msclkid)$/.test(i)&&t.set(i,e)}),t.toString()},Ip=typeof location>"u"?"":(()=>{const n=lE(location.search);try{return n&&sessionStorage.setItem("from",n),n||sessionStorage.getItem("from")||""}catch{return n}})(),cE={Hartwell:45298000592919,Foxton:45298000625687,Kilworth:45298000691223,Brampton:45298000560151,Harrington:45298000658455};function dE(n,t,e,i,s){const o=l=>{var c;return((c=n.rows.find(([d])=>d===l))==null?void 0:c[1])??""},r={Building:`${t} Studio`,"Selected size / spec":[o("Size"),o("Cladding"),o("Package")].join(" / "),"Building price":rs(n.price-(n.basePrice??0)),...n.basePrice?{"Price with options":rs(n.price)}:{},"Chosen options":[["Colour",o("Colour")],["Laminate Colour",o("Floor")],["Base",n.basePrice?`Ground screw base (${rs(n.basePrice)})`:o("Base").replace(/,/g,"")]].filter(([,l])=>l).map(([l,c])=>`${l}: ${c}`).join(" | "),Layout:n.items.join("; "),"__Design link":i,"__Built with":"3D Shed Builder (new)",...s?{__custom_image:s}:{}},a={id:String(e),quantity:"1",return_to:"/checkout"};for(const[l,c]of Object.entries(r))c&&(a[`properties[${l}]`]=c);return a}function hE(n,t){const e=document.createElement("dialog");e.id="quote",document.body.append(e);const i=(m,_,f,x=!1)=>`<button type="button" data-bar="${m}"${x?' class="main"':""} aria-label="${_}"><span>${_}</span><i aria-hidden="true">${f}</i></button>`;let s=!1;const o=()=>{var v,E,A;const m=t.design();if(n.hidden=!m,!m)return;const _=m.garden&&t.saving(),f=m.garden&&m.price!==null,x=!m.garden&&m.price!==null,w=i("picture","Save image","Image")+i("pack","Plan pack","Plans")+i("share","Share design","Share")+i("quote",m.garden?"Contact us for a quote":"Ask us about this one",m.garden?"Quote":"Ask us",!f&&!x&&!_)+(_?i("save","Save to my quote","Save to quote",!0):x?i("basket","Add to basket","Add to basket",!0):f?i("deposit","Order with £1,000 deposit","£1,000 deposit",!0):"");if(n.dataset.now!==w){const T=(E=(v=document.activeElement)==null?void 0:v.dataset)==null?void 0:E.bar;n.innerHTML=w,n.dataset.now=w,T&&((A=n.querySelector(`[data-bar=${T}]`))==null||A.focus())}},r=async(m,_)=>{try{await navigator.clipboard.writeText(m),t.say(_)}catch{window.prompt("Copy this:",m)}};async function a(m){const _=new Image;_.src="/logo.png",await _.decode().catch(()=>{});const f=1600,x=1e3,w=110,v=document.createElement("canvas");v.width=f,v.height=x+w;const E=v.getContext("2d"),A=new Image;A.src=t.picture(f,x),await A.decode(),E.fillStyle="#fff",E.fillRect(0,0,f,x+w),E.drawImage(A,0,0),_.naturalWidth&&E.drawImage(_,36,x+21,68*_.naturalWidth/_.naturalHeight,68),E.textAlign="right",E.fillStyle="#243f34",E.font="700 28px 'Segoe UI', Arial, sans-serif",E.fillText(m.title,f-36,x+50,1150),E.fillStyle="#5b6452",E.font="21px 'Segoe UI', Arial, sans-serif",E.fillText("insheds.co.uk · 01858 575618",f-36,x+82);const T=document.createElement("a");T.href=v.toDataURL("image/jpeg",.92),T.download=`insheds-${m.file}.jpg`,document.body.append(T),T.click(),T.remove(),t.say("Picture saved.")}async function l(m){const _=window.open("","_blank");if(!_){t.say("Your browser blocked the new page. Allow pop-ups for this site and press it again.");return}_.document.write("Getting your plan pack ready");const f=await t.link(),x=await fetch("/logo.png").then(v=>v.blob()).then(v=>new Promise((E,A)=>{const T=new FileReader;T.onload=()=>E(String(T.result)),T.onerror=A,T.readAsDataURL(v)})).catch(()=>`${location.origin}/logo.png`),w=WS(m,t.picture(1500,900),f,new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),x);_.document.open(),_.document.write(w),_.document.close(),_.opener=null}async function c(m){const _=await t.link();if(navigator.share&&matchMedia("(pointer: coarse)").matches)try{await navigator.share({title:m.title,url:_});return}catch(f){if(f.name==="AbortError")return}await r(_,"Link copied. Paste it into a message or an email, and it opens this design.")}async function d(m){var T;const _=await t.link(),f=t.basket(_),x="We couldn't put that in the basket just now. Try it again, or call us on 01858 575618.";if(!f){t.say(x);return}t.say("Putting it in your basket…");const[w,v]=await Promise.all([fetch(`${ta}/products/${f.handle}.js`,{credentials:"omit",cache:"no-store",signal:AbortSignal.timeout(1e4)}).then(I=>I.ok?I.json():null).catch(()=>null),Rp(t.picture(1200,800),m.file)]),E=(T=w==null?void 0:w.variants)==null?void 0:T.find(I=>+I.id===f.variant);if(!E||E.available===!1){t.say(x);return}const A=rE(f,E.price,t.setId(),v);history.replaceState(null,"",_),await h(A)}async function h(m){const{return_to:_,...f}=m;try{await fetch(`${ta}/cart/add.js`,{method:"POST",mode:"no-cors",credentials:"include",body:new URLSearchParams(f)})}catch{u(`${ta}/cart/add`,m);return}location.assign(`${ta}${_}${Ip&&`?${Ip}`}`)}function u(m,_){const f=document.createElement("form");f.method="post",f.action=m;for(const[x,w]of Object.entries(_)){const v=document.createElement("input");v.type="hidden",v.name=x,v.value=w,f.append(v)}document.body.append(f),f.submit(),f.remove()}async function p(m){var w;const _=t.model();if(!_||m.price===null)return;const f=await t.link();let x=cE[_];try{const v=await fetch(`${ta}/products/garden-room-deposit.js`,{credentials:"omit",signal:AbortSignal.timeout(8e3)}).then(A=>A.ok?A.json():null),E=(w=v==null?void 0:v.variants)==null?void 0:w.find(A=>String(A.title).toLowerCase().includes(_.toLowerCase()));if(E&&(E.price!==1e5||E.available===!1)){t.say("We can't take the deposit here just now. Call us on 01858 575618 and we'll reserve it for you.");return}E&&(x=E.id)}catch{}history.replaceState(null,"",f),await h(dE(m,_,x,f,await Rp(t.picture(1200,800),m.file)))}function g(m){const _=(w,v,E,A)=>`<label class="field"><span>${v}</span><input name="${w}" type="${E}" autocomplete="${A}" required maxlength="120"></label>`;e.innerHTML=`<form novalidate><h2>${m.garden?"Contact us for a quote":"Ask us about this one"}</h2><p>Tell us what you'd like and we'll come back to you. Your design goes with it.</p>
      <div class="two">${_("name","Name","text","name")}${_("email","Email","email","email")}${_("phone","Phone","tel","tel")}${_("postcode","Postcode","text","postal-code")}</div>
      <label class="field"><span>Anything else?</span><textarea name="note" rows="3" maxlength="800" placeholder="For example: a different size, or a store room at one end"></textarea></label>
      <details><summary>What goes with it</summary><ul>${[`${m.title}`,...m.rows.filter(([w])=>w!=="Building"&&w!=="Size").map(([w,v])=>`${w}: ${v}`),...m.items].map(w=>`<li>${xi(w)}</li>`).join("")}</ul></details>
      <p class="err" role="alert" hidden></p><div class="acts"><button type="button" data-close>Cancel</button><button class="main">Create my email</button></div></form>`,e.showModal();const f=e.querySelector("form"),x=e.querySelector(".err");f.addEventListener("input",()=>{x.hidden=!0}),f.addEventListener("submit",async w=>{w.preventDefault();const v=I=>String(new FormData(f).get(I)??"").trim(),E={name:v("name"),email:v("email"),phone:v("phone"),postcode:v("postcode").toUpperCase(),note:v("note")},A=E.name?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(E.email)?E.phone.replace(/\D/g,"").length<10?["phone","Please put a full phone number in."]:E.postcode.length<5?["postcode","Please put the full postcode in, for where it's going."]:null:["email","That email address doesn't look right."]:["name","Please put your name in."];if(x.hidden=!A,A){x.textContent=A[1],f.querySelector(`[name=${A[0]}]`).focus();return}const T=XS(m,E,await t.link());e.innerHTML=`<h2>Your email is ready to send</h2><p>It should have opened in your email, addressed to us. <b>Press send there</b> and we'll be in touch. If nothing opened, copy it from here and email it to <b>${Cp.join("</b> and <b>")}</b>, or call us on <a href="tel:01858575618">01858 575618</a>.</p><textarea readonly rows="10" aria-label="Your request">${xi(T.body)}</textarea><div class="acts"><button type="button" data-copy>Copy it</button><button type="button" class="main" data-close>Done</button></div>`,e.querySelector("[data-copy]").addEventListener("click",()=>r(T.body,"Copied.")),location.href=`mailto:${Cp.join(",")}?subject=${encodeURIComponent(T.subject)}&body=${encodeURIComponent(T.body)}`})}return e.addEventListener("click",m=>{(m.target===e||m.target.closest("[data-close]"))&&e.close()}),n.addEventListener("click",async m=>{var x;const _=(x=m.target.closest("[data-bar]"))==null?void 0:x.dataset.bar,f=t.design();if(!(!_||!f||s)){s=!0;try{_==="picture"?await a(f):_==="pack"?await l(f):_==="share"?await c(f):_==="quote"?g(f):_==="deposit"?await p(f):_==="basket"?await d(f):_==="save"&&await t.saveQuote()}catch(w){console.error(w),t.say("That didn't work. Try it again, or call us on 01858 575618.")}finally{s=!1}}}),o}const uE="https://vsjamjfbrjonlzeccgyk.supabase.co/functions/v1/builder-design";function fE(n){const t=new URLSearchParams(n.replace(/^#/,"")),e=t.get("quote")??"";return/^[\w-]{43}\.[\w-]{43}$/.test(e)?{token:e,room:(t.get("room")??"").slice(0,12e3)}:null}function pE(n,t,e,i,s){return{v:1,m:n.model.toLowerCase(),l:n.length,d:n.depth,cz:t?0:1,u:n.metres?"m":"ft",c:n.clad,col:n.clad==="cedar"?"":n.colour,p:n.pack,f:e?n.floor:"",a:n.base?["Groundscrew Base"]:[],fl:i?1:0,x:s?[["ours",s]]:[],mv:{},rm:[],gl:{},e:[]}}const mE=n=>{const t=Array.isArray(n==null?void 0:n.x)?n.x.find(e=>Array.isArray(e)&&e[0]==="ours"):null;return typeof(t==null?void 0:t[1])=="string"&&/^[\w-]{4,12000}$/.test(t[1])?t[1]:null};async function gE(n,t,e=_E){let i=0,s=null,o=!1;const r=l=>{o=!1,t.show(l,!1)};t.show("Getting your quote…",!1);try{const l=await e({action:"load",token:n.token});l.status===410?r("This design link has expired. Call us on 01858 575618 and we'll help."):l.status!==200?r("We couldn't find your quote from this link. Call us on 01858 575618 and we'll help."):((l.saved_design??l.design)&&await t.open(l.saved_design??l.design),i=l.version,l.locked?r("Your order is confirmed. To change anything, call us on 01858 575618."):(o=!0,t.show(l.needs_requote?"We're checking the price for your last changes. You can still change it and save again.":"This is the garden room on your quote. Change anything you like, then save it to your quote.",!0),e({action:"open",token:n.token,open_id:crypto.randomUUID()}).catch(()=>{})))}catch{r("We couldn't reach your quote just now. You can still look round it here. Try the link again later.")}const a=async(l=!1)=>{if(!o)return;const c=await t.now();if(!c)return;s??(s=crypto.randomUUID()),t.show("Saving…",!0,!0);let d;try{d=await e({action:"save",token:n.token,request_id:s,version:i,design:c})}catch{s=null,t.show("That didn't save. Check your connection and try again.",!0);return}if(d.status===409&&d.error==="stale"&&!l)return i=d.version,s=null,a(!0);if(d.status===409&&d.error==="office_changed")return r("We've updated your quote in the office. Call us on 01858 575618 and we'll go through it.");if(d.status===423)return r("Your order is confirmed. To change anything, call us on 01858 575618.");if(s=null,d.status!==200){t.show("That didn't save. Try it again, or call us on 01858 575618.",!0);return}d.version&&(i=d.version),t.show(d.result==="unchanged"?"There's nothing new to save yet.":d.result==="repriced_package"?"Saved. Your quote has been updated with the new price.":d.result==="requote"?"Saved. We'll check the price for your changes and come back to you.":"Saved to your quote.",!0)};return{save:()=>a()}}async function _E(n){const t=await fetch(uE,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n),signal:AbortSignal.timeout(2e4)}),e=await t.json().catch(()=>({}));return{...e,result:e==null?void 0:e.status,status:t.status}}const vE={roof:"apex",cladding:"22mm Loglap (Super Duty)",eavesMm:1880,ridgeMm:2184,summer:{model:"Kelmarsh"},walls:{front:{frameLengthIn:118,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window",widthIn:19.96,heightIn:40.94,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_kelmarsh",label:"Kelmarsh double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:37.35,hinges:"R"},{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window",widthIn:19.96,heightIn:40.94,fromLeftIn:96.54,opening:!1,hinges:"R"}]},back:{frameLengthIn:118,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window, opening",widthIn:19.96,heightIn:40.94,fromLeftIn:69.54,opening:!0,hinges:"R"}]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window, opening",widthIn:19.96,heightIn:40.94,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},wE={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Elkington"},walls:{front:{frameLengthIn:94,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"},{kind:"door",type:"d_elkington",label:"Elkington double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:25.35,hinges:"R"},{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:73.48,opening:!0,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:70.48,opening:!0,hinges:"R"}]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},xE={roof:"pent",cladding:"22mm Loglap (Super Duty)",eavesMm:1880,ridgeMm:2184,summer:{model:"Welford"},walls:{front:{frameLengthIn:139,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:6.82,opening:!0,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:27.33,opening:!0,hinges:"R"},{kind:"door",type:"d_welford",label:"Welford double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:47.85,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:92.65,opening:!0,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:113.17,opening:!0,hinges:"R"}]},back:{frameLengthIn:139,openings:[]},left:{frameLengthIn:94,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:73.48,opening:!0,hinges:"R"}]},right:{frameLengthIn:94,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Sage",covering:"Green mineral felt"},yE={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Stamford"},walls:{front:{frameLengthIn:94,openings:[{kind:"window",type:"w_stamford",label:"Stamford window",widthIn:18.43,heightIn:26.93,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_stamford",label:"Stamford door",widthIn:29.92,heightIn:70.08,fromLeftIn:32.04,hinges:"R"},{kind:"window",type:"w_stamford",label:"Stamford window",widthIn:18.43,heightIn:26.93,fromLeftIn:74.07,opening:!1,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:68,openings:[]},right:{frameLengthIn:68,openings:[]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},ME={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Dodd"},walls:{front:{frameLengthIn:142,openings:[{kind:"window",type:"w_dodd",label:"Dodd window",widthIn:19.96,heightIn:28.54,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_dodd",label:"Dodd double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:49.35,hinges:"R"},{kind:"window",type:"w_dodd",label:"Dodd window",widthIn:19.96,heightIn:28.54,fromLeftIn:120.54,opening:!1,hinges:"R"}]},back:{frameLengthIn:142,openings:[]},left:{frameLengthIn:139,openings:[{kind:"window",type:"w_dodd",label:"Dodd window, opening",widthIn:19.96,heightIn:28.54,fromLeftIn:59.52,opening:!0,hinges:"R"}]},right:{frameLengthIn:139,openings:[{kind:"window",type:"w_dodd",label:"Dodd window, opening",widthIn:19.96,heightIn:28.54,fromLeftIn:59.52,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},bE={2693:{job:"2693",roof:"pent",cladding:"Composite",covering:"EPDM rubber",treatment:"Stone",eavesMm:2089,ridgeMm:2388,studio:{model:"Hartwell",overhangIn:{front:5,back:5,left:6,right:6},fascia:"Anthracite",boards:"vertical",units:"ft"},walls:{front:{frameLengthIn:216,openings:[{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:20.44,opening:!1,hinges:"R"},{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:78.47,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:156.19,opening:!1,hinges:"R"}]},back:{frameLengthIn:216,openings:[]},left:{frameLengthIn:132,openings:[]},right:{frameLengthIn:132,openings:[]}}},3551:{job:"3551",roof:"pent",cladding:"Composite",covering:"EPDM rubber",treatment:"Oak",eavesMm:2019,ridgeMm:2223,studio:{model:"Kilworth",overhangIn:{front:6,back:4,left:6,right:6},fascia:"White",upvc:"White",boards:"vertical",units:"ft"},walls:{front:{frameLengthIn:138,openings:[{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:32.97,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:95.82,opening:!1,hinges:"R"}]},back:{frameLengthIn:138,openings:[]},left:{frameLengthIn:96,openings:[]},right:{frameLengthIn:96,openings:[{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:39.37,heightIn:75.98,fromLeftIn:4.57,opening:!0,hinges:"R",transomIn:51.18}]}}},3734:{job:"3734",roof:"pent",cladding:"22mm Loglap",covering:"EPDM rubber",treatment:"Gardenia",eavesMm:2019,ridgeMm:2223,studio:{model:"Foxton",overhangIn:{front:24,back:4,left:0,right:0},partitionsFromLeftIn:[98.43],rooms:["Storage","Garden room"]},walls:{front:{frameLengthIn:236.22,openings:[{kind:"door",type:"sd_dbl",label:"Super Duty double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:18.74,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:23.62,heightIn:75.98,fromLeftIn:111.77,opening:!0,hinges:"R"},{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:141.3,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:23.62,heightIn:75.98,fromLeftIn:206.26,opening:!0,hinges:"R"}]},back:{frameLengthIn:236.22,openings:[]},left:{frameLengthIn:118.11,openings:[]},right:{frameLengthIn:118.11,openings:[]}}},"example-1":{roof:"reverse apex",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Forest Green",walls:{front:{frameLengthIn:166,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:1.5,hinges:"R",opening:!1,panes:4},{kind:"window",type:"joinery_window_1_pane",label:"1-pane window",widthIn:19.96,heightIn:25.98,fromLeftIn:84.5,hinges:"R",opening:!1,panes:1},{kind:"door",type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,heightIn:68.5,fromLeftIn:111,hinges:"R",opening:!1}]},back:{frameLengthIn:166,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"joinery_window_1_pane",label:"1-pane window",widthIn:19.96,heightIn:25.98,fromLeftIn:36,hinges:"R",opening:!1,panes:1}]},right:{frameLengthIn:91,openings:[]}}},"example-2":{roof:"pent",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Base Only",walls:{front:{frameLengthIn:139,openings:[{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:15.8,hinges:"R",opening:!1},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:34.8,hinges:"R",opening:!1},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:53.8,hinges:"R",opening:!1},{kind:"door",type:"d_std30",label:"Standard Shed Door (30in)",widthIn:30,heightIn:68.5,fromLeftIn:107.5,hinges:"R",opening:!1}]},back:{frameLengthIn:139,openings:[]},left:{frameLengthIn:94,openings:[]},right:{frameLengthIn:94,openings:[]}}},"example-3":{roof:"pent",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,covering:"Standard Felt (Green Mineral)",treatment:"Complete 'golden brown' treatment",walls:{front:{frameLengthIn:116,openings:[{kind:"window",type:"joinery_window_2_pane",label:"2-pane window",widthIn:38.58,heightIn:25.98,fromLeftIn:1.5,hinges:"R",opening:!1,panes:2},{kind:"door",type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,heightIn:68.5,fromLeftIn:61,hinges:"R",opening:!1}]},back:{frameLengthIn:116,openings:[]},left:{frameLengthIn:94,openings:[]},right:{frameLengthIn:94,openings:[]}}},"example-4":{roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Standard Felt (Green Mineral)",treatment:"No",walls:{front:{frameLengthIn:47,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:10.5,hinges:"R",opening:!1}]},back:{frameLengthIn:47,openings:[{kind:"window",type:"w_std_o",label:"Standard Shed Window (Opening)",widthIn:17.52,heightIn:23.5,fromLeftIn:28,hinges:"R",opening:!0}]},left:{frameLengthIn:68,openings:[]},right:{frameLengthIn:68,openings:[]}}},"example-5":{roof:"reverse pent",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Complete 'golden brown' treatment",walls:{front:{frameLengthIn:80,openings:[]},back:{frameLengthIn:80,openings:[{kind:"window",type:"w_std_o",label:"Standard Shed Window (Opening)",widthIn:17.52,heightIn:23.5,fromLeftIn:16.9,hinges:"R",opening:!0},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:49.4,hinges:"R",opening:!1}]},left:{frameLengthIn:59,openings:[]},right:{frameLengthIn:59,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:1.5,hinges:"L",opening:!1}]}}},kelmarsh:vE,elkington:wE,welford:xE,stamford:yE,dodd:ME,"shiplap 8x6":{roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,walls:{front:{frameLengthIn:70,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:22.01,hinges:"R"}]},back:{frameLengthIn:70,openings:[]},left:{frameLengthIn:91,openings:[]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:8.21,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:27.23,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:46.25,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:65.27,opening:!1,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},"heavy duty 8x6":{roof:"apex",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,walls:{front:{frameLengthIn:70,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:22.01,hinges:"R"}]},back:{frameLengthIn:70,openings:[]},left:{frameLengthIn:91,openings:[]},right:{frameLengthIn:91,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:7.67,panes:4,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},"super duty 10x8":{roof:"apex",cladding:"22mm Loglap (Super Duty)",eavesMm:1981,ridgeMm:2286,walls:{front:{frameLengthIn:94,openings:[{kind:"door",type:"d_sd_dbl",label:"Super Duty double doors",widthIn:60.5,heightIn:68.5,fromLeftIn:16.75,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:116,openings:[]},right:{frameLengthIn:116,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:20.17,panes:4,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Black 40kg felt"}},rr=bE,Jn=document.getElementById("view"),Ri=document.getElementById("info"),Cg=15855850,Qn=new DM;Qn.background=new ce(Cg);Qn.fog=new eu(Cg,900,2600);const Ge=new li(34,1,1,6e3),De=(()=>{try{return new PM({antialias:!0,preserveDrawingBuffer:!0})}catch(n){throw document.body.innerHTML=`<main style="max-width:34rem;margin:12vh auto;padding:0 20px;font:16px/1.5 'Segoe UI',Arial,sans-serif;color:#243f34"><h1 style="font-size:22px">We can't show the 3D builder on this device</h1><p>Your browser can't draw 3D just now. You can still order from <a href="https://insheds.co.uk">insheds.co.uk</a>, or call us on <a href="tel:01858575618">01858 575618</a> and we'll price it for you.</p></main>`,n}})();De.setPixelRatio(Math.min(2,window.devicePixelRatio));De.shadowMap.enabled=!0;De.shadowMap.type=nm;De.toneMapping=sm;De.toneMappingExposure=1.05;Jn.appendChild(De.domElement);const Rc=new U1;Rc.domElement.className="labels";Jn.appendChild(Rc.domElement);const en=new y1(Ge,De.domElement);en.enableDamping=!0;en.maxPolarAngle=Math.PI*.49;en.minDistance=90;en.maxDistance=900;Qn.add(new m1(16777215,14275268,1.45));const Vi=new $m(16774108,2.6);Vi.castShadow=!0;Vi.shadow.mapSize.set(2048,2048);Vi.shadow.bias=-4e-4;Vi.shadow.normalBias=.6;Vi.shadow.radius=5;Qn.add(Vi,Vi.target);const Ig=new $m(14674162,.55);Ig.position.set(260,160,-220);Qn.add(Ig);const po=new qt(new xc(3e3,64),new ee({color:15133401,roughness:1}));po.rotation.x=-Math.PI/2;po.position.y=-3.7;po.receiveShadow=!0;Qn.add(po);const gr=new qt(new xe(1,.3,1),new ee({color:14276301,roughness:1}));gr.position.y=-3.55;gr.receiveShadow=!0;Qn.add(gr);let Xe=null,Ee=null,ri=null;function SE(n){if(!Ee)return;const t=Ge.clone(),e=Jn.clientWidth,i=Jn.clientHeight,s=Ee.width/2+6,o=Ee.depth/2+6,r=24,a=n.clone().sub(en.target),l=new N,c=[],d=Ee.ownPad?Ee.width/Math.SQRT2:0;if(d)for(const p of[-1,1])for(const[g,m]of[[d*.36+3,o],[s,d*.18]])c.push([p*g,Ee.ridge*.98,m,4],[p*g,0,m,4]);else for(const p of[-1,1])for(const g of[-o,o+Ee.porch])c.push([p*s,Ee.ridge*.98,g,4]),c.push([p*s,0,g,4]);c.push([0,0,o+Ee.porch+r,15],d?[d*.53+17,0,d*.35+17,15]:[s+r,0,0,15]);const h=p=>(t.position.copy(en.target).addScaledVector(a,p),t.lookAt(en.target),t.updateMatrixWorld(),t.matrixWorldInverse.copy(t.matrixWorld).invert(),c.every(([g,m,_,f])=>{l.set(g,m,_).project(t);const x=(l.x+1)/2*e,w=(1-l.y)/2*i,v=m||f<15?6:62;return x>v&&x<e-v&&w>30+(m?0:f)&&w<i-4-f}));let u=.6;for(;u<3&&!h(u);)u+=.02;n.copy(en.target).addScaledVector(a,u)}function ci(n,t=!0,e=-.6){if(!Ee)return;const{x:i,z:s}=Ee.walls[n].n,r=Math.max(Ee.width,Ee.depth+Ee.porch*.6,Ee.ridge*1.2)*1.55/Math.tan(Ge.fov*Math.PI/360)/Math.max(1,Math.min(Ge.aspect,1.6))+40,a=e,l=i*Math.cos(a)-s*Math.sin(a),c=i*Math.sin(a)+s*Math.cos(a),d=new N(l*r*.6,Ee.ridge*.55+r*(Ee.low?.09:.17),c*r*.6);en.target.set(0,Ee.ridge*.42,0),Jn.clientHeight<400&&SE(d),t?ri={from:Ge.position.clone(),to:d,t:0}:(ri=null,Ge.position.copy(d),en.update())}function EE(){if(!Ee)return;const n=Math.max(Ee.width,Ee.depth,Ee.ridge),t=Math.atan2(Ge.position.x-en.target.x,Ge.position.z-en.target.z),e=n*1.5;ri={from:Ge.position.clone(),to:new N(Math.sin(t)*e,Ee.ridge+n*1.4,Math.cos(t)*e),t:0}}const To=new URLSearchParams(location.search),Ha=To.has("view3d");let be=null,kr=!1,Zt=null,dn=null,ga="loading",Bs=!1,Ds=!1,Ws=!1,kn=null,ea="",ca="loading",Pa=!1;const ar=document.getElementById("pricetag"),$i=document.createElement("div"),_r=document.createElement("div"),Ga=document.createElement("div");$i.id="selbar";$i.hidden=!0;_r.id="toast";_r.setAttribute("role","status");Ga.id="links";Ga.innerHTML='<button type="button" data-link="again">Start again</button><button type="button" data-link="doors" class="roomonly" aria-pressed="false">Open doors</button><button type="button" data-link="roof" class="roomonly" aria-pressed="false">Roof off</button><button type="button" data-link="front">Front<span> view</span></button><button type="button" data-link="reset">Reset<span> view</span></button>';Jn.append($i,_r,Ga);let Lp=0;function Mn(n){_r.textContent=n,_r.classList.toggle("on",!!n),clearTimeout(Lp),n&&(Lp=window.setTimeout(()=>_r.classList.remove("on"),5e3))}function Lg(){const n=be&&gg(be);Ha||!n||n===ea&&ca!=="missing"||(ea=n,ca="loading",kn=null,fS(n).then(t=>{ea===n&&(kn=t,ca="ready")},()=>{ea===n&&(ca="missing")}).then(()=>{if(ea!==n||!be||kr)return;const t=be.door,e=kn?_u(kn,be):[];be.door!==t?Mi(e,!0):e.length?Rh(e):_a()}))}let Su=!1,Th=!1;function _a(){Su?Th=!0:st&&Fe(st,!0,!0)}document.querySelector("aside").addEventListener("pointerdown",()=>{Su=!0});for(const n of["pointerup","pointercancel"])window.addEventListener(n,()=>setTimeout(()=>{Su=!1,Th&&(Th=!1,_a())}));function Mi(n=[],t=!1){if(!be)return;const e=Ws;cn=!0,kg(),Ws=!1,We=null,Hi="",Lg();const i=kn?_u(kn,be):[];Ce=lg(be),st=Zn(Ce),Fe(st,t),Mn([...n,...i,e?"The doors and windows are back to our standard layout for this building.":""].filter(Boolean).join(" "))}function Ur(n={},t=!1){document.body.classList.add("designing"),document.querySelector(".sb-title").textContent="Build your garden building",be={...Sc,picks:{},...n},Ws=!1,yi(be),Mi([],t)}let vr=0,va="",Pg=0,Ao=!1,Xs=!1;const Dg=n=>({length:Aa[n][0],depth:Aa[n][1]});function kg(){kr=!1,Zt=null,Bs=Ds=!1,document.body.classList.remove("room")}const TE=()=>({c:Zt,rec:st,standard:Ce,product:dn,state:ga,open:Ps(),selected:We});function Ug(n=!0){const t=Zt.model;ga="loading",dn=null,_S(t).then(e=>{(Zt==null?void 0:Zt.model)===t&&(dn=e,ga="ready")},()=>{(Zt==null?void 0:Zt.model)===t&&(ga="missing")}).then(()=>{if((Zt==null?void 0:Zt.model)!==t||!dn){(Zt==null?void 0:Zt.model)===t&&_a();return}const e=Zt,i=ma(dn,e),s=dn.variants,o=vr?s.find(r=>r.id===vr):void 0;if(vr=0,o){e.length=o.length,e.depth=o.depth,e.clad=o.clad,e.pack=o.pack,va&&(e.colour=va),Ro(),_a();return}if(n&&!$a(dn,e)||e.length<i[0]||e.depth<i[1]){const r=l=>Math.abs(l.length-e.length)+Math.abs(l.depth-e.depth),a=[...s].sort((l,c)=>r(l)-r(c))[0];e.length=a.length,e.depth=a.depth,Ro();return}Eu(),_a()})}function Eu(){Zt&&Vm(Zt,Pp(/paint/i),Pp(/composite/i))}const Pp=n=>{const t=Zt?Fl(dn,Zt,n).map(e=>e.label):[];return t.length?t:void 0};function Ro(n="",t=!1){if(!Zt)return;const e=Ao;Eu(),Ce=lu(Zt),st=Zn(Ce),We=null,Hi="",Ao=!1,Xs=!1,Fe(st,t),Mn([n,e?"The doors and windows are back to the standard layout for this studio.":""].filter(Boolean).join(" "))}function Co(n={},t=!0){document.body.classList.add("designing","room"),document.querySelector(".sb-title").textContent="Build your garden building",be??(be={...Sc,picks:{}}),kr=!0,Ws=!1,cn=!0,Bs=Ds=!1,Ao=!1,Pa=!1,Zt={...Ta,...n},Ro(),Ug(t)}function da(n,t=""){if(!st)return!1;const e=Zn(st),i=n(e);return i.ok?(st=e,Ao=!0,Mn(t),Fe(st,!0),!0):(Mn(i.why),Fe(st,!0,!0),!1)}function wd(){const n=Ge.position.clone().sub(en.target);return Math.abs(n.x)>Math.abs(n.z)?n.x>0?"right":"left":n.z>=0?"front":"back"}function Ah(n,t,e=""){!Zt||Zt.length===n&&Zt.depth===t||(Zt.length=n,Zt.depth=t,Ro(e))}function AE(n,t){var s,o,r,a,l,c,d;const e=Zt,i=()=>{Eu();for(const h of[Ce,st])Gm(h,e);Mn(""),Fe(st,!0)};if(n==="studio"){if(e.model===t)return;const h=$a(dn,e);e.model=t,Ro(),Ug(h)}else if(n==="rlength"){const h=Number(t),u=(dn==null?void 0:dn.variants.filter(p=>p.length===h).map(p=>p.depth))??[];Ah(h,!u.length||u.includes(e.depth)?e.depth:u[0])}else if(n==="rdepth")Ah(e.length,Number(t));else if(n==="runit")e.metres=t==="m",i();else if(n==="rclad")e.clad=t,i();else if(n==="rcolour")e.colour=t,i();else if(n==="rpack")e.pack=t,i();else if(n==="rfloor")e.floor=t,i();else if(n==="rbase")e.base=!e.base,i();else if(n==="rselect"){We=We===t?null:t;const h=We&&(((s=Po(st,t))==null?void 0:s.wall)??((a=(r=(o=st.studio)==null?void 0:o.outside)==null?void 0:r.find(u=>u.id===t))==null?void 0:a.wall));h&&h!==wd()&&ci(h),Fe(st,!0,!0)}else if(n==="rremove"){const h=(c=(l=st.studio)==null?void 0:l.outside)==null?void 0:c.find(p=>p.id===t),u=((d=cs(st).find(p=>p.id===t))==null?void 0:d.o.label)??(h?Vn[h.kind].label:"That");We===t&&(We=null),da(p=>F1(p,t),`${u} taken out.`)}else if(n==="rback")da(h=>B1(h,Ce,t),"Put back.");else if(n==="rwall"){const[h,u]=t.split(":");da(p=>Wm(p,h,u,null))&&ci(u)}else if(n==="rreset")Ao=!1,Ro("Back to the standard studio.",!0);else if(n==="rflip"){Xs=!Xs,Ce=ms(Ce),st=ms(st),We=null,Mn(""),Fe(st,!0);const h=se.find(u=>st.walls[u].openings.some(p=>p.kind==="window")&&u!=="front");ci("front",!0,h==="left"?.6:-.6)}else if(n==="radd"){const h=`a${++Pg}`;let u;const p=t==="light"||t==="ac"?Vn[t].label:pn[t].label;da(g=>{const m=N1(g,t,wd(),h);return m.ok&&(u=m.wall),m})&&(We=h,Mn(`${p} added to the ${Ra[u]}. Drag it where you want it.`),u&&u!==wd()&&ci(u),Fe(st,!0,!0))}}function RE(n,t){if(!be)return;if(n==="summary"){Pa=!Pa,st&&Fe(st,!0,!0);return}if(n==="kind"&&t==="garden"){kr||Co();return}if(Zt&&n!=="kind"){AE(n,t);return}const e=be,i={...e};if(n==="kind"){if(e.kind===t&&!kr)return;e.kind!==t&&(e.clad="shiplap"),e.felt==="40kg"&&(e.felt="20kg"),e.kind=t,e.extraIn=0,e.verandahFt=0,t==="summer"?Object.assign(e,sr[e.model]):Object.assign(e,{roof:"apex",length:8,gable:6}),Mi(yi(e));return}if(n==="model"){if(e.model===t)return;e.model=t,e.verandahFt=0,e.clad="shiplap",Object.assign(e,sr[t]),Mi(yi(e));return}if(n==="corner"){e.length=e.gable=Number(t),Mi(yi(e));return}if(n==="roof"){if(e.roof===t)return;e.roof=t,Mi(yi(e));return}if(n==="clad"){if(e.clad===t)return;const o=a=>a==="weatherboard"||a==="shiplap"||e.kind!=="shed";e.clad=t,i.clad==="super"&&e.felt==="40kg"&&(e.felt="20kg");const r=yi(e);if(Ws&&o(i.clad)&&o(e.clad)&&e.roof===i.roof){Rh(r);return}Mi(r,e.roof===i.roof);return}if(n==="door"){const o=t;if(e.door===o||!st||!Ce)return;if(!Ws){e.door=o,Mi(yi(e),!0);return}const{button:r,...a}=Vs[o],l=Zn(st),c=w0(l,a);if(!c.ok){Mn(c.why);return}e.door=o,st=l;for(const d of se){const h=Ce.walls[d].openings.find(u=>u.kind==="door");if(h){Object.assign(h,a);break}}Fe(st,!0);return}if(n==="windows"||n==="openers"||n==="align"){Tu(o=>n==="windows"?t==="1"?g0(o):_0(o):n==="openers"?v0(o,t==="1"?1:-1):Fh(o,t.split(":")[0],t.split(":")[1]));return}if(n==="unit")e.metres=t==="m";else if(n==="height")e.extraIn=Number(t);else if(n==="treatment")e.treatment=t;else if(n==="paint")e.paint=t||null;else if(n==="felt")e.felt=t;else if(n==="verandah")e.verandahFt=Number(t);else if(n==="pick"){const[o,r,...a]=t.split(":"),l=a.join(":"),c=e.picks[r]??[];e.picks[r]=o==="s"?[l]:c.includes(l)?c.filter(h=>h!==l):[...c,l];const d=!!(st!=null&&st.groundScrews);for(const h of[Ce,st])h&&nc(h,e);st&&Fe(st,!0,d===!!st.groundScrews);return}const s=yi(e);e.roof!==i.roof?Mi(s):(Rh(s),e.verandahFt!==i.verandahFt&&ci("front"))}function Rh(n=[]){if(!be||!st||!Ce)return;Lg();const t=be.door,e=kn?_u(kn,be):[];if(be.door!==t){Mi([...n,...e],!0);return}nc(Ce,be),nc(st,be),Mn([...n,...e].join(" ")),Fe(st,!0)}let cn=To.get("embed")!=="1"||To.get("edit")==="1",Ce=null,st=null,Hi="";function mo(n,t){be=null,kg(),document.body.classList.remove("designing"),cn=t,Ce=Qp(Gp(Zn(n))),st=Zn(Ce),Hi="",We=null,Fe(st,!1)}function Tu(n){if(!st)return;const t=Zn(st),e=n(t);e.ok?(st=t,Hi="",Ws=!0):Hi=e.why,be&&(Mn(Hi),Hi=""),Fe(st,!0),e.ok&&(CE(),$l==null||$l())}let Ch=null,$l=null;function CE(){if(!Ch||!st||!Ce||!cn)return;const n=$h(Ce,st);window.parent.postMessage({type:"insheds-design-change",record:Hs(st),extrasTotal:n.total,extrasLines:n.lines,warnings:zh(st)},Ch)}function Ng(){Xe&&(Qn.remove(Xe),Xe.traverse(n=>{var e;n.element&&n.element.remove();const t=n;if(t.isMesh){t.geometry.dispose();for(const i of Array.isArray(t.material)?t.material:[t.material])(e=i.map)==null||e.dispose(),i.dispose()}}),Xe=null)}const lc=new Set;function Cc(n){const t=Ob(n,cn&&!Zt?We:null,An.at);if(Ds)for(const e of t.lid)e.visible=!1;for(const e of vb())lc.has(e)||(De.initTexture(e),lc.add(e));return Ng(),Xe=t.group,Qn.add(Xe),Ee=t,t}const An={at:0,from:0,to:0,start:0},IE=matchMedia("(prefers-reduced-motion: reduce)");function LE(){Object.assign(An,{from:An.at,to:Bs?1:0,start:performance.now()})}function PE(n){const t=Bs?1:0;if(An.to!==t&&Object.assign(An,{at:t,from:t,to:t}),An.at===An.to||!Ee)return;const e=IE.matches?1:1100,i=.14,s=Math.min(1,(n-An.start)/e),o=r=>{const a=Math.min(1,Math.max(0,r));return a*a*a*(a*(a*6-15)+10)};Ee.doors.forEach((r,a)=>{const l=o((s-i*(a%2))/(1-i));r.leaf.rotation.y=r.turn*(An.from+(An.to-An.from)*l)}),An.at=s>=1?An.to:An.from+(An.to-An.from)*o(s)}const zs=document.createElement("div");zs.id="plan";zs.hidden=!0;const qs=document.createElement("button");qs.id="planbtn";qs.hidden=!0;qs.textContent="Floor plan";Jn.append(zs,qs);qs.addEventListener("click",()=>{zs.hidden=!zs.hidden,qs.textContent=zs.hidden?"Floor plan":"Back to 3D"});function DE(n){var e;const t=!!((e=n.studio)!=null&&e.plan);qs.hidden=!t,zs.innerHTML=t?dS(n):"",t||(zs.hidden=!0,qs.textContent="Floor plan")}function kE(n){const t=Math.max(1,n/200);en.maxDistance=900*t,Object.assign(Qn.fog,{near:900*t,far:2600*t})}function Dp(){const n=document.activeElement;return!n||!(Ri.contains(n)||ar.contains(n))?"":n.getAttribute("name")?`[name="${n.getAttribute("name")}"]`:n.dataset.glass?`[data-glass="${n.dataset.glass}"]`:n.dataset.c?`[data-c="${n.dataset.c}"][data-v="${CSS.escape(n.dataset.v??"")}"]`:""}function Og(){for(const n of Array.from(Ga.querySelectorAll("[data-link=doors],[data-link=roof]"))){const t=n.dataset.link==="doors"?Bs:Ds;n.textContent=n.dataset.link==="doors"?t?"Close doors":"Open doors":t?"Roof on":"Roof off",n.setAttribute("aria-pressed",String(t))}}let Hl=null;function Fe(n,t=!1,e=!1){var I,M,y;Hl==null||Hl();const i=fc(n);if(i.length&&!n.walls){Ng(),Ri.innerHTML=`<b>This design can't be drawn</b><br>${i.join("<br>")}`;return}const s=e&&Ee?Ee:Cc(n);DE(n);const o=Math.max(s.width,s.depth,s.ridge);gr.scale.set(s.width+30,1,s.depth+s.porch+30),gr.position.z=s.porch/2;const r=uu(n);if(gr.visible=!r&&!s.ownPad,po.position.y=s.ground,po.material.depthWrite=!r,po.renderOrder=r?-2:0,Vi.position.set(-o*.9,o*(n.summer?1.15:1.7),o*1.25),Object.assign(Vi.shadow.camera,{left:-o*1.3,right:o*1.3,top:o*1.3,bottom:-o*1.3,near:1,far:o*5}),Vi.shadow.camera.updateProjectionMatrix(),kE(o),!t){const b=(W,nt)=>n.walls[W].openings.some(bt=>bt.kind===nt),P=se.filter(W=>b(W,"door")),k=P.find(W=>b(W,"window"))??P[0]??"front",C=["front","right","back","left"],z=C.indexOf(k),V=C[(z+1)%4],Z=C[(z+3)%4];ci(k,!1,(!b(V,"window")&&b(Z,"window")?.6:-.6)*(fi(n)?.6:1))}const a={apex:"Apex","reverse apex":"Reverse apex",pent:"Pent","reverse pent":"Reverse pent"}[n.roof],l=(b,P,k,C,z="",V=!1,Z="b")=>`<button class="${Z}${V?" on":""}" data-act="${b}" data-wall="${P}" data-i="${k}"${z}>${C}</button>`,c=b=>He(n)?{front:"Front",back:"Back",left:"Left end",right:"Right end"}[b]:b[0].toUpperCase()+b.slice(1),d={front:"F",back:"B",left:"L",right:"R"},h=Oh(n);if(Zt){const b=TE(),P=Dp(),k=CS(b);ar.hidden=!1,ar.innerHTML=TS(b),Ri.innerHTML=RS(b),$i.hidden=!k,k&&($i.innerHTML=k),Og(),Gl(),P&&((I=document.querySelector(`aside ${P}`))==null||I.focus({preventScroll:!0}));return}const u=!!be,p=b=>h.filter(P=>P.kind===b).map(P=>`<div class="cat-item"><span class="nm">${P.label}${u?` <small>+${Os(Jp(n,P.make()))}</small>`:""}</span>${se.map(k=>l("add",k,"",d[k],` data-key="${P.key}" title="Add to the ${c(k).toLowerCase()} wall" aria-label="Add ${P.label} to the ${c(k).toLowerCase()} wall"`,!1,"facebtn")).join("")}</div>`).join(""),g=se.flatMap(b=>n.walls[b].openings.map((P,k)=>({w:b,o:P,i:k})).sort((P,k)=>P.o.fromLeftIn-k.o.fromLeftIn)),m=(b,P)=>`<div class="fld"><span>${P}</span><div class="seg">${b}</div></div>`,_=(b,P,k)=>{const C=P.kind==="door"&&P.widthIn<40,z=m(`${l("move",b,k,"&laquo;",' data-by="-6" title="6in left"',!1,"s")}${l("move",b,k,"&lsaquo;",' data-by="-1" title="1in left"',!1,"s")}${l("move",b,k,"&rsaquo;",' data-by="1" title="1in right"',!1,"s")}${l("move",b,k,"&raquo;",' data-by="6" title="6in right"',!1,"s")}`,"Move"),V=pi(P)?m([1,2,3,4].map(nt=>l("panes",b,k,String(nt),` data-n="${nt}"`,P.panes===nt,"s")).join(""),"Panes"):"",Z=P.kind==="window"?m(l("open",b,k,"Fixed","",!P.opening,"s")+l("open",b,k,"Opening","",!!P.opening,"s"),"Type"):"",W=C?m(l("hinge",b,k,"Left","",P.hinges==="L","s")+l("hinge",b,k,"Right","",P.hinges!=="L","s"),"Hinged"):"";return`<div class="op-c">${z}${V}${Z}${W}</div>`},f=cn?g.find(b=>b.o.id===We):void 0;$i.hidden=!(f&&be),f&&be&&($i.innerHTML=`<div class="bar-h"><b>${f.o.label??f.o.kind}</b> <span>${c(f.w)}, ${Gi(n,f.o.fromLeftIn)} from the left. Drag to move it.</span>${l("remove",f.w,f.i,"Remove","",!1,"rm")}${l("select",f.w,f.i,"&times;",` data-id="${We}" aria-label="Close"`,!1,"x")}</div>${_(f.w,f.o,f.i)}`);const x=g.length?g.map(({w:b,o:P,i:k})=>{const C=P.id,z=cn&&We===C;return`<div class="placed${z?" sel":""}"><div class="row" data-act="select" data-wall="${b}" data-i="${k}" data-id="${C}">
      <span class="nm">${P.label??P.kind}<br><small style="color:var(--mute);font-weight:500">${Gi(n,P.fromLeftIn)} from the left · ${Gi(n,P.widthIn)} wide</small></span>
      <span class="face">${c(b)}</span>${cn?l("remove",b,k,"Remove","",!1,"rm"):""}</div>${z&&!be?_(b,P,k):""}</div>`}).join(""):'<div class="none">Nothing placed yet.</div>',w=se.map(b=>{const P=mc(n,b).length,k=He(n)?{front:"high side",back:"low side",left:"",right:""}[b]:"";return`<div class="wrow"><div><b>${c(b)}</b><span>${[k,In(n,b)+(rn(n)?"":` (frame ${Zg(n.walls[b].frameLengthIn)})`),P===1?"truss in the middle":P>1?`${P} trusses`:""].filter(Boolean).join(" · ")}</span></div>${l("view",b,"","View",' title="Turn the building to this wall"',!1,"b view")}</div>`}).join(""),v=[...i,...zh(n)],E=cn&&Ce?$h(Ce,n):null,A=!!(E&&(E.total||E.lines.length)),T=fi(n)&&u?"":`<details class="acc" ${Ps().has("items")?"open":""} data-sec="items"><summary>Doors &amp; windows</summary><div class="accbody">
      ${cn?`<div class="tip">Pick an item and choose a wall: <b>F</b>ront, <b>B</b>ack, <b>L</b>eft or <b>R</b>ight. Drag a door or window along its wall to move it, or click a placed item below to change it.</div>
      <div class="plbl">Doors</div>${p("door")}
      <div class="plbl">Windows</div>${p("window")}`:""}
      <div class="plbl">Placed items</div>${x}
    </div></details>`;if(ar.hidden=!u,u){const b={c:be,rec:n,product:kn,state:ca,open:Ps()},P=Dp();ar.innerHTML=wS(b,Ce,Pa)+(v.length?`<p class="warn">${v.join("<br>")}</p>`:""),Ri.innerHTML=ES(b)+T,Gl(),P&&((M=document.querySelector(`aside ${P}`))==null||M.focus({preventScroll:!0}));return}Gl(),Ri.innerHTML=`<div class="spec"><div class="head">${n.job?`Order ${n.job} · `:""}${n.summer?`${n.summer.model} summer house · ${_o(n)}`:`${_o(n)} ${a.toLowerCase()}`} · ${n.cladding??""}</div>
    <div class="sub">${[uc(n),/^(no|none)$/i.test(n.treatment??"")?"Untreated":n.treatment].filter(Boolean).join(" · ")}</div></div>
    ${cn?`<div class="price${A?" has":""}"><div class="price-h"><span>Your changes</span><b>${E&&E.total?`+£${E.total}`:E!=null&&E.lines.some(b=>/priced by the office/.test(b))?"Office to price":"No extra cost"}</b></div>${E&&E.lines.length?`<ul>${E.lines.map(b=>`<li>${b}</li>`).join("")}</ul>`:""}
      ${l("reset","","","Start again","",!1,"link")}</div>`:""}
    ${rn(n)?`<p class="note">${n.studio.model} garden room · ${In(n,"front")} x ${In(n,"left")}${(y=n.studio.rooms)!=null&&y.length?` · ${n.studio.rooms.join(" | ")}`:""}${cn?`<br>${ku(n)}`:""}</p>`:""}
    ${n.summer&&cn?`<p class="note">${ku(n)}</p>`:""}
    ${Hi?`<p class="msg">${Hi}</p>`:""}
    ${v.length?`<p class="warn">${v.join("<br>")}</p>`:""}
    ${T}
    ${cn&&rn(n)?`<details class="acc" ${Ps().has("finish")?"open":""} data-sec="finish"><summary>Colours</summary><div class="accbody"><div class="plbl">Fascias</div><div class="seg wide">${a0.map(b=>l("fascia","","",b,` data-key="${b}"`,lr(n)===b,"s")).join("")}</div>
      <div class="plbl">UPVC, outside (white inside)</div><div class="seg wide">${c0.map(b=>l("upvc","","",b,` data-key="${b}"`,fo(n)===b,"s")).join("")}</div></div></details>`:""}
    ${cn&&Yp(n)?`<details class="acc" ${Ps().has("finish")?"open":""} data-sec="finish"><summary>Verandah</summary><div class="accbody"><div class="seg wide">${u0.map(b=>l("verandah","","",b?`${b}ft`:"None (18in roof)",` data-n="${b}"`,(n.summer.verandahFt??0)===b,"s")).join("")}</div></div></details>`:""}
    <details class="acc" ${Ps().has("walls")?"open":""} data-sec="walls"><summary>Walls</summary><div class="accbody">${w}
      <p class="note foot">Each wall is seen from outside and measured from its left end. Window heights are indicative.</p></div></details>`}let We=null;const UE=new Set(["items","finish"]),NE=new Set(["size","options"]),OE=new Set(["size","clad","pack","base","items"]),Ps=()=>Zt?OE:be?NE:UE;Ri.addEventListener("toggle",n=>{var e;const t=n.target;(e=t.dataset)!=null&&e.sec&&t.isConnected&&(t.open?Ps().add(t.dataset.sec):Ps().delete(t.dataset.sec))},!0);let FE=1e3;const Au=n=>{if(n.target.closest("select"))return;const t=n.target.closest("[data-c]");if(t){RE(t.dataset.c,t.dataset.v??"");return}const e=n.target.closest("[data-act]");if(!e||!st)return;const{act:i,wall:s,i:o,by:r,n:a,key:l,id:c}=e.dataset,d=s,h=Number(o);if(i==="view"){ci(d);return}if(i==="select"){We=We===c?null:c,We&&ci(d),Fe(st,!0);return}if(!(e.classList.contains("on")&&(i==="panes"||i==="open"||i==="hinge"||i==="fascia"||i==="upvc"||i==="verandah"))){if(i==="reset"&&Ce){st=Zn(Ce),Hi="",We=null,Fe(st,!0);return}i==="remove"&&n.stopPropagation(),Tu(u=>{const p=i==="move"?Uh(u,d,h,Number(r)):i==="panes"?Nh(u,d,h,Number(a)):i==="open"?be?Zp(u,d,h,!u.walls[d].openings[h].opening):Xp(u,d,h):i==="hinge"?h0(u,d,h):i==="fascia"?l0(u,l):i==="upvc"?d0(u,l):i==="verandah"?f0(u,Number(a)):i==="remove"?qp(u,d,h):i==="add"?Kp(u,d,l):{ok:!1,why:""};if(p.ok&&i==="add"){const g=u.walls[d].openings[u.walls[d].openings.length-1];g.id=`n${FE++}`,We=g.id}return p}),i==="add"&&We&&ci(d)}},Fg=n=>{var e;const t=n.target;(e=t.dataset)!=null&&e.glass&&da(i=>z1(i,t.dataset.glass,t.value))};Ri.addEventListener("change",Fg);$i.addEventListener("change",Fg);Ri.addEventListener("click",Au);ar.addEventListener("click",Au);$i.addEventListener("click",Au);$i.addEventListener("pointerdown",n=>n.stopPropagation());Ri.addEventListener("change",n=>{const t=n.target;if(Zt&&(t.name==="rlength"||t.name==="rdepth")){const o=Zt,r=Number(t.value),a=o.metres?r/.3048:Math.round(r*2)/2,l=Math.abs(a-Math.round(a))<.02?Math.round(a):Math.round(a*1e3)/1e3,c=t.name==="rlength";setTimeout(()=>{if(Zt!==o)return;const d=ma(dn,o)[c?0:1],h=Math.min(40,Math.max(d,l));if(!(r>0)){Mn("Type a size, like 15."),Fe(st,!0,!0);return}const u=Math.abs(h-l)>.01?`The ${o.model} goes from ${Sh({...o,length:ma(dn,o)[0],depth:ma(dn,o)[1]})} up to ${Sh({...o,length:40,depth:40})}, so it's been set to fit.`:"";if(Math.abs((c?o.length:o.depth)-h)<.01){Mn(u),Fe(st,!0,!0);return}Ah(c?h:o.length,c?o.depth:h,u)});return}if(!be||t.name!=="width"&&t.name!=="depth")return;const e=be,i=Number(t.value),s=e.metres?Math.round(i/.3048):Math.round(i*12)/12;setTimeout(()=>{if(!(s>=3&&s<=40)){Mn(e.metres?"Sizes run from 0.9m to 12m.":"Sizes run from 3ft to 40ft."),st&&Fe(st,!0);return}Math.abs((t.name==="width"?Ec(e):Tc(e))-s)<.01||((t.name==="width"?$b:Hb)(e,s),Mi(yi(e)))})});Ga.addEventListener("click",n=>{var i;const t=(i=n.target.closest("[data-link]"))==null?void 0:i.dataset.link;if(!t||!st)return;if(t==="again"){if(Bs=Ds=!1,Pa=!1,Zt)Co({...Zt,base:!1},!1);else if(be){const{kind:s,model:o,roof:r,clad:a,length:l,gable:c,treatment:d,paint:h,metres:u}=be;Ur({kind:s,model:o,roof:r,clad:a,length:l,gable:c,treatment:d,paint:h,metres:u})}else Ur();Mn("Back to our standard one in this size.");return}if(t==="doors"||t==="roof"){if(t==="doors"){Bs=!Bs,LE(),Og();return}Ds=!Ds,Fe(st,!0),t==="roof"&&Ds&&EE();return}const e=se.find(s=>st.walls[s].openings.some(o=>o.kind==="door"))??"front";ci(e,!0,t==="front"?0:-.6)});function Ru(){const n=Jn.clientWidth,t=Jn.clientHeight;De.setSize(n,t),Rc.setSize(n,t),Ge.aspect=n/t,Ge.updateProjectionMatrix(),xd&&(!Bg||Math.abs(n-xd)>60)&&t<400&&st&&Ee&&ci(se.find(e=>st.walls[e].openings.some(i=>i.kind==="door"))??"front",!1),xd=n}let xd=0,Bg=!1;en.addEventListener("start",()=>{Bg=!0});new ResizeObserver(Ru).observe(Jn);Ru();const kp=new N;De.setAnimationLoop(()=>{if(ri){ri.t=Math.min(1,ri.t+.045);const n=1-Math.pow(1-ri.t,3);Ge.position.lerpVectors(ri.from,ri.to,n),ri.t>=1&&(ri=null)}PE(performance.now()),en.update(),Xe==null||Xe.traverse(n=>{const t=n.userData.normal;t&&(kp.copy(Ge.position).sub(n.position).normalize(),n.visible=t.dot(kp)>.15)}),De.render(Qn,Ge),Rc.render(Qn,Ge)});const zg=["https://crm.insheds.uk","https://bright-start-crm.lovable.app"],$g=n=>zg.includes(n)||/^https:\/\/[a-z0-9-]+\.lovable\.app$/.test(n)&&n.includes("4406f844");window.addEventListener("message",n=>{if(!$g(n.origin))return;const t=n.data;if(t&&t.type==="insheds-design-record"&&(t.record||t.order)){Ch=n.origin;const e=mg(t);e.ok&&mo(e.record,t.editable===!0||To.get("edit")==="1"),window.parent.postMessage({type:"insheds-design-open",ok:e.ok,...e.ok?{record:Hs(e.record),notes:e.notes,standard:e.standard,outOfStep:e.outOfStep}:{why:e.why}},n.origin)}});let Hg=()=>{};To.get("embed")==="1"&&iS($g,{ready:new Promise(n=>{Hg=n}),open:mo,look:(n,t)=>ci(n,!1,t),picture:Vg,forCrm:Hs,title:n=>[`${n.job?`${n.job}  `:""}${rn(n)?`${n.studio.model} ${In(n,"front")} x ${In(n,"left")}`:`${_o(n)} ${n.summer?n.summer.model:`${n.roof}${n.potting?" potting shed":""}`}`}, ${n.cladding??""}`,[uc(n),/^(no|none)$/i.test(n.treatment??"")?"Untreated":n.treatment,uu(n)?"ground screw base":""].filter(Boolean).join(" · ")]});function Gg(n,t=!1){const e=n.get("design")?zb(n.get("design"),n.get("opts")??""):null;if(e){const r=bg(e),a=t&&!kr?be:null,l=!!a&&["kind","model","roof","length","gable","verandahFt"].every(c=>r[c]===void 0||r[c]===a[c]);return Ur(r,l),!0}const i=Ba.find(r=>{var a;return r.toLowerCase()===((a=n.get("studio"))==null?void 0:a.toLowerCase())});if(!i)return!1;vr=Number(n.get("variant"))||0,va=(n.get("colour")??"").slice(0,30);const s=t&&(Zt==null?void 0:Zt.model)===i&&dn?dn.variants.find(r=>r.id===vr):void 0;if(s){const r=Zt.length===s.length&&Zt.depth===s.depth;return Object.assign(Zt,{length:s.length,depth:s.depth,clad:s.clad,pack:s.pack,...va?{colour:va}:{}}),vr=0,Ro("",r),!0}const o=n.get("room")?H1(n.get("room")):null;return o?Co(Mu({...o,model:i}),!1):Co({model:i,...Dg(i)}),!0}if(Ha){document.body.classList.add("viewer"),en.enableZoom=!1,en.enablePan=!1,De.domElement.style.touchAction="pan-y",window.addEventListener("message",t=>{var e;t.source===window.parent&&/^https:\/\/([\w-]+\.)*(insheds\.co\.uk|myshopify\.com|shopifypreview\.com)$/.test(t.origin)&&((e=t.data)==null?void 0:e.type)==="insheds-view"&&typeof t.data.search=="string"&&Gg(new URLSearchParams(t.data.search.slice(0,16e3)),!0)});let n=0;Hl=()=>{clearTimeout(n),n=window.setTimeout(async()=>{Zt&&ga==="loading"||window.parent.postMessage({type:"insheds-view-shown",link:await Cu()},"*")},60)}}const Da=To,ns=Da.get("demo"),cc={"shiplap 8x6":{treatment:"complete"},"heavy duty 8x6":{clad:"heavy",treatment:"complete"},"super duty 10x8":{clad:"super",length:10,gable:8,treatment:"complete"},kelmarsh:{kind:"summer",model:"Kelmarsh",...sr.Kelmarsh},elkington:{kind:"summer",model:"Elkington",...sr.Elkington},welford:{kind:"summer",model:"Welford",...sr.Welford,paint:"Sage Green"},stamford:{kind:"summer",model:"Stamford",...sr.Stamford},"potting 8x6":{kind:"potting",treatment:"complete"}},Do=document.getElementById("picker");Do.innerHTML="<span>Test designs</span>"+[...Object.keys(rr),"potting 8x6"].map(n=>`<button data-job="${n}">${/^example-/.test(n)?n.replace("example-",""):n}</button>`).join("");Do.insertAdjacentHTML("beforeend",`<form id="any"><input name="size" placeholder="Any size, e.g. 20 x 10" aria-label="Size, length first" autocomplete="off">
  <select name="kind" aria-label="Type"><option>Shiplap</option><option>Heavy Duty</option><option>Super Duty</option><option>Weatherboard</option>${Object.keys(hs).map(n=>`<option>${n}</option>`).join("")}</select>
  <select name="roof" aria-label="Roof"><option value="apex">Apex</option><option value="pent">Pent</option></select><button>Draw it</button><em></em></form>`);Do.querySelector("form").addEventListener("submit",n=>{n.preventDefault();const t=n.target,e=l=>t.elements.namedItem(l).value,i=t.querySelector("em"),s=xa(e("size")),o=e("kind"),r=e("roof");if(!s){i.textContent=`Type a size like 20 x 10 or 8'6" x 6', up to 40ft.`;return}i.textContent="";const a=o in hs?Vp({model:o,lengthFt:s.lengthFeet,widthFt:s.widthFeet,cladding:"Shiplap T&G",roof:r}):Hh({size:e("size"),roof:r,cladding:{Shiplap:"Shiplap T&G","Heavy Duty":"Heavy Duty T&G","Super Duty":"22mm Loglap (Super Duty)"}[o]??o});a&&mo({...a,treatment:"Complete 'golden brown' treatment"},!0)});Do.addEventListener("click",n=>{var e;const t=(e=n.target.dataset)==null?void 0:e.job;t&&(history.replaceState(null,"",`?demo=${encodeURIComponent(t)}`),cc[t]?Ur(cc[t]):mo(rr[t],!0))});Do.hidden=!ns&&!Da.has("test");Da.get("embed")==="1"&&(Do.style.display="none",document.body.classList.add("embed"));De.domElement.addEventListener("pointerdown",()=>{ri=null});const dc=(n,t)=>JSON.stringify(n.walls)===JSON.stringify(t.walls);async function Cu(){var t,e;const n=Zt?{room:{c:Zt,flipped:Xs,...dc(Ce,st)?{}:{openings:Up(st)},...(e=(t=st.studio)==null?void 0:t.outside)!=null&&e.length?{outside:st.studio.outside}:{}}}:{shed:{c:be,...dc(Ce,st)?{}:{openings:Up(st)}}};return`${location.origin}/#d=${await zS(n)}`}const Up=n=>Object.fromEntries(se.map(t=>[t,n.walls[t].openings]));function Vg(n,t){const e=We,i=De.getPixelRatio(),s=[];Xe==null||Xe.traverse(l=>{l.userData.normal&&l.visible&&(s.push(l),l.visible=!1)}),De.setPixelRatio(1),De.setSize(n,t,!1),Ge.aspect=n/t,Ge.updateProjectionMatrix(),Ge.updateMatrixWorld();const o=new Ys().makeEmpty();Xe==null||Xe.traverseVisible(l=>{l.isMesh&&o.expandByObject(l)});let r=0;for(const l of[o.min.x,o.max.x])for(const c of[o.min.y,o.max.y])for(const d of[o.min.z,o.max.z]){const h=new N(l,c,d).project(Ge);r=Math.max(r,Math.abs(h.x),Math.abs(h.y))}Ge.zoom=r>0&&r<.86?Math.min(2,.86/r):1,Ge.updateProjectionMatrix(),De.render(Qn,Ge),Ge.zoom=1;const a=De.domElement.toDataURL("image/jpeg",.92);for(const l of s)l.visible=!0;return We=e,De.setPixelRatio(i),Ru(),a}const Gl=hE(document.getElementById("foot"),{design:()=>!st||!Ce||!be||To.get("embed")==="1"||Ha?null:Zt?jS(Zt,st,Ce,dn):YS(be,st,Ce,kn),link:Cu,picture:Vg,model:()=>(Zt==null?void 0:Zt.model)??null,say:Mn,saving:()=>Wg,saveQuote:async()=>{await(go==null?void 0:go.save())},basket:n=>Zt||!be||!kn||!Ce||!st?null:oE(kn,be,Ce,st,n),setId:()=>(kn==null?void 0:kn.setId)??""}),yd=fE(location.hash),Sl=document.getElementById("quoted");let go=null,Wg=!1;function BE(n,t,e=!1){var i;Wg=t,Sl.hidden=!1,Sl.innerHTML=`<p></p>${t?`<button type="button"${e?" disabled":""}>Save to my quote</button>`:""}`,Sl.querySelector("p").textContent=n,(i=Sl.querySelector("button"))==null||i.addEventListener("click",()=>go==null?void 0:go.save()),Gl()}async function Np(n){const t=mE(n),e=t?await Eg(t):null,i=Ba.find(s=>s.toLowerCase()===(n==null?void 0:n.m));if(i){if(e!=null&&e.room){qg(e);return}Co(Mu({...Ym(n),model:i}),!1),n.fl&&(Xs=!0,Ce=ms(Ce),st=ms(st),Fe(st,!0))}}async function zE(){var s,o;if(!Zt||!st)return null;const n=Zt,t=lu(n),e=Xs?ms(t):t,i=!dc(st,e)||!!((o=(s=st.studio)==null?void 0:s.outside)!=null&&o.length);return pE(n,$a(dn,n),Fi[n.pack].laminate,Xs,i?(await Cu()).split("#d=")[1]??null:null)}async function Xg(){const n=/^#d=([\w-]+)$/.exec(location.hash);if(!n)return!1;const t=await Eg(n[1]);return t?(qg(t),!0):(Mn("That design link isn't complete. Ask for it again, or start a new one here."),!1)}function qg(n){var e;const t=i=>{var r,a;const s=st,o=NS(Ce,i);(a=(r=n.room)==null?void 0:r.outside)!=null&&a.length&&o.studio&&(o.studio.outside=n.room.outside,Rr(o));try{return st=o,Fe(st,!1),!dc(o,Ce)}catch{return st=s,Fe(st,!1),!1}};n.room?(Co(n.room.c,!1),n.room.flipped&&(Xs=!0,Ce=ms(Ce),st=ms(st)),Ao=t(n.room.openings)||!!((e=n.room.outside)!=null&&e.length),Pg=100):n.shed&&(Ur(n.shed.c),Ws=t(n.shed.openings))}window.addEventListener("hashchange",()=>{/^#d=/.test(location.hash)&&Xg()});const $s=new v1,Op=new yt;let Ye=null,ui=0;const Un=document.createElement("div");Un.className="readout";Un.hidden=!0;Jn.append(Un);function Yg(n){const t=De.domElement.getBoundingClientRect();Op.set((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1),$s.setFromCamera(Op,Ge)}function Iu(n,t){const e=new N;if(!$s.ray.intersectPlane(t,e)||!Ee)return null;const i=Ee.walls[n];return e.sub(i.o).dot(i.u)}De.domElement.addEventListener("pointerdown",n=>{if(Ha||!cn||!st||!Xe||!Ee||fi(st))return;if(Yg(n),Zt){HE(n);return}const t=$s.intersectObjects(Xe.children,!1).find(l=>l.object.userData.opening);if(!t)return;const{wall:e,idx:i}=t.object.userData.opening,s=Ee.walls[e],o=new bi().setFromNormalAndCoplanarPoint(s.n,s.o),r=Iu(e,o);if(r===null)return;n.stopImmediatePropagation(),en.enabled=!1;const a=st.walls[e].openings[i];Ye={wall:e,idx:i,from:a.fromLeftIn,u0:r,plane:o,to:a.fromLeftIn,trial:st,x:n.clientX,y:n.clientY,live:!1},We=a.id??null,De.domElement.setPointerCapture(n.pointerId),De.domElement.style.cursor="grabbing"},{capture:!0});De.domElement.addEventListener("pointermove",n=>{if(Ha||!st||!Ee||fi(st))return;if(Yg(n),Zt){GE(n);return}if(!Ye){if(cn&&Xe&&n.buttons===0){const l=$s.intersectObjects(Xe.children,!1).some(c=>c.object.userData.opening);De.domElement.style.cursor=l?"grab":""}return}if(!Ye.live&&Math.hypot(n.clientX-Ye.x,n.clientY-Ye.y)<5)return;Ye.live=!0;const t=Iu(Ye.wall,Ye.plane);if(t===null)return;const e=rn(st)?10/25.4:.5,i=Ye.from+Math.round((t-Ye.u0)/e)*e,s=Zn(st);Uh(s,Ye.wall,Ye.idx,i-Ye.from);const o=s.walls[Ye.wall].openings[Ye.idx],r=s.walls[Ye.wall].frameLengthIn-o.fromLeftIn-o.widthIn;Un.textContent=`${Gi(s,o.fromLeftIn)} from the left · ${Gi(s,r)} from the right`;const a=Jn.getBoundingClientRect();Un.hidden=!1,Un.style.left=`${Math.max(8,Math.min(a.width-Un.offsetWidth-8,n.clientX-a.left+16))}px`,Un.style.top=`${Math.max(8,Math.min(a.height-40,n.clientY-a.top+18))}px`,!(Math.abs(o.fromLeftIn-Ye.to)<.01)&&(Ye.to=o.fromLeftIn,Ye.trial=s,ui||(ui=requestAnimationFrame(()=>{ui=0,Ye&&Cc(Ye.trial)})))});let Ke=null;const jg=()=>{var t,e;const n=(t=$s.intersectObjects(Xe.children,!1)[0])==null?void 0:t.object.userData;return n!=null&&n.opening?{wall:n.opening.wall,id:(e=st.walls[n.opening.wall].openings[n.opening.idx])==null?void 0:e.id}:n!=null&&n.outside?n.outside:null};function $E(){let n=null;const t=new N;for(const e of se){const i=Ee.walls[e];if($s.ray.direction.dot(i.n)>=0||!$s.ray.intersectPlane(new bi().setFromNormalAndCoplanarPoint(i.n,i.o),t))continue;const s=t.distanceTo($s.ray.origin),o=t.sub(i.o).dot(i.u),r=st.walls[e].frameLengthIn;o<-2||o>r+2||t.y<-30||t.y>Ee.ridge+30||(!n||s<n.d)&&(n={wall:e,u:o,d:s})}return n}function HE(n){var a,l;const t=jg();if(!(t!=null&&t.id))return;const e=Po(st,t.id),i=(l=(a=st.studio)==null?void 0:a.outside)==null?void 0:l.find(c=>c.id===t.id),s=e?e.o.fromLeftIn:i.atIn-Vn[i.kind].widthIn/2,o=new bi().setFromNormalAndCoplanarPoint(Ee.walls[t.wall].n,Ee.walls[t.wall].o),r=Iu(t.wall,o);r!==null&&(n.stopImmediatePropagation(),en.enabled=!1,Ke={id:t.id,wall:t.wall,grip:r-s,left:s,x:n.clientX,y:n.clientY,live:!1,trial:st,fixed:!!(e!=null&&e.o.corner)},De.domElement.setPointerCapture(n.pointerId),De.domElement.style.cursor="grabbing")}function GE(n){var h,u;if(!Ke){Xe&&n.buttons===0&&(De.domElement.style.cursor=jg()?"grab":"");return}if(!Ke.live&&Math.hypot(n.clientX-Ke.x,n.clientY-Ke.y)<5)return;if(Ke.fixed){Ke.live||Mn("A corner window stays on its corner."),Ke.live=!0;return}Ke.live=!0;const t=$E();if(!t)return;const e=Zn(st),i=10/25.4;if(!Wm(e,Ke.id,t.wall,Math.round((t.u-Ke.grip)/i)*i).ok)return;const o=Po(e,Ke.id),r=(u=(h=e.studio)==null?void 0:h.outside)==null?void 0:u.find(p=>p.id===Ke.id),a=o?o.o.fromLeftIn:r.atIn,l=o?o.o.widthIn:0,c=e.walls[t.wall].frameLengthIn;Un.textContent=`${Ra[t.wall][0].toUpperCase()}${Ra[t.wall].slice(1)} · ${Gi(e,a)} from the left · ${Gi(e,c-a-l)} from the right`;const d=Jn.getBoundingClientRect();Un.hidden=!1,Un.style.left=`${Math.max(8,Math.min(d.width-Un.offsetWidth-8,n.clientX-d.left+16))}px`,Un.style.top=`${Math.max(8,Math.min(d.height-40,n.clientY-d.top+18))}px`,!(t.wall===Ke.wall&&Math.abs(a-Ke.left)<.01)&&(Ke.wall=t.wall,Ke.left=a,Ke.trial=e,ui||(ui=requestAnimationFrame(()=>{ui=0,Ke&&Cc(Ke.trial)})))}function VE(){if(!Ke)return;const n=Ke;Ke=null,ui&&(cancelAnimationFrame(ui),ui=0),Un.hidden=!0,en.enabled=!0,De.domElement.style.cursor="",We=n.id,n.trial!==st&&(st=n.trial,Ao=!0),Fe(st,!0)}const Kg=()=>{if(Zt){VE();return}if(!Ye)return;const n=Ye;if(Ye=null,ui&&(cancelAnimationFrame(ui),ui=0),Un.hidden=!0,en.enabled=!0,De.domElement.style.cursor="",Math.abs(n.to-n.from)<.01){st&&Fe(st,!0);return}Tu(t=>Uh(t,n.wall,n.idx,n.to-n.from))};De.domElement.addEventListener("pointerup",Kg);De.domElement.addEventListener("pointercancel",Kg);const Fp=C0(location.hash);if(Fp||/order=/.test(location.hash)){Do.style.display="none",document.querySelector(".brand").textContent="Your order",document.title="Your IN Sheds order";const n=document.createElement("div");n.id="order",Ri.before(n);const t=document.createElement("div");t.className="empty",t.textContent="Your 3D design will appear here soon.";let e=null;$l=()=>e==null?void 0:e(),P0(Fp??"",n,{show(i,s){i?(t.remove(),Xe&&(Xe.visible=!0),mo(i,s)):(document.getElementById("view").append(t),Ri.innerHTML="",Xe&&(Xe.visible=!1))},working:()=>st?Hs(st):null,onChange(i){e=i}})}else if(yd){const n=qm(yd.room);Ba.find(e=>e.toLowerCase()===(n==null?void 0:n.m))?Np(n):Co({model:"Hartwell",...Dg("Hartwell")}),gE(yd,{open:Np,now:zE,show:BE}).then(e=>{go=e})}else Da.get("embed")==="1"?mo(rr[ns&&rr[ns]?ns:"example-1"],cn):ns&&rr[ns]&&!cc[ns]?mo(rr[ns],cn):Gg(Da)||(Ur(cc[ns??""]??{}),Xg());rb.then(()=>{for(const n of lc)n.dispose();lc.clear(),_b(),st&&Cc(st),window.__ready=!0,Hg()});if(window.parent!==window)for(const n of zg)window.parent.postMessage({type:"insheds-builder-ready"},n);
