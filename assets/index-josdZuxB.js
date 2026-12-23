(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const sh=n=>!!n.summer,ln=n=>!!n.studio,Gl=n=>/upvc/i.test(n.type??""),oh=n=>/composite/i.test(n.cladding??""),Yo=n=>{var t;return((t=n.studio)==null?void 0:t.fascia)??(oh(n)?"Anthracite":"Match cladding")},no=n=>{var t;return((t=n.studio)==null?void 0:t.upvc)??"Anthracite"},rh=n=>n.covering||(n.studio?"EPDM rubber":/super/i.test(n.cladding??"")&&!n.summer?"Black 40kg felt":"Green mineral felt"),up=n=>ln(n)&&n.studio.units!=="ft",ie=["front","back","left","right"],Oe=n=>n.roof==="pent"||n.roof==="reverse pent";function ah(n){var i;const t=[],e=n;if(!e||typeof e!="object")return["not a design record"];["apex","reverse apex","pent","reverse pent"].includes(e.roof)||t.push(`unknown roof "${e.roof}"`);for(const s of ie){const o=(i=e.walls)==null?void 0:i[s];if(!o){t.push(`missing ${s} wall`);continue}const r=[...o.openings??[]].sort((a,l)=>a.fromLeftIn-l.fromLeftIn);r.forEach((a,l)=>{(a.fromLeftIn<0||a.fromLeftIn+a.widthIn>o.frameLengthIn+.01)&&t.push(`${s}: ${a.label??a.kind} runs off the wall`),l&&r[l-1].fromLeftIn+r[l-1].widthIn>a.fromLeftIn+.01&&t.push(`${s}: openings overlap`)})}return t}const hg=n=>{const t=Math.floor(n/12+1e-9),e=Math.round((n-t*12)*2)/2;return e?`${t}ft ${e}in`:`${t}ft`};function fp(n,t){const e=n.walls[t].frameLengthIn,s=(Oe(n)?t==="front"||t==="back":t==="left"||t==="right")&&!n.summer&&/super|22mm/i.test(n.cladding??"")&&e>117;if(ln(n)||!(e>142||s))return null;const o=(e-3)/2;return[[0,o],[e-o,e]]}const sl={w:100/25.4,d:12/25.4};function ug(n,t){if(!fp(n,t))return[];const i=n.walls[t].frameLengthIn,s=i/2,o=sl.w/2,r=n.walls[t].openings,a=r.find(c=>c.kind==="door"&&c.fromLeftIn<s&&c.fromLeftIn+c.widthIn>s);return(a?a.fromLeftIn>85?[81.5,i-81.5]:[a.fromLeftIn-3,a.fromLeftIn+a.widthIn+3]:[s]).filter(c=>c>o+6&&c<i-o-6&&!r.some(d=>d.fromLeftIn<c+o&&d.fromLeftIn+d.widthIn>c-o))}const $r=n=>Math.round((n+2)/12);function qc(n,t){const e=Oe(n)?t==="front"||t==="back":t==="left"||t==="right",i=(n.walls[t].frameLengthIn+(e?5:2))/12,s=Math.round(i);return Math.abs(i-s)<.3?s:Math.round(i*12)/12}const pp=n=>`${(n*.3048).toFixed(2).replace(/0$/,"")}m`,Kr=n=>{const t=Math.floor(n+1e-6),e=Math.round((n-t)*12);return e?`${t}ft ${e}in`:`${t}ft`},gi=(n,t)=>{var i;const e=n.walls[t].frameLengthIn;return up(n)?`${(e*.0254).toFixed(e*.0254<10?2:1).replace(/0$/,"")}m`:ln(n)?Kr(((i=n.studio.soldFt)==null?void 0:i[t==="front"||t==="back"?0:1])??$r(e)):(n.metres?pp:Kr)(qc(n,t))},ia=n=>{var s;if((s=n.studio)!=null&&s.soldFt)return`${gi(n,"front")} x ${gi(n,"left")}`;if(ln(n))return up(n)?`${gi(n,"front")} x ${gi(n,"left")}`:`${Kr(Math.max($r(n.walls.front.frameLengthIn),$r(n.walls.left.frameLengthIn)))} x ${Kr(Math.min($r(n.walls.front.frameLengthIn),$r(n.walls.left.frameLengthIn)))}`;const t=qc(n,"front"),e=qc(n,"left"),i=n.metres?pp:Kr;return n.summer?Oe(n)?`${i(t)} x ${i(e)}`:`${i(e)} x ${i(t)}`:`${i(Math.max(t,e))} x ${i(Math.min(t,e))}`},Ni=(n,t)=>ln(n)?`${Math.round(t*25.4)}mm`:`${Math.round(t*10)/10}in`;function mp(n,t,e){if(e&&n/2<8&&t<9)return 0;const i=(e?n/2:n)*t;return i>99?2:i>59?1:0}const sr=1/25.4,io=n=>Math.round(n*100)/100,ls=1.5,ns={Kelmarsh:{label:"Kelmarsh",door:"d_kelmarsh",doorLabel:"Kelmarsh double doors",win:"w_kelmarsh",winLabel:"Kelmarsh window",perSide:1,sides:!0,frontOpens:!1,sideOpens:!0},Elkington:{label:"Elkington",door:"d_elkington",doorLabel:"Elkington double doors",win:"w_elkington",winLabel:"Elkington window",perSide:1,sides:!0,frontOpens:!0,sideOpens:!0},Welford:{label:"Welford",door:"d_welford",doorLabel:"Welford double doors",win:"w_welford",winLabel:"Welford window",perSide:2,sides:!0,frontOpens:!0,sideOpens:!0,group:!0,pent:!0},Stamford:{label:"Stamford",door:"d_stamford",doorLabel:"Stamford door",win:"w_stamford",winLabel:"Stamford window",perSide:1,sides:!1,frontOpens:!1,sideOpens:!1},Dodd:{label:"Dodd",door:"d_dodd",doorLabel:"Dodd double doors",win:"w_dodd",winLabel:"Dodd window",perSide:1,sides:!0,frontOpens:!1,sideOpens:!0,sideMid:!0}},wr={d_kelmarsh:{w:1100,h:1780,sill:0},d_elkington:{w:1100,h:1780,sill:0},d_welford:{w:1100,h:1780,sill:0},d_dodd:{w:1100,h:1780,sill:0},d_stamford:{w:760,h:1780,sill:0},w_kelmarsh:{w:507,h:1040,sill:700},w_elkington:{w:483,h:1321,sill:457},w_welford:{w:483,h:1321,sill:457},w_stamford:{w:468,h:684,sill:1056},w_dodd:{w:507,h:725,sill:1015}};function Yc(n,t){const e=(n.type??"").replace(/_(f|o)$/,"");return!t.summer||!wr[e]?null:t.summer.model==="Elkington"?e.replace("_welford","_elkington"):e}function fg(n){var i;if(n.summer||n.studio||!n.walls)return n;const t=(i=Object.values(n.walls).flatMap(s=>(s==null?void 0:s.openings)??[]).find(s=>s.kind==="door"&&wr[s.type??""]))==null?void 0:i.type;if(!t)return n;const e=Object.keys(ns).find(s=>ns[s].door===t);return n.summer={model:e==="Welford"&&!/pent/.test(n.roof)?"Elkington":e},n}const pg=n=>wr[n].sill*sr,mg=n=>{var t;return Math.max(18.5,(t=n.summer)!=null&&t.verandahFt?n.summer.verandahFt*12+2.5:0)},gp=n=>{const t=ns[n],e=wr[t.door];return{kind:"door",type:t.door,label:t.doorLabel,widthIn:io(e.w*sr),heightIn:io(e.h*sr),fromLeftIn:0,hinges:"R"}},Ml=(n,t)=>{const e=ns[n],i=wr[e.win];return{kind:"window",type:e.win,label:e.winLabel+(t?", opening":""),widthIn:io(i.w*sr),heightIn:io(i.h*sr),fromLeftIn:0,opening:t,hinges:"R"}},gg={4:44,5:56,6:68,7:80,8:91,9:103,10:116,11:127,12:139,13:151,14:163,15:175},_g={3:35,4:47,5:59,6:70,7:82,8:94,9:106,10:118},lh=n=>gg[n]??Math.round((n*12-5)*10)/10,ch=n=>_g[n]??Math.round((n*12-2)*10)/10;function _p(n){const t=ns[n.model],e=n.roof?n.roof==="pent":!!t.pent,i=lh(n.lengthFt),s=ch(n.widthFt),o=e?i:s,r=e?s:i,a=gp(n.model);a.fromLeftIn=io((o-a.widthIn)/2);const l=[],c=wr[t.win].w*sr;for(let f=0;f<t.perSide;f++)for(const p of[-1,1]){const _=Ml(n.model,t.frontOpens),m=t.group?a.fromLeftIn-(f+1)*(c+ls):ls+f*(c+ls);m<ls-.01||m+c+ls>a.fromLeftIn+.01||(_.fromLeftIn=io(p<0?m:o-m-c),l.push(_))}const d=[...l,a].sort((f,p)=>f.fromLeftIn-p.fromLeftIn),h=f=>{if(!t.sides||r<c+2*ls)return[];const p=Ml(n.model,t.sideOpens);return p.fromLeftIn=io(t.sideMid?(r-c)/2:f==="left"?r-ls-c:ls),[p]};return{roof:e?"pent":"apex",cladding:n.cladding,eavesMm:1880,ridgeMm:2184,summer:{model:n.model,...n.verandahFt?{verandahFt:n.verandahFt}:{}},walls:{front:{frameLengthIn:o,openings:d},back:{frameLengthIn:o,openings:[]},left:{frameLengthIn:r,openings:h("left")},right:{frameLengthIn:r,openings:h("right")}}}}const Ai=1/25.4,In={1:507*Ai,2:980*Ai,3:1450*Ai,4:1922*Ai},vg={1:63,2:74,3:84,4:105},Ki={shiplapWindow:27,opening:32,door:42,doubleDoor:69,superDutyDoor:126,superDutyDoubleDoor:252},Ft=1.5,nu=3,fn=n=>Math.round(n*100)/100,_a=n=>/heavy|super/i.test(n.cladding??""),li=n=>n.kind==="window"&&(n.panes!==void 0||/joinery/.test(n.type??""));function ci(n){return JSON.parse(JSON.stringify(n))}function xg(n){return Oe(n)?["front","back"]:["left","right"]}function Vl(n){if(ln(n))return 0;const[t,e]=Oe(n)?[n.walls.front.frameLengthIn,n.walls.left.frameLengthIn]:[n.walls.left.frameLengthIn,n.walls.front.frameLengthIn],i=!!go(n,Oe(n)?"front":"left"),s=mp(Math.round((t+5)/12*4)/4,Math.round((e+2)/12*4)/4,i);return i?s*2:s}function Wl(n,t){const e=Vl(n);if(!xg(n).includes(t)||!e)return[];const i=n.walls[t].frameLengthIn,s=go(n,t),o=e/2;return(s?s.flatMap(([a,l])=>Array.from({length:o},(c,d)=>a+(l-a)*(d+1)/(o+1))):Array.from({length:e},(a,l)=>i*(l+1)/(e+1))).map(a=>[a-nu/2,a+nu/2])}function wg(n){return n.map((t,e)=>({o:t,i:e})).sort((t,e)=>t.o.fromLeftIn-e.o.fromLeftIn)}function go(n,t){return sh(n)?null:fp(n,t)}function vp(n,t,e){const i=go(n,t);return i?e.fromLeftIn+e.widthIn/2<(i[0][1]+i[1][0])/2?i[0]:i[1]:[0,n.walls[t].frameLengthIn]}function or(n,t,e){const[i,s]=vp(n,t,e);return s-i<88?3:4}function Xl(n,t,e){const i=n.walls[t],s=i.openings[e],[o,r]=vp(n,t,s);let a=o+Ft,l=r-Ft;for(const[c,d]of i.openings.entries())c!==e&&(d.fromLeftIn+d.widthIn<=s.fromLeftIn+.01?a=Math.max(a,d.fromLeftIn+d.widthIn+Ft):d.fromLeftIn>=s.fromLeftIn+s.widthIn-.01&&(l=Math.min(l,d.fromLeftIn-Ft)));return[a,l]}const qe=n=>({ok:!1,why:n}),en={ok:!0};function dh(n,t,e,i){const s=n.walls[t].openings[e],[o,r]=Xl(n,t,e),a=Math.min(Math.max(s.fromLeftIn+i,o),r-s.widthIn);return Math.abs(a-s.fromLeftIn)<.01?qe(i<0?"It can't go further left.":"It can't go further right."):(s.fromLeftIn=fn(a),en)}function hh(n,t,e,i){const s=n.walls[t].openings[e];if(!li(s))return qe("Only heavy duty windows have panes.");if(!In[i])return qe("A window has 1 to 4 panes.");if(i>or(n,t,s))return qe(`This part of the wall takes a window of up to ${or(n,t,s)} panes.`);const o=In[i],[r,a]=Xl(n,t,e);if(a-r<o-.01)return qe(`A ${i}-pane window needs ${Math.round(o)}in and there's only ${Math.floor(a-r)}in here.`);let l=s.fromLeftIn;return l+o>a&&(l=a-o),l<r&&(l=r),Object.assign(s,{fromLeftIn:fn(l),widthIn:fn(o),panes:i,type:`joinery_window_${i}_pane`,label:`${i}-pane window`}),en}function xp(n,t,e){var s;const i=n.walls[t].openings[e];if(i.kind!=="window")return qe("Only windows open.");if(n.summer)return i.opening=!i.opening,i.label=ns[n.summer.model].winLabel+(i.opening?", opening":""),en;if(Gl(i))return i.casement||i.topHung?qe("This window always opens."):(i.opening=!i.opening,i.opening?((s=n.studio)==null?void 0:s.model)!=="Foxton"&&(i.transomIn=fn(1300*Ai)):delete i.transomIn,i.label=i.opening?"UPVC window":"UPVC window, fixed",en);if(/^w_pot/.test(i.type??""))return i.opening=!i.opening,i.type=i.opening?"w_pot_o":"w_pot_f",en;if(!li(i)){const o=In[1],[r,a]=Xl(n,t,e);if(a-r<o-.01)return qe(`An opening window needs ${Math.round(o)}in and there's only ${Math.floor(a-r)}in here.`);let l=i.fromLeftIn;return l+o>a&&(l=a-o),l<r&&(l=r),Object.assign(i,{fromLeftIn:fn(l),widthIn:fn(o),panes:1,type:"joinery_window_1_pane",label:"1-pane window",opening:!0}),en}return i.opening=!i.opening,en}const yg=["Match cladding","Anthracite","White","Black"];function Mg(n,t){return n.studio?(n.studio.fascia=t,en):qe("Shed fascias are made from the cladding.")}const bg=["Anthracite","White","Black"];function Sg(n,t){return n.studio?(n.studio.upvc=t,en):qe("Only garden rooms have UPVC doors and windows.")}function Eg(n,t,e){const i=n.walls[t].openings[e];return i.kind==="window"?qe("Our windows are hung from the top."):(i.hinges=i.hinges==="L"?"R":"L",en)}function wp(n,t,e){const i=ie.reduce((s,o)=>s+n.walls[o].openings.filter(r=>r.kind==="door").length,0);return n.walls[t].openings[e].kind==="door"&&i===1?qe("A building needs at least one door."):(n.walls[t].openings.splice(e,1),en)}function iu(n,t,e,i){const s=n.walls[t],o=wg(s.openings).map(({o:l})=>[l.fromLeftIn-Ft,l.fromLeftIn+l.widthIn+Ft]);if(i&&Vl(n)===1)for(const l of Wl(n,t))o.push([l[0]-Ft,l[1]+Ft]);const r=go(n,t);r&&o.push([r[0][1]-Ft,r[1][0]+Ft]),o.sort((l,c)=>l[0]-c[0]);let a=Ft;for(const[l,c]of o){if(a+e<=l+.01)return fn(a);a=Math.max(a,c)}return a+e<=s.frameLengthIn-Ft+.01?fn(a):null}const Tg=[0,2,3,4],yp=n=>{var t,e,i;return((t=n.summer)==null?void 0:t.model)==="Kelmarsh"||((e=n.summer)==null?void 0:e.model)==="Welford"||((i=n.summer)==null?void 0:i.model)==="Elkington"};function Ag(n,t){return!n.summer||!yp(n)?qe("This building doesn't come with a verandah."):(t?n.summer.verandahFt=t:delete n.summer.verandahFt,en)}const Hr=18.8,Mp=n=>({kind:"window",type:n?"w_pot_o":"w_pot_f",label:"Potting window",widthIn:Hr,heightIn:41.3,fromLeftIn:0,opening:n,hinges:"R"});function uh(n){if(n.summer){const o=n.summer.model,r=ns[o];return[{key:r.door,kind:"door",label:r.doorLabel,make:()=>gp(o)},{key:`${r.win}_f`,kind:"window",label:`${r.winLabel}, fixed`,make:()=>Ml(o,!1)},{key:`${r.win}_o`,kind:"window",label:`${r.winLabel}, opening`,make:()=>Ml(o,!0)}]}if(ln(n)){const o=fn(1930*Ai),r=(l,c,d)=>()=>({kind:"window",type:"upvc_window",label:`UPVC window${c?"":", fixed"}`,widthIn:fn(l*Ai),heightIn:o,fromLeftIn:0,opening:c,hinges:"R",...d?{transomIn:fn(d*Ai)}:{}}),a=n.studio.model==="Foxton";return[{key:"upvc_dbl",kind:"door",label:"UPVC double doors (1500mm)",make:()=>({kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:fn(1500*Ai),heightIn:o,fromLeftIn:0,hinges:"R"})},{key:"sd_dbl",kind:"door",label:"Super Duty double doors",make:()=>({kind:"door",type:"sd_dbl",label:"Super Duty double doors",widthIn:fn(1500*Ai),heightIn:o,fromLeftIn:0,hinges:"R"})},...a?[{key:"upvc_win",kind:"window",label:"UPVC window, top opening (600mm)",make:r(600,!0)}]:[{key:"upvc_fix10",kind:"window",label:"UPVC window, fixed (1000mm)",make:r(1e3,!1)},{key:"upvc_top10",kind:"window",label:"UPVC window, top opening (1000mm)",make:r(1e3,!0,1300)}]]}const t=_a(n),e=(o,r,a)=>()=>({kind:"door",type:o,label:r,widthIn:a,heightIn:68.5,fromLeftIn:0,hinges:"R"}),i=(o,r)=>()=>({kind:"window",type:`joinery_window_${o}_pane`,label:`${o}-pane window`,widthIn:fn(In[o]),heightIn:25.98,fromLeftIn:0,panes:o,opening:r,hinges:"R"}),s=/super|22mm/i.test(n.cladding??"")?[{key:"d_sd_dbl",kind:"door",label:"Super Duty double doors (60in)",make:e("d_sd_dbl","Super Duty Double Door",60.5)},{key:"d_sd",kind:"door",label:"Super Duty single door (30in)",make:e("d_sd","Super Duty Door",30)}]:[{key:"d_std",kind:"door",label:"Single door",make:e("d_std","Standard Shed Door",25.98)},{key:"d_std30",kind:"door",label:"Wide single door (30in)",make:e("d_std30","Standard Shed Door (30in)",30)},{key:"d_std_dbl",kind:"door",label:"Double doors",make:e("d_std_dbl","Double Shed Door",53.5)}];if(n.potting)for(const o of[!1,!0])s.push({key:o?"w_pot_o":"w_pot_f",kind:"window",label:`Potting window, ${o?"opening":"fixed"}`,make:()=>Mp(o)});else if(t)for(const o of[1,2,3,4])s.push({key:`w${o}`,kind:"window",label:`${o}-pane window`,make:i(o,!1)});else s.push({key:"w_std",kind:"window",label:"Window",make:()=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:0,opening:!1,hinges:"R"})}),s.push({key:"w_open",kind:"window",label:"Opening window",make:i(1,!0)});return s}function bp(n,t,e){const i=uh(n).find(o=>o.key===e);if(!i)return qe("That item isn't available on this building.");const s=i.make();if(s.kind==="window"&&li(s)&&(s.panes??1)>1){const o=iu(n,t,s.widthIn,!1);if(o===null)return qe(`There's no room for a ${s.panes}-pane window on this wall.`);if(s.fromLeftIn=o,s.panes>or(n,t,s))return qe(`This part of the wall takes a window of up to ${or(n,t,s)} panes.`)}else{const o=iu(n,t,s.widthIn,s.kind==="window"&&!li(s)&&!n.summer);if(o===null)return qe(`There's no room for ${s.kind==="door"?"a door":"another window"} on this wall.`);s.fromLeftIn=o}if(s.kind==="door"&&!n.summer){const o=n.walls[t].frameLengthIn,r=fn(o-Ft-s.widthIn),a=n.walls[t].openings.some(d=>d.fromLeftIn<r+s.widthIn+Ft&&d.fromLeftIn+d.widthIn+Ft>r),l=go(n,t),c=l&&r<l[0][1]&&r+s.widthIn>l[1][0];!a&&!c&&(s.fromLeftIn=r)}return s.added=!0,n.walls[t].openings.push(s),en}const is=(n,t)=>n.walls[t].openings.filter(e=>e.kind==="window").sort((e,i)=>e.fromLeftIn-i.fromLeftIn);function fh(n,t,e){const i=n.walls[t],s=i.frameLengthIn,o=is(n,t),r=go(n,t),a=Ft/2;if(!o.length)return qe("There are no windows on this wall.");const l=i.openings.filter(_=>_.kind!=="window").map(_=>[_.fromLeftIn-Ft,_.fromLeftIn+_.widthIn+Ft]);if(!n.summer&&Vl(n)===1&&!o.every(li))for(const[_,m]of Wl(n,t))l.push([_-a,m+a]);r&&l.push([r[0][1]-Ft,r[1][0]+Ft]),l.sort((_,m)=>_[0]-m[0]);const c=[];let d=Ft;for(const[_,m]of l)_-d>1&&c.push([d,_]),d=Math.max(d,m);s-Ft-d>1&&c.push([d,s-Ft]);const h=_=>_.reduce((m,g)=>m+g.widthIn,0)+(_.length-1)*Ft,f=(_,m,g)=>{const u=[],x=g?[..._].reverse():_,w=g?[...m].reverse():m;let v=0;for(const[E,R]of w){let T=g?R:E;for(;v<x.length&&(g?T-x[v].widthIn>=E-.01:T+x[v].widthIn<=R+.01);)u.push(g?T-x[v].widthIn:T),T+=(g?-1:1)*(x[v].widthIn+Ft),v++}return v<x.length?null:g?u.reverse():u};let p=null;if(e!=="middle")p=f(o,c,e==="right");else{const _=s/2,m=h(o),g=c.find(([x,w])=>x<=_-m/2+.01&&w>=_+m/2-.01),u=l.find(([x,w])=>x<_&&w>_);if(g)p=f(o,[[_-m/2,_+m/2]],!1);else if(u){const x=c.filter(v=>v[1]<=u[0]+.01),w=c.filter(v=>v[0]>=u[1]-.01);for(const v of[Math.ceil(o.length/2),Math.floor(o.length/2),...o.map((E,R)=>R),o.length]){const E=v?f(o.slice(0,v),x,!0):[],R=v<o.length?f(o.slice(v),w,!1):[];if(E&&R){p=[...E,...R];break}}}if(!p){const x=c.filter(([w,v])=>v-w>=m-.01).map(([w,v])=>Math.min(Math.max(_-m/2,w),v-m)).sort((w,v)=>Math.abs(w+m/2-_)-Math.abs(v+m/2-_));p=x.length?f(o,[[x[0],x[0]+m+.01]],!1):f(o,c,!1)}}return p?(o.every((_,m)=>Math.abs(_.fromLeftIn-p[m])<.02)||o.forEach((_,m)=>{_.fromLeftIn=fn(p[m])}),en):qe("They won't all fit there. Take one off first.")}const Rg=n=>ie.reduce((t,e)=>t+is(n,e).reduce((i,s)=>i+(li(s)?s.panes??1:1),0),0),Ig=n=>ie.reduce((t,e)=>t+is(n,e).filter(i=>i.opening).length,0),ph=n=>[...ie].sort((t,e)=>is(n,e).length-is(n,t).length);function Cg(n){const t=ph(n);if(_a(n)&&!n.summer&&!n.potting){for(const i of t)for(const s of is(n,i))if(hh(n,i,n.walls[i].openings.indexOf(s),(s.panes??1)+1).ok)return en}const e=uh(n).find(i=>i.kind==="window").key;for(const i of t)if(bp(n,i,e).ok)return en;return qe("There's no room left for another window.")}function Lg(n){const t=ph(n)[0],e=is(n,t).pop();if(!e)return qe("There are no windows to take off.");const i=n.walls[t].openings.indexOf(e);return li(e)&&_a(n)&&(e.panes??1)>1?hh(n,t,i,(e.panes??1)-1):wp(n,t,i)}function Sp(n,t,e,i){const s=n.walls[t].openings[e];if(!!s.opening===i)return en;if(i||_a(n)||n.summer||n.studio||!li(s))return xp(n,t,e);const o=s.fromLeftIn+s.widthIn/2;return delete s.panes,Object.assign(s,{type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:fn(o-8.76),opening:!1}),en}function Pg(n,t){let e=t>0?"They all open already.":"None of them open.";for(const i of ph(n))for(const s of t>0?is(n,i):is(n,i).reverse()){if(!!s.opening==t>0)continue;const o=Sp(n,i,n.walls[i].openings.indexOf(s),t>0);if(o.ok)return o;e=o.why}return qe(e)}function Dg(n,t){for(const e of ie){const i=n.walls[e].openings.findIndex(h=>h.kind==="door");if(i<0)continue;const s=n.walls[e].openings[i],o=n.walls[e].frameLengthIn,[r,a]=Xl(n,e,i),l=s.fromLeftIn+s.widthIn/2;if(a-r<t.widthIn-.01)return qe(`That door needs ${Math.round(t.widthIn)}in and there's only ${Math.floor(a-r)}in here. Move or take off a window first.`);const c=o-s.fromLeftIn-s.widthIn<3,d=c?o-Ft-t.widthIn:s.fromLeftIn<3?Ft:l-t.widthIn/2;return Object.assign(s,t,{fromLeftIn:fn(Math.min(Math.max(d,r),a-t.widthIn))}),en}return qe("There's no door to change.")}function mh(n){const t=[];for(const e of ie){const i=go(n,e);for(const s of n.walls[e].openings)i&&s.fromLeftIn<i[0][1]&&s.fromLeftIn+s.widthIn>i[1][0]&&t.push(`${e}: the ${s.label??s.kind} crosses the join in the middle of the wall.`),li(s)&&(s.panes??1)>or(n,e,s)&&t.push(`${e}: a ${s.panes}-pane window is too wide for this part of the wall; ${or(n,e,s)} panes is the most.`)}if(!n.summer)for(const e of ie)for(const i of n.walls[e].openings)i.kind==="window"&&!li(i)&&Vl(n)===1&&Wl(n,e).some(s=>i.fromLeftIn<s[1]&&i.fromLeftIn+i.widthIn>s[0])&&t.push(`${e}: ${i.label??"window"} sits where the truss goes. Move it to one side.`);return t}function su(n){return ln(n)?"Garden room changes are priced by the office once you've saved them.":sh(n)?"Summer house changes are priced by the office once you've saved them.":null}function Ug(n){const t=n.type??"";return/sd_dbl/.test(t)?Ki.superDutyDoubleDoor:/sd/.test(t)?Ki.superDutyDoor:/dbl/.test(t)?Ki.doubleDoor:/std30|stable/.test(t)?Ki.door+35:Ki.door}function Ng(n){return li(n)?vg[n.panes??1]+(n.opening?Ki.opening:0):Ki.shiplapWindow+(n.opening?Ki.opening:0)}const ol=n=>n.kind==="door"?Ug(n):Ng(n),Tr={summerWindow:79,summerSingle:242,summerDouble:305,potting:90,pottingOpen:120};function Ep(n,t,e=!0){return n.summer?t.kind==="door"?t.widthIn<36?Tr.summerSingle:Tr.summerDouble:Tr.summerWindow+(t.opening&&e?Ki.opening:0):/^w_pot/.test(t.type??"")?t.opening?Tr.pottingOpen:Tr.potting:ol(t)}function kg(n,t,e){const i=f=>ie.flatMap(p=>f.walls[p].openings),s=i(n),o=i(t),r=f=>s.find(p=>p.id===f.id),a=f=>Ep(t,f,e),l=s.filter(f=>!o.some(p=>p.id===f.id)).sort((f,p)=>a(p)-a(f)),c=[],d=(f,p)=>{if(p<=0)return;const _=c.find(m=>m.label===f&&m.price/m.n===p);_?(_.n++,_.price+=p):c.push({label:f,price:p,n:1})},h=f=>`${f.label??f.kind}${f.opening&&!/opening/i.test(f.label??"")?", opening":""}`;for(const f of[...o].sort((p,_)=>a(_)-a(p))){let p=r(f);if(!p){const _=l.findIndex(m=>m.kind===f.kind);_>=0&&(p=l.splice(_,1)[0])}d(p?`${h(f)} instead of ${h(p).toLowerCase()}`:`Extra ${h(f).toLowerCase()}`,a(f)-(p?a(p):0))}return c.map(f=>({label:f.n>1?`${f.label}, ${f.n} of them`:f.label,price:f.price,what:f.label,n:f.n}))}function gh(n,t,e){var o,r;const i=[];let s=0;if(e){const a=kg(n,t,e.openers);return{total:a.reduce((l,c)=>l+c.price,0),lines:i,priced:a}}if(ln(t)||sh(t)){const a=((o=t.summer)==null?void 0:o.verandahFt)??0;a!==(((r=n.summer)==null?void 0:r.verandahFt)??0)&&i.push(a?`${a}ft verandah, priced by the office`:"No verandah"),Yo(t)!==Yo(n)&&i.push(`Fascias: ${Yo(t).toLowerCase()}`),no(t)!==no(n)&&i.push(`UPVC: ${no(t).toLowerCase()} outside`);for(const l of ie){const c=n.walls[l].openings;for(const d of t.walls[l].openings)c.some(h=>h.id===d.id)||i.push(`${l}: added ${d.label??d.kind}, priced by the office`);if(t.summer)for(const d of t.walls[l].openings){const h=c.find(f=>f.id===d.id);h&&!!d.opening!=!!h.opening&&d.opening&&i.push(`${l}: window made to open, priced by the office`)}}return{total:0,lines:i}}for(const a of ie){const l=n.walls[a].openings;for(const c of t.walls[a].openings){const d=c.id,h=d!==void 0?l.find(p=>p.id===d):void 0,f=h?Math.max(0,ol(c)-ol(h)):ol(c);f>0&&(s+=f,i.push(`${a}: ${h?"changed":"added"} ${c.label??c.kind}, £${f}`))}}return{total:s,lines:i}}function Tp(n){let t=0;for(const e of ie)for(const i of n.walls[e].openings)i.id??(i.id=`o${t++}`);return n}function bl(n){const t=ci(n);for(const e of ie)for(const i of t.walls[e].openings)delete i.id,delete i.added;return t}const ou=(n,t=1)=>t<=0?[]:Array.from({length:t},(e,i)=>-n/2+n*(i+1)/(t+1)),Ve=1.5;function Og(n,t){const e=JSON.parse(JSON.stringify(n)),i=[],{isPent:s}=t;if(s&&e.walls.front)for(const o of e.walls.front.openings.filter(r=>r.kind==="door")){const r=e.walls.front.frameLengthIn,a=r-o.fromLeftIn-o.widthIn;a>2&&a<12&&(o.fromLeftIn=r-Ve-o.widthIn,i.push("front: door moved hard right"))}if(s&&Math.floor(t.lengthFeet)===6&&e.walls.front){const o=e.walls.front,r=o.openings.filter(a=>a.kind==="window");r.length>1&&(o.openings=o.openings.filter(a=>a.kind!=="window"||a===r[0]),i.push("front: 6ft pent front, one window"))}for(const[o,r]of Object.entries(e.walls)){const a=r.frameLengthIn,l=r.openings;if(a>142||!l.length)continue;const c=l.find(_=>_.kind==="door");if(c){const m=(s?["front","back"]:["left","right"]).includes(o)&&Number(t.truss)===1?ou(a,Number(t.truss)).map(w=>[w+a/2-Ve,w+a/2+Ve]):[],g=l.filter(w=>w.kind==="window"&&w.fromLeftIn<c.fromLeftIn).sort((w,v)=>w.fromLeftIn-v.fromLeftIn);let u=Ve,x=!1;for(const w of g){for(const[v,E]of m)u-Ve/2<E-.05&&u+w.widthIn+Ve/2>v+.05&&(u=E+Ve/2);Math.abs(w.fromLeftIn-u)>.05&&(x=!0),w.fromLeftIn=u,u+=w.widthIn+Ve}x&&i.push(`${o}: windows hard left`);continue}const d=[...l].sort((_,m)=>_.fromLeftIn-m.fromLeftIn);if(!d.every((_,m)=>!m||_.fromLeftIn-(d[m-1].fromLeftIn+d[m-1].widthIn)<=3.1))continue;const h=d[0].fromLeftIn,f=d[d.length-1].fromLeftIn+d[d.length-1].widthIn-h,p=[Ve,(a-f)/2,a-Ve-f].sort((_,m)=>Math.abs(_-h)-Math.abs(m-h))[0];if(Math.abs(p-h)>.05){for(const _ of d)_.fromLeftIn+=p-h;i.push(`${o}: windows ${p===Ve?"hard left":Math.abs(p-(a-Ve-f))<.01?"hard right":"centred"}`)}}if(Number(t.truss)===1)for(const o of s?["front","back"]:["left","right"]){const r=e.walls[o];if(!r)continue;const a=r.frameLengthIn;if(a>142)continue;const l=ou(a,Number(t.truss)).flatMap(h=>[h+a/2-Ve,h+a/2+Ve]),c=[...r.openings].sort((h,f)=>h.fromLeftIn-f.fromLeftIn),d=[];for(const h of c){const f=d[d.length-1],p=f==null?void 0:f[f.length-1];h.kind==="window"&&(p==null?void 0:p.kind)==="window"&&h.fromLeftIn-(p.fromLeftIn+p.widthIn)<=3.1?f.push(h):d.push([h])}for(const h of d){if(h[0].kind!=="window")continue;const f=h[0].fromLeftIn,p=h[h.length-1].fromLeftIn+h[h.length-1].widthIn;if(!l.some(u=>u>f-Ve/2-4&&u<p+Ve/2+4&&Math.abs(u-(f-Ve/2))>.05&&Math.abs(u-(p+Ve/2))>.05))continue;const m=l.flatMap(u=>[u-Ve/2-p,u+Ve/2-f]).filter(u=>{const x=f+u,w=p+u;return x>=Ve&&w<=a-Ve&&!l.some(v=>v>x&&v<w)&&!c.some(v=>!h.includes(v)&&v.fromLeftIn<w+Ve&&v.fromLeftIn+v.widthIn>x-Ve)});if(!m.length){i.push(`${o}: windows clash with the truss and cannot move clear, check`);continue}const g=m.sort((u,x)=>Math.abs(u)-Math.abs(x))[0];for(const u of h)u.fromLeftIn+=g;i.push(`${o}: windows moved ${Math.abs(g).toFixed(1)}in so the truss upright is their side`)}}return{record:e,notes:i}}const ru=[[4,3,44,35,1],[4,4,44,47,1],[5,5,56,59,2],[6,4,68,47,2],[7,5,80,59,3],[6,6,68,70,2],[8,5,91,59,4],[8,6,91,70,4],[7,7,80,82,3],[9,7,103,82,4],[10,6,116,70,4],[8,8,91,94,4],[10,8,116,94,4],[12,8,139,94,6],[12,5,139,59,4],[14,8,163,94,6],[7,9,80,106,3],[12,6,139,70,6],[10,10,116,118,4],[12,10,139,118,6]].map(([n,t,e,i,s])=>({lengthFeet:n,widthFeet:t,lengthIn:e,widthIn:i,windows:s})),Dn=17.52,Fg=25.98,Un=n=>Math.round(n*100)/100;function au(n){const t=/^\s*(\d+(?:\.\d+)?)\s*mm/i.exec(n),e=/^\s*(\d+(?:\.\d+)?)\s*m(?![a-z])/i.exec(n);if(t)return Math.round(Number(t[1])/304.8*100)/100;if(e)return Math.round(Number(e[1])/.3048*100)/100;const i=/^\s*(\d+(?:\.\d+)?)\s*(?:ft|feet|foot|'(?!'))?\s*,?\s*(?:(\d+(?:\.\d+)?)\s*(?:"|''|in|\u2033|$))?/i.exec(n);return i?Number(i[1])+(i[2]?Number(i[2])/12:0):null}const Bg={3:1,4:1,5:2,6:2,7:3,8:4,9:4,10:4,11:4,12:6,13:6};function Ap(n){const t=Math.floor(n+.01);return t>=14?2*Ap(Math.min(13,Math.floor(t/2))):Bg[Math.max(3,t)]??1}const lu=40;function jc(n){var o;const[t,e]=(n||"").replace(/[\u2018\u2019\u2032]/g,"'").replace(/[\u201c\u201d\u2033]/g,'"').split(/\s*[x\u00d7]\s*/i);if(!t||!e)return null;const i=au(t),s=au(e);return!i||!s||i<2||s<2||i>lu||s>lu?null:ru.find(r=>r.lengthFeet===i&&r.widthFeet===s)??{lengthFeet:i,widthFeet:s,lengthIn:lh(i),widthIn:ch(s),windows:((o=ru.find(r=>r.lengthFeet===i))==null?void 0:o.windows)??Ap(i)}}function zg(n,t,e,i,s,o,r=!1){const a=(n-3)/2,l=t/2,c=[],d=(_,m)=>({kind:"window",type:`joinery_window_${_}_pane`,label:`${_}-pane window`,widthIn:Un(In[_]),heightIn:25.98,fromLeftIn:Un(m),panes:_,opening:!1,hinges:"R"}),h=_=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:Dn,heightIn:23.5,fromLeftIn:Un(_),opening:!1,hinges:"R"}),f=_=>_*Dn+(_-1)*Ft,p=_=>Math.max(0,Math.floor((_+Ft)/(Dn+Ft)));return[0,n-a].forEach((_,m)=>{const g=_+a/2,u=o&&m===1,x=u?_+a-Ft-o.widthIn-Ft:_+a-Ft,w=_+Ft;if(i){const E=Math.floor(l+.01);let R=r?[u?1:3]:u?E<=4?[]:E<=6?[1]:E===7?[2]:E<=9?[3]:E<=11?[4]:[3,1]:E<=4?[1]:E<=6?[2]:E===7?[3]:E<=11?[4]:[3,3];const T=y=>y.reduce((M,b)=>M+In[b],0)+(y.length-1)*Ft;for(;R.length&&T(R)>x-w+.01;)R=R[0]>1?[R[0]-1,...R.slice(1)]:R.slice(1);if(!R.length)return;if(R.length===2&&!u){const y=In[R[0]];c.push(d(R[0],g-2.25-y),d(R[1],g+2.25));return}let I=o?w:r?m?w:x-T(R):g-T(R)/2;for(const y of R)c.push(d(y,I)),I+=In[y]+Ft;return}const v=Math.min(o?Math.ceil(e/2):Math.round(e/2),p(x-w));if(v)if(o){let E=w,R=v;const T=g-1.5,I=g+1.5;for(;R&&E+Dn<=x+.01;){if(s&&E+Dn+Ft/2>T+.05&&E<I){E=I+Ft/2;continue}c.push(h(E)),E+=Dn+Ft,R--}}else if(s&&v%2===0)for(let E=0;E<v/2;E++)c.push(h(g-2.25-f(v/2)+E*(Dn+Ft)),h(g+2.25+E*(Dn+Ft)));else for(let E=0;E<v;E++)c.push(h((s?g-f(v)/2:m?_+.75:_+a-.75-f(v))+E*(Dn+Ft)))}),c.sort((_,m)=>_.fromLeftIn-m.fromLeftIn)}function $g(n,t,e,i){const s=t>142?[[e,(t-3)/2],[t-(t-3)/2,i]]:[[e,i]],o=[];let r=n;return s.forEach(([a,l],c)=>{const d=l-a<88-2*Ft?3:4;let h=Math.min(d,c===s.length-1?r:Math.ceil(r/(s.length-c)));for(;h>0&&In[h]>l-a-2*Ft;)h--;if(h<1)return;r-=h;const f=In[h];o.push({kind:"window",type:`joinery_window_${h}_pane`,label:`${h}-pane window`,widthIn:Un(f),heightIn:25.98,fromLeftIn:Un(a+(l-a-f)/2),panes:h,opening:!1,hinges:"R"})}),o}function _h(n){var x,w,v;let t=jc(n.size);if(!t)return null;const e=/pent/i.test(n.roof);!e&&t.widthFeet>14&&t.widthFeet>t.lengthFeet&&(t=jc(`${t.widthFeet} x ${t.lengthFeet}`));const i=/heavy|super|loglap/i.test(n.cladding);t.lengthFeet*t.widthFeet>59;const s=t.lengthIn,o=t.widthIn,r={front:{frameLengthIn:e?s:o,openings:[]},back:{frameLengthIn:e?s:o,openings:[]},left:{frameLengthIn:e?o:s,openings:[]},right:{frameLengthIn:e?o:s,openings:[]}},a=((x=n.door)==null?void 0:x.widthIn)??Fg,l={kind:"door",type:((w=n.door)==null?void 0:w.type)??"d_std",label:((v=n.door)==null?void 0:v.label)??"Standard Shed Door",widthIn:a,heightIn:68.5,fromLeftIn:0,hinges:"R"};t.lengthFeet*t.widthFeet,Math.max(t.lengthFeet,t.widthFeet),Math.min(t.lengthFeet,t.widthFeet);const c=/super|22mm/i.test(n.cladding)&&t.lengthFeet>10&&s<=142,d=s>142||c,h=mp(t.lengthFeet,t.widthFeet,d),f=d?h*2:h,p=E=>{if(E<=142)return f!==1?[]:[[E/2-1.5,E/2+1.5]];const R=(E-3)/2;return[[R-.75,E-R+.75]].sort((I,y)=>I[0]-y[0])},_=(E,R)=>Array.from({length:E},(T,I)=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:Dn,heightIn:23.5,fromLeftIn:Un(R+I*(Dn+Ft)),opening:!1,hinges:"R"})),m=(E,R)=>Math.max(0,Math.floor((R-E+Ft)/(Dn+Ft)));if(d){l.fromLeftIn=Un(e?s-Ft-a:(o-a)/2);const E=zg(s,t.lengthFeet,t.windows,i,h,e?l:null,c);e?r.front.openings=[...E,l]:(r.front.openings=[l],r.right.openings=E)}else if(e){l.fromLeftIn=Un(s-Ft-a);const E=l.fromLeftIn-Ft;let R=t.lengthFeet===6?1:t.lengthFeet===12&&!i?f>=2?4:5:t.lengthFeet===10&&!i?3:t.windows,T=[];if(i){const I=Math.floor(t.lengthFeet+.01),y=I<=4?[]:I<=6?[1]:I===7?[2]:I<=9?[3]:I<=11?[4]:[3,1],M=(P,N)=>({kind:"window",type:`joinery_window_${P}_pane`,label:`${P}-pane window`,widthIn:Un(In[P]),heightIn:25.98,fromLeftIn:Un(N),panes:P,opening:!1,hinges:"R"}),b=(P,N)=>{for(;P>0&&In[P]>N+.01;)P--;return P};if(f===1&&y.length){const P=s/2,N=b(y[0],Math.min(P-2.25,E)-Ft),B=y[0]-N>1||y.length>1?b(1,E-(P+2.25)):0;N&&T.push(M(N,Ft)),B&&T.push(M(1,P+2.25))}else{let P=Ft;for(const N of y){const B=b(N,E-P);B&&(T.push(M(B,P)),P+=In[B]+Ft)}}r.front.openings=[...T,l]}else{const I=p(s);let y=Ft;for(const[M,b]of[...I,[E+Ft,E+Ft]]){const P=Math.min(R,m(y,M-Ft/2));if(T.push(..._(P,y)),R-=P,y=b+Ft/2,!R)break}}for(const I of T)I.kind==="window"&&!i&&(I.fromLeftIn=Un(I.fromLeftIn));r.front.openings=[...T,l]}else if(l.fromLeftIn=Un((o-a)/2),r.front.openings=[l],i&&t.lengthFeet===12&&s<=142){const E=In[3],R=s/2,T=R-1.5,I=R+1.5,y=M=>({kind:"window",type:"joinery_window_3_pane",label:"3-pane window",widthIn:Un(E),heightIn:25.98,fromLeftIn:Un(M),panes:3,opening:!1,hinges:"R"});r.right.openings=[y(T-.75-E),y(I+.75)]}else if(i)r.right.openings=$g(t.windows,s,Ft,s-Ft);else{const E=p(s);if(E.length){const R=[0,...E.flatMap(([b,P])=>[b,P]),s],T=[];for(let b=0;b<R.length;b+=2)T.push([R[b]+(b?.75:Ft),R[b+1]-(b+1<R.length-1?.75:Ft)]);let I=t.windows;const y=T.map(()=>0);for(;I>0;){let b=-1;if(T.forEach(([P,N],B)=>{y[B]<m(P,N)&&(b<0||y[B]<y[b])&&(b=B)}),b<0)break;y[b]++,I--}const M=[];T.forEach(([b,P],N)=>{const B=y[N];if(!B)return;const D=B*Dn+(B-1)*Ft,F=N===0?P-D:b;M.push(..._(B,F))}),r.right.openings=M}else{const R=Math.min(t.windows,m(Ft,s-Ft)),T=R*Dn+(R-1)*Ft;r.right.openings=_(R,(s-T)/2)}}const g=/weather|feather|sawn/i.test(n.cladding)&&t.widthFeet<10?-204:/super|22mm/i.test(n.cladding)?101:0,u={roof:e?"pent":"apex",cladding:n.cladding,eavesMm:1880+g,ridgeMm:2184+g,walls:r};return d||e&&i?u:Og(u,{isPent:e,lengthFeet:t.lengthFeet,truss:f}).record}const Hg="https://vsjamjfbrjonlzeccgyk.supabase.co/functions/v1/customer-order",cu="sb_publishable_vccWIAc5BR2Mj79krrqFYQ_ydAMi5-y",du="https://crm.insheds.uk",Kc="01858 575618";function Gg(n){const t=/(?:^#|&)order=([0-9a-f]{64})(?:&|$)/.exec(n);return t?t[1]:null}async function wo(n){const t=await fetch(Hg,{method:"POST",headers:{"Content-Type":"application/json",apikey:cu,Authorization:`Bearer ${cu}`},body:JSON.stringify(n)});let e=null;try{e=await t.json()}catch{}if(!t.ok)throw new Error((e==null?void 0:e.message)||`Something went wrong. Please call us on ${Kc}.`);return e}const Zn=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),yo=n=>`£${(Math.round(n*100)/100).toLocaleString("en-GB",{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})}`,Vg=n=>n?new Date(n+"T12:00:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}):"",Wg={view:"Have a look at your building and add any extras. Nothing to pay now: we'll email you a week before we build it to confirm and pay the balance.",confirm:"Please check your building and confirm it. Once confirmed, you can pay the balance.",pay:"Thanks for confirming. You can now pay the balance.",locked:"Your order is confirmed and paid. To change anything, please call us."};async function Xg(n,t,e){let i=null,s=!1,o="",r=!1;const a=c=>{if(r=!1,!c&&(i!=null&&i.standard)){const d=_h(i.standard);if(d){e.show(d,!1);return}}e.show(c,!!(i!=null&&i.canEditDesign)&&!!c)};e.onChange(()=>{i!=null&&i.canEditDesign&&!r&&(r=!0,l())});const l=()=>{if(!i)return;const c=i,d=c.addons.filter(h=>h.price!=null);t.innerHTML=`
      <div class="head">Hello ${Zn(c.firstName)}</div>
      <div class="sub">Your ${Zn(c.building)} · order ${Zn(c.reference)}</div>
      <p class="note">${Zn(Wg[c.stage])}</p>
      ${o?`<div class="msg">${Zn(o)}</div>`:""}
      <div class="wall"><b>Your order</b>
        <table class="ord">${c.lines.map(h=>`<tr><td>${Zn(h.description)}</td><td>${yo(h.total)}</td></tr>`).join("")}
          <tr class="tot"><td>Total</td><td>${yo(c.total)}</td></tr>
          <tr><td>Paid</td><td>${yo(c.paid)}</td></tr>
          <tr class="tot"><td>Balance</td><td>${yo(c.balance)}</td></tr></table>
        ${c.balanceDue&&c.balance>0?`<div class="note">Balance due by ${Zn(Vg(c.balanceDue))}.</div>`:""}
      </div>
      ${d.length?`<div class="wall"><b>Extras you can add</b>
        ${c.addonsLine?`<div class="note">${Zn(c.addonsLine)}</div>`:""}
        ${d.map(h=>`<div class="addon"><div><b>${Zn(h.label)}</b> · ${yo(h.price)}<div class="note">${Zn(h.pitch)}</div></div>
          ${h.available&&c.addonsOpen?`<button class="b go" data-add="${Zn(h.code)}" ${s?"disabled":""}>Add</button>`:`<span class="note">${h.blocked==="already_added"?"On your order":"Not available"}</span>`}</div>`).join("")}
        <div class="note">Extras go on your bill; you pay for them with the balance.</div></div>`:""}
      ${!c.design&&c.standard?`<p class="note">The 3D shows the standard layout for your size. If yours is different, we have it on your order; call us if you'd like to change it.</p>`:""}
      ${c.canEditDesign&&c.design?`<div class="wall"><b>Change your doors and windows</b>
        <div class="note">Move, add or change them in the list below. Moving is free; anything extra is added to your bill when you save.</div>
        ${r?`<div class="msg">You have changes that aren't saved yet.</div><button class="big" data-act="save" ${s?"disabled":""}>Save my changes</button><button class="b" data-act="undo" ${s?"disabled":""}>Undo my changes</button>`:""}</div>`:""}
      ${c.canConfirm?`<button class="big" data-act="confirm" ${r?'disabled title="Save or undo your changes first"':""} ${s?"disabled":""}>Confirm my building</button>`:""}
      ${c.canPay?`<button class="big" data-act="pay" ${s?"disabled":""}>Pay ${yo(c.balance)} now</button>`:""}
      <p class="note">Questions? Call us on ${Kc}.</p>`};if(t.addEventListener("click",async c=>{const d=c.target,h=d.dataset.add,f=d.dataset.act;if(!(!h&&!f||s)){s=!0,o="",l();try{if(h)i=(await wo({action:"add-extra",token:n,code:h})).order,o="Added to your order.";else if(f==="save")try{i=(await wo({action:"save_design",token:n,baseVersion:i.designVersion,record:e.working()})).order,o="Your changes are saved.",a(i.design)}catch(p){const _=p.message;throw/stale|changed since|reload/i.test(_)&&(i=await wo({action:"load",token:n}),a(i.design)),p}else if(f==="undo")a(i.design),o="";else if(f==="confirm"){const p=await wo({action:"confirm",token:n});i=p.order,o="Thank you, your building is confirmed.",a(i.design),p.payPath&&location.assign(du+p.payPath)}else if(f==="pay"){const p=await wo({action:"pay",token:n});p.payPath&&location.assign(du+p.payPath)}}catch(p){o=p.message}s=!1,l()}}),!/^[0-9a-f]{64}$/.test(n)){t.innerHTML=`<div class="head">This link isn't working</div><p class="note">Please check you copied the whole link from your email, or call us on ${Kc}.</p>`,a(null);return}t.innerHTML='<p class="note">Loading your order…</p>';try{i=await wo({action:"load",token:n}),l(),a(i.design)}catch(c){t.innerHTML=`<div class="head">This link isn't working</div><p class="note">${Zn(c.message)}</p>`,a(null)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vh="170",jo={ROTATE:0,DOLLY:1,PAN:2},Bo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qg=0,hu=1,Yg=2,Rp=1,Ip=2,Xi=3,ss=0,Cn=1,mn=2,Ts=0,Ko=1,Zc=2,uu=3,fu=4,jg=5,Ys=100,Kg=101,Zg=102,Jg=103,Qg=104,t0=200,e0=201,n0=202,i0=203,Jc=204,Qc=205,s0=206,o0=207,r0=208,a0=209,l0=210,c0=211,d0=212,h0=213,u0=214,td=0,ed=1,nd=2,rr=3,id=4,sd=5,od=6,rd=7,Cp=0,f0=1,p0=2,As=0,m0=1,g0=2,_0=3,Lp=4,v0=5,x0=6,w0=7,Pp=300,ar=301,lr=302,ad=303,ld=304,ql=306,oi=1e3,Js=1001,cd=1002,Xn=1003,y0=1004,Sa=1005,Ri=1006,oc=1007,Qs=1008,os=1009,Dp=1010,Up=1011,sa=1012,xh=1013,ao=1014,Ii=1015,va=1016,wh=1017,yh=1018,cr=1020,Np=35902,kp=1021,Op=1022,_i=1023,Fp=1024,Bp=1025,Zo=1026,dr=1027,Mh=1028,bh=1029,zp=1030,Sh=1031,Eh=1033,rl=33776,al=33777,ll=33778,cl=33779,dd=35840,hd=35841,ud=35842,fd=35843,pd=36196,md=37492,gd=37496,_d=37808,vd=37809,xd=37810,wd=37811,yd=37812,Md=37813,bd=37814,Sd=37815,Ed=37816,Td=37817,Ad=37818,Rd=37819,Id=37820,Cd=37821,dl=36492,Ld=36494,Pd=36495,$p=36283,Dd=36284,Ud=36285,Nd=36286,M0=3200,b0=3201,Hp=0,S0=1,Ms="",$e="srgb",yr="srgb-linear",Yl="linear",Ne="srgb",Mo=7680,pu=519,E0=512,T0=513,A0=514,Gp=515,R0=516,I0=517,C0=518,L0=519,mu=35044,gu="300 es",Zi=2e3,Sl=2001;class _o{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hl=Math.PI/180,kd=180/Math.PI;function Mr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function gn(n,t,e){return Math.max(t,Math.min(e,n))}function P0(n,t){return(n%t+t)%t}function rc(n,t,e){return(1-e)*n+e*t}function Ar(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ln(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const D0={DEG2RAD:hl};class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(gn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pe{constructor(t,e,i,s,o,r,a,l,c){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],d=i[4],h=i[7],f=i[2],p=i[5],_=i[8],m=s[0],g=s[3],u=s[6],x=s[1],w=s[4],v=s[7],E=s[2],R=s[5],T=s[8];return o[0]=r*m+a*x+l*E,o[3]=r*g+a*w+l*R,o[6]=r*u+a*v+l*T,o[1]=c*m+d*x+h*E,o[4]=c*g+d*w+h*R,o[7]=c*u+d*v+h*T,o[2]=f*m+p*x+_*E,o[5]=f*g+p*w+_*R,o[8]=f*u+p*v+_*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*a*c-i*o*d+i*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*r-a*c,f=a*l-d*o,p=c*o-r*l,_=e*h+i*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/_;return t[0]=h*m,t[1]=(s*c-d*i)*m,t[2]=(a*i-s*r)*m,t[3]=f*m,t[4]=(d*e-s*l)*m,t[5]=(s*o-a*e)*m,t[6]=p*m,t[7]=(i*l-c*e)*m,t[8]=(r*e-i*o)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ac.makeScale(t,e)),this}rotate(t){return this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ac=new pe;function Vp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function El(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function U0(){const n=El("canvas");return n.style.display="block",n}const _u={};function Gr(n){n in _u||(_u[n]=!0,console.warn(n))}function N0(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function k0(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function O0(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ie={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ne&&(n.r=ts(n.r),n.g=ts(n.g),n.b=ts(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ne&&(n.r=Jo(n.r),n.g=Jo(n.g),n.b=Jo(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ms?Yl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const vu=[.64,.33,.3,.6,.15,.06],xu=[.2126,.7152,.0722],wu=[.3127,.329],yu=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ie.define({[yr]:{primaries:vu,whitePoint:wu,transfer:Yl,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:xu,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:vu,whitePoint:wu,transfer:Ne,toXYZ:yu,fromXYZ:Mu,luminanceCoefficients:xu,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}});let bo;class F0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bo===void 0&&(bo=El("canvas")),bo.width=t.width,bo.height=t.height;const i=bo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=bo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=El("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ts(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ts(e[i]/255)*255):e[i]=ts(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let B0=0;class Wp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Mr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(lc(s[r].image)):o.push(lc(s[r]))}else o=lc(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?F0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let z0=0;class Sn extends _o{constructor(t=Sn.DEFAULT_IMAGE,e=Sn.DEFAULT_MAPPING,i=Js,s=Js,o=Ri,r=Qs,a=_i,l=os,c=Sn.DEFAULT_ANISOTROPY,d=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Mr(),this.name="",this.source=new Wp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oi:t.x=t.x-Math.floor(t.x);break;case Js:t.x=t.x<0?0:1;break;case cd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oi:t.y=t.y-Math.floor(t.y);break;case Js:t.y=t.y<0?0:1;break;case cd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Pp;Sn.DEFAULT_ANISOTROPY=1;class Je{constructor(t=0,e=0,i=0,s=1){Je.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],d=l[4],h=l[8],f=l[1],p=l[5],_=l[9],m=l[2],g=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-m)<.01&&Math.abs(_-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+m)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,v=(p+1)/2,E=(u+1)/2,R=(d+f)/4,T=(h+m)/4,I=(_+g)/4;return w>v&&w>E?w<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(w),s=R/i,o=T/i):v>E?v<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),i=R/s,o=I/s):E<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(E),i=T/o,s=I/o),this.set(i,s,o,e),this}let x=Math.sqrt((g-_)*(g-_)+(h-m)*(h-m)+(f-d)*(f-d));return Math.abs(x)<.001&&(x=1),this.x=(g-_)/x,this.y=(h-m)/x,this.z=(f-d)/x,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $0 extends _o{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new Sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class lo extends $0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Xp extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class H0 extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class co{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3];const f=o[r+0],p=o[r+1],_=o[r+2],m=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=m;return}if(h!==m||l!==f||c!==p||d!==_){let g=1-a;const u=l*f+c*p+d*_+h*m,x=u>=0?1:-1,w=1-u*u;if(w>Number.EPSILON){const E=Math.sqrt(w),R=Math.atan2(E,u*x);g=Math.sin(g*R)/E,a=Math.sin(a*R)/E}const v=a*x;if(l=l*g+f*v,c=c*g+p*v,d=d*g+_*v,h=h*g+m*v,g===1-a){const E=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=E,c*=E,d*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=o[r],f=o[r+1],p=o[r+2],_=o[r+3];return t[e]=a*_+d*h+l*p-c*f,t[e+1]=l*_+d*f+c*h-a*p,t[e+2]=c*_+d*p+a*f-l*h,t[e+3]=d*_-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),h=a(o/2),f=l(i/2),p=l(s/2),_=l(o/2);switch(r){case"XYZ":this._x=f*d*h+c*p*_,this._y=c*p*h-f*d*_,this._z=c*d*_+f*p*h,this._w=c*d*h-f*p*_;break;case"YXZ":this._x=f*d*h+c*p*_,this._y=c*p*h-f*d*_,this._z=c*d*_-f*p*h,this._w=c*d*h+f*p*_;break;case"ZXY":this._x=f*d*h-c*p*_,this._y=c*p*h+f*d*_,this._z=c*d*_+f*p*h,this._w=c*d*h-f*p*_;break;case"ZYX":this._x=f*d*h-c*p*_,this._y=c*p*h+f*d*_,this._z=c*d*_-f*p*h,this._w=c*d*h+f*p*_;break;case"YZX":this._x=f*d*h+c*p*_,this._y=c*p*h+f*d*_,this._z=c*d*_-f*p*h,this._w=c*d*h-f*p*_;break;case"XZY":this._x=f*d*h-c*p*_,this._y=c*p*h-f*d*_,this._z=c*d*_+f*p*h,this._w=c*d*h+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(gn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+r*a+s*c-o*l,this._y=s*d+r*l+o*a-i*c,this._z=o*d+r*c+i*l-s*a,this._w=r*d-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,f=Math.sin(e*d)/c;return this._w=r*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=o*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,i=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),d=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*c+r*h-a*d,this.y=i+l*d+a*c-o*h,this.z=s+l*h+o*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(gn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cc=new O,bu=new co;class Fs{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,di):di.fromBufferAttribute(o,r),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ea.copy(i.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),Ta.subVectors(this.max,Rr),So.subVectors(t.a,Rr),Eo.subVectors(t.b,Rr),To.subVectors(t.c,Rr),cs.subVectors(Eo,So),ds.subVectors(To,Eo),Bs.subVectors(So,To);let e=[0,-cs.z,cs.y,0,-ds.z,ds.y,0,-Bs.z,Bs.y,cs.z,0,-cs.x,ds.z,0,-ds.x,Bs.z,0,-Bs.x,-cs.y,cs.x,0,-ds.y,ds.x,0,-Bs.y,Bs.x,0];return!dc(e,So,Eo,To,Ta)||(e=[1,0,0,0,1,0,0,0,1],!dc(e,So,Eo,To,Ta))?!1:(Aa.crossVectors(cs,ds),e=[Aa.x,Aa.y,Aa.z],dc(e,So,Eo,To,Ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zi=[new O,new O,new O,new O,new O,new O,new O,new O],di=new O,Ea=new Fs,So=new O,Eo=new O,To=new O,cs=new O,ds=new O,Bs=new O,Rr=new O,Ta=new O,Aa=new O,zs=new O;function dc(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){zs.fromArray(n,o);const a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=t.dot(zs),c=e.dot(zs),d=i.dot(zs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const G0=new Fs,Ir=new O,hc=new O;class xa{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):G0.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);const e=Ir.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(hc)),this.expandByPoint(Ir.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $i=new O,uc=new O,Ra=new O,hs=new O,fc=new O,Ia=new O,pc=new O;class Th{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){uc.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),hs.copy(this.origin).sub(uc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ra),a=hs.dot(this.direction),l=-hs.dot(Ra),c=hs.lengthSq(),d=Math.abs(1-r*r);let h,f,p,_;if(d>0)if(h=r*l-a,f=r*a-l,_=o*d,h>=0)if(f>=-_)if(f<=_){const m=1/d;h*=m,f*=m,p=h*(h+r*f+2*a)+f*(r*h+f+2*l)+c}else f=o,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;else f=-o,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-r*o+a)),f=h>0?-o:Math.min(Math.max(-o,-l),o),p=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-o,-l),o),p=f*(f+2*l)+c):(h=Math.max(0,-(r*o+a)),f=h>0?o:Math.min(Math.max(-o,-l),o),p=-h*h+f*(f+2*l)+c);else f=r>0?-o:o,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(uc).addScaledVector(Ra,f),p}intersectSphere(t,e){$i.subVectors(t.center,this.origin);const i=$i.dot(this.direction),s=$i.dot($i)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),d>=0?(o=(t.min.y-f.y)*d,r=(t.max.y-f.y)*d):(o=(t.max.y-f.y)*d,r=(t.min.y-f.y)*d),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,i,s,o){fc.subVectors(e,t),Ia.subVectors(i,t),pc.crossVectors(fc,Ia);let r=this.direction.dot(pc),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;hs.subVectors(this.origin,t);const l=a*this.direction.dot(Ia.crossVectors(hs,Ia));if(l<0)return null;const c=a*this.direction.dot(fc.cross(hs));if(c<0||l+c>r)return null;const d=-a*hs.dot(pc);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,i,s,o,r,a,l,c,d,h,f,p,_,m,g){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,d,h,f,p,_,m,g)}set(t,e,i,s,o,r,a,l,c,d,h,f,p,_,m,g){const u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=s,u[1]=o,u[5]=r,u[9]=a,u[13]=l,u[2]=c,u[6]=d,u[10]=h,u[14]=f,u[3]=p,u[7]=_,u[11]=m,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ao.setFromMatrixColumn(t,0).length(),o=1/Ao.setFromMatrixColumn(t,1).length(),r=1/Ao.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const f=r*d,p=r*h,_=a*d,m=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+_*c,e[5]=f-m*c,e[9]=-a*l,e[2]=m-f*c,e[6]=_+p*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*d,p=l*h,_=c*d,m=c*h;e[0]=f+m*a,e[4]=_*a-p,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=p*a-_,e[6]=m+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*d,p=l*h,_=c*d,m=c*h;e[0]=f-m*a,e[4]=-r*h,e[8]=_+p*a,e[1]=p+_*a,e[5]=r*d,e[9]=m-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*d,p=r*h,_=a*d,m=a*h;e[0]=l*d,e[4]=_*c-p,e[8]=f*c+m,e[1]=l*h,e[5]=m*c+f,e[9]=p*c-_,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,p=r*c,_=a*l,m=a*c;e[0]=l*d,e[4]=m-f*h,e[8]=_*h+p,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-c*d,e[6]=p*h+_,e[10]=f-m*h}else if(t.order==="XZY"){const f=r*l,p=r*c,_=a*l,m=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=f*h+m,e[5]=r*d,e[9]=p*h-_,e[2]=_*h-p,e[6]=a*d,e[10]=m*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(V0,t,W0)}lookAt(t,e,i){const s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),us.crossVectors(i,$n),us.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),us.crossVectors(i,$n)),us.normalize(),Ca.crossVectors($n,us),s[0]=us.x,s[4]=Ca.x,s[8]=$n.x,s[1]=us.y,s[5]=Ca.y,s[9]=$n.y,s[2]=us.z,s[6]=Ca.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],d=i[1],h=i[5],f=i[9],p=i[13],_=i[2],m=i[6],g=i[10],u=i[14],x=i[3],w=i[7],v=i[11],E=i[15],R=s[0],T=s[4],I=s[8],y=s[12],M=s[1],b=s[5],P=s[9],N=s[13],B=s[2],D=s[6],F=s[10],q=s[14],W=s[3],dt=s[7],At=s[11],Mt=s[15];return o[0]=r*R+a*M+l*B+c*W,o[4]=r*T+a*b+l*D+c*dt,o[8]=r*I+a*P+l*F+c*At,o[12]=r*y+a*N+l*q+c*Mt,o[1]=d*R+h*M+f*B+p*W,o[5]=d*T+h*b+f*D+p*dt,o[9]=d*I+h*P+f*F+p*At,o[13]=d*y+h*N+f*q+p*Mt,o[2]=_*R+m*M+g*B+u*W,o[6]=_*T+m*b+g*D+u*dt,o[10]=_*I+m*P+g*F+u*At,o[14]=_*y+m*N+g*q+u*Mt,o[3]=x*R+w*M+v*B+E*W,o[7]=x*T+w*b+v*D+E*dt,o[11]=x*I+w*P+v*F+E*At,o[15]=x*y+w*N+v*q+E*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],f=t[10],p=t[14],_=t[3],m=t[7],g=t[11],u=t[15];return _*(+o*l*h-s*c*h-o*a*f+i*c*f+s*a*p-i*l*p)+m*(+e*l*p-e*c*f+o*r*f-s*r*p+s*c*d-o*l*d)+g*(+e*c*h-e*a*p-o*r*h+i*r*p+o*a*d-i*c*d)+u*(-s*a*d-e*l*h+e*a*f+s*r*h-i*r*f+i*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],f=t[10],p=t[11],_=t[12],m=t[13],g=t[14],u=t[15],x=h*g*c-m*f*c+m*l*p-a*g*p-h*l*u+a*f*u,w=_*f*c-d*g*c-_*l*p+r*g*p+d*l*u-r*f*u,v=d*m*c-_*h*c+_*a*p-r*m*p-d*a*u+r*h*u,E=_*h*l-d*m*l-_*a*f+r*m*f+d*a*g-r*h*g,R=e*x+i*w+s*v+o*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/R;return t[0]=x*T,t[1]=(m*f*o-h*g*o-m*s*p+i*g*p+h*s*u-i*f*u)*T,t[2]=(a*g*o-m*l*o+m*s*c-i*g*c-a*s*u+i*l*u)*T,t[3]=(h*l*o-a*f*o-h*s*c+i*f*c+a*s*p-i*l*p)*T,t[4]=w*T,t[5]=(d*g*o-_*f*o+_*s*p-e*g*p-d*s*u+e*f*u)*T,t[6]=(_*l*o-r*g*o-_*s*c+e*g*c+r*s*u-e*l*u)*T,t[7]=(r*f*o-d*l*o+d*s*c-e*f*c-r*s*p+e*l*p)*T,t[8]=v*T,t[9]=(_*h*o-d*m*o-_*i*p+e*m*p+d*i*u-e*h*u)*T,t[10]=(r*m*o-_*a*o+_*i*c-e*m*c-r*i*u+e*a*u)*T,t[11]=(d*a*o-r*h*o-d*i*c+e*h*c+r*i*p-e*a*p)*T,t[12]=E*T,t[13]=(d*m*s-_*h*s+_*i*f-e*m*f-d*i*g+e*h*g)*T,t[14]=(_*a*s-r*m*s-_*i*l+e*m*l+r*i*g-e*a*g)*T,t[15]=(r*h*s-d*a*s+d*i*l-e*h*l-r*i*f+e*a*f)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,d=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*r,0,c*l-s*a,d*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,d=r+r,h=a+a,f=o*c,p=o*d,_=o*h,m=r*d,g=r*h,u=a*h,x=l*c,w=l*d,v=l*h,E=i.x,R=i.y,T=i.z;return s[0]=(1-(m+u))*E,s[1]=(p+v)*E,s[2]=(_-w)*E,s[3]=0,s[4]=(p-v)*R,s[5]=(1-(f+u))*R,s[6]=(g+x)*R,s[7]=0,s[8]=(_+w)*T,s[9]=(g-x)*T,s[10]=(1-(f+m))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=Ao.set(s[0],s[1],s[2]).length();const r=Ao.set(s[4],s[5],s[6]).length(),a=Ao.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],hi.copy(this);const c=1/o,d=1/r,h=1/a;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=d,hi.elements[5]*=d,hi.elements[6]*=d,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,e.setFromRotationMatrix(hi),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=Zi){const l=this.elements,c=2*o/(e-t),d=2*o/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s);let p,_;if(a===Zi)p=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===Sl)p=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Zi){const l=this.elements,c=1/(e-t),d=1/(i-s),h=1/(r-o),f=(e+t)*c,p=(i+s)*d;let _,m;if(a===Zi)_=(r+o)*h,m=-2*h;else if(a===Sl)_=o*h,m=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=m,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ao=new O,hi=new fe,V0=new O(0,0,0),W0=new O(1,1,1),us=new O,Ca=new O,$n=new O,Su=new fe,Eu=new co;class Oi{constructor(t=0,e=0,i=0,s=Oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(gn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-gn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-gn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oi.DEFAULT_ORDER="XYZ";class Ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let X0=0;const Tu=new O,Ro=new co,Hi=new fe,La=new O,Cr=new O,q0=new O,Y0=new co,Au=new O(1,0,0),Ru=new O(0,1,0),Iu=new O(0,0,1),Cu={type:"added"},j0={type:"removed"},Io={type:"childadded",child:null},mc={type:"childremoved",child:null};class pn extends _o{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const t=new O,e=new Oi,i=new co,s=new O(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new pe}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ro.setFromAxisAngle(t,e),this.quaternion.multiply(Ro),this}rotateOnWorldAxis(t,e){return Ro.setFromAxisAngle(t,e),this.quaternion.premultiply(Ro),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?La.copy(t):La.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Cr,La,this.up):Hi.lookAt(La,Cr,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),Ro.setFromRotationMatrix(Hi),this.quaternion.premultiply(Ro.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),Io.child=t,this.dispatchEvent(Io),Io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(j0),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),Io.child=t,this.dispatchEvent(Io),Io.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),f=r(t.skeletons),p=r(t.animations),_=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function r(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}pn.DEFAULT_UP=new O(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new O,Gi=new O,gc=new O,Vi=new O,Co=new O,Lo=new O,Lu=new O,_c=new O,vc=new O,xc=new O,wc=new Je,yc=new Je,Mc=new Je;class mi{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ui.subVectors(t,e),s.cross(ui);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){ui.subVectors(s,e),Gi.subVectors(i,e),gc.subVectors(t,e);const r=ui.dot(ui),a=ui.dot(Gi),l=ui.dot(gc),c=Gi.dot(Gi),d=Gi.dot(gc),h=r*c-a*a;if(h===0)return o.set(0,0,0),null;const f=1/h,p=(c*l-a*d)*f,_=(r*d-a*l)*f;return o.set(1-p-_,_,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Vi.x),l.addScaledVector(r,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return wc.setScalar(0),yc.setScalar(0),Mc.setScalar(0),wc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,i),Mc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(wc,o.x),r.addScaledVector(yc,o.y),r.addScaledVector(Mc,o.z),r}static isFrontFacing(t,e,i,s){return ui.subVectors(i,e),Gi.subVectors(t,e),ui.cross(Gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ui.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return mi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;Co.subVectors(s,i),Lo.subVectors(o,i),_c.subVectors(t,i);const l=Co.dot(_c),c=Lo.dot(_c);if(l<=0&&c<=0)return e.copy(i);vc.subVectors(t,s);const d=Co.dot(vc),h=Lo.dot(vc);if(d>=0&&h<=d)return e.copy(s);const f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(i).addScaledVector(Co,r);xc.subVectors(t,o);const p=Co.dot(xc),_=Lo.dot(xc);if(_>=0&&p<=_)return e.copy(o);const m=p*c-l*_;if(m<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(i).addScaledVector(Lo,a);const g=d*_-p*h;if(g<=0&&h-d>=0&&p-_>=0)return Lu.subVectors(o,s),a=(h-d)/(h-d+(p-_)),e.copy(s).addScaledVector(Lu,a);const u=1/(g+m+f);return r=m*u,a=f*u,e.copy(i).addScaledVector(Co,r).addScaledVector(Lo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function bc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class oe{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ie.workingColorSpace){if(t=P0(t,1),e=gn(e,0,1),i=gn(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=bc(r,o,t+1/3),this.g=bc(r,o,t),this.b=bc(r,o,t-1/3)}return Ie.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const i=qp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=Jo(t.r),this.g=Jo(t.g),this.b=Jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Ie.fromWorkingColorSpace(yn.copy(this),t),Math.round(gn(yn.r*255,0,255))*65536+Math.round(gn(yn.g*255,0,255))*256+Math.round(gn(yn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.fromWorkingColorSpace(yn.copy(this),e);const i=yn.r,s=yn.g,o=yn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const d=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=d<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Ie.workingColorSpace){return Ie.fromWorkingColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=$e){Ie.fromWorkingColorSpace(yn.copy(this),t);const e=yn.r,i=yn.g,s=yn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+e,fs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fs),t.getHSL(Pa);const i=rc(fs.h,Pa.h,e),s=rc(fs.s,Pa.s,e),o=rc(fs.l,Pa.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new oe;oe.NAMES=qp;let K0=0;class wa extends _o{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Mr(),this.name="",this.blending=Ko,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Qc,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ko&&(i.blending=this.blending),this.side!==ss&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jc&&(i.blendSrc=this.blendSrc),this.blendDst!==Qc&&(i.blendDst=this.blendDst),this.blendEquation!==Ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Mo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Mo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class zo extends wa{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Cp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tn=new O,Da=new vt;class wi{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mu,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ar(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ln(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ar(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ar(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ar(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ar(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),i=Ln(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),i=Ln(i,this.array),s=Ln(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Ln(e,this.array),i=Ln(i,this.array),s=Ln(s,this.array),o=Ln(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mu&&(t.usage=this.usage),t}}class Yp extends wi{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class jp extends wi{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ee extends wi{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Z0=0;const Jn=new fe,Sc=new pn,Po=new O,Hn=new Fs,Lr=new Fs,hn=new O;class xn extends _o{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vp(t)?jp:Yp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new pe().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,i){return Jn.makeTranslation(t,e,i),this.applyMatrix4(Jn),this}scale(t,e,i){return Jn.makeScale(t,e,i),this.applyMatrix4(Jn),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Po).negate(),this.translate(Po.x,Po.y,Po.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ee(i,3))}else{for(let i=0,s=e.count;i<s;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];Hn.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Hn.min,Lr.min),Hn.expandByPoint(hn),hn.addVectors(Hn.max,Lr.max),Hn.expandByPoint(hn)):(Hn.expandByPoint(Lr.min),Hn.expandByPoint(Lr.max))}Hn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)hn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(hn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)hn.fromBufferAttribute(a,c),l&&(Po.fromBufferAttribute(t,c),hn.add(Po)),s=Math.max(s,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new O,l[I]=new O;const c=new O,d=new O,h=new O,f=new vt,p=new vt,_=new vt,m=new O,g=new O;function u(I,y,M){c.fromBufferAttribute(i,I),d.fromBufferAttribute(i,y),h.fromBufferAttribute(i,M),f.fromBufferAttribute(o,I),p.fromBufferAttribute(o,y),_.fromBufferAttribute(o,M),d.sub(c),h.sub(c),p.sub(f),_.sub(f);const b=1/(p.x*_.y-_.x*p.y);isFinite(b)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(b),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(b),a[I].add(m),a[y].add(m),a[M].add(m),l[I].add(g),l[y].add(g),l[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,y=x.length;I<y;++I){const M=x[I],b=M.start,P=M.count;for(let N=b,B=b+P;N<B;N+=3)u(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const w=new O,v=new O,E=new O,R=new O;function T(I){E.fromBufferAttribute(s,I),R.copy(E);const y=a[I];w.copy(y),w.sub(E.multiplyScalar(E.dot(y))).normalize(),v.crossVectors(R,y);const b=v.dot(l[I])<0?-1:1;r.setXYZW(I,w.x,w.y,w.z,b)}for(let I=0,y=x.length;I<y;++I){const M=x[I],b=M.start,P=M.count;for(let N=b,B=b+P;N<B;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new O,o=new O,r=new O,a=new O,l=new O,c=new O,d=new O,h=new O;if(t)for(let f=0,p=t.count;f<p;f+=3){const _=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),a.add(d),l.add(d),c.add(d),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hn.fromBufferAttribute(t,e),hn.normalize(),t.setXYZ(e,hn.x,hn.y,hn.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,f=new c.constructor(l.length*d);let p=0,_=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?p=l[m]*a.data.stride+a.offset:p=l[m]*d;for(let u=0;u<d;u++)f[_++]=c[p++]}return new wi(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let d=0,h=c.length;d<h;d++){const f=c[d],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(s[l]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const o=t.morphAttributes;for(const c in o){const d=[],h=o[c];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pu=new fe,$s=new Th,Ua=new xa,Du=new O,Na=new O,ka=new O,Oa=new O,Ec=new O,Fa=new O,Uu=new O,Ba=new O;class Xt extends pn{constructor(t=new xn,e=new zo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Fa.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const d=a[l],h=o[l];d!==0&&(Ec.fromBufferAttribute(h,t),r?Fa.addScaledVector(Ec,d):Fa.addScaledVector(Ec.sub(e),d))}e.add(Fa)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(o),$s.copy(t.ray).recast(t.near),!(Ua.containsPoint($s.origin)===!1&&($s.intersectSphere(Ua,Du)===null||$s.origin.distanceToSquared(Du)>(t.far-t.near)**2))&&(Pu.copy(o).invert(),$s.copy(t.ray).applyMatrix4(Pu),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,f=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,m=f.length;_<m;_++){const g=f[_],u=r[g.materialIndex],x=Math.max(g.start,p.start),w=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,E=w;v<E;v+=3){const R=a.getX(v),T=a.getX(v+1),I=a.getX(v+2);s=za(this,u,t,i,c,d,h,R,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let g=_,u=m;g<u;g+=3){const x=a.getX(g),w=a.getX(g+1),v=a.getX(g+2);s=za(this,r,t,i,c,d,h,x,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,m=f.length;_<m;_++){const g=f[_],u=r[g.materialIndex],x=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=x,E=w;v<E;v+=3){const R=v,T=v+1,I=v+2;s=za(this,u,t,i,c,d,h,R,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);for(let g=_,u=m;g<u;g+=3){const x=g,w=g+1,v=g+2;s=za(this,r,t,i,c,d,h,x,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function J0(n,t,e,i,s,o,r,a){let l;if(t.side===Cn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===ss,a),l===null)return null;Ba.copy(a),Ba.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ba);return c<e.near||c>e.far?null:{distance:c,point:Ba.clone(),object:n}}function za(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,Na),n.getVertexPosition(l,ka),n.getVertexPosition(c,Oa);const d=J0(n,t,e,i,Na,ka,Oa,Uu);if(d){const h=new O;mi.getBarycoord(Uu,Na,ka,Oa,h),s&&(d.uv=mi.getInterpolatedAttribute(s,a,l,c,h,new vt)),o&&(d.uv1=mi.getInterpolatedAttribute(o,a,l,c,h,new vt)),r&&(d.normal=mi.getInterpolatedAttribute(r,a,l,c,h,new O),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new O,materialIndex:0};mi.getNormal(Na,ka,Oa,f.normal),d.face=f,d.barycoord=h}return d}class ve extends xn{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],d=[],h=[];let f=0,p=0;_("z","y","x",-1,-1,i,e,t,r,o,0),_("z","y","x",1,-1,i,e,-t,r,o,1),_("x","z","y",1,1,t,i,e,s,r,2),_("x","z","y",1,-1,t,i,-e,s,r,3),_("x","y","z",1,-1,t,e,i,s,o,4),_("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(h,2));function _(m,g,u,x,w,v,E,R,T,I,y){const M=v/T,b=E/I,P=v/2,N=E/2,B=R/2,D=T+1,F=I+1;let q=0,W=0;const dt=new O;for(let At=0;At<F;At++){const Mt=At*b-N;for(let Vt=0;Vt<D;Vt++){const de=Vt*M-P;dt[m]=de*x,dt[g]=Mt*w,dt[u]=B,c.push(dt.x,dt.y,dt.z),dt[m]=0,dt[g]=0,dt[u]=R>0?1:-1,d.push(dt.x,dt.y,dt.z),h.push(Vt/T),h.push(1-At/I),q+=1}}for(let At=0;At<I;At++)for(let Mt=0;Mt<T;Mt++){const Vt=f+Mt+D*At,de=f+Mt+D*(At+1),K=f+(Mt+1)+D*(At+1),mt=f+(Mt+1)+D*At;l.push(Vt,de,mt),l.push(de,K,mt),W+=6}a.addGroup(p,W,y),p+=W,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function hr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function En(n){const t={};for(let e=0;e<n.length;e++){const i=hr(n[e]);for(const s in i)t[s]=i[s]}return t}function Q0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Kp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}const t_={clone:hr,merge:En};var e_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ds extends wa{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=Q0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Zp extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ps=new O,Nu=new vt,ku=new vt;class si extends Zp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=kd*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kd*2*Math.atan(Math.tan(hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,Nu,ku),e.subVectors(ku,Nu)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Do=-90,Uo=1;class i_ extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new si(Do,Uo,t,e);s.layers=this.layers,this.add(s);const o=new si(Do,Uo,t,e);o.layers=this.layers,this.add(o);const r=new si(Do,Uo,t,e);r.layers=this.layers,this.add(r);const a=new si(Do,Uo,t,e);a.layers=this.layers,this.add(a);const l=new si(Do,Uo,t,e);l.layers=this.layers,this.add(l);const c=new si(Do,Uo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,d]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,d),t.setRenderTarget(h,f,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Jp extends Sn{constructor(t,e,i,s,o,r,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:ar,super(t,e,i,s,o,r,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class s_ extends lo{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Jp(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ri}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ve(5,5,5),o=new Ds({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Ts});o.uniforms.tEquirect.value=e;const r=new Xt(s,o),a=e.minFilter;return e.minFilter===Qs&&(e.minFilter=Ri),new i_(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}const Tc=new O,o_=new O,r_=new pe;class pi{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Tc.subVectors(i,e).cross(o_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Tc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||r_.getNormalMatrix(t),s=this.coplanarPoint(Tc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hs=new xa,$a=new O;class Rh{constructor(t=new pi,e=new pi,i=new pi,s=new pi,o=new pi,r=new pi){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zi){const i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],d=s[5],h=s[6],f=s[7],p=s[8],_=s[9],m=s[10],g=s[11],u=s[12],x=s[13],w=s[14],v=s[15];if(i[0].setComponents(l-o,f-c,g-p,v-u).normalize(),i[1].setComponents(l+o,f+c,g+p,v+u).normalize(),i[2].setComponents(l+r,f+d,g+_,v+x).normalize(),i[3].setComponents(l-r,f-d,g-_,v-x).normalize(),i[4].setComponents(l-a,f-h,g-m,v-w).normalize(),e===Zi)i[5].setComponents(l+a,f+h,g+m,v+w).normalize();else if(e===Sl)i[5].setComponents(a,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if($a.x=s.normal.x>0?t.max.x:t.min.x,$a.y=s.normal.y>0?t.max.y:t.min.y,$a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qp(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function a_(n){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,d);else{h.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<h.length;p++){const _=h[f],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){const m=h[p];n.bufferSubData(c,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class ur extends xn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,h=t/a,f=e/l,p=[],_=[],m=[],g=[];for(let u=0;u<d;u++){const x=u*f-r;for(let w=0;w<c;w++){const v=w*h-o;_.push(v,-x,0),m.push(0,0,1),g.push(w/a),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let x=0;x<a;x++){const w=x+c*u,v=x+c*(u+1),E=x+1+c*(u+1),R=x+1+c*u;p.push(w,v,R),p.push(v,E,R)}this.setIndex(p),this.setAttribute("position",new Ee(_,3)),this.setAttribute("normal",new Ee(m,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ur(t.width,t.height,t.widthSegments,t.heightSegments)}}var l_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c_=`#ifdef USE_ALPHAHASH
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
#endif`,d_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p_=`#ifdef USE_AOMAP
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
#endif`,m_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g_=`#ifdef USE_BATCHING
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
#endif`,__=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y_=`#ifdef USE_IRIDESCENCE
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
#endif`,M_=`#ifdef USE_BUMPMAP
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
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L_=`#define PI 3.141592653589793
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
} // validated`,P_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D_=`vec3 transformedNormal = objectNormal;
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
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F_="gl_FragColor = linearToOutputTexel( gl_FragColor );",B_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j_=`#ifdef USE_GRADIENTMAP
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
}`,K_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q_=`uniform bool receiveShadow;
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
#endif`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ov=`PhysicalMaterial material;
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
#endif`,rv=`struct PhysicalMaterial {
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
}`,av=`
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_v=`#if defined( USE_POINTS_UV )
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
#endif`,vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cv=`#ifdef USE_NORMALMAP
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
#endif`,Lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xv=`float getShadowMask() {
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
}`,qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yv=`#ifdef USE_SKINNING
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
#endif`,jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,Zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,wx=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,Mx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Tx=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,Rx=`#define NORMAL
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
}`,Ix=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Lx=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Dx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,Bx=`uniform float rotation;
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
}`,zx=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:l_,alphahash_pars_fragment:c_,alphamap_fragment:d_,alphamap_pars_fragment:h_,alphatest_fragment:u_,alphatest_pars_fragment:f_,aomap_fragment:p_,aomap_pars_fragment:m_,batching_pars_vertex:g_,batching_vertex:__,begin_vertex:v_,beginnormal_vertex:x_,bsdfs:w_,iridescence_fragment:y_,bumpmap_pars_fragment:M_,clipping_planes_fragment:b_,clipping_planes_pars_fragment:S_,clipping_planes_pars_vertex:E_,clipping_planes_vertex:T_,color_fragment:A_,color_pars_fragment:R_,color_pars_vertex:I_,color_vertex:C_,common:L_,cube_uv_reflection_fragment:P_,defaultnormal_vertex:D_,displacementmap_pars_vertex:U_,displacementmap_vertex:N_,emissivemap_fragment:k_,emissivemap_pars_fragment:O_,colorspace_fragment:F_,colorspace_pars_fragment:B_,envmap_fragment:z_,envmap_common_pars_fragment:$_,envmap_pars_fragment:H_,envmap_pars_vertex:G_,envmap_physical_pars_fragment:tv,envmap_vertex:V_,fog_vertex:W_,fog_pars_vertex:X_,fog_fragment:q_,fog_pars_fragment:Y_,gradientmap_pars_fragment:j_,lightmap_pars_fragment:K_,lights_lambert_fragment:Z_,lights_lambert_pars_fragment:J_,lights_pars_begin:Q_,lights_toon_fragment:ev,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:sv,lights_physical_fragment:ov,lights_physical_pars_fragment:rv,lights_fragment_begin:av,lights_fragment_maps:lv,lights_fragment_end:cv,logdepthbuf_fragment:dv,logdepthbuf_pars_fragment:hv,logdepthbuf_pars_vertex:uv,logdepthbuf_vertex:fv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:_v,metalnessmap_fragment:vv,metalnessmap_pars_fragment:xv,morphinstance_vertex:wv,morphcolor_vertex:yv,morphnormal_vertex:Mv,morphtarget_pars_vertex:bv,morphtarget_vertex:Sv,normal_fragment_begin:Ev,normal_fragment_maps:Tv,normal_pars_fragment:Av,normal_pars_vertex:Rv,normal_vertex:Iv,normalmap_pars_fragment:Cv,clearcoat_normal_fragment_begin:Lv,clearcoat_normal_fragment_maps:Pv,clearcoat_pars_fragment:Dv,iridescence_pars_fragment:Uv,opaque_fragment:Nv,packing:kv,premultiplied_alpha_fragment:Ov,project_vertex:Fv,dithering_fragment:Bv,dithering_pars_fragment:zv,roughnessmap_fragment:$v,roughnessmap_pars_fragment:Hv,shadowmap_pars_fragment:Gv,shadowmap_pars_vertex:Vv,shadowmap_vertex:Wv,shadowmask_pars_fragment:Xv,skinbase_vertex:qv,skinning_pars_vertex:Yv,skinning_vertex:jv,skinnormal_vertex:Kv,specularmap_fragment:Zv,specularmap_pars_fragment:Jv,tonemapping_fragment:Qv,tonemapping_pars_fragment:tx,transmission_fragment:ex,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:ox,worldpos_vertex:rx,background_vert:ax,background_frag:lx,backgroundCube_vert:cx,backgroundCube_frag:dx,cube_vert:hx,cube_frag:ux,depth_vert:fx,depth_frag:px,distanceRGBA_vert:mx,distanceRGBA_frag:gx,equirect_vert:_x,equirect_frag:vx,linedashed_vert:xx,linedashed_frag:wx,meshbasic_vert:yx,meshbasic_frag:Mx,meshlambert_vert:bx,meshlambert_frag:Sx,meshmatcap_vert:Ex,meshmatcap_frag:Tx,meshnormal_vert:Ax,meshnormal_frag:Rx,meshphong_vert:Ix,meshphong_frag:Cx,meshphysical_vert:Lx,meshphysical_frag:Px,meshtoon_vert:Dx,meshtoon_frag:Ux,points_vert:Nx,points_frag:kx,shadow_vert:Ox,shadow_frag:Fx,sprite_vert:Bx,sprite_frag:zx},Ct={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Si={basic:{uniforms:En([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:En([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new oe(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:En([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:En([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:En([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new oe(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:En([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:En([Ct.points,Ct.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:En([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:En([Ct.common,Ct.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:En([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:En([Ct.sprite,Ct.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:En([Ct.common,Ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:En([Ct.lights,Ct.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Si.physical={uniforms:En([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Ha={r:0,b:0,g:0},Gs=new Oi,$x=new fe;function Hx(n,t,e,i,s,o,r){const a=new oe(0);let l=o===!0?0:1,c,d,h=null,f=0,p=null;function _(x){let w=x.isScene===!0?x.background:null;return w&&w.isTexture&&(w=(x.backgroundBlurriness>0?e:t).get(w)),w}function m(x){let w=!1;const v=_(x);v===null?u(a,l):v&&v.isColor&&(u(v,1),w=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(x,w){const v=_(w);v&&(v.isCubeTexture||v.mapping===ql)?(d===void 0&&(d=new Xt(new ve(1,1,1),new Ds({name:"BackgroundCubeMaterial",uniforms:hr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Gs.copy(w.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4($x.makeRotationFromEuler(Gs)),d.material.toneMapped=Ie.getTransfer(v.colorSpace)!==Ne,(h!==v||f!==v.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,h=v,f=v.version,p=n.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Xt(new ur(2,2),new Ds({name:"BackgroundMaterial",uniforms:hr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(v.colorSpace)!==Ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function u(x,w){x.getRGB(Ha,Kp(n)),i.buffers.color.setClear(Ha.r,Ha.g,Ha.b,w,r)}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),l=w,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,u(a,l)},render:m,addToRenderList:g}}function Gx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let o=s,r=!1;function a(M,b,P,N,B){let D=!1;const F=h(N,P,b);o!==F&&(o=F,c(o.object)),D=p(M,N,P,B),D&&_(M,N,P,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(D||r)&&(r=!1,v(M,b,P,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function d(M){return n.deleteVertexArray(M)}function h(M,b,P){const N=P.wireframe===!0;let B=i[M.id];B===void 0&&(B={},i[M.id]=B);let D=B[b.id];D===void 0&&(D={},B[b.id]=D);let F=D[N];return F===void 0&&(F=f(l()),D[N]=F),F}function f(M){const b=[],P=[],N=[];for(let B=0;B<e;B++)b[B]=0,P[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:P,attributeDivisors:N,object:M,attributes:{},index:null}}function p(M,b,P,N){const B=o.attributes,D=b.attributes;let F=0;const q=P.getAttributes();for(const W in q)if(q[W].location>=0){const At=B[W];let Mt=D[W];if(Mt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor)),At===void 0||At.attribute!==Mt||Mt&&At.data!==Mt.data)return!0;F++}return o.attributesNum!==F||o.index!==N}function _(M,b,P,N){const B={},D=b.attributes;let F=0;const q=P.getAttributes();for(const W in q)if(q[W].location>=0){let At=D[W];At===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(At=M.instanceColor));const Mt={};Mt.attribute=At,At&&At.data&&(Mt.data=At.data),B[W]=Mt,F++}o.attributes=B,o.attributesNum=F,o.index=N}function m(){const M=o.newAttributes;for(let b=0,P=M.length;b<P;b++)M[b]=0}function g(M){u(M,0)}function u(M,b){const P=o.newAttributes,N=o.enabledAttributes,B=o.attributeDivisors;P[M]=1,N[M]===0&&(n.enableVertexAttribArray(M),N[M]=1),B[M]!==b&&(n.vertexAttribDivisor(M,b),B[M]=b)}function x(){const M=o.newAttributes,b=o.enabledAttributes;for(let P=0,N=b.length;P<N;P++)b[P]!==M[P]&&(n.disableVertexAttribArray(P),b[P]=0)}function w(M,b,P,N,B,D,F){F===!0?n.vertexAttribIPointer(M,b,P,B,D):n.vertexAttribPointer(M,b,P,N,B,D)}function v(M,b,P,N){m();const B=N.attributes,D=P.getAttributes(),F=b.defaultAttributeValues;for(const q in D){const W=D[q];if(W.location>=0){let dt=B[q];if(dt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),dt!==void 0){const At=dt.normalized,Mt=dt.itemSize,Vt=t.get(dt);if(Vt===void 0)continue;const de=Vt.buffer,K=Vt.type,mt=Vt.bytesPerElement,Nt=K===n.INT||K===n.UNSIGNED_INT||dt.gpuType===xh;if(dt.isInterleavedBufferAttribute){const wt=dt.data,Yt=wt.stride,jt=dt.offset;if(wt.isInstancedInterleavedBuffer){for(let te=0;te<W.locationSize;te++)u(W.location+te,wt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let te=0;te<W.locationSize;te++)g(W.location+te);n.bindBuffer(n.ARRAY_BUFFER,de);for(let te=0;te<W.locationSize;te++)w(W.location+te,Mt/W.locationSize,K,At,Yt*mt,(jt+Mt/W.locationSize*te)*mt,Nt)}else{if(dt.isInstancedBufferAttribute){for(let wt=0;wt<W.locationSize;wt++)u(W.location+wt,dt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let wt=0;wt<W.locationSize;wt++)g(W.location+wt);n.bindBuffer(n.ARRAY_BUFFER,de);for(let wt=0;wt<W.locationSize;wt++)w(W.location+wt,Mt/W.locationSize,K,At,Mt*mt,Mt/W.locationSize*wt*mt,Nt)}}else if(F!==void 0){const At=F[q];if(At!==void 0)switch(At.length){case 2:n.vertexAttrib2fv(W.location,At);break;case 3:n.vertexAttrib3fv(W.location,At);break;case 4:n.vertexAttrib4fv(W.location,At);break;default:n.vertexAttrib1fv(W.location,At)}}}}x()}function E(){I();for(const M in i){const b=i[M];for(const P in b){const N=b[P];for(const B in N)d(N[B].object),delete N[B];delete b[P]}delete i[M]}}function R(M){if(i[M.id]===void 0)return;const b=i[M.id];for(const P in b){const N=b[P];for(const B in N)d(N[B].object),delete N[B];delete b[P]}delete i[M.id]}function T(M){for(const b in i){const P=i[b];if(P[M.id]===void 0)continue;const N=P[M.id];for(const B in N)d(N[B].object),delete N[B];delete P[M.id]}}function I(){y(),r=!0,o!==s&&(o=s,c(o.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:T,initAttributes:m,enableAttribute:g,disableUnusedAttributes:x}}function Vx(n,t,e){let i;function s(c){i=c}function o(c,d){n.drawArrays(i,c,d),e.update(d,i,1)}function r(c,d,h){h!==0&&(n.drawArraysInstanced(i,c,d,h),e.update(d,i,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let p=0;for(let _=0;_<h;_++)p+=d[_];e.update(p,i,1)}function l(c,d,h,f){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)r(c[_],d[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,h);let _=0;for(let m=0;m<h;m++)_+=d[m]*f[m];e.update(_,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Wx(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==_i&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const I=T===va&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==os&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ii&&!I)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=_>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:m,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:E,maxSamples:R}}function Xx(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new pi,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,f){e=d(h,f,0)},this.setState=function(h,f,p){const _=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,u=n.get(h);if(!s||_===null||_.length===0||o&&!g)o?d(null):c();else{const x=o?0:i,w=x*4;let v=u.clippingState||null;l.value=v,v=d(_,f,w,p);for(let E=0;E!==w;++E)v[E]=e[E];u.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,f,p,_){const m=h!==null?h.length:0;let g=null;if(m!==0){if(g=l.value,_!==!0||g===null){const u=p+m*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<u)&&(g=new Float32Array(u));for(let w=0,v=p;w!==m;++w,v+=4)r.copy(h[w]).applyMatrix4(x,a),r.normal.toArray(g,v),g[v+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function qx(n){let t=new WeakMap;function e(r,a){return a===ad?r.mapping=ar:a===ld&&(r.mapping=lr),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===ad||a===ld)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new s_(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}class tm extends Zp{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const $o=4,Ou=[.125,.215,.35,.446,.526,.582],js=20,Ac=new tm,Fu=new oe;let Rc=null,Ic=0,Cc=0,Lc=!1;const qs=(1+Math.sqrt(5))/2,No=1/qs,Bu=[new O(-qs,No,0),new O(qs,No,0),new O(-No,0,qs),new O(No,0,qs),new O(0,qs,-No),new O(0,qs,No),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class zu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Rc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rc,Ic,Cc),this._renderer.xr.enabled=Lc,t.scissorTest=!1,Ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ar||t.mapping===lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:va,format:_i,colorSpace:yr,depthBuffer:!1},s=$u(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yx(o)),this._blurMaterial=jx(o,t,e)}return s}_compileMaterial(t){const e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Ac)}_sceneToCubeUV(t,e,i,s){const a=new si(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Fu),d.toneMapping=As,d.autoClear=!1;const p=new zo({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),_=new Xt(new ve,p);let m=!1;const g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,m=!0):(p.color.copy(Fu),m=!0);for(let u=0;u<6;u++){const x=u%3;x===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):x===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));const w=this._cubeSize;Ga(s,x*w,u>2?w:0,w,w),d.setRenderTarget(s),m&&d.render(_,a),d.render(t,a)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=f,d.autoClear=h,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ar||t.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new Xt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Ga(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Ac)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Bu[(s-o-1)%Bu.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new Xt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*js-1),m=o/_,g=isFinite(o)?1+Math.floor(d*m):js;g>js&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${js}`);const u=[];let x=0;for(let T=0;T<js;++T){const I=T/m,y=Math.exp(-I*I/2);u.push(y),T===0?x+=y:T<g&&(x+=2*y)}for(let T=0;T<u.length;T++)u[T]=u[T]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=u,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:w}=this;f.dTheta.value=_,f.mipInt.value=w-i;const v=this._sizeLods[s],E=3*v*(s>w-$o?s-w+$o:0),R=4*(this._cubeSize-v);Ga(e,E,R,3*v,2*v),l.setRenderTarget(e),l.render(h,Ac)}}function Yx(n){const t=[],e=[],i=[];let s=n;const o=n-$o+1+Ou.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>n-$o?l=Ou[r-n+$o-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,_=6,m=3,g=2,u=1,x=new Float32Array(m*_*p),w=new Float32Array(g*_*p),v=new Float32Array(u*_*p);for(let R=0;R<p;R++){const T=R%3*2/3-1,I=R>2?0:-1,y=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];x.set(y,m*_*R),w.set(f,g*_*R);const M=[R,R,R,R,R,R];v.set(M,u*_*R)}const E=new xn;E.setAttribute("position",new wi(x,m)),E.setAttribute("uv",new wi(w,g)),E.setAttribute("faceIndex",new wi(v,u)),t.push(E),s>$o&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function $u(n,t,e){const i=new lo(n,t,e);return i.texture.mapping=ql,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ga(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function jx(n,t,e){const i=new Float32Array(js),s=new O(0,1,0);return new Ds({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Hu(){return new Ds({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Gu(){return new Ds({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Ih(){return`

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
	`}function Kx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===ad||l===ld,d=l===ar||l===lr;if(c||d){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new zu(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&s(p)?(e===null&&(e=new zu(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Zx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Gr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Jx(n,t,e,i){const s={},o=new WeakMap;function r(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);for(const _ in f.morphAttributes){const m=f.morphAttributes[_];for(let g=0,u=m.length;g<u;g++)t.remove(m[g])}f.removeEventListener("dispose",r),delete s[f.id];const p=o.get(f);p&&(t.remove(p),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const _ in f)t.update(f[_],n.ARRAY_BUFFER);const p=h.morphAttributes;for(const _ in p){const m=p[_];for(let g=0,u=m.length;g<u;g++)t.update(m[g],n.ARRAY_BUFFER)}}function c(h){const f=[],p=h.index,_=h.attributes.position;let m=0;if(p!==null){const x=p.array;m=p.version;for(let w=0,v=x.length;w<v;w+=3){const E=x[w+0],R=x[w+1],T=x[w+2];f.push(E,R,R,T,T,E)}}else if(_!==void 0){const x=_.array;m=_.version;for(let w=0,v=x.length/3-1;w<v;w+=3){const E=w+0,R=w+1,T=w+2;f.push(E,R,R,T,T,E)}}else return;const g=new(Vp(f)?jp:Yp)(f,1);g.version=m;const u=o.get(h);u&&t.remove(u),o.set(h,g)}function d(h){const f=o.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Qx(n,t,e){let i;function s(f){i=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,p){n.drawElements(i,p,o,f*r),e.update(p,i,1)}function c(f,p,_){_!==0&&(n.drawElementsInstanced(i,p,o,f*r,_),e.update(p,i,_))}function d(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,f,0,_);let g=0;for(let u=0;u<_;u++)g+=p[u];e.update(g,i,1)}function h(f,p,_,m){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<f.length;u++)c(f[u]/r,p[u],m[u]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,o,f,0,m,0,_);let u=0;for(let x=0;x<_;x++)u+=p[x]*m[x];e.update(u,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function tw(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ew(n,t,e){const i=new WeakMap,s=new Je;function o(r,a,l){const c=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let y=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let w=0;p===!0&&(w=1),_===!0&&(w=2),m===!0&&(w=3);let v=a.attributes.position.count*w,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const R=new Float32Array(v*E*4*h),T=new Xp(R,v,E,h);T.type=Ii,T.needsUpdate=!0;const I=w*4;for(let M=0;M<h;M++){const b=g[M],P=u[M],N=x[M],B=v*E*4*M;for(let D=0;D<b.count;D++){const F=D*I;p===!0&&(s.fromBufferAttribute(b,D),R[B+F+0]=s.x,R[B+F+1]=s.y,R[B+F+2]=s.z,R[B+F+3]=0),_===!0&&(s.fromBufferAttribute(P,D),R[B+F+4]=s.x,R[B+F+5]=s.y,R[B+F+6]=s.z,R[B+F+7]=0),m===!0&&(s.fromBufferAttribute(N,D),R[B+F+8]=s.x,R[B+F+9]=s.y,R[B+F+10]=s.z,R[B+F+11]=N.itemSize===4?s.w:1)}}f={count:h,texture:T,size:new vt(v,E)},i.set(a,f),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function nw(n,t,e,i){let s=new WeakMap;function o(l){const c=i.render.frame,d=l.geometry,h=t.get(l,d);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class em extends Sn{constructor(t,e,i,s,o,r,a,l,c,d=Zo){if(d!==Zo&&d!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Zo&&(i=ao),i===void 0&&d===dr&&(i=cr),super(null,s,o,r,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Xn,this.minFilter=l!==void 0?l:Xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const nm=new Sn,Vu=new em(1,1),im=new Xp,sm=new H0,om=new Jp,Wu=[],Xu=[],qu=new Float32Array(16),Yu=new Float32Array(9),ju=new Float32Array(4);function br(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Wu[s];if(o===void 0&&(o=new Float32Array(s),Wu[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function jl(n,t){let e=Xu[t];e===void 0&&(e=new Int32Array(t),Xu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function iw(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function sw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),dn(e,t)}}function ow(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),dn(e,t)}}function rw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),dn(e,t)}}function aw(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(cn(e,i))return;ju.set(i),n.uniformMatrix2fv(this.addr,!1,ju),dn(e,i)}}function lw(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(cn(e,i))return;Yu.set(i),n.uniformMatrix3fv(this.addr,!1,Yu),dn(e,i)}}function cw(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(cn(e,i))return;qu.set(i),n.uniformMatrix4fv(this.addr,!1,qu),dn(e,i)}}function dw(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function hw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),dn(e,t)}}function uw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),dn(e,t)}}function fw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),dn(e,t)}}function pw(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function mw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),dn(e,t)}}function gw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),dn(e,t)}}function _w(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),dn(e,t)}}function vw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Vu.compareFunction=Gp,o=Vu):o=nm,e.setTexture2D(t||o,s)}function xw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||sm,s)}function ww(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||om,s)}function yw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||im,s)}function Mw(n){switch(n){case 5126:return iw;case 35664:return sw;case 35665:return ow;case 35666:return rw;case 35674:return aw;case 35675:return lw;case 35676:return cw;case 5124:case 35670:return dw;case 35667:case 35671:return hw;case 35668:case 35672:return uw;case 35669:case 35673:return fw;case 5125:return pw;case 36294:return mw;case 36295:return gw;case 36296:return _w;case 35678:case 36198:case 36298:case 36306:case 35682:return vw;case 35679:case 36299:case 36307:return xw;case 35680:case 36300:case 36308:case 36293:return ww;case 36289:case 36303:case 36311:case 36292:return yw}}function bw(n,t){n.uniform1fv(this.addr,t)}function Sw(n,t){const e=br(t,this.size,2);n.uniform2fv(this.addr,e)}function Ew(n,t){const e=br(t,this.size,3);n.uniform3fv(this.addr,e)}function Tw(n,t){const e=br(t,this.size,4);n.uniform4fv(this.addr,e)}function Aw(n,t){const e=br(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Rw(n,t){const e=br(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Iw(n,t){const e=br(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Cw(n,t){n.uniform1iv(this.addr,t)}function Lw(n,t){n.uniform2iv(this.addr,t)}function Pw(n,t){n.uniform3iv(this.addr,t)}function Dw(n,t){n.uniform4iv(this.addr,t)}function Uw(n,t){n.uniform1uiv(this.addr,t)}function Nw(n,t){n.uniform2uiv(this.addr,t)}function kw(n,t){n.uniform3uiv(this.addr,t)}function Ow(n,t){n.uniform4uiv(this.addr,t)}function Fw(n,t,e){const i=this.cache,s=t.length,o=jl(e,s);cn(i,o)||(n.uniform1iv(this.addr,o),dn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||nm,o[r])}function Bw(n,t,e){const i=this.cache,s=t.length,o=jl(e,s);cn(i,o)||(n.uniform1iv(this.addr,o),dn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||sm,o[r])}function zw(n,t,e){const i=this.cache,s=t.length,o=jl(e,s);cn(i,o)||(n.uniform1iv(this.addr,o),dn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||om,o[r])}function $w(n,t,e){const i=this.cache,s=t.length,o=jl(e,s);cn(i,o)||(n.uniform1iv(this.addr,o),dn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||im,o[r])}function Hw(n){switch(n){case 5126:return bw;case 35664:return Sw;case 35665:return Ew;case 35666:return Tw;case 35674:return Aw;case 35675:return Rw;case 35676:return Iw;case 5124:case 35670:return Cw;case 35667:case 35671:return Lw;case 35668:case 35672:return Pw;case 35669:case 35673:return Dw;case 5125:return Uw;case 36294:return Nw;case 36295:return kw;case 36296:return Ow;case 35678:case 36198:case 36298:case 36306:case 35682:return Fw;case 35679:case 36299:case 36307:return Bw;case 35680:case 36300:case 36308:case 36293:return zw;case 36289:case 36303:case 36311:case 36292:return $w}}class Gw{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Mw(e.type)}}class Vw{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hw(e.type)}}class Ww{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const Pc=/(\w+)(\])?(\[|\.)?/g;function Ku(n,t){n.seq.push(t),n.map[t.id]=t}function Xw(n,t,e){const i=n.name,s=i.length;for(Pc.lastIndex=0;;){const o=Pc.exec(i),r=Pc.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Ku(e,c===void 0?new Gw(a,n,t):new Vw(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Ww(a),Ku(e,h)),e=h}}}class ul{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Xw(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Zu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const qw=37297;let Yw=0;function jw(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Ju=new pe;function Kw(n){Ie._getMatrix(Ju,Ie.workingColorSpace,n);const t=`mat3( ${Ju.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(n)){case Yl:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+jw(n.getShaderSource(t),r)}else return s}function Zw(n,t){const e=Kw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jw(n,t){let e;switch(t){case m0:e="Linear";break;case g0:e="Reinhard";break;case _0:e="Cineon";break;case Lp:e="ACESFilmic";break;case x0:e="AgX";break;case w0:e="Neutral";break;case v0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Va=new O;function Qw(){Ie.getLuminanceCoefficients(Va);const n=Va.x.toFixed(4),t=Va.y.toFixed(4),e=Va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ty(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function ey(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ny(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Vr(n){return n!==""}function tf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ef(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Od(n){return n.replace(iy,oy)}const sy=new Map;function oy(n,t){let e=_e[t];if(e===void 0){const i=sy.get(t);if(i!==void 0)e=_e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Od(e)}const ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(n){return n.replace(ry,ay)}function ay(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function sf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function ly(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Rp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ip?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xi&&(t="SHADOWMAP_TYPE_VSM"),t}function cy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ar:case lr:t="ENVMAP_TYPE_CUBE";break;case ql:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dy(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case lr:t="ENVMAP_MODE_REFRACTION";break}return t}function hy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Cp:t="ENVMAP_BLENDING_MULTIPLY";break;case f0:t="ENVMAP_BLENDING_MIX";break;case p0:t="ENVMAP_BLENDING_ADD";break}return t}function uy(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function fy(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=ly(e),c=cy(e),d=dy(e),h=hy(e),f=uy(e),p=ty(e),_=ey(o),m=s.createProgram();let g,u,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Vr).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Vr).join(`
`),u.length>0&&(u+=`
`)):(g=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),u=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==As?"#define TONE_MAPPING":"",e.toneMapping!==As?_e.tonemapping_pars_fragment:"",e.toneMapping!==As?Jw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,Zw("linearToOutputTexel",e.outputColorSpace),Qw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),r=Od(r),r=tf(r,e),r=ef(r,e),a=Od(a),a=tf(a,e),a=ef(a,e),r=nf(r),a=nf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const w=x+g+r,v=x+u+a,E=Zu(s,s.VERTEX_SHADER,w),R=Zu(s,s.FRAGMENT_SHADER,v);s.attachShader(m,E),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(b){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(m).trim(),N=s.getShaderInfoLog(E).trim(),B=s.getShaderInfoLog(R).trim();let D=!0,F=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,E,R);else{const q=Qu(s,E,"vertex"),W=Qu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+q+`
`+W)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(N===""||B==="")&&(F=!1);F&&(b.diagnostics={runnable:D,programLog:P,vertexShader:{log:N,prefix:g},fragmentShader:{log:B,prefix:u}})}s.deleteShader(E),s.deleteShader(R),I=new ul(s,m),y=ny(s,m)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(m,qw)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yw++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=R,this}let py=0;class my{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new gy(t),e.set(t,i)),i}}class gy{constructor(t){this.id=py++,this.code=t,this.usedTimes=0}}function _y(n,t,e,i,s,o,r){const a=new Ah,l=new my,c=new Set,d=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,M,b,P,N){const B=P.fog,D=N.geometry,F=y.isMeshStandardMaterial?P.environment:null,q=(y.isMeshStandardMaterial?e:t).get(y.envMap||F),W=q&&q.mapping===ql?q.image.height:null,dt=_[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const At=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Mt=At!==void 0?At.length:0;let Vt=0;D.morphAttributes.position!==void 0&&(Vt=1),D.morphAttributes.normal!==void 0&&(Vt=2),D.morphAttributes.color!==void 0&&(Vt=3);let de,K,mt,Nt;if(dt){const Y=Si[dt];de=Y.vertexShader,K=Y.fragmentShader}else de=y.vertexShader,K=y.fragmentShader,l.update(y),mt=l.getVertexShaderID(y),Nt=l.getFragmentShaderID(y);const wt=n.getRenderTarget(),Yt=n.state.buffers.depth.getReversed(),jt=N.isInstancedMesh===!0,te=N.isBatchedMesh===!0,ye=!!y.map,et=!!y.matcap,ft=!!q,U=!!y.aoMap,$t=!!y.lightMap,ht=!!y.bumpMap,kt=!!y.normalMap,bt=!!y.displacementMap,Zt=!!y.emissiveMap,xt=!!y.metalnessMap,C=!!y.roughnessMap,A=y.anisotropy>0,X=y.clearcoat>0,J=y.dispersion>0,lt=y.iridescence>0,Z=y.sheen>0,Ht=y.transmission>0,Rt=A&&!!y.anisotropyMap,Lt=X&&!!y.clearcoatMap,me=X&&!!y.clearcoatNormalMap,ut=X&&!!y.clearcoatRoughnessMap,Pt=lt&&!!y.iridescenceMap,Jt=lt&&!!y.iridescenceThicknessMap,se=Z&&!!y.sheenColorMap,zt=Z&&!!y.sheenRoughnessMap,we=!!y.specularMap,ue=!!y.specularColorMap,De=!!y.specularIntensityMap,H=Ht&&!!y.transmissionMap,It=Ht&&!!y.thicknessMap,j=!!y.gradientMap,nt=!!y.alphaMap,Dt=y.alphaTest>0,$=!!y.alphaHash,it=!!y.extensions;let at=As;y.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(at=n.toneMapping);const rt={shaderID:dt,shaderType:y.type,shaderName:y.name,vertexShader:de,fragmentShader:K,defines:y.defines,customVertexShaderID:mt,customFragmentShaderID:Nt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:te,batchingColor:te&&N._colorsTexture!==null,instancing:jt,instancingColor:jt&&N.instanceColor!==null,instancingMorph:jt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:wt===null?n.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:yr,alphaToCoverage:!!y.alphaToCoverage,map:ye,matcap:et,envMap:ft,envMapMode:ft&&q.mapping,envMapCubeUVHeight:W,aoMap:U,lightMap:$t,bumpMap:ht,normalMap:kt,displacementMap:f&&bt,emissiveMap:Zt,normalMapObjectSpace:kt&&y.normalMapType===S0,normalMapTangentSpace:kt&&y.normalMapType===Hp,metalnessMap:xt,roughnessMap:C,anisotropy:A,anisotropyMap:Rt,clearcoat:X,clearcoatMap:Lt,clearcoatNormalMap:me,clearcoatRoughnessMap:ut,dispersion:J,iridescence:lt,iridescenceMap:Pt,iridescenceThicknessMap:Jt,sheen:Z,sheenColorMap:se,sheenRoughnessMap:zt,specularMap:we,specularColorMap:ue,specularIntensityMap:De,transmission:Ht,transmissionMap:H,thicknessMap:It,gradientMap:j,opaque:y.transparent===!1&&y.blending===Ko&&y.alphaToCoverage===!1,alphaMap:nt,alphaTest:Dt,alphaHash:$,combine:y.combine,mapUv:ye&&m(y.map.channel),aoMapUv:U&&m(y.aoMap.channel),lightMapUv:$t&&m(y.lightMap.channel),bumpMapUv:ht&&m(y.bumpMap.channel),normalMapUv:kt&&m(y.normalMap.channel),displacementMapUv:bt&&m(y.displacementMap.channel),emissiveMapUv:Zt&&m(y.emissiveMap.channel),metalnessMapUv:xt&&m(y.metalnessMap.channel),roughnessMapUv:C&&m(y.roughnessMap.channel),anisotropyMapUv:Rt&&m(y.anisotropyMap.channel),clearcoatMapUv:Lt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:me&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:se&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:zt&&m(y.sheenRoughnessMap.channel),specularMapUv:we&&m(y.specularMap.channel),specularColorMapUv:ue&&m(y.specularColorMap.channel),specularIntensityMapUv:De&&m(y.specularIntensityMap.channel),transmissionMapUv:H&&m(y.transmissionMap.channel),thicknessMapUv:It&&m(y.thicknessMap.channel),alphaMapUv:nt&&m(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(kt||A),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(ye||nt),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Yt,skinning:N.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:ye&&y.map.isVideoTexture===!0&&Ie.getTransfer(y.map.colorSpace)===Ne,decodeVideoTextureEmissive:Zt&&y.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(y.emissiveMap.colorSpace)===Ne,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===mn,flipSided:y.side===Cn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:it&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&y.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function u(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const b in y.defines)M.push(b),M.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(x(M,y),w(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function x(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function w(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const M=_[y.type];let b;if(M){const P=Si[M];b=t_.clone(P.uniforms)}else b=y.uniforms;return b}function E(y,M){let b;for(let P=0,N=d.length;P<N;P++){const B=d[P];if(B.cacheKey===M){b=B,++b.usedTimes;break}}return b===void 0&&(b=new fy(n,M,y,o),d.push(b)),b}function R(y){if(--y.usedTimes===0){const M=d.indexOf(y);d[M]=d[d.length-1],d.pop(),y.destroy()}}function T(y){l.remove(y)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:v,acquireProgram:E,releaseProgram:R,releaseShaderCache:T,programs:d,dispose:I}}function vy(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function xy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function of(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function rf(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(h,f,p,_,m,g){let u=n[t];return u===void 0?(u={id:h.id,object:h,geometry:f,material:p,groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},n[t]=u):(u.id=h.id,u.object=h,u.geometry=f,u.material=p,u.groupOrder=_,u.renderOrder=h.renderOrder,u.z=m,u.group=g),t++,u}function a(h,f,p,_,m,g){const u=r(h,f,p,_,m,g);p.transmission>0?i.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(h,f,p,_,m,g){const u=r(h,f,p,_,m,g);p.transmission>0?i.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(h,f){e.length>1&&e.sort(h||xy),i.length>1&&i.sort(f||of),s.length>1&&s.sort(f||of)}function d(){for(let h=t,f=n.length;h<f;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:d,sort:c}}function wy(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new rf,n.set(i,[r])):s>=o.length?(r=new rf,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function yy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new oe};break;case"SpotLight":e={position:new O,direction:new O,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function My(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let by=0;function Sy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ey(n){const t=new yy,e=My(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const s=new O,o=new fe,r=new fe;function a(c){let d=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,_=0,m=0,g=0,u=0,x=0,w=0,v=0,E=0,R=0,T=0;c.sort(Sy);for(let y=0,M=c.length;y<M;y++){const b=c[y],P=b.color,N=b.intensity,B=b.distance,D=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)d+=P.r*N,h+=P.g*N,f+=P.b*N;else if(b.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(b.sh.coefficients[F],N);T++}else if(b.isDirectionalLight){const F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const q=b.shadow,W=e.get(b);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=D,i.directionalShadowMatrix[p]=b.shadow.matrix,x++}i.directional[p]=F,p++}else if(b.isSpotLight){const F=t.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(P).multiplyScalar(N),F.distance=B,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,i.spot[m]=F;const q=b.shadow;if(b.map&&(i.spotLightMap[E]=b.map,E++,q.updateMatrices(b),b.castShadow&&R++),i.spotLightMatrix[m]=q.matrix,b.castShadow){const W=e.get(b);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.spotShadow[m]=W,i.spotShadowMap[m]=D,v++}m++}else if(b.isRectAreaLight){const F=t.get(b);F.color.copy(P).multiplyScalar(N),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),i.rectArea[g]=F,g++}else if(b.isPointLight){const F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){const q=b.shadow,W=e.get(b);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,i.pointShadow[_]=W,i.pointShadowMap[_]=D,i.pointShadowMatrix[_]=b.shadow.matrix,w++}i.point[_]=F,_++}else if(b.isHemisphereLight){const F=t.get(b);F.skyColor.copy(b.color).multiplyScalar(N),F.groundColor.copy(b.groundColor).multiplyScalar(N),i.hemi[u]=F,u++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;const I=i.hash;(I.directionalLength!==p||I.pointLength!==_||I.spotLength!==m||I.rectAreaLength!==g||I.hemiLength!==u||I.numDirectionalShadows!==x||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=m,i.rectArea.length=g,i.point.length=_,i.hemi.length=u,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=v+E-R,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,I.directionalLength=p,I.pointLength=_,I.spotLength=m,I.rectAreaLength=g,I.hemiLength=u,I.numDirectionalShadows=x,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=T,i.version=by++)}function l(c,d){let h=0,f=0,p=0,_=0,m=0;const g=d.matrixWorldInverse;for(let u=0,x=c.length;u<x;u++){const w=c[u];if(w.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(w.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(w.isRectAreaLight){const v=i.rectArea[_];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),r.identity(),o.copy(w.matrixWorld),o.premultiply(g),r.extractRotation(o),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),_++}else if(w.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){const v=i.hemi[m];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function af(n){const t=new Ey(n),e=[],i=[];function s(d){c.camera=d,e.length=0,i.length=0}function o(d){e.push(d)}function r(d){i.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Ty(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new af(n),t.set(s,[a])):o>=r.length?(a=new af(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class Ay extends wa{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=M0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ry extends wa{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cy=`uniform sampler2D shadow_pass;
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
}`;function Ly(n,t,e){let i=new Rh;const s=new vt,o=new vt,r=new Je,a=new Ay({depthPacking:b0}),l=new Ry,c={},d=e.maxTextureSize,h={[ss]:Cn,[Cn]:ss,[mn]:mn},f=new Ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Iy,fragmentShader:Cy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new xn;_.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Xt(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rp;let u=this.type;this.render=function(R,T,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ts),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const N=u!==Xi&&this.type===Xi,B=u===Xi&&this.type!==Xi;for(let D=0,F=R.length;D<F;D++){const q=R[D],W=q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const dt=W.getFrameExtents();if(s.multiply(dt),o.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/dt.x),s.x=o.x*dt.x,W.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/dt.y),s.y=o.y*dt.y,W.mapSize.y=o.y)),W.map===null||N===!0||B===!0){const Mt=this.type!==Xi?{minFilter:Xn,magFilter:Xn}:{};W.map!==null&&W.map.dispose(),W.map=new lo(s.x,s.y,Mt),W.map.texture.name=q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const At=W.getViewportCount();for(let Mt=0;Mt<At;Mt++){const Vt=W.getViewport(Mt);r.set(o.x*Vt.x,o.y*Vt.y,o.x*Vt.z,o.y*Vt.w),P.viewport(r),W.updateMatrices(q,Mt),i=W.getFrustum(),v(T,I,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===Xi&&x(W,I),W.needsUpdate=!1}u=this.type,g.needsUpdate=!1,n.setRenderTarget(y,M,b)};function x(R,T){const I=t.update(m);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new lo(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(T,null,I,f,m,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(T,null,I,p,m,null)}function w(R,T,I,y){let M=null;const b=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(b!==void 0)M=b;else if(M=I.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const P=M.uuid,N=T.uuid;let B=c[P];B===void 0&&(B={},c[P]=B);let D=B[N];D===void 0&&(D=M.clone(),B[N]=D,T.addEventListener("dispose",E)),M=D}if(M.visible=T.visible,M.wireframe=T.wireframe,y===Xi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:h[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const P=n.properties.get(M);P.light=I}return M}function v(R,T,I,y,M){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Xi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const N=t.update(R),B=R.material;if(Array.isArray(B)){const D=N.groups;for(let F=0,q=D.length;F<q;F++){const W=D[F],dt=B[W.materialIndex];if(dt&&dt.visible){const At=w(R,dt,y,M);R.onBeforeShadow(n,R,T,I,N,At,W),n.renderBufferDirect(I,null,N,At,R,W),R.onAfterShadow(n,R,T,I,N,At,W)}}}else if(B.visible){const D=w(R,B,y,M);R.onBeforeShadow(n,R,T,I,N,D,null),n.renderBufferDirect(I,null,N,D,R,null),R.onAfterShadow(n,R,T,I,N,D,null)}}const P=R.children;for(let N=0,B=P.length;N<B;N++)v(P[N],T,I,y,M)}function E(R){R.target.removeEventListener("dispose",E);for(const I in c){const y=c[I],M=R.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const Py={[td]:ed,[nd]:od,[id]:rd,[rr]:sd,[ed]:td,[od]:nd,[rd]:id,[sd]:rr};function Dy(n,t){function e(){let H=!1;const It=new Je;let j=null;const nt=new Je(0,0,0,0);return{setMask:function(Dt){j!==Dt&&!H&&(n.colorMask(Dt,Dt,Dt,Dt),j=Dt)},setLocked:function(Dt){H=Dt},setClear:function(Dt,$,it,at,rt){rt===!0&&(Dt*=at,$*=at,it*=at),It.set(Dt,$,it,at),nt.equals(It)===!1&&(n.clearColor(Dt,$,it,at),nt.copy(It))},reset:function(){H=!1,j=null,nt.set(-1,0,0,0)}}}function i(){let H=!1,It=!1,j=null,nt=null,Dt=null;return{setReversed:function($){if(It!==$){const it=t.get("EXT_clip_control");It?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);const at=Dt;Dt=null,this.setClear(at)}It=$},getReversed:function(){return It},setTest:function($){$?wt(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function($){j!==$&&!H&&(n.depthMask($),j=$)},setFunc:function($){if(It&&($=Py[$]),nt!==$){switch($){case td:n.depthFunc(n.NEVER);break;case ed:n.depthFunc(n.ALWAYS);break;case nd:n.depthFunc(n.LESS);break;case rr:n.depthFunc(n.LEQUAL);break;case id:n.depthFunc(n.EQUAL);break;case sd:n.depthFunc(n.GEQUAL);break;case od:n.depthFunc(n.GREATER);break;case rd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=$}},setLocked:function($){H=$},setClear:function($){Dt!==$&&(It&&($=1-$),n.clearDepth($),Dt=$)},reset:function(){H=!1,j=null,nt=null,Dt=null,It=!1}}}function s(){let H=!1,It=null,j=null,nt=null,Dt=null,$=null,it=null,at=null,rt=null;return{setTest:function(Y){H||(Y?wt(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(Y){It!==Y&&!H&&(n.stencilMask(Y),It=Y)},setFunc:function(Y,St,yt){(j!==Y||nt!==St||Dt!==yt)&&(n.stencilFunc(Y,St,yt),j=Y,nt=St,Dt=yt)},setOp:function(Y,St,yt){($!==Y||it!==St||at!==yt)&&(n.stencilOp(Y,St,yt),$=Y,it=St,at=yt)},setLocked:function(Y){H=Y},setClear:function(Y){rt!==Y&&(n.clearStencil(Y),rt=Y)},reset:function(){H=!1,It=null,j=null,nt=null,Dt=null,$=null,it=null,at=null,rt=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,p=[],_=null,m=!1,g=null,u=null,x=null,w=null,v=null,E=null,R=null,T=new oe(0,0,0),I=0,y=!1,M=null,b=null,P=null,N=null,B=null;const D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,q=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=q>=2);let dt=null,At={};const Mt=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),de=new Je().fromArray(Mt),K=new Je().fromArray(Vt);function mt(H,It,j,nt){const Dt=new Uint8Array(4),$=n.createTexture();n.bindTexture(H,$),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let it=0;it<j;it++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(It,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(It+it,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return $}const Nt={};Nt[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),wt(n.DEPTH_TEST),r.setFunc(rr),ht(!1),kt(hu),wt(n.CULL_FACE),U(Ts);function wt(H){d[H]!==!0&&(n.enable(H),d[H]=!0)}function Yt(H){d[H]!==!1&&(n.disable(H),d[H]=!1)}function jt(H,It){return h[H]!==It?(n.bindFramebuffer(H,It),h[H]=It,H===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=It),H===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=It),!0):!1}function te(H,It){let j=p,nt=!1;if(H){j=f.get(It),j===void 0&&(j=[],f.set(It,j));const Dt=H.textures;if(j.length!==Dt.length||j[0]!==n.COLOR_ATTACHMENT0){for(let $=0,it=Dt.length;$<it;$++)j[$]=n.COLOR_ATTACHMENT0+$;j.length=Dt.length,nt=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,nt=!0);nt&&n.drawBuffers(j)}function ye(H){return _!==H?(n.useProgram(H),_=H,!0):!1}const et={[Ys]:n.FUNC_ADD,[Kg]:n.FUNC_SUBTRACT,[Zg]:n.FUNC_REVERSE_SUBTRACT};et[Jg]=n.MIN,et[Qg]=n.MAX;const ft={[t0]:n.ZERO,[e0]:n.ONE,[n0]:n.SRC_COLOR,[Jc]:n.SRC_ALPHA,[l0]:n.SRC_ALPHA_SATURATE,[r0]:n.DST_COLOR,[s0]:n.DST_ALPHA,[i0]:n.ONE_MINUS_SRC_COLOR,[Qc]:n.ONE_MINUS_SRC_ALPHA,[a0]:n.ONE_MINUS_DST_COLOR,[o0]:n.ONE_MINUS_DST_ALPHA,[c0]:n.CONSTANT_COLOR,[d0]:n.ONE_MINUS_CONSTANT_COLOR,[h0]:n.CONSTANT_ALPHA,[u0]:n.ONE_MINUS_CONSTANT_ALPHA};function U(H,It,j,nt,Dt,$,it,at,rt,Y){if(H===Ts){m===!0&&(Yt(n.BLEND),m=!1);return}if(m===!1&&(wt(n.BLEND),m=!0),H!==jg){if(H!==g||Y!==y){if((u!==Ys||v!==Ys)&&(n.blendEquation(n.FUNC_ADD),u=Ys,v=Ys),Y)switch(H){case Ko:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zc:n.blendFunc(n.ONE,n.ONE);break;case uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ko:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,w=null,E=null,R=null,T.set(0,0,0),I=0,g=H,y=Y}return}Dt=Dt||It,$=$||j,it=it||nt,(It!==u||Dt!==v)&&(n.blendEquationSeparate(et[It],et[Dt]),u=It,v=Dt),(j!==x||nt!==w||$!==E||it!==R)&&(n.blendFuncSeparate(ft[j],ft[nt],ft[$],ft[it]),x=j,w=nt,E=$,R=it),(at.equals(T)===!1||rt!==I)&&(n.blendColor(at.r,at.g,at.b,rt),T.copy(at),I=rt),g=H,y=!1}function $t(H,It){H.side===mn?Yt(n.CULL_FACE):wt(n.CULL_FACE);let j=H.side===Cn;It&&(j=!j),ht(j),H.blending===Ko&&H.transparent===!1?U(Ts):U(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),o.setMask(H.colorWrite);const nt=H.stencilWrite;a.setTest(nt),nt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Zt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?wt(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(H){M!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),M=H)}function kt(H){H!==qg?(wt(n.CULL_FACE),H!==b&&(H===hu?n.cullFace(n.BACK):H===Yg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),b=H}function bt(H){H!==P&&(F&&n.lineWidth(H),P=H)}function Zt(H,It,j){H?(wt(n.POLYGON_OFFSET_FILL),(N!==It||B!==j)&&(n.polygonOffset(It,j),N=It,B=j)):Yt(n.POLYGON_OFFSET_FILL)}function xt(H){H?wt(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function C(H){H===void 0&&(H=n.TEXTURE0+D-1),dt!==H&&(n.activeTexture(H),dt=H)}function A(H,It,j){j===void 0&&(dt===null?j=n.TEXTURE0+D-1:j=dt);let nt=At[j];nt===void 0&&(nt={type:void 0,texture:void 0},At[j]=nt),(nt.type!==H||nt.texture!==It)&&(dt!==j&&(n.activeTexture(j),dt=j),n.bindTexture(H,It||Nt[H]),nt.type=H,nt.texture=It)}function X(){const H=At[dt];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ht(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Rt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Lt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Jt(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(H){de.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),de.copy(H))}function zt(H){K.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),K.copy(H))}function we(H,It){let j=c.get(It);j===void 0&&(j=new WeakMap,c.set(It,j));let nt=j.get(H);nt===void 0&&(nt=n.getUniformBlockIndex(It,H.name),j.set(H,nt))}function ue(H,It){const nt=c.get(It).get(H);l.get(It)!==nt&&(n.uniformBlockBinding(It,nt,H.__bindingPointIndex),l.set(It,nt))}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},dt=null,At={},h={},f=new WeakMap,p=[],_=null,m=!1,g=null,u=null,x=null,w=null,v=null,E=null,R=null,T=new oe(0,0,0),I=0,y=!1,M=null,b=null,P=null,N=null,B=null,de.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:wt,disable:Yt,bindFramebuffer:jt,drawBuffers:te,useProgram:ye,setBlending:U,setMaterial:$t,setFlipSided:ht,setCullFace:kt,setLineWidth:bt,setPolygonOffset:Zt,setScissorTest:xt,activeTexture:C,bindTexture:A,unbindTexture:X,compressedTexImage2D:J,compressedTexImage3D:lt,texImage2D:Pt,texImage3D:Jt,updateUBOMapping:we,uniformBlockBinding:ue,texStorage2D:me,texStorage3D:ut,texSubImage2D:Z,texSubImage3D:Ht,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Lt,scissor:se,viewport:zt,reset:De}}function lf(n,t,e,i){const s=Uy(i);switch(e){case kp:return n*t;case Fp:return n*t;case Bp:return n*t*2;case Mh:return n*t/s.components*s.byteLength;case bh:return n*t/s.components*s.byteLength;case zp:return n*t*2/s.components*s.byteLength;case Sh:return n*t*2/s.components*s.byteLength;case Op:return n*t*3/s.components*s.byteLength;case _i:return n*t*4/s.components*s.byteLength;case Eh:return n*t*4/s.components*s.byteLength;case rl:case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hd:case fd:return Math.max(n,16)*Math.max(t,8)/4;case dd:case ud:return Math.max(n,8)*Math.max(t,8)/2;case pd:case md:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _d:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vd:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xd:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case wd:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case yd:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Md:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case bd:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Sd:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ed:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Td:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ad:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Rd:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Id:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Cd:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case dl:case Ld:case Pd:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $p:case Dd:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ud:case Nd:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Uy(n){switch(n){case os:case Dp:return{byteLength:1,components:1};case sa:case Up:case va:return{byteLength:2,components:1};case wh:case yh:return{byteLength:2,components:4};case ao:case xh:case Ii:return{byteLength:4,components:1};case Np:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ny(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,d=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,A){return p?new OffscreenCanvas(C,A):El("canvas")}function m(C,A,X){let J=1;const lt=xt(C);if((lt.width>X||lt.height>X)&&(J=X/Math.max(lt.width,lt.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(J*lt.width),Ht=Math.floor(J*lt.height);h===void 0&&(h=_(Z,Ht));const Rt=A?_(Z,Ht):h;return Rt.width=Z,Rt.height=Ht,Rt.getContext("2d").drawImage(C,0,0,Z,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Z+"x"+Ht+")."),Rt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),C;return C}function g(C){return C.generateMipmaps}function u(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,A,X,J,lt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=A;if(A===n.RED&&(X===n.FLOAT&&(Z=n.R32F),X===n.HALF_FLOAT&&(Z=n.R16F),X===n.UNSIGNED_BYTE&&(Z=n.R8)),A===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.R8UI),X===n.UNSIGNED_SHORT&&(Z=n.R16UI),X===n.UNSIGNED_INT&&(Z=n.R32UI),X===n.BYTE&&(Z=n.R8I),X===n.SHORT&&(Z=n.R16I),X===n.INT&&(Z=n.R32I)),A===n.RG&&(X===n.FLOAT&&(Z=n.RG32F),X===n.HALF_FLOAT&&(Z=n.RG16F),X===n.UNSIGNED_BYTE&&(Z=n.RG8)),A===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RG8UI),X===n.UNSIGNED_SHORT&&(Z=n.RG16UI),X===n.UNSIGNED_INT&&(Z=n.RG32UI),X===n.BYTE&&(Z=n.RG8I),X===n.SHORT&&(Z=n.RG16I),X===n.INT&&(Z=n.RG32I)),A===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),X===n.UNSIGNED_INT&&(Z=n.RGB32UI),X===n.BYTE&&(Z=n.RGB8I),X===n.SHORT&&(Z=n.RGB16I),X===n.INT&&(Z=n.RGB32I)),A===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),X===n.UNSIGNED_INT&&(Z=n.RGBA32UI),X===n.BYTE&&(Z=n.RGBA8I),X===n.SHORT&&(Z=n.RGBA16I),X===n.INT&&(Z=n.RGBA32I)),A===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),A===n.RGBA){const Ht=lt?Yl:Ie.getTransfer(J);X===n.FLOAT&&(Z=n.RGBA32F),X===n.HALF_FLOAT&&(Z=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Z=Ht===Ne?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(C,A){let X;return C?A===null||A===ao||A===cr?X=n.DEPTH24_STENCIL8:A===Ii?X=n.DEPTH32F_STENCIL8:A===sa&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ao||A===cr?X=n.DEPTH_COMPONENT24:A===Ii?X=n.DEPTH_COMPONENT32F:A===sa&&(X=n.DEPTH_COMPONENT16),X}function E(C,A){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xn&&C.minFilter!==Ri?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function R(C){const A=C.target;A.removeEventListener("dispose",R),I(A),A.isVideoTexture&&d.delete(A)}function T(C){const A=C.target;A.removeEventListener("dispose",T),M(A)}function I(C){const A=i.get(C);if(A.__webglInit===void 0)return;const X=C.source,J=f.get(X);if(J){const lt=J[A.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&y(C),Object.keys(J).length===0&&f.delete(X)}i.remove(C)}function y(C){const A=i.get(C);n.deleteTexture(A.__webglTexture);const X=C.source,J=f.get(X);delete J[A.__cacheKey],r.memory.textures--}function M(C){const A=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let lt=0;lt<A.__webglFramebuffer[J].length;lt++)n.deleteFramebuffer(A.__webglFramebuffer[J][lt]);else n.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)n.deleteFramebuffer(A.__webglFramebuffer[J]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const X=C.textures;for(let J=0,lt=X.length;J<lt;J++){const Z=i.get(X[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),r.memory.textures--),i.remove(X[J])}i.remove(C)}let b=0;function P(){b=0}function N(){const C=b;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),b+=1,C}function B(C){const A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function D(C,A){const X=i.get(C);if(C.isVideoTexture&&bt(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){const J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(X,C,A);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+A)}function F(C,A){const X=i.get(C);if(C.version>0&&X.__version!==C.version){K(X,C,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+A)}function q(C,A){const X=i.get(C);if(C.version>0&&X.__version!==C.version){K(X,C,A);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+A)}function W(C,A){const X=i.get(C);if(C.version>0&&X.__version!==C.version){mt(X,C,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+A)}const dt={[oi]:n.REPEAT,[Js]:n.CLAMP_TO_EDGE,[cd]:n.MIRRORED_REPEAT},At={[Xn]:n.NEAREST,[y0]:n.NEAREST_MIPMAP_NEAREST,[Sa]:n.NEAREST_MIPMAP_LINEAR,[Ri]:n.LINEAR,[oc]:n.LINEAR_MIPMAP_NEAREST,[Qs]:n.LINEAR_MIPMAP_LINEAR},Mt={[E0]:n.NEVER,[L0]:n.ALWAYS,[T0]:n.LESS,[Gp]:n.LEQUAL,[A0]:n.EQUAL,[C0]:n.GEQUAL,[R0]:n.GREATER,[I0]:n.NOTEQUAL};function Vt(C,A){if(A.type===Ii&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ri||A.magFilter===oc||A.magFilter===Sa||A.magFilter===Qs||A.minFilter===Ri||A.minFilter===oc||A.minFilter===Sa||A.minFilter===Qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,dt[A.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,dt[A.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,dt[A.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,At[A.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,At[A.minFilter]),A.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Mt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Xn||A.minFilter!==Sa&&A.minFilter!==Qs||A.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function de(C,A){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",R));const J=A.source;let lt=f.get(J);lt===void 0&&(lt={},f.set(J,lt));const Z=B(A);if(Z!==C.__cacheKey){lt[Z]===void 0&&(lt[Z]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,X=!0),lt[Z].usedTimes++;const Ht=lt[C.__cacheKey];Ht!==void 0&&(lt[C.__cacheKey].usedTimes--,Ht.usedTimes===0&&y(A)),C.__cacheKey=Z,C.__webglTexture=lt[Z].texture}return X}function K(C,A,X){let J=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=n.TEXTURE_3D);const lt=de(C,A),Z=A.source;e.bindTexture(J,C.__webglTexture,n.TEXTURE0+X);const Ht=i.get(Z);if(Z.version!==Ht.__version||lt===!0){e.activeTexture(n.TEXTURE0+X);const Rt=Ie.getPrimaries(Ie.workingColorSpace),Lt=A.colorSpace===Ms?null:Ie.getPrimaries(A.colorSpace),me=A.colorSpace===Ms||Rt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let ut=m(A.image,!1,s.maxTextureSize);ut=Zt(A,ut);const Pt=o.convert(A.format,A.colorSpace),Jt=o.convert(A.type);let se=w(A.internalFormat,Pt,Jt,A.colorSpace,A.isVideoTexture);Vt(J,A);let zt;const we=A.mipmaps,ue=A.isVideoTexture!==!0,De=Ht.__version===void 0||lt===!0,H=Z.dataReady,It=E(A,ut);if(A.isDepthTexture)se=v(A.format===dr,A.type),De&&(ue?e.texStorage2D(n.TEXTURE_2D,1,se,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,se,ut.width,ut.height,0,Pt,Jt,null));else if(A.isDataTexture)if(we.length>0){ue&&De&&e.texStorage2D(n.TEXTURE_2D,It,se,we[0].width,we[0].height);for(let j=0,nt=we.length;j<nt;j++)zt=we[j],ue?H&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,zt.width,zt.height,Pt,Jt,zt.data):e.texImage2D(n.TEXTURE_2D,j,se,zt.width,zt.height,0,Pt,Jt,zt.data);A.generateMipmaps=!1}else ue?(De&&e.texStorage2D(n.TEXTURE_2D,It,se,ut.width,ut.height),H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut.width,ut.height,Pt,Jt,ut.data)):e.texImage2D(n.TEXTURE_2D,0,se,ut.width,ut.height,0,Pt,Jt,ut.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ue&&De&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,se,we[0].width,we[0].height,ut.depth);for(let j=0,nt=we.length;j<nt;j++)if(zt=we[j],A.format!==_i)if(Pt!==null)if(ue){if(H)if(A.layerUpdates.size>0){const Dt=lf(zt.width,zt.height,A.format,A.type);for(const $ of A.layerUpdates){const it=zt.data.subarray($*Dt/zt.data.BYTES_PER_ELEMENT,($+1)*Dt/zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,$,zt.width,zt.height,1,Pt,it)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,zt.width,zt.height,ut.depth,Pt,zt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,se,zt.width,zt.height,ut.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,zt.width,zt.height,ut.depth,Pt,Jt,zt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,se,zt.width,zt.height,ut.depth,0,Pt,Jt,zt.data)}else{ue&&De&&e.texStorage2D(n.TEXTURE_2D,It,se,we[0].width,we[0].height);for(let j=0,nt=we.length;j<nt;j++)zt=we[j],A.format!==_i?Pt!==null?ue?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,zt.width,zt.height,Pt,zt.data):e.compressedTexImage2D(n.TEXTURE_2D,j,se,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?H&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,zt.width,zt.height,Pt,Jt,zt.data):e.texImage2D(n.TEXTURE_2D,j,se,zt.width,zt.height,0,Pt,Jt,zt.data)}else if(A.isDataArrayTexture)if(ue){if(De&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,se,ut.width,ut.height,ut.depth),H)if(A.layerUpdates.size>0){const j=lf(ut.width,ut.height,A.format,A.type);for(const nt of A.layerUpdates){const Dt=ut.data.subarray(nt*j/ut.data.BYTES_PER_ELEMENT,(nt+1)*j/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ut.width,ut.height,1,Pt,Jt,Dt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Jt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,se,ut.width,ut.height,ut.depth,0,Pt,Jt,ut.data);else if(A.isData3DTexture)ue?(De&&e.texStorage3D(n.TEXTURE_3D,It,se,ut.width,ut.height,ut.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Jt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,se,ut.width,ut.height,ut.depth,0,Pt,Jt,ut.data);else if(A.isFramebufferTexture){if(De)if(ue)e.texStorage2D(n.TEXTURE_2D,It,se,ut.width,ut.height);else{let j=ut.width,nt=ut.height;for(let Dt=0;Dt<It;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,se,j,nt,0,Pt,Jt,null),j>>=1,nt>>=1}}else if(we.length>0){if(ue&&De){const j=xt(we[0]);e.texStorage2D(n.TEXTURE_2D,It,se,j.width,j.height)}for(let j=0,nt=we.length;j<nt;j++)zt=we[j],ue?H&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Pt,Jt,zt):e.texImage2D(n.TEXTURE_2D,j,se,Pt,Jt,zt);A.generateMipmaps=!1}else if(ue){if(De){const j=xt(ut);e.texStorage2D(n.TEXTURE_2D,It,se,j.width,j.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,Jt,ut)}else e.texImage2D(n.TEXTURE_2D,0,se,Pt,Jt,ut);g(A)&&u(J),Ht.__version=Z.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function mt(C,A,X){if(A.image.length!==6)return;const J=de(C,A),lt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);const Z=i.get(lt);if(lt.version!==Z.__version||J===!0){e.activeTexture(n.TEXTURE0+X);const Ht=Ie.getPrimaries(Ie.workingColorSpace),Rt=A.colorSpace===Ms?null:Ie.getPrimaries(A.colorSpace),Lt=A.colorSpace===Ms||Ht===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const me=A.isCompressedTexture||A.image[0].isCompressedTexture,ut=A.image[0]&&A.image[0].isDataTexture,Pt=[];for(let nt=0;nt<6;nt++)!me&&!ut?Pt[nt]=m(A.image[nt],!0,s.maxCubemapSize):Pt[nt]=ut?A.image[nt].image:A.image[nt],Pt[nt]=Zt(A,Pt[nt]);const Jt=Pt[0],se=o.convert(A.format,A.colorSpace),zt=o.convert(A.type),we=w(A.internalFormat,se,zt,A.colorSpace),ue=A.isVideoTexture!==!0,De=Z.__version===void 0||J===!0,H=lt.dataReady;let It=E(A,Jt);Vt(n.TEXTURE_CUBE_MAP,A);let j;if(me){ue&&De&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,we,Jt.width,Jt.height);for(let nt=0;nt<6;nt++){j=Pt[nt].mipmaps;for(let Dt=0;Dt<j.length;Dt++){const $=j[Dt];A.format!==_i?se!==null?ue?H&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,0,0,$.width,$.height,se,$.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,we,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,0,0,$.width,$.height,se,zt,$.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,we,$.width,$.height,0,se,zt,$.data)}}}else{if(j=A.mipmaps,ue&&De){j.length>0&&It++;const nt=xt(Pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,we,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ut){ue?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Pt[nt].width,Pt[nt].height,se,zt,Pt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,we,Pt[nt].width,Pt[nt].height,0,se,zt,Pt[nt].data);for(let Dt=0;Dt<j.length;Dt++){const it=j[Dt].image[nt].image;ue?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,0,0,it.width,it.height,se,zt,it.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,we,it.width,it.height,0,se,zt,it.data)}}else{ue?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,se,zt,Pt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,we,se,zt,Pt[nt]);for(let Dt=0;Dt<j.length;Dt++){const $=j[Dt];ue?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,0,0,se,zt,$.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,we,se,zt,$.image[nt])}}}g(A)&&u(n.TEXTURE_CUBE_MAP),Z.__version=lt.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Nt(C,A,X,J,lt,Z){const Ht=o.convert(X.format,X.colorSpace),Rt=o.convert(X.type),Lt=w(X.internalFormat,Ht,Rt,X.colorSpace),me=i.get(A),ut=i.get(X);if(ut.__renderTarget=A,!me.__hasExternalTextures){const Pt=Math.max(1,A.width>>Z),Jt=Math.max(1,A.height>>Z);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,Z,Lt,Pt,Jt,A.depth,0,Ht,Rt,null):e.texImage2D(lt,Z,Lt,Pt,Jt,0,Ht,Rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),kt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,lt,ut.__webglTexture,0,ht(A)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,lt,ut.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(C,A,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),A.depthBuffer){const J=A.depthTexture,lt=J&&J.isDepthTexture?J.type:null,Z=v(A.stencilBuffer,lt),Ht=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=ht(A);kt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,Z,A.width,A.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,Z,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Z,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ht,n.RENDERBUFFER,C)}else{const J=A.textures;for(let lt=0;lt<J.length;lt++){const Z=J[lt],Ht=o.convert(Z.format,Z.colorSpace),Rt=o.convert(Z.type),Lt=w(Z.internalFormat,Ht,Rt,Z.colorSpace),me=ht(A);X&&kt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,Lt,A.width,A.height):kt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,Lt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(A.depthTexture);J.__renderTarget=A,(!J.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),D(A.depthTexture,0);const lt=J.__webglTexture,Z=ht(A);if(A.depthTexture.format===Zo)kt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(A.depthTexture.format===dr)kt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function jt(C){const A=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){const lt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",lt)};J.addEventListener("dispose",lt),A.__depthDisposeCallback=lt}A.__boundDepthTexture=J}if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Yt(A.__webglFramebuffer,C)}else if(X){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=n.createRenderbuffer(),wt(A.__webglDepthbuffer[J],C,!1);else{const lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),wt(A.__webglDepthbuffer,C,!1);else{const J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(C,A,X){const J=i.get(C);A!==void 0&&Nt(J.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&jt(C)}function ye(C){const A=C.texture,X=i.get(C),J=i.get(A);C.addEventListener("dispose",T);const lt=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Ht=lt.length>1;if(Ht||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=A.version,r.memory.textures++),Z){X.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[Rt]=[];for(let Lt=0;Lt<A.mipmaps.length;Lt++)X.__webglFramebuffer[Rt][Lt]=n.createFramebuffer()}else X.__webglFramebuffer[Rt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let Rt=0;Rt<A.mipmaps.length;Rt++)X.__webglFramebuffer[Rt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ht)for(let Rt=0,Lt=lt.length;Rt<Lt;Rt++){const me=i.get(lt[Rt]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&kt(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Rt=0;Rt<lt.length;Rt++){const Lt=lt[Rt];X.__webglColorRenderbuffer[Rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Rt]);const me=o.convert(Lt.format,Lt.colorSpace),ut=o.convert(Lt.type),Pt=w(Lt.internalFormat,me,ut,Lt.colorSpace,C.isXRRenderTarget===!0),Jt=ht(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,Pt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,X.__webglColorRenderbuffer[Rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),wt(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,A);for(let Rt=0;Rt<6;Rt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Lt=0;Lt<A.mipmaps.length;Lt++)Nt(X.__webglFramebuffer[Rt][Lt],C,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Lt);else Nt(X.__webglFramebuffer[Rt],C,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);g(A)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let Rt=0,Lt=lt.length;Rt<Lt;Rt++){const me=lt[Rt],ut=i.get(me);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture),Vt(n.TEXTURE_2D,me),Nt(X.__webglFramebuffer,C,me,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,0),g(me)&&u(n.TEXTURE_2D)}e.unbindTexture()}else{let Rt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Rt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Rt,J.__webglTexture),Vt(Rt,A),A.mipmaps&&A.mipmaps.length>0)for(let Lt=0;Lt<A.mipmaps.length;Lt++)Nt(X.__webglFramebuffer[Lt],C,A,n.COLOR_ATTACHMENT0,Rt,Lt);else Nt(X.__webglFramebuffer,C,A,n.COLOR_ATTACHMENT0,Rt,0);g(A)&&u(Rt),e.unbindTexture()}C.depthBuffer&&jt(C)}function et(C){const A=C.textures;for(let X=0,J=A.length;X<J;X++){const lt=A[X];if(g(lt)){const Z=x(C),Ht=i.get(lt).__webglTexture;e.bindTexture(Z,Ht),u(Z),e.unbindTexture()}}}const ft=[],U=[];function $t(C){if(C.samples>0){if(kt(C)===!1){const A=C.textures,X=C.width,J=C.height;let lt=n.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=i.get(C),Rt=A.length>1;if(Rt)for(let Lt=0;Lt<A.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Lt=0;Lt<A.length;Lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),Rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Lt]);const me=i.get(A[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,X,J,0,0,X,J,lt,n.NEAREST),l===!0&&(ft.length=0,U.length=0,ft.push(n.COLOR_ATTACHMENT0+Lt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ft.push(Z),U.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Rt)for(let Lt=0;Lt<A.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Ht.__webglColorRenderbuffer[Lt]);const me=i.get(A[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,me,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const A=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ht(C){return Math.min(s.maxSamples,C.samples)}function kt(C){const A=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function bt(C){const A=r.render.frame;d.get(C)!==A&&(d.set(C,A),C.update())}function Zt(C,A){const X=C.colorSpace,J=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==yr&&X!==Ms&&(Ie.getTransfer(X)===Ne?(J!==_i||lt!==os)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=D,this.setTexture2DArray=F,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=te,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=kt}function ky(n,t){function e(i,s=Ms){let o;const r=Ie.getTransfer(s);if(i===os)return n.UNSIGNED_BYTE;if(i===wh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Np)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dp)return n.BYTE;if(i===Up)return n.SHORT;if(i===sa)return n.UNSIGNED_SHORT;if(i===xh)return n.INT;if(i===ao)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===va)return n.HALF_FLOAT;if(i===kp)return n.ALPHA;if(i===Op)return n.RGB;if(i===_i)return n.RGBA;if(i===Fp)return n.LUMINANCE;if(i===Bp)return n.LUMINANCE_ALPHA;if(i===Zo)return n.DEPTH_COMPONENT;if(i===dr)return n.DEPTH_STENCIL;if(i===Mh)return n.RED;if(i===bh)return n.RED_INTEGER;if(i===zp)return n.RG;if(i===Sh)return n.RG_INTEGER;if(i===Eh)return n.RGBA_INTEGER;if(i===rl||i===al||i===ll||i===cl)if(r===Ne)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===rl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===al)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ll)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===rl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===al)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ll)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dd||i===hd||i===ud||i===fd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===dd)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ud)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pd||i===md||i===gd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===pd||i===md)return r===Ne?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===gd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_d||i===vd||i===xd||i===wd||i===yd||i===Md||i===bd||i===Sd||i===Ed||i===Td||i===Ad||i===Rd||i===Id||i===Cd)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===_d)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Md)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ed)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Td)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ad)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Id)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dl||i===Ld||i===Pd)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===dl)return r===Ne?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ld)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$p||i===Dd||i===Ud||i===Nd)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===dl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Dd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ud)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Oy extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ti extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fy={type:"move"};class Dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const m of t.hand.values()){const g=e.getJointPose(m,i),u=this._getHandJoint(c,m);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const By=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zy=`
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

}`;class $y{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Sn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ds({vertexShader:By,fragmentShader:zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new ur(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hy extends _o{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,d=null,h=null,f=null,p=null,_=null;const m=new $y,g=e.getContextAttributes();let u=null,x=null;const w=[],v=[],E=new vt;let R=null;const T=new si;T.viewport=new Je;const I=new si;I.viewport=new Je;const y=[T,I],M=new Oy;let b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=w[K];return mt===void 0&&(mt=new Dc,w[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=w[K];return mt===void 0&&(mt=new Dc,w[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=w[K];return mt===void 0&&(mt=new Dc,w[K]=mt),mt.getHandSpace()};function N(K){const mt=v.indexOf(K.inputSource);if(mt===-1)return;const Nt=w[mt];Nt!==void 0&&(Nt.update(K.inputSource,K.frame,c||r),Nt.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",D);for(let K=0;K<w.length;K++){const mt=v[K];mt!==null&&(v[K]=null,w[K].disconnect(mt))}b=null,P=null,m.reset(),t.setRenderTarget(u),p=null,f=null,h=null,s=null,x=null,de.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",B),s.addEventListener("inputsourceschange",D),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){const mt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new lo(p.framebufferWidth,p.framebufferHeight,{format:_i,type:os,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let mt=null,Nt=null,wt=null;g.depth&&(wt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=g.stencil?dr:Zo,Nt=g.stencil?cr:ao);const Yt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:o};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new lo(f.textureWidth,f.textureHeight,{format:_i,type:os,depthTexture:new em(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),de.setContext(s),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(K){for(let mt=0;mt<K.removed.length;mt++){const Nt=K.removed[mt],wt=v.indexOf(Nt);wt>=0&&(v[wt]=null,w[wt].disconnect(Nt))}for(let mt=0;mt<K.added.length;mt++){const Nt=K.added[mt];let wt=v.indexOf(Nt);if(wt===-1){for(let jt=0;jt<w.length;jt++)if(jt>=v.length){v.push(Nt),wt=jt;break}else if(v[jt]===null){v[jt]=Nt,wt=jt;break}if(wt===-1)break}const Yt=w[wt];Yt&&Yt.connect(Nt)}}const F=new O,q=new O;function W(K,mt,Nt){F.setFromMatrixPosition(mt.matrixWorld),q.setFromMatrixPosition(Nt.matrixWorld);const wt=F.distanceTo(q),Yt=mt.projectionMatrix.elements,jt=Nt.projectionMatrix.elements,te=Yt[14]/(Yt[10]-1),ye=Yt[14]/(Yt[10]+1),et=(Yt[9]+1)/Yt[5],ft=(Yt[9]-1)/Yt[5],U=(Yt[8]-1)/Yt[0],$t=(jt[8]+1)/jt[0],ht=te*U,kt=te*$t,bt=wt/(-U+$t),Zt=bt*-U;if(mt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Zt),K.translateZ(bt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Yt[10]===-1)K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{const xt=te+bt,C=ye+bt,A=ht-Zt,X=kt+(wt-Zt),J=et*ye/C*xt,lt=ft*ye/C*xt;K.projectionMatrix.makePerspective(A,X,J,lt,xt,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function dt(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let mt=K.near,Nt=K.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(Nt=m.depthFar)),M.near=I.near=T.near=mt,M.far=I.far=T.far=Nt,(b!==M.near||P!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,P=M.far),T.layers.mask=K.layers.mask|2,I.layers.mask=K.layers.mask|4,M.layers.mask=T.layers.mask|I.layers.mask;const wt=K.parent,Yt=M.cameras;dt(M,wt);for(let jt=0;jt<Yt.length;jt++)dt(Yt[jt],wt);Yt.length===2?W(M,T,I):M.projectionMatrix.copy(T.projectionMatrix),At(K,M,wt)};function At(K,mt,Nt){Nt===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(Nt.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=kd*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(M)};let Mt=null;function Vt(K,mt){if(d=mt.getViewerPose(c||r),_=mt,d!==null){const Nt=d.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let wt=!1;Nt.length!==M.cameras.length&&(M.cameras.length=0,wt=!0);for(let jt=0;jt<Nt.length;jt++){const te=Nt[jt];let ye=null;if(p!==null)ye=p.getViewport(te);else{const ft=h.getViewSubImage(f,te);ye=ft.viewport,jt===0&&(t.setRenderTargetTextures(x,ft.colorTexture,f.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(x))}let et=y[jt];et===void 0&&(et=new si,et.layers.enable(jt),et.viewport=new Je,y[jt]=et),et.matrix.fromArray(te.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(te.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ye.x,ye.y,ye.width,ye.height),jt===0&&(M.matrix.copy(et.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),wt===!0&&M.cameras.push(et)}const Yt=s.enabledFeatures;if(Yt&&Yt.includes("depth-sensing")){const jt=h.getDepthInformation(Nt[0]);jt&&jt.isValid&&jt.texture&&m.init(t,jt,s.renderState)}}for(let Nt=0;Nt<w.length;Nt++){const wt=v[Nt],Yt=w[Nt];wt!==null&&Yt!==void 0&&Yt.update(wt,mt,c||r)}Mt&&Mt(K,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),_=null}const de=new Qp;de.setAnimationLoop(Vt),this.setAnimationLoop=function(K){Mt=K},this.dispose=function(){}}}const Vs=new Oi,Gy=new fe;function Vy(n,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,Kp(n)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,x,w,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?o(g,u):u.isMeshToonMaterial?(o(g,u),h(g,u)):u.isMeshPhongMaterial?(o(g,u),d(g,u)):u.isMeshStandardMaterial?(o(g,u),f(g,u),u.isMeshPhysicalMaterial&&p(g,u,v)):u.isMeshMatcapMaterial?(o(g,u),_(g,u)):u.isMeshDepthMaterial?o(g,u):u.isMeshDistanceMaterial?(o(g,u),m(g,u)):u.isMeshNormalMaterial?o(g,u):u.isLineBasicMaterial?(r(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?l(g,u,x,w):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function o(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Cn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Cn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);const x=t.get(u),w=x.envMap,v=x.envMapRotation;w&&(g.envMap.value=w,Vs.copy(v),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),g.envMapRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(Vs)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function r(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,x,w){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*x,g.scale.value=w*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function d(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function h(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function f(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function p(g,u,x){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Cn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,u){u.matcap&&(g.matcap.value=u.matcap)}function m(g,u){const x=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wy(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,w){const v=w.program;i.uniformBlockBinding(x,v)}function c(x,w){let v=s[x.id];v===void 0&&(_(x),v=d(x),s[x.id]=v,x.addEventListener("dispose",g));const E=w.program;i.updateUBOMapping(x,E);const R=t.render.frame;o[x.id]!==R&&(f(x),o[x.id]=R)}function d(x){const w=h();x.__bindingPointIndex=w;const v=n.createBuffer(),E=x.__size,R=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,v),v}function h(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const w=s[x.id],v=x.uniforms,E=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let R=0,T=v.length;R<T;R++){const I=Array.isArray(v[R])?v[R]:[v[R]];for(let y=0,M=I.length;y<M;y++){const b=I[y];if(p(b,R,y,E)===!0){const P=b.__offset,N=Array.isArray(b.value)?b.value:[b.value];let B=0;for(let D=0;D<N.length;D++){const F=N[D],q=m(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,P+B,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,w,v,E){const R=x.value,T=w+"_"+v;if(E[T]===void 0)return typeof R=="number"||typeof R=="boolean"?E[T]=R:E[T]=R.clone(),!0;{const I=E[T];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return E[T]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function _(x){const w=x.uniforms;let v=0;const E=16;for(let T=0,I=w.length;T<I;T++){const y=Array.isArray(w[T])?w[T]:[w[T]];for(let M=0,b=y.length;M<b;M++){const P=y[M],N=Array.isArray(P.value)?P.value:[P.value];for(let B=0,D=N.length;B<D;B++){const F=N[B],q=m(F),W=v%E,dt=W%q.boundary,At=W+dt;v+=dt,At!==0&&E-At<q.storage&&(v+=E-At),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=q.storage}}}const R=v%E;return R>0&&(v+=E-R),x.__size=v,x.__cache={},this}function m(x){const w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function g(x){const w=x.target;w.removeEventListener("dispose",g);const v=r.indexOf(w.__bindingPointIndex);r.splice(v,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function u(){for(const x in s)n.deleteBuffer(s[x]);r=[],s={},o={}}return{bind:l,update:c,dispose:u}}class Xy{constructor(t={}){const{canvas:e=U0(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const _=new Uint32Array(4),m=new Int32Array(4);let g=null,u=null;const x=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=As,this.toneMappingExposure=1;const v=this;let E=!1,R=0,T=0,I=null,y=-1,M=null;const b=new Je,P=new Je;let N=null;const B=new oe(0);let D=0,F=e.width,q=e.height,W=1,dt=null,At=null;const Mt=new Je(0,0,F,q),Vt=new Je(0,0,F,q);let de=!1;const K=new Rh;let mt=!1,Nt=!1;const wt=new fe,Yt=new fe,jt=new O,te=new Je,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function ft(){return I===null?W:1}let U=i;function $t(S,k){return e.getContext(S,k)}try{const S={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vh}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",$,!1),U===null){const k="webgl2";if(U=$t(k,S),U===null)throw $t(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ht,kt,bt,Zt,xt,C,A,X,J,lt,Z,Ht,Rt,Lt,me,ut,Pt,Jt,se,zt,we,ue,De,H;function It(){ht=new Zx(U),ht.init(),ue=new ky(U,ht),kt=new Wx(U,ht,t,ue),bt=new Dy(U,ht),kt.reverseDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),Zt=new tw(U),xt=new vy,C=new Ny(U,ht,bt,xt,kt,ue,Zt),A=new qx(v),X=new Kx(v),J=new a_(U),De=new Gx(U,J),lt=new Jx(U,J,Zt,De),Z=new nw(U,lt,J,Zt),se=new ew(U,kt,C),ut=new Xx(xt),Ht=new _y(v,A,X,ht,kt,De,ut),Rt=new Vy(v,xt),Lt=new wy,me=new Ty(ht),Jt=new Hx(v,A,X,bt,Z,p,l),Pt=new Ly(v,Z,kt),H=new Wy(U,Zt,kt,bt),zt=new Vx(U,ht,Zt),we=new Qx(U,ht,Zt),Zt.programs=Ht.programs,v.capabilities=kt,v.extensions=ht,v.properties=xt,v.renderLists=Lt,v.shadowMap=Pt,v.state=bt,v.info=Zt}It();const j=new Hy(v,U);this.xr=j,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=ht.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ht.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(F,q,!1))},this.getSize=function(S){return S.set(F,q)},this.setSize=function(S,k,z=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=S,q=k,e.width=Math.floor(S*W),e.height=Math.floor(k*W),z===!0&&(e.style.width=S+"px",e.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(F*W,q*W).floor()},this.setDrawingBufferSize=function(S,k,z){F=S,q=k,W=z,e.width=Math.floor(S*z),e.height=Math.floor(k*z),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(Mt)},this.setViewport=function(S,k,z,G){S.isVector4?Mt.set(S.x,S.y,S.z,S.w):Mt.set(S,k,z,G),bt.viewport(b.copy(Mt).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(Vt)},this.setScissor=function(S,k,z,G){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,k,z,G),bt.scissor(P.copy(Vt).multiplyScalar(W).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(S){bt.setScissorTest(de=S)},this.setOpaqueSort=function(S){dt=S},this.setTransparentSort=function(S){At=S},this.getClearColor=function(S){return S.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(S=!0,k=!0,z=!0){let G=0;if(S){let L=!1;if(I!==null){const V=I.texture.format;L=V===Eh||V===Sh||V===bh}if(L){const V=I.texture.type,ot=V===os||V===ao||V===sa||V===cr||V===wh||V===yh,tt=Jt.getClearColor(),Q=Jt.getClearAlpha(),_t=tt.r,Ut=tt.g,Tt=tt.b;ot?(_[0]=_t,_[1]=Ut,_[2]=Tt,_[3]=Q,U.clearBufferuiv(U.COLOR,0,_)):(m[0]=_t,m[1]=Ut,m[2]=Tt,m[3]=Q,U.clearBufferiv(U.COLOR,0,m))}else G|=U.COLOR_BUFFER_BIT}k&&(G|=U.DEPTH_BUFFER_BIT),z&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",$,!1),Lt.dispose(),me.dispose(),xt.dispose(),A.dispose(),X.dispose(),Z.dispose(),De.dispose(),H.dispose(),Ht.dispose(),j.dispose(),j.removeEventListener("sessionstart",Ot),j.removeEventListener("sessionend",ae),re.stop()};function nt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const S=Zt.autoReset,k=Pt.enabled,z=Pt.autoUpdate,G=Pt.needsUpdate,L=Pt.type;It(),Zt.autoReset=S,Pt.enabled=k,Pt.autoUpdate=z,Pt.needsUpdate=G,Pt.type=L}function $(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function it(S){const k=S.target;k.removeEventListener("dispose",it),at(k)}function at(S){rt(S),xt.remove(S)}function rt(S){const k=xt.get(S).programs;k!==void 0&&(k.forEach(function(z){Ht.releaseProgram(z)}),S.isShaderMaterial&&Ht.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,z,G,L,V){k===null&&(k=ye);const ot=L.isMesh&&L.matrixWorld.determinant()<0,tt=Kt(S,k,z,G,L);bt.setMaterial(G,ot);let Q=z.index,_t=1;if(G.wireframe===!0){if(Q=lt.getWireframeAttribute(z),Q===void 0)return;_t=2}const Ut=z.drawRange,Tt=z.attributes.position;let Bt=Ut.start*_t,he=(Ut.start+Ut.count)*_t;V!==null&&(Bt=Math.max(Bt,V.start*_t),he=Math.min(he,(V.start+V.count)*_t)),Q!==null?(Bt=Math.max(Bt,0),he=Math.min(he,Q.count)):Tt!=null&&(Bt=Math.max(Bt,0),he=Math.min(he,Tt.count));const le=he-Bt;if(le<0||le===1/0)return;De.setup(L,G,tt,z,Q);let Ke,Te=zt;if(Q!==null&&(Ke=J.get(Q),Te=we,Te.setIndex(Ke)),L.isMesh)G.wireframe===!0?(bt.setLineWidth(G.wireframeLinewidth*ft()),Te.setMode(U.LINES)):Te.setMode(U.TRIANGLES);else if(L.isLine){let Gt=G.linewidth;Gt===void 0&&(Gt=1),bt.setLineWidth(Gt*ft()),L.isLineSegments?Te.setMode(U.LINES):L.isLineLoop?Te.setMode(U.LINE_LOOP):Te.setMode(U.LINE_STRIP)}else L.isPoints?Te.setMode(U.POINTS):L.isSprite&&Te.setMode(U.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Te.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))Te.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const Gt=L._multiDrawStarts,Bn=L._multiDrawCounts,Wt=L._multiDrawCount,ce=Q?J.get(Q).bytesPerElement:1,Ze=xt.get(G).currentProgram.getUniforms();for(let ge=0;ge<Wt;ge++)Ze.setValue(U,"_gl_DrawID",ge),Te.render(Gt[ge]/ce,Bn[ge])}else if(L.isInstancedMesh)Te.renderInstances(Bt,le,L.count);else if(z.isInstancedBufferGeometry){const Gt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Bn=Math.min(z.instanceCount,Gt);Te.renderInstances(Bt,le,Bn)}else Te.render(Bt,le)};function Y(S,k,z){S.transparent===!0&&S.side===mn&&S.forceSinglePass===!1?(S.side=Cn,S.needsUpdate=!0,Et(S,k,z),S.side=ss,S.needsUpdate=!0,Et(S,k,z),S.side=mn):Et(S,k,z)}this.compile=function(S,k,z=null){z===null&&(z=S),u=me.get(z),u.init(k),w.push(u),z.traverseVisible(function(L){L.isLight&&L.layers.test(k.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),S!==z&&S.traverseVisible(function(L){L.isLight&&L.layers.test(k.layers)&&(u.pushLight(L),L.castShadow&&u.pushShadow(L))}),u.setupLights();const G=new Set;return S.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const V=L.material;if(V)if(Array.isArray(V))for(let ot=0;ot<V.length;ot++){const tt=V[ot];Y(tt,z,L),G.add(tt)}else Y(V,z,L),G.add(V)}),w.pop(),u=null,G},this.compileAsync=function(S,k,z=null){const G=this.compile(S,k,z);return new Promise(L=>{function V(){if(G.forEach(function(ot){xt.get(ot).currentProgram.isReady()&&G.delete(ot)}),G.size===0){L(S);return}setTimeout(V,10)}ht.get("KHR_parallel_shader_compile")!==null?V():setTimeout(V,10)})};let St=null;function yt(S){St&&St(S)}function Ot(){re.stop()}function ae(){re.start()}const re=new Qp;re.setAnimationLoop(yt),typeof self<"u"&&re.setContext(self),this.setAnimationLoop=function(S){St=S,j.setAnimationLoop(S),S===null?re.stop():re.start()},j.addEventListener("sessionstart",Ot),j.addEventListener("sessionend",ae),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(k),k=j.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,k,I),u=me.get(S,w.length),u.init(k),w.push(u),Yt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),K.setFromProjectionMatrix(Yt),Nt=this.localClippingEnabled,mt=ut.init(this.clippingPlanes,Nt),g=Lt.get(S,x.length),g.init(),x.push(g),j.enabled===!0&&j.isPresenting===!0){const V=v.xr.getDepthSensingMesh();V!==null&&Ce(V,k,-1/0,v.sortObjects)}Ce(S,k,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(dt,At),et=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,et&&Jt.addToRenderList(g,S),this.info.render.frame++,mt===!0&&ut.beginShadows();const z=u.state.shadowsArray;Pt.render(z,S,k),mt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,L=g.transmissive;if(u.setupLights(),k.isArrayCamera){const V=k.cameras;if(L.length>0)for(let ot=0,tt=V.length;ot<tt;ot++){const Q=V[ot];pt(G,L,S,Q)}et&&Jt.render(S);for(let ot=0,tt=V.length;ot<tt;ot++){const Q=V[ot];Me(g,S,Q,Q.viewport)}}else L.length>0&&pt(G,L,S,k),et&&Jt.render(S),Me(g,S,k);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(v,S,k),De.resetDefaultState(),y=-1,M=null,w.pop(),w.length>0?(u=w[w.length-1],mt===!0&&ut.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Ce(S,k,z,G){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||K.intersectsSprite(S)){G&&te.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Yt);const ot=Z.update(S),tt=S.material;tt.visible&&g.push(S,ot,tt,z,te.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||K.intersectsObject(S))){const ot=Z.update(S),tt=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),te.copy(S.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),te.copy(ot.boundingSphere.center)),te.applyMatrix4(S.matrixWorld).applyMatrix4(Yt)),Array.isArray(tt)){const Q=ot.groups;for(let _t=0,Ut=Q.length;_t<Ut;_t++){const Tt=Q[_t],Bt=tt[Tt.materialIndex];Bt&&Bt.visible&&g.push(S,ot,Bt,z,te.z,Tt)}}else tt.visible&&g.push(S,ot,tt,z,te.z,null)}}const V=S.children;for(let ot=0,tt=V.length;ot<tt;ot++)Ce(V[ot],k,z,G)}function Me(S,k,z,G){const L=S.opaque,V=S.transmissive,ot=S.transparent;u.setupLightsView(z),mt===!0&&ut.setGlobalState(v.clippingPlanes,z),G&&bt.viewport(b.copy(G)),L.length>0&&ct(L,k,z),V.length>0&&ct(V,k,z),ot.length>0&&ct(ot,k,z),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function pt(S,k,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[G.id]===void 0&&(u.state.transmissionRenderTarget[G.id]=new lo(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?va:os,minFilter:Qs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));const V=u.state.transmissionRenderTarget[G.id],ot=G.viewport||b;V.setSize(ot.z,ot.w);const tt=v.getRenderTarget();v.setRenderTarget(V),v.getClearColor(B),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),et&&Jt.render(z);const Q=v.toneMapping;v.toneMapping=As;const _t=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),u.setupLightsView(G),mt===!0&&ut.setGlobalState(v.clippingPlanes,G),ct(S,z,G),C.updateMultisampleRenderTarget(V),C.updateRenderTargetMipmap(V),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let Tt=0,Bt=k.length;Tt<Bt;Tt++){const he=k[Tt],le=he.object,Ke=he.geometry,Te=he.material,Gt=he.group;if(Te.side===mn&&le.layers.test(G.layers)){const Bn=Te.side;Te.side=Cn,Te.needsUpdate=!0,gt(le,z,G,Ke,Te,Gt),Te.side=Bn,Te.needsUpdate=!0,Ut=!0}}Ut===!0&&(C.updateMultisampleRenderTarget(V),C.updateRenderTargetMipmap(V))}v.setRenderTarget(tt),v.setClearColor(B,D),_t!==void 0&&(G.viewport=_t),v.toneMapping=Q}function ct(S,k,z){const G=k.isScene===!0?k.overrideMaterial:null;for(let L=0,V=S.length;L<V;L++){const ot=S[L],tt=ot.object,Q=ot.geometry,_t=G===null?ot.material:G,Ut=ot.group;tt.layers.test(z.layers)&&gt(tt,k,z,Q,_t,Ut)}}function gt(S,k,z,G,L,V){S.onBeforeRender(v,k,z,G,L,V),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),L.onBeforeRender(v,k,z,G,S,V),L.transparent===!0&&L.side===mn&&L.forceSinglePass===!1?(L.side=Cn,L.needsUpdate=!0,v.renderBufferDirect(z,k,G,L,S,V),L.side=ss,L.needsUpdate=!0,v.renderBufferDirect(z,k,G,L,S,V),L.side=mn):v.renderBufferDirect(z,k,G,L,S,V),S.onAfterRender(v,k,z,G,L,V)}function Et(S,k,z){k.isScene!==!0&&(k=ye);const G=xt.get(S),L=u.state.lights,V=u.state.shadowsArray,ot=L.state.version,tt=Ht.getParameters(S,L.state,V,k,z),Q=Ht.getProgramCacheKey(tt);let _t=G.programs;G.environment=S.isMeshStandardMaterial?k.environment:null,G.fog=k.fog,G.envMap=(S.isMeshStandardMaterial?X:A).get(S.envMap||G.environment),G.envMapRotation=G.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,_t===void 0&&(S.addEventListener("dispose",it),_t=new Map,G.programs=_t);let Ut=_t.get(Q);if(Ut!==void 0){if(G.currentProgram===Ut&&G.lightsStateVersion===ot)return ee(S,tt),Ut}else tt.uniforms=Ht.getUniforms(S),S.onBeforeCompile(tt,v),Ut=Ht.acquireProgram(tt,Q),_t.set(Q,Ut),G.uniforms=tt.uniforms;const Tt=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Tt.clippingPlanes=ut.uniform),ee(S,tt),G.needsLights=Ue(S),G.lightsStateVersion=ot,G.needsLights&&(Tt.ambientLightColor.value=L.state.ambient,Tt.lightProbe.value=L.state.probe,Tt.directionalLights.value=L.state.directional,Tt.directionalLightShadows.value=L.state.directionalShadow,Tt.spotLights.value=L.state.spot,Tt.spotLightShadows.value=L.state.spotShadow,Tt.rectAreaLights.value=L.state.rectArea,Tt.ltc_1.value=L.state.rectAreaLTC1,Tt.ltc_2.value=L.state.rectAreaLTC2,Tt.pointLights.value=L.state.point,Tt.pointLightShadows.value=L.state.pointShadow,Tt.hemisphereLights.value=L.state.hemi,Tt.directionalShadowMap.value=L.state.directionalShadowMap,Tt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Tt.spotShadowMap.value=L.state.spotShadowMap,Tt.spotLightMatrix.value=L.state.spotLightMatrix,Tt.spotLightMap.value=L.state.spotLightMap,Tt.pointShadowMap.value=L.state.pointShadowMap,Tt.pointShadowMatrix.value=L.state.pointShadowMatrix),G.currentProgram=Ut,G.uniformsList=null,Ut}function qt(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=ul.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function ee(S,k){const z=xt.get(S);z.outputColorSpace=k.outputColorSpace,z.batching=k.batching,z.batchingColor=k.batchingColor,z.instancing=k.instancing,z.instancingColor=k.instancingColor,z.instancingMorph=k.instancingMorph,z.skinning=k.skinning,z.morphTargets=k.morphTargets,z.morphNormals=k.morphNormals,z.morphColors=k.morphColors,z.morphTargetsCount=k.morphTargetsCount,z.numClippingPlanes=k.numClippingPlanes,z.numIntersection=k.numClipIntersection,z.vertexAlphas=k.vertexAlphas,z.vertexTangents=k.vertexTangents,z.toneMapping=k.toneMapping}function Kt(S,k,z,G,L){k.isScene!==!0&&(k=ye),C.resetTextureUnits();const V=k.fog,ot=G.isMeshStandardMaterial?k.environment:null,tt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:yr,Q=(G.isMeshStandardMaterial?X:A).get(G.envMap||ot),_t=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ut=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Tt=!!z.morphAttributes.position,Bt=!!z.morphAttributes.normal,he=!!z.morphAttributes.color;let le=As;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(le=v.toneMapping);const Ke=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Te=Ke!==void 0?Ke.length:0,Gt=xt.get(G),Bn=u.state.lights;if(mt===!0&&(Nt===!0||S!==M)){const Kn=S===M&&G.id===y;ut.setState(G,S,Kn)}let Wt=!1;G.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Bn.state.version||Gt.outputColorSpace!==tt||L.isBatchedMesh&&Gt.batching===!1||!L.isBatchedMesh&&Gt.batching===!0||L.isBatchedMesh&&Gt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Gt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Gt.instancing===!1||!L.isInstancedMesh&&Gt.instancing===!0||L.isSkinnedMesh&&Gt.skinning===!1||!L.isSkinnedMesh&&Gt.skinning===!0||L.isInstancedMesh&&Gt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Gt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Gt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Gt.instancingMorph===!1&&L.morphTexture!==null||Gt.envMap!==Q||G.fog===!0&&Gt.fog!==V||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ut.numPlanes||Gt.numIntersection!==ut.numIntersection)||Gt.vertexAlphas!==_t||Gt.vertexTangents!==Ut||Gt.morphTargets!==Tt||Gt.morphNormals!==Bt||Gt.morphColors!==he||Gt.toneMapping!==le||Gt.morphTargetsCount!==Te)&&(Wt=!0):(Wt=!0,Gt.__version=G.version);let ce=Gt.currentProgram;Wt===!0&&(ce=Et(G,k,L));let Ze=!1,ge=!1,jn=!1;const Se=ce.getUniforms(),zn=Gt.uniforms;if(bt.useProgram(ce.program)&&(Ze=!0,ge=!0,jn=!0),G.id!==y&&(y=G.id,ge=!0),Ze||M!==S){bt.buffers.depth.getReversed()?(wt.copy(S.projectionMatrix),k0(wt),O0(wt),Se.setValue(U,"projectionMatrix",wt)):Se.setValue(U,"projectionMatrix",S.projectionMatrix),Se.setValue(U,"viewMatrix",S.matrixWorldInverse);const rs=Se.map.cameraPosition;rs!==void 0&&rs.setValue(U,jt.setFromMatrixPosition(S.matrixWorld)),kt.logarithmicDepthBuffer&&Se.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Se.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,ge=!0,jn=!0)}if(L.isSkinnedMesh){Se.setOptional(U,L,"bindMatrix"),Se.setOptional(U,L,"bindMatrixInverse");const Kn=L.skeleton;Kn&&(Kn.boneTexture===null&&Kn.computeBoneTexture(),Se.setValue(U,"boneTexture",Kn.boneTexture,C))}L.isBatchedMesh&&(Se.setOptional(U,L,"batchingTexture"),Se.setValue(U,"batchingTexture",L._matricesTexture,C),Se.setOptional(U,L,"batchingIdTexture"),Se.setValue(U,"batchingIdTexture",L._indirectTexture,C),Se.setOptional(U,L,"batchingColorTexture"),L._colorsTexture!==null&&Se.setValue(U,"batchingColorTexture",L._colorsTexture,C));const Bi=z.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&se.update(L,z,ce),(ge||Gt.receiveShadow!==L.receiveShadow)&&(Gt.receiveShadow=L.receiveShadow,Se.setValue(U,"receiveShadow",L.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(zn.envMap.value=Q,zn.flipEnvMap.value=Q.isCubeTexture&&Q.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&k.environment!==null&&(zn.envMapIntensity.value=k.environmentIntensity),ge&&(Se.setValue(U,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&Re(zn,jn),V&&G.fog===!0&&Rt.refreshFogUniforms(zn,V),Rt.refreshMaterialUniforms(zn,G,W,q,u.state.transmissionRenderTarget[S.id]),ul.upload(U,qt(Gt),zn,C)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ul.upload(U,qt(Gt),zn,C),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Se.setValue(U,"center",L.center),Se.setValue(U,"modelViewMatrix",L.modelViewMatrix),Se.setValue(U,"normalMatrix",L.normalMatrix),Se.setValue(U,"modelMatrix",L.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Kn=G.uniformsGroups;for(let rs=0,as=Kn.length;rs<as;rs++){const eu=Kn[rs];H.update(eu,ce),H.bind(eu,ce)}}return ce}function Re(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function Ue(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,k,z){xt.get(S.texture).__webglTexture=k,xt.get(S.depthTexture).__webglTexture=z;const G=xt.get(S);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=z===void 0,G.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){const z=xt.get(S);z.__webglFramebuffer=k,z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,z=0){I=S,R=k,T=z;let G=!0,L=null,V=!1,ot=!1;if(S){const Q=xt.get(S);if(Q.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(U.FRAMEBUFFER,null),G=!1;else if(Q.__webglFramebuffer===void 0)C.setupRenderTarget(S);else if(Q.__hasExternalTextures)C.rebindTextures(S,xt.get(S.texture).__webglTexture,xt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Tt=S.depthTexture;if(Q.__boundDepthTexture!==Tt){if(Tt!==null&&xt.has(Tt)&&(S.width!==Tt.image.width||S.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(S)}}const _t=S.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ot=!0);const Ut=xt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ut[k])?L=Ut[k][z]:L=Ut[k],V=!0):S.samples>0&&C.useMultisampledRTT(S)===!1?L=xt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ut)?L=Ut[z]:L=Ut,b.copy(S.viewport),P.copy(S.scissor),N=S.scissorTest}else b.copy(Mt).multiplyScalar(W).floor(),P.copy(Vt).multiplyScalar(W).floor(),N=de;if(bt.bindFramebuffer(U.FRAMEBUFFER,L)&&G&&bt.drawBuffers(S,L),bt.viewport(b),bt.scissor(P),bt.setScissorTest(N),V){const Q=xt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Q.__webglTexture,z)}else if(ot){const Q=xt.get(S.texture),_t=k||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Q.__webglTexture,z||0,_t)}y=-1},this.readRenderTargetPixels=function(S,k,z,G,L,V,ot){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=xt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ot!==void 0&&(tt=tt[ot]),tt){bt.bindFramebuffer(U.FRAMEBUFFER,tt);try{const Q=S.texture,_t=Q.format,Ut=Q.type;if(!kt.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-G&&z>=0&&z<=S.height-L&&U.readPixels(k,z,G,L,ue.convert(_t),ue.convert(Ut),V)}finally{const Q=I!==null?xt.get(I).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,Q)}}},this.readRenderTargetPixelsAsync=async function(S,k,z,G,L,V,ot){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=xt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ot!==void 0&&(tt=tt[ot]),tt){const Q=S.texture,_t=Q.format,Ut=Q.type;if(!kt.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-G&&z>=0&&z<=S.height-L){bt.bindFramebuffer(U.FRAMEBUFFER,tt);const Tt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Tt),U.bufferData(U.PIXEL_PACK_BUFFER,V.byteLength,U.STREAM_READ),U.readPixels(k,z,G,L,ue.convert(_t),ue.convert(Ut),0);const Bt=I!==null?xt.get(I).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,Bt);const he=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await N0(U,he,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Tt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,V),U.deleteBuffer(Tt),U.deleteSync(he),V}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,z=0){S.isTexture!==!0&&(Gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);const G=Math.pow(2,-z),L=Math.floor(S.image.width*G),V=Math.floor(S.image.height*G),ot=k!==null?k.x:0,tt=k!==null?k.y:0;C.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,z,0,0,ot,tt,L,V),bt.unbindTexture()},this.copyTextureToTexture=function(S,k,z=null,G=null,L=0){S.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1],k=arguments[2],L=arguments[3]||0,z=null);let V,ot,tt,Q,_t,Ut,Tt,Bt,he;const le=S.isCompressedTexture?S.mipmaps[L]:S.image;z!==null?(V=z.max.x-z.min.x,ot=z.max.y-z.min.y,tt=z.isBox3?z.max.z-z.min.z:1,Q=z.min.x,_t=z.min.y,Ut=z.isBox3?z.min.z:0):(V=le.width,ot=le.height,tt=le.depth||1,Q=0,_t=0,Ut=0),G!==null?(Tt=G.x,Bt=G.y,he=G.z):(Tt=0,Bt=0,he=0);const Ke=ue.convert(k.format),Te=ue.convert(k.type);let Gt;k.isData3DTexture?(C.setTexture3D(k,0),Gt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(C.setTexture2DArray(k,0),Gt=U.TEXTURE_2D_ARRAY):(C.setTexture2D(k,0),Gt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const Bn=U.getParameter(U.UNPACK_ROW_LENGTH),Wt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ce=U.getParameter(U.UNPACK_SKIP_PIXELS),Ze=U.getParameter(U.UNPACK_SKIP_ROWS),ge=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,le.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Q),U.pixelStorei(U.UNPACK_SKIP_ROWS,_t),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ut);const jn=S.isDataArrayTexture||S.isData3DTexture,Se=k.isDataArrayTexture||k.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const zn=xt.get(S),Bi=xt.get(k),Kn=xt.get(zn.__renderTarget),rs=xt.get(Bi.__renderTarget);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Kn.__webglFramebuffer),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,rs.__webglFramebuffer);for(let as=0;as<tt;as++)jn&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xt.get(S).__webglTexture,L,Ut+as),S.isDepthTexture?(Se&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xt.get(k).__webglTexture,L,he+as),U.blitFramebuffer(Q,_t,V,ot,Tt,Bt,V,ot,U.DEPTH_BUFFER_BIT,U.NEAREST)):Se?U.copyTexSubImage3D(Gt,L,Tt,Bt,he+as,Q,_t,V,ot):U.copyTexSubImage2D(Gt,L,Tt,Bt,he+as,Q,_t,V,ot);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Se?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Gt,L,Tt,Bt,he,V,ot,tt,Ke,Te,le.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Gt,L,Tt,Bt,he,V,ot,tt,Ke,le.data):U.texSubImage3D(Gt,L,Tt,Bt,he,V,ot,tt,Ke,Te,le):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,L,Tt,Bt,V,ot,Ke,Te,le.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,L,Tt,Bt,le.width,le.height,Ke,le.data):U.texSubImage2D(U.TEXTURE_2D,L,Tt,Bt,V,ot,Ke,Te,le);U.pixelStorei(U.UNPACK_ROW_LENGTH,Bn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Wt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ce),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ge),L===0&&k.generateMipmaps&&U.generateMipmap(Gt),bt.unbindTexture()},this.copyTextureToTexture3D=function(S,k,z=null,G=null,L=0){return S.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,G=arguments[1]||null,S=arguments[2],k=arguments[3],L=arguments[4]||0),Gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,z,G,L)},this.initRenderTarget=function(S){xt.get(S).__webglFramebuffer===void 0&&C.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?C.setTextureCube(S,0):S.isData3DTexture?C.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?C.setTexture2DArray(S,0):C.setTexture2D(S,0),bt.unbindTexture()},this.resetState=function(){R=0,T=0,I=null,bt.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}}class Ch{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new oe(t),this.near=e,this.far=i}clone(){return new Ch(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class qy extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Yy extends Sn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=Xn,d=Xn,h,f){super(null,r,a,l,c,d,s,o,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cf extends wi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ko=new fe,df=new fe,Wa=[],hf=new Fs,jy=new fe,Pr=new Xt,Dr=new xa;class Zr extends Xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jy)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ko),hf.copy(t.boundingBox).applyMatrix4(ko),this.boundingBox.union(hf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xa),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ko),Dr.copy(t.boundingSphere).applyMatrix4(ko),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(i),t.ray.intersectsSphere(Dr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ko),df.multiplyMatrices(i,ko),Pr.matrixWorld=df,Pr.raycast(t,Wa);for(let r=0,a=Wa.length;r<a;r++){const l=Wa[r];l.instanceId=o,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yy(new Float32Array(s*this.count),s,this.count,Mh,Ii));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ri extends Sn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);const d=i[s],f=i[s+1]-d,p=(r-d)/f;return(s+p)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new vt:new O);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new O,s=[],o=[],r=[],a=new O,l=new fe;for(let p=0;p<=t;p++){const _=p/t;s[p]=this.getTangentAt(_,new O)}o[0]=new O,r[0]=new O;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(gn(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,_))}r[p].crossVectors(s[p],o[p])}if(e===!0){let p=Math.acos(gn(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(p=-p);for(let _=1;_<=t;_++)o[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),r[_].crossVectors(s[_],o[_])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Lh extends Fi{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*d-p*h+this.aX,c=f*h+p*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ky extends Lh{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ph(){let n=0,t=0,e=0,i=0;function s(o,r,a,l){n=o,t=a,e=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,d,h){let f=(r-o)/c-(a-o)/(c+d)+(a-r)/d,p=(a-r)/d-(l-r)/(d+h)+(l-a)/h;f*=d,p*=d,s(r,a,f,p)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const Xa=new O,Uc=new Ph,Nc=new Ph,kc=new Ph;class Zy extends Fi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%o]:(Xa.subVectors(s[0],s[1]).add(s[0]),c=Xa);const h=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(Xa.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(d),p);m<1e-4&&(m=1),_<1e-4&&(_=m),g<1e-4&&(g=m),Uc.initNonuniformCatmullRom(c.x,h.x,f.x,d.x,_,m,g),Nc.initNonuniformCatmullRom(c.y,h.y,f.y,d.y,_,m,g),kc.initNonuniformCatmullRom(c.z,h.z,f.z,d.z,_,m,g)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(c.x,h.x,f.x,d.x,this.tension),Nc.initCatmullRom(c.y,h.y,f.y,d.y,this.tension),kc.initCatmullRom(c.z,h.z,f.z,d.z,this.tension));return i.set(Uc.calc(l),Nc.calc(l),kc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function uf(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+o+r)*l+(-3*e+3*i-2*o-r)*a+o*n+e}function Jy(n,t){const e=1-n;return e*e*t}function Qy(n,t){return 2*(1-n)*n*t}function tM(n,t){return n*n*t}function Jr(n,t,e,i){return Jy(n,t)+Qy(n,e)+tM(n,i)}function eM(n,t){const e=1-n;return e*e*e*t}function nM(n,t){const e=1-n;return 3*e*e*n*t}function iM(n,t){return 3*(1-n)*n*n*t}function sM(n,t){return n*n*n*t}function Qr(n,t,e,i,s){return eM(n,t)+nM(n,e)+iM(n,i)+sM(n,s)}class rm extends Fi{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Qr(t,s.x,o.x,r.x,a.x),Qr(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class oM extends Fi{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Qr(t,s.x,o.x,r.x,a.x),Qr(t,s.y,o.y,r.y,a.y),Qr(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class am extends Fi{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rM extends Fi{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lm extends Fi{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Jr(t,s.x,o.x,r.x),Jr(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class aM extends Fi{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Jr(t,s.x,o.x,r.x),Jr(t,s.y,o.y,r.y),Jr(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cm extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return i.set(uf(a,l.x,c.x,d.x,h.x),uf(a,l.y,c.y,d.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new vt().fromArray(s))}return this}}var Fd=Object.freeze({__proto__:null,ArcCurve:Ky,CatmullRomCurve3:Zy,CubicBezierCurve:rm,CubicBezierCurve3:oM,EllipseCurve:Lh,LineCurve:am,LineCurve3:rM,QuadraticBezierCurve:lm,QuadraticBezierCurve3:aM,SplineCurve:cm});class lM extends Fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fd[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Fd[s.type]().fromJSON(s))}return this}}class Bd extends lM{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new am(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new lm(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new rm(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new cm(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,i,s,o,r,a,l),this}absellipse(t,e,i,s,o,r,a,l){const c=new Lh(t,e,i,s,o,r,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Kl extends xn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new O,d=new vt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const p=i+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(r[f]/t+1)/2,d.y=(r[f+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ks extends xn{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],f=[],p=[];let _=0;const m=[],g=i/2;let u=0;x(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(f,3)),this.setAttribute("uv",new Ee(p,2));function x(){const v=new O,E=new O;let R=0;const T=(e-t)/i;for(let I=0;I<=o;I++){const y=[],M=I/o,b=M*(e-t)+t;for(let P=0;P<=s;P++){const N=P/s,B=N*l+a,D=Math.sin(B),F=Math.cos(B);E.x=b*D,E.y=-M*i+g,E.z=b*F,h.push(E.x,E.y,E.z),v.set(D,T,F).normalize(),f.push(v.x,v.y,v.z),p.push(N,1-M),y.push(_++)}m.push(y)}for(let I=0;I<s;I++)for(let y=0;y<o;y++){const M=m[y][I],b=m[y+1][I],P=m[y+1][I+1],N=m[y][I+1];(t>0||y!==0)&&(d.push(M,b,N),R+=3),(e>0||y!==o-1)&&(d.push(b,P,N),R+=3)}c.addGroup(u,R,0),u+=R}function w(v){const E=_,R=new vt,T=new O;let I=0;const y=v===!0?t:e,M=v===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,g*M,0),f.push(0,M,0),p.push(.5,.5),_++;const b=_;for(let P=0;P<=s;P++){const B=P/s*l+a,D=Math.cos(B),F=Math.sin(B);T.x=y*F,T.y=g*M,T.z=y*D,h.push(T.x,T.y,T.z),f.push(0,M,0),R.x=D*.5+.5,R.y=F*.5*M+.5,p.push(R.x,R.y),_++}for(let P=0;P<s;P++){const N=E+P,B=b+P;v===!0?d.push(B,B+1,N):d.push(B+1,B,N),I+=3}c.addGroup(u,I,v===!0?1:2),u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ks(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zl extends Bd{constructor(t){super(t),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Bd().fromJSON(s))}return this}}const cM={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=dm(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,d,h,f,p;if(i&&(o=pM(n,t,o,e)),n.length>80*e){a=c=n[0],l=d=n[1];for(let _=e;_<s;_+=e)h=n[_],f=n[_+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>d&&(d=f);p=Math.max(c-a,d-l),p=p!==0?32767/p:0}return oa(o,r,e,a,l,p,0),r}};function dm(n,t,e,i,s){let o,r;if(s===EM(n,t,e,i)>0)for(o=t;o<e;o+=i)r=ff(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=ff(o,n[o],n[o+1],r);return r&&Jl(r,r.next)&&(aa(r),r=r.next),r}function ho(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Jl(e,e.next)||je(e.prev,e,e.next)===0)){if(aa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function oa(n,t,e,i,s,o,r){if(!n)return;!r&&o&&xM(n,i,s,o);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?hM(n,i,s,o):dM(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),aa(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=uM(ho(n),t,e),oa(n,t,e,i,s,o,2)):r===2&&fM(n,t,e,i,s,o):oa(ho(n),t,e,i,s,o,1);break}}}function dM(n){const t=n.prev,e=n,i=n.next;if(je(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,l=e.y,c=i.y,d=s<o?s<r?s:r:o<r?o:r,h=a<l?a<c?a:c:l<c?l:c,f=s>o?s>r?s:r:o>r?o:r,p=a>l?a>c?a:c:l>c?l:c;let _=i.next;for(;_!==t;){if(_.x>=d&&_.x<=f&&_.y>=h&&_.y<=p&&Ho(s,a,o,l,r,c,_.x,_.y)&&je(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function hM(n,t,e,i){const s=n.prev,o=n,r=n.next;if(je(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,d=s.y,h=o.y,f=r.y,p=a<l?a<c?a:c:l<c?l:c,_=d<h?d<f?d:f:h<f?h:f,m=a>l?a>c?a:c:l>c?l:c,g=d>h?d>f?d:f:h>f?h:f,u=zd(p,_,t,e,i),x=zd(m,g,t,e,i);let w=n.prevZ,v=n.nextZ;for(;w&&w.z>=u&&v&&v.z<=x;){if(w.x>=p&&w.x<=m&&w.y>=_&&w.y<=g&&w!==s&&w!==r&&Ho(a,d,l,h,c,f,w.x,w.y)&&je(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=p&&v.x<=m&&v.y>=_&&v.y<=g&&v!==s&&v!==r&&Ho(a,d,l,h,c,f,v.x,v.y)&&je(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=u;){if(w.x>=p&&w.x<=m&&w.y>=_&&w.y<=g&&w!==s&&w!==r&&Ho(a,d,l,h,c,f,w.x,w.y)&&je(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=x;){if(v.x>=p&&v.x<=m&&v.y>=_&&v.y<=g&&v!==s&&v!==r&&Ho(a,d,l,h,c,f,v.x,v.y)&&je(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function uM(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!Jl(s,o)&&hm(s,i,i.next,o)&&ra(s,o)&&ra(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),aa(i),aa(i.next),i=n=o),i=i.next}while(i!==n);return ho(i)}function fM(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&MM(r,a)){let l=um(r,a);r=ho(r,r.next),l=ho(l,l.next),oa(r,t,e,i,s,o,0),oa(l,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function pM(n,t,e,i){const s=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*i,l=o<r-1?t[o+1]*i:n.length,c=dm(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(yM(c));for(s.sort(mM),o=0;o<s.length;o++)e=gM(s[o],e);return e}function mM(n,t){return n.x-t.x}function gM(n,t){const e=_M(n,t);if(!e)return t;const i=um(e,n);return ho(i,i.next),ho(e,e.next)}function _M(n,t){let e=t,i=-1/0,s;const o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let d=1/0,h;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&Ho(r<c?o:i,r,l,c,r<c?i:o,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(o-e.x),ra(e,n)&&(h<d||h===d&&(e.x>s.x||e.x===s.x&&vM(s,e)))&&(s=e,d=h)),e=e.next;while(e!==a);return s}function vM(n,t){return je(n.prev,n,t.prev)<0&&je(t.next,n,n.next)<0}function xM(n,t,e,i){let s=n;do s.z===0&&(s.z=zd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,wM(s)}function wM(n){let t,e,i,s,o,r,a,l,c=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,c*=2}while(r>1);return n}function zd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function yM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ho(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function MM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!bM(n,t)&&(ra(n,t)&&ra(t,n)&&SM(n,t)&&(je(n.prev,n,t.prev)||je(n,t.prev,t))||Jl(n,t)&&je(n.prev,n,n.next)>0&&je(t.prev,t,t.next)>0)}function je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Jl(n,t){return n.x===t.x&&n.y===t.y}function hm(n,t,e,i){const s=Ya(je(n,t,e)),o=Ya(je(n,t,i)),r=Ya(je(e,i,n)),a=Ya(je(e,i,t));return!!(s!==o&&r!==a||s===0&&qa(n,e,t)||o===0&&qa(n,i,t)||r===0&&qa(e,n,i)||a===0&&qa(e,t,i))}function qa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ya(n){return n>0?1:n<0?-1:0}function bM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&hm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ra(n,t){return je(n.prev,n,n.next)<0?je(n,t,n.next)>=0&&je(n,n.prev,t)>=0:je(n,t,n.prev)<0||je(n,n.next,t)<0}function SM(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function um(n,t){const e=new $d(n.i,n.x,n.y),i=new $d(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function ff(n,t,e,i){const s=new $d(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function aa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $d(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function EM(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class Rs{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Rs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];pf(t),mf(i,t);let r=t.length;e.forEach(pf);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,mf(i,e[l]);const a=cM.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function pf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function mf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ta extends xn{constructor(t=new Zl([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:p-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const u=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:TM;let w,v=!1,E,R,T,I;u&&(w=u.getSpacedPoints(d),v=!0,f=!1,E=u.computeFrenetFrames(d,!1),R=new O,T=new O,I=new O),f||(g=0,p=0,_=0,m=0);const y=a.extractPoints(c);let M=y.shape;const b=y.holes;if(!Rs.isClockWise(M)){M=M.reverse();for(let et=0,ft=b.length;et<ft;et++){const U=b[et];Rs.isClockWise(U)&&(b[et]=U.reverse())}}const N=Rs.triangulateShape(M,b),B=M;for(let et=0,ft=b.length;et<ft;et++){const U=b[et];M=M.concat(U)}function D(et,ft,U){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ft,U)}const F=M.length,q=N.length;function W(et,ft,U){let $t,ht,kt;const bt=et.x-ft.x,Zt=et.y-ft.y,xt=U.x-et.x,C=U.y-et.y,A=bt*bt+Zt*Zt,X=bt*C-Zt*xt;if(Math.abs(X)>Number.EPSILON){const J=Math.sqrt(A),lt=Math.sqrt(xt*xt+C*C),Z=ft.x-Zt/J,Ht=ft.y+bt/J,Rt=U.x-C/lt,Lt=U.y+xt/lt,me=((Rt-Z)*C-(Lt-Ht)*xt)/(bt*C-Zt*xt);$t=Z+bt*me-et.x,ht=Ht+Zt*me-et.y;const ut=$t*$t+ht*ht;if(ut<=2)return new vt($t,ht);kt=Math.sqrt(ut/2)}else{let J=!1;bt>Number.EPSILON?xt>Number.EPSILON&&(J=!0):bt<-Number.EPSILON?xt<-Number.EPSILON&&(J=!0):Math.sign(Zt)===Math.sign(C)&&(J=!0),J?($t=-Zt,ht=bt,kt=Math.sqrt(A)):($t=bt,ht=Zt,kt=Math.sqrt(A/2))}return new vt($t/kt,ht/kt)}const dt=[];for(let et=0,ft=B.length,U=ft-1,$t=et+1;et<ft;et++,U++,$t++)U===ft&&(U=0),$t===ft&&($t=0),dt[et]=W(B[et],B[U],B[$t]);const At=[];let Mt,Vt=dt.concat();for(let et=0,ft=b.length;et<ft;et++){const U=b[et];Mt=[];for(let $t=0,ht=U.length,kt=ht-1,bt=$t+1;$t<ht;$t++,kt++,bt++)kt===ht&&(kt=0),bt===ht&&(bt=0),Mt[$t]=W(U[$t],U[kt],U[bt]);At.push(Mt),Vt=Vt.concat(Mt)}for(let et=0;et<g;et++){const ft=et/g,U=p*Math.cos(ft*Math.PI/2),$t=_*Math.sin(ft*Math.PI/2)+m;for(let ht=0,kt=B.length;ht<kt;ht++){const bt=D(B[ht],dt[ht],$t);wt(bt.x,bt.y,-U)}for(let ht=0,kt=b.length;ht<kt;ht++){const bt=b[ht];Mt=At[ht];for(let Zt=0,xt=bt.length;Zt<xt;Zt++){const C=D(bt[Zt],Mt[Zt],$t);wt(C.x,C.y,-U)}}}const de=_+m;for(let et=0;et<F;et++){const ft=f?D(M[et],Vt[et],de):M[et];v?(T.copy(E.normals[0]).multiplyScalar(ft.x),R.copy(E.binormals[0]).multiplyScalar(ft.y),I.copy(w[0]).add(T).add(R),wt(I.x,I.y,I.z)):wt(ft.x,ft.y,0)}for(let et=1;et<=d;et++)for(let ft=0;ft<F;ft++){const U=f?D(M[ft],Vt[ft],de):M[ft];v?(T.copy(E.normals[et]).multiplyScalar(U.x),R.copy(E.binormals[et]).multiplyScalar(U.y),I.copy(w[et]).add(T).add(R),wt(I.x,I.y,I.z)):wt(U.x,U.y,h/d*et)}for(let et=g-1;et>=0;et--){const ft=et/g,U=p*Math.cos(ft*Math.PI/2),$t=_*Math.sin(ft*Math.PI/2)+m;for(let ht=0,kt=B.length;ht<kt;ht++){const bt=D(B[ht],dt[ht],$t);wt(bt.x,bt.y,h+U)}for(let ht=0,kt=b.length;ht<kt;ht++){const bt=b[ht];Mt=At[ht];for(let Zt=0,xt=bt.length;Zt<xt;Zt++){const C=D(bt[Zt],Mt[Zt],$t);v?wt(C.x,C.y+w[d-1].y,w[d-1].x+U):wt(C.x,C.y,h+U)}}}K(),mt();function K(){const et=s.length/3;if(f){let ft=0,U=F*ft;for(let $t=0;$t<q;$t++){const ht=N[$t];Yt(ht[2]+U,ht[1]+U,ht[0]+U)}ft=d+g*2,U=F*ft;for(let $t=0;$t<q;$t++){const ht=N[$t];Yt(ht[0]+U,ht[1]+U,ht[2]+U)}}else{for(let ft=0;ft<q;ft++){const U=N[ft];Yt(U[2],U[1],U[0])}for(let ft=0;ft<q;ft++){const U=N[ft];Yt(U[0]+F*d,U[1]+F*d,U[2]+F*d)}}i.addGroup(et,s.length/3-et,0)}function mt(){const et=s.length/3;let ft=0;Nt(B,ft),ft+=B.length;for(let U=0,$t=b.length;U<$t;U++){const ht=b[U];Nt(ht,ft),ft+=ht.length}i.addGroup(et,s.length/3-et,1)}function Nt(et,ft){let U=et.length;for(;--U>=0;){const $t=U;let ht=U-1;ht<0&&(ht=et.length-1);for(let kt=0,bt=d+g*2;kt<bt;kt++){const Zt=F*kt,xt=F*(kt+1),C=ft+$t+Zt,A=ft+ht+Zt,X=ft+ht+xt,J=ft+$t+xt;jt(C,A,X,J)}}}function wt(et,ft,U){l.push(et),l.push(ft),l.push(U)}function Yt(et,ft,U){te(et),te(ft),te(U);const $t=s.length/3,ht=x.generateTopUV(i,s,$t-3,$t-2,$t-1);ye(ht[0]),ye(ht[1]),ye(ht[2])}function jt(et,ft,U,$t){te(et),te(ft),te($t),te(ft),te(U),te($t);const ht=s.length/3,kt=x.generateSideWallUV(i,s,ht-6,ht-3,ht-2,ht-1);ye(kt[0]),ye(kt[1]),ye(kt[3]),ye(kt[1]),ye(kt[2]),ye(kt[3])}function te(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function ye(et){o.push(et.x),o.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return AM(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fd[s.type]().fromJSON(s)),new ta(i,t.options)}}const TM={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new vt(o,r),new vt(a,l),new vt(c,d)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],d=t[i*3+1],h=t[i*3+2],f=t[s*3],p=t[s*3+1],_=t[s*3+2],m=t[o*3],g=t[o*3+1],u=t[o*3+2];return Math.abs(a-d)<Math.abs(r-c)?[new vt(r,1-l),new vt(c,1-h),new vt(f,1-_),new vt(m,1-u)]:[new vt(a,1-l),new vt(d,1-h),new vt(p,1-_),new vt(g,1-u)]}};function AM(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Dh extends xn{constructor(t=new Zl([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(o,3)),this.setAttribute("uv",new Ee(r,2));function c(d){const h=s.length/3,f=d.extractPoints(e);let p=f.shape;const _=f.holes;Rs.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,u=_.length;g<u;g++){const x=_[g];Rs.isClockWise(x)===!0&&(_[g]=x.reverse())}const m=Rs.triangulateShape(p,_);for(let g=0,u=_.length;g<u;g++){const x=_[g];p=p.concat(x)}for(let g=0,u=p.length;g<u;g++){const x=p[g];s.push(x.x,x.y,0),o.push(0,0,1),r.push(x.x,x.y)}for(let g=0,u=m.length;g<u;g++){const x=m[g],w=x[0]+h,v=x[1]+h,E=x[2]+h;i.push(w,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return RM(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new Dh(i,t.curveSegments)}}function RM(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Go extends xn{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const d=[],h=new O,f=new O,p=[],_=[],m=[],g=[];for(let u=0;u<=i;u++){const x=[],w=u/i;let v=0;u===0&&r===0?v=.5/e:u===i&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const R=E/e;h.x=-t*Math.cos(s+R*o)*Math.sin(r+w*a),h.y=t*Math.cos(r+w*a),h.z=t*Math.sin(s+R*o)*Math.sin(r+w*a),_.push(h.x,h.y,h.z),f.copy(h).normalize(),m.push(f.x,f.y,f.z),g.push(R+v,1-w),x.push(c++)}d.push(x)}for(let u=0;u<i;u++)for(let x=0;x<e;x++){const w=d[u][x+1],v=d[u][x],E=d[u+1][x],R=d[u+1][x+1];(u!==0||r>0)&&p.push(w,v,R),(u!==i-1||l<Math.PI)&&p.push(v,E,R)}this.setIndex(p),this.setAttribute("position",new Ee(_,3)),this.setAttribute("normal",new Ee(m,3)),this.setAttribute("uv",new Ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Uh extends xn{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],l=[],c=[],d=new O,h=new O,f=new O;for(let p=0;p<=i;p++)for(let _=0;_<=s;_++){const m=_/s*o,g=p/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(m),h.y=(t+e*Math.cos(g))*Math.sin(m),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),d.x=t*Math.cos(m),d.y=t*Math.sin(m),f.subVectors(h,d).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let _=1;_<=s;_++){const m=(s+1)*p+_-1,g=(s+1)*(p-1)+_-1,u=(s+1)*(p-1)+_,x=(s+1)*p+_;r.push(m,g,x),r.push(g,u,x)}this.setIndex(r),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ne extends wa{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hp,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fm extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class IM extends fm{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Oc=new fe,gf=new O,_f=new O;class CM{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rh,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),_f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_f),e.updateMatrixWorld(),Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class LM extends CM{constructor(){super(new tm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pm extends fm{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new LM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const vf=new fe;class PM{constructor(t,e,i=0,s=1/0){this.ray=new Th(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ah,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vf),this}intersectObject(t,e=!0,i=[]){return Hd(t,this,i,e),i.sort(xf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Hd(t[s],this,i,e);return i.sort(xf),i}}function xf(n,t){return n.distance-t.distance}function Hd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Hd(o[r],t,e,!0)}}class wf{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(gn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class DM extends _o{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vh);const yf={type:"change"},Nh={type:"start"},mm={type:"end"},ja=new Th,Mf=new pi,UM=Math.cos(70*D0.DEG2RAD),rn=new O,Pn=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fc=1e-6;class NM extends DM{constructor(t,e=null){super(t,e),this.state=ke.NONE,this.enabled=!0,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:jo.ROTATE,MIDDLE:jo.DOLLY,RIGHT:jo.PAN},this.touches={ONE:Bo.ROTATE,TWO:Bo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new co,this._lastTargetPosition=new O,this._quat=new co().setFromUnitVectors(t.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wf,this._sphericalDelta=new wf,this._scale=1,this._panOffset=new O,this._rotateStart=new vt,this._rotateEnd=new vt,this._rotateDelta=new vt,this._panStart=new vt,this._panEnd=new vt,this._panDelta=new vt,this._dollyStart=new vt,this._dollyEnd=new vt,this._dollyDelta=new vt,this._dollyDirection=new O,this._mouse=new vt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=OM.bind(this),this._onPointerDown=kM.bind(this),this._onPointerUp=FM.bind(this),this._onContextMenu=WM.bind(this),this._onMouseWheel=$M.bind(this),this._onKeyDown=HM.bind(this),this._onTouchStart=GM.bind(this),this._onTouchMove=VM.bind(this),this._onMouseDown=BM.bind(this),this._onMouseMove=zM.bind(this),this._interceptControlDown=XM.bind(this),this._interceptControlUp=qM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yf),this.update(),this.state=ke.NONE}update(t=null){const e=this.object.position;rn.copy(e).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Pn:i>Math.PI&&(i-=Pn),s<-Math.PI?s+=Pn:s>Math.PI&&(s-=Pn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=rn.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ja.origin.copy(this.object.position),ja.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ja.direction))<UM?this.object.lookAt(this.target):(Mf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ja.intersectPlane(Mf,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Fc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fc||this._lastTargetPosition.distanceToSquared(this.target)>Fc?(this.dispatchEvent(yf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Pn/60*this.autoRotateSpeed*t:Pn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){rn.setFromMatrixColumn(e,0),rn.multiplyScalar(-t),this._panOffset.add(rn)}_panUp(t,e){this.screenSpacePanning===!0?rn.setFromMatrixColumn(e,1):(rn.setFromMatrixColumn(e,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(t),this._panOffset.add(rn)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;rn.copy(s).sub(this.target);let o=rn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,r=i.width,a=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new vt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function kM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function OM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function FM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mm),this.state=ke.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function BM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case jo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ke.DOLLY;break;case jo.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ke.ROTATE}break;case jo.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Nh)}function zM(n){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function $M(n){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(n.preventDefault(),this.dispatchEvent(Nh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(mm))}function HM(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function GM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Bo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ke.TOUCH_ROTATE;break;case Bo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case Bo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ke.TOUCH_DOLLY_PAN;break;case Bo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Nh)}function VM(n){switch(this._trackPointer(n),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ke.NONE}}function WM(n){this.enabled!==!1&&n.preventDefault()}function XM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class YM extends pn{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new vt(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}}const Oo=new O,bf=new fe,Sf=new fe,Ef=new O,Tf=new O;class jM{constructor(t={}){const e=this;let i,s,o,r;const a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(_,m){_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),m.parent===null&&m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),bf.copy(m.matrixWorldInverse),Sf.multiplyMatrices(m.projectionMatrix,bf),d(_,_,m),p(_)},this.setSize=function(_,m){i=_,s=m,o=i/2,r=s/2,l.style.width=_+"px",l.style.height=m+"px"};function c(_){_.isCSS2DObject&&(_.element.style.display="none");for(let m=0,g=_.children.length;m<g;m++)c(_.children[m])}function d(_,m,g){if(_.visible===!1){c(_);return}if(_.isCSS2DObject){Oo.setFromMatrixPosition(_.matrixWorld),Oo.applyMatrix4(Sf);const u=Oo.z>=-1&&Oo.z<=1&&_.layers.test(g.layers)===!0,x=_.element;x.style.display=u===!0?"":"none",u===!0&&(_.onBeforeRender(e,m,g),x.style.transform="translate("+-100*_.center.x+"%,"+-100*_.center.y+"%)translate("+(Oo.x*o+o)+"px,"+(-Oo.y*r+r)+"px)",x.parentNode!==l&&l.appendChild(x),_.onAfterRender(e,m,g));const w={distanceToCameraSquared:h(g,_)};a.objects.set(_,w)}for(let u=0,x=_.children.length;u<x;u++)d(_.children[u],m,g)}function h(_,m){return Ef.setFromMatrixPosition(_.matrixWorld),Tf.setFromMatrixPosition(m.matrixWorld),Ef.distanceToSquared(Tf)}function f(_){const m=[];return _.traverseVisible(function(g){g.isCSS2DObject&&m.push(g)}),m}function p(_){const m=f(_).sort(function(u,x){if(u.renderOrder!==x.renderOrder)return x.renderOrder-u.renderOrder;const w=a.objects.get(u).distanceToCameraSquared,v=a.objects.get(x).distanceToCameraSquared;return w-v}),g=m.length;for(let u=0,x=m.length;u<x;u++)m[u].element.style.zIndex=g-u}}}const nn=1/25.4,on=n=>Math.round(n*100)/100,la=150*nn,Qo=["Hartwell","Foxton","Kilworth","Brampton","Harrington"],Ci={loglap:{label:"22mm Loglap",note:"Horizontal boards, hand painted",record:"22mm Loglap",colours:"paint"},heavy:{label:"15mm Heavy Duty",note:"Vertical boards, hand painted",record:"Heavy Duty T&G",colours:"paint"},cedar:{label:"Cedar",note:"Vertical boards, UV clear coat",record:"Western Red Cedar",colours:null},composite:{label:"Composite",note:"Vertical boards, colour through",record:"Composite",colours:"composite"}},Li={essential:{label:"Essential",laminate:!1,includes:n=>["Fully insulated walls, roof and floor","EPDM rubber roof",...n==="composite"?[]:[n==="cedar"?"UV protective clear coat applied":"Hand painted finish"],"Timber lined inside"]},plus:{label:"Plus",laminate:!0,includes:()=>["Everything in Essential","Wall mounted electrical package","Laminate flooring"]},ultimate:{label:"Ultimate",laminate:!0,includes:()=>["Everything in Essential","Spotlight electrical package","Laminate flooring","Plasterboard internals, decorated, with skirting and architrave"]}},Tl={"Portland Oak":10192751,"Terra Oak":9799023,"Everest Oak":11370578,"Nordic Oak":12434098},Gd={Stone:"#7d858c",Granite:"#3e4247",Oak:"#857d73","Silver Birch":"#c4b8ac",Walnut:"#8a6236"},ca={Anthracite:"#343642","Battleship Grey":"#44555f",Black:"#1a1a1b","Forest Green":"#4b5b51","French Grey":"#bcc1a1",Gardenia:"#fff9e3","Light Grey":"#a9b0b8","Sage Green":"#90a39a"},Al={model:"Hartwell",length:14,depth:8,clad:"loglap",colour:"Anthracite",pack:"essential",floor:"Portland Oak",base:!1,metres:!1},Rl={Hartwell:[14,8],Foxton:[12,8],Kilworth:[12,8],Brampton:[8,8],Harrington:[8,8]},Il={full:"Fully glazed",half:"Half glazed",solid:"Solid"},tr=n=>n.glass??"full",Vd=1930,Bc=(n,t,e={})=>({kind:"door",type:t>1e3?"upvc_french_door":"upvc_door",label:n,widthIn:on(t*nn),heightIn:on(Vd*nn),fromLeftIn:0,hinges:"R",...e}),Ka=(n,t,e,i={})=>({kind:"window",type:"upvc_window",label:n,widthIn:on(t*nn),heightIn:on(e*nn),fromLeftIn:0,opening:!1,hinges:"R",...i}),un={win1000:{label:"Full height window",size:"1000 × 1930mm",from:"Hartwell and Kilworth",make:()=>Ka("Full height window",1e3,Vd)},win600:{label:"Slim opening window",size:"600 × 1930mm",from:"Foxton",make:()=>Ka("Slim opening window",600,Vd,{opening:!0})},winLeaded:{label:"Leaded window",size:"1200 × 1000mm",from:"Harrington",make:()=>Ka("Leaded window",1200,1e3,{opening:!0,casement:!0,leaded:!0,sillIn:on(930*nn)})},corner:{label:"Corner window",size:"1200 + 600mm",from:"Brampton",make:()=>Ka("Corner window",1200,1e3,{opening:!0,sillIn:on(930*nn),lightIn:on(620*nn)})},doorDouble:{label:"Double doors",size:"1500 × 1930mm",from:"Hartwell, Foxton and Kilworth",make:()=>Bc("Double doors",1500)},doorLeaded:{label:"Leaded double doors",size:"1500 × 1930mm",from:"Harrington",make:()=>Bc("Leaded double doors",1500,{leaded:!0,glass:"half"})},doorSingle:{label:"Single door",size:"762 × 1930mm",from:"Brampton",make:()=>Bc("Single door",762)}};function kh(n,t,e){const i=n.walls.front.frameLengthIn,s=n.walls[t].frameLengthIn,o=t==="right",r={...un.corner.make(),corner:o?"R":"L",id:e},a={...un.corner.make(),widthIn:on(600*nn),opening:!1,corner:o?"L":"R",id:e};delete a.lightIn,r.fromLeftIn=o?on(i-r.widthIn):0,a.fromLeftIn=o?0:on(s-a.widthIn),n.walls.front.openings.push(r),n.walls[t].openings.push(a)}function gm(n){const t=n.length*12,e=n.depth*12,i=h=>({frameLengthIn:on(h),openings:[]}),s=n.model==="Harrington",o=n.model==="Foxton"?{front:24,back:4,left:0,right:0}:s?{front:24,back:1,left:4,right:4}:{front:6,back:4,left:6,right:6},r={roof:s?"apex":"pent",eavesMm:2019,ridgeMm:s?2310:2223,covering:"EPDM rubber",studio:{model:n.model,overhangIn:o},walls:{front:i(t),back:i(t),left:i(e),right:i(e)}},a=(h,f,p,_)=>{f.fromLeftIn=on(p-f.widthIn/2),f.id=_,r.walls[h].openings.push(f)},l=la,c=1e3*nn,d=1500*nn;if(n.model==="Hartwell"||n.model==="Foxton"){const h=n.model==="Foxton"?"win600":"win1000",f=(t-d)/2;a("front",un[h].make(),f/2,"s1"),a("front",un.doorDouble.make(),t/2,"s0"),a("front",un[h].make(),t-f/2,"s2")}else if(n.model==="Kilworth"){const h=t-l-c/2;a("front",un.doorDouble.make(),Math.min(t/2,h-c/2-l-d/2),"s0"),a("front",un.win1000.make(),h,"s1"),a("right",un.win1000.make(),l+c/2,"s2")}else if(n.model==="Brampton"){const h=un.doorSingle.make();h.hinges="L",a("front",h,l+h.widthIn/2,"s0"),kh(r,"right","s1")}else a("front",un.doorLeaded.make(),t/2,"s0"),a("left",un.winLeaded.make(),e/2,"s1");return _m(r,n)}function _m(n,t){const e=n.studio,i=Ci[t.clad];return n.cladding=i.record,n.treatment=i.colours?t.colour:"UV protective clear coat",e.boards=t.clad==="loglap"?"horizontal":"vertical",e.pack=t.pack,e.floor=Li[t.pack].laminate?t.floor:"Timber boards",e.groundScrews=t.base,e.units=t.metres?"m":"ft",e.soldFt=[t.length,t.depth],n}function vm(n,t=Object.keys(ca),e=Object.keys(Gd)){const i=Ci[n.clad].colours==="paint"?t:Ci[n.clad].colours?e:[];i.length&&!i.includes(n.colour)&&(n.colour=i[0])}function Us(n){var o;const t=JSON.parse(JSON.stringify(n)),e={L:"R",R:"L"},i=r=>r==="left"?"right":r==="right"?"left":r,s=r=>({frameLengthIn:t.walls[r].frameLengthIn,openings:t.walls[r].openings.map(a=>({...a,fromLeftIn:on(t.walls[r].frameLengthIn-a.fromLeftIn-a.widthIn),hinges:e[a.hinges??""]??a.hinges,...a.corner?{corner:e[a.corner]}:{}}))});return t.walls={front:s("front"),back:s("back"),left:s("right"),right:s("left")},(o=t.studio)!=null&&o.outside&&(t.studio.outside=t.studio.outside.map(r=>({...r,wall:i(r.wall),atIn:on(t.walls[i(r.wall)].frameLengthIn-r.atIn)}))),t}const Af=n=>{var t;return ie.map(e=>n.walls[e].openings.map(i=>`${i.label}@${Math.round(i.fromLeftIn*5)}`).sort().join()).join("|")+(((t=n.studio)==null?void 0:t.outside)??[]).map(e=>`${e.kind}${e.wall}${Math.round(e.atIn*5)}`).sort().join()},Rf=n=>Af(Us(n))!==Af(n),On=n=>({ok:!1,why:n}),uo={ok:!0},Fn={light:{label:"Up/down light",note:"Outside wall light",widthIn:90*nn,clear:50*nn,most:12},ac:{label:"Air conditioning",note:"Unit outside and unit inside",widthIn:900*nn,clear:la,most:1}},da={front:"front",back:"back",left:"left side",right:"right side"};function fo(n,t,e,i,s=la,o=!1){var d;const r=n.walls[t].frameLengthIn,a=[[-1,0],[r,r+1]];for(const h of n.walls[t].openings)h!==i&&a.push([h.fromLeftIn,h.fromLeftIn+h.widthIn]);if(o){for(const h of((d=n.studio)==null?void 0:d.outside)??[])if(h!==i&&h.wall===t){const f=Fn[h.kind].widthIn/2;a.push([h.atIn-f,h.atIn+f])}}a.sort((h,f)=>h[0]-f[0]);const l=[];let c=a[0][1];for(const[h,f]of a.slice(1)){const p=c+s,_=h-s-e;_>=p-.05&&l.push([p,Math.max(p,_)]),c=Math.max(c,f)}return l}const ha=(n,t)=>n.map(([e,i])=>Math.min(Math.max(t,e),i)).sort((e,i)=>Math.abs(e-t)-Math.abs(i-t))[0]??null,Cl=n=>{const t=[...n].sort((e,i)=>i[1]-i[0]-(e[1]-e[0]))[0];return t?(t[0]+t[1])/2:null},vo=(n,t)=>{for(const e of ie){const i=n.walls[e].openings.findIndex(s=>s.id===t);if(i>=0)return{wall:e,i,o:n.walls[e].openings[i]}}return null};function xm(n,t,e,i){var l,c;const s=(c=(l=n.studio)==null?void 0:l.outside)==null?void 0:c.find(d=>d.id===t);if(s){const d=Fn[s.kind],h=fo(n,e,d.widthIn,s,d.clear,!0),f=i===null?Cl(h):ha(h,i);return f===null?On("There's no room on that wall, so it stays where it is."):(s.wall=e,s.atIn=on(f+d.widthIn/2),uo)}const o=vo(n,t);if(!o)return On("That's no longer there.");if(o.o.corner)return On("A corner window stays on its corner.");const r=fo(n,e,o.o.widthIn,o.o),a=i===null?Cl(r):ha(r,i);return a===null?On("There's no room on that wall, so it stays where it is."):(n.walls[o.wall].openings.splice(o.i,1),o.o.fromLeftIn=on(a),n.walls[e].openings.push(o.o),fr(n),uo)}function fr(n){var t;for(const e of[...((t=n.studio)==null?void 0:t.outside)??[]]){const i=Fn[e.kind],s=ha(fo(n,e.wall,i.widthIn,e,i.clear,!0),e.atIn-i.widthIn/2);s!==null?e.atIn=on(s+i.widthIn/2):n.studio.outside.splice(n.studio.outside.indexOf(e),1)}}const Ll=(n,t)=>{if(ie.some(a=>n.walls[a].openings.some(l=>l.corner)))return!1;const e=n.walls.front.frameLengthIn,i=n.walls[t].frameLengthIn,s=1200*nn+la,o=600*nn+la,r=t==="right";return!n.walls.front.openings.some(a=>r?a.fromLeftIn+a.widthIn>e-s+.05:a.fromLeftIn<s-.05)&&!n.walls[t].openings.some(a=>r?a.fromLeftIn<o-.05:a.fromLeftIn+a.widthIn>i-o+.05)};function KM(n,t,e,i){var r;const s=["front","right","back","left"],o=s.map((a,l)=>s[(s.indexOf(e)+l)%4]);if(t==="light"||t==="ac"){const a=Fn[t],l=(r=n.studio).outside??(r.outside=[]);if(l.filter(c=>c.kind===t).length>=a.most)return On(t==="ac"?"Air conditioning is already on this design.":"That's as many lights as we can show. Tell us about any more when you ask for a quote.");for(const c of t==="ac"&&e==="front"?["back","left","right","front"]:o){const d=fo(n,c,a.widthIn,null,a.clear,!0);if(!d.length)continue;let h=null;if(t==="light")for(const f of n.walls[c].openings.filter(p=>p.kind==="door"))for(const p of[f.fromLeftIn+f.widthIn+500*nn,f.fromLeftIn-500*nn]){const _=ha(d,p-a.widthIn/2);h===null&&_!==null&&Math.abs(_+a.widthIn/2-p)<450*nn&&!l.some(m=>m.kind==="light"&&m.wall===c&&Math.abs(m.atIn-_)<700*nn)&&(h=_)}if(h??(h=Cl(d)),h!==null)return l.push({kind:t,wall:c,atIn:on(h+a.widthIn/2),id:i}),{ok:!0,wall:c}}return On("There's no clear wall left for that. Move or take something off first.")}if(t==="corner"){const a=["right","left"].filter(l=>Ll(n,l)).sort((l,c)=>e==="left"?l==="left"?-1:1:l==="right"?-1:c==="right"?1:0)[0];return a?(kh(n,a,i),fr(n),{ok:!0,wall:"front"}):On("A corner window needs a clear front corner, and a studio can have one. Move or take something off first.")}for(const a of o){const l=un[t].make(),c=Cl(fo(n,a,l.widthIn,null));if(c!==null)return l.fromLeftIn=on(c),l.id=i,n.walls[a].openings.push(l),fr(n),{ok:!0,wall:a}}return On("There's no clear wall left for that. Move or take something off first.")}const ZM=(n,t)=>t==="corner"?Ll(n,"left")||Ll(n,"right"):ie.some(e=>fo(n,e,un[t].make().widthIn,null).length);function JM(n,t){var s,o;const e=((o=(s=n.studio)==null?void 0:s.outside)==null?void 0:o.findIndex(r=>r.id===t))??-1;if(e>=0)return n.studio.outside.splice(e,1),uo;const i=vo(n,t);if(!i)return On("That's no longer there.");if(i.o.kind==="door"&&ie.reduce((r,a)=>r+n.walls[a].openings.filter(l=>l.kind==="door").length,0)<2)return On("A studio needs at least one door, so this one stays.");for(const r of ie)n.walls[r].openings=n.walls[r].openings.filter(a=>a.id!==t);return uo}function QM(n,t,e){const i=vo(t,e);if(!i)return On("That's no longer there.");if(i.o.corner){const o=["left","right"].find(r=>t.walls[r].openings.some(a=>a.corner));return Ll(n,o)?(kh(n,o,e),fr(n),uo):On("That corner isn't clear. Move or take something off first.")}const s=ha(fo(n,i.wall,i.o.widthIn,null),i.o.fromLeftIn);return s===null?On("There's no room to put that back. Move or take something off first."):(n.walls[i.wall].openings.push({...i.o,fromLeftIn:on(s)}),fr(n),uo)}function t1(n,t,e){const i=vo(n,t);return!i||i.o.kind!=="door"?On("That's not a door."):(i.o.glass=e,uo)}const wm=n=>new Map(ie.flatMap(t=>n.walls[t].openings.map(e=>[e.id,{wall:t,o:e}])).reverse()),es=n=>ie.flatMap(t=>[...n.walls[t].openings].sort((e,i)=>e.fromLeftIn-i.fromLeftIn).map(e=>({wall:t,o:e,id:e.id}))).filter((t,e,i)=>i.findIndex(s=>s.id===t.id)===e),Oh=(n,t)=>es(n).filter(e=>!wm(t).has(e.id));function e1(n,t){var s;const e=wm(n),i=[];for(const o of es(t)){const r=e.get(o.id);r?!!r.o.opening!=!!o.o.opening&&i.push(`${o.o.opening?"Opening":"Fixed"} window`):i.push(`${o.o.label} added`)}for(const o of Oh(n,t))i.push(`${o.o.label} taken out`);for(const o of((s=t.studio)==null?void 0:s.outside)??[])i.push(Fn[o.kind].label);return i}const n1=n=>Mm(ym(n)),ym=n=>{try{return JSON.parse(decodeURIComponent(escape(atob(n.slice(0,12e3).replace(/-/g,"+").replace(/_/g,"/")))))}catch{return null}};function Mm(n){if(!n||typeof n!="object"||!(+n.l>0)||!(+n.d>0))return null;const t=String(n.c??""),e=/cedar/i.test(t)?"cedar":/composite/i.test(t)?"composite":/heavy|15/i.test(t)?"heavy":"loglap";return{length:+n.l,depth:+n.d,clad:e,colour:typeof n.col=="string"?n.col.slice(0,30):Al.colour,pack:/plus/i.test(n.p)?"plus":/ultimate/i.test(n.p)?"ultimate":"essential",floor:typeof n.f=="string"?n.f:Al.floor,base:Array.isArray(n.a)&&n.a.some(i=>/ground\s*screw/i.test(String(i))),metres:n.u==="m"}}const If=9,i1=.02;function s1(n,t,e,i,s,o){const r=[],a=[],l=[],c=Math.max(...t.flatMap(f=>[f.h0,f.h1])),d=(f,p,_)=>{const m=i/2,g=Math.max(-1,Math.min(1,(p-_*i-m)/m)),u=Math.sqrt(Math.max(0,1-g*g));r.push(f,p,i1+s*u);const x=g*.8/m,w=Math.max(.35,u)/s,v=Math.hypot(x,w);a.push(0,x/v,w/v),l.push((f+_*17.3)/o.w,p/o.h)};for(let f=0;f*i<c;f++){const p=f*i,_=p+i,m=[p,_,...e.flatMap(u=>[u.v0,u.v1]).filter(u=>u>p+.01&&u<_-.01)].sort((u,x)=>u-x),g=Array.from({length:If+1},(u,x)=>p+i/2*(1-Math.cos(Math.PI*x/If)));for(let u=0;u<m.length-1;u++){const x=m[u],w=m[u+1],v=(x+w)/2,E=[x,...g.filter(y=>y>x+.01&&y<w-.01),w],R=e.filter(y=>v>y.v0&&v<y.v1).sort((y,M)=>y.u0-M.u0),T=[];let I=0;for(const y of R)y.u0>I&&T.push([I,y.u0]),I=Math.max(I,y.u1);I<n&&T.push([I,n]);for(const[y,M]of T)for(const b of t){const P=Math.max(y,b.u0),N=Math.min(M,b.u1);if(N-P<.01)continue;const B=(b.h1-b.h0)/(b.u1-b.u0),D=q=>b.h0+B*(q-b.u0),F=[P,N,...B?E.map(q=>b.u0+(q-b.h0)/B).filter(q=>q>P+.01&&q<N-.01):[]].sort((q,W)=>q-W);for(let q=0;q<F.length-1;q++){const W=F[q],dt=F[q+1],At=D(W),Mt=D(dt);for(let Vt=0;Vt<E.length-1;Vt++){const de=Math.min(E[Vt],At),K=Math.min(E[Vt+1],At),mt=Math.min(E[Vt],Mt),Nt=Math.min(E[Vt+1],Mt);K-de<1e-4&&Nt-mt<1e-4||(d(W,de,f),d(dt,mt,f),d(dt,Nt,f),d(W,de,f),d(dt,Nt,f),d(W,K,f))}}}}}const h=new xn;return h.setAttribute("position",new Ee(r,3)),h.setAttribute("normal",new Ee(a,3)),h.setAttribute("uv",new Ee(l,2)),h}function zc(n,t){const e=Math.max(2,Math.round((t-n)/22)+1);return Array.from({length:e},(i,s)=>n+(t-n)*s/(e-1))}const Wd=16,Xd=120,$c=5.625,Cf=96,fl=1.2;class Tn{constructor(t=1){this.seed=t,this.pos=[],this.nor=[],this.uv=[]}rnd(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}jog(){return{board:Math.floor(this.rnd()*Wd),at:this.rnd()*Xd,up:this.rnd()}}tri(t,e,i,s,o,r,a){this.pos.push(...t,...e,...i),this.nor.push(...s,...s,...s),this.uv.push(...o,...r,...a)}quad(t,e,i,s,o=!1,r=this.jog(),a=0){const l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],d=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]],h=Math.hypot(...d)||1,f=d.map(E=>E/h),p=E=>o?E[1]:E[0],_=E=>(o?E[0]:E[1]+a*E[0])+E[2],m=Math.min(_(t),_(e),_(i),_(s)),g=Math.max(_(t),_(e),_(i),_(s))-m,u=$c-.5,x=Math.max(1,g/u),w=r.board*$c+.25+r.up*Math.max(0,u-g/x),v=E=>[(p(E)/x+r.at)/Xd,(w+(_(E)-m)/x)/(Wd*$c)];this.tri(t,e,i,f,v(t),v(e),v(i)),this.tri(t,i,s,f,v(t),v(i),v(s))}board(t,e,i,s,o,r,a=!1){if(e-t<.01||s-i<.01)return;const l=this.jog();this.quad([t,i,r],[e,i,r],[e,s,r],[t,s,r],a,l),this.quad([t,i,o],[t,i,r],[t,s,r],[t,s,o],a,l),this.quad([e,i,r],[e,i,o],[e,s,o],[e,s,r],a,l),this.quad([t,s,r],[e,s,r],[e,s,o],[t,s,o],a,l),this.quad([t,i,o],[e,i,o],[e,i,r],[t,i,r],a,l)}slope(t,e,i,s,o,r,a){const l=o,c=[[t,i],[e,i],[e,s],[t,s]],d=[[t+l,i+l],[e-l,i+l],[e-l,s-l],[t+l,s-l]];for(let h=0;h<4;h++){const f=(h+1)%4;this.quad([...c[h],r],[...c[f],r],[...d[f],a],[...d[h],a],h%2===1)}}face(t,e,i,s,o,r=!1){this.quad([t,i,o],[e,i,o],[e,s,o],[t,s,o],r)}mitred(t,e,i,s,o,r,a,l,c,d){const h=[[t-o,i-a],[e+r,i-a],[e+r,s+l],[t-o,s+l]],f=[[t,i],[e,i],[e,s],[t,s]],p=[a,r,l,o];for(let _=0;_<4;_++){if(p[_]<.05)continue;const m=(_+1)%4,g=_%2===1;this.quad([...h[_],d],[...h[m],d],[...f[m],d],[...f[_],d],g),this.quad([...h[_],c],[...h[m],c],[...h[m],d],[...h[_],d],g),this.quad([...f[m],c],[...f[_],c],[...f[_],d],[...f[m],d],g)}}disc(t,e,i,s,o,r=12){for(let a=0;a<r;a++){const l=a/r*Math.PI*2,c=(a+1)/r*Math.PI*2,d=[t+i*Math.cos(l),e+i*Math.sin(l)],h=[t+i*Math.cos(c),e+i*Math.sin(c)];this.tri([t,e,o],[...d,o],[...h,o],[0,0,1],[0,0],[0,0],[0,0]),this.quad([...d,s],[...h,s],[...h,o],[...d,o])}}poly(t,e,i){for(let s=1;s<t.length-1;s++)this.tri([...t[0],i],[...t[s],i],[...t[s+1],i],[0,0,1],[0,0],[0,0],[0,0]);t.forEach((s,o)=>{const r=t[(o+1)%t.length];this.quad([...s,e],[...r,e],[...r,i],[...s,i])})}get empty(){return!this.pos.length}geometry(){const t=new xn;return t.setAttribute("position",new Ee(this.pos,3)),t.setAttribute("normal",new Ee(this.nor,3)),t.setAttribute("uv",new Ee(this.uv,2)),t}}const Hc=(n=1)=>({timber:new Tn(n),glass:new Tn,iron:new Tn,stud:new Tn,dark:new Tn}),o1={d_elkington:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"raised",hinges:["strap","strap","strap"],hingeAt:[.045,.225,.962]},d_welford:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.045,.225,.962]},d_kelmarsh:{stile:3.2,top:3.1,bottom:5.5,glassFrom:5.5,rows:5,cols:2,mid:0,panel:"none",hinges:["strap","butterfly","strap"],hingeAt:[.04,.47,.962]},d_dodd:{stile:3.4,top:3.1,bottom:5.3,glassFrom:33.5,rows:2,cols:2,mid:3.8,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.05,.445,.955]},d_stamford:{stile:3.4,top:3.1,bottom:5.3,glassFrom:30.5,rows:3,cols:2,mid:3.8,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.05,.4,.955]}},r1={w_elkington:{rows:1,cols:1},w_welford:{rows:1,cols:1},w_kelmarsh:{rows:3,cols:2},w_stamford:{rows:2,cols:2},w_dodd:{rows:2,cols:2}},ms=.85,ua=.32;function bm(n,t,e,i,s,o,r,a){const l=(e-t-ms*(r-1))/r,c=(s-i-ms*(o-1))/o,d=a-.62;for(let p=1;p<r;p++)n.timber.board(t+p*l+(p-1)*ms,t+p*(l+ms),i,s,d-.3,a-.06,!0);for(let p=1;p<o;p++)n.timber.board(t,e,i+p*c+(p-1)*ms,i+p*(c+ms),d-.3,a-.06);for(let p=0;p<r;p++)for(let _=0;_<o;_++){const m=t+p*(l+ms),g=i+_*(c+ms);n.timber.slope(m,m+l,g,g+c,r>1||o>1?.3:.5,a-(r>1||o>1?.06:0),d)}const h=d-.02,f=(p,_)=>[(p-t)/(e-t),(_-i)/(s-i)];n.glass.tri([t,i,h],[e,i,h],[e,s,h],[0,0,1],f(t,i),f(e,i),f(e,s)),n.glass.tri([t,i,h],[e,s,h],[t,s,h],[0,0,1],f(t,i),f(e,s),f(t,s))}function a1(n,t,e,i,s){const o=ua,r=n.iron,a=o-.02,l=o+.16,c=(f,p,_,m=l)=>r.board(Math.min(t+i*f,t+i*p),Math.max(t+i*f,t+i*p),e-_,e+_,a-.2,m);c(-1.05,-.12,1.2);for(const f of[-1,1])r.disc(t-i*.58,e+f*1.42,.42,a-.2,l),r.disc(t-i*.58,e+f*1.95,.24,a-.2,l);c(-.16,.16,1.05,l+.16),c(.1,1.5,.62);for(const f of[-1,1])r.disc(t+i*.7,e+f*.85,.46,a,l),r.disc(t+i*1.5,e+f*.62,.4,a,l);for(const[f,p]of[[-.58,.6],[-.58,-.6],[.75,.5],[.75,-.5]])n.stud.disc(t+i*f,e+p,.13,l,l+.07,8);if(!s)return;const d=9.2,h=[[t+i*1.4,e-.34],[t+i*d,e-.24],[t+i*d,e+.24],[t+i*1.4,e+.34]];r.poly(i>0?h:h.reverse(),a,l),r.disc(t+i*(d+.1),e+.42,.36,a,l),r.disc(t+i*(d+.1),e-.42,.36,a,l),r.disc(t+i*(d+.55),e,.34,a,l);for(const f of[2.6,6])n.stud.disc(t+i*f,e,.13,l,l+.07,8)}function qd(n,t,e,i){const s=n.iron,o=ua-.05,r=ua+.18;s.board(t-.52,t+.52,e-2.1,e+2.1,o,r);for(const l of[-1,1])s.disc(t,e+l*2.2,.74,o,r),s.disc(t-.55,e+l*2.75,.36,o,r),s.disc(t+.55,e+l*2.75,.36,o,r),s.poly(l>0?[[t-.4,e+2.8],[t+.4,e+2.8],[t,e+4]]:[[t+.4,e-2.8],[t-.4,e-2.8],[t,e-4]],o,r);s.disc(t,e+.55,.5,r,r+.9);const a=[[t-i*.3,e+.25],[t+i*2.2,e+.42],[t+i*3.5,e+.1],[t+i*3.7,e+.45],[t+i*2.3,e+.9],[t-i*.3,e+.85]];s.poly(i>0?a:a.reverse(),r+.75,r+1.1)}function l1(n,t,e,i,s,o){const r=n.timber,a=ua,l=-1.3,c=e+t.stile,d=i-t.stile,h=s+t.glassFrom,f=o-t.top;if(r.board(e,c,s,o,l,a,!0),r.board(d,i,s,o,l,a,!0),r.board(c,d,f,o,l,a-.015),r.board(c,d,s,s+t.bottom,l,a-.015),bm(n,c,d,h,f,t.rows,t.cols,a),t.panel==="none")return;const p=s+t.bottom,_=h-t.mid;if(r.board(c,d,_,h,l,a-.015),t.panel==="raised"){const m=a-.62;r.slope(c,d,p,_,.45,a-.015,m),r.slope(c+.45,d-.45,p+.45,_-.45,1.35,m,a-.12),r.face(c+1.8,d-1.8,p+1.8,_-1.8,a-.12)}else{const m=a-.5,g=Math.max(2,Math.round((d-c)/3.7)),u=(d-c)/g;n.dark.face(c,d,p,_,m-.25);for(let x=0;x<g;x++)r.board(c+x*u+.05,c+(x+1)*u-.05,p,_,m-.25,m,!0);r.slope(c,d,p,_,.32,a-.015,m+.02)}}function c1(n,t,e,i,s){const o=o1[t],r=e.u1-e.u0>36,a=s.left,l=s.right,c=.12;n.timber.board(e.u0-a,e.u0,e.v0-.5,e.v1+.9,-.7,.42,!0),n.timber.board(e.u1,e.u1+l,e.v0-.5,e.v1+.9,-.7,.42,!0),n.timber.board(e.u0,e.u1,e.v1,e.v1+.9,-.7,.42),n.timber.board(e.u0,e.u1,e.v0-.5,e.v0,-.9,.5),n.timber.board(e.u0-a,e.u1+l,e.v1+.9,e.v1+1.6,-.2,1);const d=(e.u0+e.u1)/2,h=e.v1-e.v0,f=r?[[e.u0+c,d-c/2,!0],[d+c/2,e.u1-c,!1]]:[[e.u0+c,e.u1-c,(i??"R")==="L"]];for(const[p,_,m]of f)l1(n,o,p,_,e.v0+c,e.v1-c),o.hinges.forEach((g,u)=>a1(n,m?p:_,e.v0+h*o.hingeAt[u],m?1:-1,g==="strap"));if(r)qd(n,f[1][0]+o.stile/2,e.v0+38.5,1);else{const p=f[0][2];qd(n,p?f[0][1]-o.stile/2:f[0][0]+o.stile/2,e.v0+38.5,p?-1:1)}}function d1(n,t,e,i,s,o=!1){const r=r1[t],a=n.timber,l=.14,c=1.85;a.mitred(e.u0,e.u1,e.v0,e.v1,s.left,s.right,1.5,1.5,-.7,.5),a.board(e.u0-s.left,e.u1+s.right,e.v0-1.5,e.v0-.75,.4,.95);const d=e.u0+l,h=e.u1-l,f=e.v0+l,p=e.v1-l-(i?.25:0),_=ua+(i?.12:0),m=-1;i&&!o&&n.dark.face(e.u0,e.u1,e.v1-.6,e.v1,m-.02);const g=[a.pos.length,n.glass.pos.length];if(a.board(d,d+c,f,p,m,_,!0),a.board(h-c,h,f,p,m,_,!0),a.board(d+c,h-c,p-c,p,m,_-.015),a.board(d+c,h-c,f,f+c,m,_-.015),bm(n,d+c,h-c,f+c,p-c,r.rows,r.cols,_),i&&o&&(Ei(a,g[0],p,14),Ei(n.glass,g[1],p,14)),i)for(const u of[.22,.78]){const x=d+(h-d)*u;n.stud.board(x-1.1,x+1.1,p-.05,p+.42,_-.3,_+.14)}}function Ei(n,t,e,i){const s=Math.tan(i*Math.PI/180);for(let o=t;o<n.pos.length;o+=3)n.pos[o+2]+=Math.max(0,e-n.pos[o+1])*s}function h1(n,t,e){const i=new Tn,s=t/3*2;i.pos=n.pos.splice(t),i.nor=n.nor.splice(t),i.uv=n.uv.splice(s);for(let o=0;o<i.pos.length;o+=3)i.pos[o]-=e;return i}function u1(n,t,e){const i=n.timber,s=-.5,o=.62;i.mitred(t.u0,t.u1,t.v0,t.v1,Math.min(.75,e.left),Math.min(.75,e.right),.9,.75,-.6,.2),i.mitred(t.u0+o,t.u1-o,t.v0+o,t.v1-o,o,o,o,o,-.6,.06),Pl(n,t.u0+o,t.u1-o,t.v0+o,t.v1-o,s)}function Pl(n,t,e,i,s,o){n.glass.tri([t,i,o],[e,i,o],[e,s,o],[0,0,1],[0,0],[1,0],[1,1]),n.glass.tri([t,i,o],[e,s,o],[t,s,o],[0,0,1],[0,0],[1,1],[0,1])}const f1=n=>n===3?1:n===4?2:0;function p1(n,t,e,i,s,o=!1){const r=n.timber,a=Math.min(1.1,s.left),l=Math.min(1.1,s.right),c=1.25,d=.34,h=1.7;r.mitred(t.u0+c,t.u1-c,t.v0+c,t.v1-c,c+a,c+l,c+.4,c+.4,-1,d),r.board(t.u0-a-.5,t.u1+l+.5,t.v0-1.1,t.v0-.25,-.5,1.25);const f=t.u0+c,p=t.u1-c,_=t.v0+c,m=t.v1-c,g=(p-f-h*(e-1))/e;for(let u=1;u<e;u++)r.board(f+u*g+(u-1)*h,f+u*(g+h),_,m,-1,d,!0);for(let u=0;u<e;u++){const x=f+u*(g+h),w=x+g;if(!i||u!==f1(e)){r.slope(x,w,_,m,.35,d,d-.55),Pl(n,x,w,_,m,d-.6);continue}const v=1.75,E=.75,R=x-E,T=w+E,I=_-E,y=m+E*.7,M=d+.75,b=M-.6,P=[r.pos.length,n.glass.pos.length];r.board(R,R+v,I,y,d,M,!0),r.board(T-v,T,I,y,d,M,!0),r.board(R+v,T-v,y-v,y,d,M-.015),r.board(R+v,T-v,I,I+v,d,M-.015),r.slope(R+v,T-v,I+v,y-v,.4,M,b),Pl(n,R+v,T-v,I+v,y-v,b-.02),o&&(Ei(r,P[0],y,16),Ei(n.glass,P[1],y,16));for(const N of[.22,.78]){const B=R+(T-R)*N;n.stud.board(B-1.1,B+1.1,y-.05,y+.4,M-.4,M+.08)}}}function m1(n,t,e,i,s,o){const r=n.stud,a=s>12?1.2:1,l=d=>t+i*d;r.board(Math.min(l(-.95),l(-.05)),Math.max(l(-.95),l(-.05)),e-2.1*a,e+2.1*a,o-.1,o+.14),r.board(Math.min(l(-.12),l(.3)),Math.max(l(-.12),l(.3)),e-.95*a,e+.95*a,o,o+.3);const c=[[l(.2),e-.95*a],[l(s-.3),e-.34],[l(s),e-.16],[l(s),e+.16],[l(s-.3),e+.34],[l(.2),e+.95*a]];r.poly(i>0?c:c.reverse(),o-.05,o+.13);for(const[d,h]of[[s*.96,0],[s*.52,0],[s*.2,.4],[s*.2,-.4],[-.5,1.4*a],[-.5,-1.4*a]])n.iron.disc(l(d),e+h,.13,o+.1,o+.17,7)}function g1(n,t,e,i,s,o){const r=n.stud,a=c=>t+i*c,l=(c,d,h,f,p)=>r.board(Math.min(a(c),a(d)),Math.max(a(c),a(d)),h,f,o-.1,p);l(-1.35,.15,e-1.9,e+1.9,o+.12);for(const c of[-1,1])r.disc(a(-.6),e+c*2.2,.75,o-.1,o+.12),r.disc(a(-.6),e+c*1.55,.55,o,o+.75),l(-1,-.2,e+c*1.55-.4,e+c*1.55+.4,o+.6);l(-1,1.2,e-.95,e+.95,o+.62),l(.2,s-.5,e-.95,e+.95,o+.26),r.disc(a(s-.5),e,.95,o-.05,o+.26);for(const c of[2.6,s*.36,s*.68,s-.9])n.iron.disc(a(c),e,c<3?.3:.16,o+.24,o+(c<3?.42:.3),8)}function _1(n,t,e,i){const s=n.timber,o=.22,r=.16,a=(t.u0+t.u1)/2,l=t.v1-t.v0,c=e.ironwork==="tee9"?3.6:4.4;n.dark.face(t.u0,t.u1,t.v0,t.v1,-.72);const d=e.pair?[[t.u0+r,a-r*.6,!0],[a+r*.6,t.u1-r,!1]]:[[t.u0+r,t.u1-r,e.hinges==="L"]],h=1.45,f=v=>v?s.board(t.u0-Math.min(h,i.left),t.u0,t.v0-.4,t.v1+.3,-.5,.24,!0):s.board(t.u1,t.u1+Math.min(h,i.right),t.v0-.4,t.v1+.3,-.5,.24,!0);for(const[v,E,R]of d){e.strips&&f(R);const T=e.stable?[[t.v0+r,t.v0+l*.52],[t.v0+l*.52+.3,t.v1-r]]:[[t.v0+r,t.v1-r]];for(const[b,P]of T)for(let N=0;N<E-v-.05;N+=c){const B=R?v+N:Math.max(v,E-N-c),D=R?Math.min(E,v+N+c):E-N;D-B>.3&&(s.board(B+.05,D-.05,b,P,-.6,o,!0),s.quad([B+.05,b,o],[B+.05,P,o],[B-.02,P,o-.12],[B-.02,b,o-.12],!0))}const I=R?v:E,y=R?1:-1,M=E-v;if(e.ironwork==="band")for(const b of[.06,.94])g1(n,I,t.v0+l*b,y,Math.min(22,M*.76),o);else for(const b of e.stable?[.1,.42,.62,.9]:[.13,.5,.88])m1(n,I,t.v0+l*b,y,Math.min(e.ironwork==="tee15"?14:9,M*.62),o)}const p=d[d.length-1],_=e.pair?a:p[2]?p[1]:p[0],m=e.pair?1:p[2]?-1:1;if(e.ironwork==="band"){qd(n,_+m*1.9,t.v0+38.5,m);return}const g=n.stud,u=o,x=(v,E,R,T,I)=>g.board(Math.min(_+m*v,_+m*E),Math.max(_+m*v,_+m*E),R,T,u-.1,I),w=t.v0+36;x(.7,3.4,w-.62,w+.62,u+.12),x(-1.3,.8,w-.5,w+.5,u+.2),x(-1.7,-.5,w-.95,w+.95,u+.1),g.disc(_-m*1.05,w,.32,u+.1,u+.7);for(const v of[.1,.9]){const E=t.v0+l*v;x(-1.5,.9,E-.34,E+.34,u+.24),g.disc(_-m*.9,E,.24,u+.2,u+.34,8)}}function Za(n,t,e,i,s){for(const o of e)n.timber.board(Math.min(t-i*.5,t+i*3.4),Math.max(t-i*.5,t+i*3.4),o-1.05,o+1.05,s-.1,s+.55),n.timber.disc(t+i*3.4,o,1.05,s-.1,s+.55,14),n.timber.board(t-.42,t+.42,o-1.6,o+1.6,s-.1,s+.95)}function gs(n,t,e,i,s,o){n.timber.slope(t,e,i,s,.6,o,o-.45),n.dark.mitred(t+.85,e-.85,i+.85,s-.85,.25,.25,.25,.25,o-.8,o-.44),Pl(n,t+.6,e-.6,i+.6,s-.6,o-.55)}function v1(n,t,e,i=!1){const s=[],o=n.timber,r=-.1,a=.5,l=1.25,c=t.v0+l,d=-2.8;o.board(t.u0-(e.corner==="L"?1.9:.5),t.u1+(e.corner==="R"?1.9:.5),t.v0,c,d,1.9);const h=(T,I,y,M,b)=>{if(!e.leaded)return s;const P=Math.max(2,Math.round((I-T)/6)),N=Math.max(2,Math.round((M-y)/6.6)),B=.13,D=b-.55,F=b-.44;for(let q=1;q<P;q++){const W=T+(I-T)*q/P;n.stud.board(W-B,W+B,y,M,D,F,!0)}for(let q=1;q<N;q++){const W=y+(M-y)*q/N;n.stud.board(T,I,W-B,W+B,D,F)}},f=e.door?1.3:2;o.mitred(t.u0+f,t.u1-f,c+f,t.v1-f,f,f,f,f,d,r);const p=(T,I,y,M,b,P=b)=>{const N=T+b,B=I-b;o.mitred(N,B,y+P,M-b,b,b,P,b,r-.6,a),gs(n,N,B,y+P,M-b,a),h(N+.9,B-.9,y+P+.9,M-b-.9,a)},_=(T,I,y,M,b,P)=>{const N=T+b,B=I-b,D=y+P,F=M-b,q=t.v0+36;o.mitred(N,B,D,F,b,b,P,b,r-.6,a);const W=(dt,At)=>{o.slope(N,B,dt,At,.6,a,a-.45);const Mt=N+.6,Vt=B-.6,de=Math.max(2,Math.round((Vt-Mt)/3.6));for(let K=0;K<de;K++)o.board(Mt+(Vt-Mt)*K/de+.07,Mt+(Vt-Mt)*(K+1)/de-.07,dt+.6,At-.6,r-.6,a-.45,!0);n.dark.board(Mt,Vt,dt+.6,At-.6,r-.7,a-.62)};if(e.glass==="solid")return W(D,F),s;o.board(N,B,q-1.9,q+1.9,r-.6,a),W(D,q-1.9),gs(n,N,B,q+1.9,F,a),h(N+.9,B-.9,q+2.8,F-.9,a)},m=(T,I,y,M,b,P)=>(e.glass&&e.glass!=="full"?_:p)(T,I,y,M,b,P),g=()=>[o,n.glass,n.dark,n.stud],u=()=>g().map(T=>T.pos.length),x=(T,I,y)=>{const[M,b,P,N]=g().map((B,D)=>h1(B,T[D],I));s.push({u:I,deg:y,timber:M,glass:b,dark:P,stud:N})},w=(T,I,y)=>{n.stud.board(T-.55,T+.55,I-5.6,I+3.4,a-.05,a+.35),n.stud.board(T-.4,T+.4,I-.4,I+.4,a+.3,a+1.5),n.stud.board(Math.min(T-y*.35,T+y*4.6),Math.max(T-y*.35,T+y*4.6),I-.38,I+.38,a+1.25,a+1.75)};if(e.door&&e.midrailIn){const T=c+1.1,I=t.v1-1.1,y=e.hinge??1,M=3.7,b=t.v0+e.midrailIn,P=t.u0+1.1,N=t.u1-1.1,B=u();return o.mitred(P+M,N-M,T+4.4,I-M,M,M,4.4,M,r-.6,a),o.board(P+M,N-M,b-1.9,b+1.9,r-.6,a),gs(n,P+M,N-M,b+1.9,I-M,a),o.slope(P+M,N-M,T+4.4,b-1.9,.6,a,a-.45),o.board(P+M+.6,N-M-.6,T+5,b-2.5,r-.6,a-.45),w(y>0?N-1.75:P+1.75,t.v0+41.5,-y),x(B,y>0?P:N,y*78),Za(n,y>0?t.u0+1:t.u1-1,[9.4,37.4,65.1].map(D=>t.v1-D),y,a-.2),s}if(e.corner){const I=e.corner==="R",y=I?t.u1:t.u0,M=I?t.u0+2:t.u0+4.7,b=I?t.u1-4.7:t.u1-2;if(o.board(I?y-4.7:y-.9,I?y+.9:y+4.7,c,t.v1,d,.9,!0),e.lightIn){const P=I?t.u0+e.lightIn:t.u1-e.lightIn;o.board(P-1.1,P+1.1,c+2,t.v1-2,d,r,!0),gs(n,I?P+1.1:M,I?b:P-1.1,c+2,t.v1-2,r),p(I?t.u0+1:P-.4,I?P+.4:t.u1-1,c+1,t.v1-1,2.7)}else gs(n,M,b,c+2,t.v1-2,r);return s}if(e.casement){const T=(t.u0+t.u1)/2;return o.board(T-1.3,T+1.3,c+f,t.v1-f,d,r),p(t.u0+1,T-.5,c+1,t.v1-1,2.7),p(T+.5,t.u1-1,c+1,t.v1-1,2.7),s}if(e.topHung){const T=[o.pos.length,n.glass.pos.length,n.dark.pos.length],I=t.v1-1;return p(t.u0+1,t.u1-1,c+1,I,2.7),i&&(Ei(o,T[0],I,14),Ei(n.glass,T[1],I,14),Ei(n.dark,T[2],I,14)),s}if(e.door){const T=(t.u0+t.u1)/2,I=c+1.1,y=t.v1-1.1,M=[9.4,37.4,65.1].map(b=>t.v1-b).filter(b=>b>c+4);if(t.u1-t.u0<45){const b=e.hinge??1,P=u();return m(t.u0+1.1,t.u1-1.1,I,y,3.7,4.4),w(b>0?t.u1-2.85:t.u0+2.85,t.v0+41.5,-b),x(P,b>0?t.u0+1.1:t.u1-1.1,b*78),Za(n,b>0?t.u0+1:t.u1-1,M,b,a-.2),s}for(const b of[-1,1]){const P=u();m(b<0?t.u0+1.1:T+.06,b<0?T-.06:t.u1-1.1,I,y,3.7,4.4),w(T+b*1.75,t.v0+41.5,b),x(P,b<0?t.u0+1.1:t.u1-1.1,-b*78)}return Za(n,t.u0+1,M,1,a-.2),Za(n,t.u1-1,M,-1,a-.2),s}const v=e.opening||e.transomIn?t.v0+(e.transomIn??(t.v1-t.v0)/2):null;if(v===null)return gs(n,t.u0+f,t.u1-f,c+f,t.v1-f,r),s;if(o.board(t.u0+f,t.u1-f,v-1.2,v+1.2,d,r),gs(n,t.u0+f,t.u1-f,c+f,v-1.2,r),!e.opening)return gs(n,t.u0+f,t.u1-f,v+1.2,t.v1-f,r),s;const E=[o.pos.length,n.glass.pos.length,n.dark.pos.length],R=t.v1-.9;return p(t.u0+1,t.u1-1,v-.2,R,3.2),i&&(Ei(o,E[0],R,14),Ei(n.glass,E[1],R,14),Ei(n.dark,E[2],R,14)),s}const x1=""+new URL("timber-D3LakhHl.webp",import.meta.url).href;let to=null;const w1=new Promise(n=>{if(typeof Image>"u")return n();const t=new Image;t.onload=()=>{to=t,n()},t.onerror=()=>n(),t.src=x1}),y1=2.6,Ja=.8,M1={front:["left","right"],back:["right","left"],left:["back","front"],right:["front","back"]},Lf={front:"back",back:"front",left:"right",right:"left"};function Fh(n){if(!n.potting)return null;const t=Oe(n)?"front":"left",e=c=>n.walls[c].openings.filter(d=>d.kind==="window").length,i=e(Lf[t])>e(t)?Lf[t]:t;if(n.walls[i].openings.some(c=>c.kind==="door"))return null;const[s,o]=M1[i],r=[{w:s,near:c=>n.walls[s].frameLengthIn-c.fromLeftIn-c.widthIn},{w:o,near:c=>c.fromLeftIn}];let a=0,l=n.walls[s].frameLengthIn*.6;for(const c of r)for(const d of n.walls[c.w].openings){const h=c.near(d);d.kind==="door"?l=Math.min(l,h-1):h<8&&(a=Math.max(a,h+d.widthIn))}return a=Math.min(a||20.5,l),a>=9?{wall:i,depth:a}:null}const Bh=1/25.4,Wr=95*Bh,Ws=45*Bh,bs=2.6,Pf=32,Sm=n=>{var t;return!!((t=n.studio)!=null&&t.groundScrews||n.groundScrews)},b1=n=>n-Wr-bs,Df=n=>{const t=Math.round(n/12*4)/4*.3048;return Math.max(Math.ceil((t-.05)/1.5),Math.floor(t))+1};let Ur=null;function S1(){if(Ur||typeof document>"u")return Ur;const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,8,32,32,32);return e.addColorStop(0,"rgba(74,62,48,0.9)"),e.addColorStop(.55,"rgba(96,82,64,0.55)"),e.addColorStop(1,"rgba(120,106,86,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ur=new ri(n),Ur.colorSpace=$e,Ur}function E1(n){const t=[],e=[],i=[],o=-bs-Pf,r=o+13,a=new oe(10988200),l=new oe(13619144),c=new oe,d=(_,m)=>{for(const g of[0,1,2,0,2,3])t.push(..._[g]),e.push(...m[g]),n==="above"?i.push(.62,.65,.68):(c.copy(a).lerp(l,Math.min(1,Math.max(0,(-bs-_[g][1])/Pf))**1.3),i.push(c.r,c.g,c.b))},h=_=>_>r?1.45:Math.max(.12,1.45*(_-o)/(r-o)),f=(_,m,g,u,x=14)=>{for(let w=0;w<x;w++){const v=w/x*Math.PI*2,E=(w+1)/x*Math.PI*2,R=(I,y,M)=>[Math.cos(I)*y,M,Math.sin(I)*y],T=I=>[Math.cos(I),0,Math.sin(I)];d([R(E,g,_),R(v,g,_),R(v,u,m),R(E,u,m)],[T(E),T(v),T(v),T(E)])}};if(n==="above"){f(-bs-.4,-.3,1.45,1.45),f(-.45,0,3.1,3.1,20);const _=20;for(let m=0;m<_;m++){const g=m/_*Math.PI*2,u=(m+1)/_*Math.PI*2,x=[0,-1,0];d([[0,-.45,0],[Math.cos(g)*3.1,-.45,Math.sin(g)*3.1],[Math.cos(u)*3.1,-.45,Math.sin(u)*3.1],[0,-.45,0]],[x,x,x,x])}}else{f(r,-bs,1.45,1.45),f(o,r,.12,1.45);const _=-bs-9,m=o+1.5,g=7,u=20*g;for(let x=0;x<u;x++){const w=I=>{const y=_+(m-_)*I/u,M=I/20*Math.PI*2,b=h(y),P=b+1.25*Math.min(1,(y-o)/7+.25);return[[Math.cos(M)*b*.9,y+.3,Math.sin(M)*b*.9],[Math.cos(M)*P,y,Math.sin(M)*P],[Math.cos(M)*b*.9,y-.3,Math.sin(M)*b*.9]]},v=w(x),E=w(x+1),R=[0,1,0],T=[0,-1,0];d([v[0],E[0],E[1],v[1]],[R,R,R,R]),d([v[1],E[1],E[2],v[2]],[T,T,T,T])}}const p=new xn;return p.setAttribute("position",new Ee(t,3)),p.setAttribute("normal",new Ee(e,3)),p.setAttribute("color",new Ee(i,3)),p}function T1(n,t,e,i,s,o,r){const a=new ne({color:9077848,roughness:.95}),l=s-Wr,c=s-Wr/2,d=(y,M,b,P,N,B,D)=>{const F=new Xt(new ve(y,M,b),D);return F.position.set(P,N,B),F.castShadow=F.receiveShadow=!0,n.add(F),F};for(const y of[-1,1])d(t,Wr,Ws,0,c,i+y*(e/2-Ws/2),a);const h=Math.max(1,Math.round((t-Ws)/24.5));for(let y=0;y<=h;y++)d(Ws,Wr,e-Ws*2,-t/2+Ws/2+(t-Ws)*y/h,c,i,a);const f=28*Bh,p=o-l+.15,_=y=>{const M=r();return M.repeat.set(y/40,.25),M.offset.set(y%7/7,.25*(Math.round(y)%4)),new ne({map:M,roughness:.92})},m=new ne({color:9732703,roughness:.95}),g=o-p/2,u=.1,x=_(t+f*2),w=_(e);for(const y of[-1,1])d(t+(f+u)*2,p,f,0,g,i+y*(e/2+u+f/2),[m,m,m,m,x,x]),d(f,p,e+u*2,y*(t/2+u+f/2),g,i,[w,w,m,m,m,m]);const v=Df(t),E=Df(e),R=v*E,T=[];for(let y=0;y<v;y++)for(let M=0;M<E;M++)T.push(new fe().makeTranslation(-t/2+1.6+(t-3.2)*y/(v-1),l,i-e/2+1.6+(e-3.2)*M/(E-1)));for(const y of["above","below"]){const M=new Zr(E1(y),new ne({vertexColors:!0,roughness:y==="above"?.45:.9,metalness:y==="above"?.35:0,side:mn}),R);T.forEach((b,P)=>M.setMatrixAt(P,b)),M.castShadow=y==="above",M.receiveShadow=y==="above",M.userData.screws=R,n.add(M)}const I=new Zr(new Kl(4.6,20).rotateX(-Math.PI/2),new ne({map:S1(),transparent:!0,depthWrite:!1,roughness:1}),R);return T.forEach((y,M)=>I.setMatrixAt(M,new fe().makeTranslation(0,-bs+.05,0).multiply(y))),n.add(I),l-bs}const Le=1/25.4,Nr=.75,A1=3,Uf=4,Em=1.5,We=1.2,Nf=68.5,kr=.5,bi=new O(0,1,0);function R1(){Dl.clear(),Ul.clear()}const I1=()=>[...[...Dl.values()].map(n=>n.tex),...Ul.values(),...Yd.values(),...[Xr,ys].filter(n=>!!n)],C1=[[/anthracite/i,4211535],[/battleship/i,5070701],[/black/i,2171172],[/forest/i,5465183],[/french/i,12370849],[/gardenia|cream/i,16775651],[/light grey|light gray/i,10596287],[/sage/i,8822941],[/green/i,5465183],[/grey|gray/i,9080207]],kf=[[/silver birch/i,12892332],[/walnut/i,9069110],[/granite/i,4080199],[/oak/i,8748403],[/stone/i,8226188]],L1=[[/silver birch/i,11049870],[/walnut/i,7294506],[/granite/i,3093303],[/oak/i,7235422],[/stone/i,6581363]],Of={Anthracite:3685954,White:15921645,Black:1513498},P1=11893066,Qa={Anthracite:2500651,White:15658214,Black:1382170},D1=14268810,U1=12748122;function N1(n){const t=n.treatment??"";if(oh(n)){for(const[e,i]of kf)if(e.test(`${t} ${n.cladding}`))return{colour:i,painted:!0};return{colour:kf[4][1],painted:!0}}for(const[e,i]of C1)if(e.test(t))return{colour:i,painted:!0};return Tm(n)?{colour:P1,painted:!1}:/golden|complete/i.test(t)?{colour:U1,painted:!1}:{colour:D1,painted:!1}}function k1(n){const t=rh(n).toLowerCase();return t.includes("green")?5661775:t.includes("epdm")?2500650:3882303}const Tm=n=>/cedar/i.test(n.cladding??"");function O1(n){const t=n.cladding??"";return oh(n)?"composite":Tm(n)?"cedar":/weather|feather/i.test(t)?"weatherboard":/super|loglap/i.test(t)?"loglap":/heavy/i.test(t)?"tg":"shiplap"}const Ql={shiplap:4.5,weatherboard:4.5,tg:4.5,loglap:4.5,composite:150*Le,cedar:3.5},_s=.5,Ff={weatherboard:[38,19],shiplap:[31,12],tg:[34,15],loglap:[62,22]};function Sr(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const po=n=>`#${n.getHexString()}`,Dl=new Map;function yi(n,t,e,i=!1){const s=[n,t,e,i].join("|");let o=Dl.get(s);o||Dl.set(s,o=z1(n,t,e,i));const r=o.tex.clone();return r.version++,{...o,tex:r}}function Am(n,t,e,i){const s=new oe(i),o=a=>Math.min(255,Math.round(a*255*fl)),r={r:0,g:0,b:0};s.getRGB(r,$e),n.globalCompositeOperation="multiply",n.fillStyle=`rgb(${o(r.r)},${o(r.g)},${o(r.b)})`,n.fillRect(0,0,t,e),n.globalCompositeOperation="source-over"}const Rm=`rgb(${Math.round(255/fl)},${Math.round(255/fl)},${Math.round(255/fl)})`,Im=n=>n==="cedar"?.85:1;function F1(n,t,e,i){const s=Wd,o=2048,r=77,a=s*r,l=document.createElement("canvas");l.width=o,l.height=a;const c=l.getContext("2d"),d=Sr(t.length*131+(i?991:0));c.fillStyle=Rm,c.fillRect(0,0,o,a),c.globalAlpha=Im(t);for(let f=0;f<s;f++){const p=(f*7+3)%s,_=Math.round(d()*o),m=d()>.5;c.save(),m?(c.translate(o,f*r),c.scale(-1,1)):c.translate(0,f*r);for(const g of[_-o,_])c.drawImage(to,0,p*Cf+(Cf-r)/2,o,r,g,0,o,r);c.restore()}if(c.globalAlpha=1,t==="cedar")for(let f=0;f<s;f++){const p=d();c.fillStyle=p>.5?`rgba(70,32,14,${(p-.5)*.55})`:`rgba(255,226,190,${(.5-p)*.34})`,c.fillRect(0,f*r,o,r)}Am(c,o,a,n);for(let f=0;f<s;f++)zh(c,t,e,f*r,r,o);const h=new ri(l);return h.wrapS=h.wrapT=oi,h.colorSpace=$e,h.anisotropy=8,i&&(h.rotation=Math.PI/2,h.center.set(0,0)),{tex:h,tileW:Xd,tileH:s*Ql[t]}}function zh(n,t,e,i,s,o){let r;if(t==="weatherboard")r=n.createLinearGradient(0,i,0,i+s),r.addColorStop(0,"rgba(0,0,0,0.38)"),r.addColorStop(.14,"rgba(0,0,0,0.16)"),r.addColorStop(.5,"rgba(0,0,0,0.02)"),r.addColorStop(.95,"rgba(255,255,255,0.12)"),r.addColorStop(1,"rgba(255,255,255,0.06)"),n.fillStyle=r,n.fillRect(0,i,o,s),n.fillStyle="rgba(0,0,0,0.5)",n.fillRect(0,i+s-3,o,3);else if(t==="shiplap"){const a=s*.2;r=n.createLinearGradient(0,i,0,i+a),r.addColorStop(0,"rgba(0,0,0,0.34)"),r.addColorStop(.55,"rgba(0,0,0,0.12)"),r.addColorStop(1,"rgba(255,255,255,0.07)"),n.fillStyle=r,n.fillRect(0,i,o,a),n.fillStyle="rgba(0,0,0,0.34)",n.fillRect(0,i+s-3,o,2),n.fillStyle="rgba(255,255,255,0.14)",n.fillRect(0,i+s-1,o,1)}else if(t==="loglap"){r=n.createLinearGradient(0,i,0,i+s);const a=[[0,.62],[.035,.4],[.1,.14],[.2,.02],[.8,.02],[.9,.12],[.965,.36],[1,.62]];for(const[l,c]of a)r.addColorStop(l,`rgba(0,0,0,${e?c*.72:c})`);n.fillStyle=r,n.fillRect(0,i,o,s)}else n.fillStyle="rgba(255,255,255,0.10)",n.fillRect(0,i+s-6,o,2),n.fillStyle="rgba(0,0,0,0.42)",n.fillRect(0,i+s-4,o,3),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,i+s-1,o,1),n.fillRect(0,i,o,2)}function B1(n,t,e){const r=document.createElement("canvas");r.width=16,r.height=8*77;const a=r.getContext("2d");a.fillStyle=po(new oe(n)),a.fillRect(0,0,16,8*77);for(let c=0;c<8;c++)zh(a,t,!0,c*77,77,16);const l=new ri(r);return l.wrapS=l.wrapT=oi,l.colorSpace=$e,l.anisotropy=8,e&&(l.rotation=Math.PI/2,l.center.set(0,0)),{tex:l,tileW:60,tileH:8*Ql[t]}}function z1(n,t,e,i){if(e&&t!=="composite")return B1(n,t,i);if(to&&t!=="composite")return F1(n,t,e,i);const s=10,o=1024,r=o/s,a=document.createElement("canvas");a.width=a.height=o;const l=a.getContext("2d"),c=Sr(n^(e?77:3)^(i?991:0)^t.length*131),d=new oe(n),h=e?.05:.11;for(let m=0;m<s;m++){const g=Math.round(m*r),u=1+(c()-.5)*(e?.05:t==="cedar"?.34:.14),x=(c()-.5)*(e?0:.035),w=d.clone().multiplyScalar(u);w.r=Math.min(1,w.r+x),w.b=Math.max(0,w.b-x),l.fillStyle=po(w),l.fillRect(0,g,o,r+1);for(let v=0;v<46;v++){const E=g+4+c()*(r-8),R=c()*o,T=160+c()*700,I=h*(.3+c()*.9);l.fillStyle=c()>.3?`rgba(60,36,14,${I})`:`rgba(255,244,220,${I*.8})`;const y=c()>.85?2:1;l.fillRect(R,E,T,y),R+T>o&&l.fillRect(R-o,E,T,y)}if(!e&&t!=="cedar"&&c()<.3){const v=40+c()*(o-80),E=g+r*(.3+c()*.4),R=5+c()*7,T=l.createRadialGradient(v,E,0,v,E,R*2.2);T.addColorStop(0,"rgba(70,40,15,0.55)"),T.addColorStop(.45,"rgba(80,48,20,0.25)"),T.addColorStop(1,"rgba(80,48,20,0)"),l.fillStyle=T,l.beginPath(),l.ellipse(v,E,R*2.6,R*1.5,0,0,Math.PI*2),l.fill()}zh(l,t,e,g,r,o)}const f=new ri(a);f.wrapS=f.wrapT=oi,f.colorSpace=$e,f.anisotropy=8;const p=60,_=s*Ql[t];return i&&(f.rotation=Math.PI/2,f.center.set(0,0)),{tex:f,tileW:p,tileH:_}}const Ul=new Map;function Bf(n,t){const e=`${n}|${t}`;let i=Ul.get(e);return i||Ul.set(e,i=$1(n,t)),i=i.clone(),i.version++,i}function $1(n,t){if(t){const c=document.createElement("canvas");c.width=c.height=8;const d=c.getContext("2d");d.fillStyle=po(new oe(n)),d.fillRect(0,0,8,8);const h=new ri(c);return h.wrapS=h.wrapT=oi,h.colorSpace=$e,h}if(to){const c=document.createElement("canvas");c.width=to.width,c.height=to.height;const d=c.getContext("2d");d.fillStyle=Rm,d.fillRect(0,0,c.width,c.height),d.globalAlpha=Im(null),d.drawImage(to,0,0),d.globalAlpha=1,Am(d,c.width,c.height,n);const h=new ri(c);return h.wrapS=h.wrapT=oi,h.colorSpace=$e,h.anisotropy=8,h}const e=1024,i=document.createElement("canvas");i.width=e,i.height=e/2;const s=i.getContext("2d"),o=Sr(n^4242),r=i.height,a=t?.035:.12;s.fillStyle=po(new oe(n)),s.fillRect(0,0,e,r);for(let c=0;c<26&&!t;c++)s.fillStyle=o()>.5?`rgba(120,66,20,${.05*o()})`:`rgba(255,236,200,${.08*o()})`,s.fillRect(0,o()*r,e,8+o()*40);for(let c=0;c<900;c++){const d=o()*r,h=o()*e,f=120+o()*640,p=a*(.25+o());s.fillStyle=o()>.32?`rgba(88,46,14,${p})`:`rgba(255,240,212,${p*.8})`,s.fillRect(h,d,f,o()>.9?2:1),h+f>e&&s.fillRect(h-e,d,f,1)}if(!t)for(let c=0;c<7;c++){const d=o()*e,h=o()*r,f=5+o()*5,p=s.createRadialGradient(d,h,0,d,h,f*2);p.addColorStop(0,"rgba(84,42,12,0.6)"),p.addColorStop(.5,"rgba(96,52,18,0.26)"),p.addColorStop(1,"rgba(96,52,18,0)"),s.fillStyle=p,s.beginPath(),s.ellipse(d,h,f*2.4,f*1.4,0,0,Math.PI*2),s.fill()}const l=new ri(i);return l.wrapS=l.wrapT=oi,l.colorSpace=$e,l.anisotropy=8,l}let Xr=null;function H1(){if(!Xr){const t=document.createElement("canvas");t.width=4,t.height=128;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(112,126,134,0.5)"),i.addColorStop(.35,"rgba(58,66,70,0.44)"),i.addColorStop(1,"rgba(26,28,28,0.42)"),e.fillStyle=i,e.fillRect(0,0,4,128),Xr=new ri(t),Xr.colorSpace=$e}const n=Xr.clone();return n.version++,n}let Gc=null;function zf(){if(!Gc){const e=document.createElement("canvas");e.width=e.height=128;const i=e.getContext("2d"),s=i.createImageData(128,128);for(let o=0;o<128;o++)for(let r=0;r<128;r++){const a=(o+.5)/128,l=.06+.42*Math.pow(a,.62),c=Math.abs((r+.5)/128-.5)/l,d=Math.max(0,1-Math.pow(c,3.2))*Math.pow(1-a,1.25)*(c<1?1:0)*(.75+.5*Math.max(0,1-a*6)),h=(o*128+r)*4;s.data[h]=s.data[h+1]=s.data[h+2]=255*Math.min(1,d),s.data[h+3]=255}i.putImageData(s,0,0),Gc=new ri(e)}const n=Gc.clone();return n.version++,n}let ys=null;function $f(){if(!ys){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),s=Sr(909),o=512/4;for(let r=0;r<4;r++){const a=new oe(10259047).multiplyScalar(.94+s()*.12);i.fillStyle=po(a),i.fillRect(0,r*o,512,o);for(let l=0;l<90;l++)i.fillStyle=`rgba(${s()>.5?"60,48,28":"240,226,196"},${.03+s()*.07})`,i.fillRect(s()*512,r*o+s()*o,60+s()*260,1);for(let l=9;l<o-8;l+=9)i.fillStyle="rgba(38,28,14,0.3)",i.fillRect(0,r*o+l,512,3),i.fillStyle="rgba(255,246,222,0.13)",i.fillRect(0,r*o+l+3,512,2);i.fillStyle="rgba(22,16,8,0.8)",i.fillRect(0,r*o+o-5,512,5)}ys=new ri(e),ys.wrapS=ys.wrapT=oi,ys.colorSpace=$e,ys.anisotropy=8}const n=ys.clone();return n.version++,n}function G1(n){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),s=Sr(n),o=512/4;for(let a=0;a<4;a++)for(let l=0;l<2;l++){const c=(a*.37+l*.5)%1*512,d=po(new oe(n).multiplyScalar(.93+s()*.14));for(const h of[c,c-512])i.fillStyle=d,i.fillRect(h,a*o,512/2,o);for(let h=0;h<60;h++){const f=a*o+s()*o,p=60+s()*180,_=c+s()*(512/2-p);i.fillStyle=`rgba(${s()>.4?"60,42,26":"255,246,226"},${.03+s()*.06})`;for(const m of[_,_-512])i.fillRect(m,f,p,1+s())}i.fillStyle="rgba(40,28,18,0.35)";for(const h of[c,c-512])i.fillRect(h,a*o,1.5,o);i.fillRect(0,a*o,512,1.5)}const r=new ri(e);return r.wrapS=r.wrapT=oi,r.colorSpace=$e,r.anisotropy=8,r}const Yd=new Map;function V1(n){let t=Yd.get(n);return t||Yd.set(n,t=W1(n)),t}function W1(n){const e=document.createElement("canvas");e.width=e.height=256;const i=e.getContext("2d"),s=Sr(n);i.fillStyle=po(new oe(n)),i.fillRect(0,0,256,256);for(let r=0;r<5200;r++)i.fillStyle=s()>.5?`rgba(255,255,255,${.03+s()*.07})`:`rgba(0,0,0,${.04+s()*.1})`,i.fillRect(s()*256,s()*256,1+s(),1+s());const o=new ri(e);return o.wrapS=o.wrapT=oi,o.colorSpace=$e,o}function ii(n,t,e,i,s,o){if(Oe(n)){if(t==="front")return o;if(t==="back")return s;const r=e/i;return t==="left"?s+r*(o-s):o-r*(o-s)}return t==="left"||t==="right"?s:e<=i/2?s+e/(i/2)*(o-s):s+(i-e)/(i/2)*(o-s)}function Cm(n,t,e,i,s){return!Oe(n)&&(t==="front"||t==="back")?[{u0:0,u1:e/2,h0:i,h1:s},{u0:e/2,u1:e,h0:s,h1:i}]:[{u0:0,u1:e,h0:ii(n,t,0,e,i,s),h1:ii(n,t,e,e,i,s)}]}function X1(n,t,e,i,s,o=0){const r=new Zl,a=o,l=e-o,c=d=>ii(n,t,d,e,i,s);return r.moveTo(a,0),r.lineTo(l,0),r.lineTo(l,c(l)),!Oe(n)&&(t==="front"||t==="back")&&r.lineTo(e/2,s),r.lineTo(a,c(a)),r.lineTo(a,0),r}function pl(n,t=!1,e=null){if(e){const s=kr+pg(e);return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:s,v1:s+n.heightIn}}if(t&&(n.kind==="door"||Gl(n))){const s=kr+(n.sillIn??0);return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:s,v1:n.heightIn+s}}if(n.kind==="door")return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:kr,v1:Math.min(n.heightIn,Nf)+kr};const i=Nf+kr;return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:i-n.heightIn,v1:i}}function Hf(n,t,e){const i={front:{o:new O(-t/2,0,e/2),u:new O(1,0,0),n:new O(0,0,1)},back:{o:new O(t/2,0,-e/2),u:new O(-1,0,0),n:new O(0,0,-1)},left:{o:new O(-t/2,0,-e/2),u:new O(0,0,1),n:new O(-1,0,0)},right:{o:new O(t/2,0,e/2),u:new O(0,0,-1),n:new O(1,0,0)}}[n],s=new fe().makeBasis(i.u,bi,i.n.clone().negate());return s.setPosition(i.o),{...i,m:s}}function q1(n,t="lbl"){const e=document.createElement("div");return e.className=t,e.textContent=n,new YM(e)}function Y1(n,t,e=0){var we,ue,De,H,It,j,nt,Dt;const i=[],s=new ti,o=[],r=ln(n)?0:Em,a=n.walls.front.frameLengthIn+(Oe(n)?r*2:0),l=n.walls.left.frameLengthIn+(Oe(n)?0:r*2),c=(n.eavesMm??1880)*Le,d=(n.ridgeMm??2184)*Le,h=O1(n),f=h==="tg"||h==="loglap",{colour:p,painted:_}=N1(n),m=new oe(p),g=$=>m.clone().multiplyScalar($),u=_?.7:.86,x=yi(p,h,_,((we=n.studio)==null?void 0:we.boards)==="vertical");x.tex.repeat.set(1/x.tileW,1/x.tileH);const w=h==="loglap",v=w?new ne({color:g(.42),roughness:1}):new ne({map:x.tex,roughness:u}),E=new ne({map:x.tex,roughness:u}),R=new ne({color:g(.72),roughness:.95}),T=new ne({color:2893859,roughness:1}),I=new ne({color:13225168,roughness:.38,metalness:.55}),y=new ne({color:Of[no(n)],roughness:.45,side:ss}),M=new ne({color:Of.White,roughness:.45,side:Cn}),b=ln(n),P=!!n.summer,N=($,it,at,rt)=>{const Y=pl($,b,P?Yc($,n):null);if(Y.u0+=rt,Y.u1+=rt,b||P||$.kind==="door")return Y;const St=Math.max(0,Y.v1-(Math.min(ii(n,it,Y.u0,at,c,d),ii(n,it,Y.u1,at,c,d))-1.2));return{...Y,v0:Y.v0-St,v1:Y.v1-St}},B=w?_s+.1:.12,D=P?mg(n):B,F=(ue=n.summer)!=null&&ue.verandahFt?n.summer.verandahFt*12:0,q=b?-1.1-45*Le:-3.5,W=Sm(n),dt=W?b1(q):-3.7,At=Bf(g(_?1:1.03).getHex(),_),Mt=new ne({map:At,roughness:_?.62:.74,side:mn}),Vt=new ne({color:1776153,roughness:.48,metalness:.35}),de=new ne({map:H1(),transparent:!0,depthWrite:!1,roughness:1,envMapIntensity:.2,side:mn}),K=yi(13081187,"tg",!1);K.tex.repeat.set(1/K.tileW,1/K.tileH);const mt=!ln(n)||!!n.studio.pack&&n.studio.pack!=="ultimate",Nt=yi(13081187,"tg",!1,((De=n.studio)==null?void 0:De.boards)==="vertical");Nt.tex.repeat.set(1/Nt.tileW,1/Nt.tileH);const wt=mt?new ne({map:Nt.tex,color:11577500,roughness:.95,side:mn}):null,Yt=mt?new ne({map:K.tex,color:11577500,roughness:.95,side:mn}):new ne({color:n.studio.pack?14210509:12170926,roughness:1,side:mn}),jt=h==="composite",te=((H=L1.find(([$])=>$.test(`${n.treatment??""} ${n.cladding??""}`)))==null?void 0:H[1])??6581363,ye=new ne({color:jt?te:g(h==="cedar"?.9:1),roughness:u}),et=50*Le,ft=w?_s+.08:14*Le,U=w?100*Le:50*Le,$t=w?19*Le:14*Le,ht=[],kt={},bt=!!((It=n.studio)!=null&&It.pack),Zt=110*Le,xt=($,it=!0)=>($.castShadow=it,$.receiveShadow=!0,s.add($),$);for(const $ of ie){let it=function(L){const V=St(L),ot=V.u1-V.u0,tt=V.v1-V.v0;V.u0+ot/2,V.v0+tt/2;const Q=at.openings.filter(Wt=>Wt!==L).map(St),_t=(Wt,ce,Ze)=>{const ge=Math.min(1e9,...Wt.filter(jn=>jn>-.01));return ge<ce?ge<Ze?ge/2:1.5:ce<3?ce:1.5},Ut=Wt=>Math.min(1e9,...Kt.map(Wt).filter(ce=>ce>-.01)),Tt=rt?Ff[h][0]*Le:0,Bt=Wt=>({left:Math.min(_t(Q.map(ce=>V.u0-ce.u1),V.u0-Tt,Wt),Ut(ce=>V.u0-ce[1])),right:Math.min(_t(Q.map(ce=>ce.u0-V.u1),Y-V.u1-Tt,Wt),Ut(ce=>ce[0]-V.u1))}),he=Wt=>{const ce=w?_s-.1:0;for(const[Ze,ge]of[[Wt.dark,T],[Wt.timber,Mt],[Wt.glass,de],[Wt.iron,Vt],[Wt.stud,I]])Ze.empty||Et(Ze.geometry(),ge,ce)},le=11+ie.indexOf($)*977+at.openings.indexOf(L)*131,Ke=!!t&&L.id===t,Te=P?Yc(L,n):null;if(Te){const Wt=Hc(le),ce=Bt(5.2);L.kind==="door"?c1(Wt,Te,V,L.hinges,ce):d1(Wt,Te,V,!!L.opening,ce,Ke),he(Wt);return}if(b){const Wt=(ge,jn)=>Math.max(.3,Math.min(et,jn-U,...ge.filter(Se=>Se>=0).map(Se=>Se/2))),ce=L.corner==="L"?0:Wt(Q.map(ge=>V.u0-ge.u1),V.u0),Ze=L.corner==="R"?0:Wt(Q.map(ge=>ge.u0-V.u1),Y-V.u1);{const ge=new Tn(90+re*7+at.openings.indexOf(L));ge.mitred(V.u0,V.u1,V.v0,V.v1,ce,Ze,L.sillIn?et:0,et,0,ft),Et(ge.geometry(),jt?ye:Mt)}if(jt){for(const ge of zc(V.v0+6,V.v1-4))ce>1&&qt(V.u0-ce/2,ge,ft),Ze>1&&qt(V.u1+Ze/2,ge,ft);for(const ge of zc(V.u0+4,V.u1-4))qt(ge,V.v1+et/2,ft),L.sillIn&&qt(ge,V.v0-et/2,ft)}}if(Gl(L)){const Wt=Hc();v1(Wt,V,{door:L.kind==="door",opening:!!L.opening,transomIn:L.transomIn,casement:L.casement,topHung:L.topHung,midrailIn:L.midrailIn,hinge:L.hinges==="L"?1:-1,glass:L.glass,leaded:L.leaded,corner:L.corner,lightIn:L.lightIn},Ke).forEach(ce=>{const Ze=new ti,ge=new ti;Ze.add(ge),Ze.applyMatrix4(new fe().makeBasis(pt.u,bi,pt.n)),Ze.position.copy(pt.o).addScaledVector(pt.u,ce.u);for(const[Se,zn]of[[ce.timber,y],[ce.glass,de],[ce.dark,T],[ce.stud,no(n)==="White"?y:I]])if(!Se.empty){const Bi=new Xt(Se.geometry(),zn);Bi.castShadow=zn!==de,Bi.receiveShadow=!0,ge.add(Bi)}{const Se=new Xt(ce.timber.geometry(),M);Se.receiveShadow=!0,ge.add(Se)}const jn=-ce.deg*Math.PI/180;ge.rotation.y=jn*e,i.push({leaf:ge,turn:jn}),s.add(Ze)});for(const[ce,Ze]of[[Wt.timber,y],[Wt.glass,de],[Wt.dark,T],[Wt.stud,no(n)==="White"?y:I]])ce.empty||Et(ce.geometry(),Ze);Et(Wt.timber.geometry(),M);return}const Gt=Hc(le),Bn=Bt(3.2);L.kind==="door"?_1(Gt,V,{pair:ot>40,hinges:L.hinges,strips:!b,stable:/stable/i.test(`${L.type} ${L.label}`),ironwork:w||/sd/i.test(L.type??"")?"band":h==="tg"?"tee15":"tee9"},Bn):f||L.panes||L.opening?p1(Gt,V,L.panes??1,!!L.opening,Bn,Ke):u1(Gt,V,Bn),he(Gt)};const at=n.walls[$],rt=($==="front"||$==="back")===Oe(n)?r:0,Y=at.frameLengthIn+rt*2,St=L=>N(L,$,Y,rt),yt=L=>{const V=X1(n,$,Y,c,d,L);for(const ot of at.openings){const tt=St(ot),Q=new Bd;ot.corner&&(tt.u0=Math.max(L+.03,tt.u0),tt.u1=Math.min(Y-L-.03,tt.u1)),Q.moveTo(tt.u0,tt.v0),Q.lineTo(tt.u1,tt.v0),Q.lineTo(tt.u1,tt.v1),Q.lineTo(tt.u0,tt.v1),Q.lineTo(tt.u0,tt.v0),V.holes.push(Q)}return V},Ot=yt(0),ae=new ta(Ot,{depth:Nr,bevelEnabled:!1}),re=ie.indexOf($),Ce=L=>{var ot;const V=L.clone();if(L.map){V.map=L.map.clone(),V.map.version++;const tt=((ot=n.studio)==null?void 0:ot.boards)==="vertical",Q=re*.29,_t=re*5/16;V.map.offset.set(tt?_t:Q,tt?Q:_t)}return V},Me=new Xt(ae,[Ce(v),R]),pt=Hf($,a,l);kt[$]={o:pt.o.clone().addScaledVector(pt.u,rt),u:pt.u.clone(),n:pt.n.clone()},Me.applyMatrix4(pt.m),xt(Me);const ct=new Xt(bt?new ta(yt(Nr+.1),{depth:Zt-Nr,bevelEnabled:!1}):new Dh(Ot),wt??Yt);ct.applyMatrix4(new fe().makeTranslation(0,0,Nr+.05)),ct.applyMatrix4(pt.m),xt(ct);const gt=(L,V,ot,tt,Q,_t,Ut,Tt=!0)=>{const Bt=new Xt(new ve(L,V,ot),tt);return Bt.applyMatrix4(new fe().makeBasis(pt.u,bi,pt.n)),Bt.position.copy(pt.o).addScaledVector(pt.u,Q).addScaledVector(bi,_t).addScaledVector(pt.n,Ut),xt(Bt,Tt)},Et=(L,V,ot=0)=>{const tt=new Xt(L,V);return tt.applyMatrix4(new fe().makeBasis(pt.u,bi,pt.n)),tt.position.copy(pt.o).addScaledVector(pt.n,ot),xt(tt,V!==de)},qt=(L,V,ot)=>ht.push(pt.o.clone().addScaledVector(pt.u,L).addScaledVector(bi,V).addScaledVector(pt.n,ot));w&&Et(s1(Y,Cm(n,$,Y,c,d),at.openings.map(L=>St(L)),Ql.loglap,_s,{w:1,h:1}),Ce(E));const ee=$==="front"||$==="back";for(const L of[0,1]){const V=ii(n,$,L*Y,Y,c,d),ot=tt=>L?Y-tt:tt;if(b){const tt=ee?$t:0,Q=U-(ee?0:$t),_t=new Tn(60+re*7+L),Ut=L?Y-Q+tt:-tt,Tt=at.openings.find(le=>le.corner===(L?"R":"L")),Bt=Tt&&St(Tt),he=Bt?[[0,Bt.v0],[Bt.v1,V]]:[[0,V]];for(const[le,Ke]of he)_t.board(Ut,Ut+Q,le,Ke,0,$t,!0);if(Et(_t.geometry(),jt?ye:Mt),jt)for(const le of zc(7,V-9))(!Bt||le<Bt.v0-1||le>Bt.v1+1)&&qt(ot(U*.42),le,$t)}else if(ee===Oe(n)){const[tt,Q]=Ff[h].map(Tt=>Tt*Le),_t=w?_s+.05:.1,Ut=new Tn(60+re*7+L);Ut.board(L?Y-tt:-_t,L?Y+_t:tt,0,V,-Q,_t,!0),Et(Ut.geometry(),Mt),gt(.12,V,.06,R,ot(tt+.05),V/2,(w?_s*.6:0)+.03,!1)}}const Kt=ug(n,$).map(L=>[rt+L-sl.w/2,rt+L+sl.w/2]);Kt.forEach(([L,V],ot)=>{const tt=new Tn(90+re*7+ot),Q=Math.min(ii(n,$,L,Y,c,d),ii(n,$,V,Y,c,d));tt.board(L,V,0,Q,0,sl.d+(w?_s:0),!0),Et(tt.geometry(),Mt)}),at.openings.forEach((L,V)=>{const ot=s.children.length;it(L);for(let tt=ot;tt<s.children.length;tt++)s.children[tt].userData.opening={wall:$,idx:V}});const Re=Oe(n)?{front:"Front · high side",back:"Back · low side",left:"Left end",right:"Right end"}[$]:$[0].toUpperCase()+$.slice(1),Ue=15+($==="front"?F:0),S=new zo({color:5989458}),k=new ti,z=(L,V,ot,tt)=>{const Q=new Xt(new ve(L,.12,V),S);Q.position.set(ot,0,tt),k.add(Q)};z(Y,.7,0,0),z(.7,9,-Y/2,0),z(.7,9,Y/2,0),k.applyMatrix4(new fe().makeBasis(pt.u,bi,pt.n)),k.position.copy(pt.o).addScaledVector(pt.u,Y/2).addScaledVector(pt.n,Ue).setY(dt+.4),k.userData.normal=pt.n.clone(),s.add(k);const G=q1(`${Re} · ${gi(n,$)}${(j=n.studio)!=null&&j.onSite&&($==="front"||$==="back")?` · ${n.studio.onSite}`:""}`);G.position.copy(pt.o).addScaledVector(pt.u,Y/2).addScaledVector(pt.n,Ue+9).setY(dt+.4),G.userData.normal=pt.n.clone(),s.add(G)}if(ht.length){const $=new Zr(new Go(.14,8,6),new ne({color:new oe(te).multiplyScalar(.6),roughness:.6}),ht.length);ht.forEach((it,at)=>$.setMatrixAt(at,new fe().makeTranslation(it))),s.add($)}W&&T1(s,a,l+F,F/2,q,q+(b?1.6:2),$f);const C=new ne({color:8219216,roughness:1}),A=xt(new Xt(new ve(a+.6,1.1,l+.6),new ne({color:g(.7),roughness:1})));A.position.y=-.55;const X=Tl[((nt=n.studio)==null?void 0:nt.floor)??""],J=X?(()=>{const $=G1(X);return $.repeat.set(a/48,l/32),new ne({map:$,roughness:.75})})():(()=>{const $=yi(13081187,"tg",!1,!0);return $.tex.repeat.set(l/$.tileW,a/$.tileH),new ne({map:$.tex,color:12893360,roughness:.95})})(),lt=xt(new Xt(new ve(a-1.6,.06,l-1.6),J),!1);lt.position.y=.04;{const $=P?2.4:.4,it=a/2-.85,at=l/2-.85,rt=[],Y=[],St=Ot=>{for(const ae of[0,1,2,0,2,3])rt.push(...Ot[ae]),Y.push(Ot[ae][0],Ot[ae][2])};if(Oe(n))St([[-it,c-$,-at],[it,c-$,-at],[it,d-$,at],[-it,d-$,at]]);else for(const Ot of[-1,1])St([[0,d-$,-at],[0,d-$,at],[Ot*it,c-$,at],[Ot*it,c-$,-at]]);const yt=new xn;yt.setAttribute("position",new Ee(rt,3)),yt.setAttribute("uv",new Ee(Y,2)),yt.computeVertexNormals(),o.push(xt(new Xt(yt,Yt),!1))}if(b&&zt(),b){const $=new ne({color:9077848,roughness:.95}),it=45*Le,at=45*Le,rt=-1.1-it/2,Y=[];for(let St=0;St<l-at-.5;St+=12)Y.push(St);Y.push(l-at);for(const St of Y)xt(new Xt(new ve(a-at*2,it,at),$)).position.set(0,rt,-l/2+at/2+St);for(const St of[-1,1])xt(new Xt(new ve(at,it,l),$)).position.set(St*(a/2-at/2),rt,0)}else{const $=Oe(n),it=$?a:l,at=$?l:a,rt=Math.max(3,Math.round(at/12)+1);for(let Y=0;Y<rt;Y++){const St=xt(new Xt($?new ve(it+.2,2.4,1.6):new ve(1.6,2.4,it+.2),C)),yt=-at/2+1+Y*(at-2)/(rt-1);$?St.position.set(0,-2.3,yt):St.position.set(yt,-2.3,0)}}let Z=400;const Ht=($,it,at)=>{const rt=new Tn(++Z),Y=$>=at,St=Y?$:at,yt=Y?at:$;rt.board(-St/2,St/2,-it/2,it/2,-yt/2,yt/2),rt.quad([St/2,-it/2,-yt/2],[-St/2,-it/2,-yt/2],[-St/2,it/2,-yt/2],[St/2,it/2,-yt/2]);const Ot=new Xt(rt.geometry(),Mt);return Y||(Ot.rotation.y=Math.PI/2),Ot},Rt=V1(k1(n)),Lt=($,it)=>{const at=Rt.clone();return at.version++,at.repeat.set($/26,it/26),new ne({map:at,roughness:.97})},me=.4,ut=125*Le;if(Oe(n)&&b){const $={front:24,back:4,left:0,right:0,...((Dt=n.studio)==null?void 0:Dt.overhangIn)??{}},it=d-c,at=l,rt=Math.atan2(it,at),Y=Math.cos(rt),St=190*Le,yt=Math.sqrt(it*it+at*at)+($.front+$.back)/Y,Ot=a+$.left+$.right,ae=new ne({color:2434858,roughness:.82}),re=Yo(n),Ce=new ne({color:g(_?.95:.8),roughness:u}),Me=re==="Match cladding"?Ce:new ne({color:Qa[re],roughness:.55}),pt=new ti;pt.add(new Xt(new ve(Ot,We,yt),ae));const ct=Q=>{const _t=yi(p,"tg",!1);return _t.tex.repeat.set(Q/_t.tileW,.25),_t.tex.offset.y=Q%7/8,new ne({map:_t.tex,roughness:u})},gt=(Q,_t,Ut,Tt)=>{const Bt=new Xt(new ve(Q,St,_t),h==="cedar"&&re==="Match cladding"?ct(Math.max(Q,_t)):Me);Bt.position.set(Ut,-St/2+We/2+.4,Tt),pt.add(Bt)};gt(Ot+1.6,.8,0,yt/2+.4),gt(Ot+1.6,.8,0,-yt/2-.4),gt(.8,yt+1.6,-Ot/2-.4,0),gt(.8,yt+1.6,Ot/2+.4,0);const Et=We/2+.4-St;if(jt&&re!=="Match cladding"){const Q=We/2+.4-St/2,_t=[];for(const Bt of[-1,1])for(const he of[-1,1]){const le=new Xt(new ve(2.4,St+.1,2.4),Me);le.position.set(Bt*(Ot/2-.3),Q,he*(yt/2-.3)),pt.add(le)}const Ut=Bt=>Array.from({length:Math.max(2,Math.round(Bt/30))},(he,le,Ke=Math.max(2,Math.round(Bt/30)))=>-Bt/2+7+le*(Bt-14)/(Ke-1));for(const Bt of[-.7,.7]){for(const he of Ut(Ot))for(const le of[-1,1])_t.push(new O(he,Q+Bt,le*(yt/2+.82)));for(const he of Ut(yt))for(const le of[-1,1])_t.push(new O(le*(Ot/2+.82),Q+Bt,he))}const Tt=new Zr(new Go(.24,10,6),Me,_t.length);_t.forEach((Bt,he)=>Tt.setMatrixAt(he,new fe().makeTranslation(Bt))),pt.add(Tt)}const qt=new ne({color:jt&&re!=="Match cladding"?Qa[re]:Qa.Anthracite,roughness:.55}),ee=38*Le,Kt=28*Le,Re=-yt/2-.8,Ue=new Xt(new ve(Ot+1.6,ee,Kt),qt);Ue.position.set(0,Et+ee/2,Re-Kt/2),pt.add(Ue);const S=new Xt(new ve(Ot+1.6,Kt,32*Le),qt);S.rotation.x=Math.PI/5,S.position.set(0,Et+.24,Re-Kt/2-.6),pt.add(S);const k=jt&&re!=="Match cladding",z=(Q,_t,Ut=!1)=>{const Tt=yi(p,"tg",_,Ut);return Tt.tex.repeat.set((Ut?_t:Q)/Tt.tileW,(Ut?Q:_t)/Tt.tileH),new Xt(new ve(Q,.7,_t),k?Me:new ne({map:Tt.tex,roughness:u}))},G=$.front/Y,L=$.back/Y,V=yt-G-L;for(const[Q,_t]of[[$.left,-1],[$.right,1]])if(Q>0){const Ut=z(Q,V,!0);Ut.position.set(_t*(Ot/2-Q/2),Et+.35,(L-G)/2),pt.add(Ut)}if(G>0){const Q=z(Ot,G);Q.position.set(0,Et+.35,yt/2-G/2),pt.add(Q)}if(L>0){const Q=z(Ot,L);Q.position.set(0,Et+.35,-yt/2+L/2),pt.add(Q)}pt.rotation.x=-rt;const ot=.4,tt=new O(($.right-$.left)/2,(d+c)/2-ot-Et/Y,0).add(new O(0,Math.sin(rt),Math.cos(rt)).multiplyScalar(($.front-$.back)/Y/2));pt.position.copy(tt),pt.traverse(Q=>{Q.isMesh&&(Q.castShadow=!0,Q.receiveShadow=!0)}),s.add(pt),o.push(pt)}else if(b)se();else if(Oe(n)){const $=d-c,it=l,at=Math.atan2($,it),rt=(D-Uf)/2,Y=(it+D+Uf)/Math.cos(at),St=a+B*2,yt=.8,Ot=new ti,ae=(gt,Et,qt,ee)=>{gt.position.set(Et,qt,ee),Ot.add(gt)};ae(new Xt(new ve(St,We,Y),Lt(St,Y)),0,0,0),ae(Ht(St+yt*2,ut,yt),0,We/2+me-ut/2,Y/2+yt/2);for(const gt of[-1,1])ae(Ht(yt,ut,Y+1.4),gt*(St/2+yt/2),We/2+me-ut/2,-.7);ae(new Xt(new ve(St,3.7,.4),Lt(St,3.7)),0,We/2-1.8,-Y/2-.2);const re=St,Ce=Y+.4,Me=-.2;ae(new Xt(new ve(re,.1,Ce),Lt(re,Ce)),0,We/2+.05,Me),ae(new Xt(new ve(re,.1,Ce/2),Lt(re,Ce/2)),0,We/2+.14,Me+Ce/4),Ot.rotation.x=-at;const pt=1;if(Ot.position.set(0,(d+c)/2+pt+We/(2*Math.cos(at))+Math.tan(at)*rt,rt),P){const gt=yi(p,"tg",_);gt.tex.repeat.set(St/gt.tileW,Y/gt.tileH);const Et=new Xt(new ve(St-.9,.3,Y-.9),new ne({map:gt.tex,roughness:u}));Et.position.y=-We/2-.15,Ot.add(Et);const qt=D/Math.cos(at)+.6,ee=yi(p,"tg",_);ee.tex.repeat.set(St/ee.tileW,qt/ee.tileH);const Kt=new Xt(new ve(St,.5,qt),new ne({map:ee.tex,roughness:u}));Kt.position.set(0,We/2-ut+.35,Y/2-qt/2),Ot.add(Kt)}const ct=new ne({color:g(.78),roughness:.95});for(const[gt,Et]of[[l/2-.75,d],[-l/2+.75,c]])xt(new Xt(new ve(a,pt,1.5),ct)).position.set(0,Et+pt/2,gt);for(const gt of[-a/2+.75,a/2-.75]){const Et=xt(new Xt(new ve(1.5,pt,Math.hypot($,it)),ct));Et.rotation.x=-at,Et.position.set(gt,(d+c)/2+pt/2,0)}Ot.traverse(gt=>{gt.isMesh&&(gt.castShadow=!0,gt.receiveShadow=!0)}),s.add(Ot)}else{const $=d-c,it=a/2,at=Math.atan2($,it),rt=Math.sqrt($*$+it*it)+A1,Y=B,St=D,yt=l+Y+St,Ot=(St-Y)/2,ae=.8,re=yt,Ce=P?yi(p,"tg",_):null;Ce&&Ce.tex.repeat.set(rt/Ce.tileW,yt/Ce.tileH);const Me=Ce?new ne({map:Ce.tex,roughness:u}):null,pt=new ne({color:g(_?.9:.8),roughness:.9}),ct=[];for(const gt of[-1,1]){const Et=new ti;Et.add(new Xt(new ve(rt,We,yt),Lt(rt,yt)));const qt=new Xt(new ve(.35,3.8,yt),Lt(3.8,yt));qt.position.set(gt*(rt/2+.15),We/2-1.85,0),qt.rotation.z=gt*at,Et.add(qt);const ee=Math.cos(at),Kt=Math.sin(at),Re=ee*rt+.4,Ue=d-Kt*rt+We/2-1.6;for(let k=-yt/2+3;k<yt/2;k+=6)ct.push(new O(gt*Re,Ue,k+Ot));if(P){const k=new Xt(new ve(rt-.6,.5,yt-1),Me);k.position.set(0,-We/2-.2,0),Et.add(k);for(const z of[.06,.36,.68,.95]){const G=new Xt(new ve(1.75,1.75,yt-1.6),pt);G.position.set(gt*rt*(z-.5),-We/2-1.3,0),Et.add(G)}}const S=(k,z,G)=>{const L=Math.tan(at)*(We/2+G+.1),V=z+L,ot=new Xt(new ve(V,.1,re),Lt(V,re));ot.position.set(gt*(-rt/2+k-L+V/2),We/2+G,0),Et.add(ot)};S(0,rt+.3,.05),S(0,Math.min(19.7,rt*.48),.14),Et.rotation.z=-gt*at,Et.position.set(gt*Math.cos(at)*(rt/2),d-Math.sin(at)*(rt/2)+We/2+.2,Ot),Et.traverse(k=>{k.isMesh&&(k.castShadow=!0,k.receiveShadow=!0)}),s.add(Et)}{const gt=Math.tan(at),Et=Math.cos(at)*rt+.4+1,qt=d+We/2+.2+(We/2+me)/Math.cos(at),ee=(P?5.3:ut)/Math.cos(at);for(const Kt of[1,-1])for(const Re of[-1,1]){const Ue=new Tn(++Z),S=(V,ot,tt)=>[V,qt-Math.abs(V)*gt-(ot?ee:0),tt],[k,z]=Re<0?[-Et,-.02]:[.02,Et],G=Re<0?k:z;Ue.quad(S(k,!0,ae),S(z,!0,ae),S(z,!1,ae),S(k,!1,ae),!1,void 0,gt*Re),Ue.quad(S(k,!0,0),S(k,!1,0),S(z,!1,0),S(z,!0,0),!1,void 0,gt*Re),Ue.quad(S(k,!1,ae),S(z,!1,ae),S(z,!1,0),S(k,!1,0),!1,void 0,gt*Re),Ue.quad(S(k,!0,0),S(z,!0,0),S(z,!0,ae),S(k,!0,ae),!1,void 0,gt*Re),Ue.quad(S(G,!0,0),S(G,!0,ae),S(G,!1,ae),S(G,!1,0),!0);const L=xt(new Xt(Ue.geometry(),Mt));L.position.z=Kt*(yt/2)+Ot,Kt<0&&(L.rotation.y=Math.PI)}}if(h!=="weatherboard")for(const gt of[1,-1]){const Et=xt(new Xt(Jt(5.2,2.1),Mt));Et.position.set(0,d-1.2,gt*(yt/2+ae)+Ot),gt<0&&(Et.rotation.y=Math.PI)}if(ct.length){const gt=new Zr(new Go(.2,6,4),new ne({color:12172477,roughness:.5,metalness:.4}),ct.length);ct.forEach((Et,qt)=>gt.setMatrixAt(qt,new fe().makeTranslation(Et))),s.add(gt)}}const Pt=Fh(n);if(Pt){const $=Hf(Pt.wall,a,l),it=Pt.wall==="front"||Pt.wall==="back"?a:l,at=Math.min(...n.walls[Pt.wall].openings.filter(pt=>pt.kind==="window").map(pt=>pl(pt,!1,null).v0),27.7),rt=new Tn(5077),Y=.9,St=.8,yt=at-.35,Ot=Math.max(3,Math.round((Pt.depth-Y+Ja)/(y1+Ja))),ae=(Pt.depth-Y+Ja)/Ot;for(let pt=0;pt<Ot;pt++)rt.board(Y,it-Y,yt-St,yt,-Y-pt*ae-(ae-Ja),-Y-pt*ae);const re=Math.max(2,Math.ceil((it-4)/34)+1);for(let pt=0;pt<re;pt++){const ct=Y+1+(it-Y*2-3.8)*pt/(re-1);rt.board(ct,ct+1.77,yt-St-1.77,yt-St,-Pt.depth+.4,-Y),rt.board(ct,ct+1.77,.05,yt-St-1.77,-Pt.depth+.4,-Pt.depth+2.17,!0)}const Ce=rt.geometry(),Me=new Xt(Ce,new ne({map:Bf(11036474,!1),roughness:.85,side:mn}));Me.applyMatrix4(new fe().makeBasis($.u,bi,$.n)),Me.position.copy($.o),xt(Me)}if(F){const $=l/2+.2,it=-.15,at=n.summer.model!=="Kelmarsh",rt=$f();at?(rt.rotation=Math.PI/2,rt.repeat.set(F/40,Math.round(a/4.9)/4)):rt.repeat.set(a/40,Math.round(F/4.9)/4);const Y=new ne({color:9732703,roughness:.95});xt(new Xt(new ve(a,1.1,F),[Y,Y,new ne({map:rt,roughness:.92}),Y,Y,Y])).position.set(0,it-.55,$+F/2);for(const[yt,Ot,ae,re]of[[a,1.7,0,F-.85],[a,1.7,0,F/2],[1.7,F,-a/2+.85,F/2],[1.7,F,a/2-.85,F/2]])xt(new Xt(new ve(yt,2.2,Ot),Y)).position.set(ae,it-2.2,$+re);{const Ot=(Me,pt,ct,gt,Et,qt,ee=!1)=>{const Kt=new Tn;Kt.board(-ct/2,ct/2,-pt/2,pt/2,-Me/2,Me/2,ee),Kt.quad([-ct/2,pt/2,-Me/2],[ct/2,pt/2,-Me/2],[ct/2,-pt/2,-Me/2],[-ct/2,-pt/2,-Me/2],ee);const Re=new Xt(Kt.geometry(),Mt);return Re.rotation.y=Math.PI/2,Re.position.set(gt,Et,qt),xt(Re)},ae=(d-c)/l,re=Me=>d+1+(Me-l/2)*ae+(We-ut+.1)*Math.hypot(1,ae),Ce=Me=>Oe(n)?re($+F-2.75/2)+.15:c+(d-c)*(1-Math.abs(Me)/(a/2))-.3;for(const Me of[-1,1]){const pt=Me*(a/2-1.375),ct=$+F-2.75/2,gt=Ce(pt)-it;Ot(2.75,gt,2.75,pt,it+gt/2,ct,!0);const Et=F-2.75,qt=$+Et/2,ee=29;Ot(2.75,1.9,Et,pt,it+ee,qt),Ot(2.75,1.9,Et,pt,it+1,qt);const Kt=Math.max(1,Math.round(Et/9)-1);for(let Re=0;Re<=Kt;Re++)Ot(1.9,ee-2.8,1.9,pt,it+1.9+(ee-2.8)/2,$+.95+(Et-1.9)*Re/(Kt+1),!0)}}}function Jt($,it,at=.6){const rt=new Tn(++Z),Y=[[0,-$],[it,0],[0,$],[-it,0]];rt.quad([...Y[0],at],[...Y[1],at],[...Y[2],at],[...Y[3],at],!0);for(let St=0;St<4;St++){const yt=(St+1)%4;rt.quad([...Y[St],0],[...Y[yt],0],[...Y[yt],at],[...Y[St],at],!0)}return rt.geometry()}function se(){var k;const $={front:24,back:1,left:4,right:4,...((k=n.studio)==null?void 0:k.overhangIn)??{}},it=190*Le,at=.4,rt=.8,Y=a/2,St=(d-c)/Y,yt=Math.cos(Math.atan(St)),Ot=it/yt,ae=l/2+$.front,re=-l/2-$.back,Ce=ae-re,Me=(ae+re)/2,pt=Y+$.left,ct=Y+$.right,gt=z=>d-Math.abs(z)*St-at,Et=new ti,qt=Yo(n),ee=qt==="Match cladding",Kt=new ne({color:ee?g(_?.95:.8):Qa[qt],roughness:ee?u:.55}),Re=new ne({color:2434858,roughness:.82}),Ue=(z,G,L,V,ot,tt,Q)=>{const _t=new Zl;_t.moveTo(-L,z(L)),_t.lineTo(0,z(0)),_t.lineTo(V,z(V)),_t.lineTo(V,G(V)),_t.lineTo(0,G(0)),_t.lineTo(-L,G(L)),_t.closePath();const Ut=new Xt(new ta(_t,{depth:tt,bevelEnabled:!1}),Q);Ut.position.z=ot,Et.add(Ut)};Ue(gt,z=>gt(z)+Ot,pt+rt,ct+rt,ae,rt,Kt),Ue(gt,z=>gt(z)+Ot,pt+rt,ct+rt,re-rt,rt,Kt),Ue(z=>gt(z)+Ot-1.6,z=>gt(z)+Ot-.35,pt,ct,re,Ce,Re);for(const[z,G]of[[pt,-1],[ct,1]]){const L=new Xt(new ve(rt,Ot,Ce),Kt);L.position.set(G*(z+rt/2),gt(z)+Ot/2,Me),Et.add(L)}const S=Kt.clone();S.color.multiplyScalar(.86);for(const z of[1,-1]){const G=new Xt(Jt(Ot/2+3.6,3.2,1.1),S);G.position.set(0,gt(0)+Ot/2,z>0?ae+rt:re-rt),z<0&&(G.rotation.y=Math.PI),Et.add(G)}for(const[z,G]of[[pt,-1],[ct,1]]){const L=z/yt,V=-G*Math.atan(St),ot=(Q,_t,Ut,Tt)=>{const Bt=yi(p,"tg",_);Bt.tex.repeat.set(Q/Bt.tileW,_t/Bt.tileH);const he=new Xt(new ve(Q,.6,_t),!ee&&jt?Kt:new ne({map:Bt.tex,roughness:u}));he.rotation.z=V,he.position.set(G*Ut*yt,gt(Ut*yt)+.35,Tt),Et.add(he)};ot(L,$.front,L/2,l/2+$.front/2);const tt=G<0?$.left:$.right;tt>0&&ot(tt/yt,l,L-tt/yt/2,0)}Et.traverse(z=>{z.isMesh&&(z.castShadow=!0,z.receiveShadow=!0)}),s.add(Et),o.push(Et)}function zt(){const $=n.studio.pack,it=new ne({color:15921644,roughness:.6}),at=new zo({color:16774358}),rt=(ct,gt,Et,qt,ee,Kt,Re,Ue)=>{const S=kt[ct],k=new Xt(Ue??new ve(...ee),Kt);return k.applyMatrix4(new fe().makeBasis(S.u,bi,S.n)),k.position.copy(S.o).addScaledVector(S.u,gt).addScaledVector(bi,Et).addScaledVector(S.n,qt),Re&&(k.userData.outside={wall:ct,id:Re}),xt(k)},Y=-((bt?Zt:Nr)+.4),St=(ct,gt,Et,qt=9)=>!n.walls[ct].openings.some(ee=>{const Kt=pl(ee,!0);return gt>Kt.u0-qt&&gt<Kt.u1+qt&&Et>Kt.v0-qt&&Et<Kt.v1+qt});if($==="plus"||$==="ultimate"){for(let ct=0;ct<4;ct++){const gt=a*(ct+.5)/4;St("back",gt,450*Le)&&rt("back",gt,450*Le,Y,[5.8,3.4,.5],it)}if(St("back",a-600*Le,1600*Le)&&rt("back",a-600*Le,1600*Le,Y-1,[9,8,3],it),$==="plus")for(const ct of["left","right"]){const gt=l/2,Et=1750*Le;St(ct,gt,Et,5)&&(rt(ct,gt,Et,Y-.6,[4.5,4.5,1],it),rt(ct,gt,Et+2.4,Y-2.4,[3.6,3.6,3.6],at,void 0,new Go(2,16,12)))}else for(const ct of[-a/3,0,a/3])for(const gt of[-l/4,l/4]){const Et=Oe(n)?c+(gt+l/2)/l*(d-c):d-Math.abs(ct)/(a/2)*(d-c),qt=new Xt(new Ks(1.7,1.7,.4,20),at);qt.position.set(ct,Et-.7,gt),s.add(qt),o.push(qt)}}if($==="ultimate")for(const ct of ie){let gt=1;const Et=n.walls[ct].frameLengthIn,qt=n.walls[ct].openings.filter(ee=>!ee.sillIn).map(ee=>[ee.fromLeftIn,ee.fromLeftIn+ee.widthIn]).sort((ee,Kt)=>ee[0]-Kt[0]);for(const[ee,Kt]of[...qt,[Et-1,Et]])ee-gt>1&&rt(ct,(ee+gt)/2,2.4,Y,[ee-gt,4.8,.7],it),gt=Kt}const yt=new ne({color:15001059,roughness:.55}),Ot=h==="loglap"?_s:.1,ae=new zo({color:16774876,toneMapped:!1}),re=m.getHSL({h:0,s:0,l:0},$e).l>.62,Ce=ct=>new zo({...re?{alphaMap:zf(),color:16764782}:{map:zf(),color:16766346,blending:Zc},transparent:!0,opacity:ct,depthWrite:!1,side:mn,toneMapped:!1}),Me=Ce(.95),pt=Ce(re?.5:.35);for(const ct of n.studio.outside??[])if(ct.kind==="light"){const gt=1800*Le;rt(ct.wall,ct.atIn,gt,Ot+.3,[0,0,0],Vt,ct.id,new Ks(1.5,1.5,.6,20)).rotateX(Math.PI/2),rt(ct.wall,ct.atIn,gt,Ot+1,[.9,.9,1.6],Vt,ct.id),rt(ct.wall,ct.atIn,gt,Ot+2.7,[0,0,0],Vt,ct.id,new Ks(1.45,1.45,6.6,24));for(const qt of[-1,1]){rt(ct.wall,ct.atIn,gt+qt*3.34,Ot+2.7,[0,0,0],ae,ct.id,new Ks(1.25,1.25,.1,20));const ee=ii(n,ct.wall,ct.atIn,n.walls[ct.wall].frameLengthIn,c,d)-(gt+3.3),Kt=qt>0?Math.max(6,Math.min(30,ee)):42,Re=new ur(Math.min(42*.8,2*Math.min(ct.atIn,n.walls[ct.wall].frameLengthIn-ct.atIn)),Kt);qt>0&&Re.attributes.uv.array.forEach((k,z,G)=>{z%2&&(G[z]=1-G[z]*(Kt/30))}),qt>0&&(Re.attributes.uv.needsUpdate=!0);const Ue=rt(ct.wall,ct.atIn,gt+qt*(3.3+Kt/2),Ot+.55,[0,0,0],Me,ct.id,Re);Ue.castShadow=Ue.receiveShadow=!1,Ue.renderOrder=3,Ue.userData.glow=!0;const S=rt(ct.wall,ct.atIn,gt+qt*(3.3+Kt*.3),Ot+2.7,[0,0,0],pt,ct.id,new ur(Kt*.42,Kt*.6).rotateZ(qt>0?Math.PI:0));S.castShadow=S.receiveShadow=!1,S.renderOrder=4,S.userData.glow=!0}}else{const Kt=Ot+4+5.75;rt(ct.wall,ct.atIn,9.6,Kt,[32,22,11.5],yt,ct.id),rt(ct.wall,ct.atIn-5,9.6,Kt+11.5/2+.05,[0,0,0],T,ct.id,new Ks(8.6,8.6,.3,32)).rotateX(Math.PI/2);for(let k=0;k<4;k++)rt(ct.wall,ct.atIn-5,9.6,Kt+11.5/2+.3,[0,0,0],yt,ct.id,new Uh(2.2+k*2.1,.13,6,36));for(const k of[-1,1])rt(ct.wall,ct.atIn+k*11,-2.2,Kt,[2,1.8,11.5+1],T,ct.id);const Ue=n.walls[ct.wall].frameLengthIn,S=ii(n,ct.wall,ct.atIn,Ue,c,d)-11;rt(ct.wall,ct.atIn,S,Y-4,[33,11,8],it)}}return{group:s,width:a,depth:l,ridge:d,eaves:c,walls:kt,porch:F,lid:o,doors:i,ground:dt,low:P}}function j1(n,t){const e=ln(n),i=(t==="front"||t==="back")===Oe(n)&&!e?Em:0,s=n.walls[t].frameLengthIn+i*2,o=(n.eavesMm??1880)*Le,r=(n.ridgeMm??2184)*Le,a=Cm(n,t,s,o,r).flatMap(c=>[[c.u0,c.h0],[c.u1,c.h1]]),l=n.walls[t].openings.map(c=>{const d=pl(c,e,n.summer?Yc(c,n):null);d.u0+=i,d.u1+=i;const h=e||n.summer||c.kind==="door"?0:Math.max(0,d.v1-(Math.min(ii(n,t,d.u0,s,o,r),ii(n,t,d.u1,s,o,r))-1.2));return{o:c,u0:d.u0,u1:d.u1,v0:d.v0-h,v1:d.v1-h}});return{len:s,top:a,boxes:l}}const eo=25.4,Qn=115,Or=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Mi="#243f34",Fo="#5b6452",K1="#e6e7e1",Gf="#cfe3ee",Z1="#e05f24",J1="#f5c542",Zs={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};function Q1(n,t,e){const i=n.walls[t].frameLengthIn*eo,s=e.fromLeftIn*eo,o=s+e.widthIn*eo;return t==="back"||t==="right"?[i-o,i-s]:[s,o]}function tb(n){var s,o,r,a,l,c,d;const t=h=>Number(h)||0,e=h=>({...h,x:t(h.x),y:t(h.y),w:t(h.w),d:t(h.d)}),i=h=>[t(h[0]),t(h[1])];return{partitions:(s=n.partitions)==null?void 0:s.map(e),fittings:(o=n.fittings)==null?void 0:o.map(e),doors:(r=n.doors)==null?void 0:r.filter(h=>h.open in Zs&&h.shut in Zs).map(h=>({...h,x:t(h.x),y:t(h.y),w:t(h.w)})),rooms:(a=n.rooms)==null?void 0:a.map(h=>({...h,x:t(h.x),y:t(h.y)})),sockets:(l=n.sockets)==null?void 0:l.map(i),spots:(c=n.spots)==null?void 0:c.map(i),switches:(d=n.switches)==null?void 0:d.map(i),consumer:n.consumer&&i(n.consumer)}}const eb={left:900,right:900,top:800,bottom:1150};function nb(n){var p,_;const t=n.walls.front.frameLengthIn*eo,e=n.walls.left.frameLengthIn*eo,i=tb(((p=n.studio)==null?void 0:p.plan)??{}),s=[],o=eb,r=(m,g,u,x,w,v="")=>s.push(`<rect x="${m}" y="${g}" width="${u}" height="${x}" fill="${w}" ${v}/>`),a=(m,g,u,x=105,w="")=>s.push(`<text x="${m}" y="${g}" font-size="${x}" text-anchor="middle" fill="${Mi}" ${w}>${Or(u)}</text>`),l=(m,g="",u=Mi)=>s.push(`<path d="${m}" fill="none" stroke="${u}" stroke-width="12" ${g}/>`);r(0,0,t,e,Mi),r(Qn,Qn,t-2*Qn,e-2*Qn,"#fbf7ee");for(const m of i.fittings??[]){const g=m.notIncluded?'stroke="#a3a69b" stroke-width="10" stroke-dasharray="46 34"':'stroke="#9a9d92" stroke-width="12"',u=m.notIncluded?"none":K1;if(m.kind==="wc"?(r(m.x+m.w*.08,m.y,m.w*.84,m.d*.3,u,`rx="25" ${g}`),s.push(`<ellipse cx="${m.x+m.w/2}" cy="${m.y+m.d*.64}" rx="${m.w*.4}" ry="${m.d*.36}" fill="${u}" ${g}/>`)):m.kind==="basin"?s.push(`<circle cx="${m.x+m.w/2}" cy="${m.y+m.d/2}" r="${m.w/2}" fill="${u}" ${g}/>`):r(m.x,m.y,m.w,m.d,u,g),m.kind==="shower"&&l(`M${m.x} ${m.y+m.d} L${m.x+m.w} ${m.y}`,m.notIncluded?'stroke-dasharray="46 34"':"","#a3a69b"),m.label){const x=m.x+m.w/2+35,w=m.y+m.d/2;s.push(`<text transform="translate(${x} ${w}) rotate(-90)" font-size="105" font-weight="700" text-anchor="middle" fill="${Mi}">${Or(m.label)}</text>`,`<text transform="translate(${x+125} ${w}) rotate(-90)" font-size="88" text-anchor="middle" ${m.notIncluded?'font-weight="700" fill="#b3402a">NOT INCLUDED':`fill="${Fo}">`}</text>`)}}for(const m of i.partitions??[])r(m.x,m.y,m.w,m.d,Fo);const c=(m,g,u,x,w)=>{const[v,E]=[m+x[0]*u,g+x[1]*u],[R,T]=[m+w[0]*u,g+w[1]*u];l(`M${m} ${g} L${v} ${E}`),l(`M${v} ${E} A${u} ${u} 0 0 ${x[0]*w[1]-x[1]*w[0]>0?1:0} ${R} ${T}`,'stroke-dasharray="40 30"')};for(const m of i.doors??[])c(m.x,m.y,m.w,Zs[m.open],Zs[m.shut]);for(const m of["front","back","left","right"])for(const g of n.walls[m].openings){const[u,x]=Q1(n,m,g),w=m==="front"||m==="back",v=(u+x)/2,E=`${Math.round(g.widthIn*eo)} x ${Math.round(g.heightIn*eo)}`,R=m==="front"?e-Qn:m==="right"?t-Qn:0,T=(y,M="")=>w?r(u,R,x-u,Qn,y,M):r(R,u,Qn,x-u,y,M);if(g.kind==="door"){T("#fbf7ee");const y=g.hinges==="L";m==="front"&&c(y?u:x,e,x-u,Zs.down,y?Zs.right:Zs.left)}else T("#fff"),w?r(u,R+22,x-u,Qn-44,Gf,`stroke="${Mi}" stroke-width="10"`):r(R+22,u,Qn-44,x-u,Gf,`stroke="${Mi}" stroke-width="10"`),g.casement&&l(w?`M${v} ${R+22} v${Qn-44}`:`M${R+22} ${v} h${Qn-44}`);const I=m==="front"?e+(g.kind==="door"?x-u+130:150):-75;w?(a(v,I,E),g.kind==="door"&&a(v,I+115,`opens out, hinged ${g.hinges==="L"?"left":"right"}`,88,'fill-opacity="0.75"')):s.push(`<text transform="translate(${m==="left"?-70:t+150} ${v}) rotate(-90)" font-size="105" text-anchor="middle" fill="${Mi}">${E}</text>`)}for(const[m,g]of i.spots??[])s.push(`<circle cx="${m}" cy="${g}" r="62" fill="${J1}" stroke="#8a6d00" stroke-width="10"/>`);(i.sockets??[]).forEach(([m,g],u)=>{r(m-68,g-68,136,136,Z1,'rx="22"'),s.push(`<text x="${m}" y="${g+36}" font-size="100" font-weight="700" text-anchor="middle" fill="#fff">${u+1}</text>`)});for(const[m,g]of i.switches??[])s.push(`<circle cx="${m}" cy="${g}" r="58" fill="#fff" stroke="${Mi}" stroke-width="14"/><text x="${m}" y="${g+30}" font-size="82" font-weight="700" text-anchor="middle" fill="${Mi}">S</text>`);if(i.consumer){const[m,g]=i.consumer;r(m-95,g-66,190,132,Fo,'rx="14"'),s.push(`<text x="${m}" y="${g+32}" font-size="86" font-weight="700" text-anchor="middle" fill="#fff">CU</text>`)}for(const m of i.rooms??[]){if(m.x<0){s.push(`<text transform="translate(-70 ${m.y}) rotate(-90)" font-size="100" font-weight="700" text-anchor="middle" fill="${Mi}">${Or(m.name)}</text>`),(m.lines??[]).forEach((g,u)=>s.push(`<text transform="translate(${-200-u*120} ${m.y}) rotate(-90)" font-size="82" text-anchor="middle" fill="${Fo}">${Or(g)}</text>`));continue}a(m.x,m.y,m.name,150,'font-weight="700"'),(m.lines??[]).forEach((g,u)=>a(m.x,m.y+150+u*125,g,100,'fill-opacity="0.75"'))}const d=`stroke="${Fo}" stroke-width="9"`,h=`fill="${Fo}"`;s.push(`<path d="M0 -330 H${t} M0 -380 v100 M${t} -380 v100 M${t+420} 0 V${e} M${t+370} 0 h100 M${t+370} ${e} h100" fill="none" ${d}/>`);const f=m=>Math.round(m).toLocaleString("en-GB");return s.push(`<text x="${t/2}" y="-400" font-size="125" text-anchor="middle" ${h}>${f(t)}${(_=n.studio)!=null&&_.onSite?` (${Or(n.studio.onSite)})`:""}</text>`,`<text transform="translate(${t+580} ${e/2}) rotate(-90)" font-size="125" text-anchor="middle" ${h}>${f(e)}</text>`),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-900 -800 ${t+o.left+o.right} ${e+o.top+o.bottom}" font-family="Inter, 'Segoe UI', Arial, sans-serif">${s.join("")}</svg>`}const $h={kind:"shed",model:"Kelmarsh",roof:"apex",clad:"shiplap",length:8,gable:6,extraIn:0,door:"single",treatment:"complete",paint:null,felt:"20kg",verandahFt:0,picks:{},metres:!1},Er={single:{type:"d_std",label:"Standard Shed Door",widthIn:25.98,button:"26 Inch"},stable:{type:"d_stable",label:"Stable Door (26in)",widthIn:25.98,button:"26 Inch Stable"},wide:{type:"d_std30",label:"Standard Shed Door (30in)",widthIn:30,button:"30 Inch"},double:{type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,button:"53 Inch Double"},sd2:{type:"d_sd_dbl",label:"Super Duty Double Door",widthIn:60.5,button:"60 Inch Double, standard"},sd:{type:"d_sd",label:"Super Duty Door",widthIn:30,button:"30 Inch Single"}},pr={weatherboard:{button:"Weatherboard (Overlap)",record:"Weatherboard"},shiplap:{button:"Shiplap T&G",record:"Shiplap T&G"},heavy:{button:"Heavy Duty T&G (Flat)",record:"Heavy Duty T&G"},super:{button:"Super Duty 22mm Loglap",record:"22mm Loglap (Super Duty)"}},mr={pent:"Pent",rpent:"Reverse Pent",apex:"Apex",rapex:"Reverse Apex"},ib=[[0,"Standard Height"],[4,"+4in Extra Height"],[8,"+8in Extra Height"],[12,"+12in Extra Height"]],Vo={Kelmarsh:{length:8,gable:8,roof:"apex"},Elkington:{length:8,gable:8,roof:"apex"},Welford:{length:12,gable:8,roof:"pent"},Stamford:{length:6,gable:8,roof:"apex"}},Vf=n=>{try{return JSON.parse(decodeURIComponent(escape(atob(n.slice(0,12e3).replace(/-/g,"+").replace(/_/g,"/")))))}catch{return null}};function Wf(n,t=""){const e=Vf(n),i=t?Vf(t):null;e&&i&&typeof i=="object"&&!Array.isArray(i)&&(e.o={...e.o??{},...i});const s=+(e==null?void 0:e.w),o=+(e==null?void 0:e.d),r=["pent","rpent","apex","rapex"].find(h=>h===(e==null?void 0:e.r)),a={weatherboard:"weatherboard",shiplap:"shiplap",hd_tg:"heavy",loglap:"super"}[e==null?void 0:e.c];if(!(s>=3&&s<=40&&o>=3&&o<=40)||!r||!a)return null;const l={h4:4,h8:8,h12:12}[e.h]??0,c=r==="apex"||r==="rapex",d={length:c?o:s,gable:c?s:o};if(e.b==="summer"){const h=["Kelmarsh","Elkington","Welford","Stamford"].find(f=>f.toLowerCase()===e.sm);return h?{kind:"summer",model:h,roof:r,clad:a==="heavy"?"heavy":"shiplap",extraIn:l,...d,...Xf(e)}:null}return e.b==="shed"||e.b==="potting"?{kind:e.b,roof:r,clad:a,extraIn:l,...d,...Xf(e)}:null}function Xf(n){const t={},e={};typeof n.p=="string"&&n.p!=="natural"&&(t.paint=n.p.replace(/_/g," ").replace(/\b[a-z]/g,i=>i.toUpperCase()));for(const[i,s]of Object.entries(n.o&&typeof n.o=="object"&&!Array.isArray(n.o)?n.o:{})){const o=(Array.isArray(s)?s:[s]).filter(a=>typeof a=="string").flatMap(a=>a.split(/,\s+|\s\|\s/)).map(a=>a.replace(/\s*[([][^()[\]]*£[^()[\]]*[)\]]\s*$/,"").trim()).filter(Boolean),r=o[0];r&&(/^treatment/i.test(i)?/base/i.test(r)&&(t.treatment="base"):/paint/i.test(i)?/^no/i.test(r)||(t.paint=r):/^door$/i.test(i)?t.door=/stable/i.test(r)?"stable":/53|double/i.test(r)?"double":/\b30\b/.test(r)?"wide":"single":/felt/i.test(i)?t.felt=/epdm|rubber/i.test(r)?"epdm":/40|heavy/i.test(r)?"40kg":"20kg":/veranda|balcony/i.test(i)?t.verandahFt=parseInt(r,10)||0:/^(cladding|type)$/i.test(i)?/heavy/i.test(r)&&(t.clad="heavy"):/^roof ?type$|opening window/i.test(i)||(e[i]=o))}return Object.keys(e).length&&(t.picks=e),t}const tc=n=>n.roof==="apex"?n.gable:n.length,ec=n=>n.roof==="apex"?n.length:n.gable;function sb(n,t){n.roof==="apex"?n.gable=t:n.length=t}function ob(n,t){n.roof==="apex"?n.length=t:n.gable=t}const qf=n=>n.roof==="pent"||n.roof==="rpent",rb=n=>(n.roof==="apex"?ch(n.gable):lh(n.length))-2*Ft,jd=(n,t)=>Er[t].widthIn<=rb(n)+.01&&(t!=="double"||n.kind!=="potting"),Lm=n=>n.clad==="weatherboard"&&n.kind==="shed"&&n.gable<10&&n.extraIn<8;function ji(n){const t=[];if(n.kind==="summer"&&(n.clad!=="heavy"&&(n.clad="shiplap"),n.roof==="rpent"&&(n.roof="pent"),n.roof==="rapex"&&(n.roof="apex")),n.kind==="potting"&&(n.clad==="weatherboard"&&(n.clad="shiplap"),n.roof==="rpent"&&(n.roof="pent"),n.roof==="rapex"&&(n.roof="apex")),(n.roof==="rpent"||n.roof==="rapex")&&Lm(n)&&(n.roof=n.roof==="rpent"?"pent":"apex",t.push("The low side of a weatherboard shed is too low for a door, so the door has gone back on the high side. Add 8in of height to have it reversed.")),n.kind!=="summer"){const e=n.clad==="super"&&n.kind==="shed";if(e&&!/^sd/.test(n.door)?n.door="sd2":!e&&/^sd/.test(n.door)&&(n.door="single"),!jd(n,n.door)){const i=(e?["sd","single"]:["wide","single"]).find(s=>jd(n,s))??"single";i!==n.door&&(n.door=i,t.push("That door is too wide for this size, so it's gone back to a smaller one."))}}return n.kind==="shed"&&n.clad==="super"&&n.felt==="20kg"&&(n.felt="40kg"),(n.kind!=="summer"||n.model==="Stamford")&&(n.verandahFt=0),t}function Nl(n,t){n.cladding=pr[t.clad].record,n.treatment=t.paint??(t.treatment==="complete"||t.kind==="summer"?"Complete 'golden brown' treatment":t.treatment==="base"?"Base Only":"No"),n.covering=t.felt==="epdm"?"EPDM rubber":t.felt==="40kg"?"Black 40kg felt":"Green mineral felt",Object.values(t.picks).some(i=>i.some(s=>/ground\s*screw/i.test(s)))?n.groundScrews=!0:delete n.groundScrews,t.metres?n.metres=!0:delete n.metres,n.summer&&(t.verandahFt?n.summer.verandahFt=t.verandahFt:delete n.summer.verandahFt);const e=Pm(t);return n.eavesMm=e.eavesMm+t.extraIn*25.4,n.ridgeMm=e.ridgeMm+t.extraIn*25.4,n}const ab=n=>({...n,extraIn:0});function Pm(n){if(n.kind==="summer")return _p({model:n.model,lengthFt:n.length,widthFt:n.gable,cladding:pr[n.clad].record,roof:qf(n)?"pent":"apex"});const t=`${n.length} x ${n.gable}`,e=Er[n.door],i=a=>lb(_h({size:t,roof:a,cladding:pr[n.clad].record,door:e}));if(n.kind==="potting")return cb(n,i(qf(n)?"pent":"apex"));if(n.roof==="apex"||n.roof==="pent")return i(n.roof);const s=i("pent"),o=s.walls.front.openings;if(n.roof==="rpent")return s.roof="reverse pent",s.walls.front.openings=[],s.walls.back.openings=o,s;const r=i("apex");return r.walls.front.openings=[],r.walls.right.openings=o,r}function lb(n){for(const t of ie)for(let e=0;e<12&&n.walls[t].openings.some(i=>i.kind==="window")&&!(!ah(n).some(a=>a.startsWith(t))&&!mh(n).some(a=>a.startsWith(t)));e++){const i=ci(n);if(fh(i,t,"left").ok){n.walls[t].openings=i.walls[t].openings;break}const s=n.walls[t].openings,o=s.filter(a=>a.kind==="window").sort((a,l)=>a.fromLeftIn-l.fromLeftIn).pop(),r=(o.panes??1)-1;r?Object.assign(o,{panes:r,widthIn:Math.round(In[r]*100)/100,type:`joinery_window_${r}_pane`,label:`${r}-pane window`}):s.splice(s.indexOf(o),1)}return n}function cb(n,t){const e=n.roof==="pent"?"front":"left",i={kind:"door",...Er[n.door],heightIn:68.5,fromLeftIn:0,hinges:"R"};delete i.button,t.potting=!0;for(const h of ie)t.walls[h].openings=[];const s=n.roof==="pent"?"right":"front",o=n.roof==="pent"?"left":"back",r=Ft,a=t.walls[s].frameLengthIn,l=h=>({...Mp(!1),fromLeftIn:Math.round(h*100)/100}),c=a-r-i.widthIn,d=r*2+Hr;i.fromLeftIn=Math.round((n.roof==="pent"?c:d<=c?Math.max((a-i.widthIn)/2,d):c)*100)/100,t.walls[s].openings=[...i.fromLeftIn-2*r>=Hr?[l(r)]:[],i],a>=Hr+2*r&&(t.walls[o].openings=[l(a-r-Hr)]);for(let h=4;h>0&&(t.walls[e].openings=Array.from({length:h},(f,p)=>l(p*1e3)),!fh(t,e,"middle").ok);h--)t.walls[e].openings=[];return t}const db=n=>Tp(Nl(Pm(ab(n)),n)),kl="https://insheds.co.uk/products/",hb={"weatherboard apex":"weatherboard-apex","weatherboard pent":"weatherboard-pent","shiplap apex":"shiplap-apex","shiplap pent":"shiplap-pent","heavy apex":"heavy-duty-apex","heavy pent":"heavy-duty-pent","super apex":"super-duty-apex","super pent":"super-duty-apex","potting apex":"potting-shed-apex-1","potting pent":"potting-shed-pent",Kelmarsh:"summerhouse-kelmarsh-summer-room-shiplap",Elkington:"summerhouse-elkington-summer-room",Welford:"welford-summerhouse",Stamford:"summerhouse-stamford"};function Dm(n){const t=n.roof==="pent"||n.roof==="rpent"?"pent":"apex";return hb[n.kind==="summer"?n.model:n.kind==="potting"?`potting ${t}`:`${n.clad} ${t}`]??null}function ub(n,t){let e=t;const i=()=>{throw new Error(`can't read the options at ${e}`)},s=()=>{for(;;){for(;/\s/.test(n[e]??"");)e++;if(n.startsWith("//",e))for(;e<n.length&&n[e]!==`
`;)e++;else if(n.startsWith("/*",e)){const a=n.indexOf("*/",e);e=a<0?i():a+2}else return}},o=()=>{const a=n[e++];let l="";for(;;){e>=n.length&&i();const c=n[e++];if(c===a)return l;if(c!=="\\"){l+=c;continue}const d=n[e++];d==="u"?(l+=String.fromCharCode(parseInt(n.slice(e,e+4),16)),e+=4):d==="x"?(l+=String.fromCharCode(parseInt(n.slice(e,e+2),16)),e+=2):d!==`
`&&(l+={n:`
`,t:"	",r:"\r",b:"\b",f:"\f"}[d]??d)}},r=()=>{s();const a=n[e];if(a==="["){const c=[];for(e++;;){if(s(),n[e]==="]")return e++,c;if(n[e]===","){e++;continue}c.push(r()),s(),n[e]!==","&&n[e]!=="]"&&i()}}if(a==="{"){const c=Object.create(null);for(e++;;){if(s(),n[e]==="}")return e++,c;if(n[e]===","){e++;continue}let d;if(n[e]==='"'||n[e]==="'")d=o();else{const h=/^[\w$-]+/.exec(n.slice(e,e+80));h||i(),d=h[0],e+=d.length}s(),n[e++]!==":"&&i(),c[d]=r(),s(),n[e]!==","&&n[e]!=="}"&&i()}}if(a==='"'||a==="'"||a==="`")return o();const l=/^-?[\w.+$]+/.exec(n.slice(e,e+60));return l||i(),e+=l[0].length,{true:!0,false:!1,null:null,undefined:void 0}[l[0]]??(isNaN(Number(l[0]))?null:/^(true|false|null|undefined)$/.test(l[0])?!1:Number(l[0]))};return r()}const Yf=n=>{try{return JSON.parse(String(n??""))}catch{return null}};function Um(n,t,e,i){var o,r,a,l;const s="option_sets_searchable";for(let c=n.indexOf(s);c>=0;c=n.indexOf(s,c+s.length)){const d=n.indexOf("=",c+s.length);if(d<0||d-c-s.length>9)continue;const h=n.indexOf("[",d);let f;try{f=ub(n,h)}catch{continue}const p=(o=f.filter(u=>{var x,w,v;return(v=(w=(x=u==null?void 0:u.conditions)==null?void 0:x.option_set_products)==null?void 0:w.some)==null?void 0:v.call(w,E=>(E==null?void 0:E.product_id)===`gid://shopify/Product/${t}`)}).sort((u,x)=>{var w,v;return(+((w=x==null?void 0:x.data)==null?void 0:w.option_set_id)||0)-(+((v=u==null?void 0:u.data)==null?void 0:v.option_set_id)||0)})[0])==null?void 0:o.data;if(!Array.isArray(p==null?void 0:p.options))continue;i&&(i.id=p.option_set_id===void 0?void 0:String(p.option_set_id));const _=u=>Array.isArray(u==null?void 0:u.option_types)&&u.option_types.length>0,m=u=>{const x=String(u.title??"").replace(/balcony/gi,"Verandah"),w=u.option_types.length===1,v=u.type==="checkbox"||+u.multi_select==1||!+u.is_required&&w&&!/paint/i.test(x);return{title:x,multi:v,values:u.option_types.filter(E=>!(v&&/opening window/i.test(E.label??""))).map(E=>{var R;return{label:String(E.label??"").replace(/balcony/gi,"Verandah"),price:+E.additional_price||0,def:!!E.is_default,colour:(R=/#[0-9a-f]{6}/i.exec(String(E.color_code??E.colour_code??"")))==null?void 0:R[0]}})}},g={};for(const u of p.options){if(u.type!=="group")continue;const x=(a=(((r=Yf(u.conditions_serialized))==null?void 0:r.conditionOptions)??[]).find(v=>v.id==="variant"))==null?void 0:a.value;if(!x)continue;const w=((l=Yf(u.metadata))==null?void 0:l.childOptions)??[];g[x]=w.map(v=>p.options.find(E=>E.id===v)).filter(_).map(m)}if(!Object.keys(g).length&&!p.options.some(u=>u.type==="group"))for(const u of e)g[u]=p.options.filter(x=>x.is_active_option!==0&&_(x)).map(m);return g}return null}const tl={};function fb(n){return tl[n]??(tl[n]=(async()=>{const t=async a=>{const l=await fetch(a,{credentials:"omit",signal:AbortSignal.timeout(15e3)});if(!l.ok)throw new Error(`${l.status}`);return l},[e,i]=await Promise.all([t(`${kl}${n}.js`).then(a=>a.json()),t(`${kl}${n}`).then(a=>a.text())]),s=(e.variants??[]).flatMap(a=>{const l=/^\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*$/i.exec(a.title??"");return l?[{title:a.title,a:Math.max(+l[1],+l[2]),b:Math.min(+l[1],+l[2]),pounds:a.price/100,id:a.id,first:+l[1]}]:[]}),o={},r=Um(i,e.id,s.map(a=>a.title),o);if(!s.length||!r)throw new Error("no prices on the page");return{variants:s,groups:r,setId:o.id}})().catch(t=>{throw delete tl[n],t}))}function nc(n,t){const e=Math.max(t.length,t.gable),i=Math.min(t.length,t.gable);return n.variants.find(s=>s.a===e&&s.b===i)??n.variants.filter(s=>s.a>=e&&s.b>=i).sort((s,o)=>s.a*s.b-o.a*o.b||s.pounds-o.pounds)[0]??null}function ya(n,t){const e=nc(n,t),i=t.length*t.gable;if(e)return n.groups[e.title]??[];const s=[...n.variants].sort((o,r)=>Math.abs(o.a*o.b-i)-Math.abs(r.a*r.b-i))[0];return(n.groups[s==null?void 0:s.title]??[]).map(o=>({...o,values:o.values.map(r=>({...r,price:0}))}))}const Mn=(n,t)=>t.test(n.title.trim()),Wo=(n,t)=>n.find(e=>Mn(e,t)),Be={treatment:/^treatment/i,paint:/paint/i,door:/^door$/i,felt:/roof(ing)? felt/i,roof:/^roof ?type$/i,opening:/opening window/i,verandah:/verandah|veranda/i,cladding:/^(cladding|type)$/i},Hh=n=>/stable/i.test(n)?"stable":/53|double/i.test(n)?"double":/\b30\b/.test(n)?"wide":/\b26\b/.test(n)?"single":null,Ol=n=>/epdm|rubber/i.test(n)?"epdm":/40|heavy/i.test(n)?"40kg":"20kg",Fl=n=>/15\s*mm\s*heavy\s*duty/i.test(n.label),Nm=(n,t)=>t.values.find(e=>n.clad==="heavy"?/heavy/i.test(e.label):n.clad==="super"?/super|loglap/i.test(e.label):/shiplap/i.test(e.label)),pb={"4x3":[1,0],"4x4":[1,1],"5x5":[2,1],"6x4":[2,2],"7x5":[3,2],"6x6":[2,1],"8x5":[4,2],"8x6":[4,3],"7x7":[3,2],"9x7":[4,3],"10x6":[4,3],"8x8":[4,3],"10x8":[4,3],"12x8":[6,4],"12x5":[4,4],"14x8":[6,5]},Kd=n=>/toughened/i.test(n.label);function km(n,t,e){var s;const i=t?(s=pb[`${t.a}x${t.b}`])==null?void 0:s[e.roof==="pent"||e.roof==="rpent"?1:0]:0;return i&&n.price?Math.round(n.price/i*100)/100:n.price?8:0}const jf=n=>ie.reduce((t,e)=>t+n.walls[e].openings.reduce((i,s)=>i+(s.kind==="window"?s.panes??1:0),0),0),mb=n=>ie.some(t=>n.walls[t].openings.some(e=>e.kind==="window"&&e.opening));function Gh(n,t){const e=ya(n,t),i=[],s=Wo(e,Be.paint),o=Wo(e,Be.door),r=Wo(e,Be.felt),a=Wo(e,Be.verandah);return e.length&&(t.paint&&!(s!=null&&s.values.some(l=>l.label===t.paint))&&(t.paint=null,i.push("We don't hand paint this one, so the paint has come off.")),o&&!/^sd/.test(t.door)&&!o.values.some(l=>Hh(l.label)===t.door)&&(t.door="single",i.push("That door isn't offered at this size, so it's gone back to the 26 inch one.")),r&&!r.values.some(l=>Ol(l.label)===t.felt)&&(t.felt=Ol(r.values[0].label),i.push("That roof covering isn't offered on this one, so it's gone back to the standard felt.")),t.verandahFt&&!(a!=null&&a.values.some(l=>parseInt(l.label,10)===t.verandahFt))&&(t.verandahFt=0,i.push("There's no verandah on this one."))),i}function Vh(n,t,e,i){var g;const s=nc(n,t);if(!s)return{total:null,lines:[],why:"This is bigger than our standard sizes. We'll quote for your complete design."};const o=ya(n,t),r=t.kind==="summer"?`${t.model} summer house`:t.kind==="potting"?"Potting shed":`${{weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy duty",super:"Super Duty"}[t.clad]} shed`,a=`${Math.max(t.length,t.gable)} x ${Math.min(t.length,t.gable)}`,l=s.a===Math.max(t.length,t.gable)&&s.b===Math.min(t.length,t.gable),c=[{label:`${r}, ${a}${l?"":", made to size"}`,price:s.pounds}],d=[];let h=s.pounds;const f=(u,x)=>{x>0&&c.push({label:u,price:Math.round(x*100)/100})};if(t.extraIn){const u=Math.round(s.pounds*5*(t.extraIn/4))/100;f(`${t.extraIn}in extra height`,u),d.push({title:"Extra height",label:`+${t.extraIn}in Extra Height`,price:u})}let p;for(const u of o){let x;if(!Mn(u,Be.roof)){if(Mn(u,Be.opening)){if(t.kind==="summer"&&t.model==="Stamford"&&mb(i)){const w=((g=u.values.find(v=>/^yes/i.test(v.label)))==null?void 0:g.price)??0;f("Opening windows",w),d.push({title:"Opening joinery windows",label:"Yes",price:w})}continue}if(Mn(u,Be.paint))x=t.paint?u.values.find(w=>w.label===t.paint):void 0;else if(Mn(u,Be.treatment))x=t.paint?void 0:u.values.find(w=>(t.treatment==="complete"?/complete/i:t.treatment==="base"?/base/i:/^no\b/i).test(w.label));else if(Mn(u,Be.door))x=u.values.find(w=>Hh(w.label)===t.door);else if(Mn(u,Be.felt))x=u.values.find(w=>Ol(w.label)===t.felt);else if(Mn(u,Be.verandah))x=t.verandahFt?u.values.find(w=>parseInt(w.label,10)===t.verandahFt):void 0;else if(Mn(u,Be.cladding))x=Nm(t,u);else{const w=t.picks[u.title]??(u.multi?[]:u.values.filter(v=>v.def).map(v=>v.label));for(const v of u.values)if(w.includes(v.label)){const E=Kd(v)?km(v,s,t)*jf(i):v.price;f(Kd(v)?`Toughened glass, ${jf(i)} panes`:u.multi||/delivery/i.test(u.title)?v.label:`${u.title}: ${v.label}`,E),/^no(ne)?\b/i.test(v.label)||d.push({title:u.title,label:v.label,price:Math.round(E*100)/100})}if(t.kind==="summer"&&t.clad==="heavy"){const v=u.values.find(Fl);v&&(f("15mm heavy duty cladding",v.price),h+=v.price)}continue}x&&Mn(u,Be.cladding)?h+=x.price:x&&!/^no\b/i.test(x.label)&&d.push({title:Mn(u,Be.paint)?"Hand Painted":u.title,label:x.label,price:x.price}),x&&f(Mn(u,Be.paint)?`Hand painted ${x.label}`:Mn(u,Be.felt)?t.felt==="epdm"?"EPDM rubber roof":`${x.label} felt`:Mn(u,Be.door)?`${x.label} door`:x.label,x.price)}}t.kind==="summer"&&t.model!=="Stamford"&&t.clad==="heavy"&&!o.some(u=>u.values.some(Fl))&&(p="Heavy duty on this summer house is priced by the office.");const _=gh(e,i,{openers:!(t.kind==="summer"&&t.model==="Stamford")});t.kind!=="summer"&&/^sd/.test(t.door)&&d.push({title:"Door",label:t.door==="sd2"?"Super Duty Double Door":"Super Duty Door",price:0});for(const u of _.priced??[])c.push({label:u.label,price:u.price}),d.push({title:"Builder extras",label:u.what,price:u.price,n:u.n});const m=c.find(u=>/golden brown|^complete$/i.test(u.label));return m&&(c[0]={label:`${c[0].label}, treated golden brown`,price:Math.round((c[0].price+m.price)*100)/100},c.splice(c.indexOf(m),1)),p?{total:null,lines:[],why:p}:{total:Math.round(c.reduce((u,x)=>u+x.price,0)*100)/100,lines:c,base:h,chosen:d}}const Is=n=>`£${n.toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2})}`,gb=n=>/loglap/i.test(n)?"loglap":/heavy/i.test(n)?"heavy":/cedar/i.test(n)?"cedar":/composite/i.test(n)?"composite":null,el={};function _b(n){const t=`${n.toLowerCase()}-studio`;return el[t]??(el[t]=(async()=>{const e=async r=>{const a=await fetch(r,{credentials:"omit",signal:AbortSignal.timeout(15e3)});if(!a.ok)throw new Error(`${a.status}`);return a},[i,s]=await Promise.all([e(`${kl}${t}.js`).then(r=>r.json()),e(`${kl}${t}`).then(r=>r.text())]),o=vb(i);if(!o.length)throw new Error("no sizes");return{variants:o,groups:Um(s,i.id,[...new Set(o.map(r=>`${r.length}x${r.depth}`))])??{}}})().catch(e=>{throw delete el[t],e}))}function vb(n){return(n.variants??[]).flatMap(t=>{var o;const e=/^\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*$/i.exec(t.option1??""),i=gb(t.option2??""),s=(o=/^\s*(essential|plus|ultimate)/i.exec(t.option3??""))==null?void 0:o[1].toLowerCase();return e&&i&&s&&t.available!==!1?[{id:+t.id,length:+e[1],depth:+e[2],clad:i,pack:s,pounds:+t.price/100,was:(+t.compare_at_price||0)/100}]:[]})}const Wh=(n,t,e=t.pack)=>n.variants.find(i=>i.length===t.length&&i.depth===t.depth&&i.clad===t.clad&&i.pack===e)??null,Ma=(n,t)=>!n||n.variants.some(e=>e.length===t.length&&e.depth===t.depth);function Om(n,t){const e=[...n.variants].sort((i,s)=>Math.abs(i.length-t.length)+Math.abs(i.depth-t.depth)-Math.abs(s.length-t.length)-Math.abs(s.depth-t.depth))[0];return e?n.groups[`${e.length}x${e.depth}`]??[]:[]}const Xh=(n,t)=>Om(n,t).flatMap(e=>e.values).find(e=>/ground\s*screw/i.test(e.label))??null,ml=(n,t,e)=>{var i;return n?((i=Om(n,t).find(s=>e.test(s.title)))==null?void 0:i.values)??[]:[]},Ji=n=>`£${n.toLocaleString("en-GB",Number.isInteger(n)?{}:{minimumFractionDigits:2,maximumFractionDigits:2})}`,ei=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Qe=(n,t,e,i=!1,s="")=>`<button type="button" class="optbtn${i?" sel":""}" data-c="${n}" data-v="${ei(t)}"${i?' aria-pressed="true"':""}${s}>${e}</button>`,kn=(n,t="")=>`<div class="optrow${t}">${n}</div>`,Wn=n=>`<div class="plbl">${ei(n)}</div>`,gr=n=>`<div class="tip">${n}</div>`,qr=n=>n>0?` <span class="pr">+${Is(n)}</span>`:"",Fr=(n,t,e,i)=>`<details class="acc" ${n.open.has(t)?"open":""} data-sec="${t}"><summary>${e}</summary><div class="accbody">${i}</div></details>`;function Fm(n){return`<div class="topchoice">${Wn("Building type")}${kn(Qe("kind","shed","Shed",n==="shed")+Qe("kind","summer","Summer House",n==="summer")+Qe("kind","potting","Potting Shed",n==="potting"))}
    ${kn(Qe("kind","garden","Garden Rooms",n==="garden"))}</div>`}function xb(n,t,e){if(n.state==="loading")return'<b class="big-price wait">Getting the price</b>';if(!n.product)return`<b class="big-price">Contact us for a price</b><small>We couldn't reach the price list just now. Your design still works.</small>`;const i=Vh(n.product,n.c,t,n.rec);return i.total===null?`<b class="big-price">Contact us for a quote</b><small>${ei(i.why)}</small>`:`<b class="big-price">${Is(i.total)}</b><button type="button" class="link" data-c="summary" aria-expanded="${e}">${e?"Hide what's included ▴":"See what's included ▾"}</button>
    ${e?`<div class="sum">${i.lines.map(s=>`<div><span>${ei(s.label)}</span><span>${Is(s.price)}</span></div>`).join("")}</div>`:""}`}function wb(n){const{c:t}=n,e=t.metres,i=o=>e?(o*.3048).toFixed(2):String(Math.round(o*100)/100),s=(o,r,a)=>`<label class="field"><span>${r} (${e?"m":"ft"})</span><input type="number" name="${o}" value="${i(a)}" min="${e?.9:3}" max="${e?12:40}" step="${e?.1:1}" inputmode="decimal"></label>`;return kn(Qe("unit","ft","Feet",!e)+Qe("unit","m","Metres",e))+`<div class="fields">${s("width","Width",tc(t))}${s("depth","Depth",ec(t))}</div>`}function yb(n){const{rec:t,c:e}=n,i=Rg(t),s=Ig(t),o=_a(t)&&!t.summer&&!t.potting,r=(c,d,h,f)=>kn(`${Qe(c,"-1","−",!1,` aria-label="${h}"`)}<span class="optbtn sel count" aria-live="polite">${d}</span>${Qe(c,"1","+",!1,` aria-label="${f}"`)}`);let a=Wn("Windows")+r("windows",`${i} window${i===1?"":"s"}`,"One fewer window","One more window")+gr(o?"Windows side by side are made as one frame of up to four. Drag a window along its wall to move it.":"Use + and − to change how many, then drag them along the walls to where you want them.");const l=ie.filter(c=>t.walls[c].openings.some(d=>d.kind==="window"));if(l.length){const c=d=>Oe(t)&&(d==="left"||d==="right")?`${d==="left"?"Left":"Right"} end`:`${d[0].toUpperCase()}${d.slice(1)} wall`;a+=`<div class="aligns">${Wn("Position windows")}${l.map(d=>{const h=t.walls[d].openings.reduce((p,_)=>p+(_.kind==="window"?o?_.panes??1:1:0),0),f=d==="left"?[["right","Towards front"],["middle","Centre"],["left","Towards back"]]:d==="right"?[["left","Towards front"],["middle","Centre"],["right","Towards back"]]:[["left","Towards left"],["middle","Centre"],["right","Towards right"]];return`<div class="atitle">${c(d)} · ${h} window${h===1?"":"s"}</div>${kn(f.map(([p,_])=>Qe("align",`${d}:${p}`,_)).join(""))}`}).join("")}</div>`,a+=Wn("Opening windows")+r("openers",`${s} of ${t.summer||t.potting||!o?i:ie.reduce((d,h)=>d+t.walls[h].openings.filter(f=>f.kind==="window").length,0)} opening`,"One fewer opening window","One more opening window")+gr(`Click any window on the building to choose which ones open.${e.kind==="shed"&&!o?" Standard windows are fixed, so an opening one is made as a joinery window.":""}`)}return a}const Mb={No:"None"};function bb(n){var f,p;const{c:t,product:e}=n,i=e?ya(e,t):Sb(t),s=e?nc(e,t):null;let o=yb(n);const r=_=>Wo(i,_),a=_=>_>4?" wrap":"",l=r(Be.treatment),c=r(Be.paint);if(t.kind==="summer")o+=Wn("Treatment")+gr("Every summer house is treated before it leaves us, so there's nothing to add.");else if(l){const _=((f=l.values.find(g=>/complete/i.test(g.label)))==null?void 0:f.price)??0,m=g=>_>g?` <span class="pr">−${Is(_-g)}</span>`:"";o+=Wn(l.title)+(t.paint?kn('<span class="optbtn sel">Full treatment, included with paint</span>'):kn([...l.values].sort((g,u)=>u.price-g.price).map(g=>{const u=/complete/i.test(g.label)?"complete":/base/i.test(g.label)?"base":"no";return Qe("treatment",u,u==="complete"?"Golden brown, as standard":u==="base"?`Base only${m(g.price)}`:`Untreated${m(g.price)}`,t.treatment===u)}).join("")))}if(c){const _=((p=c.values[0])==null?void 0:p.price)??0;o+=Wn(c.title)+kn(Qe("paint","","None",!t.paint))+`<div class="swatches">${c.values.map(m=>`<button type="button" class="sw${t.paint===m.label?" sel":""}" data-c="paint" data-v="${ei(m.label)}" style="background:${ca[m.label]??m.colour??"#ccc"}" title="${ei(m.label)}" aria-label="${ei(m.label)}"${t.paint===m.label?' aria-pressed="true"':""}></button>`).join("")}</div>`+gr(`${t.paint?`<b>${ei(t.paint)}.</b> `:""}${t.kind==="summer"||t.paint||t.treatment!=="complete",""}${_?`Hand painting is +${Is(_)} at this size${t.kind==="summer"?"":", and includes full treatment"}.`:""}`)}if(t.kind!=="summer"){const _=r(Be.door),m=t.clad==="super"&&t.kind==="shed"?["sd2","sd"]:["single","stable","wide","double"],g=_&&!/^sd/.test(m[0])?_.values.flatMap(u=>{const x=Hh(u.label);return x?[{k:x,label:u.label,price:u.price}]:[]}):m.map(u=>({k:u,label:Er[u].button,price:0}));o+=Wn("Door")+kn(g.filter(u=>jd(t,u.k)).map(u=>Qe("door",u.k,ei(u.label)+qr(u.price),t.door===u.k)).join(""))}const d=r(Be.verandah);d&&t.kind==="summer"&&t.model!=="Stamford"&&(o+=Wn(d.title)+kn(d.values.map(_=>{const m=parseInt(_.label,10)||0;return Qe("verandah",String(m),ei(m?`${m}ft`:"None")+qr(_.price),t.verandahFt===m)}).join("")));const h=r(Be.felt);h&&(o+=Wn(h.title)+kn(h.values.map(_=>{const m=Ol(_.label);return Qe("felt",m,ei(_.label.replace(/ upgrade$/i,""))+qr(_.price),t.felt===m)}).join("")));for(const _ of i){if(Object.values(Be).some(u=>Mn(_,u)))continue;const m=_.values.filter(u=>!Fl(u));if(!m.length)continue;const g=t.picks[_.title]??[];o+=Wn(_.title)+kn(m.map(u=>{const x=_.multi||g.length?g.includes(u.label):u.def||!m.some(v=>v.def)&&u===m[0],w=Kd(u)?u.price?` <span class="pr">+${Is(km(u,s,t))} per window</span>`:"":qr(u.price);return Qe("pick",`${_.multi?"m":"s"}:${_.title}:${u.label}`,ei(Mb[u.label]??u.label)+w,x)}).join(""),a(m.length))}return o}const Sb=n=>{const t=(s,o,...r)=>({title:s,multi:o,values:r.map((a,l)=>({label:a,price:0,def:!o&&l===0}))}),e={title:"Hand Painted",multi:!1,values:[["Anthracite","#343643"],["Battleship Grey","#515662"],["Black","#1e191b"],["Forest Green","#5a685c"],["French Grey","#c8c8ab"],["Gardenia","#fffbe8"],["Light Grey","#c4c3c8"],["Sage Green","#97a58c"]].map(([s,o])=>({label:s,price:0,def:!1,colour:o}))},i=[t("Delivery and Assembly",!1,"Delivery Only","Delivery & Assembly"),t("Groundworks",!0,"Groundscrew Base")];return n.kind==="summer"?[e,t("Verandah",!1,"No Verandah","2' Verandah","3' Verandah","4' Verandah"),t("Roofing Felt",!1,"20kg","40kg","EPDM Rubber roof upgrade"),...i]:[t("Treatment",!1,"No","Base Only","Complete 'golden brown' treatment"),e,t("Roofing Felt",!1,...n.clad==="super"?[]:["20kg"],"40kg","EPDM Rubber roof upgrade"),t("Full Length Shelf",!1,"No","1","2"),t("Add-ons",!0,"3×3 Treated Bearers","Internal Breathable Lining","Toughened Glass"),...i]},Eb='<a class="optbtn" href="https://insheds.co.uk/pages/shed-builder-12026a?old=1&amp;design=eyJ3Ijo4LCJkIjo4LCJoIjoic3RkIiwiciI6ImFwZXgiLCJiIjoic3VtbWVyIiwiYyI6InNoaXBsYXAiLCJwIjoibmF0dXJhbCIsInYiOiJmZWx0X2dyZWVuIiwiYnciOjAsInNtIjoiZWxraW5ndG9uX2Nvcm5lciIsIm8iOnt9LCJpIjpbXX0">Elkington Corner</a>';function Tb(n){const{c:t}=n,e=h=>`<div class="optstack">${h}</div>`,i=Lm(t),s=t.kind==="shed"?["pent","rpent","apex","rapex"]:["pent","apex"],o=n.product?ya(n.product,t):[],r=Wo(o,Be.cladding),a=o.flatMap(h=>h.values).find(Fl),l=h=>{var f;return qr(r&&((f=Nm({...t,clad:h},r))==null?void 0:f.price)||(t.kind==="summer"&&h==="heavy"?(a==null?void 0:a.price)??0:0))},c=t.kind==="summer"?`<div class="topchoice">${Wn("Summer house")}${kn(["Kelmarsh","Elkington","Welford","Stamford"].map(h=>Qe("model",h,h,t.model===h)).join("")+Eb," wrap")}</div>`:"";let d=Fm(t.kind)+c+Fr(n,"size","Size",wb(n))+Fr(n,"height","Height",e(ib.map(([h,f])=>Qe("height",String(h),f,t.extraIn===h)).join(""))+gr("Extra height adds 5% of the building price for every 4in."))+Fr(n,"roof","Roof type",e(s.map(h=>Qe("roof",h,mr[h],t.roof===h,i&&/^r/.test(h)?" disabled":"")).join(""))+(t.kind==="shed"?gr(i?"The low side of a weatherboard shed is 5ft 6in, too low for a door. Add 8in of height to have the roof reversed.":"Reverse Pent has the door on the low side. Reverse Apex has it on the long side, under the eaves."):""));return t.kind==="summer"?d+=`<div class="topchoice">${Wn("Cladding")}${kn(Qe("clad","shiplap","Shiplap 12mm",t.clad!=="heavy")+Qe("clad","heavy","Heavy Duty 15mm"+l("heavy"),t.clad==="heavy"))}</div>`:d+=Fr(n,"clad","Cladding",e((t.kind==="potting"?["shiplap","heavy","super"]:["weatherboard","shiplap","heavy","super"]).map(h=>Qe("clad",h,pr[h].button+l(h),t.clad===h)).join(""))),d+Fr(n,"options","Options &amp; extras",bb(n))}const Nn=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),vs=(n,t,e,i=!1,s="")=>`<button type="button" class="optbtn${i?" sel":""}" data-c="${n}" data-v="${Nn(t)}"${i?' aria-pressed="true"':""}${s}>${e}</button>`,xs=n=>`<div class="plbl">${Nn(n)}</div>`,Kf=n=>`<div class="tip">${n}</div>`,gl=n=>{const t=Math.floor(n+1e-6),e=Math.round((n-t)*12);return e?`${t}ft ${e}in`:`${t}ft`},_l=n=>`${(n*.3048).toFixed(2)}m`,Zd=n=>{const t=n.metres?_l:gl;return`${t(n.length)} x ${t(n.depth)}`},qh=n=>[...Ma(n.product,n.c)?[]:["Your own size"],...e1(n.standard,n.rec)];function Ab(n){const{c:t,product:e}=n,i=qh(n);if(i.length)return`<b class="big-price">Contact us for a quote</b><small>We price these ourselves: ${Nn([...new Set(i)].join(", ").toLowerCase())}. Carry on until it's how you want it, then press the button at the bottom, or call us on <a href="tel:01858575618">01858 575618</a>, and we'll quote for the lot.</small>`;if(n.state==="loading")return'<b class="big-price wait">Getting the price</b>';if(!e)return`<b class="big-price">Contact us for a price</b><small>We couldn't reach the price list just now. Your design still works.</small>`;const s=Wh(e,t),o=t.base?Xh(e,t):null;return s?`<b class="big-price">${Ji(s.pounds+((o==null?void 0:o.price)??0))}</b><small>${t.model} Studio ${Zd(t)}, ${Ci[t.clad].label}, ${Li[t.pack].label}${o?` (${Ji(s.pounds)} + ${Nn(o.label.toLowerCase())} ${Ji(o.price)})`:""}.${s.was>s.pounds?` Was ${Ji(s.was+((o==null?void 0:o.price)??0))}.`:""} Includes VAT.</small>`:`<b class="big-price">Contact us for a price</b><small>We don't have a price for this combination. Try another cladding or package.</small>`}const Wi=n=>`<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M0 8h64v48H0z" fill="#e4e5df"/><path d="M0 16h64M0 24h64M0 32h64M0 40h64M0 48h64" stroke="#cfd1c8"/><path d="M0 0h64v8H0z" fill="#5b6452"/>${n}</svg>`,Xs=(n,t,e,i,s="")=>`<rect x="${n}" y="${t}" width="${e}" height="${i}" fill="#a9bcc0" stroke="#2f3639" stroke-width="2.6"/>${s}`,ws=(n,t=2.2)=>`<path d="${n}" stroke="#2f3639" stroke-width="${t}" fill="none"/>`,nl=(n,t,e,i)=>{let s="";for(let o=1;o<3;o++)s+=`M${n+e*o/3} ${t}v${i}`;for(let o=1;o<3;o++)s+=`M${n} ${t+i*o/3}h${e}`;return`<path d="${s}" stroke="#eef1ef" stroke-width=".8"/>`},Rb={win1000:Wi(Xs(21,14,22,41)),win600:Wi(Xs(25,14,14,41,ws("M25 34h14"))),winLeaded:Wi(Xs(17,17,30,22,nl(19,19,12,18)+nl(33,19,12,18)+ws("M32 17v22"))),corner:Wi(`<path d="M44 8h20v48H44z" fill="#d3d5cd"/>${Xs(14,18,30,21,ws("M29 18v21"))}<path d="M44 18l14 2v17l-14 2z" fill="#8fa3a8" stroke="#2f3639" stroke-width="2.4"/>${ws("M44 17v23",4)}`),doorDouble:Wi(Xs(16,14,32,41,ws("M32 14v41",4)+ws("M29 35v4M35 35v4",1.6))),doorLeaded:Wi(Xs(16,14,32,41,nl(18,16,12,17)+nl(34,16,12,17)+'<path d="M16 35h32v20H16z" fill="#3c4447"/>'+ws("M32 14v41",3))),doorSingle:Wi(Xs(23,14,18,41,ws("M38 35v4",1.8))),light:Wi('<path d="M29 24h6v14h-6z" fill="#1c1b1a"/><path d="M29 24l-5-11h16l-5 11zM29 38l-6 14h18l-6-14z" fill="#fff0c2" opacity=".85"/>'),ac:Wi('<rect x="13" y="28" width="38" height="24" rx="2" fill="#f3f4f2" stroke="#9aa09c"/><circle cx="26" cy="40" r="9" fill="#3a3d3c"/><circle cx="26" cy="40" r="5.5" fill="none" stroke="#e8eae7"/><path d="M40 33h8M40 37h8M40 41h8" stroke="#b9beb9"/>')},Jd=(n,t,e)=>e?`at the front ${e==="R"?"right":"left"} corner`:`on the ${da[t]}`;function Ib(n){var B;const{c:t,product:e,rec:i}=n,s=(D,F,q)=>`<details class="acc" ${n.open.has(D)?"open":""} data-sec="${D}"><summary>${F}</summary><div class="accbody">${q}</div></details>`,o=Ci[t.clad],r=qh(n);let a=Fm("garden")+`<div class="topchoice">${xs("Studio")}<div class="optgrid three">${Qo.map(D=>vs("studio",D,D,t.model===D)).join("")}</div></div>`;const l=D=>t.metres?`${_l(D)}<small>${gl(D)}</small>`:`${gl(D)}<small>${_l(D)}</small>`,c=(D,F)=>D-F,d=e?[...new Set(e.variants.map(D=>D.length))].sort(c):[t.length],h=e?[...new Set(e.variants.filter(D=>D.length===t.length||!d.includes(t.length)).map(D=>D.depth))].sort(c):[t.depth],f=ea(e,t),p=D=>t.metres?(D*.3048).toFixed(2):String(Math.round(D*100)/100),_=t.metres?"m":"ft",m=t.metres?_l:gl,g=(D,F,q)=>`<label class="field"><span>${F} (${_})</span><input type="number" name="${D}" value="${p(q)}" step="${t.metres?.1:.5}" inputmode="decimal"></label>`;a+=s("size","Size",`<div class="optrow">${vs("runit","ft","Feet",!t.metres)}${vs("runit","m","Metres",t.metres)}</div>
    ${xs("Length, across the front")}<div class="optgrid five">${d.map(D=>vs("rlength",String(D),l(D),t.length===D)).join("")}</div>
    ${xs("Depth, front to back")}<div class="optgrid five">${h.map(D=>vs("rdepth",String(D),l(D),t.depth===D)).join("")}</div>
    ${xs("Or type your own size")}<div class="fields">${g("rlength","Length",t.length)}${g("rdepth","Depth",t.depth)}</div>
    <p class="note">${Ma(e,t)?`Any size from ${m(f[0])} x ${m(f[1])} up to ${m(40)} x ${m(40)}. We quote for anything that isn't one of the sizes above.`:"This is your own size, so we'll quote for it. Press a size above to go back to a priced one."}</p>`);const u=ml(e,t,/paint/i),x=ml(e,t,/composite/i),w=(D,F,q,W)=>`<button type="button" class="sw${W?" sel":""}" data-c="${D}" data-v="${Nn(F)}" style="background:${q}" title="${Nn(F)}" aria-label="${Nn(F)}"${W?' aria-pressed="true"':""}></button>`,v=o.colours==="paint"?u.length?u.map(D=>[D.label,ca[D.label]??D.colour??"#ccc"]):Object.entries(ca):o.colours?x.length?x.map(D=>[D.label,Gd[D.label]??"#999"]):Object.entries(Gd):[];a+=s("clad","Cladding and colour",`<div class="optgrid two">${Object.keys(Ci).map(D=>vs("rclad",D,`${Ci[D].label}<small>${Ci[D].note}</small>`,t.clad===D)).join("")}</div>
    ${v.length?`${xs("Colour")}<div class="swatches">${v.map(([D,F])=>w("rcolour",D,F,t.colour===D)).join("")}</div><div class="swname">${Nn(t.colour)}</div>`:'<p class="note">Cedar is finished with a UV protective clear coat.</p>'}`);const E=ml(e,t,/laminate/i).map(D=>D.label),R=D=>`#${D.toString(16).padStart(6,"0")}`;a+=s("pack","Package",`<div class="packs">${Object.keys(Li).map(D=>{const F=!r.length&&e?Wh(e,t,D):null;return`<button type="button" class="pack${t.pack===D?" sel":""}" data-c="rpack" data-v="${D}"${t.pack===D?' aria-pressed="true"':""}><span class="pk"><b>${Li[D].label}</b><b>${F?Ji(F.pounds):""}</b></span><ul>${Li[D].includes(t.clad).map(q=>`<li>${q}</li>`).join("")}</ul></button>`}).join("")}</div>${Li[t.pack].laminate?`${xs("Laminate floor")}<div class="swatches">${(E.length?E:Object.keys(Tl)).map(D=>w("rfloor",D,R(Tl[D]??12101004),t.floor===D)).join("")}</div><div class="swname">${Nn(t.floor)}</div>`:""}
    <p class="note">Electrical packages are the wiring inside. Connecting it to your house is arranged separately. Press Roof off to see inside.</p>`);const T=e?Xh(e,t):null;a+=s("base","Base",`<button type="button" class="tickrow${t.base?" sel":""}" data-c="rbase" data-v="" role="checkbox" aria-checked="${t.base}"><i></i><span>${Nn((T==null?void 0:T.label)??"Groundscrew Base")}</span><b>${T&&!r.includes("Your own size")?`+ ${Ji(T.price)}`:""}</b></button>
    <p class="note">${t.base?"On a timber frame on ground screws, which we supply and fit.":"It needs a firm, level base. Add the ground screw base and we'll supply and fit it."}</p>`);const I=new Map(es(n.standard).map(D=>[D.id,D])),y=es(i).map(D=>{const F=I.get(D.id),q=F&&(F.wall!==D.wall||Math.abs(F.o.fromLeftIn-D.o.fromLeftIn)>.2),W=D.o.corner?"1200 + 600":`${Math.round(D.o.widthIn*25.4)} × ${Math.round(D.o.heightIn*25.4)}`;return`<div class="placed${n.selected===D.id?" sel":""}"><div class="row" data-c="rselect" data-v="${D.id}"><span class="nm">${Nn(D.o.label??D.o.kind)}<br><small>${W}mm, ${Jd(n,D.wall,D.o.corner)}${F?q?" · moved":"":" · added"}</small></span>
      ${D.o.kind==="door"?Bm(D.id,D.o):""}<button type="button" class="rm" data-c="rremove" data-v="${D.id}">Remove</button></div></div>`}).join(""),M=Oh(n.standard,i),b=(D,F,q,W,dt)=>`<button type="button" class="tile${dt?" off":""}" data-c="radd" data-v="${D}"${dt?' aria-disabled="true"':""}>${Rb[D]}<b>${F}</b><small>${q}</small>${W?`<small class="fr">${W}</small>`:""}${dt?`<small class="why">${dt}</small>`:""}</button>`,P=r.some(D=>D!=="Your own size")||es(i).some(D=>{const F=I.get(D.id);return!F||F.wall!==D.wall||Math.abs(F.o.fromLeftIn-D.o.fromLeftIn)>.2||tr(F.o)!==tr(D.o)});a+=s("items","Doors and windows",`${Kf("Drag a door or window along the wall, or round the corner onto the next one. Moving them doesn't change your price. Adding one or taking one out means we'll quote for it.")}
    <div class="gaptop">${y}</div>
    ${M.length?xs("Taken out")+M.map(D=>`<div class="placed"><div class="row still"><span class="nm">${Nn(D.o.label??D.o.kind)}<br><small>was ${Jd(n,D.wall,D.o.corner)}</small></span><button type="button" class="b" data-c="rback" data-v="${D.id}">Put back</button></div></div>`).join(""):""}
    ${Rf(i)||P?`<div class="optrow gaptop">${Rf(i)?vs("rflip","","Flip left to right"):""}${P?vs("rreset","","Back to the standard layout"):""}</div>`:""}
    ${xs("Add a door or window")}<p class="note">Press one to put it on the wall you're looking at, then drag it where you want it.</p>
    <div class="tiles">${Object.keys(un).map(D=>b(D,un[D].label,un[D].size,un[D].from,ZM(i,D)?"":D==="corner"?"Needs a clear front corner":"No room left")).join("")}</div>`);const N=((B=i.studio)==null?void 0:B.outside)??[];return a+=s("extras","Lights and air conditioning",`${Kf("We price these ourselves, so adding one means we'll quote for it.")}
    <div class="gaptop">${N.map(D=>`<div class="placed${n.selected===D.id?" sel":""}"><div class="row" data-c="rselect" data-v="${D.id}"><span class="nm">${Fn[D.kind].label}<br><small>${D.kind==="ac"?"unit outside and unit inside, ":"outside, "}on the ${da[D.wall]}</small></span><button type="button" class="rm" data-c="rremove" data-v="${D.id}">Remove</button></div></div>`).join("")}</div>
    <div class="tiles">${["light","ac"].map(D=>b(D,Fn[D].label,Fn[D].note,"",N.filter(F=>F.kind===D).length>=Fn[D].most?D==="ac"?"Already added":"No more can be shown":"")).join("")}</div>`),a}const ea=(n,t)=>n?[Math.min(...n.variants.map(e=>e.length)),Math.min(...n.variants.map(e=>e.depth))]:Rl[t.model],Bm=(n,t)=>`<select class="glass" data-glass="${n}" aria-label="Glass in the ${Nn(t.label??"door").toLowerCase()}">${Object.keys(Il).map(e=>`<option value="${e}"${tr(t)===e?" selected":""}>${Il[e]}</option>`).join("")}</select>`;function Cb(n){var r,a;const t=(a=(r=n.rec.studio)==null?void 0:r.outside)==null?void 0:a.find(l=>l.id===n.selected),e=es(n.rec).find(l=>l.id===n.selected);if(!t&&!e)return null;const i=(t==null?void 0:t.wall)??e.wall,s=e==null?void 0:e.o.corner,o=[["front","Front"],["right","Right"],["back","Back"],["left","Left"]];return`<div class="bar-h"><b>${Nn(t?Fn[t.kind].label:e.o.label??e.o.kind)}</b> <span>${Jd(n,i,s)}.${s?"":" Drag it to move it."}</span><button type="button" class="rm" data-c="rremove" data-v="${n.selected}">Remove</button><button type="button" class="x" data-c="rselect" data-v="${n.selected}" aria-label="Close">&times;</button></div>
    ${s?"":`<div class="op-c"><div class="fld"><span>Wall</span><div class="seg">${o.map(([l,c])=>`<button type="button" class="s${l===i?" on":""}" data-c="rwall" data-v="${n.selected}:${l}">${c}</button>`).join("")}</div></div>${(e==null?void 0:e.o.kind)==="door"?`<div class="fld"><span>Glass</span>${Bm(e.id,e.o)}</div>`:""}</div>`}`}const Lb=["Kelmarsh","Elkington","Welford","Stamford"],Pb=["widthIn","heightIn","fromLeftIn","panes","transomIn","sillIn","midrailIn","lightIn"],Db=["opening","casement","topHung","leaded","added"],Ub=["type","label","hinges","glass","corner","id"],Bl=(n,t=60)=>typeof n=="string"?n.replace(/[^\w .,()'×+/-]/g,"").slice(0,t):"",_r=(n,t,e)=>typeof n=="number"&&Number.isFinite(n)?Math.min(e,Math.max(t,n)):null,Vn=(n,t,e)=>t.includes(n)?n:e;function Nb(n){if(!n||typeof n!="object"||n.kind!=="door"&&n.kind!=="window")return null;const t={kind:n.kind};for(const e of Pb){const i=_r(n[e],0,480);i!==null&&(t[e]=i)}for(const e of Db)typeof n[e]=="boolean"&&(t[e]=n[e]);for(const e of Ub){const i=Bl(n[e]);i&&(t[e]=i)}return t.glass&&!(t.glass in Il)&&delete t.glass,t.corner&&t.corner!=="L"&&t.corner!=="R"&&delete t.corner,t.widthIn>5&&t.heightIn>5&&t.fromLeftIn!==void 0&&t.id?t:null}function Zf(n){if(!n||typeof n!="object")return;const t={};for(const e of ie){if(!Array.isArray(n[e])||n[e].length>40)return;const i=n[e].map(Nb).filter(s=>!!s);if(i.length!==n[e].length)return;t[e]=i}return t}const kb=Object.keys(ca);function zm(n){const t=$h,e={...t,picks:{}};if(e.kind=Vn(n==null?void 0:n.kind,["shed","summer","potting"],"shed"),e.model=Vn(n==null?void 0:n.model,Lb,t.model),e.roof=Vn(n==null?void 0:n.roof,Object.keys(mr),"apex"),e.clad=Vn(n==null?void 0:n.clad,Object.keys(pr),"shiplap"),e.length=_r(n==null?void 0:n.length,3,40)??t.length,e.gable=_r(n==null?void 0:n.gable,3,40)??t.gable,e.extraIn=Vn(n==null?void 0:n.extraIn,[0,4,8,12],0),e.door=Vn(n==null?void 0:n.door,Object.keys(Er),"single"),e.treatment=Vn(n==null?void 0:n.treatment,["no","base","complete"],"complete"),e.paint=kb.includes(n==null?void 0:n.paint)?n.paint:null,e.felt=Vn(n==null?void 0:n.felt,["20kg","40kg","epdm"],"20kg"),e.verandahFt=Vn(n==null?void 0:n.verandahFt,[0,2,3,4],0),e.metres=(n==null?void 0:n.metres)===!0,n!=null&&n.picks&&typeof n.picks=="object")for(const[i,s]of Object.entries(n.picks).slice(0,20))Array.isArray(s)&&!/^(__proto__|constructor|prototype)$/.test(i)&&(e.picks[i.slice(0,80)]=s.filter(o=>typeof o=="string").slice(0,12).map(o=>o.slice(0,80)));return ji(e),e}function Yh(n){const t=Al,e=Vn(n==null?void 0:n.model,Qo,t.model),[i,s]=Rl[e],o={model:e,length:_r(n==null?void 0:n.length,i,40)??i,depth:_r(n==null?void 0:n.depth,s,40)??s,clad:Vn(n==null?void 0:n.clad,Object.keys(Ci),t.clad),colour:Bl(n==null?void 0:n.colour,30),pack:Vn(n==null?void 0:n.pack,Object.keys(Li),t.pack),floor:Vn(n==null?void 0:n.floor,Object.keys(Tl),t.floor),base:(n==null?void 0:n.base)===!0,metres:(n==null?void 0:n.metres)===!0};return vm(o),o}const Ob=n=>(Array.isArray(n)?n:[]).slice(0,13).flatMap(t=>{const e=_r(t==null?void 0:t.atIn,0,480);return e!==null&&(t.kind==="light"||t.kind==="ac")&&ie.includes(t.wall)&&Bl(t.id)?[{kind:t.kind,wall:t.wall,atIn:e,id:Bl(t.id)}]:[]});function Fb(n,t){if(!t)return n;const e=JSON.parse(JSON.stringify(n));for(const i of ie)e.walls[i].openings=t[i];return ah(e).length?n:e}const Bb=n=>btoa(Array.from(n,t=>String.fromCharCode(t)).join("")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),zb=n=>Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0)),$m=async(n,t,e=1/0)=>{const i=new Blob([n]).stream().pipeThrough(t).getReader(),s=[];let o=0;for(;;){const{done:l,value:c}=await i.read();if(l)break;if(o+=c.length,o>e)throw i.cancel(),new Error("too big");s.push(c)}const r=new Uint8Array(o);let a=0;for(const l of s)r.set(l,a),a+=l.length;return r},$b=(n,t)=>n==="added"||t===!1&&n!=="opening"?void 0:typeof t=="number"?Math.round(t*100)/100:t;async function Hb(n){return Bb(await $m(new TextEncoder().encode(JSON.stringify(n,$b)),new CompressionStream("deflate-raw")))}async function Hm(n){try{if(!/^[\w-]{4,12000}$/.test(n))return null;const t=JSON.parse(new TextDecoder().decode(await $m(zb(n),new DecompressionStream("deflate-raw"),6e4)));return t!=null&&t.room?{room:{c:Yh(t.room.c),flipped:t.room.flipped===!0,openings:Zf(t.room.openings),outside:Ob(t.room.outside)}}:t!=null&&t.shed?{shed:{c:zm(t.shed.c),openings:Zf(t.shed.openings)}}:null}catch{return null}}const fi=n=>n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Qi="#243f34",Pi="#5b6452",Gm="#cfe3ea",Qd="#dcc9a4",fa=(n,t)=>t==="front"?"Front":t==="back"?"Back":Oe(n)?`${t==="left"?"Left":"Right"} end`:`${t==="left"?"Left":"Right"} side`,qi=(n,t,e,i,s="middle",o=Qi,r="")=>`<text x="${n}" y="${t}" text-anchor="${s}" font-size="${i}" fill="${o}" ${r}>${fi(e)}</text>`,Vm=(n,t,e,i,s)=>`<path d="M${n} ${e}H${t}M${n} ${e-2.5}v5M${t} ${e-2.5}v5" stroke="${Pi}" stroke-width=".7" fill="none"/>${qi((n+t)/2,e+s*1.25,i,s)}`;function Gb(n,t){const e=j1(n,t),i=Math.max(...e.top.map(l=>l[1])),s=l=>Math.round((i-l)*100)/100,o=l=>Math.round(l*100)/100,r=Math.max(5,e.len/26),a=[`<path d="M0 ${o(i)}${e.top.map(([l,c])=>`L${o(l)} ${s(c)}`).join("")}L${o(e.len)} ${o(i)}Z" fill="#f1ede2" stroke="${Qi}" stroke-width="1.2"/>`];for(const l of e.boxes){const c=o(l.u1-l.u0),d=o(l.v1-l.v0),h=l.o.kind==="window"||Gl(l.o)&&l.o.glass!=="solid",f=o((l.u0+l.u1)/2);a.push(`<rect x="${o(l.u0)}" y="${s(l.v1)}" width="${c}" height="${d}" fill="${h?Gm:Qd}" stroke="${Qi}" stroke-width=".9"/>`),h&&l.o.kind==="door"&&l.o.glass==="half"&&a.push(`<rect x="${o(l.u0)}" y="${s(l.v0+d*.47)}" width="${c}" height="${o(d*.47)}" fill="${Qd}" stroke="${Qi}" stroke-width=".6"/>`);const p=l.o.kind==="door"?c>36?2:1:l.o.panes??(l.o.casement?2:1);for(let _=1;_<p;_++)a.push(`<path d="M${o(l.u0+c*_/p)} ${s(l.v1)}v${d}" stroke="${Qi}" stroke-width=".6"/>`);l.o.kind==="window"&&l.o.opening&&a.push(`<path d="M${o(l.u0)} ${s(l.v0)}L${f} ${s(l.v1)}L${o(l.u1)} ${s(l.v0)}" stroke="${Pi}" stroke-width=".45" stroke-dasharray="2 1.6" fill="none"/>`)}return a.push(Vm(0,o(e.len),o(i+8),gi(n,t),r)),`<svg viewBox="-6 -6 ${o(e.len+12)} ${o(i+18+r*1.4)}" role="img" aria-label="${fa(n,t)}">${a.join("")}</svg>`}function Vb(n){const t=n.walls.front.frameLengthIn,e=n.walls.left.frameLengthIn,i=ln(n)?4.5:2.4,s=Math.max(t,e)/26,o=l=>Math.round(l*100)/100,r=[];r.push(`<rect width="${t}" height="${e}" fill="#8d968a"/><rect x="${i}" y="${i}" width="${o(t-2*i)}" height="${o(e-2*i)}" fill="#fbfaf6"/>`);const a=Fh(n);if(a){const l=a.depth,c=a.wall,[d,h,f,p]=c==="front"?[i,e-i-l,t-2*i,l]:c==="back"?[i,i,t-2*i,l]:c==="left"?[i,i,l,e-2*i]:[t-i-l,i,l,e-2*i],_=c==="front"||c==="back",m=Math.round(l/3.4);r.push(`<rect x="${o(d)}" y="${o(h)}" width="${o(f)}" height="${o(p)}" fill="#efe3cf" stroke="${Pi}" stroke-width=".5"/>`);for(let g=1;g<m;g++)r.push(_?`<path d="M${o(d)} ${o(h+p*g/m)}h${o(f)}" stroke="${Pi}" stroke-width=".3"/>`:`<path d="M${o(d+f*g/m)} ${o(h)}v${o(p)}" stroke="${Pi}" stroke-width=".3"/>`);r.push(_?qi(d+f/2,h+p/2+s*.3,"Potting bench",s*.8):`<g transform="translate(${o(d+f/2-s*.3)} ${o(h+p/2)}) rotate(90)">${qi(0,0,"Potting bench",s*.8)}</g>`)}for(const l of ie)for(const c of n.walls[l].openings){const d=n.walls[l].frameLengthIn,h=l==="back"||l==="right"?d-c.fromLeftIn-c.widthIn:c.fromLeftIn,f=c.kind==="window"?Gm:Qd,p=l==="front"||l==="back",_=p?h:l==="left"?0:t-i,m=p?l==="back"?0:e-i:h;r.push(`<rect x="${o(_)}" y="${o(m)}" width="${p?o(c.widthIn):i}" height="${p?i:o(c.widthIn)}" fill="${f}" stroke="${Qi}" stroke-width=".6"/>`)}return r.push(qi(t/2,e/2+s/3,ia(n),s*1.3,"middle",Qi,'font-weight="700"'),qi(t/2,o(-s*.5),"Back",s),qi(t/2,o(e+s*1.4),"Front",s)),r.push(qi(o(-s*.7),e/2,"Left",s,"end"),qi(o(t+s*.7),e/2,"Right",s,"start")),r.push(Vm(0,t,o(e+s*2.6),gi(n,"front"),s),`<g transform="translate(${o(t+s*4.4)} 0) rotate(90)"><path d="M0 0H${o(e)}M0 -2.5v5M${o(e)} -2.5v5" stroke="${Pi}" stroke-width=".7" fill="none"/>${qi(e/2,-s*.5,gi(n,"left"),s)}</g>`),`<svg viewBox="${o(-s*3.6)} ${o(-s*1.8)} ${o(t+s*9.8)} ${o(e+s*6.6)}" role="img" aria-label="Floor plan">${r.join("")}</svg>`}const Jf=n=>{const t=Math.round(n),e=Math.floor(t/12),i=t%12;return i?`${e}ft ${i}in`:`${e}ft`},Wb=n=>ln(n)?"":`${Jf((n.eavesMm??1880)/25.4)} at the low side, ${Jf((n.ridgeMm??2184)/25.4)} at the top`;function Xb(n,t,e,i,s="/logo.png"){const o=`<header><img src="${s}" alt="IN Sheds"><span>${fi(i)}</span></header>`,r="<footer>IN Sheds Ltd, Woodside Farm, Welford, Northamptonshire NN6 6HG · 01858 575618 · insheds.co.uk</footer>",a=n.price===null?"To be quoted":`£${n.price.toLocaleString("en-GB",{minimumFractionDigits:Number.isInteger(n.price)?0:2,maximumFractionDigits:2})} including VAT`,l=(c,d)=>`<section>${o}<h1>${c}</h1>${d}${r}</section>`;return`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${fi(n.title)}: plan pack</title><style>
*{box-sizing:border-box}body{margin:0;background:#e7e9e4;color:${Qi};font:14px/1.5 "Segoe UI",system-ui,Arial,sans-serif}.bar{position:sticky;top:0;display:flex;gap:14px;align-items:center;justify-content:center;padding:12px;background:${Qi};color:#fff}.bar button{border:0;border-radius:9px;background:#ff763d;color:#fff;font:700 14px/1 inherit;font-family:inherit;padding:11px 22px;cursor:pointer}
section{position:relative;width:210mm;max-width:100%;min-height:296mm;margin:18px auto;background:#fff;padding:14mm 15mm 20mm}header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d9ddd3;padding-bottom:8px;color:${Pi}}header img{height:40px}h1{font-size:23px;margin:14px 0 6px}h2{font-size:15px;margin:20px 0 6px}.pic{width:100%;border-radius:8px;display:block;margin:10px 0}footer{position:absolute;left:15mm;right:15mm;bottom:9mm;border-top:1px solid #d9ddd3;padding-top:6px;font-size:11px;color:${Pi}}
table{width:100%;border-collapse:collapse}td{padding:6px 0;border-bottom:1px solid #e8ebe4;vertical-align:top}td:first-child{width:38%;color:${Pi}}ul{margin:0;padding-left:18px}.plan svg{display:block;width:100%;max-height:205mm}.sides{display:grid;grid-template-columns:1fr 1fr;gap:10mm 9mm;margin-top:8mm}.sides svg{display:block;width:100%;max-height:68mm}.many{columns:2;column-gap:9mm;font-size:12px}.sides b{display:block;margin-bottom:4px}.money{font-size:19px;font-weight:700}.small{font-size:12px;color:${Pi}}a{color:inherit;overflow-wrap:anywhere}
@media print{body{background:#fff}.bar{display:none}section{margin:0;width:auto;min-height:0;height:296mm;page-break-after:always}section:last-child{page-break-after:auto}@page{size:A4;margin:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body><div class="bar"><button onclick="print()">Print or save as a PDF</button></div>
${l(fi(n.title),`${t?`<img class="pic" src="${t}" alt="Your building">`:""}<p class="money">${a}</p>${n.price===null&&n.why?`<p>${fi(n.why)}</p>`:""}<h2>What you've chosen</h2><table>${n.rows.map(([c,d])=>`<tr><td>${fi(c)}</td><td>${fi(d)}</td></tr>`).join("")}</table>`)}
${l("Floor plan",`<p class="small">Seen from above. The sizes are ${n.garden?"the outside of the building":"the size it's sold as"}, and the roof comes out further. Check your base size with us before you lay one.</p><div class="plan">${Vb(n.rec)}</div>`)}
${l("All four sides",`<p class="small">Each one is seen from outside, facing it. Roofs, trims and overhangs aren't drawn. A dashed V is a window that opens.</p><div class="sides">${ie.map(c=>`<div><b>${fa(n.rec,c)}</b>${Gb(n.rec,c)}</div>`).join("")}</div>${n.items.length?`<h2>Doors and windows</h2><ul${n.items.length>7?' class="many"':""}>${n.items.map(c=>`<li>${fi(c)}</li>`).join("")}</ul>`:""}<p class="small">This is your design, not an order. We go through it with you before anything's made.${e?` Open it again: <a href="${fi(e)}">your design link</a>.`:""}</p>`)}
</body></html>`}function qb(n,t,e){const i=n.price===null?"To be quoted":`Price shown: £${n.price.toLocaleString("en-GB")}`;return{subject:`Quote request: ${n.title}`,body:["Quote request","",`Name: ${t.name}`,`Email: ${t.email}`,`Phone: ${t.phone}`,`Postcode: ${t.postcode}`,"",...t.note?["What I'd like:",t.note,""]:[],n.title,...n.rows.filter(([s])=>s!=="Size"&&s!=="Building").map(([s,o])=>`${s}: ${o}`),...n.items,i,"","My design:",e].join(`\r
`)}}const Wm=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),Yb={weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy Duty",super:"Super Duty"};function jb(n,t,e,i){const s=n.kind==="summer"?`${n.model} summer house`:n.kind==="potting"?"Potting shed":`${Yb[n.clad]} shed`,o=ia(t),r=i?Vh(i,n,e,t):null,a=[["Building",s],["Size",o],["Roof",mr[n.roof]],["Height",Wb(t)]];n.kind!=="shed"&&a.push(["Cladding",n.kind==="summer"?n.clad==="heavy"?"15mm Heavy Duty":"12mm Shiplap":pr[n.clad].button]),a.push(["Finish",n.paint?`Hand painted ${n.paint}`:n.kind==="summer"?"Treated":n.treatment==="complete"?"Golden brown treatment":n.treatment==="base"?"Base treated only":"Untreated"],["Roof covering",rh(t)]),n.kind==="potting"&&a.push(["Potting bench",Fh(t)?"Slatted, the full length under the windows":"Ask us where it can go with the door there"]),n.verandahFt&&a.push(["Verandah",`${n.verandahFt}ft`]);for(const c of i?ya(i,n):[]){if(Object.values(Be).some(f=>Mn(c,f)))continue;const d=n.picks[c.title]??(c.multi?[]:c.values.filter(f=>f.def).map(f=>f.label)),h=c.values.filter(f=>d.includes(f.label)&&!/^no(ne)?$/i.test(f.label)).map(f=>f.label);h.length&&a.push([c.title,h.join(", ")])}const l=[];for(const c of ie){const d=new Map;for(const h of[...t.walls[c].openings].sort((f,p)=>f.fromLeftIn-p.fromLeftIn)){const f=`${h.label??h.kind}${h.opening&&!/opening/i.test(h.label??"")?", opening":""}`;d.set(f,[...d.get(f)??[],h.fromLeftIn])}for(const[h,f]of d)l.push(`${f.length>1?`${f.length} x `:""}${h}, ${fa(t,c).toLowerCase()}, ${f.map(p=>Ni(t,p)).join(", ")} from the left`)}return{title:`${o} ${s}${n.kind==="shed"?`, ${mr[n.roof].toLowerCase()}`:""}`,file:Wm(`${s} ${o}`),rec:t,rows:a,items:l,price:(r==null?void 0:r.total)??null,why:r==null?void 0:r.why,garden:!1}}function Kb(n,t,e,i){var f;const s=ia(t),o=Ci[n.clad],r=qh({c:n,rec:t,standard:e,product:i}),a=i&&!r.length?Wh(i,n):null,l=i&&n.base?Xh(i,n):null,c=[["Building",`${n.model} Studio`],["Size",s],["Cladding",o.label],["Colour",o.colours?n.colour:"UV protective clear coat"],["Package",Li[n.pack].label]];Li[n.pack].laminate&&c.push(["Floor",`${n.floor} laminate`]),c.push(["Base",n.base?"Groundscrew base, supplied and fitted":"By you, firm and level"]);const d=new Map(es(e).map(p=>[p.id,p])),h=es(t).map(p=>{const _=p.o,m=d.get(p.id),g=m&&(m.wall!==p.wall||Math.abs(m.o.fromLeftIn-_.fromLeftIn)>.2),u=_.kind==="door"&&(!m||tr(m.o)!==tr(_))?`, ${Il[tr(_)].toLowerCase()}`:"";return`${_.label}${u}, ${_.corner?`front ${_.corner==="R"?"right":"left"} corner`:`${fa(t,p.wall).toLowerCase()}, ${Ni(t,_.fromLeftIn)} from the left`}${m?g?" (moved)":"":" (added)"}`});for(const p of Oh(e,t))h.push(`${p.o.label} (taken out)`);for(const p of((f=t.studio)==null?void 0:f.outside)??[])h.push(`${Fn[p.kind].label}, ${fa(t,p.wall).toLowerCase()}, ${Ni(t,p.atIn)} from the left (added)`);return{title:`${n.model} Studio ${s}`,file:Wm(`${n.model} studio ${s}`),rec:t,rows:c,items:h,price:a?a.pounds+((l==null?void 0:l.price)??0):null,basePrice:a&&l?l.price:void 0,why:r.length?`We price these ourselves: ${[...new Set(r)].join(", ").toLowerCase()}.`:void 0,garden:!0}}const Zb={"shiplap-apex":{id:45629039542295,handle:"made-to-order-shiplap-apex"},"shiplap-pent":{id:45629028925463,handle:"made-to-order-shiplap-pent-shed"},"weatherboard-apex":{id:45629043277847,handle:"made-to-order-weatherboard-apex"},"weatherboard-pent":{id:45629043343383,handle:"made-to-order-weatherboard-pent"},"heavy-duty-apex":{id:45629045342231,handle:"made-to-order-heavy-duty-apex"},"heavy-duty-pent":{id:45629045899287,handle:"made-to-order-heavy-duty-pent"},"super-duty-apex":{id:45629046194199,handle:"made-to-order-22mm-super-duty-shed-apex-or-pent"}},Jb={Kelmarsh:"kelmarsh",Elkington:"elkington",Welford:"welford",Stamford:"stamford"},Qb=n=>n.kind==="summer"?Jb[n.model]:n.kind==="potting"?"potting_shed":"standard_shed",tS={weatherboard:"Weatherboard (Overlap)",shiplap:"Shiplap T&G",heavy:"Heavy Duty T&G (Flat)",super:"Super Duty 22mm"},eS={front:"F",back:"B",left:"L",right:"R"},nS=Is,iS=n=>Math.round(n*10)/10;function sS(n,t){const e=t.roof==="rpent"?{front:"back",back:"front",left:"right",right:"left"}:t.roof==="rapex"?{front:"left",right:"front",back:"right",left:"back"}:{front:"front",back:"back",left:"left",right:"right"};return ie.flatMap(i=>n.walls[i].openings.map(s=>{const o=(s.fromLeftIn+s.widthIn/2-n.walls[i].frameLengthIn/2)/12,r=e[i];return{type:s.type??s.kind,label:`${s.label??s.kind}${s.opening&&!/opening/i.test(s.label??"")?" (opening)":""}`,wall:eS[r],offsetFeet:iS((r==="back"||r==="right"?-o:o)*10)/10,hinges:s.hinges??"",widthMm:Math.round(s.widthIn*25.4),heightMm:Math.round(s.heightIn*25.4)}}))}function oS(n,t,e){const i=bl(t),s=JSON.stringify(i.walls)===JSON.stringify(bl(e).walls);return{from:"IN Sheds builder",design:Qb(n),orderSize:`${n.length}ft x ${n.gable}ft`,sizeFirstFeet:n.length,sizeSecondFeet:n.gable,widthFeet:tc(n),depthFeet:ec(n),roof:mr[n.roof],cladding:tS[n.clad],covering:t.covering,paint:n.paint??(n.kind==="summer"||n.treatment==="complete"?"Complete 'golden brown' treatment":n.treatment==="base"?"Base Only":"Untreated"),extraHeightIn:n.extraIn,...n.verandahFt?{verandahFt:n.verandahFt}:{},layout:s?"standard":"changed",openings:sS(t,n),record:i}}function rS(n,t,e,i,s){const o=Vh(n,t,e,i),r=nc(n,t),a=Dm(t);if(o.total===null||!o.chosen||o.base===void 0||!r||!a)return null;const l=t.kind==="shed"?Zb[a]:void 0,c=(l==null?void 0:l.id)??r.id;if(!c)return null;const d={},h=new Map,f=[],p=u=>`${u.label}${u.n&&u.n>1?` ×${u.n}`:""}${u.price>0?` (${nS(u.price)})`:""}`;for(const u of o.chosen)h.set(u.title,[...h.get(u.title)??[],p(u)]),u.price>0&&f.push(u.price);for(const[u,x]of h)d[u]=x.join(" | ");const _=t.kind==="summer"?`${t.model} Summer House`:t.kind==="potting"?"Potting Shed":`${{weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy Duty",super:"Super Duty"}[t.clad]} Shed`,m=r.a===Math.max(t.length,t.gable)&&r.b===Math.min(t.length,t.gable),g=`${tc(t)}ft wide × ${ec(t)}ft deep`;return Object.assign(d,{Size:`${t.length}ft x ${t.gable}ft`,"Order type":"Made to order",Building:`${_}${t.kind==="shed"?"":t.clad==="heavy"?", 15mm Heavy Duty":t.clad==="super"?", Super Duty":", 12mm Shiplap"} — ${mr[t.roof]}`,"__Building specification":JSON.stringify(oS(t,i,e)),"__Made to size":m?`Build to ${g}.`:`CUT TO ${g}, not to the size it was charged as (${r.title}).`,"__Pricing source variant":String(r.id??""),"__Design link":s,"__Built with":"3D Shed Builder (new)"}),{handle:(l==null?void 0:l.handle)??a,variant:c,pence:0,total:o.total,notes:d,addons:f}}const Xm=()=>{var n;return((n=crypto.randomUUID)==null?void 0:n.call(crypto))??`b-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`};function aS(n,t,e="",i){const s={...n.notes,...i?{__custom_image:i}:{}},o=Math.round(n.total*100)-t-n.addons.reduce((l,c)=>l+Math.round(c*100),0);if(!Number.isSafeInteger(o)||o<0)throw new Error("the building costs less than the product it's sold as");const r=[...o?[o/100]:[],...n.addons].map(l=>({id:Xm(),price:l,variantQty:1,properties:[{key:"_tpo_option_value_id",value:"builder"}]})),a={...s,"_po:items:addon":JSON.stringify([r]),"_po:items:properties":JSON.stringify(s),_tpo_add_by:e};return{id:String(n.variant),quantity:"1",return_to:"/cart",...Object.fromEntries(Object.entries(a).map(([l,c])=>[`properties[${l}]`,c]))}}const Qf="https://hzakyejcwyrazibwiowx.supabase.co/storage/v1/object",lS="sb_publishable_QlS-woDTtnCxrTTtwdUn_g_UiAIONTi";async function tp(n,t){try{const e=`builder-snapshots/${new Date().toISOString().slice(0,10)}/${t}-${Xm().slice(0,8)}.jpg`,i=await fetch(n).then(o=>o.blob());return(await fetch(`${Qf}/${e}`,{method:"POST",headers:{apikey:lS,"Content-Type":"image/jpeg"},body:i,signal:AbortSignal.timeout(6e3)})).ok?`${Qf}/public/${e}`:null}catch{return null}}const Br="https://insheds.co.uk",ep=["sales@insheds.co.uk","office@insheds.co.uk"],cS=n=>{const t=new URLSearchParams;return new URLSearchParams(n).forEach((e,i)=>{/^(utm_\w+|gclid|gbraid|wbraid|gad_\w+|fbclid|msclkid)$/.test(i)&&t.set(i,e)}),t.toString()},np=typeof location>"u"?"":(()=>{const n=cS(location.search);try{return n&&sessionStorage.setItem("from",n),n||sessionStorage.getItem("from")||""}catch{return n}})(),dS={Hartwell:45298000592919,Foxton:45298000625687,Kilworth:45298000691223,Brampton:45298000560151,Harrington:45298000658455};function hS(n,t,e,i,s){const o=l=>{var c;return((c=n.rows.find(([d])=>d===l))==null?void 0:c[1])??""},r={Building:`${t} Studio`,"Selected size / spec":[o("Size"),o("Cladding"),o("Package")].join(" / "),"Building price":Ji(n.price-(n.basePrice??0)),...n.basePrice?{"Price with options":Ji(n.price)}:{},"Chosen options":[["Colour",o("Colour")],["Laminate Colour",o("Floor")],["Base",n.basePrice?`Ground screw base (${Ji(n.basePrice)})`:o("Base").replace(/,/g,"")]].filter(([,l])=>l).map(([l,c])=>`${l}: ${c}`).join(" | "),Layout:n.items.join("; "),"__Design link":i,"__Built with":"3D Shed Builder (new)",...s?{__custom_image:s}:{}},a={id:String(e),quantity:"1",return_to:"/checkout"};for(const[l,c]of Object.entries(r))c&&(a[`properties[${l}]`]=c);return a}function uS(n,t){const e=document.createElement("dialog");e.id="quote",document.body.append(e);const i=(m,g,u,x=!1)=>`<button type="button" data-bar="${m}"${x?' class="main"':""} aria-label="${g}"><span>${g}</span><i aria-hidden="true">${u}</i></button>`;let s=!1;const o=()=>{var v,E,R;const m=t.design();if(n.hidden=!m,!m)return;const g=m.garden&&t.saving(),u=m.garden&&m.price!==null,x=!m.garden&&m.price!==null,w=i("picture","Save image","Image")+i("pack","Plan pack","Plans")+i("share","Share design","Share")+i("quote",m.garden?"Contact us for a quote":"Ask us about this one",m.garden?"Quote":"Ask us",!u&&!x&&!g)+(g?i("save","Save to my quote","Save to quote",!0):x?i("basket","Add to basket","Add to basket",!0):u?i("deposit","Order with £1,000 deposit","£1,000 deposit",!0):"");if(n.dataset.now!==w){const T=(E=(v=document.activeElement)==null?void 0:v.dataset)==null?void 0:E.bar;n.innerHTML=w,n.dataset.now=w,T&&((R=n.querySelector(`[data-bar=${T}]`))==null||R.focus())}},r=async(m,g)=>{try{await navigator.clipboard.writeText(m),t.say(g)}catch{window.prompt("Copy this:",m)}};async function a(m){const g=new Image;g.src="/logo.png",await g.decode().catch(()=>{});const u=1600,x=1e3,w=110,v=document.createElement("canvas");v.width=u,v.height=x+w;const E=v.getContext("2d"),R=new Image;R.src=t.picture(u,x),await R.decode(),E.fillStyle="#fff",E.fillRect(0,0,u,x+w),E.drawImage(R,0,0),g.naturalWidth&&E.drawImage(g,36,x+21,68*g.naturalWidth/g.naturalHeight,68),E.textAlign="right",E.fillStyle="#243f34",E.font="700 28px 'Segoe UI', Arial, sans-serif",E.fillText(m.title,u-36,x+50,1150),E.fillStyle="#5b6452",E.font="21px 'Segoe UI', Arial, sans-serif",E.fillText("insheds.co.uk · 01858 575618",u-36,x+82);const T=document.createElement("a");T.href=v.toDataURL("image/jpeg",.92),T.download=`insheds-${m.file}.jpg`,document.body.append(T),T.click(),T.remove(),t.say("Picture saved.")}async function l(m){const g=window.open("","_blank");if(!g){t.say("Your browser blocked the new page. Allow pop-ups for this site and press it again.");return}g.document.write("Getting your plan pack ready");const u=await t.link(),x=await fetch("/logo.png").then(v=>v.blob()).then(v=>new Promise((E,R)=>{const T=new FileReader;T.onload=()=>E(String(T.result)),T.onerror=R,T.readAsDataURL(v)})).catch(()=>`${location.origin}/logo.png`),w=Xb(m,t.picture(1500,900),u,new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),x);g.document.open(),g.document.write(w),g.document.close(),g.opener=null}async function c(m){const g=await t.link();if(navigator.share&&matchMedia("(pointer: coarse)").matches)try{await navigator.share({title:m.title,url:g});return}catch(u){if(u.name==="AbortError")return}await r(g,"Link copied. Paste it into a message or an email, and it opens this design.")}async function d(m){var T;const g=await t.link(),u=t.basket(g),x="We couldn't put that in the basket just now. Try it again, or call us on 01858 575618.";if(!u){t.say(x);return}t.say("Putting it in your basket…");const[w,v]=await Promise.all([fetch(`${Br}/products/${u.handle}.js`,{credentials:"omit",cache:"no-store",signal:AbortSignal.timeout(1e4)}).then(I=>I.ok?I.json():null).catch(()=>null),tp(t.picture(1200,800),m.file)]),E=(T=w==null?void 0:w.variants)==null?void 0:T.find(I=>+I.id===u.variant);if(!E||E.available===!1){t.say(x);return}const R=aS(u,E.price,t.setId(),v);history.replaceState(null,"",g),await h(R)}async function h(m){const{return_to:g,...u}=m;try{await fetch(`${Br}/cart/add.js`,{method:"POST",mode:"no-cors",credentials:"include",body:new URLSearchParams(u)})}catch{f(`${Br}/cart/add`,m);return}location.assign(`${Br}${g}${np&&`?${np}`}`)}function f(m,g){const u=document.createElement("form");u.method="post",u.action=m;for(const[x,w]of Object.entries(g)){const v=document.createElement("input");v.type="hidden",v.name=x,v.value=w,u.append(v)}document.body.append(u),u.submit(),u.remove()}async function p(m){var w;const g=t.model();if(!g||m.price===null)return;const u=await t.link();let x=dS[g];try{const v=await fetch(`${Br}/products/garden-room-deposit.js`,{credentials:"omit",signal:AbortSignal.timeout(8e3)}).then(R=>R.ok?R.json():null),E=(w=v==null?void 0:v.variants)==null?void 0:w.find(R=>String(R.title).toLowerCase().includes(g.toLowerCase()));if(E&&(E.price!==1e5||E.available===!1)){t.say("We can't take the deposit here just now. Call us on 01858 575618 and we'll reserve it for you.");return}E&&(x=E.id)}catch{}history.replaceState(null,"",u),await h(hS(m,g,x,u,await tp(t.picture(1200,800),m.file)))}function _(m){const g=(w,v,E,R)=>`<label class="field"><span>${v}</span><input name="${w}" type="${E}" autocomplete="${R}" required maxlength="120"></label>`;e.innerHTML=`<form novalidate><h2>${m.garden?"Contact us for a quote":"Ask us about this one"}</h2><p>Tell us what you'd like and we'll come back to you. Your design goes with it.</p>
      <div class="two">${g("name","Name","text","name")}${g("email","Email","email","email")}${g("phone","Phone","tel","tel")}${g("postcode","Postcode","text","postal-code")}</div>
      <label class="field"><span>Anything else?</span><textarea name="note" rows="3" maxlength="800" placeholder="For example: a different size, or a store room at one end"></textarea></label>
      <details><summary>What goes with it</summary><ul>${[`${m.title}`,...m.rows.filter(([w])=>w!=="Building"&&w!=="Size").map(([w,v])=>`${w}: ${v}`),...m.items].map(w=>`<li>${fi(w)}</li>`).join("")}</ul></details>
      <p class="err" role="alert" hidden></p><div class="acts"><button type="button" data-close>Cancel</button><button class="main">Create my email</button></div></form>`,e.showModal();const u=e.querySelector("form"),x=e.querySelector(".err");u.addEventListener("input",()=>{x.hidden=!0}),u.addEventListener("submit",async w=>{w.preventDefault();const v=I=>String(new FormData(u).get(I)??"").trim(),E={name:v("name"),email:v("email"),phone:v("phone"),postcode:v("postcode").toUpperCase(),note:v("note")},R=E.name?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(E.email)?E.phone.replace(/\D/g,"").length<10?["phone","Please put a full phone number in."]:E.postcode.length<5?["postcode","Please put the full postcode in, for where it's going."]:null:["email","That email address doesn't look right."]:["name","Please put your name in."];if(x.hidden=!R,R){x.textContent=R[1],u.querySelector(`[name=${R[0]}]`).focus();return}const T=qb(m,E,await t.link());e.innerHTML=`<h2>Your email is ready to send</h2><p>It should have opened in your email, addressed to us. <b>Press send there</b> and we'll be in touch. If nothing opened, copy it from here and email it to <b>${ep.join("</b> and <b>")}</b>, or call us on <a href="tel:01858575618">01858 575618</a>.</p><textarea readonly rows="10" aria-label="Your request">${fi(T.body)}</textarea><div class="acts"><button type="button" data-copy>Copy it</button><button type="button" class="main" data-close>Done</button></div>`,e.querySelector("[data-copy]").addEventListener("click",()=>r(T.body,"Copied.")),location.href=`mailto:${ep.join(",")}?subject=${encodeURIComponent(T.subject)}&body=${encodeURIComponent(T.body)}`})}return e.addEventListener("click",m=>{(m.target===e||m.target.closest("[data-close]"))&&e.close()}),n.addEventListener("click",async m=>{var x;const g=(x=m.target.closest("[data-bar]"))==null?void 0:x.dataset.bar,u=t.design();if(!(!g||!u||s)){s=!0;try{g==="picture"?await a(u):g==="pack"?await l(u):g==="share"?await c(u):g==="quote"?_(u):g==="deposit"?await p(u):g==="basket"?await d(u):g==="save"&&await t.saveQuote()}catch(w){console.error(w),t.say("That didn't work. Try it again, or call us on 01858 575618.")}finally{s=!1}}}),o}const fS="https://vsjamjfbrjonlzeccgyk.supabase.co/functions/v1/builder-design";function pS(n){const t=new URLSearchParams(n.replace(/^#/,"")),e=t.get("quote")??"";return/^[\w-]{43}\.[\w-]{43}$/.test(e)?{token:e,room:(t.get("room")??"").slice(0,12e3)}:null}function mS(n,t,e,i,s){return{v:1,m:n.model.toLowerCase(),l:n.length,d:n.depth,cz:t?0:1,u:n.metres?"m":"ft",c:n.clad,col:n.clad==="cedar"?"":n.colour,p:n.pack,f:e?n.floor:"",a:n.base?["Groundscrew Base"]:[],fl:i?1:0,x:s?[["ours",s]]:[],mv:{},rm:[],gl:{},e:[]}}const gS=n=>{const t=Array.isArray(n==null?void 0:n.x)?n.x.find(e=>Array.isArray(e)&&e[0]==="ours"):null;return typeof(t==null?void 0:t[1])=="string"&&/^[\w-]{4,12000}$/.test(t[1])?t[1]:null};async function _S(n,t,e=vS){let i=0,s=null,o=!1;const r=l=>{o=!1,t.show(l,!1)};t.show("Getting your quote…",!1);try{const l=await e({action:"load",token:n.token});l.status===410?r("This design link has expired. Call us on 01858 575618 and we'll help."):l.status!==200?r("We couldn't find your quote from this link. Call us on 01858 575618 and we'll help."):((l.saved_design??l.design)&&await t.open(l.saved_design??l.design),i=l.version,l.locked?r("Your order is confirmed. To change anything, call us on 01858 575618."):(o=!0,t.show(l.needs_requote?"We're checking the price for your last changes. You can still change it and save again.":"This is the garden room on your quote. Change anything you like, then save it to your quote.",!0),e({action:"open",token:n.token,open_id:crypto.randomUUID()}).catch(()=>{})))}catch{r("We couldn't reach your quote just now. You can still look round it here. Try the link again later.")}const a=async(l=!1)=>{if(!o)return;const c=await t.now();if(!c)return;s??(s=crypto.randomUUID()),t.show("Saving…",!0,!0);let d;try{d=await e({action:"save",token:n.token,request_id:s,version:i,design:c})}catch{s=null,t.show("That didn't save. Check your connection and try again.",!0);return}if(d.status===409&&d.error==="stale"&&!l)return i=d.version,s=null,a(!0);if(d.status===409&&d.error==="office_changed")return r("We've updated your quote in the office. Call us on 01858 575618 and we'll go through it.");if(d.status===423)return r("Your order is confirmed. To change anything, call us on 01858 575618.");if(s=null,d.status!==200){t.show("That didn't save. Try it again, or call us on 01858 575618.",!0);return}d.version&&(i=d.version),t.show(d.result==="unchanged"?"There's nothing new to save yet.":d.result==="repriced_package"?"Saved. Your quote has been updated with the new price.":d.result==="requote"?"Saved. We'll check the price for your changes and come back to you.":"Saved to your quote.",!0)};return{save:()=>a()}}async function vS(n){const t=await fetch(fS,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n),signal:AbortSignal.timeout(2e4)}),e=await t.json().catch(()=>({}));return{...e,result:e==null?void 0:e.status,status:t.status}}const xS={roof:"apex",cladding:"22mm Loglap (Super Duty)",eavesMm:1880,ridgeMm:2184,summer:{model:"Kelmarsh"},walls:{front:{frameLengthIn:118,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window",widthIn:19.96,heightIn:40.94,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_kelmarsh",label:"Kelmarsh double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:37.35,hinges:"R"},{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window",widthIn:19.96,heightIn:40.94,fromLeftIn:96.54,opening:!1,hinges:"R"}]},back:{frameLengthIn:118,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window, opening",widthIn:19.96,heightIn:40.94,fromLeftIn:69.54,opening:!0,hinges:"R"}]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window, opening",widthIn:19.96,heightIn:40.94,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},wS={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Elkington"},walls:{front:{frameLengthIn:94,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"},{kind:"door",type:"d_elkington",label:"Elkington double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:25.35,hinges:"R"},{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:73.48,opening:!0,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:70.48,opening:!0,hinges:"R"}]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},yS={roof:"pent",cladding:"22mm Loglap (Super Duty)",eavesMm:1880,ridgeMm:2184,summer:{model:"Welford"},walls:{front:{frameLengthIn:139,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:6.82,opening:!0,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:27.33,opening:!0,hinges:"R"},{kind:"door",type:"d_welford",label:"Welford double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:47.85,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:92.65,opening:!0,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:113.17,opening:!0,hinges:"R"}]},back:{frameLengthIn:139,openings:[]},left:{frameLengthIn:94,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:73.48,opening:!0,hinges:"R"}]},right:{frameLengthIn:94,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Sage",covering:"Green mineral felt"},MS={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Stamford"},walls:{front:{frameLengthIn:94,openings:[{kind:"window",type:"w_stamford",label:"Stamford window",widthIn:18.43,heightIn:26.93,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_stamford",label:"Stamford door",widthIn:29.92,heightIn:70.08,fromLeftIn:32.04,hinges:"R"},{kind:"window",type:"w_stamford",label:"Stamford window",widthIn:18.43,heightIn:26.93,fromLeftIn:74.07,opening:!1,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:68,openings:[]},right:{frameLengthIn:68,openings:[]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},bS={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Dodd"},walls:{front:{frameLengthIn:142,openings:[{kind:"window",type:"w_dodd",label:"Dodd window",widthIn:19.96,heightIn:28.54,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_dodd",label:"Dodd double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:49.35,hinges:"R"},{kind:"window",type:"w_dodd",label:"Dodd window",widthIn:19.96,heightIn:28.54,fromLeftIn:120.54,opening:!1,hinges:"R"}]},back:{frameLengthIn:142,openings:[]},left:{frameLengthIn:139,openings:[{kind:"window",type:"w_dodd",label:"Dodd window, opening",widthIn:19.96,heightIn:28.54,fromLeftIn:59.52,opening:!0,hinges:"R"}]},right:{frameLengthIn:139,openings:[{kind:"window",type:"w_dodd",label:"Dodd window, opening",widthIn:19.96,heightIn:28.54,fromLeftIn:59.52,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},SS={2693:{job:"2693",roof:"pent",cladding:"Composite",covering:"EPDM rubber",treatment:"Stone",eavesMm:2089,ridgeMm:2388,studio:{model:"Hartwell",overhangIn:{front:5,back:5,left:6,right:6},fascia:"Anthracite",boards:"vertical",units:"ft"},walls:{front:{frameLengthIn:216,openings:[{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:20.44,opening:!1,hinges:"R"},{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:78.47,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:156.19,opening:!1,hinges:"R"}]},back:{frameLengthIn:216,openings:[]},left:{frameLengthIn:132,openings:[]},right:{frameLengthIn:132,openings:[]}}},3551:{job:"3551",roof:"pent",cladding:"Composite",covering:"EPDM rubber",treatment:"Oak",eavesMm:2019,ridgeMm:2223,studio:{model:"Kilworth",overhangIn:{front:6,back:4,left:6,right:6},fascia:"White",upvc:"White",boards:"vertical",units:"ft"},walls:{front:{frameLengthIn:138,openings:[{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:32.97,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:95.82,opening:!1,hinges:"R"}]},back:{frameLengthIn:138,openings:[]},left:{frameLengthIn:96,openings:[]},right:{frameLengthIn:96,openings:[{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:39.37,heightIn:75.98,fromLeftIn:4.57,opening:!0,hinges:"R",transomIn:51.18}]}}},3734:{job:"3734",roof:"pent",cladding:"22mm Loglap",covering:"EPDM rubber",treatment:"Gardenia",eavesMm:2019,ridgeMm:2223,studio:{model:"Foxton",overhangIn:{front:24,back:4,left:0,right:0},partitionsFromLeftIn:[98.43],rooms:["Storage","Garden room"]},walls:{front:{frameLengthIn:236.22,openings:[{kind:"door",type:"sd_dbl",label:"Super Duty double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:18.74,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:23.62,heightIn:75.98,fromLeftIn:111.77,opening:!0,hinges:"R"},{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:141.3,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:23.62,heightIn:75.98,fromLeftIn:206.26,opening:!0,hinges:"R"}]},back:{frameLengthIn:236.22,openings:[]},left:{frameLengthIn:118.11,openings:[]},right:{frameLengthIn:118.11,openings:[]}}},"example-1":{roof:"reverse apex",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Forest Green",walls:{front:{frameLengthIn:166,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:1.5,hinges:"R",opening:!1,panes:4},{kind:"window",type:"joinery_window_1_pane",label:"1-pane window",widthIn:19.96,heightIn:25.98,fromLeftIn:84.5,hinges:"R",opening:!1,panes:1},{kind:"door",type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,heightIn:68.5,fromLeftIn:111,hinges:"R",opening:!1}]},back:{frameLengthIn:166,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"joinery_window_1_pane",label:"1-pane window",widthIn:19.96,heightIn:25.98,fromLeftIn:36,hinges:"R",opening:!1,panes:1}]},right:{frameLengthIn:91,openings:[]}}},"example-2":{roof:"pent",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Base Only",walls:{front:{frameLengthIn:139,openings:[{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:15.8,hinges:"R",opening:!1},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:34.8,hinges:"R",opening:!1},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:53.8,hinges:"R",opening:!1},{kind:"door",type:"d_std30",label:"Standard Shed Door (30in)",widthIn:30,heightIn:68.5,fromLeftIn:107.5,hinges:"R",opening:!1}]},back:{frameLengthIn:139,openings:[]},left:{frameLengthIn:94,openings:[]},right:{frameLengthIn:94,openings:[]}}},"example-3":{roof:"pent",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,covering:"Standard Felt (Green Mineral)",treatment:"Complete 'golden brown' treatment",walls:{front:{frameLengthIn:116,openings:[{kind:"window",type:"joinery_window_2_pane",label:"2-pane window",widthIn:38.58,heightIn:25.98,fromLeftIn:1.5,hinges:"R",opening:!1,panes:2},{kind:"door",type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,heightIn:68.5,fromLeftIn:61,hinges:"R",opening:!1}]},back:{frameLengthIn:116,openings:[]},left:{frameLengthIn:94,openings:[]},right:{frameLengthIn:94,openings:[]}}},"example-4":{roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Standard Felt (Green Mineral)",treatment:"No",walls:{front:{frameLengthIn:47,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:10.5,hinges:"R",opening:!1}]},back:{frameLengthIn:47,openings:[{kind:"window",type:"w_std_o",label:"Standard Shed Window (Opening)",widthIn:17.52,heightIn:23.5,fromLeftIn:28,hinges:"R",opening:!0}]},left:{frameLengthIn:68,openings:[]},right:{frameLengthIn:68,openings:[]}}},"example-5":{roof:"reverse pent",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Complete 'golden brown' treatment",walls:{front:{frameLengthIn:80,openings:[]},back:{frameLengthIn:80,openings:[{kind:"window",type:"w_std_o",label:"Standard Shed Window (Opening)",widthIn:17.52,heightIn:23.5,fromLeftIn:16.9,hinges:"R",opening:!0},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:49.4,hinges:"R",opening:!1}]},left:{frameLengthIn:59,openings:[]},right:{frameLengthIn:59,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:1.5,hinges:"L",opening:!1}]}}},kelmarsh:xS,elkington:wS,welford:yS,stamford:MS,dodd:bS,"shiplap 8x6":{roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,walls:{front:{frameLengthIn:70,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:22.01,hinges:"R"}]},back:{frameLengthIn:70,openings:[]},left:{frameLengthIn:91,openings:[]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:8.21,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:27.23,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:46.25,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:65.27,opening:!1,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},"heavy duty 8x6":{roof:"apex",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,walls:{front:{frameLengthIn:70,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:22.01,hinges:"R"}]},back:{frameLengthIn:70,openings:[]},left:{frameLengthIn:91,openings:[]},right:{frameLengthIn:91,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:7.67,panes:4,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},"super duty 10x8":{roof:"apex",cladding:"22mm Loglap (Super Duty)",eavesMm:1981,ridgeMm:2286,walls:{front:{frameLengthIn:94,openings:[{kind:"door",type:"d_sd_dbl",label:"Super Duty double doors",widthIn:60.5,heightIn:68.5,fromLeftIn:16.75,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:116,openings:[]},right:{frameLengthIn:116,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:20.17,panes:4,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Black 40kg felt"}},Xo=SS,qn=document.getElementById("view"),vi=document.getElementById("info"),qm=15855850,Yn=new qy;Yn.background=new oe(qm);Yn.fog=new Ch(qm,900,2600);const ze=new si(34,1,1,6e3),Pe=(()=>{try{return new Xy({antialias:!0,preserveDrawingBuffer:!0})}catch(n){throw document.body.innerHTML=`<main style="max-width:34rem;margin:12vh auto;padding:0 20px;font:16px/1.5 'Segoe UI',Arial,sans-serif;color:#243f34"><h1 style="font-size:22px">We can't show the 3D builder on this device</h1><p>Your browser can't draw 3D just now. You can still order from <a href="https://insheds.co.uk">insheds.co.uk</a>, or call us on <a href="tel:01858575618">01858 575618</a> and we'll price it for you.</p></main>`,n}})();Pe.setPixelRatio(Math.min(2,window.devicePixelRatio));Pe.shadowMap.enabled=!0;Pe.shadowMap.type=Ip;Pe.toneMapping=Lp;Pe.toneMappingExposure=1.05;qn.appendChild(Pe.domElement);const ic=new jM;ic.domElement.className="labels";qn.appendChild(ic.domElement);const sn=new NM(ze,Pe.domElement);sn.enableDamping=!0;sn.maxPolarAngle=Math.PI*.49;sn.minDistance=90;sn.maxDistance=900;Yn.add(new IM(16777215,14275268,1.45));const ki=new pm(16774108,2.6);ki.castShadow=!0;ki.shadow.mapSize.set(2048,2048);ki.shadow.bias=-4e-4;ki.shadow.normalBias=.6;ki.shadow.radius=5;Yn.add(ki,ki.target);const Ym=new pm(14674162,.55);Ym.position.set(260,160,-220);Yn.add(Ym);const so=new Xt(new Kl(3e3,64),new ne({color:15133401,roughness:1}));so.rotation.x=-Math.PI/2;so.position.y=-3.7;so.receiveShadow=!0;Yn.add(so);const er=new Xt(new ve(1,.3,1),new ne({color:14276301,roughness:1}));er.position.y=-3.55;er.receiveShadow=!0;Yn.add(er);let Ge=null,Ae=null,ni=null;const ES={front:[0,1],back:[0,-1],left:[-1,0],right:[1,0]};function TS(n){if(!Ae)return;const t=ze.clone(),e=qn.clientWidth,i=qn.clientHeight,s=Ae.width/2+6,o=Ae.depth/2+6,r=24,a=n.clone().sub(sn.target),l=new O,c=[];for(const f of[-1,1])for(const p of[-o,o+Ae.porch])c.push([f*s,Ae.ridge*.98,p,4]),c.push([f*s,0,p,4]);c.push([0,0,o+Ae.porch+r,15],[s+r,0,0,15]);const d=f=>(t.position.copy(sn.target).addScaledVector(a,f),t.lookAt(sn.target),t.updateMatrixWorld(),t.matrixWorldInverse.copy(t.matrixWorld).invert(),c.every(([p,_,m,g])=>{l.set(p,_,m).project(t);const u=(l.x+1)/2*e,x=(1-l.y)/2*i,w=_||g<15?6:62;return u>w&&u<e-w&&x>30+(_?0:g)&&x<i-4-g}));let h=.6;for(;h<3&&!d(h);)h+=.02;n.copy(sn.target).addScaledVector(a,h)}function xi(n,t=!0,e=-.6){if(!Ae)return;const[i,s]=ES[n],r=Math.max(Ae.width,Ae.depth+Ae.porch*.6,Ae.ridge*1.2)*1.55/Math.tan(ze.fov*Math.PI/360)/Math.max(1,Math.min(ze.aspect,1.6))+40,a=e,l=i*Math.cos(a)-s*Math.sin(a),c=i*Math.sin(a)+s*Math.cos(a),d=new O(l*r*.6,Ae.ridge*.55+r*(Ae.low?.09:.17),c*r*.6);sn.target.set(0,Ae.ridge*.42,0),qn.clientHeight<400&&TS(d),t?ni={from:ze.position.clone(),to:d,t:0}:(ni=null,ze.position.copy(d),sn.update())}function AS(){if(!Ae)return;const n=Math.max(Ae.width,Ae.depth,Ae.ridge),t=Math.atan2(ze.position.x-sn.target.x,ze.position.z-sn.target.z),e=n*1.5;ni={from:ze.position.clone(),to:new O(Math.sin(t)*e,Ae.ridge+n*1.4,Math.cos(t)*e),t:0}}const pa=new URLSearchParams(location.search);let xe=null,ma=!1,Qt=null,_n=null,vl="loading",Cs=!1,Es=!1,Ns=!1,An=null,zr="",Yr="loading",ga=!1;const qo=document.getElementById("pricetag"),Di=document.createElement("div"),nr=document.createElement("div"),ba=document.createElement("div");Di.id="selbar";Di.hidden=!0;nr.id="toast";nr.setAttribute("role","status");ba.id="links";ba.innerHTML='<button type="button" data-link="again">Start again</button><button type="button" data-link="doors" class="roomonly" aria-pressed="false">Open doors</button><button type="button" data-link="roof" class="roomonly" aria-pressed="false">Roof off</button><button type="button" data-link="front">Front<span> view</span></button><button type="button" data-link="reset">Reset<span> view</span></button>';qn.append(Di,nr,ba);let ip=0;function vn(n){nr.textContent=n,nr.classList.toggle("on",!!n),clearTimeout(ip),n&&(ip=window.setTimeout(()=>nr.classList.remove("on"),5e3))}function jm(){const n=xe&&Dm(xe);!n||n===zr&&Yr!=="missing"||(zr=n,Yr="loading",An=null,fb(n).then(t=>{zr===n&&(An=t,Yr="ready")},()=>{zr===n&&(Yr="missing")}).then(()=>{if(zr!==n||!xe||ma)return;const t=xe.door,e=An?Gh(An,xe):[];xe.door!==t?Ti(e,!0):e.length?nh(e):na()}))}let jh=!1,th=!1;function na(){jh?th=!0:st&&Fe(st,!0,!0)}document.querySelector("aside").addEventListener("pointerdown",()=>{jh=!0});for(const n of["pointerup","pointercancel"])window.addEventListener(n,()=>setTimeout(()=>{jh=!1,th&&(th=!1,na())}));function Ti(n=[],t=!1){if(!xe)return;const e=Ns;an=!0,Zm(),Ns=!1,He=null,Ui="",jm();const i=An?Gh(An,xe):[];be=db(xe),st=ci(be),Fe(st,t),vn([...n,...i,e?"The doors and windows are back to our standard layout for this building.":""].filter(Boolean).join(" "))}function vr(n={}){document.body.classList.add("designing"),document.querySelector(".sb-title").textContent="Build your garden building",xe={...$h,picks:{},...n},Ns=!1,ji(xe),Ti()}let xl=0,Km=0,mo=!1,ks=!1;const sp=n=>({length:Rl[n][0],depth:Rl[n][1]});function Zm(){ma=!1,Qt=null,Cs=Es=!1,document.body.classList.remove("room")}const RS=()=>({c:Qt,rec:st,standard:be,product:_n,state:vl,open:Ss(),selected:He});function Jm(n=!0){const t=Qt.model;vl="loading",_n=null,_b(t).then(e=>{(Qt==null?void 0:Qt.model)===t&&(_n=e,vl="ready")},()=>{(Qt==null?void 0:Qt.model)===t&&(vl="missing")}).then(()=>{if((Qt==null?void 0:Qt.model)!==t||!_n){(Qt==null?void 0:Qt.model)===t&&na();return}const e=Qt,i=ea(_n,e),s=_n.variants,o=xl?s.find(r=>r.id===xl):void 0;if(xl=0,o){e.length=o.length,e.depth=o.depth,e.clad=o.clad,e.pack=o.pack,xr(),na();return}if(n&&!Ma(_n,e)||e.length<i[0]||e.depth<i[1]){const r=l=>Math.abs(l.length-e.length)+Math.abs(l.depth-e.depth),a=[...s].sort((l,c)=>r(l)-r(c))[0];e.length=a.length,e.depth=a.depth,xr();return}Kh(),na()})}function Kh(){Qt&&vm(Qt,op(/paint/i),op(/composite/i))}const op=n=>{const t=Qt?ml(_n,Qt,n).map(e=>e.label):[];return t.length?t:void 0};function xr(n="",t=!1){if(!Qt)return;const e=mo;Kh(),be=gm(Qt),st=ci(be),He=null,Ui="",mo=!1,ks=!1,Fe(st,t),vn([n,e?"The doors and windows are back to the standard layout for this studio.":""].filter(Boolean).join(" "))}function oo(n={},t=!0){document.body.classList.add("designing","room"),document.querySelector(".sb-title").textContent="Build your garden building",xe??(xe={...$h,picks:{}}),ma=!0,Ns=!1,an=!0,Cs=Es=!1,mo=!1,ga=!1,Qt={...Al,...n},xr(),Jm(t)}function jr(n,t=""){if(!st)return!1;const e=ci(st),i=n(e);return i.ok?(st=e,mo=!0,vn(t),Fe(st,!0),!0):(vn(i.why),Fe(st,!0,!0),!1)}function Vc(){const n=ze.position.clone().sub(sn.target);return Math.abs(n.x)>Math.abs(n.z)?n.x>0?"right":"left":n.z>=0?"front":"back"}function eh(n,t,e=""){!Qt||Qt.length===n&&Qt.depth===t||(Qt.length=n,Qt.depth=t,xr(e))}function IS(n,t){var s,o,r,a,l,c,d;const e=Qt,i=()=>{Kh();for(const h of[be,st])_m(h,e);vn(""),Fe(st,!0)};if(n==="studio"){if(e.model===t)return;const h=Ma(_n,e);e.model=t,xr(),Jm(h)}else if(n==="rlength"){const h=Number(t),f=(_n==null?void 0:_n.variants.filter(p=>p.length===h).map(p=>p.depth))??[];eh(h,!f.length||f.includes(e.depth)?e.depth:f[0])}else if(n==="rdepth")eh(e.length,Number(t));else if(n==="runit")e.metres=t==="m",i();else if(n==="rclad")e.clad=t,i();else if(n==="rcolour")e.colour=t,i();else if(n==="rpack")e.pack=t,i();else if(n==="rfloor")e.floor=t,i();else if(n==="rbase")e.base=!e.base,i();else if(n==="rselect"){He=He===t?null:t;const h=He&&(((s=vo(st,t))==null?void 0:s.wall)??((a=(r=(o=st.studio)==null?void 0:o.outside)==null?void 0:r.find(f=>f.id===t))==null?void 0:a.wall));h&&h!==Vc()&&xi(h),Fe(st,!0,!0)}else if(n==="rremove"){const h=(c=(l=st.studio)==null?void 0:l.outside)==null?void 0:c.find(p=>p.id===t),f=((d=es(st).find(p=>p.id===t))==null?void 0:d.o.label)??(h?Fn[h.kind].label:"That");He===t&&(He=null),jr(p=>JM(p,t),`${f} taken out.`)}else if(n==="rback")jr(h=>QM(h,be,t),"Put back.");else if(n==="rwall"){const[h,f]=t.split(":");jr(p=>xm(p,h,f,null))&&xi(f)}else if(n==="rreset")mo=!1,xr("Back to the standard studio.",!0);else if(n==="rflip"){ks=!ks,be=Us(be),st=Us(st),He=null,vn(""),Fe(st,!0);const h=ie.find(f=>st.walls[f].openings.some(p=>p.kind==="window")&&f!=="front");xi("front",!0,h==="left"?.6:-.6)}else if(n==="radd"){const h=`a${++Km}`;let f;const p=t==="light"||t==="ac"?Fn[t].label:un[t].label;jr(_=>{const m=KM(_,t,Vc(),h);return m.ok&&(f=m.wall),m})&&(He=h,vn(`${p} added to the ${da[f]}. Drag it where you want it.`),f&&f!==Vc()&&xi(f),Fe(st,!0,!0))}}function CS(n,t){if(!xe)return;if(n==="summary"){ga=!ga,st&&Fe(st,!0,!0);return}if(n==="kind"&&t==="garden"){ma||oo();return}if(Qt&&n!=="kind"){IS(n,t);return}const e=xe,i={...e};if(n==="kind"){if(e.kind===t&&!ma)return;e.kind!==t&&(e.clad="shiplap"),e.felt==="40kg"&&(e.felt="20kg"),e.kind=t,e.extraIn=0,e.verandahFt=0,t==="summer"?Object.assign(e,Vo[e.model]):Object.assign(e,{roof:"apex",length:8,gable:6}),Ti(ji(e));return}if(n==="model"){if(e.model===t)return;e.model=t,e.verandahFt=0,e.clad="shiplap",Object.assign(e,Vo[t]),Ti(ji(e));return}if(n==="roof"){if(e.roof===t)return;e.roof=t,Ti(ji(e));return}if(n==="clad"){if(e.clad===t)return;const o=a=>a==="weatherboard"||a==="shiplap"||e.kind!=="shed";e.clad=t,i.clad==="super"&&e.felt==="40kg"&&(e.felt="20kg");const r=ji(e);if(Ns&&o(i.clad)&&o(e.clad)&&e.roof===i.roof){nh(r);return}Ti(r,e.roof===i.roof);return}if(n==="door"){const o=t;if(e.door===o||!st||!be)return;if(!Ns){e.door=o,Ti(ji(e),!0);return}const{button:r,...a}=Er[o],l=ci(st),c=Dg(l,a);if(!c.ok){vn(c.why);return}e.door=o,st=l;for(const d of ie){const h=be.walls[d].openings.find(f=>f.kind==="door");if(h){Object.assign(h,a);break}}Fe(st,!0);return}if(n==="windows"||n==="openers"||n==="align"){Zh(o=>n==="windows"?t==="1"?Cg(o):Lg(o):n==="openers"?Pg(o,t==="1"?1:-1):fh(o,t.split(":")[0],t.split(":")[1]));return}if(n==="unit")e.metres=t==="m";else if(n==="height")e.extraIn=Number(t);else if(n==="treatment")e.treatment=t;else if(n==="paint")e.paint=t||null;else if(n==="felt")e.felt=t;else if(n==="verandah")e.verandahFt=Number(t);else if(n==="pick"){const[o,r,...a]=t.split(":"),l=a.join(":"),c=e.picks[r]??[];e.picks[r]=o==="s"?[l]:c.includes(l)?c.filter(h=>h!==l):[...c,l];const d=!!(st!=null&&st.groundScrews);for(const h of[be,st])h&&Nl(h,e);st&&Fe(st,!0,d===!!st.groundScrews);return}const s=ji(e);e.roof!==i.roof?Ti(s):(nh(s),e.verandahFt!==i.verandahFt&&xi("front"))}function nh(n=[]){if(!xe||!st||!be)return;jm();const t=xe.door,e=An?Gh(An,xe):[];if(xe.door!==t){Ti([...n,...e],!0);return}Nl(be,xe),Nl(st,xe),vn([...n,...e].join(" ")),Fe(st,!0)}let an=pa.get("embed")!=="1"||pa.get("edit")==="1",be=null,st=null,Ui="";function ir(n,t){xe=null,Zm(),document.body.classList.remove("designing"),an=t,be=Tp(fg(ci(n))),st=ci(be),Ui="",He=null,Fe(st,!1)}function Zh(n){if(!st)return;const t=ci(st),e=n(t);e.ok?(st=t,Ui="",Ns=!0):Ui=e.why,xe&&(vn(Ui),Ui=""),Fe(st,!0),e.ok&&(LS(),wl==null||wl())}let ih=null,wl=null;function LS(){if(!ih||!st||!be||!an)return;const n=gh(be,st);window.parent.postMessage({type:"insheds-design-change",record:bl(st),extrasTotal:n.total,extrasLines:n.lines,warnings:mh(st)},ih)}function Qm(){Ge&&(Yn.remove(Ge),Ge.traverse(n=>{var e;n.element&&n.element.remove();const t=n;if(t.isMesh){t.geometry.dispose();for(const i of Array.isArray(t.material)?t.material:[t.material])(e=i.map)==null||e.dispose(),i.dispose()}}),Ge=null)}const zl=new Set;function sc(n){const t=Y1(n,an&&!Qt?He:null,bn.at);if(Es)for(const e of t.lid)e.visible=!1;for(const e of I1())zl.has(e)||(Pe.initTexture(e),zl.add(e));return Qm(),Ge=t.group,Yn.add(Ge),Ae=t,t}const bn={at:0,from:0,to:0,start:0},PS=matchMedia("(prefers-reduced-motion: reduce)");function DS(){Object.assign(bn,{from:bn.at,to:Cs?1:0,start:performance.now()})}function US(n){const t=Cs?1:0;if(bn.to!==t&&Object.assign(bn,{at:t,from:t,to:t}),bn.at===bn.to||!Ae)return;const e=PS.matches?1:1100,i=.14,s=Math.min(1,(n-bn.start)/e),o=r=>{const a=Math.min(1,Math.max(0,r));return a*a*a*(a*(a*6-15)+10)};Ae.doors.forEach((r,a)=>{const l=o((s-i*(a%2))/(1-i));r.leaf.rotation.y=r.turn*(bn.from+(bn.to-bn.from)*l)}),bn.at=s>=1?bn.to:bn.from+(bn.to-bn.from)*o(s)}const Ls=document.createElement("div");Ls.id="plan";Ls.hidden=!0;const Os=document.createElement("button");Os.id="planbtn";Os.hidden=!0;Os.textContent="Floor plan";qn.append(Ls,Os);Os.addEventListener("click",()=>{Ls.hidden=!Ls.hidden,Os.textContent=Ls.hidden?"Floor plan":"Back to 3D"});function NS(n){var e;const t=!!((e=n.studio)!=null&&e.plan);Os.hidden=!t,Ls.innerHTML=t?nb(n):"",t||(Ls.hidden=!0,Os.textContent="Floor plan")}function kS(n){const t=Math.max(1,n/200);sn.maxDistance=900*t,Object.assign(Yn.fog,{near:900*t,far:2600*t})}function rp(){const n=document.activeElement;return!n||!(vi.contains(n)||qo.contains(n))?"":n.getAttribute("name")?`[name="${n.getAttribute("name")}"]`:n.dataset.glass?`[data-glass="${n.dataset.glass}"]`:n.dataset.c?`[data-c="${n.dataset.c}"][data-v="${CSS.escape(n.dataset.v??"")}"]`:""}function tg(){for(const n of Array.from(ba.querySelectorAll("[data-link=doors],[data-link=roof]"))){const t=n.dataset.link==="doors"?Cs:Es;n.textContent=n.dataset.link==="doors"?t?"Close doors":"Open doors":t?"Roof on":"Roof off",n.setAttribute("aria-pressed",String(t))}}function Fe(n,t=!1,e=!1){var I,y,M;const i=ah(n);if(i.length&&!n.walls){Qm(),vi.innerHTML=`<b>This design can't be drawn</b><br>${i.join("<br>")}`;return}const s=e&&Ae?Ae:sc(n);NS(n);const o=Math.max(s.width,s.depth,s.ridge);er.scale.set(s.width+30,1,s.depth+s.porch+30),er.position.z=s.porch/2;const r=Sm(n);if(er.visible=!r,so.position.y=s.ground,so.material.depthWrite=!r,so.renderOrder=r?-2:0,ki.position.set(-o*.9,o*(n.summer?1.15:1.7),o*1.25),Object.assign(ki.shadow.camera,{left:-o*1.3,right:o*1.3,top:o*1.3,bottom:-o*1.3,near:1,far:o*5}),ki.shadow.camera.updateProjectionMatrix(),kS(o),!t){const b=(W,dt)=>n.walls[W].openings.some(At=>At.kind===dt),P=ie.filter(W=>b(W,"door")),N=P.find(W=>b(W,"window"))??P[0]??"front",B=["front","right","back","left"],D=B.indexOf(N),F=B[(D+1)%4],q=B[(D+3)%4];xi(N,!1,!b(F,"window")&&b(q,"window")?.6:-.6)}const a={apex:"Apex","reverse apex":"Reverse apex",pent:"Pent","reverse pent":"Reverse pent"}[n.roof],l=(b,P,N,B,D="",F=!1,q="b")=>`<button class="${q}${F?" on":""}" data-act="${b}" data-wall="${P}" data-i="${N}"${D}>${B}</button>`,c=b=>Oe(n)?{front:"Front",back:"Back",left:"Left end",right:"Right end"}[b]:b[0].toUpperCase()+b.slice(1),d={front:"F",back:"B",left:"L",right:"R"},h=uh(n);if(Qt){const b=RS(),P=rp(),N=Cb(b);qo.hidden=!1,qo.innerHTML=Ab(b),vi.innerHTML=Ib(b),Di.hidden=!N,N&&(Di.innerHTML=N),tg(),yl(),P&&((I=document.querySelector(`aside ${P}`))==null||I.focus({preventScroll:!0}));return}const f=!!xe,p=b=>h.filter(P=>P.kind===b).map(P=>`<div class="cat-item"><span class="nm">${P.label}${f?` <small>+${Is(Ep(n,P.make()))}</small>`:""}</span>${ie.map(N=>l("add",N,"",d[N],` data-key="${P.key}" title="Add to the ${c(N).toLowerCase()} wall" aria-label="Add ${P.label} to the ${c(N).toLowerCase()} wall"`,!1,"facebtn")).join("")}</div>`).join(""),_=ie.flatMap(b=>n.walls[b].openings.map((P,N)=>({w:b,o:P,i:N})).sort((P,N)=>P.o.fromLeftIn-N.o.fromLeftIn)),m=(b,P)=>`<div class="fld"><span>${P}</span><div class="seg">${b}</div></div>`,g=(b,P,N)=>{const B=P.kind==="door"&&P.widthIn<40,D=m(`${l("move",b,N,"&laquo;",' data-by="-6" title="6in left"',!1,"s")}${l("move",b,N,"&lsaquo;",' data-by="-1" title="1in left"',!1,"s")}${l("move",b,N,"&rsaquo;",' data-by="1" title="1in right"',!1,"s")}${l("move",b,N,"&raquo;",' data-by="6" title="6in right"',!1,"s")}`,"Move"),F=li(P)?m([1,2,3,4].map(dt=>l("panes",b,N,String(dt),` data-n="${dt}"`,P.panes===dt,"s")).join(""),"Panes"):"",q=P.kind==="window"?m(l("open",b,N,"Fixed","",!P.opening,"s")+l("open",b,N,"Opening","",!!P.opening,"s"),"Type"):"",W=B?m(l("hinge",b,N,"Left","",P.hinges==="L","s")+l("hinge",b,N,"Right","",P.hinges!=="L","s"),"Hinged"):"";return`<div class="op-c">${D}${F}${q}${W}</div>`},u=an?_.find(b=>b.o.id===He):void 0;Di.hidden=!(u&&xe),u&&xe&&(Di.innerHTML=`<div class="bar-h"><b>${u.o.label??u.o.kind}</b> <span>${c(u.w)}, ${Ni(n,u.o.fromLeftIn)} from the left. Drag to move it.</span>${l("remove",u.w,u.i,"Remove","",!1,"rm")}${l("select",u.w,u.i,"&times;",` data-id="${He}" aria-label="Close"`,!1,"x")}</div>${g(u.w,u.o,u.i)}`);const x=_.length?_.map(({w:b,o:P,i:N})=>{const B=P.id,D=an&&He===B;return`<div class="placed${D?" sel":""}"><div class="row" data-act="select" data-wall="${b}" data-i="${N}" data-id="${B}">
      <span class="nm">${P.label??P.kind}<br><small style="color:var(--mute);font-weight:500">${Ni(n,P.fromLeftIn)} from the left · ${Ni(n,P.widthIn)} wide</small></span>
      <span class="face">${c(b)}</span>${an?l("remove",b,N,"Remove","",!1,"rm"):""}</div>${D&&!xe?g(b,P,N):""}</div>`}).join(""):'<div class="none">Nothing placed yet.</div>',w=ie.map(b=>{const P=Wl(n,b).length,N=Oe(n)?{front:"high side",back:"low side",left:"",right:""}[b]:"";return`<div class="wrow"><div><b>${c(b)}</b><span>${[N,gi(n,b)+(ln(n)?"":` (frame ${hg(n.walls[b].frameLengthIn)})`),P===1?"truss in the middle":P>1?`${P} trusses`:""].filter(Boolean).join(" · ")}</span></div>${l("view",b,"","View",' title="Turn the building to this wall"',!1,"b view")}</div>`}).join(""),v=[...i,...mh(n)],E=an&&be?gh(be,n):null,R=!!(E&&(E.total||E.lines.length)),T=`<details class="acc" ${Ss().has("items")?"open":""} data-sec="items"><summary>Doors &amp; windows</summary><div class="accbody">
      ${an?`<div class="tip">Pick an item and choose a wall: <b>F</b>ront, <b>B</b>ack, <b>L</b>eft or <b>R</b>ight. Drag a door or window along its wall to move it, or click a placed item below to change it.</div>
      <div class="plbl">Doors</div>${p("door")}
      <div class="plbl">Windows</div>${p("window")}`:""}
      <div class="plbl">Placed items</div>${x}
    </div></details>`;if(qo.hidden=!f,f){const b={c:xe,rec:n,product:An,state:Yr,open:Ss()},P=rp();qo.innerHTML=xb(b,be,ga)+(v.length?`<p class="warn">${v.join("<br>")}</p>`:""),vi.innerHTML=Tb(b)+T,yl(),P&&((y=document.querySelector(`aside ${P}`))==null||y.focus({preventScroll:!0}));return}yl(),vi.innerHTML=`<div class="spec"><div class="head">${n.job?`Order ${n.job} · `:""}${n.summer?`${n.summer.model} summer house · ${ia(n)}`:`${ia(n)} ${a.toLowerCase()}`} · ${n.cladding??""}</div>
    <div class="sub">${[rh(n),/^(no|none)$/i.test(n.treatment??"")?"Untreated":n.treatment].filter(Boolean).join(" · ")}</div></div>
    ${an?`<div class="price${R?" has":""}"><div class="price-h"><span>Your changes</span><b>${E&&E.total?`+£${E.total}`:E!=null&&E.lines.some(b=>/priced by the office/.test(b))?"Office to price":"No extra cost"}</b></div>${E&&E.lines.length?`<ul>${E.lines.map(b=>`<li>${b}</li>`).join("")}</ul>`:""}
      ${l("reset","","","Start again","",!1,"link")}</div>`:""}
    ${ln(n)?`<p class="note">${n.studio.model} garden room · ${gi(n,"front")} x ${gi(n,"left")}${(M=n.studio.rooms)!=null&&M.length?` · ${n.studio.rooms.join(" | ")}`:""}${an?`<br>${su(n)}`:""}</p>`:""}
    ${n.summer&&an?`<p class="note">${su(n)}</p>`:""}
    ${Ui?`<p class="msg">${Ui}</p>`:""}
    ${v.length?`<p class="warn">${v.join("<br>")}</p>`:""}
    ${T}
    ${an&&ln(n)?`<details class="acc" ${Ss().has("finish")?"open":""} data-sec="finish"><summary>Colours</summary><div class="accbody"><div class="plbl">Fascias</div><div class="seg wide">${yg.map(b=>l("fascia","","",b,` data-key="${b}"`,Yo(n)===b,"s")).join("")}</div>
      <div class="plbl">UPVC, outside (white inside)</div><div class="seg wide">${bg.map(b=>l("upvc","","",b,` data-key="${b}"`,no(n)===b,"s")).join("")}</div></div></details>`:""}
    ${an&&yp(n)?`<details class="acc" ${Ss().has("finish")?"open":""} data-sec="finish"><summary>Verandah</summary><div class="accbody"><div class="seg wide">${Tg.map(b=>l("verandah","","",b?`${b}ft`:"None (18in roof)",` data-n="${b}"`,(n.summer.verandahFt??0)===b,"s")).join("")}</div></div></details>`:""}
    <details class="acc" ${Ss().has("walls")?"open":""} data-sec="walls"><summary>Walls</summary><div class="accbody">${w}
      <p class="note foot">Each wall is seen from outside and measured from its left end. Window heights are indicative.</p></div></details>`}let He=null;const OS=new Set(["items","finish"]),FS=new Set(["size","options"]),BS=new Set(["size","clad","pack","base","items"]),Ss=()=>Qt?BS:xe?FS:OS;vi.addEventListener("toggle",n=>{var e;const t=n.target;(e=t.dataset)!=null&&e.sec&&t.isConnected&&(t.open?Ss().add(t.dataset.sec):Ss().delete(t.dataset.sec))},!0);let zS=1e3;const Jh=n=>{if(n.target.closest("select"))return;const t=n.target.closest("[data-c]");if(t){CS(t.dataset.c,t.dataset.v??"");return}const e=n.target.closest("[data-act]");if(!e||!st)return;const{act:i,wall:s,i:o,by:r,n:a,key:l,id:c}=e.dataset,d=s,h=Number(o);if(i==="view"){xi(d);return}if(i==="select"){He=He===c?null:c,He&&xi(d),Fe(st,!0);return}if(!(e.classList.contains("on")&&(i==="panes"||i==="open"||i==="hinge"||i==="fascia"||i==="upvc"||i==="verandah"))){if(i==="reset"&&be){st=ci(be),Ui="",He=null,Fe(st,!0);return}i==="remove"&&n.stopPropagation(),Zh(f=>{const p=i==="move"?dh(f,d,h,Number(r)):i==="panes"?hh(f,d,h,Number(a)):i==="open"?xe?Sp(f,d,h,!f.walls[d].openings[h].opening):xp(f,d,h):i==="hinge"?Eg(f,d,h):i==="fascia"?Mg(f,l):i==="upvc"?Sg(f,l):i==="verandah"?Ag(f,Number(a)):i==="remove"?wp(f,d,h):i==="add"?bp(f,d,l):{ok:!1,why:""};if(p.ok&&i==="add"){const _=f.walls[d].openings[f.walls[d].openings.length-1];_.id=`n${zS++}`,He=_.id}return p}),i==="add"&&He&&xi(d)}},eg=n=>{var e;const t=n.target;(e=t.dataset)!=null&&e.glass&&jr(i=>t1(i,t.dataset.glass,t.value))};vi.addEventListener("change",eg);Di.addEventListener("change",eg);vi.addEventListener("click",Jh);qo.addEventListener("click",Jh);Di.addEventListener("click",Jh);Di.addEventListener("pointerdown",n=>n.stopPropagation());vi.addEventListener("change",n=>{const t=n.target;if(Qt&&(t.name==="rlength"||t.name==="rdepth")){const o=Qt,r=Number(t.value),a=o.metres?r/.3048:Math.round(r*2)/2,l=Math.abs(a-Math.round(a))<.02?Math.round(a):Math.round(a*1e3)/1e3,c=t.name==="rlength";setTimeout(()=>{if(Qt!==o)return;const d=ea(_n,o)[c?0:1],h=Math.min(40,Math.max(d,l));if(!(r>0)){vn("Type a size, like 15."),Fe(st,!0,!0);return}const f=Math.abs(h-l)>.01?`The ${o.model} goes from ${Zd({...o,length:ea(_n,o)[0],depth:ea(_n,o)[1]})} up to ${Zd({...o,length:40,depth:40})}, so it's been set to fit.`:"";if(Math.abs((c?o.length:o.depth)-h)<.01){vn(f),Fe(st,!0,!0);return}eh(c?h:o.length,c?o.depth:h,f)});return}if(!xe||t.name!=="width"&&t.name!=="depth")return;const e=xe,i=Number(t.value),s=e.metres?Math.round(i/.3048):Math.round(i*12)/12;setTimeout(()=>{if(!(s>=3&&s<=40)){vn(e.metres?"Sizes run from 0.9m to 12m.":"Sizes run from 3ft to 40ft."),st&&Fe(st,!0);return}Math.abs((t.name==="width"?tc(e):ec(e))-s)<.01||((t.name==="width"?sb:ob)(e,s),Ti(ji(e)))})});ba.addEventListener("click",n=>{var i;const t=(i=n.target.closest("[data-link]"))==null?void 0:i.dataset.link;if(!t||!st)return;if(t==="again"){if(Cs=Es=!1,ga=!1,Qt)oo({...Qt,base:!1},!1);else if(xe){const{kind:s,model:o,roof:r,clad:a,length:l,gable:c,treatment:d,paint:h,metres:f}=xe;vr({kind:s,model:o,roof:r,clad:a,length:l,gable:c,treatment:d,paint:h,metres:f})}else vr();vn("Back to our standard one in this size.");return}if(t==="doors"||t==="roof"){if(t==="doors"){Cs=!Cs,DS(),tg();return}Es=!Es,Fe(st,!0),t==="roof"&&Es&&AS();return}const e=ie.find(s=>st.walls[s].openings.some(o=>o.kind==="door"))??"front";xi(e,!0,t==="front"?0:-.6)});function Qh(){const n=qn.clientWidth,t=qn.clientHeight;Pe.setSize(n,t),ic.setSize(n,t),ze.aspect=n/t,ze.updateProjectionMatrix(),Wc&&(!ng||Math.abs(n-Wc)>60)&&t<400&&st&&Ae&&xi(ie.find(e=>st.walls[e].openings.some(i=>i.kind==="door"))??"front",!1),Wc=n}let Wc=0,ng=!1;sn.addEventListener("start",()=>{ng=!0});new ResizeObserver(Qh).observe(qn);Qh();const ap=new O;Pe.setAnimationLoop(()=>{if(ni){ni.t=Math.min(1,ni.t+.045);const n=1-Math.pow(1-ni.t,3);ze.position.lerpVectors(ni.from,ni.to,n),ni.t>=1&&(ni=null)}US(performance.now()),sn.update(),Ge==null||Ge.traverse(n=>{const t=n.userData.normal;t&&(ap.copy(ze.position).sub(n.position).normalize(),n.visible=t.dot(ap)>.15)}),Pe.render(Yn,ze),ic.render(Yn,ze)});const ig=["https://crm.insheds.uk","https://bright-start-crm.lovable.app"],$S=n=>ig.includes(n)||/^https:\/\/[a-z0-9-]+\.lovable\.app$/.test(n)&&n.includes("4406f844");window.addEventListener("message",n=>{if(!$S(n.origin))return;const t=n.data;t&&t.type==="insheds-design-record"&&t.record&&(ih=n.origin,ir(t.record,t.editable===!0||pa.get("edit")==="1"))});const Gn=pa,Yi=Gn.get("demo"),$l={"shiplap 8x6":{treatment:"complete"},"heavy duty 8x6":{clad:"heavy",treatment:"complete"},"super duty 10x8":{clad:"super",length:10,gable:8,treatment:"complete"},kelmarsh:{kind:"summer",model:"Kelmarsh",...Vo.Kelmarsh},elkington:{kind:"summer",model:"Elkington",...Vo.Elkington},welford:{kind:"summer",model:"Welford",...Vo.Welford,paint:"Sage Green"},stamford:{kind:"summer",model:"Stamford",...Vo.Stamford},"potting 8x6":{kind:"potting",treatment:"complete"}},xo=document.getElementById("picker");xo.innerHTML="<span>Test designs</span>"+[...Object.keys(Xo),"potting 8x6"].map(n=>`<button data-job="${n}">${/^example-/.test(n)?n.replace("example-",""):n}</button>`).join("");xo.insertAdjacentHTML("beforeend",`<form id="any"><input name="size" placeholder="Any size, e.g. 20 x 10" aria-label="Size, length first" autocomplete="off">
  <select name="kind" aria-label="Type"><option>Shiplap</option><option>Heavy Duty</option><option>Super Duty</option><option>Weatherboard</option>${Object.keys(ns).map(n=>`<option>${n}</option>`).join("")}</select>
  <select name="roof" aria-label="Roof"><option value="apex">Apex</option><option value="pent">Pent</option></select><button>Draw it</button><em></em></form>`);xo.querySelector("form").addEventListener("submit",n=>{n.preventDefault();const t=n.target,e=l=>t.elements.namedItem(l).value,i=t.querySelector("em"),s=jc(e("size")),o=e("kind"),r=e("roof");if(!s){i.textContent=`Type a size like 20 x 10 or 8'6" x 6', up to 40ft.`;return}i.textContent="";const a=o in ns?_p({model:o,lengthFt:s.lengthFeet,widthFt:s.widthFeet,cladding:"Shiplap T&G",roof:r}):_h({size:e("size"),roof:r,cladding:{Shiplap:"Shiplap T&G","Heavy Duty":"Heavy Duty T&G","Super Duty":"22mm Loglap (Super Duty)"}[o]??o});a&&ir({...a,treatment:"Complete 'golden brown' treatment"},!0)});xo.addEventListener("click",n=>{var e;const t=(e=n.target.dataset)==null?void 0:e.job;t&&(history.replaceState(null,"",`?demo=${encodeURIComponent(t)}`),$l[t]?vr($l[t]):ir(Xo[t],!0))});xo.hidden=!Yi&&!Gn.has("test");Gn.get("embed")==="1"&&(xo.style.display="none",document.body.classList.add("embed"));Pe.domElement.addEventListener("pointerdown",()=>{ni=null});const Hl=(n,t)=>JSON.stringify(n.walls)===JSON.stringify(t.walls);async function sg(){var t,e;const n=Qt?{room:{c:Qt,flipped:ks,...Hl(be,st)?{}:{openings:lp(st)},...(e=(t=st.studio)==null?void 0:t.outside)!=null&&e.length?{outside:st.studio.outside}:{}}}:{shed:{c:xe,...Hl(be,st)?{}:{openings:lp(st)}}};return`${location.origin}/#d=${await Hb(n)}`}const lp=n=>Object.fromEntries(ie.map(t=>[t,n.walls[t].openings]));function HS(n,t){const e=He,i=Pe.getPixelRatio(),s=[];Ge==null||Ge.traverse(l=>{l.userData.normal&&l.visible&&(s.push(l),l.visible=!1)}),Pe.setPixelRatio(1),Pe.setSize(n,t,!1),ze.aspect=n/t,ze.updateProjectionMatrix(),ze.updateMatrixWorld();const o=new Fs().makeEmpty();Ge==null||Ge.traverseVisible(l=>{l.isMesh&&o.expandByObject(l)});let r=0;for(const l of[o.min.x,o.max.x])for(const c of[o.min.y,o.max.y])for(const d of[o.min.z,o.max.z]){const h=new O(l,c,d).project(ze);r=Math.max(r,Math.abs(h.x),Math.abs(h.y))}ze.zoom=r>0&&r<.86?Math.min(2,.86/r):1,ze.updateProjectionMatrix(),Pe.render(Yn,ze),ze.zoom=1;const a=Pe.domElement.toDataURL("image/jpeg",.92);for(const l of s)l.visible=!0;return He=e,Pe.setPixelRatio(i),Qh(),a}const yl=uS(document.getElementById("foot"),{design:()=>!st||!be||!xe||pa.get("embed")==="1"?null:Qt?Kb(Qt,st,be,_n):jb(xe,st,be,An),link:sg,picture:HS,model:()=>(Qt==null?void 0:Qt.model)??null,say:vn,saving:()=>og,saveQuote:async()=>{await(ro==null?void 0:ro.save())},basket:n=>Qt||!xe||!An||!be||!st?null:rS(An,xe,be,st,n),setId:()=>(An==null?void 0:An.setId)??""}),Xc=pS(location.hash),il=document.getElementById("quoted");let ro=null,og=!1;function GS(n,t,e=!1){var i;og=t,il.hidden=!1,il.innerHTML=`<p></p>${t?`<button type="button"${e?" disabled":""}>Save to my quote</button>`:""}`,il.querySelector("p").textContent=n,(i=il.querySelector("button"))==null||i.addEventListener("click",()=>ro==null?void 0:ro.save()),yl()}async function cp(n){const t=gS(n),e=t?await Hm(t):null,i=Qo.find(s=>s.toLowerCase()===(n==null?void 0:n.m));if(i){if(e!=null&&e.room){ag(e);return}oo(Yh({...Mm(n),model:i}),!1),n.fl&&(ks=!0,be=Us(be),st=Us(st),Fe(st,!0))}}async function VS(){var s,o;if(!Qt||!st)return null;const n=Qt,t=gm(n),e=ks?Us(t):t,i=!Hl(st,e)||!!((o=(s=st.studio)==null?void 0:s.outside)!=null&&o.length);return mS(n,Ma(_n,n),Li[n.pack].laminate,ks,i?(await sg()).split("#d=")[1]??null:null)}async function rg(){const n=/^#d=([\w-]+)$/.exec(location.hash);if(!n)return!1;const t=await Hm(n[1]);return t?(ag(t),!0):(vn("That design link isn't complete. Ask for it again, or start a new one here."),!1)}function ag(n){var e;const t=i=>{var r,a;const s=st,o=Fb(be,i);(a=(r=n.room)==null?void 0:r.outside)!=null&&a.length&&o.studio&&(o.studio.outside=n.room.outside,fr(o));try{return st=o,Fe(st,!1),!Hl(o,be)}catch{return st=s,Fe(st,!1),!1}};n.room?(oo(n.room.c,!1),n.room.flipped&&(ks=!0,be=Us(be),st=Us(st)),mo=t(n.room.openings)||!!((e=n.room.outside)!=null&&e.length),Km=100):n.shed&&(vr(n.shed.c),Ns=t(n.shed.openings))}window.addEventListener("hashchange",()=>{/^#d=/.test(location.hash)&&rg()});const Ps=new PM,dp=new vt;let Xe=null,ai=0;const Rn=document.createElement("div");Rn.className="readout";Rn.hidden=!0;qn.append(Rn);function lg(n){const t=Pe.domElement.getBoundingClientRect();dp.set((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1),Ps.setFromCamera(dp,ze)}function tu(n,t){const e=new O;if(!Ps.ray.intersectPlane(t,e)||!Ae)return null;const i=Ae.walls[n];return e.sub(i.o).dot(i.u)}Pe.domElement.addEventListener("pointerdown",n=>{if(!an||!st||!Ge||!Ae)return;if(lg(n),Qt){XS(n);return}const t=Ps.intersectObjects(Ge.children,!1).find(l=>l.object.userData.opening);if(!t)return;const{wall:e,idx:i}=t.object.userData.opening,s=Ae.walls[e],o=new pi().setFromNormalAndCoplanarPoint(s.n,s.o),r=tu(e,o);if(r===null)return;n.stopImmediatePropagation(),sn.enabled=!1;const a=st.walls[e].openings[i];Xe={wall:e,idx:i,from:a.fromLeftIn,u0:r,plane:o,to:a.fromLeftIn,trial:st,x:n.clientX,y:n.clientY,live:!1},He=a.id??null,Pe.domElement.setPointerCapture(n.pointerId),Pe.domElement.style.cursor="grabbing"},{capture:!0});Pe.domElement.addEventListener("pointermove",n=>{if(!st||!Ae)return;if(lg(n),Qt){qS(n);return}if(!Xe){if(an&&Ge&&n.buttons===0){const l=Ps.intersectObjects(Ge.children,!1).some(c=>c.object.userData.opening);Pe.domElement.style.cursor=l?"grab":""}return}if(!Xe.live&&Math.hypot(n.clientX-Xe.x,n.clientY-Xe.y)<5)return;Xe.live=!0;const t=tu(Xe.wall,Xe.plane);if(t===null)return;const e=ln(st)?10/25.4:.5,i=Xe.from+Math.round((t-Xe.u0)/e)*e,s=ci(st);dh(s,Xe.wall,Xe.idx,i-Xe.from);const o=s.walls[Xe.wall].openings[Xe.idx],r=s.walls[Xe.wall].frameLengthIn-o.fromLeftIn-o.widthIn;Rn.textContent=`${Ni(s,o.fromLeftIn)} from the left · ${Ni(s,r)} from the right`;const a=qn.getBoundingClientRect();Rn.hidden=!1,Rn.style.left=`${Math.max(8,Math.min(a.width-Rn.offsetWidth-8,n.clientX-a.left+16))}px`,Rn.style.top=`${Math.max(8,Math.min(a.height-40,n.clientY-a.top+18))}px`,!(Math.abs(o.fromLeftIn-Xe.to)<.01)&&(Xe.to=o.fromLeftIn,Xe.trial=s,ai||(ai=requestAnimationFrame(()=>{ai=0,Xe&&sc(Xe.trial)})))});let Ye=null;const cg=()=>{var t,e;const n=(t=Ps.intersectObjects(Ge.children,!1)[0])==null?void 0:t.object.userData;return n!=null&&n.opening?{wall:n.opening.wall,id:(e=st.walls[n.opening.wall].openings[n.opening.idx])==null?void 0:e.id}:n!=null&&n.outside?n.outside:null};function WS(){let n=null;const t=new O;for(const e of ie){const i=Ae.walls[e];if(Ps.ray.direction.dot(i.n)>=0||!Ps.ray.intersectPlane(new pi().setFromNormalAndCoplanarPoint(i.n,i.o),t))continue;const s=t.distanceTo(Ps.ray.origin),o=t.sub(i.o).dot(i.u),r=st.walls[e].frameLengthIn;o<-2||o>r+2||t.y<-30||t.y>Ae.ridge+30||(!n||s<n.d)&&(n={wall:e,u:o,d:s})}return n}function XS(n){var a,l;const t=cg();if(!(t!=null&&t.id))return;const e=vo(st,t.id),i=(l=(a=st.studio)==null?void 0:a.outside)==null?void 0:l.find(c=>c.id===t.id),s=e?e.o.fromLeftIn:i.atIn-Fn[i.kind].widthIn/2,o=new pi().setFromNormalAndCoplanarPoint(Ae.walls[t.wall].n,Ae.walls[t.wall].o),r=tu(t.wall,o);r!==null&&(n.stopImmediatePropagation(),sn.enabled=!1,Ye={id:t.id,wall:t.wall,grip:r-s,left:s,x:n.clientX,y:n.clientY,live:!1,trial:st,fixed:!!(e!=null&&e.o.corner)},Pe.domElement.setPointerCapture(n.pointerId),Pe.domElement.style.cursor="grabbing")}function qS(n){var h,f;if(!Ye){Ge&&n.buttons===0&&(Pe.domElement.style.cursor=cg()?"grab":"");return}if(!Ye.live&&Math.hypot(n.clientX-Ye.x,n.clientY-Ye.y)<5)return;if(Ye.fixed){Ye.live||vn("A corner window stays on its corner."),Ye.live=!0;return}Ye.live=!0;const t=WS();if(!t)return;const e=ci(st),i=10/25.4;if(!xm(e,Ye.id,t.wall,Math.round((t.u-Ye.grip)/i)*i).ok)return;const o=vo(e,Ye.id),r=(f=(h=e.studio)==null?void 0:h.outside)==null?void 0:f.find(p=>p.id===Ye.id),a=o?o.o.fromLeftIn:r.atIn,l=o?o.o.widthIn:0,c=e.walls[t.wall].frameLengthIn;Rn.textContent=`${da[t.wall][0].toUpperCase()}${da[t.wall].slice(1)} · ${Ni(e,a)} from the left · ${Ni(e,c-a-l)} from the right`;const d=qn.getBoundingClientRect();Rn.hidden=!1,Rn.style.left=`${Math.max(8,Math.min(d.width-Rn.offsetWidth-8,n.clientX-d.left+16))}px`,Rn.style.top=`${Math.max(8,Math.min(d.height-40,n.clientY-d.top+18))}px`,!(t.wall===Ye.wall&&Math.abs(a-Ye.left)<.01)&&(Ye.wall=t.wall,Ye.left=a,Ye.trial=e,ai||(ai=requestAnimationFrame(()=>{ai=0,Ye&&sc(Ye.trial)})))}function YS(){if(!Ye)return;const n=Ye;Ye=null,ai&&(cancelAnimationFrame(ai),ai=0),Rn.hidden=!0,sn.enabled=!0,Pe.domElement.style.cursor="",He=n.id,n.trial!==st&&(st=n.trial,mo=!0),Fe(st,!0)}const dg=()=>{if(Qt){YS();return}if(!Xe)return;const n=Xe;if(Xe=null,ai&&(cancelAnimationFrame(ai),ai=0),Rn.hidden=!0,sn.enabled=!0,Pe.domElement.style.cursor="",Math.abs(n.to-n.from)<.01){st&&Fe(st,!0);return}Zh(t=>dh(t,n.wall,n.idx,n.to-n.from))};Pe.domElement.addEventListener("pointerup",dg);Pe.domElement.addEventListener("pointercancel",dg);const hp=Gg(location.hash);if(hp||/order=/.test(location.hash)){xo.style.display="none",document.querySelector(".brand").textContent="Your order",document.title="Your IN Sheds order";const n=document.createElement("div");n.id="order",vi.before(n);const t=document.createElement("div");t.className="empty",t.textContent="Your 3D design will appear here soon.";let e=null;wl=()=>e==null?void 0:e(),Xg(hp??"",n,{show(i,s){i?(t.remove(),Ge&&(Ge.visible=!0),ir(i,s)):(document.getElementById("view").append(t),vi.innerHTML="",Ge&&(Ge.visible=!1))},working:()=>st?bl(st):null,onChange(i){e=i}})}else if(Xc){const n=ym(Xc.room);Qo.find(e=>e.toLowerCase()===(n==null?void 0:n.m))?cp(n):oo({model:"Hartwell",...sp("Hartwell")}),_S(Xc,{open:cp,now:VS,show:GS}).then(e=>{ro=e})}else if(Gn.get("embed")==="1")ir(Xo[Yi&&Xo[Yi]?Yi:"example-1"],an);else if(Yi&&Xo[Yi]&&!$l[Yi])ir(Xo[Yi],an);else if(Gn.get("design")&&Wf(Gn.get("design")))vr(zm(Wf(Gn.get("design"),Gn.get("opts")??"")));else if(Qo.some(n=>{var t;return n.toLowerCase()===((t=Gn.get("studio"))==null?void 0:t.toLowerCase())})){const n=Qo.find(e=>e.toLowerCase()===Gn.get("studio").toLowerCase());xl=Number(Gn.get("variant"))||0;const t=Gn.get("room")?n1(Gn.get("room")):null;t?oo(Yh({...t,model:n}),!1):oo({model:n,...sp(n)})}else vr($l[Yi??""]??{}),rg();w1.then(()=>{for(const n of zl)n.dispose();zl.clear(),R1(),st&&sc(st),window.__ready=!0});if(window.parent!==window)for(const n of ig)window.parent.postMessage({type:"insheds-builder-ready"},n);
