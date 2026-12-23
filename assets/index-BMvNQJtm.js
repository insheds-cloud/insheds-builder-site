(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const wh=n=>!!n.summer,ui=n=>{var t;return((t=n.summer)==null?void 0:t.model)==="Elkington Corner"},Ta=n=>n.walls.left.frameLengthIn*2,dn=n=>!!n.studio,ic=n=>/upvc/i.test(n.type??""),yh=n=>/composite/i.test(n.cladding??""),Qo=n=>{var t;return((t=n.studio)==null?void 0:t.fascia)??(yh(n)?"Anthracite":"Match cladding")},ao=n=>{var t;return((t=n.studio)==null?void 0:t.upvc)??"Anthracite"},Mh=n=>n.covering||(n.studio?"EPDM rubber":/super/i.test(n.cladding??"")&&!n.summer?"Black 40kg felt":"Green mineral felt"),Cp=n=>dn(n)&&n.studio.units!=="ft",ce=["front","back","left","right"],He=n=>n.roof==="pent"||n.roof==="reverse pent";function bh(n){var i;const t=[],e=n;if(!e||typeof e!="object")return["not a design record"];["apex","reverse apex","pent","reverse pent"].includes(e.roof)||t.push(`unknown roof "${e.roof}"`);for(const s of ce){const o=(i=e.walls)==null?void 0:i[s];if(!o){t.push(`missing ${s} wall`);continue}const r=[...o.openings??[]].sort((a,l)=>a.fromLeftIn-l.fromLeftIn);r.forEach((a,l)=>{(a.fromLeftIn<0||a.fromLeftIn+a.widthIn>o.frameLengthIn+.01)&&t.push(`${s}: ${a.label??a.kind} runs off the wall`),l&&r[l-1].fromLeftIn+r[l-1].widthIn>a.fromLeftIn+.01&&t.push(`${s}: openings overlap`)})}return t}const Lg=n=>{const t=Math.floor(n/12+1e-9),e=Math.round((n-t*12)*2)/2;return e?`${t}ft ${e}in`:`${t}ft`};function Ip(n,t){const e=n.walls[t].frameLengthIn,s=(He(n)?t==="front"||t==="back":t==="left"||t==="right")&&!n.summer&&/super|22mm/i.test(n.cladding??"")&&e>117;if(dn(n)||!(e>142||s))return null;const o=(e-3)/2;return[[0,o],[e-o,e]]}const gl={w:100/25.4,d:12/25.4};function Pg(n,t){if(!Ip(n,t))return[];const i=n.walls[t].frameLengthIn,s=i/2,o=gl.w/2,r=n.walls[t].openings,a=r.find(c=>c.kind==="door"&&c.fromLeftIn<s&&c.fromLeftIn+c.widthIn>s);return(a?a.fromLeftIn>85?[81.5,i-81.5]:[a.fromLeftIn-3,a.fromLeftIn+a.widthIn+3]:[s]).filter(c=>c>o+6&&c<i-o-6&&!r.some(d=>d.fromLeftIn<c+o&&d.fromLeftIn+d.widthIn>c-o))}const Zr=n=>Math.round((n+2)/12);function Kr(n,t){if(ui(n)){const o=Math.round((Ta(n)+2)/12*12)/12;return t==="back"?o:t==="front"?Math.round(n.walls.front.frameLengthIn)/12:o/2}const e=He(n)?t==="front"||t==="back":t==="left"||t==="right",i=(n.walls[t].frameLengthIn+(e?5:2))/12,s=Math.round(i);return Math.abs(i-s)<.3?s:Math.round(i*12)/12}const Lp=n=>`${(n*.3048).toFixed(2).replace(/0$/,"")}m`,oa=n=>{const t=Math.floor(n+1e-6),e=Math.round((n-t)*12);return e?`${t}ft ${e}in`:`${t}ft`},Hn=(n,t)=>{var i;const e=n.walls[t].frameLengthIn;return Cp(n)?`${(e*.0254).toFixed(e*.0254<10?2:1).replace(/0$/,"")}m`:dn(n)?oa(((i=n.studio.soldFt)==null?void 0:i[t==="front"||t==="back"?0:1])??Zr(e)):(n.metres?Lp:oa)(Kr(n,t))},hr=n=>{var s;if((s=n.studio)!=null&&s.soldFt)return`${Hn(n,"front")} x ${Hn(n,"left")}`;if(dn(n))return Cp(n)?`${Hn(n,"front")} x ${Hn(n,"left")}`:`${oa(Math.max(Zr(n.walls.front.frameLengthIn),Zr(n.walls.left.frameLengthIn)))} x ${oa(Math.min(Zr(n.walls.front.frameLengthIn),Zr(n.walls.left.frameLengthIn)))}`;const t=n.metres?Lp:oa;if(ui(n))return`${t(Kr(n,"back"))} x ${t(Kr(n,"back"))}`;const e=Kr(n,"front"),i=Kr(n,"left");return n.summer?He(n)?`${t(e)} x ${t(i)}`:`${t(i)} x ${t(e)}`:`${t(Math.max(e,i))} x ${t(Math.min(e,i))}`},Gi=(n,t)=>dn(n)?`${Math.round(t*25.4)}mm`:`${Math.round(t*10)/10}in`;function Pp(n,t,e){if(e&&n/2<8&&t<9)return 0;const i=(e?n/2:n)*t;return i>99?2:i>59?1:0}const ur=1/25.4,rs=n=>Math.round(n*100)/100,fs=1.5,cs={Kelmarsh:{label:"Kelmarsh",door:"d_kelmarsh",doorLabel:"Kelmarsh double doors",win:"w_kelmarsh",winLabel:"Kelmarsh window",perSide:1,sides:!0,frontOpens:!1,sideOpens:!0},Elkington:{label:"Elkington",door:"d_elkington",doorLabel:"Elkington double doors",win:"w_elkington",winLabel:"Elkington window",perSide:1,sides:!0,frontOpens:!0,sideOpens:!0},Welford:{label:"Welford",door:"d_welford",doorLabel:"Welford double doors",win:"w_welford",winLabel:"Welford window",perSide:2,sides:!0,frontOpens:!0,sideOpens:!0,group:!0,pent:!0},Stamford:{label:"Stamford",door:"d_stamford",doorLabel:"Stamford door",win:"w_stamford",winLabel:"Stamford window",perSide:1,sides:!1,frontOpens:!1,sideOpens:!1},Dodd:{label:"Dodd",door:"d_dodd",doorLabel:"Dodd double doors",win:"w_dodd",winLabel:"Dodd window",perSide:1,sides:!0,frontOpens:!1,sideOpens:!0,sideMid:!0},"Elkington Corner":{label:"Elkington Corner",door:"d_elkington",doorLabel:"Elkington double doors",win:"w_elkington",winLabel:"Elkington window",perSide:0,sides:!0,frontOpens:!0,sideOpens:!0,sideMid:!0}},_l=[7,8,9,10],Cr={d_kelmarsh:{w:1100,h:1780,sill:0},d_elkington:{w:1100,h:1780,sill:0},d_welford:{w:1100,h:1780,sill:0},d_elkcorner:{w:1100,h:1780,sill:0},d_dodd:{w:1100,h:1780,sill:0},d_stamford:{w:760,h:1780,sill:0},w_kelmarsh:{w:507,h:1040,sill:700},w_elkington:{w:483,h:1321,sill:457},w_welford:{w:483,h:1321,sill:457},w_stamford:{w:468,h:684,sill:1056},w_dodd:{w:507,h:725,sill:1015}};function dd(n,t){const e=(n.type??"").replace(/_(f|o)$/,"");return!t.summer||!Cr[e]?null:t.summer.model==="Elkington Corner"?n.kind==="door"?"d_elkcorner":e.replace("_welford","_elkington"):t.summer.model==="Elkington"?e.replace("_welford","_elkington"):e}function Dg(n){var i;if(n.summer||n.studio||!n.walls)return n;const t=(i=Object.values(n.walls).flatMap(s=>(s==null?void 0:s.openings)??[]).find(s=>s.kind==="door"&&Cr[s.type??""]))==null?void 0:i.type;if(!t)return n;const e=Object.keys(cs).find(s=>cs[s].door===t);return n.summer={model:e==="Welford"&&!/pent/.test(n.roof)?"Elkington":e},n}const Ug=n=>Cr[n].sill*ur,kg=n=>{var t,e;return((t=n.summer)==null?void 0:t.model)==="Elkington Corner"?1:Math.max(18.5,(e=n.summer)!=null&&e.verandahFt?n.summer.verandahFt*12+2.5:0)},Sh=n=>{const t=cs[n],e=Cr[t.door];return{kind:"door",type:t.door,label:t.doorLabel,widthIn:rs(e.w*ur),heightIn:rs(e.h*ur),fromLeftIn:0,hinges:"R"}},fa=(n,t)=>{const e=cs[n],i=Cr[e.win];return{kind:"window",type:e.win,label:e.winLabel+(t?", opening":""),widthIn:rs(i.w*ur),heightIn:rs(i.h*ur),fromLeftIn:0,opening:t,hinges:"R"}},Ng={4:44,5:56,6:68,7:80,8:91,9:103,10:116,11:127,12:139,13:151,14:163,15:175},Og={3:35,4:47,5:59,6:70,7:82,8:94,9:106,10:118},Eh=n=>Ng[n]??Math.round((n*12-5)*10)/10,Th=n=>Og[n]??Math.round((n*12-2)*10)/10;function Fg(n,t){const e=n*12-2,i=(r,a)=>({...r,fromLeftIn:rs((a-r.widthIn)/2)}),s=rs(e/Math.SQRT2),o=()=>i(fa("Elkington Corner",!0),e/2);return{roof:"apex",cladding:t,eavesMm:1880,ridgeMm:2184,summer:{model:"Elkington Corner"},walls:{front:{frameLengthIn:s,openings:[i(Sh("Elkington Corner"),s)]},back:{frameLengthIn:e,openings:[]},left:{frameLengthIn:e/2,openings:[o()]},right:{frameLengthIn:e/2,openings:[o()]}}}}function Dp(n){if(n.model==="Elkington Corner")return Fg(n.lengthFt,n.cladding);const t=cs[n.model],e=n.roof?n.roof==="pent":!!t.pent,i=Eh(n.lengthFt),s=Th(n.widthFt),o=e?i:s,r=e?s:i,a=Sh(n.model);a.fromLeftIn=rs((o-a.widthIn)/2);const l=[],c=Cr[t.win].w*ur;for(let u=0;u<t.perSide;u++)for(const p of[-1,1]){const g=fa(n.model,t.frontOpens),m=t.group?a.fromLeftIn-(u+1)*(c+fs):fs+u*(c+fs);m<fs-.01||m+c+fs>a.fromLeftIn+.01||(g.fromLeftIn=rs(p<0?m:o-m-c),l.push(g))}const d=[...l,a].sort((u,p)=>u.fromLeftIn-p.fromLeftIn),h=u=>{if(!t.sides||r<c+2*fs)return[];const p=fa(n.model,t.sideOpens);return p.fromLeftIn=rs(t.sideMid?(r-c)/2:u==="left"?r-fs-c:fs),[p]};return{roof:e?"pent":"apex",cladding:n.cladding,eavesMm:1880,ridgeMm:2184,summer:{model:n.model,...n.verandahFt?{verandahFt:n.verandahFt}:{}},walls:{front:{frameLengthIn:o,openings:d},back:{frameLengthIn:o,openings:[]},left:{frameLengthIn:r,openings:h("left")},right:{frameLengthIn:r,openings:h("right")}}}}const ki=1/25.4,Un={1:507*ki,2:980*ki,3:1450*ki,4:1922*ki},Bg={1:63,2:74,3:84,4:105},ns={shiplapWindow:27,opening:32,door:42,doubleDoor:69,superDutyDoor:126,superDutyDoubleDoor:252},Xt=1.5,Mu=3,mn=n=>Math.round(n*100)/100,Aa=n=>/heavy|super/i.test(n.cladding??""),fi=n=>n.kind==="window"&&(n.panes!==void 0||/joinery/.test(n.type??""));function pi(n){return JSON.parse(JSON.stringify(n))}function zg(n){return He(n)?["front","back"]:["left","right"]}function sc(n){if(dn(n))return 0;const[t,e]=He(n)?[n.walls.front.frameLengthIn,n.walls.left.frameLengthIn]:[n.walls.left.frameLengthIn,n.walls.front.frameLengthIn],i=!!yo(n,He(n)?"front":"left"),s=Pp(Math.round((t+5)/12*4)/4,Math.round((e+2)/12*4)/4,i);return i?s*2:s}function oc(n,t){const e=sc(n);if(!zg(n).includes(t)||!e)return[];const i=n.walls[t].frameLengthIn,s=yo(n,t),o=e/2;return(s?s.flatMap(([a,l])=>Array.from({length:o},(c,d)=>a+(l-a)*(d+1)/(o+1))):Array.from({length:e},(a,l)=>i*(l+1)/(e+1))).map(a=>[a-Mu/2,a+Mu/2])}function $g(n){return n.map((t,e)=>({o:t,i:e})).sort((t,e)=>t.o.fromLeftIn-e.o.fromLeftIn)}function yo(n,t){return wh(n)?null:Ip(n,t)}function Up(n,t,e){const i=yo(n,t);return i?e.fromLeftIn+e.widthIn/2<(i[0][1]+i[1][0])/2?i[0]:i[1]:[0,n.walls[t].frameLengthIn]}function fr(n,t,e){const[i,s]=Up(n,t,e);return s-i<88?3:4}function rc(n,t,e){const i=n.walls[t],s=i.openings[e],[o,r]=Up(n,t,s);let a=o+Xt,l=r-Xt;for(const[c,d]of i.openings.entries())c!==e&&(d.fromLeftIn+d.widthIn<=s.fromLeftIn+.01?a=Math.max(a,d.fromLeftIn+d.widthIn+Xt):d.fromLeftIn>=s.fromLeftIn+s.widthIn-.01&&(l=Math.min(l,d.fromLeftIn-Xt)));return[a,l]}const je=n=>({ok:!1,why:n}),sn={ok:!0};function Ah(n,t,e,i){const s=n.walls[t].openings[e],[o,r]=rc(n,t,e),a=Math.min(Math.max(s.fromLeftIn+i,o),r-s.widthIn);return Math.abs(a-s.fromLeftIn)<.01?je(i<0?"It can't go further left.":"It can't go further right."):(s.fromLeftIn=mn(a),sn)}function Rh(n,t,e,i){const s=n.walls[t].openings[e];if(!fi(s))return je("Only heavy duty windows have panes.");if(!Un[i])return je("A window has 1 to 4 panes.");if(i>fr(n,t,s))return je(`This part of the wall takes a window of up to ${fr(n,t,s)} panes.`);const o=Un[i],[r,a]=rc(n,t,e);if(a-r<o-.01)return je(`A ${i}-pane window needs ${Math.round(o)}in and there's only ${Math.floor(a-r)}in here.`);let l=s.fromLeftIn;return l+o>a&&(l=a-o),l<r&&(l=r),Object.assign(s,{fromLeftIn:mn(l),widthIn:mn(o),panes:i,type:`joinery_window_${i}_pane`,label:`${i}-pane window`}),sn}function kp(n,t,e){var s;const i=n.walls[t].openings[e];if(i.kind!=="window")return je("Only windows open.");if(n.summer)return i.opening=!i.opening,i.label=cs[n.summer.model].winLabel+(i.opening?", opening":""),sn;if(ic(i))return i.casement||i.topHung?je("This window always opens."):(i.opening=!i.opening,i.opening?((s=n.studio)==null?void 0:s.model)!=="Foxton"&&(i.transomIn=mn(1300*ki)):delete i.transomIn,i.label=i.opening?"UPVC window":"UPVC window, fixed",sn);if(/^w_pot/.test(i.type??""))return i.opening=!i.opening,i.type=i.opening?"w_pot_o":"w_pot_f",sn;if(!fi(i)){const o=Un[1],[r,a]=rc(n,t,e);if(a-r<o-.01)return je(`An opening window needs ${Math.round(o)}in and there's only ${Math.floor(a-r)}in here.`);let l=i.fromLeftIn;return l+o>a&&(l=a-o),l<r&&(l=r),Object.assign(i,{fromLeftIn:mn(l),widthIn:mn(o),panes:1,type:"joinery_window_1_pane",label:"1-pane window",opening:!0}),sn}return i.opening=!i.opening,sn}const Hg=["Match cladding","Anthracite","White","Black"];function Gg(n,t){return n.studio?(n.studio.fascia=t,sn):je("Shed fascias are made from the cladding.")}const Vg=["Anthracite","White","Black"];function Wg(n,t){return n.studio?(n.studio.upvc=t,sn):je("Only garden rooms have UPVC doors and windows.")}function Xg(n,t,e){const i=n.walls[t].openings[e];return i.kind==="window"?je("Our windows are hung from the top."):(i.hinges=i.hinges==="L"?"R":"L",sn)}function Np(n,t,e){const i=ce.reduce((s,o)=>s+n.walls[o].openings.filter(r=>r.kind==="door").length,0);return n.walls[t].openings[e].kind==="door"&&i===1?je("A building needs at least one door."):(n.walls[t].openings.splice(e,1),sn)}function bu(n,t,e,i){const s=n.walls[t],o=$g(s.openings).map(({o:l})=>[l.fromLeftIn-Xt,l.fromLeftIn+l.widthIn+Xt]);if(i&&sc(n)===1)for(const l of oc(n,t))o.push([l[0]-Xt,l[1]+Xt]);const r=yo(n,t);r&&o.push([r[0][1]-Xt,r[1][0]+Xt]),o.sort((l,c)=>l[0]-c[0]);let a=Xt;for(const[l,c]of o){if(a+e<=l+.01)return mn(a);a=Math.max(a,c)}return a+e<=s.frameLengthIn-Xt+.01?mn(a):null}const qg=[0,2,3,4],Op=n=>{var t,e,i;return((t=n.summer)==null?void 0:t.model)==="Kelmarsh"||((e=n.summer)==null?void 0:e.model)==="Welford"||((i=n.summer)==null?void 0:i.model)==="Elkington"};function Yg(n,t){return!n.summer||!Op(n)?je("This building doesn't come with a verandah."):(t?n.summer.verandahFt=t:delete n.summer.verandahFt,sn)}const Jr=18.8,Fp=n=>({kind:"window",type:n?"w_pot_o":"w_pot_f",label:"Potting window",widthIn:Jr,heightIn:41.3,fromLeftIn:0,opening:n,hinges:"R"});function Ch(n){if(n.summer){const o=n.summer.model,r=cs[o];return[{key:r.door,kind:"door",label:r.doorLabel,make:()=>Sh(o)},{key:`${r.win}_f`,kind:"window",label:`${r.winLabel}, fixed`,make:()=>fa(o,!1)},{key:`${r.win}_o`,kind:"window",label:`${r.winLabel}, opening`,make:()=>fa(o,!0)}]}if(dn(n)){const o=mn(1930*ki),r=(l,c,d)=>()=>({kind:"window",type:"upvc_window",label:`UPVC window${c?"":", fixed"}`,widthIn:mn(l*ki),heightIn:o,fromLeftIn:0,opening:c,hinges:"R",...d?{transomIn:mn(d*ki)}:{}}),a=n.studio.model==="Foxton";return[{key:"upvc_dbl",kind:"door",label:"UPVC double doors (1500mm)",make:()=>({kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:mn(1500*ki),heightIn:o,fromLeftIn:0,hinges:"R"})},{key:"sd_dbl",kind:"door",label:"Super Duty double doors",make:()=>({kind:"door",type:"sd_dbl",label:"Super Duty double doors",widthIn:mn(1500*ki),heightIn:o,fromLeftIn:0,hinges:"R"})},...a?[{key:"upvc_win",kind:"window",label:"UPVC window, top opening (600mm)",make:r(600,!0)}]:[{key:"upvc_fix10",kind:"window",label:"UPVC window, fixed (1000mm)",make:r(1e3,!1)},{key:"upvc_top10",kind:"window",label:"UPVC window, top opening (1000mm)",make:r(1e3,!0,1300)}]]}const t=Aa(n),e=(o,r,a)=>()=>({kind:"door",type:o,label:r,widthIn:a,heightIn:68.5,fromLeftIn:0,hinges:"R"}),i=(o,r)=>()=>({kind:"window",type:`joinery_window_${o}_pane`,label:`${o}-pane window`,widthIn:mn(Un[o]),heightIn:25.98,fromLeftIn:0,panes:o,opening:r,hinges:"R"}),s=/super|22mm/i.test(n.cladding??"")?[{key:"d_sd_dbl",kind:"door",label:"Super Duty double doors (60in)",make:e("d_sd_dbl","Super Duty Double Door",60.5)},{key:"d_sd",kind:"door",label:"Super Duty single door (30in)",make:e("d_sd","Super Duty Door",30)}]:[{key:"d_std",kind:"door",label:"Single door",make:e("d_std","Standard Shed Door",25.98)},{key:"d_std30",kind:"door",label:"Wide single door (30in)",make:e("d_std30","Standard Shed Door (30in)",30)},{key:"d_std_dbl",kind:"door",label:"Double doors",make:e("d_std_dbl","Double Shed Door",53.5)}];if(n.potting)for(const o of[!1,!0])s.push({key:o?"w_pot_o":"w_pot_f",kind:"window",label:`Potting window, ${o?"opening":"fixed"}`,make:()=>Fp(o)});else if(t)for(const o of[1,2,3,4])s.push({key:`w${o}`,kind:"window",label:`${o}-pane window`,make:i(o,!1)});else s.push({key:"w_std",kind:"window",label:"Window",make:()=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:0,opening:!1,hinges:"R"})}),s.push({key:"w_open",kind:"window",label:"Opening window",make:i(1,!0)});return s}function Bp(n,t,e){const i=Ch(n).find(o=>o.key===e);if(!i)return je("That item isn't available on this building.");const s=i.make();if(s.kind==="window"&&fi(s)&&(s.panes??1)>1){const o=bu(n,t,s.widthIn,!1);if(o===null)return je(`There's no room for a ${s.panes}-pane window on this wall.`);if(s.fromLeftIn=o,s.panes>fr(n,t,s))return je(`This part of the wall takes a window of up to ${fr(n,t,s)} panes.`)}else{const o=bu(n,t,s.widthIn,s.kind==="window"&&!fi(s)&&!n.summer);if(o===null)return je(`There's no room for ${s.kind==="door"?"a door":"another window"} on this wall.`);s.fromLeftIn=o}if(s.kind==="door"&&!n.summer){const o=n.walls[t].frameLengthIn,r=mn(o-Xt-s.widthIn),a=n.walls[t].openings.some(d=>d.fromLeftIn<r+s.widthIn+Xt&&d.fromLeftIn+d.widthIn+Xt>r),l=yo(n,t),c=l&&r<l[0][1]&&r+s.widthIn>l[1][0];!a&&!c&&(s.fromLeftIn=r)}return s.added=!0,n.walls[t].openings.push(s),sn}const ds=(n,t)=>n.walls[t].openings.filter(e=>e.kind==="window").sort((e,i)=>e.fromLeftIn-i.fromLeftIn);function Ih(n,t,e){const i=n.walls[t],s=i.frameLengthIn,o=ds(n,t),r=yo(n,t),a=Xt/2;if(!o.length)return je("There are no windows on this wall.");const l=i.openings.filter(g=>g.kind!=="window").map(g=>[g.fromLeftIn-Xt,g.fromLeftIn+g.widthIn+Xt]);if(!n.summer&&sc(n)===1&&!o.every(fi))for(const[g,m]of oc(n,t))l.push([g-a,m+a]);r&&l.push([r[0][1]-Xt,r[1][0]+Xt]),l.sort((g,m)=>g[0]-m[0]);const c=[];let d=Xt;for(const[g,m]of l)g-d>1&&c.push([d,g]),d=Math.max(d,m);s-Xt-d>1&&c.push([d,s-Xt]);const h=g=>g.reduce((m,_)=>m+_.widthIn,0)+(g.length-1)*Xt,u=(g,m,_)=>{const f=[],w=_?[...g].reverse():g,x=_?[...m].reverse():m;let v=0;for(const[T,A]of x){let E=_?A:T;for(;v<w.length&&(_?E-w[v].widthIn>=T-.01:E+w[v].widthIn<=A+.01);)f.push(_?E-w[v].widthIn:E),E+=(_?-1:1)*(w[v].widthIn+Xt),v++}return v<w.length?null:_?f.reverse():f};let p=null;if(e!=="middle")p=u(o,c,e==="right");else{const g=s/2,m=h(o),_=c.find(([w,x])=>w<=g-m/2+.01&&x>=g+m/2-.01),f=l.find(([w,x])=>w<g&&x>g);if(_)p=u(o,[[g-m/2,g+m/2]],!1);else if(f){const w=c.filter(v=>v[1]<=f[0]+.01),x=c.filter(v=>v[0]>=f[1]-.01);for(const v of[Math.ceil(o.length/2),Math.floor(o.length/2),...o.map((T,A)=>A),o.length]){const T=v?u(o.slice(0,v),w,!0):[],A=v<o.length?u(o.slice(v),x,!1):[];if(T&&A){p=[...T,...A];break}}}if(!p){const w=c.filter(([x,v])=>v-x>=m-.01).map(([x,v])=>Math.min(Math.max(g-m/2,x),v-m)).sort((x,v)=>Math.abs(x+m/2-g)-Math.abs(v+m/2-g));p=w.length?u(o,[[w[0],w[0]+m+.01]],!1):u(o,c,!1)}}return p?(o.every((g,m)=>Math.abs(g.fromLeftIn-p[m])<.02)||o.forEach((g,m)=>{g.fromLeftIn=mn(p[m])}),sn):je("They won't all fit there. Take one off first.")}const jg=n=>ce.reduce((t,e)=>t+ds(n,e).reduce((i,s)=>i+(fi(s)?s.panes??1:1),0),0),Zg=n=>ce.reduce((t,e)=>t+ds(n,e).filter(i=>i.opening).length,0),Lh=n=>[...ce].sort((t,e)=>ds(n,e).length-ds(n,t).length);function Kg(n){const t=Lh(n);if(Aa(n)&&!n.summer&&!n.potting){for(const i of t)for(const s of ds(n,i))if(Rh(n,i,n.walls[i].openings.indexOf(s),(s.panes??1)+1).ok)return sn}const e=Ch(n).find(i=>i.kind==="window").key;for(const i of t)if(Bp(n,i,e).ok)return sn;return je("There's no room left for another window.")}function Jg(n){const t=Lh(n)[0],e=ds(n,t).pop();if(!e)return je("There are no windows to take off.");const i=n.walls[t].openings.indexOf(e);return fi(e)&&Aa(n)&&(e.panes??1)>1?Rh(n,t,i,(e.panes??1)-1):Np(n,t,i)}function zp(n,t,e,i){const s=n.walls[t].openings[e];if(!!s.opening===i)return sn;if(i||Aa(n)||n.summer||n.studio||!fi(s))return kp(n,t,e);const o=s.fromLeftIn+s.widthIn/2;return delete s.panes,Object.assign(s,{type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:mn(o-8.76),opening:!1}),sn}function Qg(n,t){let e=t>0?"They all open already.":"None of them open.";for(const i of Lh(n))for(const s of t>0?ds(n,i):ds(n,i).reverse()){if(!!s.opening==t>0)continue;const o=zp(n,i,n.walls[i].openings.indexOf(s),t>0);if(o.ok)return o;e=o.why}return je(e)}function t0(n,t){for(const e of ce){const i=n.walls[e].openings.findIndex(h=>h.kind==="door");if(i<0)continue;const s=n.walls[e].openings[i],o=n.walls[e].frameLengthIn,[r,a]=rc(n,e,i),l=s.fromLeftIn+s.widthIn/2;if(a-r<t.widthIn-.01)return je(`That door needs ${Math.round(t.widthIn)}in and there's only ${Math.floor(a-r)}in here. Move or take off a window first.`);const c=o-s.fromLeftIn-s.widthIn<3,d=c?o-Xt-t.widthIn:s.fromLeftIn<3?Xt:l-t.widthIn/2;return Object.assign(s,t,{fromLeftIn:mn(Math.min(Math.max(d,r),a-t.widthIn))}),sn}return je("There's no door to change.")}function Ph(n){const t=[];for(const e of ce){const i=yo(n,e);for(const s of n.walls[e].openings)i&&s.fromLeftIn<i[0][1]&&s.fromLeftIn+s.widthIn>i[1][0]&&t.push(`${e}: the ${s.label??s.kind} crosses the join in the middle of the wall.`),fi(s)&&(s.panes??1)>fr(n,e,s)&&t.push(`${e}: a ${s.panes}-pane window is too wide for this part of the wall; ${fr(n,e,s)} panes is the most.`)}if(!n.summer)for(const e of ce)for(const i of n.walls[e].openings)i.kind==="window"&&!fi(i)&&sc(n)===1&&oc(n,e).some(s=>i.fromLeftIn<s[1]&&i.fromLeftIn+i.widthIn>s[0])&&t.push(`${e}: ${i.label??"window"} sits where the truss goes. Move it to one side.`);return t}function Su(n){return dn(n)?"Garden room changes are priced by the office once you've saved them.":wh(n)?"Summer house changes are priced by the office once you've saved them.":null}function e0(n){const t=n.type??"";return/sd_dbl/.test(t)?ns.superDutyDoubleDoor:/sd/.test(t)?ns.superDutyDoor:/dbl/.test(t)?ns.doubleDoor:/std30|stable/.test(t)?ns.door+35:ns.door}function n0(n){return fi(n)?Bg[n.panes??1]+(n.opening?ns.opening:0):ns.shiplapWindow+(n.opening?ns.opening:0)}const vl=n=>n.kind==="door"?e0(n):n0(n),kr={summerWindow:79,summerSingle:242,summerDouble:305,potting:90,pottingOpen:120};function $p(n,t,e=!0){return n.summer?t.kind==="door"?t.widthIn<36?kr.summerSingle:kr.summerDouble:kr.summerWindow+(t.opening&&e?ns.opening:0):/^w_pot/.test(t.type??"")?t.opening?kr.pottingOpen:kr.potting:vl(t)}function i0(n,t,e){const i=u=>ce.flatMap(p=>u.walls[p].openings),s=i(n),o=i(t),r=u=>s.find(p=>p.id===u.id),a=u=>$p(t,u,e),l=s.filter(u=>!o.some(p=>p.id===u.id)).sort((u,p)=>a(p)-a(u)),c=[],d=(u,p)=>{if(p<=0)return;const g=c.find(m=>m.label===u&&m.price/m.n===p);g?(g.n++,g.price+=p):c.push({label:u,price:p,n:1})},h=u=>`${u.label??u.kind}${u.opening&&!/opening/i.test(u.label??"")?", opening":""}`;for(const u of[...o].sort((p,g)=>a(g)-a(p))){let p=r(u);if(!p){const g=l.findIndex(m=>m.kind===u.kind);g>=0&&(p=l.splice(g,1)[0])}d(p?`${h(u)} instead of ${h(p).toLowerCase()}`:`Extra ${h(u).toLowerCase()}`,a(u)-(p?a(p):0))}return c.map(u=>({label:u.n>1?`${u.label}, ${u.n} of them`:u.label,price:u.price,what:u.label,n:u.n}))}function Dh(n,t,e){var o,r;const i=[];let s=0;if(e){const a=i0(n,t,e.openers);return{total:a.reduce((l,c)=>l+c.price,0),lines:i,priced:a}}if(dn(t)||wh(t)){const a=((o=t.summer)==null?void 0:o.verandahFt)??0;a!==(((r=n.summer)==null?void 0:r.verandahFt)??0)&&i.push(a?`${a}ft verandah, priced by the office`:"No verandah"),Qo(t)!==Qo(n)&&i.push(`Fascias: ${Qo(t).toLowerCase()}`),ao(t)!==ao(n)&&i.push(`UPVC: ${ao(t).toLowerCase()} outside`);for(const l of ce){const c=n.walls[l].openings;for(const d of t.walls[l].openings)c.some(h=>h.id===d.id)||i.push(`${l}: added ${d.label??d.kind}, priced by the office`);if(t.summer)for(const d of t.walls[l].openings){const h=c.find(u=>u.id===d.id);h&&!!d.opening!=!!h.opening&&d.opening&&i.push(`${l}: window made to open, priced by the office`)}}return{total:0,lines:i}}for(const a of ce){const l=n.walls[a].openings;for(const c of t.walls[a].openings){const d=c.id,h=d!==void 0?l.find(p=>p.id===d):void 0,u=h?Math.max(0,vl(c)-vl(h)):vl(c);u>0&&(s+=u,i.push(`${a}: ${h?"changed":"added"} ${c.label??c.kind}, £${u}`))}}return{total:s,lines:i}}function Hp(n){let t=0;for(const e of ce)for(const i of n.walls[e].openings)i.id??(i.id=`o${t++}`);return n}function kl(n){const t=pi(n);for(const e of ce)for(const i of t.walls[e].openings)delete i.id,delete i.added;return t}const Eu=(n,t=1)=>t<=0?[]:Array.from({length:t},(e,i)=>-n/2+n*(i+1)/(t+1)),qe=1.5;function s0(n,t){const e=JSON.parse(JSON.stringify(n)),i=[],{isPent:s}=t;if(s&&e.walls.front)for(const o of e.walls.front.openings.filter(r=>r.kind==="door")){const r=e.walls.front.frameLengthIn,a=r-o.fromLeftIn-o.widthIn;a>2&&a<12&&(o.fromLeftIn=r-qe-o.widthIn,i.push("front: door moved hard right"))}if(s&&Math.floor(t.lengthFeet)===6&&e.walls.front){const o=e.walls.front,r=o.openings.filter(a=>a.kind==="window");r.length>1&&(o.openings=o.openings.filter(a=>a.kind!=="window"||a===r[0]),i.push("front: 6ft pent front, one window"))}for(const[o,r]of Object.entries(e.walls)){const a=r.frameLengthIn,l=r.openings;if(a>142||!l.length)continue;const c=l.find(g=>g.kind==="door");if(c){const m=(s?["front","back"]:["left","right"]).includes(o)&&Number(t.truss)===1?Eu(a,Number(t.truss)).map(x=>[x+a/2-qe,x+a/2+qe]):[],_=l.filter(x=>x.kind==="window"&&x.fromLeftIn<c.fromLeftIn).sort((x,v)=>x.fromLeftIn-v.fromLeftIn);let f=qe,w=!1;for(const x of _){for(const[v,T]of m)f-qe/2<T-.05&&f+x.widthIn+qe/2>v+.05&&(f=T+qe/2);Math.abs(x.fromLeftIn-f)>.05&&(w=!0),x.fromLeftIn=f,f+=x.widthIn+qe}w&&i.push(`${o}: windows hard left`);continue}const d=[...l].sort((g,m)=>g.fromLeftIn-m.fromLeftIn);if(!d.every((g,m)=>!m||g.fromLeftIn-(d[m-1].fromLeftIn+d[m-1].widthIn)<=3.1))continue;const h=d[0].fromLeftIn,u=d[d.length-1].fromLeftIn+d[d.length-1].widthIn-h,p=[qe,(a-u)/2,a-qe-u].sort((g,m)=>Math.abs(g-h)-Math.abs(m-h))[0];if(Math.abs(p-h)>.05){for(const g of d)g.fromLeftIn+=p-h;i.push(`${o}: windows ${p===qe?"hard left":Math.abs(p-(a-qe-u))<.01?"hard right":"centred"}`)}}if(Number(t.truss)===1)for(const o of s?["front","back"]:["left","right"]){const r=e.walls[o];if(!r)continue;const a=r.frameLengthIn;if(a>142)continue;const l=Eu(a,Number(t.truss)).flatMap(h=>[h+a/2-qe,h+a/2+qe]),c=[...r.openings].sort((h,u)=>h.fromLeftIn-u.fromLeftIn),d=[];for(const h of c){const u=d[d.length-1],p=u==null?void 0:u[u.length-1];h.kind==="window"&&(p==null?void 0:p.kind)==="window"&&h.fromLeftIn-(p.fromLeftIn+p.widthIn)<=3.1?u.push(h):d.push([h])}for(const h of d){if(h[0].kind!=="window")continue;const u=h[0].fromLeftIn,p=h[h.length-1].fromLeftIn+h[h.length-1].widthIn;if(!l.some(f=>f>u-qe/2-4&&f<p+qe/2+4&&Math.abs(f-(u-qe/2))>.05&&Math.abs(f-(p+qe/2))>.05))continue;const m=l.flatMap(f=>[f-qe/2-p,f+qe/2-u]).filter(f=>{const w=u+f,x=p+f;return w>=qe&&x<=a-qe&&!l.some(v=>v>w&&v<x)&&!c.some(v=>!h.includes(v)&&v.fromLeftIn<x+qe&&v.fromLeftIn+v.widthIn>w-qe)});if(!m.length){i.push(`${o}: windows clash with the truss and cannot move clear, check`);continue}const _=m.sort((f,w)=>Math.abs(f)-Math.abs(w))[0];for(const f of h)f.fromLeftIn+=_;i.push(`${o}: windows moved ${Math.abs(_).toFixed(1)}in so the truss upright is their side`)}}return{record:e,notes:i}}const Tu=[[4,3,44,35,1],[4,4,44,47,1],[5,5,56,59,2],[6,4,68,47,2],[7,5,80,59,3],[6,6,68,70,2],[8,5,91,59,4],[8,6,91,70,4],[7,7,80,82,3],[9,7,103,82,4],[10,6,116,70,4],[8,8,91,94,4],[10,8,116,94,4],[12,8,139,94,6],[12,5,139,59,4],[14,8,163,94,6],[7,9,80,106,3],[12,6,139,70,6],[10,10,116,118,4],[12,10,139,118,6]].map(([n,t,e,i,s])=>({lengthFeet:n,widthFeet:t,lengthIn:e,widthIn:i,windows:s})),Fn=17.52,o0=25.98,Bn=n=>Math.round(n*100)/100;function Au(n){const t=/^\s*(\d+(?:\.\d+)?)\s*mm/i.exec(n),e=/^\s*(\d+(?:\.\d+)?)\s*m(?![a-z])/i.exec(n);if(t)return Math.round(Number(t[1])/304.8*100)/100;if(e)return Math.round(Number(e[1])/.3048*100)/100;const i=/^\s*(\d+(?:\.\d+)?)\s*(?:ft|feet|foot|'(?!'))?\s*,?\s*(?:(\d+(?:\.\d+)?)\s*(?:"|''|in|\u2033|$))?/i.exec(n);return i?Number(i[1])+(i[2]?Number(i[2])/12:0):null}const r0={3:1,4:1,5:2,6:2,7:3,8:4,9:4,10:4,11:4,12:6,13:6};function Gp(n){const t=Math.floor(n+.01);return t>=14?2*Gp(Math.min(13,Math.floor(t/2))):r0[Math.max(3,t)]??1}const Ru=40;function hd(n){var o;const[t,e]=(n||"").replace(/[\u2018\u2019\u2032]/g,"'").replace(/[\u201c\u201d\u2033]/g,'"').split(/\s*[x\u00d7]\s*/i);if(!t||!e)return null;const i=Au(t),s=Au(e);return!i||!s||i<2||s<2||i>Ru||s>Ru?null:Tu.find(r=>r.lengthFeet===i&&r.widthFeet===s)??{lengthFeet:i,widthFeet:s,lengthIn:Eh(i),widthIn:Th(s),windows:((o=Tu.find(r=>r.lengthFeet===i))==null?void 0:o.windows)??Gp(i)}}function a0(n,t,e,i,s,o,r=!1){const a=(n-3)/2,l=t/2,c=[],d=(g,m)=>({kind:"window",type:`joinery_window_${g}_pane`,label:`${g}-pane window`,widthIn:Bn(Un[g]),heightIn:25.98,fromLeftIn:Bn(m),panes:g,opening:!1,hinges:"R"}),h=g=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:Fn,heightIn:23.5,fromLeftIn:Bn(g),opening:!1,hinges:"R"}),u=g=>g*Fn+(g-1)*Xt,p=g=>Math.max(0,Math.floor((g+Xt)/(Fn+Xt)));return[0,n-a].forEach((g,m)=>{const _=g+a/2,f=o&&m===1,w=f?g+a-Xt-o.widthIn-Xt:g+a-Xt,x=g+Xt;if(i){const T=Math.floor(l+.01);let A=r?[f?1:3]:f?T<=4?[]:T<=6?[1]:T===7?[2]:T<=9?[3]:T<=11?[4]:[3,1]:T<=4?[1]:T<=6?[2]:T===7?[3]:T<=11?[4]:[3,3];const E=M=>M.reduce((y,b)=>y+Un[b],0)+(M.length-1)*Xt;for(;A.length&&E(A)>w-x+.01;)A=A[0]>1?[A[0]-1,...A.slice(1)]:A.slice(1);if(!A.length)return;if(A.length===2&&!f){const M=Un[A[0]];c.push(d(A[0],_-2.25-M),d(A[1],_+2.25));return}let C=o?x:r?m?x:w-E(A):_-E(A)/2;for(const M of A)c.push(d(M,C)),C+=Un[M]+Xt;return}const v=Math.min(o?Math.ceil(e/2):Math.round(e/2),p(w-x));if(v)if(o){let T=x,A=v;const E=_-1.5,C=_+1.5;for(;A&&T+Fn<=w+.01;){if(s&&T+Fn+Xt/2>E+.05&&T<C){T=C+Xt/2;continue}c.push(h(T)),T+=Fn+Xt,A--}}else if(s&&v%2===0)for(let T=0;T<v/2;T++)c.push(h(_-2.25-u(v/2)+T*(Fn+Xt)),h(_+2.25+T*(Fn+Xt)));else for(let T=0;T<v;T++)c.push(h((s?_-u(v)/2:m?g+.75:g+a-.75-u(v))+T*(Fn+Xt)))}),c.sort((g,m)=>g.fromLeftIn-m.fromLeftIn)}function l0(n,t,e,i){const s=t>142?[[e,(t-3)/2],[t-(t-3)/2,i]]:[[e,i]],o=[];let r=n;return s.forEach(([a,l],c)=>{const d=l-a<88-2*Xt?3:4;let h=Math.min(d,c===s.length-1?r:Math.ceil(r/(s.length-c)));for(;h>0&&Un[h]>l-a-2*Xt;)h--;if(h<1)return;r-=h;const u=Un[h];o.push({kind:"window",type:`joinery_window_${h}_pane`,label:`${h}-pane window`,widthIn:Bn(u),heightIn:25.98,fromLeftIn:Bn(a+(l-a-u)/2),panes:h,opening:!1,hinges:"R"})}),o}function Uh(n){var w,x,v;let t=hd(n.size);if(!t)return null;const e=/pent/i.test(n.roof);!e&&t.widthFeet>14&&t.widthFeet>t.lengthFeet&&(t=hd(`${t.widthFeet} x ${t.lengthFeet}`));const i=/heavy|super|loglap/i.test(n.cladding);t.lengthFeet*t.widthFeet>59;const s=t.lengthIn,o=t.widthIn,r={front:{frameLengthIn:e?s:o,openings:[]},back:{frameLengthIn:e?s:o,openings:[]},left:{frameLengthIn:e?o:s,openings:[]},right:{frameLengthIn:e?o:s,openings:[]}},a=((w=n.door)==null?void 0:w.widthIn)??o0,l={kind:"door",type:((x=n.door)==null?void 0:x.type)??"d_std",label:((v=n.door)==null?void 0:v.label)??"Standard Shed Door",widthIn:a,heightIn:68.5,fromLeftIn:0,hinges:"R"};t.lengthFeet*t.widthFeet,Math.max(t.lengthFeet,t.widthFeet),Math.min(t.lengthFeet,t.widthFeet);const c=/super|22mm/i.test(n.cladding)&&t.lengthFeet>10&&s<=142,d=s>142||c,h=Pp(t.lengthFeet,t.widthFeet,d),u=d?h*2:h,p=T=>{if(T<=142)return u!==1?[]:[[T/2-1.5,T/2+1.5]];const A=(T-3)/2;return[[A-.75,T-A+.75]].sort((C,M)=>C[0]-M[0])},g=(T,A)=>Array.from({length:T},(E,C)=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:Fn,heightIn:23.5,fromLeftIn:Bn(A+C*(Fn+Xt)),opening:!1,hinges:"R"})),m=(T,A)=>Math.max(0,Math.floor((A-T+Xt)/(Fn+Xt)));if(d){l.fromLeftIn=Bn(e?s-Xt-a:(o-a)/2);const T=a0(s,t.lengthFeet,t.windows,i,h,e?l:null,c);e?r.front.openings=[...T,l]:(r.front.openings=[l],r.right.openings=T)}else if(e){l.fromLeftIn=Bn(s-Xt-a);const T=l.fromLeftIn-Xt;let A=t.lengthFeet===6?1:t.lengthFeet===12&&!i?u>=2?4:5:t.lengthFeet===10&&!i?3:t.windows,E=[];if(i){const C=Math.floor(t.lengthFeet+.01),M=C<=4?[]:C<=6?[1]:C===7?[2]:C<=9?[3]:C<=11?[4]:[3,1],y=(P,U)=>({kind:"window",type:`joinery_window_${P}_pane`,label:`${P}-pane window`,widthIn:Bn(Un[P]),heightIn:25.98,fromLeftIn:Bn(U),panes:P,opening:!1,hinges:"R"}),b=(P,U)=>{for(;P>0&&Un[P]>U+.01;)P--;return P};if(u===1&&M.length){const P=s/2,U=b(M[0],Math.min(P-2.25,T)-Xt),k=M[0]-U>1||M.length>1?b(1,T-(P+2.25)):0;U&&E.push(y(U,Xt)),k&&E.push(y(1,P+2.25))}else{let P=Xt;for(const U of M){const k=b(U,T-P);k&&(E.push(y(k,P)),P+=Un[k]+Xt)}}r.front.openings=[...E,l]}else{const C=p(s);let M=Xt;for(const[y,b]of[...C,[T+Xt,T+Xt]]){const P=Math.min(A,m(M,y-Xt/2));if(E.push(...g(P,M)),A-=P,M=b+Xt/2,!A)break}}for(const C of E)C.kind==="window"&&!i&&(C.fromLeftIn=Bn(C.fromLeftIn));r.front.openings=[...E,l]}else if(l.fromLeftIn=Bn((o-a)/2),r.front.openings=[l],i&&t.lengthFeet===12&&s<=142){const T=Un[3],A=s/2,E=A-1.5,C=A+1.5,M=y=>({kind:"window",type:"joinery_window_3_pane",label:"3-pane window",widthIn:Bn(T),heightIn:25.98,fromLeftIn:Bn(y),panes:3,opening:!1,hinges:"R"});r.right.openings=[M(E-.75-T),M(C+.75)]}else if(i)r.right.openings=l0(t.windows,s,Xt,s-Xt);else{const T=p(s);if(T.length){const A=[0,...T.flatMap(([b,P])=>[b,P]),s],E=[];for(let b=0;b<A.length;b+=2)E.push([A[b]+(b?.75:Xt),A[b+1]-(b+1<A.length-1?.75:Xt)]);let C=t.windows;const M=E.map(()=>0);for(;C>0;){let b=-1;if(E.forEach(([P,U],k)=>{M[k]<m(P,U)&&(b<0||M[k]<M[b])&&(b=k)}),b<0)break;M[b]++,C--}const y=[];E.forEach(([b,P],U)=>{const k=M[U];if(!k)return;const L=k*Fn+(k-1)*Xt,B=U===0?P-L:b;y.push(...g(k,B))}),r.right.openings=y}else{const A=Math.min(t.windows,m(Xt,s-Xt)),E=A*Fn+(A-1)*Xt;r.right.openings=g(A,(s-E)/2)}}const _=/weather|feather|sawn/i.test(n.cladding)&&t.widthFeet<10?-204:/super|22mm/i.test(n.cladding)?101:0,f={roof:e?"pent":"apex",cladding:n.cladding,eavesMm:1880+_,ridgeMm:2184+_,walls:r};return d||e&&i?f:s0(f,{isPent:e,lengthFeet:t.lengthFeet,truss:u}).record}const c0="https://vsjamjfbrjonlzeccgyk.supabase.co/functions/v1/customer-order",Cu="sb_publishable_vccWIAc5BR2Mj79krrqFYQ_ydAMi5-y",Iu="https://crm.insheds.uk",ud="01858 575618";function d0(n){const t=/(?:^#|&)order=([0-9a-f]{64})(?:&|$)/.exec(n);return t?t[1]:null}async function Eo(n){const t=await fetch(c0,{method:"POST",headers:{"Content-Type":"application/json",apikey:Cu,Authorization:`Bearer ${Cu}`},body:JSON.stringify(n)});let e=null;try{e=await t.json()}catch{}if(!t.ok)throw new Error((e==null?void 0:e.message)||`Something went wrong. Please call us on ${ud}.`);return e}const ei=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),To=n=>`£${(Math.round(n*100)/100).toLocaleString("en-GB",{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})}`,h0=n=>n?new Date(n+"T12:00:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}):"",u0={view:"Have a look at your building and add any extras. Nothing to pay now: we'll email you a week before we build it to confirm and pay the balance.",confirm:"Please check your building and confirm it. Once confirmed, you can pay the balance.",pay:"Thanks for confirming. You can now pay the balance.",locked:"Your order is confirmed and paid. To change anything, please call us."};async function f0(n,t,e){let i=null,s=!1,o="",r=!1;const a=c=>{if(r=!1,!c&&(i!=null&&i.standard)){const d=Uh(i.standard);if(d){e.show(d,!1);return}}e.show(c,!!(i!=null&&i.canEditDesign)&&!!c)};e.onChange(()=>{i!=null&&i.canEditDesign&&!r&&(r=!0,l())});const l=()=>{if(!i)return;const c=i,d=c.addons.filter(h=>h.price!=null);t.innerHTML=`
      <div class="head">Hello ${ei(c.firstName)}</div>
      <div class="sub">Your ${ei(c.building)} · order ${ei(c.reference)}</div>
      <p class="note">${ei(u0[c.stage])}</p>
      ${o?`<div class="msg">${ei(o)}</div>`:""}
      <div class="wall"><b>Your order</b>
        <table class="ord">${c.lines.map(h=>`<tr><td>${ei(h.description)}</td><td>${To(h.total)}</td></tr>`).join("")}
          <tr class="tot"><td>Total</td><td>${To(c.total)}</td></tr>
          <tr><td>Paid</td><td>${To(c.paid)}</td></tr>
          <tr class="tot"><td>Balance</td><td>${To(c.balance)}</td></tr></table>
        ${c.balanceDue&&c.balance>0?`<div class="note">Balance due by ${ei(h0(c.balanceDue))}.</div>`:""}
      </div>
      ${d.length?`<div class="wall"><b>Extras you can add</b>
        ${c.addonsLine?`<div class="note">${ei(c.addonsLine)}</div>`:""}
        ${d.map(h=>`<div class="addon"><div><b>${ei(h.label)}</b> · ${To(h.price)}<div class="note">${ei(h.pitch)}</div></div>
          ${h.available&&c.addonsOpen?`<button class="b go" data-add="${ei(h.code)}" ${s?"disabled":""}>Add</button>`:`<span class="note">${h.blocked==="already_added"?"On your order":"Not available"}</span>`}</div>`).join("")}
        <div class="note">Extras go on your bill; you pay for them with the balance.</div></div>`:""}
      ${!c.design&&c.standard?`<p class="note">The 3D shows the standard layout for your size. If yours is different, we have it on your order; call us if you'd like to change it.</p>`:""}
      ${c.canEditDesign&&c.design?`<div class="wall"><b>Change your doors and windows</b>
        <div class="note">Move, add or change them in the list below. Moving is free; anything extra is added to your bill when you save.</div>
        ${r?`<div class="msg">You have changes that aren't saved yet.</div><button class="big" data-act="save" ${s?"disabled":""}>Save my changes</button><button class="b" data-act="undo" ${s?"disabled":""}>Undo my changes</button>`:""}</div>`:""}
      ${c.canConfirm?`<button class="big" data-act="confirm" ${r?'disabled title="Save or undo your changes first"':""} ${s?"disabled":""}>Confirm my building</button>`:""}
      ${c.canPay?`<button class="big" data-act="pay" ${s?"disabled":""}>Pay ${To(c.balance)} now</button>`:""}
      <p class="note">Questions? Call us on ${ud}.</p>`};if(t.addEventListener("click",async c=>{const d=c.target,h=d.dataset.add,u=d.dataset.act;if(!(!h&&!u||s)){s=!0,o="",l();try{if(h)i=(await Eo({action:"add-extra",token:n,code:h})).order,o="Added to your order.";else if(u==="save")try{i=(await Eo({action:"save_design",token:n,baseVersion:i.designVersion,record:e.working()})).order,o="Your changes are saved.",a(i.design)}catch(p){const g=p.message;throw/stale|changed since|reload/i.test(g)&&(i=await Eo({action:"load",token:n}),a(i.design)),p}else if(u==="undo")a(i.design),o="";else if(u==="confirm"){const p=await Eo({action:"confirm",token:n});i=p.order,o="Thank you, your building is confirmed.",a(i.design),p.payPath&&location.assign(Iu+p.payPath)}else if(u==="pay"){const p=await Eo({action:"pay",token:n});p.payPath&&location.assign(Iu+p.payPath)}}catch(p){o=p.message}s=!1,l()}}),!/^[0-9a-f]{64}$/.test(n)){t.innerHTML=`<div class="head">This link isn't working</div><p class="note">Please check you copied the whole link from your email, or call us on ${ud}.</p>`,a(null);return}t.innerHTML='<p class="note">Loading your order…</p>';try{i=await Eo({action:"load",token:n}),l(),a(i.design)}catch(c){t.innerHTML=`<div class="head">This link isn't working</div><p class="note">${ei(c.message)}</p>`,a(null)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kh="170",tr={ROTATE:0,DOLLY:1,PAN:2},Wo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},p0=0,Lu=1,m0=2,Vp=1,Wp=2,ts=3,hs=0,kn=1,wn=2,Is=0,er=1,fd=2,Pu=3,Du=4,g0=5,Js=100,_0=101,v0=102,x0=103,w0=104,y0=200,M0=201,b0=202,S0=203,pd=204,md=205,E0=206,T0=207,A0=208,R0=209,C0=210,I0=211,L0=212,P0=213,D0=214,gd=0,_d=1,vd=2,pr=3,xd=4,wd=5,yd=6,Md=7,Xp=0,U0=1,k0=2,Ls=0,N0=1,O0=2,F0=3,qp=4,B0=5,z0=6,$0=7,Yp=300,mr=301,gr=302,bd=303,Sd=304,ac=306,ci=1e3,no=1001,Ed=1002,Zn=1003,H0=1004,Na=1005,Ni=1006,xc=1007,io=1008,us=1009,jp=1010,Zp=1011,pa=1012,Nh=1013,ho=1014,Oi=1015,Ra=1016,Oh=1017,Fh=1018,_r=1020,Kp=35902,Jp=1021,Qp=1022,Si=1023,tm=1024,em=1025,nr=1026,vr=1027,Bh=1028,zh=1029,nm=1030,$h=1031,Hh=1033,xl=33776,wl=33777,yl=33778,Ml=33779,Td=35840,Ad=35841,Rd=35842,Cd=35843,Id=36196,Ld=37492,Pd=37496,Dd=37808,Ud=37809,kd=37810,Nd=37811,Od=37812,Fd=37813,Bd=37814,zd=37815,$d=37816,Hd=37817,Gd=37818,Vd=37819,Wd=37820,Xd=37821,bl=36492,qd=36494,Yd=36495,im=36283,jd=36284,Zd=36285,Kd=36286,G0=3200,V0=3201,sm=0,W0=1,Ts="",Ve="srgb",Ir="srgb-linear",lc="linear",Ne="srgb",Ao=7680,Uu=519,X0=512,q0=513,Y0=514,om=515,j0=516,Z0=517,K0=518,J0=519,ku=35044,Nu="300 es",is=2e3,Nl=2001;class Mo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sl=Math.PI/180,Jd=180/Math.PI;function Lr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function yn(n,t,e){return Math.max(t,Math.min(e,n))}function Q0(n,t){return(n%t+t)%t}function wc(n,t,e){return(1-e)*n+e*t}function Nr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const t_={DEG2RAD:Sl};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(yn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ve{constructor(t,e,i,s,o,r,a,l,c){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],p=i[5],g=i[8],m=s[0],_=s[3],f=s[6],w=s[1],x=s[4],v=s[7],T=s[2],A=s[5],E=s[8];return o[0]=r*m+a*w+l*T,o[3]=r*_+a*x+l*A,o[6]=r*f+a*v+l*E,o[1]=c*m+d*w+h*T,o[4]=c*_+d*x+h*A,o[7]=c*f+d*v+h*E,o[2]=u*m+p*w+g*T,o[5]=u*_+p*x+g*A,o[8]=u*f+p*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*a*c-i*o*d+i*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*r-a*c,u=a*l-d*o,p=c*o-r*l,g=e*h+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return t[0]=h*m,t[1]=(s*c-d*i)*m,t[2]=(a*i-s*r)*m,t[3]=u*m,t[4]=(d*e-s*l)*m,t[5]=(s*o-a*e)*m,t[6]=p*m,t[7]=(i*l-c*e)*m,t[8]=(r*e-i*o)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yc.makeScale(t,e)),this}rotate(t){return this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yc=new ve;function rm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ol(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function e_(){const n=Ol("canvas");return n.style.display="block",n}const Ou={};function Qr(n){n in Ou||(Ou[n]=!0,console.warn(n))}function n_(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function i_(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function s_(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Pe={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ne&&(n.r=as(n.r),n.g=as(n.g),n.b=as(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ne&&(n.r=ir(n.r),n.g=ir(n.g),n.b=ir(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ts?lc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function as(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Fu=[.64,.33,.3,.6,.15,.06],Bu=[.2126,.7152,.0722],zu=[.3127,.329],$u=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pe.define({[Ir]:{primaries:Fu,whitePoint:zu,transfer:lc,toXYZ:$u,fromXYZ:Hu,luminanceCoefficients:Bu,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:Fu,whitePoint:zu,transfer:Ne,toXYZ:$u,fromXYZ:Hu,luminanceCoefficients:Bu,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}});let Ro;class o_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ro===void 0&&(Ro=Ol("canvas")),Ro.width=t.width,Ro.height=t.height;const i=Ro.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ro}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ol("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=as(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(as(e[i]/255)*255):e[i]=as(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let r_=0;class am{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Mc(s[r].image)):o.push(Mc(s[r]))}else o=Mc(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?o_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let a_=0;class Cn extends Mo{constructor(t=Cn.DEFAULT_IMAGE,e=Cn.DEFAULT_MAPPING,i=no,s=no,o=Ni,r=io,a=Si,l=us,c=Cn.DEFAULT_ANISOTROPY,d=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=Lr(),this.name="",this.source=new am(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ci:t.x=t.x-Math.floor(t.x);break;case no:t.x=t.x<0?0:1;break;case Ed:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ci:t.y=t.y-Math.floor(t.y);break;case no:t.y=t.y<0?0:1;break;case Ed:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Yp;Cn.DEFAULT_ANISOTROPY=1;class tn{constructor(t=0,e=0,i=0,s=1){tn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],g=l[9],m=l[2],_=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-m)<.01&&Math.abs(g-_)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+m)<.1&&Math.abs(g+_)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(p+1)/2,T=(f+1)/2,A=(d+u)/4,E=(h+m)/4,C=(g+_)/4;return x>v&&x>T?x<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(x),s=A/i,o=E/i):v>T?v<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),i=A/s,o=C/s):T<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),i=E/o,s=C/o),this.set(i,s,o,e),this}let w=Math.sqrt((_-g)*(_-g)+(h-m)*(h-m)+(u-d)*(u-d));return Math.abs(w)<.001&&(w=1),this.x=(_-g)/w,this.y=(h-m)/w,this.z=(u-d)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class l_ extends Mo{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new Cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new am(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class uo extends l_{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class lm extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=no,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class c_ extends Cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=no,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fo{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3];const u=o[r+0],p=o[r+1],g=o[r+2],m=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=m;return}if(h!==m||l!==u||c!==p||d!==g){let _=1-a;const f=l*u+c*p+d*g+h*m,w=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const T=Math.sqrt(x),A=Math.atan2(T,f*w);_=Math.sin(_*A)/T,a=Math.sin(a*A)/T}const v=a*w;if(l=l*_+u*v,c=c*_+p*v,d=d*_+g*v,h=h*_+m*v,_===1-a){const T=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=T,c*=T,d*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=o[r],u=o[r+1],p=o[r+2],g=o[r+3];return t[e]=a*g+d*h+l*p-c*u,t[e+1]=l*g+d*u+c*h-a*p,t[e+2]=c*g+d*p+a*u-l*h,t[e+3]=d*g-a*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),h=a(o/2),u=l(i/2),p=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"YZX":this._x=u*d*h+c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h-u*p*g;break;case"XZY":this._x=u*d*h-c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+a+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(yn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+r*a+s*c-o*l,this._y=s*d+r*l+o*a-i*c,this._z=o*d+r*c+i*l-s*a,this._w=r*d-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=r*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,i=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),d=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*c+r*h-a*d,this.y=i+l*d+a*c-o*h,this.z=s+l*h+o*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(yn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bc=new O,Gu=new fo;class Gs{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,gi):gi.fromBufferAttribute(o,r),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oa.copy(i.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),Fa.subVectors(this.max,Or),Co.subVectors(t.a,Or),Io.subVectors(t.b,Or),Lo.subVectors(t.c,Or),ps.subVectors(Io,Co),ms.subVectors(Lo,Io),Vs.subVectors(Co,Lo);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Vs.z,Vs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Vs.z,0,-Vs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Vs.y,Vs.x,0];return!Sc(e,Co,Io,Lo,Fa)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,Co,Io,Lo,Fa))?!1:(Ba.crossVectors(ps,ms),e=[Ba.x,Ba.y,Ba.z],Sc(e,Co,Io,Lo,Fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const qi=[new O,new O,new O,new O,new O,new O,new O,new O],gi=new O,Oa=new Gs,Co=new O,Io=new O,Lo=new O,ps=new O,ms=new O,Vs=new O,Or=new O,Fa=new O,Ba=new O,Ws=new O;function Sc(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Ws.fromArray(n,o);const a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),d=i.dot(Ws);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const d_=new Gs,Fr=new O,Ec=new O;class Ca{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):d_.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);const e=Fr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add(Ec)),this.expandByPoint(Fr.copy(t.center).sub(Ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yi=new O,Tc=new O,za=new O,gs=new O,Ac=new O,$a=new O,Rc=new O;class Gh{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Tc.copy(t).add(e).multiplyScalar(.5),za.copy(e).sub(t).normalize(),gs.copy(this.origin).sub(Tc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(za),a=gs.dot(this.direction),l=-gs.dot(za),c=gs.lengthSq(),d=Math.abs(1-r*r);let h,u,p,g;if(d>0)if(h=r*l-a,u=r*a-l,g=o*d,h>=0)if(u>=-g)if(u<=g){const m=1/d;h*=m,u*=m,p=h*(h+r*u+2*a)+u*(r*h+u+2*l)+c}else u=o,h=Math.max(0,-(r*u+a)),p=-h*h+u*(u+2*l)+c;else u=-o,h=Math.max(0,-(r*u+a)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-l),o),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-o,-l),o),p=u*(u+2*l)+c):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-l),o),p=-h*h+u*(u+2*l)+c);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),p=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Tc).addScaledVector(za,u),p}intersectSphere(t,e){Yi.subVectors(t.center,this.origin);const i=Yi.dot(this.direction),s=Yi.dot(Yi)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,i,s,o){Ac.subVectors(e,t),$a.subVectors(i,t),Rc.crossVectors(Ac,$a);let r=this.direction.dot(Rc),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;gs.subVectors(this.origin,t);const l=a*this.direction.dot($a.crossVectors(gs,$a));if(l<0)return null;const c=a*this.direction.dot(Ac.cross(gs));if(c<0||l+c>r)return null;const d=-a*gs.dot(Rc);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,i,s,o,r,a,l,c,d,h,u,p,g,m,_){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,d,h,u,p,g,m,_)}set(t,e,i,s,o,r,a,l,c,d,h,u,p,g,m,_){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=g,f[11]=m,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Po.setFromMatrixColumn(t,0).length(),o=1/Po.setFromMatrixColumn(t,1).length(),r=1/Po.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,p=r*h,g=a*d,m=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=u-m*c,e[9]=-a*l,e[2]=m-u*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,p=l*h,g=c*d,m=c*h;e[0]=u+m*a,e[4]=g*a-p,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=p*a-g,e[6]=m+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,p=l*h,g=c*d,m=c*h;e[0]=u-m*a,e[4]=-r*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*d,e[9]=m-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,p=r*h,g=a*d,m=a*h;e[0]=l*d,e[4]=g*c-p,e[8]=u*c+m,e[1]=l*h,e[5]=m*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,p=r*c,g=a*l,m=a*c;e[0]=l*d,e[4]=m-u*h,e[8]=g*h+p,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-c*d,e[6]=p*h+g,e[10]=u-m*h}else if(t.order==="XZY"){const u=r*l,p=r*c,g=a*l,m=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+m,e[5]=r*d,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*d,e[10]=m*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(h_,t,u_)}lookAt(t,e,i){const s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),_s.crossVectors(i,Wn),_s.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),_s.crossVectors(i,Wn)),_s.normalize(),Ha.crossVectors(Wn,_s),s[0]=_s.x,s[4]=Ha.x,s[8]=Wn.x,s[1]=_s.y,s[5]=Ha.y,s[9]=Wn.y,s[2]=_s.z,s[6]=Ha.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],p=i[13],g=i[2],m=i[6],_=i[10],f=i[14],w=i[3],x=i[7],v=i[11],T=i[15],A=s[0],E=s[4],C=s[8],M=s[12],y=s[1],b=s[5],P=s[9],U=s[13],k=s[2],L=s[6],B=s[10],Y=s[14],W=s[3],tt=s[7],bt=s[11],Ct=s[15];return o[0]=r*A+a*y+l*k+c*W,o[4]=r*E+a*b+l*L+c*tt,o[8]=r*C+a*P+l*B+c*bt,o[12]=r*M+a*U+l*Y+c*Ct,o[1]=d*A+h*y+u*k+p*W,o[5]=d*E+h*b+u*L+p*tt,o[9]=d*C+h*P+u*B+p*bt,o[13]=d*M+h*U+u*Y+p*Ct,o[2]=g*A+m*y+_*k+f*W,o[6]=g*E+m*b+_*L+f*tt,o[10]=g*C+m*P+_*B+f*bt,o[14]=g*M+m*U+_*Y+f*Ct,o[3]=w*A+x*y+v*k+T*W,o[7]=w*E+x*b+v*L+T*tt,o[11]=w*C+x*P+v*B+T*bt,o[15]=w*M+x*U+v*Y+T*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],p=t[14],g=t[3],m=t[7],_=t[11],f=t[15];return g*(+o*l*h-s*c*h-o*a*u+i*c*u+s*a*p-i*l*p)+m*(+e*l*p-e*c*u+o*r*u-s*r*p+s*c*d-o*l*d)+_*(+e*c*h-e*a*p-o*r*h+i*r*p+o*a*d-i*c*d)+f*(-s*a*d-e*l*h+e*a*u+s*r*h-i*r*u+i*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],p=t[11],g=t[12],m=t[13],_=t[14],f=t[15],w=h*_*c-m*u*c+m*l*p-a*_*p-h*l*f+a*u*f,x=g*u*c-d*_*c-g*l*p+r*_*p+d*l*f-r*u*f,v=d*m*c-g*h*c+g*a*p-r*m*p-d*a*f+r*h*f,T=g*h*l-d*m*l-g*a*u+r*m*u+d*a*_-r*h*_,A=e*w+i*x+s*v+o*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return t[0]=w*E,t[1]=(m*u*o-h*_*o-m*s*p+i*_*p+h*s*f-i*u*f)*E,t[2]=(a*_*o-m*l*o+m*s*c-i*_*c-a*s*f+i*l*f)*E,t[3]=(h*l*o-a*u*o-h*s*c+i*u*c+a*s*p-i*l*p)*E,t[4]=x*E,t[5]=(d*_*o-g*u*o+g*s*p-e*_*p-d*s*f+e*u*f)*E,t[6]=(g*l*o-r*_*o-g*s*c+e*_*c+r*s*f-e*l*f)*E,t[7]=(r*u*o-d*l*o+d*s*c-e*u*c-r*s*p+e*l*p)*E,t[8]=v*E,t[9]=(g*h*o-d*m*o-g*i*p+e*m*p+d*i*f-e*h*f)*E,t[10]=(r*m*o-g*a*o+g*i*c-e*m*c-r*i*f+e*a*f)*E,t[11]=(d*a*o-r*h*o-d*i*c+e*h*c+r*i*p-e*a*p)*E,t[12]=T*E,t[13]=(d*m*s-g*h*s+g*i*u-e*m*u-d*i*_+e*h*_)*E,t[14]=(g*a*s-r*m*s-g*i*l+e*m*l+r*i*_-e*a*_)*E,t[15]=(r*h*s-d*a*s+d*i*l-e*h*l-r*i*u+e*a*u)*E,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,d=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*r,0,c*l-s*a,d*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,d=r+r,h=a+a,u=o*c,p=o*d,g=o*h,m=r*d,_=r*h,f=a*h,w=l*c,x=l*d,v=l*h,T=i.x,A=i.y,E=i.z;return s[0]=(1-(m+f))*T,s[1]=(p+v)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(p-v)*A,s[5]=(1-(u+f))*A,s[6]=(_+w)*A,s[7]=0,s[8]=(g+x)*E,s[9]=(_-w)*E,s[10]=(1-(u+m))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=Po.set(s[0],s[1],s[2]).length();const r=Po.set(s[4],s[5],s[6]).length(),a=Po.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],_i.copy(this);const c=1/o,d=1/r,h=1/a;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=d,_i.elements[5]*=d,_i.elements[6]*=d,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,e.setFromRotationMatrix(_i),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=is){const l=this.elements,c=2*o/(e-t),d=2*o/(i-s),h=(e+t)/(e-t),u=(i+s)/(i-s);let p,g;if(a===is)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Nl)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=is){const l=this.elements,c=1/(e-t),d=1/(i-s),h=1/(r-o),u=(e+t)*c,p=(i+s)*d;let g,m;if(a===is)g=(r+o)*h,m=-2*h;else if(a===Nl)g=o*h,m=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=m,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Po=new O,_i=new de,h_=new O(0,0,0),u_=new O(1,1,1),_s=new O,Ha=new O,Wn=new O,Vu=new de,Wu=new fo;class Wi{constructor(t=0,e=0,i=0,s=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(yn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(yn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-yn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(yn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-yn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class Vh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let f_=0;const Xu=new O,Do=new fo,ji=new de,Ga=new O,Br=new O,p_=new O,m_=new fo,qu=new O(1,0,0),Yu=new O(0,1,0),ju=new O(0,0,1),Zu={type:"added"},g_={type:"removed"},Uo={type:"childadded",child:null},Cc={type:"childremoved",child:null};class gn extends Mo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const t=new O,e=new Wi,i=new fo,s=new O(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ve}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.multiply(Do),this}rotateOnWorldAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.premultiply(Do),this}rotateX(t){return this.rotateOnAxis(qu,t)}rotateY(t){return this.rotateOnAxis(Yu,t)}rotateZ(t){return this.rotateOnAxis(ju,t)}translateOnAxis(t,e){return Xu.copy(t).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qu,t)}translateY(t){return this.translateOnAxis(Yu,t)}translateZ(t){return this.translateOnAxis(ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ga.copy(t):Ga.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Br,Ga,this.up):ji.lookAt(Ga,Br,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Do.setFromRotationMatrix(ji),this.quaternion.premultiply(Do.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zu),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(g_),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zu),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,p_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,m_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}gn.DEFAULT_UP=new O(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vi=new O,Zi=new O,Ic=new O,Ki=new O,ko=new O,No=new O,Ku=new O,Lc=new O,Pc=new O,Dc=new O,Uc=new tn,kc=new tn,Nc=new tn;class bi{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),vi.subVectors(t,e),s.cross(vi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){vi.subVectors(s,e),Zi.subVectors(i,e),Ic.subVectors(t,e);const r=vi.dot(vi),a=vi.dot(Zi),l=vi.dot(Ic),c=Zi.dot(Zi),d=Zi.dot(Ic),h=r*c-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,p=(c*l-a*d)*u,g=(r*d-a*l)*u;return o.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ki.x),l.addScaledVector(r,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return Uc.setScalar(0),kc.setScalar(0),Nc.setScalar(0),Uc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,i),Nc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Uc,o.x),r.addScaledVector(kc,o.y),r.addScaledVector(Nc,o.z),r}static isFrontFacing(t,e,i,s){return vi.subVectors(i,e),Zi.subVectors(t,e),vi.cross(Zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),vi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return bi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;ko.subVectors(s,i),No.subVectors(o,i),Lc.subVectors(t,i);const l=ko.dot(Lc),c=No.dot(Lc);if(l<=0&&c<=0)return e.copy(i);Pc.subVectors(t,s);const d=ko.dot(Pc),h=No.dot(Pc);if(d>=0&&h<=d)return e.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(i).addScaledVector(ko,r);Dc.subVectors(t,o);const p=ko.dot(Dc),g=No.dot(Dc);if(g>=0&&p<=g)return e.copy(o);const m=p*c-l*g;if(m<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(No,a);const _=d*g-p*h;if(_<=0&&h-d>=0&&p-g>=0)return Ku.subVectors(o,s),a=(h-d)/(h-d+(p-g)),e.copy(s).addScaledVector(Ku,a);const f=1/(_+m+u);return r=m*f,a=u*f,e.copy(i).addScaledVector(ko,r).addScaledVector(No,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},Va={h:0,s:0,l:0};function Oc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class le{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Pe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Pe.workingColorSpace){if(t=Q0(t,1),e=yn(e,0,1),i=yn(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Oc(r,o,t+1/3),this.g=Oc(r,o,t),this.b=Oc(r,o,t-1/3)}return Pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ve){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const i=cm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Pe.fromWorkingColorSpace(En.copy(this),t),Math.round(yn(En.r*255,0,255))*65536+Math.round(yn(En.g*255,0,255))*256+Math.round(yn(En.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.fromWorkingColorSpace(En.copy(this),e);const i=En.r,s=En.g,o=En.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const d=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=d<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Pe.workingColorSpace){return Pe.fromWorkingColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=Ve){Pe.fromWorkingColorSpace(En.copy(this),t);const e=En.r,i=En.g,s=En.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(Va);const i=wc(vs.h,Va.h,e),s=wc(vs.s,Va.s,e),o=wc(vs.l,Va.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new le;le.NAMES=cm;let __=0;class Ia extends Mo{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=Lr(),this.name="",this.blending=er,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pd,this.blendDst=md,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(i.blending=this.blending),this.side!==hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pd&&(i.blendSrc=this.blendSrc),this.blendDst!==md&&(i.blendDst=this.blendDst),this.blendEquation!==Js&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ao&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ao&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ao&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Xo extends Ia{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Xp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const nn=new O,Wa=new yt;class Ri{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ku,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Nr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Nn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Nn(e,this.array),i=Nn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Nn(e,this.array),i=Nn(i,this.array),s=Nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Nn(e,this.array),i=Nn(i,this.array),s=Nn(s,this.array),o=Nn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ku&&(t.usage=this.usage),t}}class dm extends Ri{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class hm extends Ri{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ae extends Ri{constructor(t,e,i){super(new Float32Array(t),e,i)}}let v_=0;const ni=new de,Fc=new gn,Oo=new O,Xn=new Gs,zr=new Gs,fn=new O;class _n extends Mo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rm(t)?hm:dm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new ve().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,i){return ni.makeTranslation(t,e,i),this.applyMatrix4(ni),this}scale(t,e,i){return ni.makeScale(t,e,i),this.applyMatrix4(ni),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oo).negate(),this.translate(Oo.x,Oo.y,Oo.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ae(i,3))}else{for(let i=0,s=e.count;i<s;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];Xn.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ca);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Xn.min,zr.min),Xn.expandByPoint(fn),fn.addVectors(Xn.max,zr.max),Xn.expandByPoint(fn)):(Xn.expandByPoint(zr.min),Xn.expandByPoint(zr.max))}Xn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)fn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(fn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)fn.fromBufferAttribute(a,c),l&&(Oo.fromBufferAttribute(t,c),fn.add(Oo)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ri(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new O,l[C]=new O;const c=new O,d=new O,h=new O,u=new yt,p=new yt,g=new yt,m=new O,_=new O;function f(C,M,y){c.fromBufferAttribute(i,C),d.fromBufferAttribute(i,M),h.fromBufferAttribute(i,y),u.fromBufferAttribute(o,C),p.fromBufferAttribute(o,M),g.fromBufferAttribute(o,y),d.sub(c),h.sub(c),p.sub(u),g.sub(u);const b=1/(p.x*g.y-g.x*p.y);isFinite(b)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(b),_.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(b),a[C].add(m),a[M].add(m),a[y].add(m),l[C].add(_),l[M].add(_),l[y].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,M=w.length;C<M;++C){const y=w[C],b=y.start,P=y.count;for(let U=b,k=b+P;U<k;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const x=new O,v=new O,T=new O,A=new O;function E(C){T.fromBufferAttribute(s,C),A.copy(T);const M=a[C];x.copy(M),x.sub(T.multiplyScalar(T.dot(M))).normalize(),v.crossVectors(A,M);const b=v.dot(l[C])<0?-1:1;r.setXYZW(C,x.x,x.y,x.z,b)}for(let C=0,M=w.length;C<M;++C){const y=w[C],b=y.start,P=y.count;for(let U=b,k=b+P;U<k;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ri(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new O,o=new O,r=new O,a=new O,l=new O,c=new O,d=new O,h=new O;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),m=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let p=0,g=0;for(let m=0,_=l.length;m<_;m++){a.isInterleavedBufferAttribute?p=l[m]*a.data.stride+a.offset:p=l[m]*d;for(let f=0;f<d;f++)u[g++]=c[p++]}return new Ri(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _n,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],p=t(u,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(s[l]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const o=t.morphAttributes;for(const c in o){const d=[],h=o[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ju=new de,Xs=new Gh,Xa=new Ca,Qu=new O,qa=new O,Ya=new O,ja=new O,Bc=new O,Za=new O,tf=new O,Ka=new O;class qt extends gn{constructor(t=new _n,e=new Xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Za.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const d=a[l],h=o[l];d!==0&&(Bc.fromBufferAttribute(h,t),r?Za.addScaledVector(Bc,d):Za.addScaledVector(Bc.sub(e),d))}e.add(Za)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(o),Xs.copy(t.ray).recast(t.near),!(Xa.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Xa,Qu)===null||Xs.origin.distanceToSquared(Qu)>(t.far-t.near)**2))&&(Ju.copy(o).invert(),Xs.copy(t.ray).applyMatrix4(Ju),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,m=u.length;g<m;g++){const _=u[g],f=r[_.materialIndex],w=Math.max(_.start,p.start),x=Math.min(a.count,Math.min(_.start+_.count,p.start+p.count));for(let v=w,T=x;v<T;v+=3){const A=a.getX(v),E=a.getX(v+1),C=a.getX(v+2);s=Ja(this,f,t,i,c,d,h,A,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let _=g,f=m;_<f;_+=3){const w=a.getX(_),x=a.getX(_+1),v=a.getX(_+2);s=Ja(this,r,t,i,c,d,h,w,x,v),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,m=u.length;g<m;g++){const _=u[g],f=r[_.materialIndex],w=Math.max(_.start,p.start),x=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let v=w,T=x;v<T;v+=3){const A=v,E=v+1,C=v+2;s=Ja(this,f,t,i,c,d,h,A,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);for(let _=g,f=m;_<f;_+=3){const w=_,x=_+1,v=_+2;s=Ja(this,r,t,i,c,d,h,w,x,v),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}}function x_(n,t,e,i,s,o,r,a){let l;if(t.side===kn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===hs,a),l===null)return null;Ka.copy(a),Ka.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ka);return c<e.near||c>e.far?null:{distance:c,point:Ka.clone(),object:n}}function Ja(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,qa),n.getVertexPosition(l,Ya),n.getVertexPosition(c,ja);const d=x_(n,t,e,i,qa,Ya,ja,tf);if(d){const h=new O;bi.getBarycoord(tf,qa,Ya,ja,h),s&&(d.uv=bi.getInterpolatedAttribute(s,a,l,c,h,new yt)),o&&(d.uv1=bi.getInterpolatedAttribute(o,a,l,c,h,new yt)),r&&(d.normal=bi.getInterpolatedAttribute(r,a,l,c,h,new O),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new O,materialIndex:0};bi.getNormal(qa,Ya,ja,u.normal),d.face=u,d.barycoord=h}return d}class we extends _n{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,p=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(h,2));function g(m,_,f,w,x,v,T,A,E,C,M){const y=v/E,b=T/C,P=v/2,U=T/2,k=A/2,L=E+1,B=C+1;let Y=0,W=0;const tt=new O;for(let bt=0;bt<B;bt++){const Ct=bt*b-U;for(let dt=0;dt<L;dt++){const Pt=dt*y-P;tt[m]=Pt*w,tt[_]=Ct*x,tt[f]=k,c.push(tt.x,tt.y,tt.z),tt[m]=0,tt[_]=0,tt[f]=A>0?1:-1,d.push(tt.x,tt.y,tt.z),h.push(dt/E),h.push(1-bt/C),Y+=1}}for(let bt=0;bt<C;bt++)for(let Ct=0;Ct<E;Ct++){const dt=u+Ct+L*bt,Pt=u+Ct+L*(bt+1),G=u+(Ct+1)+L*(bt+1),it=u+(Ct+1)+L*bt;l.push(dt,Pt,it),l.push(Pt,G,it),W+=6}a.addGroup(p,W,M),p+=W,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function In(n){const t={};for(let e=0;e<n.length;e++){const i=xr(n[e]);for(const s in i)t[s]=i[s]}return t}function w_(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function um(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}const y_={clone:xr,merge:In};var M_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fs extends Ia{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M_,this.fragmentShader=b_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=w_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class fm extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=is}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xs=new O,ef=new yt,nf=new yt;class li extends fm{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Jd*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jd*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Sl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fo=-90,Bo=1;class S_ extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new li(Fo,Bo,t,e);s.layers=this.layers,this.add(s);const o=new li(Fo,Bo,t,e);o.layers=this.layers,this.add(o);const r=new li(Fo,Bo,t,e);r.layers=this.layers,this.add(r);const a=new li(Fo,Bo,t,e);a.layers=this.layers,this.add(a);const l=new li(Fo,Bo,t,e);l.layers=this.layers,this.add(l);const c=new li(Fo,Bo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===is)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,d),t.setRenderTarget(h,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class pm extends Cn{constructor(t,e,i,s,o,r,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:mr,super(t,e,i,s,o,r,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class E_ extends uo{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new pm(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new we(5,5,5),o=new Fs({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:Is});o.uniforms.tEquirect.value=e;const r=new qt(s,o),a=e.minFilter;return e.minFilter===io&&(e.minFilter=Ni),new S_(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}const zc=new O,T_=new O,A_=new ve;class Mi{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=zc.subVectors(i,e).cross(T_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(zc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||A_.getNormalMatrix(t),s=this.coplanarPoint(zc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qs=new Ca,Qa=new O;class Wh{constructor(t=new Mi,e=new Mi,i=new Mi,s=new Mi,o=new Mi,r=new Mi){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=is){const i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],d=s[5],h=s[6],u=s[7],p=s[8],g=s[9],m=s[10],_=s[11],f=s[12],w=s[13],x=s[14],v=s[15];if(i[0].setComponents(l-o,u-c,_-p,v-f).normalize(),i[1].setComponents(l+o,u+c,_+p,v+f).normalize(),i[2].setComponents(l+r,u+d,_+g,v+w).normalize(),i[3].setComponents(l-r,u-d,_-g,v-w).normalize(),i[4].setComponents(l-a,u-h,_-m,v-x).normalize(),e===is)i[5].setComponents(l+a,u+h,_+m,v+x).normalize();else if(e===Nl)i[5].setComponents(a,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){return qs.center.set(0,0,0),qs.radius=.7071067811865476,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Qa.x=s.normal.x>0?t.max.x:t.min.x,Qa.y=s.normal.y>0?t.max.y:t.min.y,Qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function mm(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function R_(n){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){const g=h[u],m=h[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++u,h[u]=m)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){const m=h[p];n.bufferSubData(c,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class wr extends _n{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,h=t/a,u=e/l,p=[],g=[],m=[],_=[];for(let f=0;f<d;f++){const w=f*u-r;for(let x=0;x<c;x++){const v=x*h-o;g.push(v,-w,0),m.push(0,0,1),_.push(x/a),_.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<a;w++){const x=w+c*f,v=w+c*(f+1),T=w+1+c*(f+1),A=w+1+c*f;p.push(x,v,A),p.push(v,T,A)}this.setIndex(p),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(m,3)),this.setAttribute("uv",new Ae(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wr(t.width,t.height,t.widthSegments,t.heightSegments)}}var C_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I_=`#ifdef USE_ALPHAHASH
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
#endif`,L_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k_=`#ifdef USE_AOMAP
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
#endif`,N_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O_=`#ifdef USE_BATCHING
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
#endif`,F_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,B_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H_=`#ifdef USE_IRIDESCENCE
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
#endif`,G_=`#ifdef USE_BUMPMAP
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
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,J_=`#define PI 3.141592653589793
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
} // validated`,Q_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tv=`vec3 transformedNormal = objectNormal;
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
#endif`,ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ov="gl_FragColor = linearToOutputTexel( gl_FragColor );",rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,av=`#ifdef USE_ENVMAP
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
#endif`,lv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cv=`#ifdef USE_ENVMAP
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
#endif`,dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gv=`#ifdef USE_GRADIENTMAP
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
}`,_v=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wv=`uniform bool receiveShadow;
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
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tv=`PhysicalMaterial material;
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
#endif`,Av=`struct PhysicalMaterial {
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
}`,Rv=`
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
#endif`,Cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ov=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fv=`#if defined( USE_POINTS_UV )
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
#endif`,Bv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`#ifdef USE_MORPHTARGETS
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
#endif`,Wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kv=`#ifdef USE_NORMALMAP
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
#endif`,Jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fx=`float getShadowMask() {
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
}`,px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cx=`uniform sampler2D t2D;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`#include <common>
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
}`,kx=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Ox=`#define DISTANCE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Vx=`#define LAMBERT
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define MATCAP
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
}`,Yx=`#define NORMAL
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
}`,jx=`#define NORMAL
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
}`,Zx=`#define PHONG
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
}`,Kx=`#define PHONG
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
}`,Jx=`#define STANDARD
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
}`,Qx=`#define STANDARD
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
}`,tw=`#define TOON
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
}`,ew=`#define TOON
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
}`,nw=`uniform float size;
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
}`,iw=`uniform vec3 diffuse;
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
}`,sw=`#include <common>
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
}`,ow=`uniform vec3 color;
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
}`,rw=`uniform float rotation;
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
}`,aw=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:C_,alphahash_pars_fragment:I_,alphamap_fragment:L_,alphamap_pars_fragment:P_,alphatest_fragment:D_,alphatest_pars_fragment:U_,aomap_fragment:k_,aomap_pars_fragment:N_,batching_pars_vertex:O_,batching_vertex:F_,begin_vertex:B_,beginnormal_vertex:z_,bsdfs:$_,iridescence_fragment:H_,bumpmap_pars_fragment:G_,clipping_planes_fragment:V_,clipping_planes_pars_fragment:W_,clipping_planes_pars_vertex:X_,clipping_planes_vertex:q_,color_fragment:Y_,color_pars_fragment:j_,color_pars_vertex:Z_,color_vertex:K_,common:J_,cube_uv_reflection_fragment:Q_,defaultnormal_vertex:tv,displacementmap_pars_vertex:ev,displacementmap_vertex:nv,emissivemap_fragment:iv,emissivemap_pars_fragment:sv,colorspace_fragment:ov,colorspace_pars_fragment:rv,envmap_fragment:av,envmap_common_pars_fragment:lv,envmap_pars_fragment:cv,envmap_pars_vertex:dv,envmap_physical_pars_fragment:yv,envmap_vertex:hv,fog_vertex:uv,fog_pars_vertex:fv,fog_fragment:pv,fog_pars_fragment:mv,gradientmap_pars_fragment:gv,lightmap_pars_fragment:_v,lights_lambert_fragment:vv,lights_lambert_pars_fragment:xv,lights_pars_begin:wv,lights_toon_fragment:Mv,lights_toon_pars_fragment:bv,lights_phong_fragment:Sv,lights_phong_pars_fragment:Ev,lights_physical_fragment:Tv,lights_physical_pars_fragment:Av,lights_fragment_begin:Rv,lights_fragment_maps:Cv,lights_fragment_end:Iv,logdepthbuf_fragment:Lv,logdepthbuf_pars_fragment:Pv,logdepthbuf_pars_vertex:Dv,logdepthbuf_vertex:Uv,map_fragment:kv,map_pars_fragment:Nv,map_particle_fragment:Ov,map_particle_pars_fragment:Fv,metalnessmap_fragment:Bv,metalnessmap_pars_fragment:zv,morphinstance_vertex:$v,morphcolor_vertex:Hv,morphnormal_vertex:Gv,morphtarget_pars_vertex:Vv,morphtarget_vertex:Wv,normal_fragment_begin:Xv,normal_fragment_maps:qv,normal_pars_fragment:Yv,normal_pars_vertex:jv,normal_vertex:Zv,normalmap_pars_fragment:Kv,clearcoat_normal_fragment_begin:Jv,clearcoat_normal_fragment_maps:Qv,clearcoat_pars_fragment:tx,iridescence_pars_fragment:ex,opaque_fragment:nx,packing:ix,premultiplied_alpha_fragment:sx,project_vertex:ox,dithering_fragment:rx,dithering_pars_fragment:ax,roughnessmap_fragment:lx,roughnessmap_pars_fragment:cx,shadowmap_pars_fragment:dx,shadowmap_pars_vertex:hx,shadowmap_vertex:ux,shadowmask_pars_fragment:fx,skinbase_vertex:px,skinning_pars_vertex:mx,skinning_vertex:gx,skinnormal_vertex:_x,specularmap_fragment:vx,specularmap_pars_fragment:xx,tonemapping_fragment:wx,tonemapping_pars_fragment:yx,transmission_fragment:Mx,transmission_pars_fragment:bx,uv_pars_fragment:Sx,uv_pars_vertex:Ex,uv_vertex:Tx,worldpos_vertex:Ax,background_vert:Rx,background_frag:Cx,backgroundCube_vert:Ix,backgroundCube_frag:Lx,cube_vert:Px,cube_frag:Dx,depth_vert:Ux,depth_frag:kx,distanceRGBA_vert:Nx,distanceRGBA_frag:Ox,equirect_vert:Fx,equirect_frag:Bx,linedashed_vert:zx,linedashed_frag:$x,meshbasic_vert:Hx,meshbasic_frag:Gx,meshlambert_vert:Vx,meshlambert_frag:Wx,meshmatcap_vert:Xx,meshmatcap_frag:qx,meshnormal_vert:Yx,meshnormal_frag:jx,meshphong_vert:Zx,meshphong_frag:Kx,meshphysical_vert:Jx,meshphysical_frag:Qx,meshtoon_vert:tw,meshtoon_frag:ew,points_vert:nw,points_frag:iw,shadow_vert:sw,shadow_frag:ow,sprite_vert:rw,sprite_frag:aw},kt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Di={basic:{uniforms:In([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:In([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new le(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:In([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:In([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:In([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new le(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:In([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:In([kt.points,kt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:In([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:In([kt.common,kt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:In([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:In([kt.sprite,kt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:In([kt.common,kt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:In([kt.lights,kt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Di.physical={uniforms:In([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const tl={r:0,b:0,g:0},Ys=new Wi,lw=new de;function cw(n,t,e,i,s,o,r){const a=new le(0);let l=o===!0?0:1,c,d,h=null,u=0,p=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function m(w){let x=!1;const v=g(w);v===null?f(a,l):v&&v.isColor&&(f(v,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,x){const v=g(x);v&&(v.isCubeTexture||v.mapping===ac)?(d===void 0&&(d=new qt(new we(1,1,1),new Fs({name:"BackgroundCubeMaterial",uniforms:xr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ys.copy(x.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(lw.makeRotationFromEuler(Ys)),d.material.toneMapped=Pe.getTransfer(v.colorSpace)!==Ne,(h!==v||u!==v.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,h=v,u=v.version,p=n.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new qt(new wr(2,2),new Fs({name:"BackgroundMaterial",uniforms:xr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Pe.getTransfer(v.colorSpace)!==Ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,p=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function f(w,x){w.getRGB(tl,um(n)),i.buffers.color.setClear(tl.r,tl.g,tl.b,x,r)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(a,l)},render:m,addToRenderList:_}}function dw(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let o=s,r=!1;function a(y,b,P,U,k){let L=!1;const B=h(U,P,b);o!==B&&(o=B,c(o.object)),L=p(y,U,P,k),L&&g(y,U,P,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,v(y,b,P,U),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function d(y){return n.deleteVertexArray(y)}function h(y,b,P){const U=P.wireframe===!0;let k=i[y.id];k===void 0&&(k={},i[y.id]=k);let L=k[b.id];L===void 0&&(L={},k[b.id]=L);let B=L[U];return B===void 0&&(B=u(l()),L[U]=B),B}function u(y){const b=[],P=[],U=[];for(let k=0;k<e;k++)b[k]=0,P[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:P,attributeDivisors:U,object:y,attributes:{},index:null}}function p(y,b,P,U){const k=o.attributes,L=b.attributes;let B=0;const Y=P.getAttributes();for(const W in Y)if(Y[W].location>=0){const bt=k[W];let Ct=L[W];if(Ct===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Ct=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Ct=y.instanceColor)),bt===void 0||bt.attribute!==Ct||Ct&&bt.data!==Ct.data)return!0;B++}return o.attributesNum!==B||o.index!==U}function g(y,b,P,U){const k={},L=b.attributes;let B=0;const Y=P.getAttributes();for(const W in Y)if(Y[W].location>=0){let bt=L[W];bt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor));const Ct={};Ct.attribute=bt,bt&&bt.data&&(Ct.data=bt.data),k[W]=Ct,B++}o.attributes=k,o.attributesNum=B,o.index=U}function m(){const y=o.newAttributes;for(let b=0,P=y.length;b<P;b++)y[b]=0}function _(y){f(y,0)}function f(y,b){const P=o.newAttributes,U=o.enabledAttributes,k=o.attributeDivisors;P[y]=1,U[y]===0&&(n.enableVertexAttribArray(y),U[y]=1),k[y]!==b&&(n.vertexAttribDivisor(y,b),k[y]=b)}function w(){const y=o.newAttributes,b=o.enabledAttributes;for(let P=0,U=b.length;P<U;P++)b[P]!==y[P]&&(n.disableVertexAttribArray(P),b[P]=0)}function x(y,b,P,U,k,L,B){B===!0?n.vertexAttribIPointer(y,b,P,k,L):n.vertexAttribPointer(y,b,P,U,k,L)}function v(y,b,P,U){m();const k=U.attributes,L=P.getAttributes(),B=b.defaultAttributeValues;for(const Y in L){const W=L[Y];if(W.location>=0){let tt=k[Y];if(tt===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){const bt=tt.normalized,Ct=tt.itemSize,dt=t.get(tt);if(dt===void 0)continue;const Pt=dt.buffer,G=dt.type,it=dt.bytesPerElement,Mt=G===n.INT||G===n.UNSIGNED_INT||tt.gpuType===Nh;if(tt.isInterleavedBufferAttribute){const ht=tt.data,Yt=ht.stride,It=tt.offset;if(ht.isInstancedInterleavedBuffer){for(let Jt=0;Jt<W.locationSize;Jt++)f(W.location+Jt,ht.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Jt=0;Jt<W.locationSize;Jt++)_(W.location+Jt);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let Jt=0;Jt<W.locationSize;Jt++)x(W.location+Jt,Ct/W.locationSize,G,bt,Yt*it,(It+Ct/W.locationSize*Jt)*it,Mt)}else{if(tt.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)f(W.location+ht,tt.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ht=0;ht<W.locationSize;ht++)_(W.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let ht=0;ht<W.locationSize;ht++)x(W.location+ht,Ct/W.locationSize,G,bt,Ct*it,Ct/W.locationSize*ht*it,Mt)}}else if(B!==void 0){const bt=B[Y];if(bt!==void 0)switch(bt.length){case 2:n.vertexAttrib2fv(W.location,bt);break;case 3:n.vertexAttrib3fv(W.location,bt);break;case 4:n.vertexAttrib4fv(W.location,bt);break;default:n.vertexAttrib1fv(W.location,bt)}}}}w()}function T(){C();for(const y in i){const b=i[y];for(const P in b){const U=b[P];for(const k in U)d(U[k].object),delete U[k];delete b[P]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;const b=i[y.id];for(const P in b){const U=b[P];for(const k in U)d(U[k].object),delete U[k];delete b[P]}delete i[y.id]}function E(y){for(const b in i){const P=i[b];if(P[y.id]===void 0)continue;const U=P[y.id];for(const k in U)d(U[k].object),delete U[k];delete P[y.id]}}function C(){M(),r=!0,o!==s&&(o=s,c(o.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:_,disableUnusedAttributes:w}}function hw(n,t,e){let i;function s(c){i=c}function o(c,d){n.drawArrays(i,c,d),e.update(d,i,1)}function r(c,d,h){h!==0&&(n.drawArraysInstanced(i,c,d,h),e.update(d,i,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];e.update(p,i,1)}function l(c,d,h,u){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,h);let g=0;for(let m=0;m<h;m++)g+=d[m]*u[m];e.update(g,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function uw(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==Si&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Ra&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==us&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Oi&&!C)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:T,maxSamples:A}}function fw(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new Mi,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||i!==0||s;return s=u,i=h.length,p},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,p){const g=h.clippingPlanes,m=h.clipIntersection,_=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||o&&!_)o?d(null):c();else{const w=o?0:i,x=w*4;let v=f.clippingState||null;l.value=v,v=d(g,u,x,p);for(let T=0;T!==x;++T)v[T]=e[T];f.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,p,g){const m=h!==null?h.length:0;let _=null;if(m!==0){if(_=l.value,g!==!0||_===null){const f=p+m*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(_===null||_.length<f)&&(_=new Float32Array(f));for(let x=0,v=p;x!==m;++x,v+=4)r.copy(h[x]).applyMatrix4(w,a),r.normal.toArray(_,v),_[v+3]=r.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,_}}function pw(n){let t=new WeakMap;function e(r,a){return a===bd?r.mapping=mr:a===Sd&&(r.mapping=gr),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===bd||a===Sd)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new E_(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}class gm extends fm{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const qo=4,sf=[.125,.215,.35,.446,.526,.582],Qs=20,$c=new gm,of=new le;let Hc=null,Gc=0,Vc=0,Wc=!1;const Ks=(1+Math.sqrt(5))/2,zo=1/Ks,rf=[new O(-Ks,zo,0),new O(Ks,zo,0),new O(-zo,0,Ks),new O(zo,0,Ks),new O(0,Ks,-zo),new O(0,Ks,zo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class af{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Hc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hc,Gc,Vc),this._renderer.xr.enabled=Wc,t.scissorTest=!1,el(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===mr||t.mapping===gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Ra,format:Si,colorSpace:Ir,depthBuffer:!1},s=lf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lf(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mw(o)),this._blurMaterial=gw(o,t,e)}return s}_compileMaterial(t){const e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,$c)}_sceneToCubeUV(t,e,i,s){const a=new li(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(of),d.toneMapping=Ls,d.autoClear=!1;const p=new Xo({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),g=new qt(new we,p);let m=!1;const _=t.background;_?_.isColor&&(p.color.copy(_),t.background=null,m=!0):(p.color.copy(of),m=!0);for(let f=0;f<6;f++){const w=f%3;w===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):w===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const x=this._cubeSize;el(s,w*x,f>2?x:0,x,x),d.setRenderTarget(s),m&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=_}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===mr||t.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cf());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new qt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;el(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,$c)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=rf[(s-o-1)%rf.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new qt(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Qs-1),m=o/g,_=isFinite(o)?1+Math.floor(d*m):Qs;_>Qs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Qs}`);const f=[];let w=0;for(let E=0;E<Qs;++E){const C=E/m,M=Math.exp(-C*C/2);f.push(M),E===0?w+=M:E<_&&(w+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/w;u.envMap.value=t.texture,u.samples.value=_,u.weights.value=f,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-i;const v=this._sizeLods[s],T=3*v*(s>x-qo?s-x+qo:0),A=4*(this._cubeSize-v);el(e,T,A,3*v,2*v),l.setRenderTarget(e),l.render(h,$c)}}function mw(n){const t=[],e=[],i=[];let s=n;const o=n-qo+1+sf.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>n-qo?l=sf[r-n+qo-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,m=3,_=2,f=1,w=new Float32Array(m*g*p),x=new Float32Array(_*g*p),v=new Float32Array(f*g*p);for(let A=0;A<p;A++){const E=A%3*2/3-1,C=A>2?0:-1,M=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];w.set(M,m*g*A),x.set(u,_*g*A);const y=[A,A,A,A,A,A];v.set(y,f*g*A)}const T=new _n;T.setAttribute("position",new Ri(w,m)),T.setAttribute("uv",new Ri(x,_)),T.setAttribute("faceIndex",new Ri(v,f)),t.push(T),s>qo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function lf(n,t,e){const i=new uo(n,t,e);return i.texture.mapping=ac,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function el(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function gw(n,t,e){const i=new Float32Array(Qs),s=new O(0,1,0);return new Fs({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function cf(){return new Fs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function df(){return new Fs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Xh(){return`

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
	`}function _w(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===bd||l===Sd,d=l===mr||l===gr;if(c||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new af(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&s(p)?(e===null&&(e=new af(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function vw(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Qr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function xw(n,t,e,i){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const m=u.morphAttributes[g];for(let _=0,f=m.length;_<f;_++)t.remove(m[_])}u.removeEventListener("dispose",r),delete s[u.id];const p=o.get(u);p&&(t.remove(p),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const g in u)t.update(u[g],n.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const m=p[g];for(let _=0,f=m.length;_<f;_++)t.update(m[_],n.ARRAY_BUFFER)}}function c(h){const u=[],p=h.index,g=h.attributes.position;let m=0;if(p!==null){const w=p.array;m=p.version;for(let x=0,v=w.length;x<v;x+=3){const T=w[x+0],A=w[x+1],E=w[x+2];u.push(T,A,A,E,E,T)}}else if(g!==void 0){const w=g.array;m=g.version;for(let x=0,v=w.length/3-1;x<v;x+=3){const T=x+0,A=x+1,E=x+2;u.push(T,A,A,E,E,T)}}else return;const _=new(rm(u)?hm:dm)(u,1);_.version=m;const f=o.get(h);f&&t.remove(f),o.set(h,_)}function d(h){const u=o.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function ww(n,t,e){let i;function s(u){i=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,p){n.drawElements(i,p,o,u*r),e.update(p,i,1)}function c(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,u*r,g),e.update(p,i,g))}function d(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,u,0,g);let _=0;for(let f=0;f<g;f++)_+=p[f];e.update(_,i,1)}function h(u,p,g,m){if(g===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let f=0;f<u.length;f++)c(u[f]/r,p[f],m[f]);else{_.multiDrawElementsInstancedWEBGL(i,p,0,o,u,0,m,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*m[w];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function yw(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Mw(n,t,e){const i=new WeakMap,s=new tn;function o(r,a,l){const c=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let M=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),g===!0&&(x=2),m===!0&&(x=3);let v=a.attributes.position.count*x,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const A=new Float32Array(v*T*4*h),E=new lm(A,v,T,h);E.type=Oi,E.needsUpdate=!0;const C=x*4;for(let y=0;y<h;y++){const b=_[y],P=f[y],U=w[y],k=v*T*4*y;for(let L=0;L<b.count;L++){const B=L*C;p===!0&&(s.fromBufferAttribute(b,L),A[k+B+0]=s.x,A[k+B+1]=s.y,A[k+B+2]=s.z,A[k+B+3]=0),g===!0&&(s.fromBufferAttribute(P,L),A[k+B+4]=s.x,A[k+B+5]=s.y,A[k+B+6]=s.z,A[k+B+7]=0),m===!0&&(s.fromBufferAttribute(U,L),A[k+B+8]=s.x,A[k+B+9]=s.y,A[k+B+10]=s.z,A[k+B+11]=U.itemSize===4?s.w:1)}}u={count:h,texture:E,size:new yt(v,T)},i.set(a,u),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function bw(n,t,e,i){let s=new WeakMap;function o(l){const c=i.render.frame,d=l.geometry,h=t.get(l,d);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class _m extends Cn{constructor(t,e,i,s,o,r,a,l,c,d=nr){if(d!==nr&&d!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===nr&&(i=ho),i===void 0&&d===vr&&(i=_r),super(null,s,o,r,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Zn,this.minFilter=l!==void 0?l:Zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const vm=new Cn,hf=new _m(1,1),xm=new lm,wm=new c_,ym=new pm,uf=[],ff=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function Pr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=uf[s];if(o===void 0&&(o=new Float32Array(s),uf[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function hn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function un(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function cc(n,t){let e=ff[t];e===void 0&&(e=new Int32Array(t),ff[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Sw(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ew(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2fv(this.addr,t),un(e,t)}}function Tw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;n.uniform3fv(this.addr,t),un(e,t)}}function Aw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4fv(this.addr,t),un(e,t)}}function Rw(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;gf.set(i),n.uniformMatrix2fv(this.addr,!1,gf),un(e,i)}}function Cw(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;mf.set(i),n.uniformMatrix3fv(this.addr,!1,mf),un(e,i)}}function Iw(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;pf.set(i),n.uniformMatrix4fv(this.addr,!1,pf),un(e,i)}}function Lw(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Pw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2iv(this.addr,t),un(e,t)}}function Dw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3iv(this.addr,t),un(e,t)}}function Uw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4iv(this.addr,t),un(e,t)}}function kw(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Nw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2uiv(this.addr,t),un(e,t)}}function Ow(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3uiv(this.addr,t),un(e,t)}}function Fw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4uiv(this.addr,t),un(e,t)}}function Bw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(hf.compareFunction=om,o=hf):o=vm,e.setTexture2D(t||o,s)}function zw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wm,s)}function $w(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ym,s)}function Hw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||xm,s)}function Gw(n){switch(n){case 5126:return Sw;case 35664:return Ew;case 35665:return Tw;case 35666:return Aw;case 35674:return Rw;case 35675:return Cw;case 35676:return Iw;case 5124:case 35670:return Lw;case 35667:case 35671:return Pw;case 35668:case 35672:return Dw;case 35669:case 35673:return Uw;case 5125:return kw;case 36294:return Nw;case 36295:return Ow;case 36296:return Fw;case 35678:case 36198:case 36298:case 36306:case 35682:return Bw;case 35679:case 36299:case 36307:return zw;case 35680:case 36300:case 36308:case 36293:return $w;case 36289:case 36303:case 36311:case 36292:return Hw}}function Vw(n,t){n.uniform1fv(this.addr,t)}function Ww(n,t){const e=Pr(t,this.size,2);n.uniform2fv(this.addr,e)}function Xw(n,t){const e=Pr(t,this.size,3);n.uniform3fv(this.addr,e)}function qw(n,t){const e=Pr(t,this.size,4);n.uniform4fv(this.addr,e)}function Yw(n,t){const e=Pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jw(n,t){const e=Pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Zw(n,t){const e=Pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Kw(n,t){n.uniform1iv(this.addr,t)}function Jw(n,t){n.uniform2iv(this.addr,t)}function Qw(n,t){n.uniform3iv(this.addr,t)}function ty(n,t){n.uniform4iv(this.addr,t)}function ey(n,t){n.uniform1uiv(this.addr,t)}function ny(n,t){n.uniform2uiv(this.addr,t)}function iy(n,t){n.uniform3uiv(this.addr,t)}function sy(n,t){n.uniform4uiv(this.addr,t)}function oy(n,t,e){const i=this.cache,s=t.length,o=cc(e,s);hn(i,o)||(n.uniform1iv(this.addr,o),un(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||vm,o[r])}function ry(n,t,e){const i=this.cache,s=t.length,o=cc(e,s);hn(i,o)||(n.uniform1iv(this.addr,o),un(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||wm,o[r])}function ay(n,t,e){const i=this.cache,s=t.length,o=cc(e,s);hn(i,o)||(n.uniform1iv(this.addr,o),un(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||ym,o[r])}function ly(n,t,e){const i=this.cache,s=t.length,o=cc(e,s);hn(i,o)||(n.uniform1iv(this.addr,o),un(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||xm,o[r])}function cy(n){switch(n){case 5126:return Vw;case 35664:return Ww;case 35665:return Xw;case 35666:return qw;case 35674:return Yw;case 35675:return jw;case 35676:return Zw;case 5124:case 35670:return Kw;case 35667:case 35671:return Jw;case 35668:case 35672:return Qw;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return ly}}class dy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Gw(e.type)}}class hy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cy(e.type)}}class uy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const Xc=/(\w+)(\])?(\[|\.)?/g;function _f(n,t){n.seq.push(t),n.map[t.id]=t}function fy(n,t,e){const i=n.name,s=i.length;for(Xc.lastIndex=0;;){const o=Xc.exec(i),r=Xc.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){_f(e,c===void 0?new dy(a,n,t):new hy(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new uy(a),_f(e,h)),e=h}}}class El{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);fy(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function vf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const py=37297;let my=0;function gy(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const xf=new ve;function _y(n){Pe._getMatrix(xf,Pe.workingColorSpace,n);const t=`mat3( ${xf.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(n)){case lc:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function wf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+gy(n.getShaderSource(t),r)}else return s}function vy(n,t){const e=_y(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xy(n,t){let e;switch(t){case N0:e="Linear";break;case O0:e="Reinhard";break;case F0:e="Cineon";break;case qp:e="ACESFilmic";break;case z0:e="AgX";break;case $0:e="Neutral";break;case B0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const nl=new O;function wy(){Pe.getLuminanceCoefficients(nl);const n=nl.x.toFixed(4),t=nl.y.toFixed(4),e=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function My(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function by(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function ta(n){return n!==""}function yf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qd(n){return n.replace(Sy,Ty)}const Ey=new Map;function Ty(n,t){let e=xe[t];if(e===void 0){const i=Ey.get(t);if(i!==void 0)e=xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qd(e)}const Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace(Ay,Ry)}function Ry(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Sf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Cy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ts&&(t="SHADOWMAP_TYPE_VSM"),t}function Iy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case mr:case gr:t="ENVMAP_TYPE_CUBE";break;case ac:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ly(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case gr:t="ENVMAP_MODE_REFRACTION";break}return t}function Py(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xp:t="ENVMAP_BLENDING_MULTIPLY";break;case U0:t="ENVMAP_BLENDING_MIX";break;case k0:t="ENVMAP_BLENDING_ADD";break}return t}function Dy(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Uy(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Cy(e),c=Iy(e),d=Ly(e),h=Py(e),u=Dy(e),p=yy(e),g=My(o),m=s.createProgram();let _,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ta).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ta).join(`
`),f.length>0&&(f+=`
`)):(_=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),f=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ls?"#define TONE_MAPPING":"",e.toneMapping!==Ls?xe.tonemapping_pars_fragment:"",e.toneMapping!==Ls?xy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,vy("linearToOutputTexel",e.outputColorSpace),wy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),r=Qd(r),r=yf(r,e),r=Mf(r,e),a=Qd(a),a=yf(a,e),a=Mf(a,e),r=bf(r),a=bf(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=w+_+r,v=w+f+a,T=vf(s,s.VERTEX_SHADER,x),A=vf(s,s.FRAGMENT_SHADER,v);s.attachShader(m,T),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(b){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(T).trim(),k=s.getShaderInfoLog(A).trim();let L=!0,B=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,T,A);else{const Y=wf(s,T,"vertex"),W=wf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+Y+`
`+W)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||k==="")&&(B=!1);B&&(b.diagnostics={runnable:L,programLog:P,vertexShader:{log:U,prefix:_},fragmentShader:{log:k,prefix:f}})}s.deleteShader(T),s.deleteShader(A),C=new El(s,m),M=by(s,m)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(m,py)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=my++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=A,this}let ky=0;class Ny{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Oy(t),e.set(t,i)),i}}class Oy{constructor(t){this.id=ky++,this.code=t,this.usedTimes=0}}function Fy(n,t,e,i,s,o,r){const a=new Vh,l=new Ny,c=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return c.add(M),M===0?"uv":`uv${M}`}function _(M,y,b,P,U){const k=P.fog,L=U.geometry,B=M.isMeshStandardMaterial?P.environment:null,Y=(M.isMeshStandardMaterial?e:t).get(M.envMap||B),W=Y&&Y.mapping===ac?Y.image.height:null,tt=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const bt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Ct=bt!==void 0?bt.length:0;let dt=0;L.morphAttributes.position!==void 0&&(dt=1),L.morphAttributes.normal!==void 0&&(dt=2),L.morphAttributes.color!==void 0&&(dt=3);let Pt,G,it,Mt;if(tt){const gt=Di[tt];Pt=gt.vertexShader,G=gt.fragmentShader}else Pt=M.vertexShader,G=M.fragmentShader,l.update(M),it=l.getVertexShaderID(M),Mt=l.getFragmentShaderID(M);const ht=n.getRenderTarget(),Yt=n.state.buffers.depth.getReversed(),It=U.isInstancedMesh===!0,Jt=U.isBatchedMesh===!0,fe=!!M.map,j=!!M.matcap,ct=!!Y,D=!!M.aoMap,Ft=!!M.lightMap,at=!!M.bumpMap,Gt=!!M.normalMap,St=!!M.displacementMap,Zt=!!M.emissiveMap,Nt=!!M.metalnessMap,I=!!M.roughnessMap,R=M.anisotropy>0,H=M.clearcoat>0,et=M.dispersion>0,ut=M.iridescence>0,nt=M.sheen>0,jt=M.transmission>0,Dt=R&&!!M.anisotropyMap,Vt=H&&!!M.clearcoatMap,ye=H&&!!M.clearcoatNormalMap,xt=H&&!!M.clearcoatRoughnessMap,$t=ut&&!!M.iridescenceMap,ie=ut&&!!M.iridescenceThicknessMap,ne=nt&&!!M.sheenColorMap,Ot=nt&&!!M.sheenRoughnessMap,Se=!!M.specularMap,pe=!!M.specularColorMap,ke=!!M.specularIntensityMap,$=jt&&!!M.transmissionMap,Ut=jt&&!!M.thicknessMap,J=!!M.gradientMap,ot=!!M.alphaMap,Ht=M.alphaTest>0,Bt=!!M.alphaHash,ue=!!M.extensions;let Be=Ls;M.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Be=n.toneMapping);const q={shaderID:tt,shaderType:M.type,shaderName:M.name,vertexShader:Pt,fragmentShader:G,defines:M.defines,customVertexShaderID:it,customFragmentShaderID:Mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Jt,batchingColor:Jt&&U._colorsTexture!==null,instancing:It,instancingColor:It&&U.instanceColor!==null,instancingMorph:It&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ir,alphaToCoverage:!!M.alphaToCoverage,map:fe,matcap:j,envMap:ct,envMapMode:ct&&Y.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:Ft,bumpMap:at,normalMap:Gt,displacementMap:u&&St,emissiveMap:Zt,normalMapObjectSpace:Gt&&M.normalMapType===W0,normalMapTangentSpace:Gt&&M.normalMapType===sm,metalnessMap:Nt,roughnessMap:I,anisotropy:R,anisotropyMap:Dt,clearcoat:H,clearcoatMap:Vt,clearcoatNormalMap:ye,clearcoatRoughnessMap:xt,dispersion:et,iridescence:ut,iridescenceMap:$t,iridescenceThicknessMap:ie,sheen:nt,sheenColorMap:ne,sheenRoughnessMap:Ot,specularMap:Se,specularColorMap:pe,specularIntensityMap:ke,transmission:jt,transmissionMap:$,thicknessMap:Ut,gradientMap:J,opaque:M.transparent===!1&&M.blending===er&&M.alphaToCoverage===!1,alphaMap:ot,alphaTest:Ht,alphaHash:Bt,combine:M.combine,mapUv:fe&&m(M.map.channel),aoMapUv:D&&m(M.aoMap.channel),lightMapUv:Ft&&m(M.lightMap.channel),bumpMapUv:at&&m(M.bumpMap.channel),normalMapUv:Gt&&m(M.normalMap.channel),displacementMapUv:St&&m(M.displacementMap.channel),emissiveMapUv:Zt&&m(M.emissiveMap.channel),metalnessMapUv:Nt&&m(M.metalnessMap.channel),roughnessMapUv:I&&m(M.roughnessMap.channel),anisotropyMapUv:Dt&&m(M.anisotropyMap.channel),clearcoatMapUv:Vt&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:ye&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&m(M.sheenRoughnessMap.channel),specularMapUv:Se&&m(M.specularMap.channel),specularColorMapUv:pe&&m(M.specularColorMap.channel),specularIntensityMapUv:ke&&m(M.specularIntensityMap.channel),transmissionMapUv:$&&m(M.transmissionMap.channel),thicknessMapUv:Ut&&m(M.thicknessMap.channel),alphaMapUv:ot&&m(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Gt||R),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(fe||ot),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Yt,skinning:U.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:dt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Be,decodeVideoTexture:fe&&M.map.isVideoTexture===!0&&Pe.getTransfer(M.map.colorSpace)===Ne,decodeVideoTextureEmissive:Zt&&M.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(M.emissiveMap.colorSpace)===Ne,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===wn,flipSided:M.side===kn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ue&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&M.extensions.multiDraw===!0||Jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return q.vertexUv1s=c.has(1),q.vertexUv2s=c.has(2),q.vertexUv3s=c.has(3),c.clear(),q}function f(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const b in M.defines)y.push(b),y.push(M.defines[b]);return M.isRawShaderMaterial===!1&&(w(y,M),x(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const y=g[M.type];let b;if(y){const P=Di[y];b=y_.clone(P.uniforms)}else b=M.uniforms;return b}function T(M,y){let b;for(let P=0,U=d.length;P<U;P++){const k=d[P];if(k.cacheKey===y){b=k,++b.usedTimes;break}}return b===void 0&&(b=new Uy(n,y,M,o),d.push(b)),b}function A(M){if(--M.usedTimes===0){const y=d.indexOf(M);d[y]=d[d.length-1],d.pop(),M.destroy()}}function E(M){l.remove(M)}function C(){l.dispose()}return{getParameters:_,getProgramCacheKey:f,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:E,programs:d,dispose:C}}function By(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function zy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ef(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Tf(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(h,u,p,g,m,_){let f=n[t];return f===void 0?(f={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:m,group:_},n[t]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=m,f.group=_),t++,f}function a(h,u,p,g,m,_){const f=r(h,u,p,g,m,_);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(h,u,p,g,m,_){const f=r(h,u,p,g,m,_);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(h,u){e.length>1&&e.sort(h||zy),i.length>1&&i.sort(u||Ef),s.length>1&&s.sort(u||Ef)}function d(){for(let h=t,u=n.length;h<u;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:d,sort:c}}function $y(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Tf,n.set(i,[r])):s>=o.length?(r=new Tf,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Hy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new le};break;case"SpotLight":e={position:new O,direction:new O,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Gy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Vy=0;function Wy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Xy(n){const t=new Hy,e=Gy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const s=new O,o=new de,r=new de;function a(c){let d=0,h=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,m=0,_=0,f=0,w=0,x=0,v=0,T=0,A=0,E=0;c.sort(Wy);for(let M=0,y=c.length;M<y;M++){const b=c[M],P=b.color,U=b.intensity,k=b.distance,L=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)d+=P.r*U,h+=P.g*U,u+=P.b*U;else if(b.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(b.sh.coefficients[B],U);E++}else if(b.isDirectionalLight){const B=t.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const Y=b.shadow,W=e.get(b);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=L,i.directionalShadowMatrix[p]=b.shadow.matrix,w++}i.directional[p]=B,p++}else if(b.isSpotLight){const B=t.get(b);B.position.setFromMatrixPosition(b.matrixWorld),B.color.copy(P).multiplyScalar(U),B.distance=k,B.coneCos=Math.cos(b.angle),B.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),B.decay=b.decay,i.spot[m]=B;const Y=b.shadow;if(b.map&&(i.spotLightMap[T]=b.map,T++,Y.updateMatrices(b),b.castShadow&&A++),i.spotLightMatrix[m]=Y.matrix,b.castShadow){const W=e.get(b);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,i.spotShadow[m]=W,i.spotShadowMap[m]=L,v++}m++}else if(b.isRectAreaLight){const B=t.get(b);B.color.copy(P).multiplyScalar(U),B.halfWidth.set(b.width*.5,0,0),B.halfHeight.set(0,b.height*.5,0),i.rectArea[_]=B,_++}else if(b.isPointLight){const B=t.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),B.distance=b.distance,B.decay=b.decay,b.castShadow){const Y=b.shadow,W=e.get(b);W.shadowIntensity=Y.intensity,W.shadowBias=Y.bias,W.shadowNormalBias=Y.normalBias,W.shadowRadius=Y.radius,W.shadowMapSize=Y.mapSize,W.shadowCameraNear=Y.camera.near,W.shadowCameraFar=Y.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=b.shadow.matrix,x++}i.point[g]=B,g++}else if(b.isHemisphereLight){const B=t.get(b);B.skyColor.copy(b.color).multiplyScalar(U),B.groundColor.copy(b.groundColor).multiplyScalar(U),i.hemi[f]=B,f++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==m||C.rectAreaLength!==_||C.hemiLength!==f||C.numDirectionalShadows!==w||C.numPointShadows!==x||C.numSpotShadows!==v||C.numSpotMaps!==T||C.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=m,i.rectArea.length=_,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,C.directionalLength=p,C.pointLength=g,C.spotLength=m,C.rectAreaLength=_,C.hemiLength=f,C.numDirectionalShadows=w,C.numPointShadows=x,C.numSpotShadows=v,C.numSpotMaps=T,C.numLightProbes=E,i.version=Vy++)}function l(c,d){let h=0,u=0,p=0,g=0,m=0;const _=d.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){const x=c[f];if(x.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),h++}else if(x.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),p++}else if(x.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(_),r.identity(),o.copy(x.matrixWorld),o.premultiply(_),r.extractRotation(o),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(_),u++}else if(x.isHemisphereLight){const v=i.hemi[m];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:i}}function Af(n){const t=new Xy(n),e=[],i=[];function s(d){c.camera=d,e.length=0,i.length=0}function o(d){e.push(d)}function r(d){i.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function qy(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Af(n),t.set(s,[a])):o>=r.length?(a=new Af(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class Yy extends Ia{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=G0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jy extends Ia{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ky=`uniform sampler2D shadow_pass;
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
}`;function Jy(n,t,e){let i=new Wh;const s=new yt,o=new yt,r=new tn,a=new Yy({depthPacking:V0}),l=new jy,c={},d=e.maxTextureSize,h={[hs]:kn,[kn]:hs,[wn]:wn},u=new Fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Zy,fragmentShader:Ky}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new _n;g.setAttribute("position",new Ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new qt(g,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vp;let f=this.type;this.render=function(A,E,C){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;const M=n.getRenderTarget(),y=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Is),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const U=f!==ts&&this.type===ts,k=f===ts&&this.type!==ts;for(let L=0,B=A.length;L<B;L++){const Y=A[L],W=Y.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const tt=W.getFrameExtents();if(s.multiply(tt),o.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/tt.x),s.x=o.x*tt.x,W.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/tt.y),s.y=o.y*tt.y,W.mapSize.y=o.y)),W.map===null||U===!0||k===!0){const Ct=this.type!==ts?{minFilter:Zn,magFilter:Zn}:{};W.map!==null&&W.map.dispose(),W.map=new uo(s.x,s.y,Ct),W.map.texture.name=Y.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const bt=W.getViewportCount();for(let Ct=0;Ct<bt;Ct++){const dt=W.getViewport(Ct);r.set(o.x*dt.x,o.y*dt.y,o.x*dt.z,o.y*dt.w),P.viewport(r),W.updateMatrices(Y,Ct),i=W.getFrustum(),v(E,C,W.camera,Y,this.type)}W.isPointLightShadow!==!0&&this.type===ts&&w(W,C),W.needsUpdate=!1}f=this.type,_.needsUpdate=!1,n.setRenderTarget(M,y,b)};function w(A,E){const C=t.update(m);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new uo(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(E,null,C,u,m,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(E,null,C,p,m,null)}function x(A,E,C,M){let y=null;const b=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)y=b;else if(y=C.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const P=y.uuid,U=E.uuid;let k=c[P];k===void 0&&(k={},c[P]=k);let L=k[U];L===void 0&&(L=y.clone(),k[U]=L,E.addEventListener("dispose",T)),y=L}if(y.visible=E.visible,y.wireframe=E.wireframe,M===ts?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:h[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const P=n.properties.get(y);P.light=C}return y}function v(A,E,C,M,y){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===ts)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const U=t.update(A),k=A.material;if(Array.isArray(k)){const L=U.groups;for(let B=0,Y=L.length;B<Y;B++){const W=L[B],tt=k[W.materialIndex];if(tt&&tt.visible){const bt=x(A,tt,M,y);A.onBeforeShadow(n,A,E,C,U,bt,W),n.renderBufferDirect(C,null,U,bt,A,W),A.onAfterShadow(n,A,E,C,U,bt,W)}}}else if(k.visible){const L=x(A,k,M,y);A.onBeforeShadow(n,A,E,C,U,L,null),n.renderBufferDirect(C,null,U,L,A,null),A.onAfterShadow(n,A,E,C,U,L,null)}}const P=A.children;for(let U=0,k=P.length;U<k;U++)v(P[U],E,C,M,y)}function T(A){A.target.removeEventListener("dispose",T);for(const C in c){const M=c[C],y=A.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const Qy={[gd]:_d,[vd]:yd,[xd]:Md,[pr]:wd,[_d]:gd,[yd]:vd,[Md]:xd,[wd]:pr};function tM(n,t){function e(){let $=!1;const Ut=new tn;let J=null;const ot=new tn(0,0,0,0);return{setMask:function(Ht){J!==Ht&&!$&&(n.colorMask(Ht,Ht,Ht,Ht),J=Ht)},setLocked:function(Ht){$=Ht},setClear:function(Ht,Bt,ue,Be,q){q===!0&&(Ht*=Be,Bt*=Be,ue*=Be),Ut.set(Ht,Bt,ue,Be),ot.equals(Ut)===!1&&(n.clearColor(Ht,Bt,ue,Be),ot.copy(Ut))},reset:function(){$=!1,J=null,ot.set(-1,0,0,0)}}}function i(){let $=!1,Ut=!1,J=null,ot=null,Ht=null;return{setReversed:function(Bt){if(Ut!==Bt){const ue=t.get("EXT_clip_control");Ut?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);const Be=Ht;Ht=null,this.setClear(Be)}Ut=Bt},getReversed:function(){return Ut},setTest:function(Bt){Bt?ht(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(Bt){J!==Bt&&!$&&(n.depthMask(Bt),J=Bt)},setFunc:function(Bt){if(Ut&&(Bt=Qy[Bt]),ot!==Bt){switch(Bt){case gd:n.depthFunc(n.NEVER);break;case _d:n.depthFunc(n.ALWAYS);break;case vd:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case xd:n.depthFunc(n.EQUAL);break;case wd:n.depthFunc(n.GEQUAL);break;case yd:n.depthFunc(n.GREATER);break;case Md:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=Bt}},setLocked:function(Bt){$=Bt},setClear:function(Bt){Ht!==Bt&&(Ut&&(Bt=1-Bt),n.clearDepth(Bt),Ht=Bt)},reset:function(){$=!1,J=null,ot=null,Ht=null,Ut=!1}}}function s(){let $=!1,Ut=null,J=null,ot=null,Ht=null,Bt=null,ue=null,Be=null,q=null;return{setTest:function(gt){$||(gt?ht(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(gt){Ut!==gt&&!$&&(n.stencilMask(gt),Ut=gt)},setFunc:function(gt,vt,mt){(J!==gt||ot!==vt||Ht!==mt)&&(n.stencilFunc(gt,vt,mt),J=gt,ot=vt,Ht=mt)},setOp:function(gt,vt,mt){(Bt!==gt||ue!==vt||Be!==mt)&&(n.stencilOp(gt,vt,mt),Bt=gt,ue=vt,Be=mt)},setLocked:function(gt){$=gt},setClear:function(gt){q!==gt&&(n.clearStencil(gt),q=gt)},reset:function(){$=!1,Ut=null,J=null,ot=null,Ht=null,Bt=null,ue=null,Be=null,q=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,p=[],g=null,m=!1,_=null,f=null,w=null,x=null,v=null,T=null,A=null,E=new le(0,0,0),C=0,M=!1,y=null,b=null,P=null,U=null,k=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Y=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=Y>=1):W.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=Y>=2);let tt=null,bt={};const Ct=n.getParameter(n.SCISSOR_BOX),dt=n.getParameter(n.VIEWPORT),Pt=new tn().fromArray(Ct),G=new tn().fromArray(dt);function it($,Ut,J,ot){const Ht=new Uint8Array(4),Bt=n.createTexture();n.bindTexture($,Bt),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<J;ue++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Ut,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,Ht):n.texImage2D(Ut+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ht);return Bt}const Mt={};Mt[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),Mt[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Mt[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ht(n.DEPTH_TEST),r.setFunc(pr),at(!1),Gt(Lu),ht(n.CULL_FACE),D(Is);function ht($){d[$]!==!0&&(n.enable($),d[$]=!0)}function Yt($){d[$]!==!1&&(n.disable($),d[$]=!1)}function It($,Ut){return h[$]!==Ut?(n.bindFramebuffer($,Ut),h[$]=Ut,$===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ut),$===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Jt($,Ut){let J=p,ot=!1;if($){J=u.get(Ut),J===void 0&&(J=[],u.set(Ut,J));const Ht=$.textures;if(J.length!==Ht.length||J[0]!==n.COLOR_ATTACHMENT0){for(let Bt=0,ue=Ht.length;Bt<ue;Bt++)J[Bt]=n.COLOR_ATTACHMENT0+Bt;J.length=Ht.length,ot=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ot=!0);ot&&n.drawBuffers(J)}function fe($){return g!==$?(n.useProgram($),g=$,!0):!1}const j={[Js]:n.FUNC_ADD,[_0]:n.FUNC_SUBTRACT,[v0]:n.FUNC_REVERSE_SUBTRACT};j[x0]=n.MIN,j[w0]=n.MAX;const ct={[y0]:n.ZERO,[M0]:n.ONE,[b0]:n.SRC_COLOR,[pd]:n.SRC_ALPHA,[C0]:n.SRC_ALPHA_SATURATE,[A0]:n.DST_COLOR,[E0]:n.DST_ALPHA,[S0]:n.ONE_MINUS_SRC_COLOR,[md]:n.ONE_MINUS_SRC_ALPHA,[R0]:n.ONE_MINUS_DST_COLOR,[T0]:n.ONE_MINUS_DST_ALPHA,[I0]:n.CONSTANT_COLOR,[L0]:n.ONE_MINUS_CONSTANT_COLOR,[P0]:n.CONSTANT_ALPHA,[D0]:n.ONE_MINUS_CONSTANT_ALPHA};function D($,Ut,J,ot,Ht,Bt,ue,Be,q,gt){if($===Is){m===!0&&(Yt(n.BLEND),m=!1);return}if(m===!1&&(ht(n.BLEND),m=!0),$!==g0){if($!==_||gt!==M){if((f!==Js||v!==Js)&&(n.blendEquation(n.FUNC_ADD),f=Js,v=Js),gt)switch($){case er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fd:n.blendFunc(n.ONE,n.ONE);break;case Pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Du:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fd:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Du:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}w=null,x=null,T=null,A=null,E.set(0,0,0),C=0,_=$,M=gt}return}Ht=Ht||Ut,Bt=Bt||J,ue=ue||ot,(Ut!==f||Ht!==v)&&(n.blendEquationSeparate(j[Ut],j[Ht]),f=Ut,v=Ht),(J!==w||ot!==x||Bt!==T||ue!==A)&&(n.blendFuncSeparate(ct[J],ct[ot],ct[Bt],ct[ue]),w=J,x=ot,T=Bt,A=ue),(Be.equals(E)===!1||q!==C)&&(n.blendColor(Be.r,Be.g,Be.b,q),E.copy(Be),C=q),_=$,M=!1}function Ft($,Ut){$.side===wn?Yt(n.CULL_FACE):ht(n.CULL_FACE);let J=$.side===kn;Ut&&(J=!J),at(J),$.blending===er&&$.transparent===!1?D(Is):D($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),r.setFunc($.depthFunc),r.setTest($.depthTest),r.setMask($.depthWrite),o.setMask($.colorWrite);const ot=$.stencilWrite;a.setTest(ot),ot&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Zt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function at($){y!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),y=$)}function Gt($){$!==p0?(ht(n.CULL_FACE),$!==b&&($===Lu?n.cullFace(n.BACK):$===m0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),b=$}function St($){$!==P&&(B&&n.lineWidth($),P=$)}function Zt($,Ut,J){$?(ht(n.POLYGON_OFFSET_FILL),(U!==Ut||k!==J)&&(n.polygonOffset(Ut,J),U=Ut,k=J)):Yt(n.POLYGON_OFFSET_FILL)}function Nt($){$?ht(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function I($){$===void 0&&($=n.TEXTURE0+L-1),tt!==$&&(n.activeTexture($),tt=$)}function R($,Ut,J){J===void 0&&(tt===null?J=n.TEXTURE0+L-1:J=tt);let ot=bt[J];ot===void 0&&(ot={type:void 0,texture:void 0},bt[J]=ot),(ot.type!==$||ot.texture!==Ut)&&(tt!==J&&(n.activeTexture(J),tt=J),n.bindTexture($,Ut||Mt[$]),ot.type=$,ot.texture=Ut)}function H(){const $=bt[tt];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function et(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ut(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function nt(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function jt(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Vt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ye(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function xt(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function $t(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ie(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ne($){Pt.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Pt.copy($))}function Ot($){G.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),G.copy($))}function Se($,Ut){let J=c.get(Ut);J===void 0&&(J=new WeakMap,c.set(Ut,J));let ot=J.get($);ot===void 0&&(ot=n.getUniformBlockIndex(Ut,$.name),J.set($,ot))}function pe($,Ut){const ot=c.get(Ut).get($);l.get(Ut)!==ot&&(n.uniformBlockBinding(Ut,ot,$.__bindingPointIndex),l.set(Ut,ot))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},tt=null,bt={},h={},u=new WeakMap,p=[],g=null,m=!1,_=null,f=null,w=null,x=null,v=null,T=null,A=null,E=new le(0,0,0),C=0,M=!1,y=null,b=null,P=null,U=null,k=null,Pt.set(0,0,n.canvas.width,n.canvas.height),G.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ht,disable:Yt,bindFramebuffer:It,drawBuffers:Jt,useProgram:fe,setBlending:D,setMaterial:Ft,setFlipSided:at,setCullFace:Gt,setLineWidth:St,setPolygonOffset:Zt,setScissorTest:Nt,activeTexture:I,bindTexture:R,unbindTexture:H,compressedTexImage2D:et,compressedTexImage3D:ut,texImage2D:$t,texImage3D:ie,updateUBOMapping:Se,uniformBlockBinding:pe,texStorage2D:ye,texStorage3D:xt,texSubImage2D:nt,texSubImage3D:jt,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Vt,scissor:ne,viewport:Ot,reset:ke}}function Rf(n,t,e,i){const s=eM(i);switch(e){case Jp:return n*t;case tm:return n*t;case em:return n*t*2;case Bh:return n*t/s.components*s.byteLength;case zh:return n*t/s.components*s.byteLength;case nm:return n*t*2/s.components*s.byteLength;case $h:return n*t*2/s.components*s.byteLength;case Qp:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case Hh:return n*t*4/s.components*s.byteLength;case xl:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yl:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ad:case Cd:return Math.max(n,16)*Math.max(t,8)/4;case Td:case Rd:return Math.max(n,8)*Math.max(t,8)/2;case Id:case Ld:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ud:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kd:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Nd:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Od:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fd:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Bd:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case zd:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case $d:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Hd:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Gd:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vd:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Wd:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Xd:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case bl:case qd:case Yd:return Math.ceil(n/4)*Math.ceil(t/4)*16;case im:case jd:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zd:case Kd:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eM(n){switch(n){case us:case jp:return{byteLength:1,components:1};case pa:case Zp:case Ra:return{byteLength:2,components:1};case Oh:case Fh:return{byteLength:2,components:4};case ho:case Nh:case Oi:return{byteLength:4,components:1};case Kp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function nM(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,d=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return p?new OffscreenCanvas(I,R):Ol("canvas")}function m(I,R,H){let et=1;const ut=Nt(I);if((ut.width>H||ut.height>H)&&(et=H/Math.max(ut.width,ut.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const nt=Math.floor(et*ut.width),jt=Math.floor(et*ut.height);h===void 0&&(h=g(nt,jt));const Dt=R?g(nt,jt):h;return Dt.width=nt,Dt.height=jt,Dt.getContext("2d").drawImage(I,0,0,nt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+nt+"x"+jt+")."),Dt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),I;return I}function _(I){return I.generateMipmaps}function f(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(I,R,H,et,ut=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let nt=R;if(R===n.RED&&(H===n.FLOAT&&(nt=n.R32F),H===n.HALF_FLOAT&&(nt=n.R16F),H===n.UNSIGNED_BYTE&&(nt=n.R8)),R===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(nt=n.R8UI),H===n.UNSIGNED_SHORT&&(nt=n.R16UI),H===n.UNSIGNED_INT&&(nt=n.R32UI),H===n.BYTE&&(nt=n.R8I),H===n.SHORT&&(nt=n.R16I),H===n.INT&&(nt=n.R32I)),R===n.RG&&(H===n.FLOAT&&(nt=n.RG32F),H===n.HALF_FLOAT&&(nt=n.RG16F),H===n.UNSIGNED_BYTE&&(nt=n.RG8)),R===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(nt=n.RG8UI),H===n.UNSIGNED_SHORT&&(nt=n.RG16UI),H===n.UNSIGNED_INT&&(nt=n.RG32UI),H===n.BYTE&&(nt=n.RG8I),H===n.SHORT&&(nt=n.RG16I),H===n.INT&&(nt=n.RG32I)),R===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),H===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),H===n.UNSIGNED_INT&&(nt=n.RGB32UI),H===n.BYTE&&(nt=n.RGB8I),H===n.SHORT&&(nt=n.RGB16I),H===n.INT&&(nt=n.RGB32I)),R===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),H===n.UNSIGNED_INT&&(nt=n.RGBA32UI),H===n.BYTE&&(nt=n.RGBA8I),H===n.SHORT&&(nt=n.RGBA16I),H===n.INT&&(nt=n.RGBA32I)),R===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),R===n.RGBA){const jt=ut?lc:Pe.getTransfer(et);H===n.FLOAT&&(nt=n.RGBA32F),H===n.HALF_FLOAT&&(nt=n.RGBA16F),H===n.UNSIGNED_BYTE&&(nt=jt===Ne?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(I,R){let H;return I?R===null||R===ho||R===_r?H=n.DEPTH24_STENCIL8:R===Oi?H=n.DEPTH32F_STENCIL8:R===pa&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ho||R===_r?H=n.DEPTH_COMPONENT24:R===Oi?H=n.DEPTH_COMPONENT32F:R===pa&&(H=n.DEPTH_COMPONENT16),H}function T(I,R){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==Zn&&I.minFilter!==Ni?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function A(I){const R=I.target;R.removeEventListener("dispose",A),C(R),R.isVideoTexture&&d.delete(R)}function E(I){const R=I.target;R.removeEventListener("dispose",E),y(R)}function C(I){const R=i.get(I);if(R.__webglInit===void 0)return;const H=I.source,et=u.get(H);if(et){const ut=et[R.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&M(I),Object.keys(et).length===0&&u.delete(H)}i.remove(I)}function M(I){const R=i.get(I);n.deleteTexture(R.__webglTexture);const H=I.source,et=u.get(H);delete et[R.__cacheKey],r.memory.textures--}function y(I){const R=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(R.__webglFramebuffer[et]))for(let ut=0;ut<R.__webglFramebuffer[et].length;ut++)n.deleteFramebuffer(R.__webglFramebuffer[et][ut]);else n.deleteFramebuffer(R.__webglFramebuffer[et]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[et])}else{if(Array.isArray(R.__webglFramebuffer))for(let et=0;et<R.__webglFramebuffer.length;et++)n.deleteFramebuffer(R.__webglFramebuffer[et]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let et=0;et<R.__webglColorRenderbuffer.length;et++)R.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[et]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const H=I.textures;for(let et=0,ut=H.length;et<ut;et++){const nt=i.get(H[et]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),r.memory.textures--),i.remove(H[et])}i.remove(I)}let b=0;function P(){b=0}function U(){const I=b;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),b+=1,I}function k(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function L(I,R){const H=i.get(I);if(I.isVideoTexture&&St(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){const et=I.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(H,I,R);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+R)}function B(I,R){const H=i.get(I);if(I.version>0&&H.__version!==I.version){G(H,I,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+R)}function Y(I,R){const H=i.get(I);if(I.version>0&&H.__version!==I.version){G(H,I,R);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+R)}function W(I,R){const H=i.get(I);if(I.version>0&&H.__version!==I.version){it(H,I,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+R)}const tt={[ci]:n.REPEAT,[no]:n.CLAMP_TO_EDGE,[Ed]:n.MIRRORED_REPEAT},bt={[Zn]:n.NEAREST,[H0]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[Ni]:n.LINEAR,[xc]:n.LINEAR_MIPMAP_NEAREST,[io]:n.LINEAR_MIPMAP_LINEAR},Ct={[X0]:n.NEVER,[J0]:n.ALWAYS,[q0]:n.LESS,[om]:n.LEQUAL,[Y0]:n.EQUAL,[K0]:n.GEQUAL,[j0]:n.GREATER,[Z0]:n.NOTEQUAL};function dt(I,R){if(R.type===Oi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Ni||R.magFilter===xc||R.magFilter===Na||R.magFilter===io||R.minFilter===Ni||R.minFilter===xc||R.minFilter===Na||R.minFilter===io)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,tt[R.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,tt[R.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,tt[R.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,bt[R.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,bt[R.minFilter]),R.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ct[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Zn||R.minFilter!==Na&&R.minFilter!==io||R.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Pt(I,R){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",A));const et=R.source;let ut=u.get(et);ut===void 0&&(ut={},u.set(et,ut));const nt=k(R);if(nt!==I.__cacheKey){ut[nt]===void 0&&(ut[nt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,H=!0),ut[nt].usedTimes++;const jt=ut[I.__cacheKey];jt!==void 0&&(ut[I.__cacheKey].usedTimes--,jt.usedTimes===0&&M(R)),I.__cacheKey=nt,I.__webglTexture=ut[nt].texture}return H}function G(I,R,H){let et=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(et=n.TEXTURE_3D);const ut=Pt(I,R),nt=R.source;e.bindTexture(et,I.__webglTexture,n.TEXTURE0+H);const jt=i.get(nt);if(nt.version!==jt.__version||ut===!0){e.activeTexture(n.TEXTURE0+H);const Dt=Pe.getPrimaries(Pe.workingColorSpace),Vt=R.colorSpace===Ts?null:Pe.getPrimaries(R.colorSpace),ye=R.colorSpace===Ts||Dt===Vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let xt=m(R.image,!1,s.maxTextureSize);xt=Zt(R,xt);const $t=o.convert(R.format,R.colorSpace),ie=o.convert(R.type);let ne=x(R.internalFormat,$t,ie,R.colorSpace,R.isVideoTexture);dt(et,R);let Ot;const Se=R.mipmaps,pe=R.isVideoTexture!==!0,ke=jt.__version===void 0||ut===!0,$=nt.dataReady,Ut=T(R,xt);if(R.isDepthTexture)ne=v(R.format===vr,R.type),ke&&(pe?e.texStorage2D(n.TEXTURE_2D,1,ne,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,ne,xt.width,xt.height,0,$t,ie,null));else if(R.isDataTexture)if(Se.length>0){pe&&ke&&e.texStorage2D(n.TEXTURE_2D,Ut,ne,Se[0].width,Se[0].height);for(let J=0,ot=Se.length;J<ot;J++)Ot=Se[J],pe?$&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Ot.width,Ot.height,$t,ie,Ot.data):e.texImage2D(n.TEXTURE_2D,J,ne,Ot.width,Ot.height,0,$t,ie,Ot.data);R.generateMipmaps=!1}else pe?(ke&&e.texStorage2D(n.TEXTURE_2D,Ut,ne,xt.width,xt.height),$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt.width,xt.height,$t,ie,xt.data)):e.texImage2D(n.TEXTURE_2D,0,ne,xt.width,xt.height,0,$t,ie,xt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){pe&&ke&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,ne,Se[0].width,Se[0].height,xt.depth);for(let J=0,ot=Se.length;J<ot;J++)if(Ot=Se[J],R.format!==Si)if($t!==null)if(pe){if($)if(R.layerUpdates.size>0){const Ht=Rf(Ot.width,Ot.height,R.format,R.type);for(const Bt of R.layerUpdates){const ue=Ot.data.subarray(Bt*Ht/Ot.data.BYTES_PER_ELEMENT,(Bt+1)*Ht/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,Bt,Ot.width,Ot.height,1,$t,ue)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ot.width,Ot.height,xt.depth,$t,Ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,ne,Ot.width,Ot.height,xt.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?$&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Ot.width,Ot.height,xt.depth,$t,ie,Ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,ne,Ot.width,Ot.height,xt.depth,0,$t,ie,Ot.data)}else{pe&&ke&&e.texStorage2D(n.TEXTURE_2D,Ut,ne,Se[0].width,Se[0].height);for(let J=0,ot=Se.length;J<ot;J++)Ot=Se[J],R.format!==Si?$t!==null?pe?$&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Ot.width,Ot.height,$t,Ot.data):e.compressedTexImage2D(n.TEXTURE_2D,J,ne,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?$&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Ot.width,Ot.height,$t,ie,Ot.data):e.texImage2D(n.TEXTURE_2D,J,ne,Ot.width,Ot.height,0,$t,ie,Ot.data)}else if(R.isDataArrayTexture)if(pe){if(ke&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,ne,xt.width,xt.height,xt.depth),$)if(R.layerUpdates.size>0){const J=Rf(xt.width,xt.height,R.format,R.type);for(const ot of R.layerUpdates){const Ht=xt.data.subarray(ot*J/xt.data.BYTES_PER_ELEMENT,(ot+1)*J/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,xt.width,xt.height,1,$t,ie,Ht)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,$t,ie,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,xt.width,xt.height,xt.depth,0,$t,ie,xt.data);else if(R.isData3DTexture)pe?(ke&&e.texStorage3D(n.TEXTURE_3D,Ut,ne,xt.width,xt.height,xt.depth),$&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,$t,ie,xt.data)):e.texImage3D(n.TEXTURE_3D,0,ne,xt.width,xt.height,xt.depth,0,$t,ie,xt.data);else if(R.isFramebufferTexture){if(ke)if(pe)e.texStorage2D(n.TEXTURE_2D,Ut,ne,xt.width,xt.height);else{let J=xt.width,ot=xt.height;for(let Ht=0;Ht<Ut;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,ne,J,ot,0,$t,ie,null),J>>=1,ot>>=1}}else if(Se.length>0){if(pe&&ke){const J=Nt(Se[0]);e.texStorage2D(n.TEXTURE_2D,Ut,ne,J.width,J.height)}for(let J=0,ot=Se.length;J<ot;J++)Ot=Se[J],pe?$&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,$t,ie,Ot):e.texImage2D(n.TEXTURE_2D,J,ne,$t,ie,Ot);R.generateMipmaps=!1}else if(pe){if(ke){const J=Nt(xt);e.texStorage2D(n.TEXTURE_2D,Ut,ne,J.width,J.height)}$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$t,ie,xt)}else e.texImage2D(n.TEXTURE_2D,0,ne,$t,ie,xt);_(R)&&f(et),jt.__version=nt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function it(I,R,H){if(R.image.length!==6)return;const et=Pt(I,R),ut=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);const nt=i.get(ut);if(ut.version!==nt.__version||et===!0){e.activeTexture(n.TEXTURE0+H);const jt=Pe.getPrimaries(Pe.workingColorSpace),Dt=R.colorSpace===Ts?null:Pe.getPrimaries(R.colorSpace),Vt=R.colorSpace===Ts||jt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);const ye=R.isCompressedTexture||R.image[0].isCompressedTexture,xt=R.image[0]&&R.image[0].isDataTexture,$t=[];for(let ot=0;ot<6;ot++)!ye&&!xt?$t[ot]=m(R.image[ot],!0,s.maxCubemapSize):$t[ot]=xt?R.image[ot].image:R.image[ot],$t[ot]=Zt(R,$t[ot]);const ie=$t[0],ne=o.convert(R.format,R.colorSpace),Ot=o.convert(R.type),Se=x(R.internalFormat,ne,Ot,R.colorSpace),pe=R.isVideoTexture!==!0,ke=nt.__version===void 0||et===!0,$=ut.dataReady;let Ut=T(R,ie);dt(n.TEXTURE_CUBE_MAP,R);let J;if(ye){pe&&ke&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,Se,ie.width,ie.height);for(let ot=0;ot<6;ot++){J=$t[ot].mipmaps;for(let Ht=0;Ht<J.length;Ht++){const Bt=J[Ht];R.format!==Si?ne!==null?pe?$&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht,0,0,Bt.width,Bt.height,ne,Bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht,Se,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht,0,0,Bt.width,Bt.height,ne,Ot,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht,Se,Bt.width,Bt.height,0,ne,Ot,Bt.data)}}}else{if(J=R.mipmaps,pe&&ke){J.length>0&&Ut++;const ot=Nt($t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,Se,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(xt){pe?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,$t[ot].width,$t[ot].height,ne,Ot,$t[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Se,$t[ot].width,$t[ot].height,0,ne,Ot,$t[ot].data);for(let Ht=0;Ht<J.length;Ht++){const ue=J[Ht].image[ot].image;pe?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht+1,0,0,ue.width,ue.height,ne,Ot,ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht+1,Se,ue.width,ue.height,0,ne,Ot,ue.data)}}else{pe?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,ne,Ot,$t[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Se,ne,Ot,$t[ot]);for(let Ht=0;Ht<J.length;Ht++){const Bt=J[Ht];pe?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht+1,0,0,ne,Ot,Bt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ht+1,Se,ne,Ot,Bt.image[ot])}}}_(R)&&f(n.TEXTURE_CUBE_MAP),nt.__version=ut.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Mt(I,R,H,et,ut,nt){const jt=o.convert(H.format,H.colorSpace),Dt=o.convert(H.type),Vt=x(H.internalFormat,jt,Dt,H.colorSpace),ye=i.get(R),xt=i.get(H);if(xt.__renderTarget=R,!ye.__hasExternalTextures){const $t=Math.max(1,R.width>>nt),ie=Math.max(1,R.height>>nt);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,nt,Vt,$t,ie,R.depth,0,jt,Dt,null):e.texImage2D(ut,nt,Vt,$t,ie,0,jt,Dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Gt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,ut,xt.__webglTexture,0,at(R)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,ut,xt.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(I,R,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),R.depthBuffer){const et=R.depthTexture,ut=et&&et.isDepthTexture?et.type:null,nt=v(R.stencilBuffer,ut),jt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=at(R);Gt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,nt,R.width,R.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,nt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,nt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,jt,n.RENDERBUFFER,I)}else{const et=R.textures;for(let ut=0;ut<et.length;ut++){const nt=et[ut],jt=o.convert(nt.format,nt.colorSpace),Dt=o.convert(nt.type),Vt=x(nt.internalFormat,jt,Dt,nt.colorSpace),ye=at(R);H&&Gt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,Vt,R.width,R.height):Gt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,Vt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Vt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=i.get(R.depthTexture);et.__renderTarget=R,(!et.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),L(R.depthTexture,0);const ut=et.__webglTexture,nt=at(R);if(R.depthTexture.format===nr)Gt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(R.depthTexture.format===vr)Gt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function It(I){const R=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const et=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),et){const ut=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,et.removeEventListener("dispose",ut)};et.addEventListener("dispose",ut),R.__depthDisposeCallback=ut}R.__boundDepthTexture=et}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Yt(R.__webglFramebuffer,I)}else if(H){R.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[et]),R.__webglDepthbuffer[et]===void 0)R.__webglDepthbuffer[et]=n.createRenderbuffer(),ht(R.__webglDepthbuffer[et],I,!1);else{const ut=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=R.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ht(R.__webglDepthbuffer,I,!1);else{const et=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(I,R,H){const et=i.get(I);R!==void 0&&Mt(et.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&It(I)}function fe(I){const R=I.texture,H=i.get(I),et=i.get(R);I.addEventListener("dispose",E);const ut=I.textures,nt=I.isWebGLCubeRenderTarget===!0,jt=ut.length>1;if(jt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=R.version,r.memory.textures++),nt){H.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer[Dt]=[];for(let Vt=0;Vt<R.mipmaps.length;Vt++)H.__webglFramebuffer[Dt][Vt]=n.createFramebuffer()}else H.__webglFramebuffer[Dt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer=[];for(let Dt=0;Dt<R.mipmaps.length;Dt++)H.__webglFramebuffer[Dt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(jt)for(let Dt=0,Vt=ut.length;Dt<Vt;Dt++){const ye=i.get(ut[Dt]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),r.memory.textures++)}if(I.samples>0&&Gt(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Dt=0;Dt<ut.length;Dt++){const Vt=ut[Dt];H.__webglColorRenderbuffer[Dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Dt]);const ye=o.convert(Vt.format,Vt.colorSpace),xt=o.convert(Vt.type),$t=x(Vt.internalFormat,ye,xt,Vt.colorSpace,I.isXRRenderTarget===!0),ie=at(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,$t,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,H.__webglColorRenderbuffer[Dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),dt(n.TEXTURE_CUBE_MAP,R);for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Vt=0;Vt<R.mipmaps.length;Vt++)Mt(H.__webglFramebuffer[Dt][Vt],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Vt);else Mt(H.__webglFramebuffer[Dt],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);_(R)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(jt){for(let Dt=0,Vt=ut.length;Dt<Vt;Dt++){const ye=ut[Dt],xt=i.get(ye);e.bindTexture(n.TEXTURE_2D,xt.__webglTexture),dt(n.TEXTURE_2D,ye),Mt(H.__webglFramebuffer,I,ye,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,0),_(ye)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let Dt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Dt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Dt,et.__webglTexture),dt(Dt,R),R.mipmaps&&R.mipmaps.length>0)for(let Vt=0;Vt<R.mipmaps.length;Vt++)Mt(H.__webglFramebuffer[Vt],I,R,n.COLOR_ATTACHMENT0,Dt,Vt);else Mt(H.__webglFramebuffer,I,R,n.COLOR_ATTACHMENT0,Dt,0);_(R)&&f(Dt),e.unbindTexture()}I.depthBuffer&&It(I)}function j(I){const R=I.textures;for(let H=0,et=R.length;H<et;H++){const ut=R[H];if(_(ut)){const nt=w(I),jt=i.get(ut).__webglTexture;e.bindTexture(nt,jt),f(nt),e.unbindTexture()}}}const ct=[],D=[];function Ft(I){if(I.samples>0){if(Gt(I)===!1){const R=I.textures,H=I.width,et=I.height;let ut=n.COLOR_BUFFER_BIT;const nt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,jt=i.get(I),Dt=R.length>1;if(Dt)for(let Vt=0;Vt<R.length;Vt++)e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Vt=0;Vt<R.length;Vt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),Dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,jt.__webglColorRenderbuffer[Vt]);const ye=i.get(R[Vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,H,et,0,0,H,et,ut,n.NEAREST),l===!0&&(ct.length=0,D.length=0,ct.push(n.COLOR_ATTACHMENT0+Vt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ct.push(nt),D.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Dt)for(let Vt=0;Vt<R.length;Vt++){e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,jt.__webglColorRenderbuffer[Vt]);const ye=i.get(R[Vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,ye,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const R=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function at(I){return Math.min(s.maxSamples,I.samples)}function Gt(I){const R=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function St(I){const R=r.render.frame;d.get(I)!==R&&(d.set(I,R),I.update())}function Zt(I,R){const H=I.colorSpace,et=I.format,ut=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Ir&&H!==Ts&&(Pe.getTransfer(H)===Ne?(et!==Si||ut!==us)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),R}function Nt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=L,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=W,this.rebindTextures=Jt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Gt}function iM(n,t){function e(i,s=Ts){let o;const r=Pe.getTransfer(s);if(i===us)return n.UNSIGNED_BYTE;if(i===Oh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jp)return n.BYTE;if(i===Zp)return n.SHORT;if(i===pa)return n.UNSIGNED_SHORT;if(i===Nh)return n.INT;if(i===ho)return n.UNSIGNED_INT;if(i===Oi)return n.FLOAT;if(i===Ra)return n.HALF_FLOAT;if(i===Jp)return n.ALPHA;if(i===Qp)return n.RGB;if(i===Si)return n.RGBA;if(i===tm)return n.LUMINANCE;if(i===em)return n.LUMINANCE_ALPHA;if(i===nr)return n.DEPTH_COMPONENT;if(i===vr)return n.DEPTH_STENCIL;if(i===Bh)return n.RED;if(i===zh)return n.RED_INTEGER;if(i===nm)return n.RG;if(i===$h)return n.RG_INTEGER;if(i===Hh)return n.RGBA_INTEGER;if(i===xl||i===wl||i===yl||i===Ml)if(r===Ne)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===xl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ml)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===xl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ml)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Td||i===Ad||i===Rd||i===Cd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Td)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ad)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rd)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Id||i===Ld||i===Pd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Id||i===Ld)return r===Ne?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Pd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Dd||i===Ud||i===kd||i===Nd||i===Od||i===Fd||i===Bd||i===zd||i===$d||i===Hd||i===Gd||i===Vd||i===Wd||i===Xd)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Dd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ud)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Od)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$d)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===qd||i===Yd)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===bl)return r===Ne?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===im||i===jd||i===Zd||i===Kd)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===bl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===jd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zd)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class sM extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class si extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const oM={type:"move"};class qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const m of t.hand.values()){const _=e.getJointPose(m,i),f=this._getHandJoint(c,m);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(oM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new si;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const rM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aM=`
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

}`;class lM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Cn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Fs({vertexShader:rM,fragmentShader:aM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new wr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cM extends Mo{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,g=null;const m=new lM,_=e.getContextAttributes();let f=null,w=null;const x=[],v=[],T=new yt;let A=null;const E=new li;E.viewport=new tn;const C=new li;C.viewport=new tn;const M=[E,C],y=new sM;let b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let it=x[G];return it===void 0&&(it=new qc,x[G]=it),it.getTargetRaySpace()},this.getControllerGrip=function(G){let it=x[G];return it===void 0&&(it=new qc,x[G]=it),it.getGripSpace()},this.getHand=function(G){let it=x[G];return it===void 0&&(it=new qc,x[G]=it),it.getHandSpace()};function U(G){const it=v.indexOf(G.inputSource);if(it===-1)return;const Mt=x[it];Mt!==void 0&&(Mt.update(G.inputSource,G.frame,c||r),Mt.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",L);for(let G=0;G<x.length;G++){const it=v[G];it!==null&&(v[G]=null,x[G].disconnect(it))}b=null,P=null,m.reset(),t.setRenderTarget(f),p=null,u=null,h=null,s=null,w=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const it={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new uo(p.framebufferWidth,p.framebufferHeight,{format:Si,type:us,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let it=null,Mt=null,ht=null;_.depth&&(ht=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=_.stencil?vr:nr,Mt=_.stencil?_r:ho);const Yt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(Yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new uo(u.textureWidth,u.textureHeight,{format:Si,type:us,depthTexture:new _m(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function L(G){for(let it=0;it<G.removed.length;it++){const Mt=G.removed[it],ht=v.indexOf(Mt);ht>=0&&(v[ht]=null,x[ht].disconnect(Mt))}for(let it=0;it<G.added.length;it++){const Mt=G.added[it];let ht=v.indexOf(Mt);if(ht===-1){for(let It=0;It<x.length;It++)if(It>=v.length){v.push(Mt),ht=It;break}else if(v[It]===null){v[It]=Mt,ht=It;break}if(ht===-1)break}const Yt=x[ht];Yt&&Yt.connect(Mt)}}const B=new O,Y=new O;function W(G,it,Mt){B.setFromMatrixPosition(it.matrixWorld),Y.setFromMatrixPosition(Mt.matrixWorld);const ht=B.distanceTo(Y),Yt=it.projectionMatrix.elements,It=Mt.projectionMatrix.elements,Jt=Yt[14]/(Yt[10]-1),fe=Yt[14]/(Yt[10]+1),j=(Yt[9]+1)/Yt[5],ct=(Yt[9]-1)/Yt[5],D=(Yt[8]-1)/Yt[0],Ft=(It[8]+1)/It[0],at=Jt*D,Gt=Jt*Ft,St=ht/(-D+Ft),Zt=St*-D;if(it.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Zt),G.translateZ(St),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Yt[10]===-1)G.projectionMatrix.copy(it.projectionMatrix),G.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Nt=Jt+St,I=fe+St,R=at-Zt,H=Gt+(ht-Zt),et=j*fe/I*Nt,ut=ct*fe/I*Nt;G.projectionMatrix.makePerspective(R,H,et,ut,Nt,I),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function tt(G,it){it===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(it.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let it=G.near,Mt=G.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),y.near=C.near=E.near=it,y.far=C.far=E.far=Mt,(b!==y.near||P!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,P=y.far),E.layers.mask=G.layers.mask|2,C.layers.mask=G.layers.mask|4,y.layers.mask=E.layers.mask|C.layers.mask;const ht=G.parent,Yt=y.cameras;tt(y,ht);for(let It=0;It<Yt.length;It++)tt(Yt[It],ht);Yt.length===2?W(y,E,C):y.projectionMatrix.copy(E.projectionMatrix),bt(G,y,ht)};function bt(G,it,Mt){Mt===null?G.matrix.copy(it.matrixWorld):(G.matrix.copy(Mt.matrixWorld),G.matrix.invert(),G.matrix.multiply(it.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(it.projectionMatrix),G.projectionMatrixInverse.copy(it.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Jd*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(y)};let Ct=null;function dt(G,it){if(d=it.getViewerPose(c||r),g=it,d!==null){const Mt=d.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let ht=!1;Mt.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let It=0;It<Mt.length;It++){const Jt=Mt[It];let fe=null;if(p!==null)fe=p.getViewport(Jt);else{const ct=h.getViewSubImage(u,Jt);fe=ct.viewport,It===0&&(t.setRenderTargetTextures(w,ct.colorTexture,u.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(w))}let j=M[It];j===void 0&&(j=new li,j.layers.enable(It),j.viewport=new tn,M[It]=j),j.matrix.fromArray(Jt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Jt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(fe.x,fe.y,fe.width,fe.height),It===0&&(y.matrix.copy(j.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push(j)}const Yt=s.enabledFeatures;if(Yt&&Yt.includes("depth-sensing")){const It=h.getDepthInformation(Mt[0]);It&&It.isValid&&It.texture&&m.init(t,It,s.renderState)}}for(let Mt=0;Mt<x.length;Mt++){const ht=v[Mt],Yt=x[Mt];ht!==null&&Yt!==void 0&&Yt.update(ht,it,c||r)}Ct&&Ct(G,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}const Pt=new mm;Pt.setAnimationLoop(dt),this.setAnimationLoop=function(G){Ct=G},this.dispose=function(){}}}const js=new Wi,dM=new de;function hM(n,t){function e(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function i(_,f){f.color.getRGB(_.fogColor.value,um(n)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function s(_,f,w,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(_,f):f.isMeshToonMaterial?(o(_,f),h(_,f)):f.isMeshPhongMaterial?(o(_,f),d(_,f)):f.isMeshStandardMaterial?(o(_,f),u(_,f),f.isMeshPhysicalMaterial&&p(_,f,v)):f.isMeshMatcapMaterial?(o(_,f),g(_,f)):f.isMeshDepthMaterial?o(_,f):f.isMeshDistanceMaterial?(o(_,f),m(_,f)):f.isMeshNormalMaterial?o(_,f):f.isLineBasicMaterial?(r(_,f),f.isLineDashedMaterial&&a(_,f)):f.isPointsMaterial?l(_,f,w,x):f.isSpriteMaterial?c(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,e(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===kn&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,e(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===kn&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,e(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,e(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);const w=t.get(f),x=w.envMap,v=w.envMapRotation;x&&(_.envMap.value=x,js.copy(v),js.x*=-1,js.y*=-1,js.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),_.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(js)),_.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,_.aoMapTransform))}function r(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform))}function a(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function l(_,f,w,x){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*w,_.scale.value=x*.5,f.map&&(_.map.value=f.map,e(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function d(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function h(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function u(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function p(_,f,w){_.ior.value=f.ior,f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===kn&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=w.texture,_.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,f){f.matcap&&(_.matcap.value=f.matcap)}function m(_,f){const w=t.get(f).light;_.referencePosition.value.setFromMatrixPosition(w.matrixWorld),_.nearDistance.value=w.shadow.camera.near,_.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const v=x.program;i.uniformBlockBinding(w,v)}function c(w,x){let v=s[w.id];v===void 0&&(g(w),v=d(w),s[w.id]=v,w.addEventListener("dispose",_));const T=x.program;i.updateUBOMapping(w,T);const A=t.render.frame;o[w.id]!==A&&(u(w),o[w.id]=A)}function d(w){const x=h();w.__bindingPointIndex=x;const v=n.createBuffer(),T=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function h(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){const x=s[w.id],v=w.uniforms,T=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let A=0,E=v.length;A<E;A++){const C=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,y=C.length;M<y;M++){const b=C[M];if(p(b,A,M,T)===!0){const P=b.__offset,U=Array.isArray(b.value)?b.value:[b.value];let k=0;for(let L=0;L<U.length;L++){const B=U[L],Y=m(B);typeof B=="number"||typeof B=="boolean"?(b.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,P+k,b.__data)):B.isMatrix3?(b.__data[0]=B.elements[0],b.__data[1]=B.elements[1],b.__data[2]=B.elements[2],b.__data[3]=0,b.__data[4]=B.elements[3],b.__data[5]=B.elements[4],b.__data[6]=B.elements[5],b.__data[7]=0,b.__data[8]=B.elements[6],b.__data[9]=B.elements[7],b.__data[10]=B.elements[8],b.__data[11]=0):(B.toArray(b.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,x,v,T){const A=w.value,E=x+"_"+v;if(T[E]===void 0)return typeof A=="number"||typeof A=="boolean"?T[E]=A:T[E]=A.clone(),!0;{const C=T[E];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return T[E]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(w){const x=w.uniforms;let v=0;const T=16;for(let E=0,C=x.length;E<C;E++){const M=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,b=M.length;y<b;y++){const P=M[y],U=Array.isArray(P.value)?P.value:[P.value];for(let k=0,L=U.length;k<L;k++){const B=U[k],Y=m(B),W=v%T,tt=W%Y.boundary,bt=W+tt;v+=tt,bt!==0&&T-bt<Y.storage&&(v+=T-bt),P.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=Y.storage}}}const A=v%T;return A>0&&(v+=T-A),w.__size=v,w.__cache={},this}function m(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function _(w){const x=w.target;x.removeEventListener("dispose",_);const v=r.indexOf(x.__bindingPointIndex);r.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete o[x.id]}function f(){for(const w in s)n.deleteBuffer(s[w]);r=[],s={},o={}}return{bind:l,update:c,dispose:f}}class fM{constructor(t={}){const{canvas:e=e_(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),m=new Int32Array(4);let _=null,f=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=Ls,this.toneMappingExposure=1;const v=this;let T=!1,A=0,E=0,C=null,M=-1,y=null;const b=new tn,P=new tn;let U=null;const k=new le(0);let L=0,B=e.width,Y=e.height,W=1,tt=null,bt=null;const Ct=new tn(0,0,B,Y),dt=new tn(0,0,B,Y);let Pt=!1;const G=new Wh;let it=!1,Mt=!1;const ht=new de,Yt=new de,It=new O,Jt=new tn,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function ct(){return C===null?W:1}let D=i;function Ft(S,F){return e.getContext(S,F)}try{const S={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kh}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),D===null){const F="webgl2";if(D=Ft(F,S),D===null)throw Ft(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let at,Gt,St,Zt,Nt,I,R,H,et,ut,nt,jt,Dt,Vt,ye,xt,$t,ie,ne,Ot,Se,pe,ke,$;function Ut(){at=new vw(D),at.init(),pe=new iM(D,at),Gt=new uw(D,at,t,pe),St=new tM(D,at),Gt.reverseDepthBuffer&&u&&St.buffers.depth.setReversed(!0),Zt=new yw(D),Nt=new By,I=new nM(D,at,St,Nt,Gt,pe,Zt),R=new pw(v),H=new _w(v),et=new R_(D),ke=new dw(D,et),ut=new xw(D,et,Zt,ke),nt=new bw(D,ut,et,Zt),ne=new Mw(D,Gt,I),xt=new fw(Nt),jt=new Fy(v,R,H,at,Gt,ke,xt),Dt=new hM(v,Nt),Vt=new $y,ye=new qy(at),ie=new cw(v,R,H,St,nt,p,l),$t=new Jy(v,nt,Gt),$=new uM(D,Zt,Gt,St),Ot=new hw(D,at,Zt),Se=new ww(D,at,Zt),Zt.programs=jt.programs,v.capabilities=Gt,v.extensions=at,v.properties=Nt,v.renderLists=Vt,v.shadowMap=$t,v.state=St,v.info=Zt}Ut();const J=new cM(v,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const S=at.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=at.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(B,Y,!1))},this.getSize=function(S){return S.set(B,Y)},this.setSize=function(S,F,V=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,Y=F,e.width=Math.floor(S*W),e.height=Math.floor(F*W),V===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(B*W,Y*W).floor()},this.setDrawingBufferSize=function(S,F,V){B=S,Y=F,W=V,e.width=Math.floor(S*V),e.height=Math.floor(F*V),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(Ct)},this.setViewport=function(S,F,V,z){S.isVector4?Ct.set(S.x,S.y,S.z,S.w):Ct.set(S,F,V,z),St.viewport(b.copy(Ct).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(dt)},this.setScissor=function(S,F,V,z){S.isVector4?dt.set(S.x,S.y,S.z,S.w):dt.set(S,F,V,z),St.scissor(P.copy(dt).multiplyScalar(W).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(S){St.setScissorTest(Pt=S)},this.setOpaqueSort=function(S){tt=S},this.setTransparentSort=function(S){bt=S},this.getClearColor=function(S){return S.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(S=!0,F=!0,V=!0){let z=0;if(S){let N=!1;if(C!==null){const K=C.texture.format;N=K===Hh||K===$h||K===zh}if(N){const K=C.texture.type,rt=K===us||K===ho||K===pa||K===_r||K===Oh||K===Fh,X=ie.getClearColor(),Z=ie.getClearAlpha(),Tt=X.r,pt=X.g,Q=X.b;rt?(g[0]=Tt,g[1]=pt,g[2]=Q,g[3]=Z,D.clearBufferuiv(D.COLOR,0,g)):(m[0]=Tt,m[1]=pt,m[2]=Q,m[3]=Z,D.clearBufferiv(D.COLOR,0,m))}else z|=D.COLOR_BUFFER_BIT}F&&(z|=D.DEPTH_BUFFER_BIT),V&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Vt.dispose(),ye.dispose(),Nt.dispose(),R.dispose(),H.dispose(),nt.dispose(),ke.dispose(),$.dispose(),jt.dispose(),J.dispose(),J.removeEventListener("sessionstart",lt),J.removeEventListener("sessionend",zt),Et.stop()};function ot(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const S=Zt.autoReset,F=$t.enabled,V=$t.autoUpdate,z=$t.needsUpdate,N=$t.type;Ut(),Zt.autoReset=S,$t.enabled=F,$t.autoUpdate=V,$t.needsUpdate=z,$t.type=N}function Bt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ue(S){const F=S.target;F.removeEventListener("dispose",ue),Be(F)}function Be(S){q(S),Nt.remove(S)}function q(S){const F=Nt.get(S).programs;F!==void 0&&(F.forEach(function(V){jt.releaseProgram(V)}),S.isShaderMaterial&&jt.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,V,z,N,K){F===null&&(F=fe);const rt=N.isMesh&&N.matrixWorld.determinant()<0,X=Rt(S,F,V,z,N);St.setMaterial(z,rt);let Z=V.index,Tt=1;if(z.wireframe===!0){if(Z=ut.getWireframeAttribute(V),Z===void 0)return;Tt=2}const pt=V.drawRange,Q=V.attributes.position;let At=pt.start*Tt,te=(pt.start+pt.count)*Tt;K!==null&&(At=Math.max(At,K.start*Tt),te=Math.min(te,(K.start+K.count)*Tt)),Z!==null?(At=Math.max(At,0),te=Math.min(te,Z.count)):Q!=null&&(At=Math.max(At,0),te=Math.min(te,Q.count));const ae=te-At;if(ae<0||ae===1/0)return;ke.setup(N,z,X,V,Z);let oe,re=Ot;if(Z!==null&&(oe=et.get(Z),re=Se,re.setIndex(oe)),N.isMesh)z.wireframe===!0?(St.setLineWidth(z.wireframeLinewidth*ct()),re.setMode(D.LINES)):re.setMode(D.TRIANGLES);else if(N.isLine){let Lt=z.linewidth;Lt===void 0&&(Lt=1),St.setLineWidth(Lt*ct()),N.isLineSegments?re.setMode(D.LINES):N.isLineLoop?re.setMode(D.LINE_LOOP):re.setMode(D.LINE_STRIP)}else N.isPoints?re.setMode(D.POINTS):N.isSprite&&re.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)re.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))re.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Lt=N._multiDrawStarts,vn=N._multiDrawCounts,Ie=N._multiDrawCount,bn=Z?et.get(Z).bytesPerElement:1,Ci=Nt.get(z).currentProgram.getUniforms();for(let ge=0;ge<Ie;ge++)Ci.setValue(D,"_gl_DrawID",ge),re.render(Lt[ge]/bn,vn[ge])}else if(N.isInstancedMesh)re.renderInstances(At,ae,N.count);else if(V.isInstancedBufferGeometry){const Lt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,vn=Math.min(V.instanceCount,Lt);re.renderInstances(At,ae,vn)}else re.render(At,ae)};function gt(S,F,V){S.transparent===!0&&S.side===wn&&S.forceSinglePass===!1?(S.side=kn,S.needsUpdate=!0,_t(S,F,V),S.side=hs,S.needsUpdate=!0,_t(S,F,V),S.side=wn):_t(S,F,V)}this.compile=function(S,F,V=null){V===null&&(V=S),f=ye.get(V),f.init(F),x.push(f),V.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),S!==V&&S.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();const z=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const K=N.material;if(K)if(Array.isArray(K))for(let rt=0;rt<K.length;rt++){const X=K[rt];gt(X,V,N),z.add(X)}else gt(K,V,N),z.add(K)}),x.pop(),f=null,z},this.compileAsync=function(S,F,V=null){const z=this.compile(S,F,V);return new Promise(N=>{function K(){if(z.forEach(function(rt){Nt.get(rt).currentProgram.isReady()&&z.delete(rt)}),z.size===0){N(S);return}setTimeout(K,10)}at.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let vt=null;function mt(S){vt&&vt(S)}function lt(){Et.stop()}function zt(){Et.start()}const Et=new mm;Et.setAnimationLoop(mt),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(S){vt=S,J.setAnimationLoop(S),S===null?Et.stop():Et.start()},J.addEventListener("sessionstart",lt),J.addEventListener("sessionend",zt),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(F),F=J.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,F,C),f=ye.get(S,x.length),f.init(F),x.push(f),Yt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),G.setFromProjectionMatrix(Yt),Mt=this.localClippingEnabled,it=xt.init(this.clippingPlanes,Mt),_=Vt.get(S,w.length),_.init(),w.push(_),J.enabled===!0&&J.isPresenting===!0){const K=v.xr.getDepthSensingMesh();K!==null&&Wt(K,F,-1/0,v.sortObjects)}Wt(S,F,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(tt,bt),j=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,j&&ie.addToRenderList(_,S),this.info.render.frame++,it===!0&&xt.beginShadows();const V=f.state.shadowsArray;$t.render(V,S,F),it===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=_.opaque,N=_.transmissive;if(f.setupLights(),F.isArrayCamera){const K=F.cameras;if(N.length>0)for(let rt=0,X=K.length;rt<X;rt++){const Z=K[rt];me(z,N,S,Z)}j&&ie.render(S);for(let rt=0,X=K.length;rt<X;rt++){const Z=K[rt];he(_,S,Z,Z.viewport)}}else N.length>0&&me(z,N,S,F),j&&ie.render(S),he(_,S,F);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(v,S,F),ke.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(f=x[x.length-1],it===!0&&xt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?_=w[w.length-1]:_=null};function Wt(S,F,V,z){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||G.intersectsSprite(S)){z&&Jt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Yt);const rt=nt.update(S),X=S.material;X.visible&&_.push(S,rt,X,V,Jt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||G.intersectsObject(S))){const rt=nt.update(S),X=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Jt.copy(S.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),Jt.copy(rt.boundingSphere.center)),Jt.applyMatrix4(S.matrixWorld).applyMatrix4(Yt)),Array.isArray(X)){const Z=rt.groups;for(let Tt=0,pt=Z.length;Tt<pt;Tt++){const Q=Z[Tt],At=X[Q.materialIndex];At&&At.visible&&_.push(S,rt,At,V,Jt.z,Q)}}else X.visible&&_.push(S,rt,X,V,Jt.z,null)}}const K=S.children;for(let rt=0,X=K.length;rt<X;rt++)Wt(K[rt],F,V,z)}function he(S,F,V,z){const N=S.opaque,K=S.transmissive,rt=S.transparent;f.setupLightsView(V),it===!0&&xt.setGlobalState(v.clippingPlanes,V),z&&St.viewport(b.copy(z)),N.length>0&&Le(N,F,V),K.length>0&&Le(K,F,V),rt.length>0&&Le(rt,F,V),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function me(S,F,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new uo(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Ra:us,minFilter:io,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const K=f.state.transmissionRenderTarget[z.id],rt=z.viewport||b;K.setSize(rt.z,rt.w);const X=v.getRenderTarget();v.setRenderTarget(K),v.getClearColor(k),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),j&&ie.render(V);const Z=v.toneMapping;v.toneMapping=Ls;const Tt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),it===!0&&xt.setGlobalState(v.clippingPlanes,z),Le(S,V,z),I.updateMultisampleRenderTarget(K),I.updateRenderTargetMipmap(K),at.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Q=0,At=F.length;Q<At;Q++){const te=F[Q],ae=te.object,oe=te.geometry,re=te.material,Lt=te.group;if(re.side===wn&&ae.layers.test(z.layers)){const vn=re.side;re.side=kn,re.needsUpdate=!0,Re(ae,V,z,oe,re,Lt),re.side=vn,re.needsUpdate=!0,pt=!0}}pt===!0&&(I.updateMultisampleRenderTarget(K),I.updateRenderTargetMipmap(K))}v.setRenderTarget(X),v.setClearColor(k,L),Tt!==void 0&&(z.viewport=Tt),v.toneMapping=Z}function Le(S,F,V){const z=F.isScene===!0?F.overrideMaterial:null;for(let N=0,K=S.length;N<K;N++){const rt=S[N],X=rt.object,Z=rt.geometry,Tt=z===null?rt.material:z,pt=rt.group;X.layers.test(V.layers)&&Re(X,F,V,Z,Tt,pt)}}function Re(S,F,V,z,N,K){S.onBeforeRender(v,F,V,z,N,K),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(v,F,V,z,S,K),N.transparent===!0&&N.side===wn&&N.forceSinglePass===!1?(N.side=kn,N.needsUpdate=!0,v.renderBufferDirect(V,F,z,N,S,K),N.side=hs,N.needsUpdate=!0,v.renderBufferDirect(V,F,z,N,S,K),N.side=wn):v.renderBufferDirect(V,F,z,N,S,K),S.onAfterRender(v,F,V,z,N,K)}function _t(S,F,V){F.isScene!==!0&&(F=fe);const z=Nt.get(S),N=f.state.lights,K=f.state.shadowsArray,rt=N.state.version,X=jt.getParameters(S,N.state,K,F,V),Z=jt.getProgramCacheKey(X);let Tt=z.programs;z.environment=S.isMeshStandardMaterial?F.environment:null,z.fog=F.fog,z.envMap=(S.isMeshStandardMaterial?H:R).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Tt===void 0&&(S.addEventListener("dispose",ue),Tt=new Map,z.programs=Tt);let pt=Tt.get(Z);if(pt!==void 0){if(z.currentProgram===pt&&z.lightsStateVersion===rt)return wt(S,X),pt}else X.uniforms=jt.getUniforms(S),S.onBeforeCompile(X,v),pt=jt.acquireProgram(X,Z),Tt.set(Z,pt),z.uniforms=X.uniforms;const Q=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Q.clippingPlanes=xt.uniform),wt(S,X),z.needsLights=se(S),z.lightsStateVersion=rt,z.needsLights&&(Q.ambientLightColor.value=N.state.ambient,Q.lightProbe.value=N.state.probe,Q.directionalLights.value=N.state.directional,Q.directionalLightShadows.value=N.state.directionalShadow,Q.spotLights.value=N.state.spot,Q.spotLightShadows.value=N.state.spotShadow,Q.rectAreaLights.value=N.state.rectArea,Q.ltc_1.value=N.state.rectAreaLTC1,Q.ltc_2.value=N.state.rectAreaLTC2,Q.pointLights.value=N.state.point,Q.pointLightShadows.value=N.state.pointShadow,Q.hemisphereLights.value=N.state.hemi,Q.directionalShadowMap.value=N.state.directionalShadowMap,Q.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Q.spotShadowMap.value=N.state.spotShadowMap,Q.spotLightMatrix.value=N.state.spotLightMatrix,Q.spotLightMap.value=N.state.spotLightMap,Q.pointShadowMap.value=N.state.pointShadowMap,Q.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=pt,z.uniformsList=null,pt}function ft(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=El.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function wt(S,F){const V=Nt.get(S);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Rt(S,F,V,z,N){F.isScene!==!0&&(F=fe),I.resetTextureUnits();const K=F.fog,rt=z.isMeshStandardMaterial?F.environment:null,X=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ir,Z=(z.isMeshStandardMaterial?H:R).get(z.envMap||rt),Tt=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pt=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Q=!!V.morphAttributes.position,At=!!V.morphAttributes.normal,te=!!V.morphAttributes.color;let ae=Ls;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ae=v.toneMapping);const oe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,re=oe!==void 0?oe.length:0,Lt=Nt.get(z),vn=f.state.lights;if(it===!0&&(Mt===!0||S!==y)){const Je=S===y&&z.id===M;xt.setState(z,S,Je)}let Ie=!1;z.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==vn.state.version||Lt.outputColorSpace!==X||N.isBatchedMesh&&Lt.batching===!1||!N.isBatchedMesh&&Lt.batching===!0||N.isBatchedMesh&&Lt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Lt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Lt.instancing===!1||!N.isInstancedMesh&&Lt.instancing===!0||N.isSkinnedMesh&&Lt.skinning===!1||!N.isSkinnedMesh&&Lt.skinning===!0||N.isInstancedMesh&&Lt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Lt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Lt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Lt.instancingMorph===!1&&N.morphTexture!==null||Lt.envMap!==Z||z.fog===!0&&Lt.fog!==K||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==xt.numPlanes||Lt.numIntersection!==xt.numIntersection)||Lt.vertexAlphas!==Tt||Lt.vertexTangents!==pt||Lt.morphTargets!==Q||Lt.morphNormals!==At||Lt.morphColors!==te||Lt.toneMapping!==ae||Lt.morphTargetsCount!==re)&&(Ie=!0):(Ie=!0,Lt.__version=z.version);let bn=Lt.currentProgram;Ie===!0&&(bn=_t(z,F,N));let Ci=!1,ge=!1,Me=!1;const _e=bn.getUniforms(),Te=Lt.uniforms;if(St.useProgram(bn.program)&&(Ci=!0,ge=!0,Me=!0),z.id!==M&&(M=z.id,ge=!0),Ci||y!==S){St.buffers.depth.getReversed()?(ht.copy(S.projectionMatrix),i_(ht),s_(ht),_e.setValue(D,"projectionMatrix",ht)):_e.setValue(D,"projectionMatrix",S.projectionMatrix),_e.setValue(D,"viewMatrix",S.matrixWorldInverse);const mi=_e.map.cameraPosition;mi!==void 0&&mi.setValue(D,It.setFromMatrixPosition(S.matrixWorld)),Gt.logarithmicDepthBuffer&&_e.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&_e.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,ge=!0,Me=!0)}if(N.isSkinnedMesh){_e.setOptional(D,N,"bindMatrix"),_e.setOptional(D,N,"bindMatrixInverse");const Je=N.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),_e.setValue(D,"boneTexture",Je.boneTexture,I))}N.isBatchedMesh&&(_e.setOptional(D,N,"batchingTexture"),_e.setValue(D,"batchingTexture",N._matricesTexture,I),_e.setOptional(D,N,"batchingIdTexture"),_e.setValue(D,"batchingIdTexture",N._indirectTexture,I),_e.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&_e.setValue(D,"batchingColorTexture",N._colorsTexture,I));const Qn=V.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&ne.update(N,V,bn),(ge||Lt.receiveShadow!==N.receiveShadow)&&(Lt.receiveShadow=N.receiveShadow,_e.setValue(D,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Te.envMap.value=Z,Te.flipEnvMap.value=Z.isCubeTexture&&Z.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&F.environment!==null&&(Te.envMapIntensity.value=F.environmentIntensity),ge&&(_e.setValue(D,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&Qt(Te,Me),K&&z.fog===!0&&Dt.refreshFogUniforms(Te,K),Dt.refreshMaterialUniforms(Te,z,W,Y,f.state.transmissionRenderTarget[S.id]),El.upload(D,ft(Lt),Te,I)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(El.upload(D,ft(Lt),Te,I),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&_e.setValue(D,"center",N.center),_e.setValue(D,"modelViewMatrix",N.modelViewMatrix),_e.setValue(D,"normalMatrix",N.normalMatrix),_e.setValue(D,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Je=z.uniformsGroups;for(let mi=0,ti=Je.length;mi<ti;mi++){const yu=Je[mi];$.update(yu,bn),$.bind(yu,bn)}}return bn}function Qt(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function se(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,F,V){Nt.get(S.texture).__webglTexture=F,Nt.get(S.depthTexture).__webglTexture=V;const z=Nt.get(S);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=V===void 0,z.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){const V=Nt.get(S);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,V=0){C=S,A=F,E=V;let z=!0,N=null,K=!1,rt=!1;if(S){const Z=Nt.get(S);if(Z.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(D.FRAMEBUFFER,null),z=!1;else if(Z.__webglFramebuffer===void 0)I.setupRenderTarget(S);else if(Z.__hasExternalTextures)I.rebindTextures(S,Nt.get(S.texture).__webglTexture,Nt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Q=S.depthTexture;if(Z.__boundDepthTexture!==Q){if(Q!==null&&Nt.has(Q)&&(S.width!==Q.image.width||S.height!==Q.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(S)}}const Tt=S.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(rt=!0);const pt=Nt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(pt[F])?N=pt[F][V]:N=pt[F],K=!0):S.samples>0&&I.useMultisampledRTT(S)===!1?N=Nt.get(S).__webglMultisampledFramebuffer:Array.isArray(pt)?N=pt[V]:N=pt,b.copy(S.viewport),P.copy(S.scissor),U=S.scissorTest}else b.copy(Ct).multiplyScalar(W).floor(),P.copy(dt).multiplyScalar(W).floor(),U=Pt;if(St.bindFramebuffer(D.FRAMEBUFFER,N)&&z&&St.drawBuffers(S,N),St.viewport(b),St.scissor(P),St.setScissorTest(U),K){const Z=Nt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Z.__webglTexture,V)}else if(rt){const Z=Nt.get(S.texture),Tt=F||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Z.__webglTexture,V||0,Tt)}M=-1},this.readRenderTargetPixels=function(S,F,V,z,N,K,rt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let X=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&rt!==void 0&&(X=X[rt]),X){St.bindFramebuffer(D.FRAMEBUFFER,X);try{const Z=S.texture,Tt=Z.format,pt=Z.type;if(!Gt.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-z&&V>=0&&V<=S.height-N&&D.readPixels(F,V,z,N,pe.convert(Tt),pe.convert(pt),K)}finally{const Z=C!==null?Nt.get(C).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,Z)}}},this.readRenderTargetPixelsAsync=async function(S,F,V,z,N,K,rt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let X=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&rt!==void 0&&(X=X[rt]),X){const Z=S.texture,Tt=Z.format,pt=Z.type;if(!Gt.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-z&&V>=0&&V<=S.height-N){St.bindFramebuffer(D.FRAMEBUFFER,X);const Q=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Q),D.bufferData(D.PIXEL_PACK_BUFFER,K.byteLength,D.STREAM_READ),D.readPixels(F,V,z,N,pe.convert(Tt),pe.convert(pt),0);const At=C!==null?Nt.get(C).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,At);const te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await n_(D,te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Q),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,K),D.deleteBuffer(Q),D.deleteSync(te),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,V=0){S.isTexture!==!0&&(Qr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);const z=Math.pow(2,-V),N=Math.floor(S.image.width*z),K=Math.floor(S.image.height*z),rt=F!==null?F.x:0,X=F!==null?F.y:0;I.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,rt,X,N,K),St.unbindTexture()},this.copyTextureToTexture=function(S,F,V=null,z=null,N=0){S.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1],F=arguments[2],N=arguments[3]||0,V=null);let K,rt,X,Z,Tt,pt,Q,At,te;const ae=S.isCompressedTexture?S.mipmaps[N]:S.image;V!==null?(K=V.max.x-V.min.x,rt=V.max.y-V.min.y,X=V.isBox3?V.max.z-V.min.z:1,Z=V.min.x,Tt=V.min.y,pt=V.isBox3?V.min.z:0):(K=ae.width,rt=ae.height,X=ae.depth||1,Z=0,Tt=0,pt=0),z!==null?(Q=z.x,At=z.y,te=z.z):(Q=0,At=0,te=0);const oe=pe.convert(F.format),re=pe.convert(F.type);let Lt;F.isData3DTexture?(I.setTexture3D(F,0),Lt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(I.setTexture2DArray(F,0),Lt=D.TEXTURE_2D_ARRAY):(I.setTexture2D(F,0),Lt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const vn=D.getParameter(D.UNPACK_ROW_LENGTH),Ie=D.getParameter(D.UNPACK_IMAGE_HEIGHT),bn=D.getParameter(D.UNPACK_SKIP_PIXELS),Ci=D.getParameter(D.UNPACK_SKIP_ROWS),ge=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ae.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ae.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Z),D.pixelStorei(D.UNPACK_SKIP_ROWS,Tt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,pt);const Me=S.isDataArrayTexture||S.isData3DTexture,_e=F.isDataArrayTexture||F.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const Te=Nt.get(S),Qn=Nt.get(F),Je=Nt.get(Te.__renderTarget),mi=Nt.get(Qn.__renderTarget);St.bindFramebuffer(D.READ_FRAMEBUFFER,Je.__webglFramebuffer),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let ti=0;ti<X;ti++)Me&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(S).__webglTexture,N,pt+ti),S.isDepthTexture?(_e&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(F).__webglTexture,N,te+ti),D.blitFramebuffer(Z,Tt,K,rt,Q,At,K,rt,D.DEPTH_BUFFER_BIT,D.NEAREST)):_e?D.copyTexSubImage3D(Lt,N,Q,At,te+ti,Z,Tt,K,rt):D.copyTexSubImage2D(Lt,N,Q,At,te+ti,Z,Tt,K,rt);St.bindFramebuffer(D.READ_FRAMEBUFFER,null),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else _e?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Lt,N,Q,At,te,K,rt,X,oe,re,ae.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Lt,N,Q,At,te,K,rt,X,oe,ae.data):D.texSubImage3D(Lt,N,Q,At,te,K,rt,X,oe,re,ae):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,N,Q,At,K,rt,oe,re,ae.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,N,Q,At,ae.width,ae.height,oe,ae.data):D.texSubImage2D(D.TEXTURE_2D,N,Q,At,K,rt,oe,re,ae);D.pixelStorei(D.UNPACK_ROW_LENGTH,vn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ie),D.pixelStorei(D.UNPACK_SKIP_PIXELS,bn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ci),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ge),N===0&&F.generateMipmaps&&D.generateMipmap(Lt),St.unbindTexture()},this.copyTextureToTexture3D=function(S,F,V=null,z=null,N=0){return S.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,z=arguments[1]||null,S=arguments[2],F=arguments[3],N=arguments[4]||0),Qr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,V,z,N)},this.initRenderTarget=function(S){Nt.get(S).__webglFramebuffer===void 0&&I.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?I.setTextureCube(S,0):S.isData3DTexture?I.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?I.setTexture2DArray(S,0):I.setTexture2D(S,0),St.unbindTexture()},this.resetState=function(){A=0,E=0,C=null,St.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}}class qh{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new le(t),this.near=e,this.far=i}clone(){return new qh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class pM extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mM extends Cn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=Zn,d=Zn,h,u){super(null,r,a,l,c,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cf extends Ri{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $o=new de,If=new de,il=[],Lf=new Gs,gM=new de,$r=new qt,Hr=new Ca;class sr extends qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$o),Lf.copy(t.boundingBox).applyMatrix4($o),this.boundingBox.union(Lf)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ca),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$o),Hr.copy(t.boundingSphere).applyMatrix4($o),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(i),t.ray.intersectsSphere(Hr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,$o),If.multiplyMatrices(i,$o),$r.matrixWorld=If,$r.raycast(t,il);for(let r=0,a=il.length;r<a;r++){const l=il[r];l.instanceId=o,l.object=this,e.push(l)}il.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new mM(new Float32Array(s*this.count),s,this.count,Bh,Oi));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class di extends Cn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);const d=i[s],u=i[s+1]-d,p=(r-d)/u;return(s+p)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new yt:new O);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new O,s=[],o=[],r=[],a=new O,l=new de;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new O)}o[0]=new O,r[0]=new O;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(yn(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,g))}r[p].crossVectors(s[p],o[p])}if(e===!0){let p=Math.acos(yn(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(p=-p);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Yh extends Xi{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*h+this.aX,c=u*h+p*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class _M extends Yh{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function jh(){let n=0,t=0,e=0,i=0;function s(o,r,a,l){n=o,t=a,e=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,d,h){let u=(r-o)/c-(a-o)/(c+d)+(a-r)/d,p=(a-r)/d-(l-r)/(d+h)+(l-a)/h;u*=d,p*=d,s(r,a,u,p)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const sl=new O,Yc=new jh,jc=new jh,Zc=new jh;class vM extends Xi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%o]:(sl.subVectors(s[0],s[1]).add(s[0]),c=sl);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(sl.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=sl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p);m<1e-4&&(m=1),g<1e-4&&(g=m),_<1e-4&&(_=m),Yc.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,m,_),jc.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,m,_),Zc.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,m,_)}else this.curveType==="catmullrom"&&(Yc.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),jc.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),Zc.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return i.set(Yc.calc(l),jc.calc(l),Zc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Pf(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+o+r)*l+(-3*e+3*i-2*o-r)*a+o*n+e}function xM(n,t){const e=1-n;return e*e*t}function wM(n,t){return 2*(1-n)*n*t}function yM(n,t){return n*n*t}function ra(n,t,e,i){return xM(n,t)+wM(n,e)+yM(n,i)}function MM(n,t){const e=1-n;return e*e*e*t}function bM(n,t){const e=1-n;return 3*e*e*n*t}function SM(n,t){return 3*(1-n)*n*n*t}function EM(n,t){return n*n*n*t}function aa(n,t,e,i,s){return MM(n,t)+bM(n,e)+SM(n,i)+EM(n,s)}class Mm extends Xi{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(aa(t,s.x,o.x,r.x,a.x),aa(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class TM extends Xi{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(aa(t,s.x,o.x,r.x,a.x),aa(t,s.y,o.y,r.y,a.y),aa(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bm extends Xi{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class AM extends Xi{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sm extends Xi{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(ra(t,s.x,o.x,r.x),ra(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class RM extends Xi{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(ra(t,s.x,o.x,r.x),ra(t,s.y,o.y,r.y),ra(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Em extends Xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return i.set(Pf(a,l.x,c.x,d.x,h.x),Pf(a,l.y,c.y,d.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new yt().fromArray(s))}return this}}var th=Object.freeze({__proto__:null,ArcCurve:_M,CatmullRomCurve3:vM,CubicBezierCurve:Mm,CubicBezierCurve3:TM,EllipseCurve:Yh,LineCurve:bm,LineCurve3:AM,QuadraticBezierCurve:Sm,QuadraticBezierCurve3:RM,SplineCurve:Em});class CM extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new th[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new th[s.type]().fromJSON(s))}return this}}class eh extends CM{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new bm(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new Sm(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new Mm(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Em(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,i,s,o,r,a,l),this}absellipse(t,e,i,s,o,r,a,l){const c=new Yh(t,e,i,s,o,r,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class dc extends _n{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new O,d=new yt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const p=i+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(a,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class to extends _n{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],p=[];let g=0;const m=[],_=i/2;let f=0;w(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(p,2));function w(){const v=new O,T=new O;let A=0;const E=(e-t)/i;for(let C=0;C<=o;C++){const M=[],y=C/o,b=y*(e-t)+t;for(let P=0;P<=s;P++){const U=P/s,k=U*l+a,L=Math.sin(k),B=Math.cos(k);T.x=b*L,T.y=-y*i+_,T.z=b*B,h.push(T.x,T.y,T.z),v.set(L,E,B).normalize(),u.push(v.x,v.y,v.z),p.push(U,1-y),M.push(g++)}m.push(M)}for(let C=0;C<s;C++)for(let M=0;M<o;M++){const y=m[M][C],b=m[M+1][C],P=m[M+1][C+1],U=m[M][C+1];(t>0||M!==0)&&(d.push(y,b,U),A+=3),(e>0||M!==o-1)&&(d.push(b,P,U),A+=3)}c.addGroup(f,A,0),f+=A}function x(v){const T=g,A=new yt,E=new O;let C=0;const M=v===!0?t:e,y=v===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,_*y,0),u.push(0,y,0),p.push(.5,.5),g++;const b=g;for(let P=0;P<=s;P++){const k=P/s*l+a,L=Math.cos(k),B=Math.sin(k);E.x=M*B,E.y=_*y,E.z=M*L,h.push(E.x,E.y,E.z),u.push(0,y,0),A.x=L*.5+.5,A.y=B*.5*y+.5,p.push(A.x,A.y),g++}for(let P=0;P<s;P++){const U=T+P,k=b+P;v===!0?d.push(k,k+1,U):d.push(k+1,k,U),C+=3}c.addGroup(f,C,v===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new to(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hc extends eh{constructor(t){super(t),this.uuid=Lr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new eh().fromJSON(s))}return this}}const IM={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=Tm(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,d,h,u,p;if(i&&(o=kM(n,t,o,e)),n.length>80*e){a=c=n[0],l=d=n[1];for(let g=e;g<s;g+=e)h=n[g],u=n[g+1],h<a&&(a=h),u<l&&(l=u),h>c&&(c=h),u>d&&(d=u);p=Math.max(c-a,d-l),p=p!==0?32767/p:0}return ma(o,r,e,a,l,p,0),r}};function Tm(n,t,e,i,s){let o,r;if(s===XM(n,t,e,i)>0)for(o=t;o<e;o+=i)r=Df(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=Df(o,n[o],n[o+1],r);return r&&uc(r,r.next)&&(_a(r),r=r.next),r}function po(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(uc(e,e.next)||Ke(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ma(n,t,e,i,s,o,r){if(!n)return;!r&&o&&zM(n,i,s,o);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?PM(n,i,s,o):LM(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),_a(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=DM(po(n),t,e),ma(n,t,e,i,s,o,2)):r===2&&UM(n,t,e,i,s,o):ma(po(n),t,e,i,s,o,1);break}}}function LM(n){const t=n.prev,e=n,i=n.next;if(Ke(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,l=e.y,c=i.y,d=s<o?s<r?s:r:o<r?o:r,h=a<l?a<c?a:c:l<c?l:c,u=s>o?s>r?s:r:o>r?o:r,p=a>l?a>c?a:c:l>c?l:c;let g=i.next;for(;g!==t;){if(g.x>=d&&g.x<=u&&g.y>=h&&g.y<=p&&Yo(s,a,o,l,r,c,g.x,g.y)&&Ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function PM(n,t,e,i){const s=n.prev,o=n,r=n.next;if(Ke(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,d=s.y,h=o.y,u=r.y,p=a<l?a<c?a:c:l<c?l:c,g=d<h?d<u?d:u:h<u?h:u,m=a>l?a>c?a:c:l>c?l:c,_=d>h?d>u?d:u:h>u?h:u,f=nh(p,g,t,e,i),w=nh(m,_,t,e,i);let x=n.prevZ,v=n.nextZ;for(;x&&x.z>=f&&v&&v.z<=w;){if(x.x>=p&&x.x<=m&&x.y>=g&&x.y<=_&&x!==s&&x!==r&&Yo(a,d,l,h,c,u,x.x,x.y)&&Ke(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=p&&v.x<=m&&v.y>=g&&v.y<=_&&v!==s&&v!==r&&Yo(a,d,l,h,c,u,v.x,v.y)&&Ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=m&&x.y>=g&&x.y<=_&&x!==s&&x!==r&&Yo(a,d,l,h,c,u,x.x,x.y)&&Ke(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=w;){if(v.x>=p&&v.x<=m&&v.y>=g&&v.y<=_&&v!==s&&v!==r&&Yo(a,d,l,h,c,u,v.x,v.y)&&Ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function DM(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!uc(s,o)&&Am(s,i,i.next,o)&&ga(s,o)&&ga(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),_a(i),_a(i.next),i=n=o),i=i.next}while(i!==n);return po(i)}function UM(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&GM(r,a)){let l=Rm(r,a);r=po(r,r.next),l=po(l,l.next),ma(r,t,e,i,s,o,0),ma(l,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function kM(n,t,e,i){const s=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*i,l=o<r-1?t[o+1]*i:n.length,c=Tm(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(HM(c));for(s.sort(NM),o=0;o<s.length;o++)e=OM(s[o],e);return e}function NM(n,t){return n.x-t.x}function OM(n,t){const e=FM(n,t);if(!e)return t;const i=Rm(e,n);return po(i,i.next),po(e,e.next)}function FM(n,t){let e=t,i=-1/0,s;const o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let d=1/0,h;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&Yo(r<c?o:i,r,l,c,r<c?i:o,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(o-e.x),ga(e,n)&&(h<d||h===d&&(e.x>s.x||e.x===s.x&&BM(s,e)))&&(s=e,d=h)),e=e.next;while(e!==a);return s}function BM(n,t){return Ke(n.prev,n,t.prev)<0&&Ke(t.next,n,n.next)<0}function zM(n,t,e,i){let s=n;do s.z===0&&(s.z=nh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,$M(s)}function $M(n){let t,e,i,s,o,r,a,l,c=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,c*=2}while(r>1);return n}function nh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function HM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Yo(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function GM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!VM(n,t)&&(ga(n,t)&&ga(t,n)&&WM(n,t)&&(Ke(n.prev,n,t.prev)||Ke(n,t.prev,t))||uc(n,t)&&Ke(n.prev,n,n.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function uc(n,t){return n.x===t.x&&n.y===t.y}function Am(n,t,e,i){const s=rl(Ke(n,t,e)),o=rl(Ke(n,t,i)),r=rl(Ke(e,i,n)),a=rl(Ke(e,i,t));return!!(s!==o&&r!==a||s===0&&ol(n,e,t)||o===0&&ol(n,i,t)||r===0&&ol(e,n,i)||a===0&&ol(e,t,i))}function ol(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function rl(n){return n>0?1:n<0?-1:0}function VM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Am(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ga(n,t){return Ke(n.prev,n,n.next)<0?Ke(n,t,n.next)>=0&&Ke(n,n.prev,t)>=0:Ke(n,t,n.prev)<0||Ke(n,n.next,t)<0}function WM(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Rm(n,t){const e=new ih(n.i,n.x,n.y),i=new ih(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Df(n,t,e,i){const s=new ih(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function _a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ih(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function XM(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class Ps{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Ps.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];Uf(t),kf(i,t);let r=t.length;e.forEach(Uf);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,kf(i,e[l]);const a=IM.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function Uf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function kf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class la extends _n{constructor(t=new hc([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:qM;let x,v=!1,T,A,E,C;f&&(x=f.getSpacedPoints(d),v=!0,u=!1,T=f.computeFrenetFrames(d,!1),A=new O,E=new O,C=new O),u||(_=0,p=0,g=0,m=0);const M=a.extractPoints(c);let y=M.shape;const b=M.holes;if(!Ps.isClockWise(y)){y=y.reverse();for(let j=0,ct=b.length;j<ct;j++){const D=b[j];Ps.isClockWise(D)&&(b[j]=D.reverse())}}const U=Ps.triangulateShape(y,b),k=y;for(let j=0,ct=b.length;j<ct;j++){const D=b[j];y=y.concat(D)}function L(j,ct,D){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ct,D)}const B=y.length,Y=U.length;function W(j,ct,D){let Ft,at,Gt;const St=j.x-ct.x,Zt=j.y-ct.y,Nt=D.x-j.x,I=D.y-j.y,R=St*St+Zt*Zt,H=St*I-Zt*Nt;if(Math.abs(H)>Number.EPSILON){const et=Math.sqrt(R),ut=Math.sqrt(Nt*Nt+I*I),nt=ct.x-Zt/et,jt=ct.y+St/et,Dt=D.x-I/ut,Vt=D.y+Nt/ut,ye=((Dt-nt)*I-(Vt-jt)*Nt)/(St*I-Zt*Nt);Ft=nt+St*ye-j.x,at=jt+Zt*ye-j.y;const xt=Ft*Ft+at*at;if(xt<=2)return new yt(Ft,at);Gt=Math.sqrt(xt/2)}else{let et=!1;St>Number.EPSILON?Nt>Number.EPSILON&&(et=!0):St<-Number.EPSILON?Nt<-Number.EPSILON&&(et=!0):Math.sign(Zt)===Math.sign(I)&&(et=!0),et?(Ft=-Zt,at=St,Gt=Math.sqrt(R)):(Ft=St,at=Zt,Gt=Math.sqrt(R/2))}return new yt(Ft/Gt,at/Gt)}const tt=[];for(let j=0,ct=k.length,D=ct-1,Ft=j+1;j<ct;j++,D++,Ft++)D===ct&&(D=0),Ft===ct&&(Ft=0),tt[j]=W(k[j],k[D],k[Ft]);const bt=[];let Ct,dt=tt.concat();for(let j=0,ct=b.length;j<ct;j++){const D=b[j];Ct=[];for(let Ft=0,at=D.length,Gt=at-1,St=Ft+1;Ft<at;Ft++,Gt++,St++)Gt===at&&(Gt=0),St===at&&(St=0),Ct[Ft]=W(D[Ft],D[Gt],D[St]);bt.push(Ct),dt=dt.concat(Ct)}for(let j=0;j<_;j++){const ct=j/_,D=p*Math.cos(ct*Math.PI/2),Ft=g*Math.sin(ct*Math.PI/2)+m;for(let at=0,Gt=k.length;at<Gt;at++){const St=L(k[at],tt[at],Ft);ht(St.x,St.y,-D)}for(let at=0,Gt=b.length;at<Gt;at++){const St=b[at];Ct=bt[at];for(let Zt=0,Nt=St.length;Zt<Nt;Zt++){const I=L(St[Zt],Ct[Zt],Ft);ht(I.x,I.y,-D)}}}const Pt=g+m;for(let j=0;j<B;j++){const ct=u?L(y[j],dt[j],Pt):y[j];v?(E.copy(T.normals[0]).multiplyScalar(ct.x),A.copy(T.binormals[0]).multiplyScalar(ct.y),C.copy(x[0]).add(E).add(A),ht(C.x,C.y,C.z)):ht(ct.x,ct.y,0)}for(let j=1;j<=d;j++)for(let ct=0;ct<B;ct++){const D=u?L(y[ct],dt[ct],Pt):y[ct];v?(E.copy(T.normals[j]).multiplyScalar(D.x),A.copy(T.binormals[j]).multiplyScalar(D.y),C.copy(x[j]).add(E).add(A),ht(C.x,C.y,C.z)):ht(D.x,D.y,h/d*j)}for(let j=_-1;j>=0;j--){const ct=j/_,D=p*Math.cos(ct*Math.PI/2),Ft=g*Math.sin(ct*Math.PI/2)+m;for(let at=0,Gt=k.length;at<Gt;at++){const St=L(k[at],tt[at],Ft);ht(St.x,St.y,h+D)}for(let at=0,Gt=b.length;at<Gt;at++){const St=b[at];Ct=bt[at];for(let Zt=0,Nt=St.length;Zt<Nt;Zt++){const I=L(St[Zt],Ct[Zt],Ft);v?ht(I.x,I.y+x[d-1].y,x[d-1].x+D):ht(I.x,I.y,h+D)}}}G(),it();function G(){const j=s.length/3;if(u){let ct=0,D=B*ct;for(let Ft=0;Ft<Y;Ft++){const at=U[Ft];Yt(at[2]+D,at[1]+D,at[0]+D)}ct=d+_*2,D=B*ct;for(let Ft=0;Ft<Y;Ft++){const at=U[Ft];Yt(at[0]+D,at[1]+D,at[2]+D)}}else{for(let ct=0;ct<Y;ct++){const D=U[ct];Yt(D[2],D[1],D[0])}for(let ct=0;ct<Y;ct++){const D=U[ct];Yt(D[0]+B*d,D[1]+B*d,D[2]+B*d)}}i.addGroup(j,s.length/3-j,0)}function it(){const j=s.length/3;let ct=0;Mt(k,ct),ct+=k.length;for(let D=0,Ft=b.length;D<Ft;D++){const at=b[D];Mt(at,ct),ct+=at.length}i.addGroup(j,s.length/3-j,1)}function Mt(j,ct){let D=j.length;for(;--D>=0;){const Ft=D;let at=D-1;at<0&&(at=j.length-1);for(let Gt=0,St=d+_*2;Gt<St;Gt++){const Zt=B*Gt,Nt=B*(Gt+1),I=ct+Ft+Zt,R=ct+at+Zt,H=ct+at+Nt,et=ct+Ft+Nt;It(I,R,H,et)}}}function ht(j,ct,D){l.push(j),l.push(ct),l.push(D)}function Yt(j,ct,D){Jt(j),Jt(ct),Jt(D);const Ft=s.length/3,at=w.generateTopUV(i,s,Ft-3,Ft-2,Ft-1);fe(at[0]),fe(at[1]),fe(at[2])}function It(j,ct,D,Ft){Jt(j),Jt(ct),Jt(Ft),Jt(ct),Jt(D),Jt(Ft);const at=s.length/3,Gt=w.generateSideWallUV(i,s,at-6,at-3,at-2,at-1);fe(Gt[0]),fe(Gt[1]),fe(Gt[3]),fe(Gt[1]),fe(Gt[2]),fe(Gt[3])}function Jt(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function fe(j){o.push(j.x),o.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return YM(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new th[s.type]().fromJSON(s)),new la(i,t.options)}}const qM={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new yt(o,r),new yt(a,l),new yt(c,d)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],d=t[i*3+1],h=t[i*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],m=t[o*3],_=t[o*3+1],f=t[o*3+2];return Math.abs(a-d)<Math.abs(r-c)?[new yt(r,1-l),new yt(c,1-h),new yt(u,1-g),new yt(m,1-f)]:[new yt(a,1-l),new yt(d,1-h),new yt(p,1-g),new yt(_,1-f)]}};function YM(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Zh extends _n{constructor(t=new hc([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(r,2));function c(d){const h=s.length/3,u=d.extractPoints(e);let p=u.shape;const g=u.holes;Ps.isClockWise(p)===!1&&(p=p.reverse());for(let _=0,f=g.length;_<f;_++){const w=g[_];Ps.isClockWise(w)===!0&&(g[_]=w.reverse())}const m=Ps.triangulateShape(p,g);for(let _=0,f=g.length;_<f;_++){const w=g[_];p=p.concat(w)}for(let _=0,f=p.length;_<f;_++){const w=p[_];s.push(w.x,w.y,0),o.push(0,0,1),r.push(w.x,w.y)}for(let _=0,f=m.length;_<f;_++){const w=m[_],x=w[0]+h,v=w[1]+h,T=w[2]+h;i.push(x,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return jM(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new Zh(i,t.curveSegments)}}function jM(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class so extends _n{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const d=[],h=new O,u=new O,p=[],g=[],m=[],_=[];for(let f=0;f<=i;f++){const w=[],x=f/i;let v=0;f===0&&r===0?v=.5/e:f===i&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const A=T/e;h.x=-t*Math.cos(s+A*o)*Math.sin(r+x*a),h.y=t*Math.cos(r+x*a),h.z=t*Math.sin(s+A*o)*Math.sin(r+x*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),_.push(A+v,1-x),w.push(c++)}d.push(w)}for(let f=0;f<i;f++)for(let w=0;w<e;w++){const x=d[f][w+1],v=d[f][w],T=d[f+1][w],A=d[f+1][w+1];(f!==0||r>0)&&p.push(x,v,A),(f!==i-1||l<Math.PI)&&p.push(v,T,A)}this.setIndex(p),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(m,3)),this.setAttribute("uv",new Ae(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new so(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Kh extends _n{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],l=[],c=[],d=new O,h=new O,u=new O;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const m=g/s*o,_=p/i*Math.PI*2;h.x=(t+e*Math.cos(_))*Math.cos(m),h.y=(t+e*Math.cos(_))*Math.sin(m),h.z=e*Math.sin(_),a.push(h.x,h.y,h.z),d.x=t*Math.cos(m),d.y=t*Math.sin(m),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const m=(s+1)*p+g-1,_=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,w=(s+1)*p+g;r.push(m,_,w),r.push(_,f,w)}this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ee extends Ia{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sm,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Cm extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ZM extends Cm{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Kc=new de,Nf=new O,Of=new O;class KM{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wh,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nf),Of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Of),e.updateMatrixWorld(),Kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class JM extends KM{constructor(){super(new gm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Im extends Cm{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new JM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ff=new de;class QM{constructor(t,e,i=0,s=1/0){this.ray=new Gh(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Vh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ff.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ff),this}intersectObject(t,e=!0,i=[]){return sh(t,this,i,e),i.sort(Bf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)sh(t[s],this,i,e);return i.sort(Bf),i}}function Bf(n,t){return n.distance-t.distance}function sh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)sh(o[r],t,e,!0)}}class zf{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(yn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class t1 extends Mo{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kh);const $f={type:"change"},Jh={type:"start"},Lm={type:"end"},al=new Gh,Hf=new Mi,e1=Math.cos(70*t_.DEG2RAD),an=new O,On=2*Math.PI,Oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jc=1e-6;class n1 extends t1{constructor(t,e=null){super(t,e),this.state=Oe.NONE,this.enabled=!0,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:tr.ROTATE,MIDDLE:tr.DOLLY,RIGHT:tr.PAN},this.touches={ONE:Wo.ROTATE,TWO:Wo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new fo,this._lastTargetPosition=new O,this._quat=new fo().setFromUnitVectors(t.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zf,this._sphericalDelta=new zf,this._scale=1,this._panOffset=new O,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new O,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=s1.bind(this),this._onPointerDown=i1.bind(this),this._onPointerUp=o1.bind(this),this._onContextMenu=u1.bind(this),this._onMouseWheel=l1.bind(this),this._onKeyDown=c1.bind(this),this._onTouchStart=d1.bind(this),this._onTouchMove=h1.bind(this),this._onMouseDown=r1.bind(this),this._onMouseMove=a1.bind(this),this._interceptControlDown=f1.bind(this),this._interceptControlUp=p1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($f),this.update(),this.state=Oe.NONE}update(t=null){const e=this.object.position;an.copy(e).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=On:i>Math.PI&&(i-=On),s<-Math.PI?s+=On:s>Math.PI&&(s-=On),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),e.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=an.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(al.origin.copy(this.object.position),al.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(al.direction))<e1?this.object.lookAt(this.target):(Hf.setFromNormalAndCoplanarPoint(this.object.up,this.target),al.intersectPlane(Hf,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Jc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jc||this._lastTargetPosition.distanceToSquared(this.target)>Jc?(this.dispatchEvent($f),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?On/60*this.autoRotateSpeed*t:On/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){an.setFromMatrixColumn(e,0),an.multiplyScalar(-t),this._panOffset.add(an)}_panUp(t,e){this.screenSpacePanning===!0?an.setFromMatrixColumn(e,1):(an.setFromMatrixColumn(e,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(t),this._panOffset.add(an)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;an.copy(s).sub(this.target);let o=an.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,r=i.width,a=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(On*this._rotateDelta.x/e.clientHeight),this._rotateUp(On*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(On*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-On*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(On*this._rotateDelta.x/e.clientHeight),this._rotateUp(On*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function i1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function s1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function o1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lm),this.state=Oe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function r1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case tr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Oe.DOLLY;break;case tr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Oe.ROTATE}break;case tr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Oe.PAN}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(Jh)}function a1(n){switch(this.state){case Oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function l1(n){this.enabled===!1||this.enableZoom===!1||this.state!==Oe.NONE||(n.preventDefault(),this.dispatchEvent(Jh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Lm))}function c1(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function d1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Wo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Oe.TOUCH_ROTATE;break;case Wo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Oe.TOUCH_PAN;break;default:this.state=Oe.NONE}break;case 2:switch(this.touches.TWO){case Wo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Oe.TOUCH_DOLLY_PAN;break;case Wo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Oe.TOUCH_DOLLY_ROTATE;break;default:this.state=Oe.NONE}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(Jh)}function h1(n){switch(this._trackPointer(n),this.state){case Oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Oe.NONE}}function u1(n){this.enabled!==!1&&n.preventDefault()}function f1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function p1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class m1 extends gn{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new yt(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}}const Ho=new O,Gf=new de,Vf=new de,Wf=new O,Xf=new O;class g1{constructor(t={}){const e=this;let i,s,o,r;const a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(g,m){g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),m.parent===null&&m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),Gf.copy(m.matrixWorldInverse),Vf.multiplyMatrices(m.projectionMatrix,Gf),d(g,g,m),p(g)},this.setSize=function(g,m){i=g,s=m,o=i/2,r=s/2,l.style.width=g+"px",l.style.height=m+"px"};function c(g){g.isCSS2DObject&&(g.element.style.display="none");for(let m=0,_=g.children.length;m<_;m++)c(g.children[m])}function d(g,m,_){if(g.visible===!1){c(g);return}if(g.isCSS2DObject){Ho.setFromMatrixPosition(g.matrixWorld),Ho.applyMatrix4(Vf);const f=Ho.z>=-1&&Ho.z<=1&&g.layers.test(_.layers)===!0,w=g.element;w.style.display=f===!0?"":"none",f===!0&&(g.onBeforeRender(e,m,_),w.style.transform="translate("+-100*g.center.x+"%,"+-100*g.center.y+"%)translate("+(Ho.x*o+o)+"px,"+(-Ho.y*r+r)+"px)",w.parentNode!==l&&l.appendChild(w),g.onAfterRender(e,m,_));const x={distanceToCameraSquared:h(_,g)};a.objects.set(g,x)}for(let f=0,w=g.children.length;f<w;f++)d(g.children[f],m,_)}function h(g,m){return Wf.setFromMatrixPosition(g.matrixWorld),Xf.setFromMatrixPosition(m.matrixWorld),Wf.distanceToSquared(Xf)}function u(g){const m=[];return g.traverseVisible(function(_){_.isCSS2DObject&&m.push(_)}),m}function p(g){const m=u(g).sort(function(f,w){if(f.renderOrder!==w.renderOrder)return w.renderOrder-f.renderOrder;const x=a.objects.get(f).distanceToCameraSquared,v=a.objects.get(w).distanceToCameraSquared;return x-v}),_=m.length;for(let f=0,w=m.length;f<w;f++)m[f].element.style.zIndex=_-f}}}const on=1/25.4,rn=n=>Math.round(n*100)/100,va=150*on,La=["Hartwell","Foxton","Kilworth","Brampton","Harrington"],Fi={loglap:{label:"22mm Loglap",note:"Horizontal boards, hand painted",record:"22mm Loglap",colours:"paint"},heavy:{label:"15mm Heavy Duty",note:"Vertical boards, hand painted",record:"Heavy Duty T&G",colours:"paint"},cedar:{label:"Cedar",note:"Vertical boards, UV clear coat",record:"Western Red Cedar",colours:null},composite:{label:"Composite",note:"Vertical boards, colour through",record:"Composite",colours:"composite"}},Bi={essential:{label:"Essential",laminate:!1,includes:n=>["Fully insulated walls, roof and floor","EPDM rubber roof",...n==="composite"?[]:[n==="cedar"?"UV protective clear coat applied":"Hand painted finish"],"Timber lined inside"]},plus:{label:"Plus",laminate:!0,includes:()=>["Everything in Essential","Wall mounted electrical package","Laminate flooring"]},ultimate:{label:"Ultimate",laminate:!0,includes:()=>["Everything in Essential","Spotlight electrical package","Laminate flooring","Plasterboard internals, decorated, with skirting and architrave"]}},Fl={"Portland Oak":10192751,"Terra Oak":9799023,"Everest Oak":11370578,"Nordic Oak":12434098},oh={Stone:"#7d858c",Granite:"#3e4247",Oak:"#857d73","Silver Birch":"#c4b8ac",Walnut:"#8a6236"},xa={Anthracite:"#343642","Battleship Grey":"#44555f",Black:"#1a1a1b","Forest Green":"#4b5b51","French Grey":"#bcc1a1",Gardenia:"#fff9e3","Light Grey":"#a9b0b8","Sage Green":"#90a39a"},Bl={model:"Hartwell",length:14,depth:8,clad:"loglap",colour:"Anthracite",pack:"essential",floor:"Portland Oak",base:!1,metres:!1},zl={Hartwell:[14,8],Foxton:[12,8],Kilworth:[12,8],Brampton:[8,8],Harrington:[8,8]},$l={full:"Fully glazed",half:"Half glazed",solid:"Solid"},or=n=>n.glass??"full",rh=1930,Qc=(n,t,e={})=>({kind:"door",type:t>1e3?"upvc_french_door":"upvc_door",label:n,widthIn:rn(t*on),heightIn:rn(rh*on),fromLeftIn:0,hinges:"R",...e}),ll=(n,t,e,i={})=>({kind:"window",type:"upvc_window",label:n,widthIn:rn(t*on),heightIn:rn(e*on),fromLeftIn:0,opening:!1,hinges:"R",...i}),pn={win1000:{label:"Full height window",size:"1000 × 1930mm",from:"Hartwell and Kilworth",make:()=>ll("Full height window",1e3,rh)},win600:{label:"Slim opening window",size:"600 × 1930mm",from:"Foxton",make:()=>ll("Slim opening window",600,rh,{opening:!0})},winLeaded:{label:"Leaded window",size:"1200 × 1000mm",from:"Harrington",make:()=>ll("Leaded window",1200,1e3,{opening:!0,casement:!0,leaded:!0,sillIn:rn(930*on)})},corner:{label:"Corner window",size:"1200 + 600mm",from:"Brampton",make:()=>ll("Corner window",1200,1e3,{opening:!0,sillIn:rn(930*on),lightIn:rn(620*on)})},doorDouble:{label:"Double doors",size:"1500 × 1930mm",from:"Hartwell, Foxton and Kilworth",make:()=>Qc("Double doors",1500)},doorLeaded:{label:"Leaded double doors",size:"1500 × 1930mm",from:"Harrington",make:()=>Qc("Leaded double doors",1500,{leaded:!0,glass:"half"})},doorSingle:{label:"Single door",size:"762 × 1930mm",from:"Brampton",make:()=>Qc("Single door",762)}};function Qh(n,t,e){const i=n.walls.front.frameLengthIn,s=n.walls[t].frameLengthIn,o=t==="right",r={...pn.corner.make(),corner:o?"R":"L",id:e},a={...pn.corner.make(),widthIn:rn(600*on),opening:!1,corner:o?"L":"R",id:e};delete a.lightIn,r.fromLeftIn=o?rn(i-r.widthIn):0,a.fromLeftIn=o?0:rn(s-a.widthIn),n.walls.front.openings.push(r),n.walls[t].openings.push(a)}function Pm(n){const t=n.length*12,e=n.depth*12,i=h=>({frameLengthIn:rn(h),openings:[]}),s=n.model==="Harrington",o=n.model==="Foxton"?{front:24,back:4,left:0,right:0}:s?{front:24,back:1,left:4,right:4}:{front:6,back:4,left:6,right:6},r={roof:s?"apex":"pent",eavesMm:2019,ridgeMm:s?2310:2223,covering:"EPDM rubber",studio:{model:n.model,overhangIn:o},walls:{front:i(t),back:i(t),left:i(e),right:i(e)}},a=(h,u,p,g)=>{u.fromLeftIn=rn(p-u.widthIn/2),u.id=g,r.walls[h].openings.push(u)},l=va,c=1e3*on,d=1500*on;if(n.model==="Hartwell"||n.model==="Foxton"){const h=n.model==="Foxton"?"win600":"win1000",u=(t-d)/2;a("front",pn[h].make(),u/2,"s1"),a("front",pn.doorDouble.make(),t/2,"s0"),a("front",pn[h].make(),t-u/2,"s2")}else if(n.model==="Kilworth"){const h=t-l-c/2;a("front",pn.doorDouble.make(),Math.min(t/2,h-c/2-l-d/2),"s0"),a("front",pn.win1000.make(),h,"s1"),a("right",pn.win1000.make(),l+c/2,"s2")}else if(n.model==="Brampton"){const h=pn.doorSingle.make();h.hinges="L",a("front",h,l+h.widthIn/2,"s0"),Qh(r,"right","s1")}else a("front",pn.doorLeaded.make(),t/2,"s0"),a("left",pn.winLeaded.make(),e/2,"s1");return Dm(r,n)}function Dm(n,t){const e=n.studio,i=Fi[t.clad];return n.cladding=i.record,n.treatment=i.colours?t.colour:"UV protective clear coat",e.boards=t.clad==="loglap"?"horizontal":"vertical",e.pack=t.pack,e.floor=Bi[t.pack].laminate?t.floor:"Timber boards",e.groundScrews=t.base,e.units=t.metres?"m":"ft",e.soldFt=[t.length,t.depth],n}function Um(n,t=Object.keys(xa),e=Object.keys(oh)){const i=Fi[n.clad].colours==="paint"?t:Fi[n.clad].colours?e:[];i.length&&!i.includes(n.colour)&&(n.colour=i[0])}function Bs(n){var o;const t=JSON.parse(JSON.stringify(n)),e={L:"R",R:"L"},i=r=>r==="left"?"right":r==="right"?"left":r,s=r=>({frameLengthIn:t.walls[r].frameLengthIn,openings:t.walls[r].openings.map(a=>({...a,fromLeftIn:rn(t.walls[r].frameLengthIn-a.fromLeftIn-a.widthIn),hinges:e[a.hinges??""]??a.hinges,...a.corner?{corner:e[a.corner]}:{}}))});return t.walls={front:s("front"),back:s("back"),left:s("right"),right:s("left")},(o=t.studio)!=null&&o.outside&&(t.studio.outside=t.studio.outside.map(r=>({...r,wall:i(r.wall),atIn:rn(t.walls[i(r.wall)].frameLengthIn-r.atIn)}))),t}const qf=n=>{var t;return ce.map(e=>n.walls[e].openings.map(i=>`${i.label}@${Math.round(i.fromLeftIn*5)}`).sort().join()).join("|")+(((t=n.studio)==null?void 0:t.outside)??[]).map(e=>`${e.kind}${e.wall}${Math.round(e.atIn*5)}`).sort().join()},Yf=n=>qf(Bs(n))!==qf(n),Gn=n=>({ok:!1,why:n}),mo={ok:!0},Vn={light:{label:"Up/down light",note:"Outside wall light",widthIn:90*on,clear:50*on,most:12},ac:{label:"Air conditioning",note:"Unit outside and unit inside",widthIn:900*on,clear:va,most:1}},wa={front:"front",back:"back",left:"left side",right:"right side"};function go(n,t,e,i,s=va,o=!1){var d;const r=n.walls[t].frameLengthIn,a=[[-1,0],[r,r+1]];for(const h of n.walls[t].openings)h!==i&&a.push([h.fromLeftIn,h.fromLeftIn+h.widthIn]);if(o){for(const h of((d=n.studio)==null?void 0:d.outside)??[])if(h!==i&&h.wall===t){const u=Vn[h.kind].widthIn/2;a.push([h.atIn-u,h.atIn+u])}}a.sort((h,u)=>h[0]-u[0]);const l=[];let c=a[0][1];for(const[h,u]of a.slice(1)){const p=c+s,g=h-s-e;g>=p-.05&&l.push([p,Math.max(p,g)]),c=Math.max(c,u)}return l}const ya=(n,t)=>n.map(([e,i])=>Math.min(Math.max(t,e),i)).sort((e,i)=>Math.abs(e-t)-Math.abs(i-t))[0]??null,Hl=n=>{const t=[...n].sort((e,i)=>i[1]-i[0]-(e[1]-e[0]))[0];return t?(t[0]+t[1])/2:null},bo=(n,t)=>{for(const e of ce){const i=n.walls[e].openings.findIndex(s=>s.id===t);if(i>=0)return{wall:e,i,o:n.walls[e].openings[i]}}return null};function km(n,t,e,i){var l,c;const s=(c=(l=n.studio)==null?void 0:l.outside)==null?void 0:c.find(d=>d.id===t);if(s){const d=Vn[s.kind],h=go(n,e,d.widthIn,s,d.clear,!0),u=i===null?Hl(h):ya(h,i);return u===null?Gn("There's no room on that wall, so it stays where it is."):(s.wall=e,s.atIn=rn(u+d.widthIn/2),mo)}const o=bo(n,t);if(!o)return Gn("That's no longer there.");if(o.o.corner)return Gn("A corner window stays on its corner.");const r=go(n,e,o.o.widthIn,o.o),a=i===null?Hl(r):ya(r,i);return a===null?Gn("There's no room on that wall, so it stays where it is."):(n.walls[o.wall].openings.splice(o.i,1),o.o.fromLeftIn=rn(a),n.walls[e].openings.push(o.o),yr(n),mo)}function yr(n){var t;for(const e of[...((t=n.studio)==null?void 0:t.outside)??[]]){const i=Vn[e.kind],s=ya(go(n,e.wall,i.widthIn,e,i.clear,!0),e.atIn-i.widthIn/2);s!==null?e.atIn=rn(s+i.widthIn/2):n.studio.outside.splice(n.studio.outside.indexOf(e),1)}}const Gl=(n,t)=>{if(ce.some(a=>n.walls[a].openings.some(l=>l.corner)))return!1;const e=n.walls.front.frameLengthIn,i=n.walls[t].frameLengthIn,s=1200*on+va,o=600*on+va,r=t==="right";return!n.walls.front.openings.some(a=>r?a.fromLeftIn+a.widthIn>e-s+.05:a.fromLeftIn<s-.05)&&!n.walls[t].openings.some(a=>r?a.fromLeftIn<o-.05:a.fromLeftIn+a.widthIn>i-o+.05)};function _1(n,t,e,i){var r;const s=["front","right","back","left"],o=s.map((a,l)=>s[(s.indexOf(e)+l)%4]);if(t==="light"||t==="ac"){const a=Vn[t],l=(r=n.studio).outside??(r.outside=[]);if(l.filter(c=>c.kind===t).length>=a.most)return Gn(t==="ac"?"Air conditioning is already on this design.":"That's as many lights as we can show. Tell us about any more when you ask for a quote.");for(const c of t==="ac"&&e==="front"?["back","left","right","front"]:o){const d=go(n,c,a.widthIn,null,a.clear,!0);if(!d.length)continue;let h=null;if(t==="light")for(const u of n.walls[c].openings.filter(p=>p.kind==="door"))for(const p of[u.fromLeftIn+u.widthIn+500*on,u.fromLeftIn-500*on]){const g=ya(d,p-a.widthIn/2);h===null&&g!==null&&Math.abs(g+a.widthIn/2-p)<450*on&&!l.some(m=>m.kind==="light"&&m.wall===c&&Math.abs(m.atIn-g)<700*on)&&(h=g)}if(h??(h=Hl(d)),h!==null)return l.push({kind:t,wall:c,atIn:rn(h+a.widthIn/2),id:i}),{ok:!0,wall:c}}return Gn("There's no clear wall left for that. Move or take something off first.")}if(t==="corner"){const a=["right","left"].filter(l=>Gl(n,l)).sort((l,c)=>e==="left"?l==="left"?-1:1:l==="right"?-1:c==="right"?1:0)[0];return a?(Qh(n,a,i),yr(n),{ok:!0,wall:"front"}):Gn("A corner window needs a clear front corner, and a studio can have one. Move or take something off first.")}for(const a of o){const l=pn[t].make(),c=Hl(go(n,a,l.widthIn,null));if(c!==null)return l.fromLeftIn=rn(c),l.id=i,n.walls[a].openings.push(l),yr(n),{ok:!0,wall:a}}return Gn("There's no clear wall left for that. Move or take something off first.")}const v1=(n,t)=>t==="corner"?Gl(n,"left")||Gl(n,"right"):ce.some(e=>go(n,e,pn[t].make().widthIn,null).length);function x1(n,t){var s,o;const e=((o=(s=n.studio)==null?void 0:s.outside)==null?void 0:o.findIndex(r=>r.id===t))??-1;if(e>=0)return n.studio.outside.splice(e,1),mo;const i=bo(n,t);if(!i)return Gn("That's no longer there.");if(i.o.kind==="door"&&ce.reduce((r,a)=>r+n.walls[a].openings.filter(l=>l.kind==="door").length,0)<2)return Gn("A studio needs at least one door, so this one stays.");for(const r of ce)n.walls[r].openings=n.walls[r].openings.filter(a=>a.id!==t);return mo}function w1(n,t,e){const i=bo(t,e);if(!i)return Gn("That's no longer there.");if(i.o.corner){const o=["left","right"].find(r=>t.walls[r].openings.some(a=>a.corner));return Gl(n,o)?(Qh(n,o,e),yr(n),mo):Gn("That corner isn't clear. Move or take something off first.")}const s=ya(go(n,i.wall,i.o.widthIn,null),i.o.fromLeftIn);return s===null?Gn("There's no room to put that back. Move or take something off first."):(n.walls[i.wall].openings.push({...i.o,fromLeftIn:rn(s)}),yr(n),mo)}function y1(n,t,e){const i=bo(n,t);return!i||i.o.kind!=="door"?Gn("That's not a door."):(i.o.glass=e,mo)}const Nm=n=>new Map(ce.flatMap(t=>n.walls[t].openings.map(e=>[e.id,{wall:t,o:e}])).reverse()),ls=n=>ce.flatMap(t=>[...n.walls[t].openings].sort((e,i)=>e.fromLeftIn-i.fromLeftIn).map(e=>({wall:t,o:e,id:e.id}))).filter((t,e,i)=>i.findIndex(s=>s.id===t.id)===e),tu=(n,t)=>ls(n).filter(e=>!Nm(t).has(e.id));function M1(n,t){var s;const e=Nm(n),i=[];for(const o of ls(t)){const r=e.get(o.id);r?!!r.o.opening!=!!o.o.opening&&i.push(`${o.o.opening?"Opening":"Fixed"} window`):i.push(`${o.o.label} added`)}for(const o of tu(n,t))i.push(`${o.o.label} taken out`);for(const o of((s=t.studio)==null?void 0:s.outside)??[])i.push(Vn[o.kind].label);return i}const b1=n=>Fm(Om(n)),Om=n=>{try{return JSON.parse(decodeURIComponent(escape(atob(n.slice(0,12e3).replace(/-/g,"+").replace(/_/g,"/")))))}catch{return null}};function Fm(n){if(!n||typeof n!="object"||!(+n.l>0)||!(+n.d>0))return null;const t=String(n.c??""),e=/cedar/i.test(t)?"cedar":/composite/i.test(t)?"composite":/heavy|15/i.test(t)?"heavy":"loglap";return{length:+n.l,depth:+n.d,clad:e,colour:typeof n.col=="string"?n.col.slice(0,30):Bl.colour,pack:/plus/i.test(n.p)?"plus":/ultimate/i.test(n.p)?"ultimate":"essential",floor:typeof n.f=="string"?n.f:Bl.floor,base:Array.isArray(n.a)&&n.a.some(i=>/ground\s*screw/i.test(String(i))),metres:n.u==="m"}}const jf=9,S1=.02;function E1(n,t,e,i,s,o){const r=[],a=[],l=[],c=Math.max(...t.flatMap(u=>[u.h0,u.h1])),d=(u,p,g)=>{const m=i/2,_=Math.max(-1,Math.min(1,(p-g*i-m)/m)),f=Math.sqrt(Math.max(0,1-_*_));r.push(u,p,S1+s*f);const w=_*.8/m,x=Math.max(.35,f)/s,v=Math.hypot(w,x);a.push(0,w/v,x/v),l.push((u+g*17.3)/o.w,p/o.h)};for(let u=0;u*i<c;u++){const p=u*i,g=p+i,m=[p,g,...e.flatMap(f=>[f.v0,f.v1]).filter(f=>f>p+.01&&f<g-.01)].sort((f,w)=>f-w),_=Array.from({length:jf+1},(f,w)=>p+i/2*(1-Math.cos(Math.PI*w/jf)));for(let f=0;f<m.length-1;f++){const w=m[f],x=m[f+1],v=(w+x)/2,T=[w,..._.filter(M=>M>w+.01&&M<x-.01),x],A=e.filter(M=>v>M.v0&&v<M.v1).sort((M,y)=>M.u0-y.u0),E=[];let C=0;for(const M of A)M.u0>C&&E.push([C,M.u0]),C=Math.max(C,M.u1);C<n&&E.push([C,n]);for(const[M,y]of E)for(const b of t){const P=Math.max(M,b.u0),U=Math.min(y,b.u1);if(U-P<.01)continue;const k=(b.h1-b.h0)/(b.u1-b.u0),L=Y=>b.h0+k*(Y-b.u0),B=[P,U,...k?T.map(Y=>b.u0+(Y-b.h0)/k).filter(Y=>Y>P+.01&&Y<U-.01):[]].sort((Y,W)=>Y-W);for(let Y=0;Y<B.length-1;Y++){const W=B[Y],tt=B[Y+1],bt=L(W),Ct=L(tt);for(let dt=0;dt<T.length-1;dt++){const Pt=Math.min(T[dt],bt),G=Math.min(T[dt+1],bt),it=Math.min(T[dt],Ct),Mt=Math.min(T[dt+1],Ct);G-Pt<1e-4&&Mt-it<1e-4||(d(W,Pt,u),d(tt,it,u),d(tt,Mt,u),d(W,Pt,u),d(tt,Mt,u),d(W,G,u))}}}}}const h=new _n;return h.setAttribute("position",new Ae(r,3)),h.setAttribute("normal",new Ae(a,3)),h.setAttribute("uv",new Ae(l,2)),h}function td(n,t){const e=Math.max(2,Math.round((t-n)/22)+1);return Array.from({length:e},(i,s)=>n+(t-n)*s/(e-1))}const ah=16,lh=120,ed=5.625,Zf=96,Tl=1.2;class xn{constructor(t=1){this.seed=t,this.pos=[],this.nor=[],this.uv=[]}rnd(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}jog(){return{board:Math.floor(this.rnd()*ah),at:this.rnd()*lh,up:this.rnd()}}tri(t,e,i,s,o,r,a){this.pos.push(...t,...e,...i),this.nor.push(...s,...s,...s),this.uv.push(...o,...r,...a)}quad(t,e,i,s,o=!1,r=this.jog(),a=0){const l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],d=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]],h=Math.hypot(...d)||1,u=d.map(T=>T/h),p=T=>o?T[1]:T[0],g=T=>(o?T[0]:T[1]+a*T[0])+T[2],m=Math.min(g(t),g(e),g(i),g(s)),_=Math.max(g(t),g(e),g(i),g(s))-m,f=ed-.5,w=Math.max(1,_/f),x=r.board*ed+.25+r.up*Math.max(0,f-_/w),v=T=>[(p(T)/w+r.at)/lh,(x+(g(T)-m)/w)/(ah*ed)];this.tri(t,e,i,u,v(t),v(e),v(i)),this.tri(t,i,s,u,v(t),v(i),v(s))}board(t,e,i,s,o,r,a=!1){if(e-t<.01||s-i<.01)return;const l=this.jog();this.quad([t,i,r],[e,i,r],[e,s,r],[t,s,r],a,l),this.quad([t,i,o],[t,i,r],[t,s,r],[t,s,o],a,l),this.quad([e,i,r],[e,i,o],[e,s,o],[e,s,r],a,l),this.quad([t,s,r],[e,s,r],[e,s,o],[t,s,o],a,l),this.quad([t,i,o],[e,i,o],[e,i,r],[t,i,r],a,l)}slope(t,e,i,s,o,r,a){const l=o,c=[[t,i],[e,i],[e,s],[t,s]],d=[[t+l,i+l],[e-l,i+l],[e-l,s-l],[t+l,s-l]];for(let h=0;h<4;h++){const u=(h+1)%4;this.quad([...c[h],r],[...c[u],r],[...d[u],a],[...d[h],a],h%2===1)}}face(t,e,i,s,o,r=!1){this.quad([t,i,o],[e,i,o],[e,s,o],[t,s,o],r)}mitred(t,e,i,s,o,r,a,l,c,d){const h=[[t-o,i-a],[e+r,i-a],[e+r,s+l],[t-o,s+l]],u=[[t,i],[e,i],[e,s],[t,s]],p=[a,r,l,o];for(let g=0;g<4;g++){if(p[g]<.05)continue;const m=(g+1)%4,_=g%2===1;this.quad([...h[g],d],[...h[m],d],[...u[m],d],[...u[g],d],_),this.quad([...h[g],c],[...h[m],c],[...h[m],d],[...h[g],d],_),this.quad([...u[m],c],[...u[g],c],[...u[g],d],[...u[m],d],_)}}disc(t,e,i,s,o,r=12){for(let a=0;a<r;a++){const l=a/r*Math.PI*2,c=(a+1)/r*Math.PI*2,d=[t+i*Math.cos(l),e+i*Math.sin(l)],h=[t+i*Math.cos(c),e+i*Math.sin(c)];this.tri([t,e,o],[...d,o],[...h,o],[0,0,1],[0,0],[0,0],[0,0]),this.quad([...d,s],[...h,s],[...h,o],[...d,o])}}poly(t,e,i){for(let s=1;s<t.length-1;s++)this.tri([...t[0],i],[...t[s],i],[...t[s+1],i],[0,0,1],[0,0],[0,0],[0,0]);t.forEach((s,o)=>{const r=t[(o+1)%t.length];this.quad([...s,e],[...r,e],[...r,i],[...s,i])})}get empty(){return!this.pos.length}geometry(){const t=new _n;return t.setAttribute("position",new Ae(this.pos,3)),t.setAttribute("normal",new Ae(this.nor,3)),t.setAttribute("uv",new Ae(this.uv,2)),t}}const nd=(n=1)=>({timber:new xn(n),glass:new xn,iron:new xn,stud:new xn,dark:new xn}),T1={d_elkington:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"raised",hinges:["strap","strap","strap"],hingeAt:[.045,.225,.962]},d_elkcorner:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"raised",hinges:["strap","butterfly","strap"],hingeAt:[.045,.5,.962]},d_welford:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.045,.225,.962]},d_kelmarsh:{stile:3.2,top:3.1,bottom:5.5,glassFrom:5.5,rows:5,cols:2,mid:0,panel:"none",hinges:["strap","butterfly","strap"],hingeAt:[.04,.47,.962]},d_dodd:{stile:3.4,top:3.1,bottom:5.3,glassFrom:33.5,rows:2,cols:2,mid:3.8,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.05,.445,.955]},d_stamford:{stile:3.4,top:3.1,bottom:5.3,glassFrom:30.5,rows:3,cols:2,mid:3.8,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.05,.4,.955]}},A1={w_elkington:{rows:1,cols:1},w_welford:{rows:1,cols:1},w_kelmarsh:{rows:3,cols:2},w_stamford:{rows:2,cols:2},w_dodd:{rows:2,cols:2}},ws=.85,Ma=.32;function Bm(n,t,e,i,s,o,r,a){const l=(e-t-ws*(r-1))/r,c=(s-i-ws*(o-1))/o,d=a-.62;for(let p=1;p<r;p++)n.timber.board(t+p*l+(p-1)*ws,t+p*(l+ws),i,s,d-.3,a-.06,!0);for(let p=1;p<o;p++)n.timber.board(t,e,i+p*c+(p-1)*ws,i+p*(c+ws),d-.3,a-.06);for(let p=0;p<r;p++)for(let g=0;g<o;g++){const m=t+p*(l+ws),_=i+g*(c+ws);n.timber.slope(m,m+l,_,_+c,r>1||o>1?.3:.5,a-(r>1||o>1?.06:0),d)}const h=d-.02,u=(p,g)=>[(p-t)/(e-t),(g-i)/(s-i)];n.glass.tri([t,i,h],[e,i,h],[e,s,h],[0,0,1],u(t,i),u(e,i),u(e,s)),n.glass.tri([t,i,h],[e,s,h],[t,s,h],[0,0,1],u(t,i),u(e,s),u(t,s))}function R1(n,t,e,i,s){const o=Ma,r=n.iron,a=o-.02,l=o+.16,c=(u,p,g,m=l)=>r.board(Math.min(t+i*u,t+i*p),Math.max(t+i*u,t+i*p),e-g,e+g,a-.2,m);c(-1.05,-.12,1.2);for(const u of[-1,1])r.disc(t-i*.58,e+u*1.42,.42,a-.2,l),r.disc(t-i*.58,e+u*1.95,.24,a-.2,l);c(-.16,.16,1.05,l+.16),c(.1,1.5,.62);for(const u of[-1,1])r.disc(t+i*.7,e+u*.85,.46,a,l),r.disc(t+i*1.5,e+u*.62,.4,a,l);for(const[u,p]of[[-.58,.6],[-.58,-.6],[.75,.5],[.75,-.5]])n.stud.disc(t+i*u,e+p,.13,l,l+.07,8);if(!s)return;const d=9.2,h=[[t+i*1.4,e-.34],[t+i*d,e-.24],[t+i*d,e+.24],[t+i*1.4,e+.34]];r.poly(i>0?h:h.reverse(),a,l),r.disc(t+i*(d+.1),e+.42,.36,a,l),r.disc(t+i*(d+.1),e-.42,.36,a,l),r.disc(t+i*(d+.55),e,.34,a,l);for(const u of[2.6,6])n.stud.disc(t+i*u,e,.13,l,l+.07,8)}function ch(n,t,e,i){const s=n.iron,o=Ma-.05,r=Ma+.18;s.board(t-.52,t+.52,e-2.1,e+2.1,o,r);for(const l of[-1,1])s.disc(t,e+l*2.2,.74,o,r),s.disc(t-.55,e+l*2.75,.36,o,r),s.disc(t+.55,e+l*2.75,.36,o,r),s.poly(l>0?[[t-.4,e+2.8],[t+.4,e+2.8],[t,e+4]]:[[t+.4,e-2.8],[t-.4,e-2.8],[t,e-4]],o,r);s.disc(t,e+.55,.5,r,r+.9);const a=[[t-i*.3,e+.25],[t+i*2.2,e+.42],[t+i*3.5,e+.1],[t+i*3.7,e+.45],[t+i*2.3,e+.9],[t-i*.3,e+.85]];s.poly(i>0?a:a.reverse(),r+.75,r+1.1)}function C1(n,t,e,i,s,o){const r=n.timber,a=Ma,l=-1.3,c=e+t.stile,d=i-t.stile,h=s+t.glassFrom,u=o-t.top;if(r.board(e,c,s,o,l,a,!0),r.board(d,i,s,o,l,a,!0),r.board(c,d,u,o,l,a-.015),r.board(c,d,s,s+t.bottom,l,a-.015),Bm(n,c,d,h,u,t.rows,t.cols,a),t.panel==="none")return;const p=s+t.bottom,g=h-t.mid;if(r.board(c,d,g,h,l,a-.015),t.panel==="raised"){const m=a-.62;r.slope(c,d,p,g,.45,a-.015,m),r.slope(c+.45,d-.45,p+.45,g-.45,1.35,m,a-.12),r.face(c+1.8,d-1.8,p+1.8,g-1.8,a-.12)}else{const m=a-.5,_=Math.max(2,Math.round((d-c)/3.7)),f=(d-c)/_;n.dark.face(c,d,p,g,m-.25);for(let w=0;w<_;w++)r.board(c+w*f+.05,c+(w+1)*f-.05,p,g,m-.25,m,!0);r.slope(c,d,p,g,.32,a-.015,m+.02)}}function I1(n,t,e,i,s){const o=T1[t],r=e.u1-e.u0>36,a=s.left,l=s.right,c=.12;n.timber.board(e.u0-a,e.u0,e.v0-.5,e.v1+.9,-.7,.42,!0),n.timber.board(e.u1,e.u1+l,e.v0-.5,e.v1+.9,-.7,.42,!0),n.timber.board(e.u0,e.u1,e.v1,e.v1+.9,-.7,.42),n.timber.board(e.u0,e.u1,e.v0-.5,e.v0,-.9,.5),n.timber.board(e.u0-a,e.u1+l,e.v1+.9,e.v1+1.6,-.2,1);const d=(e.u0+e.u1)/2,h=e.v1-e.v0,u=r?[[e.u0+c,d-c/2,!0],[d+c/2,e.u1-c,!1]]:[[e.u0+c,e.u1-c,(i??"R")==="L"]];for(const[p,g,m]of u)C1(n,o,p,g,e.v0+c,e.v1-c),o.hinges.forEach((_,f)=>R1(n,m?p:g,e.v0+h*o.hingeAt[f],m?1:-1,_==="strap"));if(r)ch(n,u[1][0]+o.stile/2,e.v0+38.5,1);else{const p=u[0][2];ch(n,p?u[0][1]-o.stile/2:u[0][0]+o.stile/2,e.v0+38.5,p?-1:1)}}function L1(n,t,e,i,s,o=!1){const r=A1[t],a=n.timber,l=.14,c=1.85;a.mitred(e.u0,e.u1,e.v0,e.v1,s.left,s.right,1.5,1.5,-.7,.5),a.board(e.u0-s.left,e.u1+s.right,e.v0-1.5,e.v0-.75,.4,.95);const d=e.u0+l,h=e.u1-l,u=e.v0+l,p=e.v1-l-(i?.25:0),g=Ma+(i?.12:0),m=-1;i&&!o&&n.dark.face(e.u0,e.u1,e.v1-.6,e.v1,m-.02);const _=[a.pos.length,n.glass.pos.length];if(a.board(d,d+c,u,p,m,g,!0),a.board(h-c,h,u,p,m,g,!0),a.board(d+c,h-c,p-c,p,m,g-.015),a.board(d+c,h-c,u,u+c,m,g-.015),Bm(n,d+c,h-c,u+c,p-c,r.rows,r.cols,g),i&&o&&(Ui(a,_[0],p,14),Ui(n.glass,_[1],p,14)),i)for(const f of[.22,.78]){const w=d+(h-d)*f;n.stud.board(w-1.1,w+1.1,p-.05,p+.42,g-.3,g+.14)}}function Ui(n,t,e,i){const s=Math.tan(i*Math.PI/180);for(let o=t;o<n.pos.length;o+=3)n.pos[o+2]+=Math.max(0,e-n.pos[o+1])*s}function P1(n,t,e){const i=new xn,s=t/3*2;i.pos=n.pos.splice(t),i.nor=n.nor.splice(t),i.uv=n.uv.splice(s);for(let o=0;o<i.pos.length;o+=3)i.pos[o]-=e;return i}function D1(n,t,e){const i=n.timber,s=-.5,o=.62;i.mitred(t.u0,t.u1,t.v0,t.v1,Math.min(.75,e.left),Math.min(.75,e.right),.9,.75,-.6,.2),i.mitred(t.u0+o,t.u1-o,t.v0+o,t.v1-o,o,o,o,o,-.6,.06),Vl(n,t.u0+o,t.u1-o,t.v0+o,t.v1-o,s)}function Vl(n,t,e,i,s,o){n.glass.tri([t,i,o],[e,i,o],[e,s,o],[0,0,1],[0,0],[1,0],[1,1]),n.glass.tri([t,i,o],[e,s,o],[t,s,o],[0,0,1],[0,0],[1,1],[0,1])}const U1=n=>n===3?1:n===4?2:0;function k1(n,t,e,i,s,o=!1){const r=n.timber,a=Math.min(1.1,s.left),l=Math.min(1.1,s.right),c=1.25,d=.34,h=1.7;r.mitred(t.u0+c,t.u1-c,t.v0+c,t.v1-c,c+a,c+l,c+.4,c+.4,-1,d),r.board(t.u0-a-.5,t.u1+l+.5,t.v0-1.1,t.v0-.25,-.5,1.25);const u=t.u0+c,p=t.u1-c,g=t.v0+c,m=t.v1-c,_=(p-u-h*(e-1))/e;for(let f=1;f<e;f++)r.board(u+f*_+(f-1)*h,u+f*(_+h),g,m,-1,d,!0);for(let f=0;f<e;f++){const w=u+f*(_+h),x=w+_;if(!i||f!==U1(e)){r.slope(w,x,g,m,.35,d,d-.55),Vl(n,w,x,g,m,d-.6);continue}const v=1.75,T=.75,A=w-T,E=x+T,C=g-T,M=m+T*.7,y=d+.75,b=y-.6,P=[r.pos.length,n.glass.pos.length];r.board(A,A+v,C,M,d,y,!0),r.board(E-v,E,C,M,d,y,!0),r.board(A+v,E-v,M-v,M,d,y-.015),r.board(A+v,E-v,C,C+v,d,y-.015),r.slope(A+v,E-v,C+v,M-v,.4,y,b),Vl(n,A+v,E-v,C+v,M-v,b-.02),o&&(Ui(r,P[0],M,16),Ui(n.glass,P[1],M,16));for(const U of[.22,.78]){const k=A+(E-A)*U;n.stud.board(k-1.1,k+1.1,M-.05,M+.4,y-.4,y+.08)}}}function N1(n,t,e,i,s,o){const r=n.stud,a=s>12?1.2:1,l=d=>t+i*d;r.board(Math.min(l(-.95),l(-.05)),Math.max(l(-.95),l(-.05)),e-2.1*a,e+2.1*a,o-.1,o+.14),r.board(Math.min(l(-.12),l(.3)),Math.max(l(-.12),l(.3)),e-.95*a,e+.95*a,o,o+.3);const c=[[l(.2),e-.95*a],[l(s-.3),e-.34],[l(s),e-.16],[l(s),e+.16],[l(s-.3),e+.34],[l(.2),e+.95*a]];r.poly(i>0?c:c.reverse(),o-.05,o+.13);for(const[d,h]of[[s*.96,0],[s*.52,0],[s*.2,.4],[s*.2,-.4],[-.5,1.4*a],[-.5,-1.4*a]])n.iron.disc(l(d),e+h,.13,o+.1,o+.17,7)}function O1(n,t,e,i,s,o){const r=n.stud,a=c=>t+i*c,l=(c,d,h,u,p)=>r.board(Math.min(a(c),a(d)),Math.max(a(c),a(d)),h,u,o-.1,p);l(-1.35,.15,e-1.9,e+1.9,o+.12);for(const c of[-1,1])r.disc(a(-.6),e+c*2.2,.75,o-.1,o+.12),r.disc(a(-.6),e+c*1.55,.55,o,o+.75),l(-1,-.2,e+c*1.55-.4,e+c*1.55+.4,o+.6);l(-1,1.2,e-.95,e+.95,o+.62),l(.2,s-.5,e-.95,e+.95,o+.26),r.disc(a(s-.5),e,.95,o-.05,o+.26);for(const c of[2.6,s*.36,s*.68,s-.9])n.iron.disc(a(c),e,c<3?.3:.16,o+.24,o+(c<3?.42:.3),8)}function F1(n,t,e,i){const s=n.timber,o=.22,r=.16,a=(t.u0+t.u1)/2,l=t.v1-t.v0,c=e.ironwork==="tee9"?3.6:4.4;n.dark.face(t.u0,t.u1,t.v0,t.v1,-.72);const d=e.pair?[[t.u0+r,a-r*.6,!0],[a+r*.6,t.u1-r,!1]]:[[t.u0+r,t.u1-r,e.hinges==="L"]],h=1.45,u=v=>v?s.board(t.u0-Math.min(h,i.left),t.u0,t.v0-.4,t.v1+.3,-.5,.24,!0):s.board(t.u1,t.u1+Math.min(h,i.right),t.v0-.4,t.v1+.3,-.5,.24,!0);for(const[v,T,A]of d){e.strips&&u(A);const E=e.stable?[[t.v0+r,t.v0+l*.52],[t.v0+l*.52+.3,t.v1-r]]:[[t.v0+r,t.v1-r]];for(const[b,P]of E)for(let U=0;U<T-v-.05;U+=c){const k=A?v+U:Math.max(v,T-U-c),L=A?Math.min(T,v+U+c):T-U;L-k>.3&&(s.board(k+.05,L-.05,b,P,-.6,o,!0),s.quad([k+.05,b,o],[k+.05,P,o],[k-.02,P,o-.12],[k-.02,b,o-.12],!0))}const C=A?v:T,M=A?1:-1,y=T-v;if(e.ironwork==="band")for(const b of[.06,.94])O1(n,C,t.v0+l*b,M,Math.min(22,y*.76),o);else for(const b of e.stable?[.1,.42,.62,.9]:[.13,.5,.88])N1(n,C,t.v0+l*b,M,Math.min(e.ironwork==="tee15"?14:9,y*.62),o)}const p=d[d.length-1],g=e.pair?a:p[2]?p[1]:p[0],m=e.pair?1:p[2]?-1:1;if(e.ironwork==="band"){ch(n,g+m*1.9,t.v0+38.5,m);return}const _=n.stud,f=o,w=(v,T,A,E,C)=>_.board(Math.min(g+m*v,g+m*T),Math.max(g+m*v,g+m*T),A,E,f-.1,C),x=t.v0+36;w(.7,3.4,x-.62,x+.62,f+.12),w(-1.3,.8,x-.5,x+.5,f+.2),w(-1.7,-.5,x-.95,x+.95,f+.1),_.disc(g-m*1.05,x,.32,f+.1,f+.7);for(const v of[.1,.9]){const T=t.v0+l*v;w(-1.5,.9,T-.34,T+.34,f+.24),_.disc(g-m*.9,T,.24,f+.2,f+.34,8)}}function cl(n,t,e,i,s){for(const o of e)n.timber.board(Math.min(t-i*.5,t+i*3.4),Math.max(t-i*.5,t+i*3.4),o-1.05,o+1.05,s-.1,s+.55),n.timber.disc(t+i*3.4,o,1.05,s-.1,s+.55,14),n.timber.board(t-.42,t+.42,o-1.6,o+1.6,s-.1,s+.95)}function ys(n,t,e,i,s,o){n.timber.slope(t,e,i,s,.6,o,o-.45),n.dark.mitred(t+.85,e-.85,i+.85,s-.85,.25,.25,.25,.25,o-.8,o-.44),Vl(n,t+.6,e-.6,i+.6,s-.6,o-.55)}function B1(n,t,e,i=!1){const s=[],o=n.timber,r=-.1,a=.5,l=1.25,c=t.v0+l,d=-2.8;o.board(t.u0-(e.corner==="L"?1.9:.5),t.u1+(e.corner==="R"?1.9:.5),t.v0,c,d,1.9);const h=(E,C,M,y,b)=>{if(!e.leaded)return s;const P=Math.max(2,Math.round((C-E)/6)),U=Math.max(2,Math.round((y-M)/6.6)),k=.13,L=b-.55,B=b-.44;for(let Y=1;Y<P;Y++){const W=E+(C-E)*Y/P;n.stud.board(W-k,W+k,M,y,L,B,!0)}for(let Y=1;Y<U;Y++){const W=M+(y-M)*Y/U;n.stud.board(E,C,W-k,W+k,L,B)}},u=e.door?1.3:2;o.mitred(t.u0+u,t.u1-u,c+u,t.v1-u,u,u,u,u,d,r);const p=(E,C,M,y,b,P=b)=>{const U=E+b,k=C-b;o.mitred(U,k,M+P,y-b,b,b,P,b,r-.6,a),ys(n,U,k,M+P,y-b,a),h(U+.9,k-.9,M+P+.9,y-b-.9,a)},g=(E,C,M,y,b,P)=>{const U=E+b,k=C-b,L=M+P,B=y-b,Y=t.v0+36;o.mitred(U,k,L,B,b,b,P,b,r-.6,a);const W=(tt,bt)=>{o.slope(U,k,tt,bt,.6,a,a-.45);const Ct=U+.6,dt=k-.6,Pt=Math.max(2,Math.round((dt-Ct)/3.6));for(let G=0;G<Pt;G++)o.board(Ct+(dt-Ct)*G/Pt+.07,Ct+(dt-Ct)*(G+1)/Pt-.07,tt+.6,bt-.6,r-.6,a-.45,!0);n.dark.board(Ct,dt,tt+.6,bt-.6,r-.7,a-.62)};if(e.glass==="solid")return W(L,B),s;o.board(U,k,Y-1.9,Y+1.9,r-.6,a),W(L,Y-1.9),ys(n,U,k,Y+1.9,B,a),h(U+.9,k-.9,Y+2.8,B-.9,a)},m=(E,C,M,y,b,P)=>(e.glass&&e.glass!=="full"?g:p)(E,C,M,y,b,P),_=()=>[o,n.glass,n.dark,n.stud],f=()=>_().map(E=>E.pos.length),w=(E,C,M)=>{const[y,b,P,U]=_().map((k,L)=>P1(k,E[L],C));s.push({u:C,deg:M,timber:y,glass:b,dark:P,stud:U})},x=(E,C,M)=>{n.stud.board(E-.55,E+.55,C-5.6,C+3.4,a-.05,a+.35),n.stud.board(E-.4,E+.4,C-.4,C+.4,a+.3,a+1.5),n.stud.board(Math.min(E-M*.35,E+M*4.6),Math.max(E-M*.35,E+M*4.6),C-.38,C+.38,a+1.25,a+1.75)};if(e.door&&e.midrailIn){const E=c+1.1,C=t.v1-1.1,M=e.hinge??1,y=3.7,b=t.v0+e.midrailIn,P=t.u0+1.1,U=t.u1-1.1,k=f();return o.mitred(P+y,U-y,E+4.4,C-y,y,y,4.4,y,r-.6,a),o.board(P+y,U-y,b-1.9,b+1.9,r-.6,a),ys(n,P+y,U-y,b+1.9,C-y,a),o.slope(P+y,U-y,E+4.4,b-1.9,.6,a,a-.45),o.board(P+y+.6,U-y-.6,E+5,b-2.5,r-.6,a-.45),x(M>0?U-1.75:P+1.75,t.v0+41.5,-M),w(k,M>0?P:U,M*78),cl(n,M>0?t.u0+1:t.u1-1,[9.4,37.4,65.1].map(L=>t.v1-L),M,a-.2),s}if(e.corner){const C=e.corner==="R",M=C?t.u1:t.u0,y=C?t.u0+2:t.u0+4.7,b=C?t.u1-4.7:t.u1-2;if(o.board(C?M-4.7:M-.9,C?M+.9:M+4.7,c,t.v1,d,.9,!0),e.lightIn){const P=C?t.u0+e.lightIn:t.u1-e.lightIn;o.board(P-1.1,P+1.1,c+2,t.v1-2,d,r,!0),ys(n,C?P+1.1:y,C?b:P-1.1,c+2,t.v1-2,r),p(C?t.u0+1:P-.4,C?P+.4:t.u1-1,c+1,t.v1-1,2.7)}else ys(n,y,b,c+2,t.v1-2,r);return s}if(e.casement){const E=(t.u0+t.u1)/2;return o.board(E-1.3,E+1.3,c+u,t.v1-u,d,r),p(t.u0+1,E-.5,c+1,t.v1-1,2.7),p(E+.5,t.u1-1,c+1,t.v1-1,2.7),s}if(e.topHung){const E=[o.pos.length,n.glass.pos.length,n.dark.pos.length],C=t.v1-1;return p(t.u0+1,t.u1-1,c+1,C,2.7),i&&(Ui(o,E[0],C,14),Ui(n.glass,E[1],C,14),Ui(n.dark,E[2],C,14)),s}if(e.door){const E=(t.u0+t.u1)/2,C=c+1.1,M=t.v1-1.1,y=[9.4,37.4,65.1].map(b=>t.v1-b).filter(b=>b>c+4);if(t.u1-t.u0<45){const b=e.hinge??1,P=f();return m(t.u0+1.1,t.u1-1.1,C,M,3.7,4.4),x(b>0?t.u1-2.85:t.u0+2.85,t.v0+41.5,-b),w(P,b>0?t.u0+1.1:t.u1-1.1,b*78),cl(n,b>0?t.u0+1:t.u1-1,y,b,a-.2),s}for(const b of[-1,1]){const P=f();m(b<0?t.u0+1.1:E+.06,b<0?E-.06:t.u1-1.1,C,M,3.7,4.4),x(E+b*1.75,t.v0+41.5,b),w(P,b<0?t.u0+1.1:t.u1-1.1,-b*78)}return cl(n,t.u0+1,y,1,a-.2),cl(n,t.u1-1,y,-1,a-.2),s}const v=e.opening||e.transomIn?t.v0+(e.transomIn??(t.v1-t.v0)/2):null;if(v===null)return ys(n,t.u0+u,t.u1-u,c+u,t.v1-u,r),s;if(o.board(t.u0+u,t.u1-u,v-1.2,v+1.2,d,r),ys(n,t.u0+u,t.u1-u,c+u,v-1.2,r),!e.opening)return ys(n,t.u0+u,t.u1-u,v+1.2,t.v1-u,r),s;const T=[o.pos.length,n.glass.pos.length,n.dark.pos.length],A=t.v1-.9;return p(t.u0+1,t.u1-1,v-.2,A,3.2),i&&(Ui(o,T[0],A,14),Ui(n.glass,T[1],A,14),Ui(n.dark,T[2],A,14)),s}const z1=""+new URL("timber-D3LakhHl.webp",import.meta.url).href;let oo=null;const $1=new Promise(n=>{if(typeof Image>"u")return n();const t=new Image;t.onload=()=>{oo=t,n()},t.onerror=()=>n(),t.src=z1}),H1=2.6,dl=.8,G1={front:["left","right"],back:["right","left"],left:["back","front"],right:["front","back"]},Kf={front:"back",back:"front",left:"right",right:"left"};function eu(n){if(!n.potting)return null;const t=He(n)?"front":"left",e=c=>n.walls[c].openings.filter(d=>d.kind==="window").length,i=e(Kf[t])>e(t)?Kf[t]:t;if(n.walls[i].openings.some(c=>c.kind==="door"))return null;const[s,o]=G1[i],r=[{w:s,near:c=>n.walls[s].frameLengthIn-c.fromLeftIn-c.widthIn},{w:o,near:c=>c.fromLeftIn}];let a=0,l=n.walls[s].frameLengthIn*.6;for(const c of r)for(const d of n.walls[c.w].openings){const h=c.near(d);d.kind==="door"?l=Math.min(l,h-1):h<8&&(a=Math.max(a,h+d.widthIn))}return a=Math.min(a||20.5,l),a>=9?{wall:i,depth:a}:null}const nu=1/25.4,ss=95*nu,ai=45*nu,As=2.6,Jf=32,zm=n=>{var t;return!!((t=n.studio)!=null&&t.groundScrews||n.groundScrews)},V1=n=>n-ss-As,dh=n=>{const t=Math.round(n/12*4)/4*.3048;return Math.max(Math.ceil((t-.05)/1.5),Math.floor(t))+1};let Gr=null;function W1(){if(Gr||typeof document>"u")return Gr;const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,8,32,32,32);return e.addColorStop(0,"rgba(74,62,48,0.9)"),e.addColorStop(.55,"rgba(96,82,64,0.55)"),e.addColorStop(1,"rgba(120,106,86,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Gr=new di(n),Gr.colorSpace=Ve,Gr}function X1(n){const t=[],e=[],i=[],o=-As-Jf,r=o+13,a=new le(10988200),l=new le(13619144),c=new le,d=(g,m)=>{for(const _ of[0,1,2,0,2,3])t.push(...g[_]),e.push(...m[_]),n==="above"?i.push(.62,.65,.68):(c.copy(a).lerp(l,Math.min(1,Math.max(0,(-As-g[_][1])/Jf))**1.3),i.push(c.r,c.g,c.b))},h=g=>g>r?1.45:Math.max(.12,1.45*(g-o)/(r-o)),u=(g,m,_,f,w=14)=>{for(let x=0;x<w;x++){const v=x/w*Math.PI*2,T=(x+1)/w*Math.PI*2,A=(C,M,y)=>[Math.cos(C)*M,y,Math.sin(C)*M],E=C=>[Math.cos(C),0,Math.sin(C)];d([A(T,_,g),A(v,_,g),A(v,f,m),A(T,f,m)],[E(T),E(v),E(v),E(T)])}};if(n==="above"){u(-As-.4,-.3,1.45,1.45),u(-.45,0,3.1,3.1,20);const g=20;for(let m=0;m<g;m++){const _=m/g*Math.PI*2,f=(m+1)/g*Math.PI*2,w=[0,-1,0];d([[0,-.45,0],[Math.cos(_)*3.1,-.45,Math.sin(_)*3.1],[Math.cos(f)*3.1,-.45,Math.sin(f)*3.1],[0,-.45,0]],[w,w,w,w])}}else{u(r,-As,1.45,1.45),u(o,r,.12,1.45);const g=-As-9,m=o+1.5,_=7,f=20*_;for(let w=0;w<f;w++){const x=C=>{const M=g+(m-g)*C/f,y=C/20*Math.PI*2,b=h(M),P=b+1.25*Math.min(1,(M-o)/7+.25);return[[Math.cos(y)*b*.9,M+.3,Math.sin(y)*b*.9],[Math.cos(y)*P,M,Math.sin(y)*P],[Math.cos(y)*b*.9,M-.3,Math.sin(y)*b*.9]]},v=x(w),T=x(w+1),A=[0,1,0],E=[0,-1,0];d([v[0],T[0],T[1],v[1]],[A,A,A,A]),d([v[1],T[1],T[2],v[2]],[E,E,E,E])}}const p=new _n;return p.setAttribute("position",new Ae(t,3)),p.setAttribute("normal",new Ae(e,3)),p.setAttribute("color",new Ae(i,3)),p}function q1(n,t,e,i,s,o,r){const a=new ee({color:9077848,roughness:.95}),l=s-ss,c=s-ss/2,d=(E,C,M,y,b,P,U)=>{const k=new qt(new we(E,C,M),U);return k.position.set(y,b,P),k.castShadow=k.receiveShadow=!0,n.add(k),k};for(const E of[-1,1])d(t,ss,ai,0,c,i+E*(e/2-ai/2),a);const h=Math.max(1,Math.round((t-ai)/24.5));for(let E=0;E<=h;E++)d(ai,ss,e-ai*2,-t/2+ai/2+(t-ai)*E/h,c,i,a);const u=28*nu,p=o-l+.15,g=E=>{const C=r();return C.repeat.set(E/40,.25),C.offset.set(E%7/7,.25*(Math.round(E)%4)),new ee({map:C,roughness:.92})},m=new ee({color:9732703,roughness:.95}),_=o-p/2,f=.1,w=g(t+u*2),x=g(e);for(const E of[-1,1])d(t+(u+f)*2,p,u,0,_,i+E*(e/2+f+u/2),[m,m,m,m,w,w]),d(u,p,e+f*2,E*(t/2+f+u/2),_,i,[x,x,m,m,m,m]);const v=dh(t),T=dh(e),A=[];for(let E=0;E<v;E++)for(let C=0;C<T;C++)A.push(new O(-t/2+1.6+(t-3.2)*E/(v-1),l,i-e/2+1.6+(e-3.2)*C/(T-1)));return $m(n,A),l-As}function $m(n,t){const e=t.length,i=t.map(o=>new de().makeTranslation(o));for(const o of["above","below"]){const r=new sr(X1(o),new ee({vertexColors:!0,roughness:o==="above"?.45:.9,metalness:o==="above"?.35:0,side:wn}),e);i.forEach((a,l)=>r.setMatrixAt(l,a)),r.castShadow=o==="above",r.receiveShadow=o==="above",r.userData.screws=e,n.add(r)}const s=new sr(new dc(4.6,20).rotateX(-Math.PI/2),new ee({map:W1(),transparent:!0,depthWrite:!1,roughness:1}),e);i.forEach((o,r)=>s.setMatrixAt(r,new de().makeTranslation(0,-As+.05,0).multiply(o))),n.add(s)}const Y1=1/25.4,Wl=new O(0,1,0),Rn=Math.SQRT2,Hm=["front","back","left","right","back2"],j1=n=>({width:n*Rn,depth:1.5*n/Rn}),id=(n,t=0)=>[[-t,-t],[n+t,-t],[n+t,n/2+t*(Rn-1)],[n/2+t*(Rn-1),n+t],[-t,n+t]],rr=(n,t,e,i=0)=>new O((t-e)/Rn,i,(t+e)/Rn-.75*n/Rn);function Al(n,t){const[e,i]={front:[[t/2,t],[t,t/2]],left:[[0,t],[t/2,t]],right:[[t,t/2],[t,0]],back:[[t,0],[0,0]],back2:[[0,0],[0,t]]}[n],s=rr(t,...e),o=rr(t,...i).sub(s).normalize(),r=o.clone().cross(Wl),a=new de().makeBasis(o,Wl,r.clone().negate());return a.setPosition(s),{o:s,u:o,n:r,m:a}}const Gm=(n,t,e)=>(e-t)/(.75*n);function Go(n,t,e,i){const s=[],o=[],r=(l,c,d,h=l,u=c)=>{const p=rr(n,l,c,d);s.push(p.x,p.y,p.z),o.push(h,u)};for(let l=1;l<t.length-1;l++){for(const c of[0,l+1,l])r(...t[c],i(...t[c]));for(const c of[0,l,l+1])r(...t[c],e(...t[c]))}t.forEach((l,c)=>{const d=t[(c+1)%t.length],h=Math.hypot(d[0]-l[0],d[1]-l[1]),u=[[l,!1],[l,!0],[d,!0],[l,!1],[d,!0],[d,!1]];for(const[p,g]of u){const m=(g?i:e)(...p);r(...p,m,p===l?0:h,m)}});const a=new _n;return a.setAttribute("position",new Ae(s,3)),a.setAttribute("uv",new Ae(o,2)),a.computeVertexNormals(),a}const Qf=n=>n.map(([t,e])=>[e,t]).reverse(),sd=(n,t,e=0)=>[-e,Math.min(n+e,1.5*n+e*Rn-t)];function Z1(n,t,e,i,s,o,r){const a=Ta(t),l=Gm(a,e,i),c=dt=>()=>dt,d=(dt,Pt)=>e+l*Math.min(dt,Pt);r.add(new qt(Go(a,id(a,.3),c(-1.1),c(0)),r.edge)),r.add(new qt(Go(a,id(a,-.8),c(.02),c(.07)),r.boards),!1);const h=(dt,Pt,G,it,Mt,ht,Yt)=>r.add(new qt(Go(a,[[dt,G-ht/2],[Pt,G-ht/2],[Math.min(Pt,sd(a,G+ht/2)[1]),G+ht/2],[dt,G+ht/2]],c(it-Mt/2),c(it+Mt/2)),Yt)),u=Math.round(a/12)+1;for(let dt=0;dt<u;dt++){const Pt=1+dt*(a-2)/(u-1),[G,it]=sd(a,Pt);h(G,it,Pt,-2.3,2.4,1.6,r.bearer)}if(o){const dt=new ee({color:9077848,roughness:.95}),Pt=s-ss/2,G=s-ss,it=(j,ct,D,Ft,at,Gt,St)=>{const Zt=Al(j,a),Nt=new qt(new we(ct,D,Ft),St);Nt.applyMatrix4(new de().makeBasis(Zt.u,Wl,Zt.n)),Nt.position.copy(Zt.o).addScaledVector(Zt.u,(j==="front"?a/Rn:j==="left"||j==="right"?a/2:a)/2).addScaledVector(Zt.n,Gt).setY(at),r.add(Nt)},Mt=new ee({color:9732703,roughness:.95}),ht=28*Y1,Yt=s+2,It=Yt-G+.15;for(const j of Hm){const ct=j==="front"?a/Rn:j==="left"||j==="right"?a/2:a,D=j==="front"?.8:j==="back"||j==="back2"?2:1.4;it(j,ct,ss,ai,Pt,-ai/2,dt);const Ft=r.deck();Ft.repeat.set(ct/40,.25),Ft.offset.set(ct%7/7,.25*(Math.round(ct)%4));const at=new ee({map:Ft,roughness:.92});it(j,ct+(ht+.1)*D,It,ht,Yt-It/2,.1+ht/2,[Mt,Mt,Mt,Mt,at,at])}for(let j=24.5;j<a-12;j+=24.5){const[ct,D]=sd(a,j);h(ct+ai,D-ai,j,Pt,ss,ai,dt)}const Jt=dh(a),fe=[];for(let j=0;j<Jt;j++)for(let ct=0;ct<Jt;ct++){let D=1.6+(a-3.2)*j/(Jt-1),Ft=1.6+(a-3.2)*ct/(Jt-1);const at=D+Ft-(1.5*a-2.4);at>0&&(D-=at/2,Ft-=at/2),fe.push(rr(a,D,Ft,G))}$m(n,fe)}else{const dt=new qt(Go(a,id(a,15),c(-3.7),c(-3.4)),new ee({color:14276301,roughness:1}));dt.receiveShadow=!0,n.add(dt)}const p=4,g=1,m=r.roofT,_=1.5*a+g*Rn,f=(dt,Pt=1/0)=>{const G=Math.max(-p,dt),it=_/2,Mt=a/2+g*(Rn-1);return G<Mt?[[G,G],[a+g,G],[a+g,Mt],[it,it]]:[[G,G],[_-G,G],[it,it]]},w=dt=>(Pt,G)=>d(Pt,G)+dt,x=(dt,Pt,G,it)=>{for(const Mt of[dt,Qf(dt)])r.add(new qt(Go(a,Mt,w(Pt),w(G)),it))},v=r.felt(1,1);x(f(-p),.2,.2+m,v),x(f(-p),.2+m,.3+m,v),x(f(32),.3+m,.39+m,v);const T=19.7*Rn,A=(_+T)/2;x([[-p,-p],[-p+T,-p],...A>a+g?[[a+g,a+g-T],[a+g,_-a-g]]:[[A,A-T]],[_/2,_/2]],.39+m,.48+m,v),x([[-p-.35,-p-.35],[a+g,-p-.35],[a+g,-p],[-p,-p]],m+.3-3.7,m+.3,v);for(const dt of[[[.8,.8],[a-.8,.8],[a-.8,a/2],[.75*a-.8,.75*a-.8]]])for(const Pt of[dt,Qf(dt)])r.add(new qt(Go(a,Pt,w(-.5),w(-.4)),r.lining),!1);const E=[];for(let dt=0;dt<a;dt+=6)for(const Pt of[1,0])E.push(Pt?rr(a,dt,-p-.4,e-l*p+m-1.5):rr(a,-p-.4,dt,e-l*p+m-1.5));const C=new sr(new so(.2,6,4),new ee({color:12172477,roughness:.5,metalness:.4}),E.length);E.forEach((dt,Pt)=>C.setMatrixAt(Pt,new de().makeTranslation(dt))),n.add(C);const M=.8,y=5.3,b=Rn-1,P=.2+m+.7,U=(dt,Pt,G,it,Mt)=>{const ht=r.plank(),Yt=Al(dt,a),It=(fe,j,ct)=>[fe,it(fe)+P-(j?y:0),ct?g+M:g];ht.quad(It(Pt[1],!0,!0),It(G[1],!0,!0),It(G[1],!1,!0),It(Pt[1],!1,!0),!1,void 0,-Mt),ht.quad(It(Pt[0],!0,!1),It(Pt[0],!1,!1),It(G[0],!1,!1),It(G[0],!0,!1),!1,void 0,-Mt),ht.quad(It(Pt[1],!1,!0),It(G[1],!1,!0),It(G[0],!1,!1),It(Pt[0],!1,!1),!1,void 0,-Mt),ht.quad(It(Pt[0],!0,!1),It(G[0],!0,!1),It(G[1],!0,!0),It(Pt[1],!0,!0),!1,void 0,-Mt),ht.quad(It(Pt[0],!0,!1),It(Pt[1],!0,!0),It(Pt[1],!1,!0),It(Pt[0],!1,!1),!0),ht.quad(It(G[0],!0,!1),It(G[0],!1,!1),It(G[1],!1,!0),It(G[1],!0,!0),!0);const Jt=r.add(new qt(ht.geometry(),r.join));Jt.applyMatrix4(new de().makeBasis(Yt.u,Wl,Yt.n)),Jt.position.copy(Yt.o)},k=a/2,L=a/Rn,B=[g*b,(g+M)*b],Y=B.map(dt=>-dt),W=p+1.4,tt=l/Rn;U("left",[-W,-W],[k+B[0],k+B[1]],dt=>e+l*dt,l),U("right",Y,[k+W,k+W],dt=>e+l*(k-dt),-l),U("front",Y,[L/2-.02,L/2-.02],dt=>e+l*k+tt*dt,tt),U("front",[L/2+.02,L/2+.02],[L+B[0],L+B[1]],dt=>e+l*k+tt*(L-dt),-tt);const bt=Al("front",a);r.add(new qt(r.diamond(5,3),r.join)).position.copy(bt.o).addScaledVector(bt.u,L/2).addScaledVector(bt.n,g+M).setY(i-.9)}const Ue=1/25.4,Vr=.75,K1=3,tp=4,Vm=1.5,ze=1.2,ep=68.5,Wr=.5,Li=new O(0,1,0);function J1(){Xl.clear(),ql.clear()}const Q1=()=>[...[...Xl.values()].map(n=>n.tex),...ql.values(),...hh.values(),...[ea,Es].filter(n=>!!n)],tb=[[/anthracite/i,4211535],[/battleship/i,5070701],[/black/i,2171172],[/forest/i,5465183],[/french/i,12370849],[/gardenia|cream/i,16775651],[/light grey|light gray/i,10596287],[/sage/i,8822941],[/green/i,5465183],[/grey|gray/i,9080207]],np=[[/silver birch/i,12892332],[/walnut/i,9069110],[/granite/i,4080199],[/oak/i,8748403],[/stone/i,8226188]],eb=[[/silver birch/i,11049870],[/walnut/i,7294506],[/granite/i,3093303],[/oak/i,7235422],[/stone/i,6581363]],ip={Anthracite:3685954,White:15921645,Black:1513498},nb=11893066,hl={Anthracite:2500651,White:15658214,Black:1382170},ib=14268810,sb=12748122;function ob(n){const t=n.treatment??"";if(yh(n)){for(const[e,i]of np)if(e.test(`${t} ${n.cladding}`))return{colour:i,painted:!0};return{colour:np[4][1],painted:!0}}for(const[e,i]of tb)if(e.test(t))return{colour:i,painted:!0};return Wm(n)?{colour:nb,painted:!1}:/golden|complete/i.test(t)?{colour:sb,painted:!1}:{colour:ib,painted:!1}}function rb(n){const t=Mh(n).toLowerCase();return t.includes("green")?5661775:t.includes("epdm")?2500650:3882303}const Wm=n=>/cedar/i.test(n.cladding??"");function ab(n){const t=n.cladding??"";return yh(n)?"composite":Wm(n)?"cedar":/weather|feather/i.test(t)?"weatherboard":/super|loglap/i.test(t)?"loglap":/heavy/i.test(t)?"tg":"shiplap"}const fc={shiplap:4.5,weatherboard:4.5,tg:4.5,loglap:4.5,composite:150*Ue,cedar:3.5},Ji=.5,sp={weatherboard:[38,19],shiplap:[31,12],tg:[34,15],loglap:[62,22]};function Dr(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const _o=n=>`#${n.getHexString()}`,Xl=new Map;function xi(n,t,e,i=!1){const s=[n,t,e,i].join("|");let o=Xl.get(s);o||Xl.set(s,o=db(n,t,e,i));const r=o.tex.clone();return r.version++,{...o,tex:r}}function Xm(n,t,e,i){const s=new le(i),o=a=>Math.min(255,Math.round(a*255*Tl)),r={r:0,g:0,b:0};s.getRGB(r,Ve),n.globalCompositeOperation="multiply",n.fillStyle=`rgb(${o(r.r)},${o(r.g)},${o(r.b)})`,n.fillRect(0,0,t,e),n.globalCompositeOperation="source-over"}const qm=`rgb(${Math.round(255/Tl)},${Math.round(255/Tl)},${Math.round(255/Tl)})`,Ym=n=>n==="cedar"?.85:1;function lb(n,t,e,i){const s=ah,o=2048,r=77,a=s*r,l=document.createElement("canvas");l.width=o,l.height=a;const c=l.getContext("2d"),d=Dr(t.length*131+(i?991:0));c.fillStyle=qm,c.fillRect(0,0,o,a),c.globalAlpha=Ym(t);for(let u=0;u<s;u++){const p=(u*7+3)%s,g=Math.round(d()*o),m=d()>.5;c.save(),m?(c.translate(o,u*r),c.scale(-1,1)):c.translate(0,u*r);for(const _ of[g-o,g])c.drawImage(oo,0,p*Zf+(Zf-r)/2,o,r,_,0,o,r);c.restore()}if(c.globalAlpha=1,t==="cedar")for(let u=0;u<s;u++){const p=d();c.fillStyle=p>.5?`rgba(70,32,14,${(p-.5)*.55})`:`rgba(255,226,190,${(.5-p)*.34})`,c.fillRect(0,u*r,o,r)}Xm(c,o,a,n);for(let u=0;u<s;u++)iu(c,t,e,u*r,r,o);const h=new di(l);return h.wrapS=h.wrapT=ci,h.colorSpace=Ve,h.anisotropy=8,i&&(h.rotation=Math.PI/2,h.center.set(0,0)),{tex:h,tileW:lh,tileH:s*fc[t]}}function iu(n,t,e,i,s,o){let r;if(t==="weatherboard")r=n.createLinearGradient(0,i,0,i+s),r.addColorStop(0,"rgba(0,0,0,0.38)"),r.addColorStop(.14,"rgba(0,0,0,0.16)"),r.addColorStop(.5,"rgba(0,0,0,0.02)"),r.addColorStop(.95,"rgba(255,255,255,0.12)"),r.addColorStop(1,"rgba(255,255,255,0.06)"),n.fillStyle=r,n.fillRect(0,i,o,s),n.fillStyle="rgba(0,0,0,0.5)",n.fillRect(0,i+s-3,o,3);else if(t==="shiplap"){const a=s*.2;r=n.createLinearGradient(0,i,0,i+a),r.addColorStop(0,"rgba(0,0,0,0.34)"),r.addColorStop(.55,"rgba(0,0,0,0.12)"),r.addColorStop(1,"rgba(255,255,255,0.07)"),n.fillStyle=r,n.fillRect(0,i,o,a),n.fillStyle="rgba(0,0,0,0.34)",n.fillRect(0,i+s-3,o,2),n.fillStyle="rgba(255,255,255,0.14)",n.fillRect(0,i+s-1,o,1)}else if(t==="loglap"){r=n.createLinearGradient(0,i,0,i+s);const a=[[0,.62],[.035,.4],[.1,.14],[.2,.02],[.8,.02],[.9,.12],[.965,.36],[1,.62]];for(const[l,c]of a)r.addColorStop(l,`rgba(0,0,0,${e?c*.72:c})`);n.fillStyle=r,n.fillRect(0,i,o,s)}else n.fillStyle="rgba(255,255,255,0.10)",n.fillRect(0,i+s-6,o,2),n.fillStyle="rgba(0,0,0,0.42)",n.fillRect(0,i+s-4,o,3),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,i+s-1,o,1),n.fillRect(0,i,o,2)}function cb(n,t,e){const r=document.createElement("canvas");r.width=16,r.height=8*77;const a=r.getContext("2d");a.fillStyle=_o(new le(n)),a.fillRect(0,0,16,8*77);for(let c=0;c<8;c++)iu(a,t,!0,c*77,77,16);const l=new di(r);return l.wrapS=l.wrapT=ci,l.colorSpace=Ve,l.anisotropy=8,e&&(l.rotation=Math.PI/2,l.center.set(0,0)),{tex:l,tileW:60,tileH:8*fc[t]}}function db(n,t,e,i){if(e&&t!=="composite")return cb(n,t,i);if(oo&&t!=="composite")return lb(n,t,e,i);const s=10,o=1024,r=o/s,a=document.createElement("canvas");a.width=a.height=o;const l=a.getContext("2d"),c=Dr(n^(e?77:3)^(i?991:0)^t.length*131),d=new le(n),h=e?.05:.11;for(let m=0;m<s;m++){const _=Math.round(m*r),f=1+(c()-.5)*(e?.05:t==="cedar"?.34:.14),w=(c()-.5)*(e?0:.035),x=d.clone().multiplyScalar(f);x.r=Math.min(1,x.r+w),x.b=Math.max(0,x.b-w),l.fillStyle=_o(x),l.fillRect(0,_,o,r+1);for(let v=0;v<46;v++){const T=_+4+c()*(r-8),A=c()*o,E=160+c()*700,C=h*(.3+c()*.9);l.fillStyle=c()>.3?`rgba(60,36,14,${C})`:`rgba(255,244,220,${C*.8})`;const M=c()>.85?2:1;l.fillRect(A,T,E,M),A+E>o&&l.fillRect(A-o,T,E,M)}if(!e&&t!=="cedar"&&c()<.3){const v=40+c()*(o-80),T=_+r*(.3+c()*.4),A=5+c()*7,E=l.createRadialGradient(v,T,0,v,T,A*2.2);E.addColorStop(0,"rgba(70,40,15,0.55)"),E.addColorStop(.45,"rgba(80,48,20,0.25)"),E.addColorStop(1,"rgba(80,48,20,0)"),l.fillStyle=E,l.beginPath(),l.ellipse(v,T,A*2.6,A*1.5,0,0,Math.PI*2),l.fill()}iu(l,t,e,_,r,o)}const u=new di(a);u.wrapS=u.wrapT=ci,u.colorSpace=Ve,u.anisotropy=8;const p=60,g=s*fc[t];return i&&(u.rotation=Math.PI/2,u.center.set(0,0)),{tex:u,tileW:p,tileH:g}}const ql=new Map;function op(n,t){const e=`${n}|${t}`;let i=ql.get(e);return i||ql.set(e,i=hb(n,t)),i=i.clone(),i.version++,i}function hb(n,t){if(t){const c=document.createElement("canvas");c.width=c.height=8;const d=c.getContext("2d");d.fillStyle=_o(new le(n)),d.fillRect(0,0,8,8);const h=new di(c);return h.wrapS=h.wrapT=ci,h.colorSpace=Ve,h}if(oo){const c=document.createElement("canvas");c.width=oo.width,c.height=oo.height;const d=c.getContext("2d");d.fillStyle=qm,d.fillRect(0,0,c.width,c.height),d.globalAlpha=Ym(null),d.drawImage(oo,0,0),d.globalAlpha=1,Xm(d,c.width,c.height,n);const h=new di(c);return h.wrapS=h.wrapT=ci,h.colorSpace=Ve,h.anisotropy=8,h}const e=1024,i=document.createElement("canvas");i.width=e,i.height=e/2;const s=i.getContext("2d"),o=Dr(n^4242),r=i.height,a=t?.035:.12;s.fillStyle=_o(new le(n)),s.fillRect(0,0,e,r);for(let c=0;c<26&&!t;c++)s.fillStyle=o()>.5?`rgba(120,66,20,${.05*o()})`:`rgba(255,236,200,${.08*o()})`,s.fillRect(0,o()*r,e,8+o()*40);for(let c=0;c<900;c++){const d=o()*r,h=o()*e,u=120+o()*640,p=a*(.25+o());s.fillStyle=o()>.32?`rgba(88,46,14,${p})`:`rgba(255,240,212,${p*.8})`,s.fillRect(h,d,u,o()>.9?2:1),h+u>e&&s.fillRect(h-e,d,u,1)}if(!t)for(let c=0;c<7;c++){const d=o()*e,h=o()*r,u=5+o()*5,p=s.createRadialGradient(d,h,0,d,h,u*2);p.addColorStop(0,"rgba(84,42,12,0.6)"),p.addColorStop(.5,"rgba(96,52,18,0.26)"),p.addColorStop(1,"rgba(96,52,18,0)"),s.fillStyle=p,s.beginPath(),s.ellipse(d,h,u*2.4,u*1.4,0,0,Math.PI*2),s.fill()}const l=new di(i);return l.wrapS=l.wrapT=ci,l.colorSpace=Ve,l.anisotropy=8,l}let ea=null;function ub(){if(!ea){const t=document.createElement("canvas");t.width=4,t.height=128;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(112,126,134,0.5)"),i.addColorStop(.35,"rgba(58,66,70,0.44)"),i.addColorStop(1,"rgba(26,28,28,0.42)"),e.fillStyle=i,e.fillRect(0,0,4,128),ea=new di(t),ea.colorSpace=Ve}const n=ea.clone();return n.version++,n}let od=null;function rp(){if(!od){const e=document.createElement("canvas");e.width=e.height=128;const i=e.getContext("2d"),s=i.createImageData(128,128);for(let o=0;o<128;o++)for(let r=0;r<128;r++){const a=(o+.5)/128,l=.06+.42*Math.pow(a,.62),c=Math.abs((r+.5)/128-.5)/l,d=Math.max(0,1-Math.pow(c,3.2))*Math.pow(1-a,1.25)*(c<1?1:0)*(.75+.5*Math.max(0,1-a*6)),h=(o*128+r)*4;s.data[h]=s.data[h+1]=s.data[h+2]=255*Math.min(1,d),s.data[h+3]=255}i.putImageData(s,0,0),od=new di(e)}const n=od.clone();return n.version++,n}let Es=null;function rd(){if(!Es){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),s=Dr(909),o=512/4;for(let r=0;r<4;r++){const a=new le(10259047).multiplyScalar(.94+s()*.12);i.fillStyle=_o(a),i.fillRect(0,r*o,512,o);for(let l=0;l<90;l++)i.fillStyle=`rgba(${s()>.5?"60,48,28":"240,226,196"},${.03+s()*.07})`,i.fillRect(s()*512,r*o+s()*o,60+s()*260,1);for(let l=9;l<o-8;l+=9)i.fillStyle="rgba(38,28,14,0.3)",i.fillRect(0,r*o+l,512,3),i.fillStyle="rgba(255,246,222,0.13)",i.fillRect(0,r*o+l+3,512,2);i.fillStyle="rgba(22,16,8,0.8)",i.fillRect(0,r*o+o-5,512,5)}Es=new di(e),Es.wrapS=Es.wrapT=ci,Es.colorSpace=Ve,Es.anisotropy=8}const n=Es.clone();return n.version++,n}function fb(n){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),s=Dr(n),o=512/4;for(let a=0;a<4;a++)for(let l=0;l<2;l++){const c=(a*.37+l*.5)%1*512,d=_o(new le(n).multiplyScalar(.93+s()*.14));for(const h of[c,c-512])i.fillStyle=d,i.fillRect(h,a*o,512/2,o);for(let h=0;h<60;h++){const u=a*o+s()*o,p=60+s()*180,g=c+s()*(512/2-p);i.fillStyle=`rgba(${s()>.4?"60,42,26":"255,246,226"},${.03+s()*.06})`;for(const m of[g,g-512])i.fillRect(m,u,p,1+s())}i.fillStyle="rgba(40,28,18,0.35)";for(const h of[c,c-512])i.fillRect(h,a*o,1.5,o);i.fillRect(0,a*o,512,1.5)}const r=new di(e);return r.wrapS=r.wrapT=ci,r.colorSpace=Ve,r.anisotropy=8,r}const hh=new Map;function pb(n){let t=hh.get(n);return t||hh.set(n,t=mb(n)),t}function mb(n){const e=document.createElement("canvas");e.width=e.height=256;const i=e.getContext("2d"),s=Dr(n);i.fillStyle=_o(new le(n)),i.fillRect(0,0,256,256);for(let r=0;r<5200;r++)i.fillStyle=s()>.5?`rgba(255,255,255,${.03+s()*.07})`:`rgba(0,0,0,${.04+s()*.1})`,i.fillRect(s()*256,s()*256,1+s(),1+s());const o=new di(e);return o.wrapS=o.wrapT=ci,o.colorSpace=Ve,o}function jn(n,t,e,i,s,o){if(ui(n)){const r=Ta(n),a=Gm(r,s,o);return t==="left"?s+a*e:t==="right"?s+a*(i-e):t==="front"?o-Math.abs(e-i/2)*(a/Math.SQRT2):s}if(He(n)){if(t==="front")return o;if(t==="back")return s;const r=e/i;return t==="left"?s+r*(o-s):o-r*(o-s)}return t==="left"||t==="right"?s:e<=i/2?s+e/(i/2)*(o-s):s+(i-e)/(i/2)*(o-s)}const jm=(n,t)=>!He(n)&&(t==="front"||t==="back"&&!ui(n));function Zm(n,t,e,i,s){const o=jn(n,t,0,e,i,s);return jm(n,t)?[{u0:0,u1:e/2,h0:o,h1:s},{u0:e/2,u1:e,h0:s,h1:o}]:[{u0:0,u1:e,h0:jn(n,t,0,e,i,s),h1:jn(n,t,e,e,i,s)}]}function gb(n,t,e,i,s,o=0){const r=new hc,a=o,l=e-o,c=d=>jn(n,t,d,e,i,s);return r.moveTo(a,0),r.lineTo(l,0),r.lineTo(l,c(l)),jm(n,t)&&r.lineTo(e/2,s),r.lineTo(a,c(a)),r.lineTo(a,0),r}function Rl(n,t=!1,e=null){if(e){const s=Wr+Ug(e);return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:s,v1:s+n.heightIn}}if(t&&(n.kind==="door"||ic(n))){const s=Wr+(n.sillIn??0);return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:s,v1:n.heightIn+s}}if(n.kind==="door")return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:Wr,v1:Math.min(n.heightIn,ep)+Wr};const i=ep+Wr;return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:i-n.heightIn,v1:i}}function ap(n,t,e){const i={front:{o:new O(-t/2,0,e/2),u:new O(1,0,0),n:new O(0,0,1)},back:{o:new O(t/2,0,-e/2),u:new O(-1,0,0),n:new O(0,0,-1)},left:{o:new O(-t/2,0,-e/2),u:new O(0,0,1),n:new O(-1,0,0)},right:{o:new O(t/2,0,e/2),u:new O(0,0,-1),n:new O(1,0,0)}}[n],s=new de().makeBasis(i.u,Li,i.n.clone().negate());return s.setPosition(i.o),{...i,m:s}}function _b(n,t="lbl"){const e=document.createElement("div");return e.className=t,e.textContent=n,new m1(e)}function vb(n,t,e=0){var $,Ut,J,ot,Ht,Bt,ue,Be;const i=[],s=new si,o=[],r=ui(n),a=r?Ta(n):0,l=j1(a),c=dn(n)||r?0:Vm,d=r?l.width:n.walls.front.frameLengthIn+(He(n)?c*2:0),h=r?l.depth:n.walls.left.frameLengthIn+(He(n)?0:c*2),u=(n.eavesMm??1880)*Ue,p=(n.ridgeMm??2184)*Ue,g=ab(n),m=g==="tg"||g==="loglap",{colour:_,painted:f}=ob(n),w=new le(_),x=q=>w.clone().multiplyScalar(q),v=f?.7:.86,T=xi(_,g,f,(($=n.studio)==null?void 0:$.boards)==="vertical");T.tex.repeat.set(1/T.tileW,1/T.tileH);const A=g==="loglap",E=A?new ee({color:x(.42),roughness:1}):new ee({map:T.tex,roughness:v}),C=new ee({map:T.tex,roughness:v}),M=new ee({color:x(.72),roughness:.95}),y=new ee({color:2893859,roughness:1}),b=new ee({color:13225168,roughness:.38,metalness:.55}),P=new ee({color:ip[ao(n)],roughness:.45,side:hs}),U=new ee({color:ip.White,roughness:.45,side:kn}),k=dn(n),L=!!n.summer,B=(q,gt,vt,mt)=>{const lt=Rl(q,k,L?dd(q,n):null);if(lt.u0+=mt,lt.u1+=mt,k||L||q.kind==="door")return lt;const zt=Math.max(0,lt.v1-(Math.min(jn(n,gt,lt.u0,vt,u,p),jn(n,gt,lt.u1,vt,u,p))-1.2));return{...lt,v0:lt.v0-zt,v1:lt.v1-zt}},Y=A?Ji+.1:.12,W=L?kg(n):Y,tt=(Ut=n.summer)!=null&&Ut.verandahFt?n.summer.verandahFt*12:0,bt=k?-1.1-45*Ue:-3.5,Ct=zm(n),dt=Ct?V1(bt):-3.7,Pt=op(x(f?1:1.03).getHex(),f),G=new ee({map:Pt,roughness:f?.62:.74,side:wn}),it=new ee({color:1776153,roughness:.48,metalness:.35}),Mt=new ee({map:ub(),transparent:!0,depthWrite:!1,roughness:1,envMapIntensity:.2,side:wn}),ht=xi(13081187,"tg",!1);ht.tex.repeat.set(1/ht.tileW,1/ht.tileH);const Yt=!dn(n)||!!n.studio.pack&&n.studio.pack!=="ultimate",It=xi(13081187,"tg",!1,((J=n.studio)==null?void 0:J.boards)==="vertical");It.tex.repeat.set(1/It.tileW,1/It.tileH);const Jt=Yt?new ee({map:It.tex,color:11577500,roughness:.95,side:wn}):null,fe=Yt?new ee({map:ht.tex,color:11577500,roughness:.95,side:wn}):new ee({color:n.studio.pack?14210509:12170926,roughness:1,side:wn}),j=g==="composite",ct=((ot=eb.find(([q])=>q.test(`${n.treatment??""} ${n.cladding??""}`)))==null?void 0:ot[1])??6581363,D=new ee({color:j?ct:x(g==="cedar"?.9:1),roughness:v}),Ft=50*Ue,at=A?Ji+.08:14*Ue,Gt=A?100*Ue:50*Ue,St=A?19*Ue:14*Ue,Zt=[],Nt={},I=!!((Ht=n.studio)!=null&&Ht.pack),R=110*Ue,H=(q,gt=!0)=>(q.castShadow=gt,q.receiveShadow=!0,s.add(q),q),et=r?Hm:ce;for(const q of et){let gt=function(X){const Z=zt(X),Tt=Z.u1-Z.u0,pt=Z.v1-Z.v0;Z.u0+Tt/2,Z.v0+pt/2;const Q=vt.openings.filter(ge=>ge!==X).map(zt),At=(ge,Me,_e)=>{const Te=Math.min(1e9,...ge.filter(Qn=>Qn>-.01));return Te<Me?Te<_e?Te/2:1.5:Me<3?Me:1.5},te=ge=>Math.min(1e9,...S.map(ge).filter(Me=>Me>-.01)),ae=mt?sp[g][0]*Ue:0,oe=ge=>({left:Math.min(At(Q.map(Me=>Z.u0-Me.u1),Z.u0-ae,ge),te(Me=>Z.u0-Me[1])),right:Math.min(At(Q.map(Me=>Me.u0-Z.u1),lt-Z.u1-ae,ge),te(Me=>Me[0]-Z.u1))}),re=ge=>{const Me=A?Ji-.1:0;for(const[_e,Te]of[[ge.dark,y],[ge.timber,G],[ge.glass,Mt],[ge.iron,it],[ge.stud,b]])_e.empty||Rt(_e.geometry(),Te,Me)},Lt=11+ce.indexOf(q)*977+vt.openings.indexOf(X)*131,vn=!!t&&X.id===t,Ie=L?dd(X,n):null;if(Ie){const ge=nd(Lt),Me=oe(5.2);X.kind==="door"?I1(ge,Ie,Z,X.hinges,Me):L1(ge,Ie,Z,!!X.opening,Me,vn),re(ge);return}if(k){const ge=(Te,Qn)=>Math.max(.3,Math.min(Ft,Qn-Gt,...Te.filter(Je=>Je>=0).map(Je=>Je/2))),Me=X.corner==="L"?0:ge(Q.map(Te=>Z.u0-Te.u1),Z.u0),_e=X.corner==="R"?0:ge(Q.map(Te=>Te.u0-Z.u1),lt-Z.u1);{const Te=new xn(90+me*7+vt.openings.indexOf(X));Te.mitred(Z.u0,Z.u1,Z.v0,Z.v1,Me,_e,X.sillIn?Ft:0,Ft,0,at),Rt(Te.geometry(),j?D:G)}if(j){for(const Te of td(Z.v0+6,Z.v1-4))Me>1&&Qt(Z.u0-Me/2,Te,at),_e>1&&Qt(Z.u1+_e/2,Te,at);for(const Te of td(Z.u0+4,Z.u1-4))Qt(Te,Z.v1+Ft/2,at),X.sillIn&&Qt(Te,Z.v0-Ft/2,at)}}if(ic(X)){const ge=nd();B1(ge,Z,{door:X.kind==="door",opening:!!X.opening,transomIn:X.transomIn,casement:X.casement,topHung:X.topHung,midrailIn:X.midrailIn,hinge:X.hinges==="L"?1:-1,glass:X.glass,leaded:X.leaded,corner:X.corner,lightIn:X.lightIn},vn).forEach(Me=>{const _e=new si,Te=new si;_e.add(Te),_e.applyMatrix4(new de().makeBasis(_t.u,Li,_t.n)),_e.position.copy(_t.o).addScaledVector(_t.u,Me.u);for(const[Je,mi]of[[Me.timber,P],[Me.glass,Mt],[Me.dark,y],[Me.stud,ao(n)==="White"?P:b]])if(!Je.empty){const ti=new qt(Je.geometry(),mi);ti.castShadow=mi!==Mt,ti.receiveShadow=!0,Te.add(ti)}{const Je=new qt(Me.timber.geometry(),U);Je.receiveShadow=!0,Te.add(Je)}const Qn=-Me.deg*Math.PI/180;Te.rotation.y=Qn*e,i.push({leaf:Te,turn:Qn}),s.add(_e)});for(const[Me,_e]of[[ge.timber,P],[ge.glass,Mt],[ge.dark,y],[ge.stud,ao(n)==="White"?P:b]])Me.empty||Rt(Me.geometry(),_e);Rt(ge.timber.geometry(),U);return}const bn=nd(Lt),Ci=oe(3.2);X.kind==="door"?F1(bn,Z,{pair:Tt>40,hinges:X.hinges,strips:!k,stable:/stable/i.test(`${X.type} ${X.label}`),ironwork:A||/sd/i.test(X.type??"")?"band":g==="tg"?"tee15":"tee9"},Ci):m||X.panes||X.opening?k1(bn,Z,X.panes??1,!!X.opening,Ci,vn):D1(bn,Z,Ci),re(bn)};const vt=n.walls[q]??{frameLengthIn:a,openings:[]},mt=(q==="front"||q==="back")===He(n)?c:0,lt=vt.frameLengthIn+mt*2,zt=X=>B(X,q,lt,mt),Et=X=>{const Z=gb(n,q,lt,u,p,X);for(const Tt of vt.openings){const pt=zt(Tt),Q=new eh;Tt.corner&&(pt.u0=Math.max(X+.03,pt.u0),pt.u1=Math.min(lt-X-.03,pt.u1)),Q.moveTo(pt.u0,pt.v0),Q.lineTo(pt.u1,pt.v0),Q.lineTo(pt.u1,pt.v1),Q.lineTo(pt.u0,pt.v1),Q.lineTo(pt.u0,pt.v0),Z.holes.push(Q)}return Z},Wt=Et(0),he=new la(Wt,{depth:Vr,bevelEnabled:!1}),me=et.indexOf(q),Le=X=>{var Tt;const Z=X.clone();if(X.map){Z.map=X.map.clone(),Z.map.version++;const pt=((Tt=n.studio)==null?void 0:Tt.boards)==="vertical",Q=me*.29,At=me*5/16;Z.map.offset.set(pt?At:Q,pt?Q:At)}return Z},Re=new qt(he,[Le(E),M]),_t=r?Al(q,a):ap(q,d,h);Nt[q]={o:_t.o.clone().addScaledVector(_t.u,mt),u:_t.u.clone(),n:_t.n.clone()},Re.applyMatrix4(_t.m),H(Re);const ft=new qt(I?new la(Et(Vr+.1),{depth:R-Vr,bevelEnabled:!1}):new Zh(Wt),Jt??fe);ft.applyMatrix4(new de().makeTranslation(0,0,Vr+.05)),ft.applyMatrix4(_t.m),H(ft);const wt=(X,Z,Tt,pt,Q,At,te,ae=!0)=>{const oe=new qt(new we(X,Z,Tt),pt);return oe.applyMatrix4(new de().makeBasis(_t.u,Li,_t.n)),oe.position.copy(_t.o).addScaledVector(_t.u,Q).addScaledVector(Li,At).addScaledVector(_t.n,te),H(oe,ae)},Rt=(X,Z,Tt=0)=>{const pt=new qt(X,Z);return pt.applyMatrix4(new de().makeBasis(_t.u,Li,_t.n)),pt.position.copy(_t.o).addScaledVector(_t.n,Tt),H(pt,Z!==Mt)},Qt=(X,Z,Tt)=>Zt.push(_t.o.clone().addScaledVector(_t.u,X).addScaledVector(Li,Z).addScaledVector(_t.n,Tt));A&&Rt(E1(lt,Zm(n,q,lt,u,p),vt.openings.map(X=>zt(X)),fc.loglap,Ji,{w:1,h:1}),Le(C));const se=q==="front"||q==="back";for(const X of[0,1]){const Z=jn(n,q,X*lt,lt,u,p),Tt=pt=>X?lt-pt:pt;if(k){const pt=se?St:0,Q=Gt-(se?0:St),At=new xn(60+me*7+X),te=X?lt-Q+pt:-pt,ae=vt.openings.find(Lt=>Lt.corner===(X?"R":"L")),oe=ae&&zt(ae),re=oe?[[0,oe.v0],[oe.v1,Z]]:[[0,Z]];for(const[Lt,vn]of re)At.board(te,te+Q,Lt,vn,0,St,!0);if(Rt(At.geometry(),j?D:G),j)for(const Lt of td(7,Z-9))(!oe||Lt<oe.v0-1||Lt>oe.v1+1)&&Qt(Tt(Gt*.42),Lt,St)}else if(r&&q==="front"){const pt=new xn(60+me*7+X),Q=2,At=(A?Ji:0)+.6;pt.board(X?lt-Q:-.2,X?lt+.2:Q,0,Z-.1,-.2,At,!0),Rt(pt.geometry(),G)}else if(r?q==="back"||q==="back2":se===He(n)){const[pt,Q]=sp[g].map(ae=>ae*Ue),At=A?Ji+.05:.1,te=new xn(60+me*7+X);te.board(X?lt-pt:-At,X?lt+At:pt,0,Z,-Q,At,!0),Rt(te.geometry(),G),wt(.12,Z,.06,M,Tt(pt+.05),Z/2,(A?Ji*.6:0)+.03,!1)}}const S=(r?[]:Pg(n,q)).map(X=>[mt+X-gl.w/2,mt+X+gl.w/2]);S.forEach(([X,Z],Tt)=>{const pt=new xn(90+me*7+Tt),Q=Math.min(jn(n,q,X,lt,u,p),jn(n,q,Z,lt,u,p));pt.board(X,Z,0,Q,0,gl.d+(A?Ji:0),!0),Rt(pt.geometry(),G)}),vt.openings.forEach((X,Z)=>{const Tt=s.children.length;gt(X);for(let pt=Tt;pt<s.children.length;pt++)s.children[pt].userData.opening={wall:q,idx:Z}});const F=r?{front:"Front",left:"Left",right:"Right",back:"Back right",back2:"Back left"}[q]:He(n)?{front:"Front · high side",back:"Back · low side",left:"Left end",right:"Right end"}[q]:q[0].toUpperCase()+q.slice(1),V=15+(q==="front"?tt:0),z=new Xo({color:5989458}),N=new si,K=(X,Z,Tt,pt)=>{const Q=new qt(new we(X,.12,Z),z);Q.position.set(Tt,0,pt),N.add(Q)};K(lt,.7,0,0),K(.7,9,-lt/2,0),K(.7,9,lt/2,0),N.applyMatrix4(new de().makeBasis(_t.u,Li,_t.n)),N.position.copy(_t.o).addScaledVector(_t.u,lt/2).addScaledVector(_t.n,V).setY(dt+.4),N.userData.normal=_t.n.clone(),s.add(N);const rt=_b(`${F} · ${Hn(n,q==="back2"?"back":q)}${(Bt=n.studio)!=null&&Bt.onSite&&(q==="front"||q==="back")?` · ${n.studio.onSite}`:""}`);rt.position.copy(_t.o).addScaledVector(_t.u,lt/2).addScaledVector(_t.n,V+9).setY(dt+.4),rt.userData.normal=_t.n.clone(),s.add(rt)}if(Zt.length){const q=new sr(new so(.14,8,6),new ee({color:new le(ct).multiplyScalar(.6),roughness:.6}),Zt.length);Zt.forEach((gt,vt)=>q.setMatrixAt(vt,new de().makeTranslation(gt))),s.add(q)}Ct&&!r&&q1(s,d,h+tt,tt/2,bt,bt+(k?1.6:2),rd);const ut=new ee({color:8219216,roughness:1}),nt=new ee({color:x(.7),roughness:1});r||(H(new qt(new we(d+.6,1.1,h+.6),nt)).position.y=-.55);const jt=Fl[((ue=n.studio)==null?void 0:ue.floor)??""],Dt=jt?(()=>{const q=fb(jt);return q.repeat.set(d/48,h/32),new ee({map:q,roughness:.75})})():(()=>{const q=xi(13081187,"tg",!1,!0);return q.tex.repeat.set(h/q.tileW,d/q.tileH),new ee({map:q.tex,color:12893360,roughness:.95})})();if(r||(H(new qt(new we(d-1.6,.06,h-1.6),Dt),!1).position.y=.04),!r){const q=L?2.4:.4,gt=d/2-.85,vt=h/2-.85,mt=[],lt=[],zt=Wt=>{for(const he of[0,1,2,0,2,3])mt.push(...Wt[he]),lt.push(Wt[he][0],Wt[he][2])};if(He(n))zt([[-gt,u-q,-vt],[gt,u-q,-vt],[gt,p-q,vt],[-gt,p-q,vt]]);else for(const Wt of[-1,1])zt([[0,p-q,-vt],[0,p-q,vt],[Wt*gt,u-q,vt],[Wt*gt,u-q,-vt]]);const Et=new _n;Et.setAttribute("position",new Ae(mt,3)),Et.setAttribute("uv",new Ae(lt,2)),Et.computeVertexNormals(),o.push(H(new qt(Et,fe),!1))}if(k&&ke(),k){const q=new ee({color:9077848,roughness:.95}),gt=45*Ue,vt=45*Ue,mt=-1.1-gt/2,lt=[];for(let zt=0;zt<h-vt-.5;zt+=12)lt.push(zt);lt.push(h-vt);for(const zt of lt)H(new qt(new we(d-vt*2,gt,vt),q)).position.set(0,mt,-h/2+vt/2+zt);for(const zt of[-1,1])H(new qt(new we(vt,gt,h),q)).position.set(zt*(d/2-vt/2),mt,0)}else if(!r){const q=He(n),gt=q?d:h,vt=q?h:d,mt=Math.max(3,Math.round(vt/12)+1);for(let lt=0;lt<mt;lt++){const zt=H(new qt(q?new we(gt+.2,2.4,1.6):new we(1.6,2.4,gt+.2),ut)),Et=-vt/2+1+lt*(vt-2)/(mt-1);q?zt.position.set(0,-2.3,Et):zt.position.set(Et,-2.3,0)}}let Vt=400;const ye=(q,gt,vt)=>{const mt=new xn(++Vt),lt=q>=vt,zt=lt?q:vt,Et=lt?vt:q;mt.board(-zt/2,zt/2,-gt/2,gt/2,-Et/2,Et/2),mt.quad([zt/2,-gt/2,-Et/2],[-zt/2,-gt/2,-Et/2],[-zt/2,gt/2,-Et/2],[zt/2,gt/2,-Et/2]);const Wt=new qt(mt.geometry(),G);return lt||(Wt.rotation.y=Math.PI/2),Wt},xt=pb(rb(n)),$t=(q,gt)=>{const vt=xt.clone();return vt.version++,vt.repeat.set(q/26,gt/26),new ee({map:vt,roughness:.97})},ie=.4,ne=125*Ue;if(r)Z1(s,n,u,p,bt,Ct,{add:H,felt:$t,join:G,lining:fe,bearer:ut,edge:nt,boards:(()=>{const q=xi(13081187,"tg",!1,!0);return q.tex.repeat.set(1/q.tileW,1/q.tileH),new ee({map:q.tex,color:12893360,roughness:.95})})(),plank:()=>new xn(++Vt),diamond:Se,deck:rd,roofT:ze});else if(He(n)&&k){const q={front:24,back:4,left:0,right:0,...((Be=n.studio)==null?void 0:Be.overhangIn)??{}},gt=p-u,vt=h,mt=Math.atan2(gt,vt),lt=Math.cos(mt),zt=190*Ue,Et=Math.sqrt(gt*gt+vt*vt)+(q.front+q.back)/lt,Wt=d+q.left+q.right,he=new ee({color:2434858,roughness:.82}),me=Qo(n),Le=new ee({color:x(f?.95:.8),roughness:v}),Re=me==="Match cladding"?Le:new ee({color:hl[me],roughness:.55}),_t=new si;_t.add(new qt(new we(Wt,ze,Et),he));const ft=Q=>{const At=xi(_,"tg",!1);return At.tex.repeat.set(Q/At.tileW,.25),At.tex.offset.y=Q%7/8,new ee({map:At.tex,roughness:v})},wt=(Q,At,te,ae)=>{const oe=new qt(new we(Q,zt,At),g==="cedar"&&me==="Match cladding"?ft(Math.max(Q,At)):Re);oe.position.set(te,-zt/2+ze/2+.4,ae),_t.add(oe)};wt(Wt+1.6,.8,0,Et/2+.4),wt(Wt+1.6,.8,0,-Et/2-.4),wt(.8,Et+1.6,-Wt/2-.4,0),wt(.8,Et+1.6,Wt/2+.4,0);const Rt=ze/2+.4-zt;if(j&&me!=="Match cladding"){const Q=ze/2+.4-zt/2,At=[];for(const oe of[-1,1])for(const re of[-1,1]){const Lt=new qt(new we(2.4,zt+.1,2.4),Re);Lt.position.set(oe*(Wt/2-.3),Q,re*(Et/2-.3)),_t.add(Lt)}const te=oe=>Array.from({length:Math.max(2,Math.round(oe/30))},(re,Lt,vn=Math.max(2,Math.round(oe/30)))=>-oe/2+7+Lt*(oe-14)/(vn-1));for(const oe of[-.7,.7]){for(const re of te(Wt))for(const Lt of[-1,1])At.push(new O(re,Q+oe,Lt*(Et/2+.82)));for(const re of te(Et))for(const Lt of[-1,1])At.push(new O(Lt*(Wt/2+.82),Q+oe,re))}const ae=new sr(new so(.24,10,6),Re,At.length);At.forEach((oe,re)=>ae.setMatrixAt(re,new de().makeTranslation(oe))),_t.add(ae)}const Qt=new ee({color:j&&me!=="Match cladding"?hl[me]:hl.Anthracite,roughness:.55}),se=38*Ue,S=28*Ue,F=-Et/2-.8,V=new qt(new we(Wt+1.6,se,S),Qt);V.position.set(0,Rt+se/2,F-S/2),_t.add(V);const z=new qt(new we(Wt+1.6,S,32*Ue),Qt);z.rotation.x=Math.PI/5,z.position.set(0,Rt+.24,F-S/2-.6),_t.add(z);const N=j&&me!=="Match cladding",K=(Q,At,te=!1)=>{const ae=xi(_,"tg",f,te);return ae.tex.repeat.set((te?At:Q)/ae.tileW,(te?Q:At)/ae.tileH),new qt(new we(Q,.7,At),N?Re:new ee({map:ae.tex,roughness:v}))},rt=q.front/lt,X=q.back/lt,Z=Et-rt-X;for(const[Q,At]of[[q.left,-1],[q.right,1]])if(Q>0){const te=K(Q,Z,!0);te.position.set(At*(Wt/2-Q/2),Rt+.35,(X-rt)/2),_t.add(te)}if(rt>0){const Q=K(Wt,rt);Q.position.set(0,Rt+.35,Et/2-rt/2),_t.add(Q)}if(X>0){const Q=K(Wt,X);Q.position.set(0,Rt+.35,-Et/2+X/2),_t.add(Q)}_t.rotation.x=-mt;const Tt=.4,pt=new O((q.right-q.left)/2,(p+u)/2-Tt-Rt/lt,0).add(new O(0,Math.sin(mt),Math.cos(mt)).multiplyScalar((q.front-q.back)/lt/2));_t.position.copy(pt),_t.traverse(Q=>{Q.isMesh&&(Q.castShadow=!0,Q.receiveShadow=!0)}),s.add(_t),o.push(_t)}else if(k)pe();else if(He(n)){const q=p-u,gt=h,vt=Math.atan2(q,gt),mt=(W-tp)/2,lt=(gt+W+tp)/Math.cos(vt),zt=d+Y*2,Et=.8,Wt=new si,he=(wt,Rt,Qt,se)=>{wt.position.set(Rt,Qt,se),Wt.add(wt)};he(new qt(new we(zt,ze,lt),$t(zt,lt)),0,0,0),he(ye(zt+Et*2,ne,Et),0,ze/2+ie-ne/2,lt/2+Et/2);for(const wt of[-1,1])he(ye(Et,ne,lt+1.4),wt*(zt/2+Et/2),ze/2+ie-ne/2,-.7);he(new qt(new we(zt,3.7,.4),$t(zt,3.7)),0,ze/2-1.8,-lt/2-.2);const me=zt,Le=lt+.4,Re=-.2;he(new qt(new we(me,.1,Le),$t(me,Le)),0,ze/2+.05,Re),he(new qt(new we(me,.1,Le/2),$t(me,Le/2)),0,ze/2+.14,Re+Le/4),Wt.rotation.x=-vt;const _t=1;if(Wt.position.set(0,(p+u)/2+_t+ze/(2*Math.cos(vt))+Math.tan(vt)*mt,mt),L){const wt=xi(_,"tg",f);wt.tex.repeat.set(zt/wt.tileW,lt/wt.tileH);const Rt=new qt(new we(zt-.9,.3,lt-.9),new ee({map:wt.tex,roughness:v}));Rt.position.y=-ze/2-.15,Wt.add(Rt);const Qt=W/Math.cos(vt)+.6,se=xi(_,"tg",f);se.tex.repeat.set(zt/se.tileW,Qt/se.tileH);const S=new qt(new we(zt,.5,Qt),new ee({map:se.tex,roughness:v}));S.position.set(0,ze/2-ne+.35,lt/2-Qt/2),Wt.add(S)}const ft=new ee({color:x(.78),roughness:.95});for(const[wt,Rt]of[[h/2-.75,p],[-h/2+.75,u]])H(new qt(new we(d,_t,1.5),ft)).position.set(0,Rt+_t/2,wt);for(const wt of[-d/2+.75,d/2-.75]){const Rt=H(new qt(new we(1.5,_t,Math.hypot(q,gt)),ft));Rt.rotation.x=-vt,Rt.position.set(wt,(p+u)/2+_t/2,0)}Wt.traverse(wt=>{wt.isMesh&&(wt.castShadow=!0,wt.receiveShadow=!0)}),s.add(Wt)}else{const q=p-u,gt=d/2,vt=Math.atan2(q,gt),mt=Math.sqrt(q*q+gt*gt)+K1,lt=Y,zt=W,Et=h+lt+zt,Wt=(zt-lt)/2,he=.8,me=Et,Le=L?xi(_,"tg",f):null;Le&&Le.tex.repeat.set(mt/Le.tileW,Et/Le.tileH);const Re=Le?new ee({map:Le.tex,roughness:v}):null,_t=new ee({color:x(f?.9:.8),roughness:.9}),ft=[];for(const wt of[-1,1]){const Rt=new si;Rt.add(new qt(new we(mt,ze,Et),$t(mt,Et)));const Qt=new qt(new we(.35,3.8,Et),$t(3.8,Et));Qt.position.set(wt*(mt/2+.15),ze/2-1.85,0),Qt.rotation.z=wt*vt,Rt.add(Qt);const se=Math.cos(vt),S=Math.sin(vt),F=se*mt+.4,V=p-S*mt+ze/2-1.6;for(let N=-Et/2+3;N<Et/2;N+=6)ft.push(new O(wt*F,V,N+Wt));if(L){const N=new qt(new we(mt-.6,.5,Et-1),Re);N.position.set(0,-ze/2-.2,0),Rt.add(N);for(const K of[.06,.36,.68,.95]){const rt=new qt(new we(1.75,1.75,Et-1.6),_t);rt.position.set(wt*mt*(K-.5),-ze/2-1.3,0),Rt.add(rt)}}const z=(N,K,rt)=>{const X=Math.tan(vt)*(ze/2+rt+.1),Z=K+X,Tt=new qt(new we(Z,.1,me),$t(Z,me));Tt.position.set(wt*(-mt/2+N-X+Z/2),ze/2+rt,0),Rt.add(Tt)};z(0,mt+.3,.05),z(0,Math.min(19.7,mt*.48),.14),Rt.rotation.z=-wt*vt,Rt.position.set(wt*Math.cos(vt)*(mt/2),p-Math.sin(vt)*(mt/2)+ze/2+.2,Wt),Rt.traverse(N=>{N.isMesh&&(N.castShadow=!0,N.receiveShadow=!0)}),s.add(Rt)}{const wt=Math.tan(vt),Rt=Math.cos(vt)*mt+.4+1,Qt=p+ze/2+.2+(ze/2+ie)/Math.cos(vt),se=(L?5.3:ne)/Math.cos(vt);for(const S of[1,-1])for(const F of[-1,1]){const V=new xn(++Vt),z=(Z,Tt,pt)=>[Z,Qt-Math.abs(Z)*wt-(Tt?se:0),pt],[N,K]=F<0?[-Rt,-.02]:[.02,Rt],rt=F<0?N:K;V.quad(z(N,!0,he),z(K,!0,he),z(K,!1,he),z(N,!1,he),!1,void 0,wt*F),V.quad(z(N,!0,0),z(N,!1,0),z(K,!1,0),z(K,!0,0),!1,void 0,wt*F),V.quad(z(N,!1,he),z(K,!1,he),z(K,!1,0),z(N,!1,0),!1,void 0,wt*F),V.quad(z(N,!0,0),z(K,!0,0),z(K,!0,he),z(N,!0,he),!1,void 0,wt*F),V.quad(z(rt,!0,0),z(rt,!0,he),z(rt,!1,he),z(rt,!1,0),!0);const X=H(new qt(V.geometry(),G));X.position.z=S*(Et/2)+Wt,S<0&&(X.rotation.y=Math.PI)}}if(g!=="weatherboard")for(const wt of[1,-1]){const Rt=H(new qt(Se(5.2,2.1),G));Rt.position.set(0,p-1.2,wt*(Et/2+he)+Wt),wt<0&&(Rt.rotation.y=Math.PI)}if(ft.length){const wt=new sr(new so(.2,6,4),new ee({color:12172477,roughness:.5,metalness:.4}),ft.length);ft.forEach((Rt,Qt)=>wt.setMatrixAt(Qt,new de().makeTranslation(Rt))),s.add(wt)}}const Ot=eu(n);if(Ot){const q=ap(Ot.wall,d,h),gt=Ot.wall==="front"||Ot.wall==="back"?d:h,vt=Math.min(...n.walls[Ot.wall].openings.filter(_t=>_t.kind==="window").map(_t=>Rl(_t,!1,null).v0),27.7),mt=new xn(5077),lt=.9,zt=.8,Et=vt-.35,Wt=Math.max(3,Math.round((Ot.depth-lt+dl)/(H1+dl))),he=(Ot.depth-lt+dl)/Wt;for(let _t=0;_t<Wt;_t++)mt.board(lt,gt-lt,Et-zt,Et,-lt-_t*he-(he-dl),-lt-_t*he);const me=Math.max(2,Math.ceil((gt-4)/34)+1);for(let _t=0;_t<me;_t++){const ft=lt+1+(gt-lt*2-3.8)*_t/(me-1);mt.board(ft,ft+1.77,Et-zt-1.77,Et-zt,-Ot.depth+.4,-lt),mt.board(ft,ft+1.77,.05,Et-zt-1.77,-Ot.depth+.4,-Ot.depth+2.17,!0)}const Le=mt.geometry(),Re=new qt(Le,new ee({map:op(11036474,!1),roughness:.85,side:wn}));Re.applyMatrix4(new de().makeBasis(q.u,Li,q.n)),Re.position.copy(q.o),H(Re)}if(tt){const q=h/2+.2,gt=-.15,vt=n.summer.model!=="Kelmarsh",mt=rd();vt?(mt.rotation=Math.PI/2,mt.repeat.set(tt/40,Math.round(d/4.9)/4)):mt.repeat.set(d/40,Math.round(tt/4.9)/4);const lt=new ee({color:9732703,roughness:.95});H(new qt(new we(d,1.1,tt),[lt,lt,new ee({map:mt,roughness:.92}),lt,lt,lt])).position.set(0,gt-.55,q+tt/2);for(const[Et,Wt,he,me]of[[d,1.7,0,tt-.85],[d,1.7,0,tt/2],[1.7,tt,-d/2+.85,tt/2],[1.7,tt,d/2-.85,tt/2]])H(new qt(new we(Et,2.2,Wt),lt)).position.set(he,gt-2.2,q+me);{const Wt=(Re,_t,ft,wt,Rt,Qt,se=!1)=>{const S=new xn;S.board(-ft/2,ft/2,-_t/2,_t/2,-Re/2,Re/2,se),S.quad([-ft/2,_t/2,-Re/2],[ft/2,_t/2,-Re/2],[ft/2,-_t/2,-Re/2],[-ft/2,-_t/2,-Re/2],se);const F=new qt(S.geometry(),G);return F.rotation.y=Math.PI/2,F.position.set(wt,Rt,Qt),H(F)},he=(p-u)/h,me=Re=>p+1+(Re-h/2)*he+(ze-ne+.1)*Math.hypot(1,he),Le=Re=>He(n)?me(q+tt-2.75/2)+.15:u+(p-u)*(1-Math.abs(Re)/(d/2))-.3;for(const Re of[-1,1]){const _t=Re*(d/2-1.375),ft=q+tt-2.75/2,wt=Le(_t)-gt;Wt(2.75,wt,2.75,_t,gt+wt/2,ft,!0);const Rt=tt-2.75,Qt=q+Rt/2,se=29;Wt(2.75,1.9,Rt,_t,gt+se,Qt),Wt(2.75,1.9,Rt,_t,gt+1,Qt);const S=Math.max(1,Math.round(Rt/9)-1);for(let F=0;F<=S;F++)Wt(1.9,se-2.8,1.9,_t,gt+1.9+(se-2.8)/2,q+.95+(Rt-1.9)*F/(S+1),!0)}}}function Se(q,gt,vt=.6){const mt=new xn(++Vt),lt=[[0,-q],[gt,0],[0,q],[-gt,0]];mt.quad([...lt[0],vt],[...lt[1],vt],[...lt[2],vt],[...lt[3],vt],!0);for(let zt=0;zt<4;zt++){const Et=(zt+1)%4;mt.quad([...lt[zt],0],[...lt[Et],0],[...lt[Et],vt],[...lt[zt],vt],!0)}return mt.geometry()}function pe(){var N;const q={front:24,back:1,left:4,right:4,...((N=n.studio)==null?void 0:N.overhangIn)??{}},gt=190*Ue,vt=.4,mt=.8,lt=d/2,zt=(p-u)/lt,Et=Math.cos(Math.atan(zt)),Wt=gt/Et,he=h/2+q.front,me=-h/2-q.back,Le=he-me,Re=(he+me)/2,_t=lt+q.left,ft=lt+q.right,wt=K=>p-Math.abs(K)*zt-vt,Rt=new si,Qt=Qo(n),se=Qt==="Match cladding",S=new ee({color:se?x(f?.95:.8):hl[Qt],roughness:se?v:.55}),F=new ee({color:2434858,roughness:.82}),V=(K,rt,X,Z,Tt,pt,Q)=>{const At=new hc;At.moveTo(-X,K(X)),At.lineTo(0,K(0)),At.lineTo(Z,K(Z)),At.lineTo(Z,rt(Z)),At.lineTo(0,rt(0)),At.lineTo(-X,rt(X)),At.closePath();const te=new qt(new la(At,{depth:pt,bevelEnabled:!1}),Q);te.position.z=Tt,Rt.add(te)};V(wt,K=>wt(K)+Wt,_t+mt,ft+mt,he,mt,S),V(wt,K=>wt(K)+Wt,_t+mt,ft+mt,me-mt,mt,S),V(K=>wt(K)+Wt-1.6,K=>wt(K)+Wt-.35,_t,ft,me,Le,F);for(const[K,rt]of[[_t,-1],[ft,1]]){const X=new qt(new we(mt,Wt,Le),S);X.position.set(rt*(K+mt/2),wt(K)+Wt/2,Re),Rt.add(X)}const z=S.clone();z.color.multiplyScalar(.86);for(const K of[1,-1]){const rt=new qt(Se(Wt/2+3.6,3.2,1.1),z);rt.position.set(0,wt(0)+Wt/2,K>0?he+mt:me-mt),K<0&&(rt.rotation.y=Math.PI),Rt.add(rt)}for(const[K,rt]of[[_t,-1],[ft,1]]){const X=K/Et,Z=-rt*Math.atan(zt),Tt=(Q,At,te,ae)=>{const oe=xi(_,"tg",f);oe.tex.repeat.set(Q/oe.tileW,At/oe.tileH);const re=new qt(new we(Q,.6,At),!se&&j?S:new ee({map:oe.tex,roughness:v}));re.rotation.z=Z,re.position.set(rt*te*Et,wt(te*Et)+.35,ae),Rt.add(re)};Tt(X,q.front,X/2,h/2+q.front/2);const pt=rt<0?q.left:q.right;pt>0&&Tt(pt/Et,h,X-pt/Et/2,0)}Rt.traverse(K=>{K.isMesh&&(K.castShadow=!0,K.receiveShadow=!0)}),s.add(Rt),o.push(Rt)}function ke(){const q=n.studio.pack,gt=new ee({color:15921644,roughness:.6}),vt=new Xo({color:16774358}),mt=(ft,wt,Rt,Qt,se,S,F,V)=>{const z=Nt[ft],N=new qt(V??new we(...se),S);return N.applyMatrix4(new de().makeBasis(z.u,Li,z.n)),N.position.copy(z.o).addScaledVector(z.u,wt).addScaledVector(Li,Rt).addScaledVector(z.n,Qt),F&&(N.userData.outside={wall:ft,id:F}),H(N)},lt=-((I?R:Vr)+.4),zt=(ft,wt,Rt,Qt=9)=>!n.walls[ft].openings.some(se=>{const S=Rl(se,!0);return wt>S.u0-Qt&&wt<S.u1+Qt&&Rt>S.v0-Qt&&Rt<S.v1+Qt});if(q==="plus"||q==="ultimate"){for(let ft=0;ft<4;ft++){const wt=d*(ft+.5)/4;zt("back",wt,450*Ue)&&mt("back",wt,450*Ue,lt,[5.8,3.4,.5],gt)}if(zt("back",d-600*Ue,1600*Ue)&&mt("back",d-600*Ue,1600*Ue,lt-1,[9,8,3],gt),q==="plus")for(const ft of["left","right"]){const wt=h/2,Rt=1750*Ue;zt(ft,wt,Rt,5)&&(mt(ft,wt,Rt,lt-.6,[4.5,4.5,1],gt),mt(ft,wt,Rt+2.4,lt-2.4,[3.6,3.6,3.6],vt,void 0,new so(2,16,12)))}else for(const ft of[-d/3,0,d/3])for(const wt of[-h/4,h/4]){const Rt=He(n)?u+(wt+h/2)/h*(p-u):p-Math.abs(ft)/(d/2)*(p-u),Qt=new qt(new to(1.7,1.7,.4,20),vt);Qt.position.set(ft,Rt-.7,wt),s.add(Qt),o.push(Qt)}}if(q==="ultimate")for(const ft of ce){let wt=1;const Rt=n.walls[ft].frameLengthIn,Qt=n.walls[ft].openings.filter(se=>!se.sillIn).map(se=>[se.fromLeftIn,se.fromLeftIn+se.widthIn]).sort((se,S)=>se[0]-S[0]);for(const[se,S]of[...Qt,[Rt-1,Rt]])se-wt>1&&mt(ft,(se+wt)/2,2.4,lt,[se-wt,4.8,.7],gt),wt=S}const Et=new ee({color:15001059,roughness:.55}),Wt=g==="loglap"?Ji:.1,he=new Xo({color:16774876,toneMapped:!1}),me=w.getHSL({h:0,s:0,l:0},Ve).l>.62,Le=ft=>new Xo({...me?{alphaMap:rp(),color:16764782}:{map:rp(),color:16766346,blending:fd},transparent:!0,opacity:ft,depthWrite:!1,side:wn,toneMapped:!1}),Re=Le(.95),_t=Le(me?.5:.35);for(const ft of n.studio.outside??[])if(ft.kind==="light"){const wt=1800*Ue;mt(ft.wall,ft.atIn,wt,Wt+.3,[0,0,0],it,ft.id,new to(1.5,1.5,.6,20)).rotateX(Math.PI/2),mt(ft.wall,ft.atIn,wt,Wt+1,[.9,.9,1.6],it,ft.id),mt(ft.wall,ft.atIn,wt,Wt+2.7,[0,0,0],it,ft.id,new to(1.45,1.45,6.6,24));for(const Qt of[-1,1]){mt(ft.wall,ft.atIn,wt+Qt*3.34,Wt+2.7,[0,0,0],he,ft.id,new to(1.25,1.25,.1,20));const se=jn(n,ft.wall,ft.atIn,n.walls[ft.wall].frameLengthIn,u,p)-(wt+3.3),S=Qt>0?Math.max(6,Math.min(30,se)):42,F=new wr(Math.min(42*.8,2*Math.min(ft.atIn,n.walls[ft.wall].frameLengthIn-ft.atIn)),S);Qt>0&&F.attributes.uv.array.forEach((N,K,rt)=>{K%2&&(rt[K]=1-rt[K]*(S/30))}),Qt>0&&(F.attributes.uv.needsUpdate=!0);const V=mt(ft.wall,ft.atIn,wt+Qt*(3.3+S/2),Wt+.55,[0,0,0],Re,ft.id,F);V.castShadow=V.receiveShadow=!1,V.renderOrder=3,V.userData.glow=!0;const z=mt(ft.wall,ft.atIn,wt+Qt*(3.3+S*.3),Wt+2.7,[0,0,0],_t,ft.id,new wr(S*.42,S*.6).rotateZ(Qt>0?Math.PI:0));z.castShadow=z.receiveShadow=!1,z.renderOrder=4,z.userData.glow=!0}}else{const S=Wt+4+5.75;mt(ft.wall,ft.atIn,9.6,S,[32,22,11.5],Et,ft.id),mt(ft.wall,ft.atIn-5,9.6,S+11.5/2+.05,[0,0,0],y,ft.id,new to(8.6,8.6,.3,32)).rotateX(Math.PI/2);for(let N=0;N<4;N++)mt(ft.wall,ft.atIn-5,9.6,S+11.5/2+.3,[0,0,0],Et,ft.id,new Kh(2.2+N*2.1,.13,6,36));for(const N of[-1,1])mt(ft.wall,ft.atIn+N*11,-2.2,S,[2,1.8,11.5+1],y,ft.id);const V=n.walls[ft.wall].frameLengthIn,z=jn(n,ft.wall,ft.atIn,V,u,p)-11;mt(ft.wall,ft.atIn,z,lt-4,[33,11,8],gt)}}return{group:s,width:d,depth:h,ridge:p,eaves:u,walls:Nt,porch:tt,lid:o,doors:i,ground:dt,low:L,ownPad:r}}function xb(n,t){const e=dn(n),i=(t==="front"||t==="back")===He(n)&&!e&&!ui(n)?Vm:0,s=n.walls[t].frameLengthIn+i*2,o=(n.eavesMm??1880)*Ue,r=(n.ridgeMm??2184)*Ue,a=Zm(n,t,s,o,r).flatMap(c=>[[c.u0,c.h0],[c.u1,c.h1]]),l=n.walls[t].openings.map(c=>{const d=Rl(c,e,n.summer?dd(c,n):null);d.u0+=i,d.u1+=i;const h=e||n.summer||c.kind==="door"?0:Math.max(0,d.v1-(Math.min(jn(n,t,d.u0,s,o,r),jn(n,t,d.u1,s,o,r))-1.2));return{o:c,u0:d.u0,u1:d.u1,v0:d.v0-h,v1:d.v1-h}});return{len:s,top:a,boxes:l}}const ro=25.4,ii=115,Xr=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ii="#243f34",Vo="#5b6452",wb="#e6e7e1",lp="#cfe3ee",yb="#e05f24",Mb="#f5c542",eo={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};function bb(n,t,e){const i=n.walls[t].frameLengthIn*ro,s=e.fromLeftIn*ro,o=s+e.widthIn*ro;return t==="back"||t==="right"?[i-o,i-s]:[s,o]}function Sb(n){var s,o,r,a,l,c,d;const t=h=>Number(h)||0,e=h=>({...h,x:t(h.x),y:t(h.y),w:t(h.w),d:t(h.d)}),i=h=>[t(h[0]),t(h[1])];return{partitions:(s=n.partitions)==null?void 0:s.map(e),fittings:(o=n.fittings)==null?void 0:o.map(e),doors:(r=n.doors)==null?void 0:r.filter(h=>h.open in eo&&h.shut in eo).map(h=>({...h,x:t(h.x),y:t(h.y),w:t(h.w)})),rooms:(a=n.rooms)==null?void 0:a.map(h=>({...h,x:t(h.x),y:t(h.y)})),sockets:(l=n.sockets)==null?void 0:l.map(i),spots:(c=n.spots)==null?void 0:c.map(i),switches:(d=n.switches)==null?void 0:d.map(i),consumer:n.consumer&&i(n.consumer)}}const Eb={left:900,right:900,top:800,bottom:1150};function Tb(n){var p,g;const t=n.walls.front.frameLengthIn*ro,e=n.walls.left.frameLengthIn*ro,i=Sb(((p=n.studio)==null?void 0:p.plan)??{}),s=[],o=Eb,r=(m,_,f,w,x,v="")=>s.push(`<rect x="${m}" y="${_}" width="${f}" height="${w}" fill="${x}" ${v}/>`),a=(m,_,f,w=105,x="")=>s.push(`<text x="${m}" y="${_}" font-size="${w}" text-anchor="middle" fill="${Ii}" ${x}>${Xr(f)}</text>`),l=(m,_="",f=Ii)=>s.push(`<path d="${m}" fill="none" stroke="${f}" stroke-width="12" ${_}/>`);r(0,0,t,e,Ii),r(ii,ii,t-2*ii,e-2*ii,"#fbf7ee");for(const m of i.fittings??[]){const _=m.notIncluded?'stroke="#a3a69b" stroke-width="10" stroke-dasharray="46 34"':'stroke="#9a9d92" stroke-width="12"',f=m.notIncluded?"none":wb;if(m.kind==="wc"?(r(m.x+m.w*.08,m.y,m.w*.84,m.d*.3,f,`rx="25" ${_}`),s.push(`<ellipse cx="${m.x+m.w/2}" cy="${m.y+m.d*.64}" rx="${m.w*.4}" ry="${m.d*.36}" fill="${f}" ${_}/>`)):m.kind==="basin"?s.push(`<circle cx="${m.x+m.w/2}" cy="${m.y+m.d/2}" r="${m.w/2}" fill="${f}" ${_}/>`):r(m.x,m.y,m.w,m.d,f,_),m.kind==="shower"&&l(`M${m.x} ${m.y+m.d} L${m.x+m.w} ${m.y}`,m.notIncluded?'stroke-dasharray="46 34"':"","#a3a69b"),m.label){const w=m.x+m.w/2+35,x=m.y+m.d/2;s.push(`<text transform="translate(${w} ${x}) rotate(-90)" font-size="105" font-weight="700" text-anchor="middle" fill="${Ii}">${Xr(m.label)}</text>`,`<text transform="translate(${w+125} ${x}) rotate(-90)" font-size="88" text-anchor="middle" ${m.notIncluded?'font-weight="700" fill="#b3402a">NOT INCLUDED':`fill="${Vo}">`}</text>`)}}for(const m of i.partitions??[])r(m.x,m.y,m.w,m.d,Vo);const c=(m,_,f,w,x)=>{const[v,T]=[m+w[0]*f,_+w[1]*f],[A,E]=[m+x[0]*f,_+x[1]*f];l(`M${m} ${_} L${v} ${T}`),l(`M${v} ${T} A${f} ${f} 0 0 ${w[0]*x[1]-w[1]*x[0]>0?1:0} ${A} ${E}`,'stroke-dasharray="40 30"')};for(const m of i.doors??[])c(m.x,m.y,m.w,eo[m.open],eo[m.shut]);for(const m of["front","back","left","right"])for(const _ of n.walls[m].openings){const[f,w]=bb(n,m,_),x=m==="front"||m==="back",v=(f+w)/2,T=`${Math.round(_.widthIn*ro)} x ${Math.round(_.heightIn*ro)}`,A=m==="front"?e-ii:m==="right"?t-ii:0,E=(M,y="")=>x?r(f,A,w-f,ii,M,y):r(A,f,ii,w-f,M,y);if(_.kind==="door"){E("#fbf7ee");const M=_.hinges==="L";m==="front"&&c(M?f:w,e,w-f,eo.down,M?eo.right:eo.left)}else E("#fff"),x?r(f,A+22,w-f,ii-44,lp,`stroke="${Ii}" stroke-width="10"`):r(A+22,f,ii-44,w-f,lp,`stroke="${Ii}" stroke-width="10"`),_.casement&&l(x?`M${v} ${A+22} v${ii-44}`:`M${A+22} ${v} h${ii-44}`);const C=m==="front"?e+(_.kind==="door"?w-f+130:150):-75;x?(a(v,C,T),_.kind==="door"&&a(v,C+115,`opens out, hinged ${_.hinges==="L"?"left":"right"}`,88,'fill-opacity="0.75"')):s.push(`<text transform="translate(${m==="left"?-70:t+150} ${v}) rotate(-90)" font-size="105" text-anchor="middle" fill="${Ii}">${T}</text>`)}for(const[m,_]of i.spots??[])s.push(`<circle cx="${m}" cy="${_}" r="62" fill="${Mb}" stroke="#8a6d00" stroke-width="10"/>`);(i.sockets??[]).forEach(([m,_],f)=>{r(m-68,_-68,136,136,yb,'rx="22"'),s.push(`<text x="${m}" y="${_+36}" font-size="100" font-weight="700" text-anchor="middle" fill="#fff">${f+1}</text>`)});for(const[m,_]of i.switches??[])s.push(`<circle cx="${m}" cy="${_}" r="58" fill="#fff" stroke="${Ii}" stroke-width="14"/><text x="${m}" y="${_+30}" font-size="82" font-weight="700" text-anchor="middle" fill="${Ii}">S</text>`);if(i.consumer){const[m,_]=i.consumer;r(m-95,_-66,190,132,Vo,'rx="14"'),s.push(`<text x="${m}" y="${_+32}" font-size="86" font-weight="700" text-anchor="middle" fill="#fff">CU</text>`)}for(const m of i.rooms??[]){if(m.x<0){s.push(`<text transform="translate(-70 ${m.y}) rotate(-90)" font-size="100" font-weight="700" text-anchor="middle" fill="${Ii}">${Xr(m.name)}</text>`),(m.lines??[]).forEach((_,f)=>s.push(`<text transform="translate(${-200-f*120} ${m.y}) rotate(-90)" font-size="82" text-anchor="middle" fill="${Vo}">${Xr(_)}</text>`));continue}a(m.x,m.y,m.name,150,'font-weight="700"'),(m.lines??[]).forEach((_,f)=>a(m.x,m.y+150+f*125,_,100,'fill-opacity="0.75"'))}const d=`stroke="${Vo}" stroke-width="9"`,h=`fill="${Vo}"`;s.push(`<path d="M0 -330 H${t} M0 -380 v100 M${t} -380 v100 M${t+420} 0 V${e} M${t+370} 0 h100 M${t+370} ${e} h100" fill="none" ${d}/>`);const u=m=>Math.round(m).toLocaleString("en-GB");return s.push(`<text x="${t/2}" y="-400" font-size="125" text-anchor="middle" ${h}>${u(t)}${(g=n.studio)!=null&&g.onSite?` (${Xr(n.studio.onSite)})`:""}</text>`,`<text transform="translate(${t+580} ${e/2}) rotate(-90)" font-size="125" text-anchor="middle" ${h}>${u(e)}</text>`),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-900 -800 ${t+o.left+o.right} ${e+o.top+o.bottom}" font-family="Inter, 'Segoe UI', Arial, sans-serif">${s.join("")}</svg>`}const su={kind:"shed",model:"Kelmarsh",roof:"apex",clad:"shiplap",length:8,gable:6,extraIn:0,door:"single",treatment:"complete",paint:null,felt:"20kg",verandahFt:0,picks:{},metres:!1},Ur={single:{type:"d_std",label:"Standard Shed Door",widthIn:25.98,button:"26 Inch"},stable:{type:"d_stable",label:"Stable Door (26in)",widthIn:25.98,button:"26 Inch Stable"},wide:{type:"d_std30",label:"Standard Shed Door (30in)",widthIn:30,button:"30 Inch"},double:{type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,button:"53 Inch Double"},sd2:{type:"d_sd_dbl",label:"Super Duty Double Door",widthIn:60.5,button:"60 Inch Double, standard"},sd:{type:"d_sd",label:"Super Duty Door",widthIn:30,button:"30 Inch Single"}},Mr={weatherboard:{button:"Weatherboard (Overlap)",record:"Weatherboard"},shiplap:{button:"Shiplap T&G",record:"Shiplap T&G"},heavy:{button:"Heavy Duty T&G (Flat)",record:"Heavy Duty T&G"},super:{button:"Super Duty 22mm Loglap",record:"22mm Loglap (Super Duty)"}},br={pent:"Pent",rpent:"Reverse Pent",apex:"Apex",rapex:"Reverse Apex"},Ab=[[0,"Standard Height"],[4,"+4in Extra Height"],[8,"+8in Extra Height"],[12,"+12in Extra Height"]],jo={Kelmarsh:{length:8,gable:8,roof:"apex"},Elkington:{length:8,gable:8,roof:"apex"},Welford:{length:12,gable:8,roof:"pent"},Stamford:{length:6,gable:8,roof:"apex"},"Elkington Corner":{length:8,gable:8,roof:"apex"}},ou=["Kelmarsh","Elkington","Welford","Stamford","Elkington Corner"],Sr=n=>n.kind==="summer"&&n.model==="Elkington Corner",cp=n=>{try{return JSON.parse(decodeURIComponent(escape(atob(n.slice(0,12e3).replace(/-/g,"+").replace(/_/g,"/")))))}catch{return null}};function Rb(n,t=""){const e=cp(n),i=t?cp(t):null;e&&i&&typeof i=="object"&&!Array.isArray(i)&&(e.o={...e.o??{},...i});const s=+(e==null?void 0:e.w),o=+(e==null?void 0:e.d),r=["pent","rpent","apex","rapex"].find(h=>h===(e==null?void 0:e.r)),a={weatherboard:"weatherboard",shiplap:"shiplap",hd_tg:"heavy",loglap:"super"}[e==null?void 0:e.c];if(!(s>=3&&s<=40&&o>=3&&o<=40)||!r||!a)return null;const l={h4:4,h8:8,h12:12}[e.h]??0,c=r==="apex"||r==="rapex",d={length:c?o:s,gable:c?s:o};if(e.b==="summer"){const h=ou.find(u=>u.toLowerCase().replace(" ","_")===e.sm);return h?{kind:"summer",model:h,roof:r,clad:a==="heavy"?"heavy":"shiplap",extraIn:l,...d,...dp(e)}:null}return e.b==="shed"||e.b==="potting"?{kind:e.b,roof:r,clad:a,extraIn:l,...d,...dp(e)}:null}function dp(n){const t={},e={};typeof n.p=="string"&&n.p!=="natural"&&(t.paint=n.p.replace(/_/g," ").replace(/\b[a-z]/g,i=>i.toUpperCase()));for(const[i,s]of Object.entries(n.o&&typeof n.o=="object"&&!Array.isArray(n.o)?n.o:{})){const o=(Array.isArray(s)?s:[s]).filter(a=>typeof a=="string").flatMap(a=>a.split(/,\s+|\s\|\s/)).map(a=>a.replace(/\s*[([][^()[\]]*£[^()[\]]*[)\]]\s*$/,"").trim()).filter(Boolean),r=o[0];r&&(/^treatment/i.test(i)?/base/i.test(r)&&(t.treatment="base"):/paint/i.test(i)?/^no/i.test(r)||(t.paint=r):/^door$/i.test(i)?t.door=/stable/i.test(r)?"stable":/53|double/i.test(r)?"double":/\b30\b/.test(r)?"wide":"single":/felt/i.test(i)?t.felt=/epdm|rubber/i.test(r)?"epdm":/40|heavy/i.test(r)?"40kg":"20kg":/veranda|balcony/i.test(i)?t.verandahFt=parseInt(r,10)||0:/^(cladding|type)$/i.test(i)?/heavy/i.test(r)&&(t.clad="heavy"):/^roof ?type$|opening window/i.test(i)||(e[i]=o))}return Object.keys(e).length&&(t.picks=e),t}const pc=n=>n.roof==="apex"?n.gable:n.length,mc=n=>n.roof==="apex"?n.length:n.gable;function Cb(n,t){n.roof==="apex"?n.gable=t:n.length=t}function Ib(n,t){n.roof==="apex"?n.length=t:n.gable=t}const hp=n=>n.roof==="pent"||n.roof==="rpent",Lb=n=>(n.roof==="apex"?Th(n.gable):Eh(n.length))-2*Xt,uh=(n,t)=>Ur[t].widthIn<=Lb(n)+.01&&(t!=="double"||n.kind!=="potting"),Km=n=>n.clad==="weatherboard"&&n.kind==="shed"&&n.gable<10&&n.extraIn<8;function Pi(n){const t=[];if(n.kind==="summer"&&(n.clad!=="heavy"&&(n.clad="shiplap"),n.roof==="rpent"&&(n.roof="pent"),n.roof==="rapex"&&(n.roof="apex")),Sr(n)){n.roof="apex",n.extraIn=0;const e=Math.max(n.length,n.gable),i=_l.find(s=>s>=e)??_l[_l.length-1];(n.length!==i||n.gable!==i)&&(n.length=n.gable=i,t.push(`The Elkington Corner is as wide as it is deep, from 7 x 7 up to 10 x 10, so it's been set to ${i} x ${i}.`))}if(n.kind==="potting"&&(n.clad==="weatherboard"&&(n.clad="shiplap"),n.roof==="rpent"&&(n.roof="pent"),n.roof==="rapex"&&(n.roof="apex")),(n.roof==="rpent"||n.roof==="rapex")&&Km(n)&&(n.roof=n.roof==="rpent"?"pent":"apex",t.push("The low side of a weatherboard shed is too low for a door, so the door has gone back on the high side. Add 8in of height to have it reversed.")),n.kind!=="summer"){const e=n.clad==="super"&&n.kind==="shed";if(e&&!/^sd/.test(n.door)?n.door="sd2":!e&&/^sd/.test(n.door)&&(n.door="single"),!uh(n,n.door)){const i=(e?["sd","single"]:["wide","single"]).find(s=>uh(n,s))??"single";i!==n.door&&(n.door=i,t.push("That door is too wide for this size, so it's gone back to a smaller one."))}}return n.kind==="shed"&&n.clad==="super"&&n.felt==="20kg"&&(n.felt="40kg"),(n.kind!=="summer"||n.model==="Stamford"||Sr(n))&&(n.verandahFt=0),t}function Yl(n,t){n.cladding=Mr[t.clad].record,n.treatment=t.paint??(t.treatment==="complete"||t.kind==="summer"?"Complete 'golden brown' treatment":t.treatment==="base"?"Base Only":"No"),n.covering=t.felt==="epdm"?"EPDM rubber":t.felt==="40kg"?"Black 40kg felt":"Green mineral felt",Object.values(t.picks).some(i=>i.some(s=>/ground\s*screw/i.test(s)))?n.groundScrews=!0:delete n.groundScrews,t.metres?n.metres=!0:delete n.metres,n.summer&&(t.verandahFt?n.summer.verandahFt=t.verandahFt:delete n.summer.verandahFt);const e=Jm(t);return n.eavesMm=e.eavesMm+t.extraIn*25.4,n.ridgeMm=e.ridgeMm+t.extraIn*25.4,n}const Pb=n=>({...n,extraIn:0});function Jm(n){if(n.kind==="summer")return Dp({model:n.model,lengthFt:n.length,widthFt:n.gable,cladding:Mr[n.clad].record,roof:hp(n)?"pent":"apex"});const t=`${n.length} x ${n.gable}`,e=Ur[n.door],i=a=>Db(Uh({size:t,roof:a,cladding:Mr[n.clad].record,door:e}));if(n.kind==="potting")return Ub(n,i(hp(n)?"pent":"apex"));if(n.roof==="apex"||n.roof==="pent")return i(n.roof);const s=i("pent"),o=s.walls.front.openings;if(n.roof==="rpent")return s.roof="reverse pent",s.walls.front.openings=[],s.walls.back.openings=o,s;const r=i("apex");return r.walls.front.openings=[],r.walls.right.openings=o,r}function Db(n){for(const t of ce)for(let e=0;e<12&&n.walls[t].openings.some(i=>i.kind==="window")&&!(!bh(n).some(a=>a.startsWith(t))&&!Ph(n).some(a=>a.startsWith(t)));e++){const i=pi(n);if(Ih(i,t,"left").ok){n.walls[t].openings=i.walls[t].openings;break}const s=n.walls[t].openings,o=s.filter(a=>a.kind==="window").sort((a,l)=>a.fromLeftIn-l.fromLeftIn).pop(),r=(o.panes??1)-1;r?Object.assign(o,{panes:r,widthIn:Math.round(Un[r]*100)/100,type:`joinery_window_${r}_pane`,label:`${r}-pane window`}):s.splice(s.indexOf(o),1)}return n}function Ub(n,t){const e=n.roof==="pent"?"front":"left",i={kind:"door",...Ur[n.door],heightIn:68.5,fromLeftIn:0,hinges:"R"};delete i.button,t.potting=!0;for(const h of ce)t.walls[h].openings=[];const s=n.roof==="pent"?"right":"front",o=n.roof==="pent"?"left":"back",r=Xt,a=t.walls[s].frameLengthIn,l=h=>({...Fp(!1),fromLeftIn:Math.round(h*100)/100}),c=a-r-i.widthIn,d=r*2+Jr;i.fromLeftIn=Math.round((n.roof==="pent"?c:d<=c?Math.max((a-i.widthIn)/2,d):c)*100)/100,t.walls[s].openings=[...i.fromLeftIn-2*r>=Jr?[l(r)]:[],i],a>=Jr+2*r&&(t.walls[o].openings=[l(a-r-Jr)]);for(let h=4;h>0&&(t.walls[e].openings=Array.from({length:h},(u,p)=>l(p*1e3)),!Ih(t,e,"middle").ok);h--)t.walls[e].openings=[];return t}const kb=n=>Hp(Yl(Jm(Pb(n)),n)),jl="https://insheds.co.uk/products/",Nb={"weatherboard apex":"weatherboard-apex","weatherboard pent":"weatherboard-pent","shiplap apex":"shiplap-apex","shiplap pent":"shiplap-pent","heavy apex":"heavy-duty-apex","heavy pent":"heavy-duty-pent","super apex":"super-duty-apex","super pent":"super-duty-apex","potting apex":"potting-shed-apex-1","potting pent":"potting-shed-pent",Kelmarsh:"summerhouse-kelmarsh-summer-room-shiplap",Elkington:"summerhouse-elkington-summer-room",Welford:"welford-summerhouse",Stamford:"summerhouse-stamford","Elkington Corner":"elkington-corner-summer-room"};function Qm(n){const t=n.roof==="pent"||n.roof==="rpent"?"pent":"apex";return Nb[n.kind==="summer"?n.model:n.kind==="potting"?`potting ${t}`:`${n.clad} ${t}`]??null}function Ob(n,t){let e=t;const i=()=>{throw new Error(`can't read the options at ${e}`)},s=()=>{for(;;){for(;/\s/.test(n[e]??"");)e++;if(n.startsWith("//",e))for(;e<n.length&&n[e]!==`
`;)e++;else if(n.startsWith("/*",e)){const a=n.indexOf("*/",e);e=a<0?i():a+2}else return}},o=()=>{const a=n[e++];let l="";for(;;){e>=n.length&&i();const c=n[e++];if(c===a)return l;if(c!=="\\"){l+=c;continue}const d=n[e++];d==="u"?(l+=String.fromCharCode(parseInt(n.slice(e,e+4),16)),e+=4):d==="x"?(l+=String.fromCharCode(parseInt(n.slice(e,e+2),16)),e+=2):d!==`
`&&(l+={n:`
`,t:"	",r:"\r",b:"\b",f:"\f"}[d]??d)}},r=()=>{s();const a=n[e];if(a==="["){const c=[];for(e++;;){if(s(),n[e]==="]")return e++,c;if(n[e]===","){e++;continue}c.push(r()),s(),n[e]!==","&&n[e]!=="]"&&i()}}if(a==="{"){const c=Object.create(null);for(e++;;){if(s(),n[e]==="}")return e++,c;if(n[e]===","){e++;continue}let d;if(n[e]==='"'||n[e]==="'")d=o();else{const h=/^[\w$-]+/.exec(n.slice(e,e+80));h||i(),d=h[0],e+=d.length}s(),n[e++]!==":"&&i(),c[d]=r(),s(),n[e]!==","&&n[e]!=="}"&&i()}}if(a==='"'||a==="'"||a==="`")return o();const l=/^-?[\w.+$]+/.exec(n.slice(e,e+60));return l||i(),e+=l[0].length,{true:!0,false:!1,null:null,undefined:void 0}[l[0]]??(isNaN(Number(l[0]))?null:/^(true|false|null|undefined)$/.test(l[0])?!1:Number(l[0]))};return r()}const up=n=>{try{return JSON.parse(String(n??""))}catch{return null}};function tg(n,t,e,i){var o,r,a,l;const s="option_sets_searchable";for(let c=n.indexOf(s);c>=0;c=n.indexOf(s,c+s.length)){const d=n.indexOf("=",c+s.length);if(d<0||d-c-s.length>9)continue;const h=n.indexOf("[",d);let u;try{u=Ob(n,h)}catch{continue}const p=(o=u.filter(f=>{var w,x,v;return(v=(x=(w=f==null?void 0:f.conditions)==null?void 0:w.option_set_products)==null?void 0:x.some)==null?void 0:v.call(x,T=>(T==null?void 0:T.product_id)===`gid://shopify/Product/${t}`)}).sort((f,w)=>{var x,v;return(+((x=w==null?void 0:w.data)==null?void 0:x.option_set_id)||0)-(+((v=f==null?void 0:f.data)==null?void 0:v.option_set_id)||0)})[0])==null?void 0:o.data;if(!Array.isArray(p==null?void 0:p.options))continue;i&&(i.id=p.option_set_id===void 0?void 0:String(p.option_set_id));const g=f=>Array.isArray(f==null?void 0:f.option_types)&&f.option_types.length>0,m=f=>{const w=String(f.title??"").replace(/balcony/gi,"Verandah"),x=f.option_types.length===1,v=f.type==="checkbox"||+f.multi_select==1||!+f.is_required&&x&&!/paint/i.test(w);return{title:w,multi:v,values:f.option_types.filter(T=>!(v&&/opening window/i.test(T.label??""))).map(T=>{var A;return{label:String(T.label??"").replace(/balcony/gi,"Verandah"),price:+T.additional_price||0,def:!!T.is_default,colour:(A=/#[0-9a-f]{6}/i.exec(String(T.color_code??T.colour_code??"")))==null?void 0:A[0]}})}},_={};for(const f of p.options){if(f.type!=="group")continue;const w=(a=(((r=up(f.conditions_serialized))==null?void 0:r.conditionOptions)??[]).find(v=>v.id==="variant"))==null?void 0:a.value;if(!w)continue;const x=((l=up(f.metadata))==null?void 0:l.childOptions)??[];_[w]=x.map(v=>p.options.find(T=>T.id===v)).filter(g).map(m)}if(!Object.keys(_).length&&!p.options.some(f=>f.type==="group"))for(const f of e)_[f]=p.options.filter(w=>w.is_active_option!==0&&g(w)).map(m);return _}return null}const ul={};function Fb(n){return ul[n]??(ul[n]=(async()=>{const t=async a=>{const l=await fetch(a,{credentials:"omit",signal:AbortSignal.timeout(15e3)});if(!l.ok)throw new Error(`${l.status}`);return l},[e,i]=await Promise.all([t(`${jl}${n}.js`).then(a=>a.json()),t(`${jl}${n}`).then(a=>a.text())]),s=(e.variants??[]).flatMap(a=>{const l=/^\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*$/i.exec(a.title??"");return l?[{title:a.title,a:Math.max(+l[1],+l[2]),b:Math.min(+l[1],+l[2]),pounds:a.price/100,id:a.id,first:+l[1]}]:[]}),o={},r=tg(i,e.id,s.map(a=>a.title),o);if(!s.length||!r)throw new Error("no prices on the page");return{variants:s,groups:r,setId:o.id}})().catch(t=>{throw delete ul[n],t}))}function gc(n,t){const e=Math.max(t.length,t.gable),i=Math.min(t.length,t.gable);return n.variants.find(s=>s.a===e&&s.b===i)??n.variants.filter(s=>s.a>=e&&s.b>=i).sort((s,o)=>s.a*s.b-o.a*o.b||s.pounds-o.pounds)[0]??null}function Pa(n,t){const e=gc(n,t),i=t.length*t.gable;if(e)return n.groups[e.title]??[];const s=[...n.variants].sort((o,r)=>Math.abs(o.a*o.b-i)-Math.abs(r.a*r.b-i))[0];return(n.groups[s==null?void 0:s.title]??[]).map(o=>({...o,values:o.values.map(r=>({...r,price:0}))}))}const Tn=(n,t)=>t.test(n.title.trim()),Zo=(n,t)=>n.find(e=>Tn(e,t)),$e={treatment:/^treatment/i,paint:/paint/i,door:/^door$/i,felt:/roof(ing)? felt/i,roof:/^roof ?type$/i,opening:/opening window/i,verandah:/verandah|veranda/i,cladding:/^(cladding|type)$/i},ru=n=>/stable/i.test(n)?"stable":/53|double/i.test(n)?"double":/\b30\b/.test(n)?"wide":/\b26\b/.test(n)?"single":null,Zl=n=>/epdm|rubber/i.test(n)?"epdm":/40|heavy/i.test(n)?"40kg":"20kg",Kl=n=>/15\s*mm\s*heavy\s*duty/i.test(n.label),eg=(n,t)=>t.values.find(e=>n.clad==="heavy"?/heavy/i.test(e.label):n.clad==="super"?/super|loglap/i.test(e.label):/shiplap/i.test(e.label)),Bb={"4x3":[1,0],"4x4":[1,1],"5x5":[2,1],"6x4":[2,2],"7x5":[3,2],"6x6":[2,1],"8x5":[4,2],"8x6":[4,3],"7x7":[3,2],"9x7":[4,3],"10x6":[4,3],"8x8":[4,3],"10x8":[4,3],"12x8":[6,4],"12x5":[4,4],"14x8":[6,5]},fh=n=>/toughened/i.test(n.label);function ng(n,t,e){var s;const i=t?(s=Bb[`${t.a}x${t.b}`])==null?void 0:s[e.roof==="pent"||e.roof==="rpent"?1:0]:0;return i&&n.price?Math.round(n.price/i*100)/100:n.price?8:0}const fp=n=>ce.reduce((t,e)=>t+n.walls[e].openings.reduce((i,s)=>i+(s.kind==="window"?s.panes??1:0),0),0),zb=n=>ce.some(t=>n.walls[t].openings.some(e=>e.kind==="window"&&e.opening));function au(n,t){const e=Pa(n,t),i=[],s=Zo(e,$e.paint),o=Zo(e,$e.door),r=Zo(e,$e.felt),a=Zo(e,$e.verandah);return e.length&&(t.paint&&!(s!=null&&s.values.some(l=>l.label===t.paint))&&(t.paint=null,i.push("We don't hand paint this one, so the paint has come off.")),o&&!/^sd/.test(t.door)&&!o.values.some(l=>ru(l.label)===t.door)&&(t.door="single",i.push("That door isn't offered at this size, so it's gone back to the 26 inch one.")),r&&!r.values.some(l=>Zl(l.label)===t.felt)&&(t.felt=Zl(r.values[0].label),i.push("That roof covering isn't offered on this one, so it's gone back to the standard felt.")),t.verandahFt&&!(a!=null&&a.values.some(l=>parseInt(l.label,10)===t.verandahFt))&&(t.verandahFt=0,i.push("There's no verandah on this one."))),i}function lu(n,t,e,i){var _;const s=gc(n,t);if(!s)return{total:null,lines:[],why:"This is bigger than our standard sizes. We'll quote for your complete design."};const o=Pa(n,t),r=t.kind==="summer"?`${t.model} summer house`:t.kind==="potting"?"Potting shed":`${{weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy duty",super:"Super Duty"}[t.clad]} shed`,a=`${Math.max(t.length,t.gable)} x ${Math.min(t.length,t.gable)}`,l=s.a===Math.max(t.length,t.gable)&&s.b===Math.min(t.length,t.gable),c=[{label:`${r}, ${a}${l?"":", made to size"}`,price:s.pounds}],d=[];let h=s.pounds;const u=(f,w)=>{w>0&&c.push({label:f,price:Math.round(w*100)/100})};if(t.extraIn){const f=Math.round(s.pounds*5*(t.extraIn/4))/100;u(`${t.extraIn}in extra height`,f),d.push({title:"Extra height",label:`+${t.extraIn}in Extra Height`,price:f})}let p;for(const f of o){let w;if(!Tn(f,$e.roof)){if(Tn(f,$e.opening)){if(t.kind==="summer"&&t.model==="Stamford"&&zb(i)){const x=((_=f.values.find(v=>/^yes/i.test(v.label)))==null?void 0:_.price)??0;u("Opening windows",x),d.push({title:"Opening joinery windows",label:"Yes",price:x})}continue}if(Tn(f,$e.paint))w=t.paint?f.values.find(x=>x.label===t.paint):void 0;else if(Tn(f,$e.treatment))w=t.paint?void 0:f.values.find(x=>(t.treatment==="complete"?/complete/i:t.treatment==="base"?/base/i:/^no\b/i).test(x.label));else if(Tn(f,$e.door))w=f.values.find(x=>ru(x.label)===t.door);else if(Tn(f,$e.felt))w=f.values.find(x=>Zl(x.label)===t.felt);else if(Tn(f,$e.verandah))w=t.verandahFt?f.values.find(x=>parseInt(x.label,10)===t.verandahFt):void 0;else if(Tn(f,$e.cladding))w=eg(t,f);else{const x=t.picks[f.title]??(f.multi?[]:f.values.filter(v=>v.def).map(v=>v.label));for(const v of f.values)if(x.includes(v.label)){const T=fh(v)?ng(v,s,t)*fp(i):v.price;u(fh(v)?`Toughened glass, ${fp(i)} panes`:f.multi||/delivery/i.test(f.title)?v.label:`${f.title}: ${v.label}`,T),/^no(ne)?\b/i.test(v.label)||d.push({title:f.title,label:v.label,price:Math.round(T*100)/100})}if(t.kind==="summer"&&t.clad==="heavy"){const v=f.values.find(Kl);v&&(u("15mm heavy duty cladding",v.price),h+=v.price)}continue}w&&Tn(f,$e.cladding)?h+=w.price:w&&!/^no\b/i.test(w.label)&&d.push({title:Tn(f,$e.paint)?"Hand Painted":f.title,label:w.label,price:w.price}),w&&u(Tn(f,$e.paint)?`Hand painted ${w.label}`:Tn(f,$e.felt)?t.felt==="epdm"?"EPDM rubber roof":`${w.label} felt`:Tn(f,$e.door)?`${w.label} door`:w.label,w.price)}}t.kind==="summer"&&t.model!=="Stamford"&&t.clad==="heavy"&&!o.some(f=>f.values.some(Kl))&&(p="Heavy duty on this summer house is priced by the office.");const g=Dh(e,i,{openers:!(t.kind==="summer"&&t.model==="Stamford")});t.kind!=="summer"&&/^sd/.test(t.door)&&d.push({title:"Door",label:t.door==="sd2"?"Super Duty Double Door":"Super Duty Door",price:0});for(const f of g.priced??[])c.push({label:f.label,price:f.price}),d.push({title:"Builder extras",label:f.what,price:f.price,n:f.n});const m=c.find(f=>/golden brown|^complete$/i.test(f.label));return m&&(c[0]={label:`${c[0].label}, treated golden brown`,price:Math.round((c[0].price+m.price)*100)/100},c.splice(c.indexOf(m),1)),p?{total:null,lines:[],why:p}:{total:Math.round(c.reduce((f,w)=>f+w.price,0)*100)/100,lines:c,base:h,chosen:d}}const Ds=n=>`£${n.toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2})}`,$b=n=>/loglap/i.test(n)?"loglap":/heavy/i.test(n)?"heavy":/cedar/i.test(n)?"cedar":/composite/i.test(n)?"composite":null,fl={};function Hb(n){const t=`${n.toLowerCase()}-studio`;return fl[t]??(fl[t]=(async()=>{const e=async r=>{const a=await fetch(r,{credentials:"omit",signal:AbortSignal.timeout(15e3)});if(!a.ok)throw new Error(`${a.status}`);return a},[i,s]=await Promise.all([e(`${jl}${t}.js`).then(r=>r.json()),e(`${jl}${t}`).then(r=>r.text())]),o=Gb(i);if(!o.length)throw new Error("no sizes");return{variants:o,groups:tg(s,i.id,[...new Set(o.map(r=>`${r.length}x${r.depth}`))])??{}}})().catch(e=>{throw delete fl[t],e}))}function Gb(n){return(n.variants??[]).flatMap(t=>{var o;const e=/^\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*$/i.exec(t.option1??""),i=$b(t.option2??""),s=(o=/^\s*(essential|plus|ultimate)/i.exec(t.option3??""))==null?void 0:o[1].toLowerCase();return e&&i&&s&&t.available!==!1?[{id:+t.id,length:+e[1],depth:+e[2],clad:i,pack:s,pounds:+t.price/100,was:(+t.compare_at_price||0)/100}]:[]})}const cu=(n,t,e=t.pack)=>n.variants.find(i=>i.length===t.length&&i.depth===t.depth&&i.clad===t.clad&&i.pack===e)??null,Da=(n,t)=>!n||n.variants.some(e=>e.length===t.length&&e.depth===t.depth);function ig(n,t){const e=[...n.variants].sort((i,s)=>Math.abs(i.length-t.length)+Math.abs(i.depth-t.depth)-Math.abs(s.length-t.length)-Math.abs(s.depth-t.depth))[0];return e?n.groups[`${e.length}x${e.depth}`]??[]:[]}const du=(n,t)=>ig(n,t).flatMap(e=>e.values).find(e=>/ground\s*screw/i.test(e.label))??null,Cl=(n,t,e)=>{var i;return n?((i=ig(n,t).find(s=>e.test(s.title)))==null?void 0:i.values)??[]:[]},os=n=>`£${n.toLocaleString("en-GB",Number.isInteger(n)?{}:{minimumFractionDigits:2,maximumFractionDigits:2})}`,oi=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Qe=(n,t,e,i=!1,s="")=>`<button type="button" class="optbtn${i?" sel":""}" data-c="${n}" data-v="${oi(t)}"${i?' aria-pressed="true"':""}${s}>${e}</button>`,Ln=(n,t="")=>`<div class="optrow${t}">${n}</div>`,$n=n=>`<div class="plbl">${oi(n)}</div>`,Us=n=>`<div class="tip">${n}</div>`,na=n=>n>0?` <span class="pr">+${Ds(n)}</span>`:"",qr=(n,t,e,i)=>`<details class="acc" ${n.open.has(t)?"open":""} data-sec="${t}"><summary>${e}</summary><div class="accbody">${i}</div></details>`;function sg(n){return`<div class="topchoice">${$n("Building type")}${Ln(Qe("kind","shed","Shed",n==="shed")+Qe("kind","summer","Summer House",n==="summer")+Qe("kind","potting","Potting Shed",n==="potting"))}
    ${Ln(Qe("kind","garden","Garden Rooms",n==="garden"))}</div>`}function Vb(n,t,e){if(n.state==="loading")return'<b class="big-price wait">Getting the price</b>';if(!n.product)return`<b class="big-price">Contact us for a price</b><small>We couldn't reach the price list just now. Your design still works.</small>`;const i=lu(n.product,n.c,t,n.rec);return i.total===null?`<b class="big-price">Contact us for a quote</b><small>${oi(i.why)}</small>`:`<b class="big-price">${Ds(i.total)}</b><button type="button" class="link" data-c="summary" aria-expanded="${e}">${e?"Hide what's included ▴":"See what's included ▾"}</button>
    ${e?`<div class="sum">${i.lines.map(s=>`<div><span>${oi(s.label)}</span><span>${Ds(s.price)}</span></div>`).join("")}</div>`:""}`}function Wb(n){const{c:t}=n,e=t.metres,i=r=>e?(r*.3048).toFixed(2):String(Math.round(r*100)/100),s=(r,a,l)=>`<label class="field"><span>${a} (${e?"m":"ft"})</span><input type="number" name="${r}" value="${i(l)}" min="${e?.9:3}" max="${e?12:40}" step="${e?.1:1}" inputmode="decimal"></label>`,o=Ln(Qe("unit","ft","Feet",!e)+Qe("unit","m","Metres",e));return Sr(t)?o+Ln(_l.map(r=>Qe("corner",String(r),`${i(r)} x ${i(r)}`,t.length===r)).join(""))+Us("The size is along each of the two back walls, from the corner it stands in."):o+`<div class="fields">${s("width","Width",pc(t))}${s("depth","Depth",mc(t))}</div>`}function Xb(n){if(Sr(n.c))return $n("Doors and windows")+Us("Double doors across the corner, and a tall opening window in the middle of each side. They come as they are on this one.");const{rec:t,c:e}=n,i=jg(t),s=Zg(t),o=Aa(t)&&!t.summer&&!t.potting,r=(c,d,h,u)=>Ln(`${Qe(c,"-1","−",!1,` aria-label="${h}"`)}<span class="optbtn sel count" aria-live="polite">${d}</span>${Qe(c,"1","+",!1,` aria-label="${u}"`)}`);let a=$n("Windows")+r("windows",`${i} window${i===1?"":"s"}`,"One fewer window","One more window")+Us(o?"Windows side by side are made as one frame of up to four. Drag a window along its wall to move it.":"Use + and − to change how many, then drag them along the walls to where you want them.");const l=ce.filter(c=>t.walls[c].openings.some(d=>d.kind==="window"));if(l.length){const c=d=>He(t)&&(d==="left"||d==="right")?`${d==="left"?"Left":"Right"} end`:`${d[0].toUpperCase()}${d.slice(1)} wall`;a+=`<div class="aligns">${$n("Position windows")}${l.map(d=>{const h=t.walls[d].openings.reduce((p,g)=>p+(g.kind==="window"?o?g.panes??1:1:0),0),u=d==="left"?[["right","Towards front"],["middle","Centre"],["left","Towards back"]]:d==="right"?[["left","Towards front"],["middle","Centre"],["right","Towards back"]]:[["left","Towards left"],["middle","Centre"],["right","Towards right"]];return`<div class="atitle">${c(d)} · ${h} window${h===1?"":"s"}</div>${Ln(u.map(([p,g])=>Qe("align",`${d}:${p}`,g)).join(""))}`}).join("")}</div>`,a+=$n("Opening windows")+r("openers",`${s} of ${t.summer||t.potting||!o?i:ce.reduce((d,h)=>d+t.walls[h].openings.filter(u=>u.kind==="window").length,0)} opening`,"One fewer opening window","One more opening window")+Us(`Click any window on the building to choose which ones open.${e.kind==="shed"&&!o?" Standard windows are fixed, so an opening one is made as a joinery window.":""}`)}return a}const qb={No:"None"};function Yb(n){var u,p;const{c:t,product:e}=n,i=e?Pa(e,t):jb(t),s=e?gc(e,t):null;let o=Xb(n);const r=g=>Zo(i,g),a=g=>g>4?" wrap":"",l=r($e.treatment),c=r($e.paint);if(t.kind==="summer")o+=$n("Treatment")+Us("Every summer house is treated before it leaves us, so there's nothing to add.");else if(l){const g=((u=l.values.find(_=>/complete/i.test(_.label)))==null?void 0:u.price)??0,m=_=>g>_?` <span class="pr">−${Ds(g-_)}</span>`:"";o+=$n(l.title)+(t.paint?Ln('<span class="optbtn sel">Full treatment, included with paint</span>'):Ln([...l.values].sort((_,f)=>f.price-_.price).map(_=>{const f=/complete/i.test(_.label)?"complete":/base/i.test(_.label)?"base":"no";return Qe("treatment",f,f==="complete"?"Golden brown, as standard":f==="base"?`Base only${m(_.price)}`:`Untreated${m(_.price)}`,t.treatment===f)}).join("")))}if(c){const g=((p=c.values[0])==null?void 0:p.price)??0;o+=$n(c.title)+Ln(Qe("paint","","None",!t.paint))+`<div class="swatches">${c.values.map(m=>`<button type="button" class="sw${t.paint===m.label?" sel":""}" data-c="paint" data-v="${oi(m.label)}" style="background:${xa[m.label]??m.colour??"#ccc"}" title="${oi(m.label)}" aria-label="${oi(m.label)}"${t.paint===m.label?' aria-pressed="true"':""}></button>`).join("")}</div>`+Us(`${t.paint?`<b>${oi(t.paint)}.</b> `:""}${t.kind==="summer"||t.paint||t.treatment!=="complete",""}${g?`Hand painting is +${Ds(g)} at this size${t.kind==="summer"?"":", and includes full treatment"}.`:""}`)}if(t.kind!=="summer"){const g=r($e.door),m=t.clad==="super"&&t.kind==="shed"?["sd2","sd"]:["single","stable","wide","double"],_=g&&!/^sd/.test(m[0])?g.values.flatMap(f=>{const w=ru(f.label);return w?[{k:w,label:f.label,price:f.price}]:[]}):m.map(f=>({k:f,label:Ur[f].button,price:0}));o+=$n("Door")+Ln(_.filter(f=>uh(t,f.k)).map(f=>Qe("door",f.k,oi(f.label)+na(f.price),t.door===f.k)).join(""))}const d=r($e.verandah);d&&t.kind==="summer"&&t.model!=="Stamford"&&(o+=$n(d.title)+Ln(d.values.map(g=>{const m=parseInt(g.label,10)||0;return Qe("verandah",String(m),oi(m?`${m}ft`:"None")+na(g.price),t.verandahFt===m)}).join("")));const h=r($e.felt);h&&(o+=$n(h.title)+Ln(h.values.map(g=>{const m=Zl(g.label);return Qe("felt",m,oi(g.label.replace(/ upgrade$/i,""))+na(g.price),t.felt===m)}).join("")));for(const g of i){if(Object.values($e).some(f=>Tn(g,f)))continue;const m=g.values.filter(f=>!Kl(f));if(!m.length)continue;const _=t.picks[g.title]??[];o+=$n(g.title)+Ln(m.map(f=>{const w=g.multi||_.length?_.includes(f.label):f.def||!m.some(v=>v.def)&&f===m[0],x=fh(f)?f.price?` <span class="pr">+${Ds(ng(f,s,t))} per window</span>`:"":na(f.price);return Qe("pick",`${g.multi?"m":"s"}:${g.title}:${f.label}`,oi(qb[f.label]??f.label)+x,w)}).join(""),a(m.length))}return o}const jb=n=>{const t=(s,o,...r)=>({title:s,multi:o,values:r.map((a,l)=>({label:a,price:0,def:!o&&l===0}))}),e={title:"Hand Painted",multi:!1,values:[["Anthracite","#343643"],["Battleship Grey","#515662"],["Black","#1e191b"],["Forest Green","#5a685c"],["French Grey","#c8c8ab"],["Gardenia","#fffbe8"],["Light Grey","#c4c3c8"],["Sage Green","#97a58c"]].map(([s,o])=>({label:s,price:0,def:!1,colour:o}))},i=[t("Delivery and Assembly",!1,"Delivery Only","Delivery & Assembly"),t("Groundworks",!0,"Groundscrew Base")];return Sr(n)?[e,t("Roofing Felt",!1,"20kg","40kg","EPDM Rubber roof upgrade"),t("Add-ons",!0,"Timber Frame Base"),...i]:n.kind==="summer"?[e,t("Verandah",!1,"No Verandah","2' Verandah","3' Verandah","4' Verandah"),t("Roofing Felt",!1,"20kg","40kg","EPDM Rubber roof upgrade"),...i]:[t("Treatment",!1,"No","Base Only","Complete 'golden brown' treatment"),e,t("Roofing Felt",!1,...n.clad==="super"?[]:["20kg"],"40kg","EPDM Rubber roof upgrade"),t("Full Length Shelf",!1,"No","1","2"),t("Add-ons",!0,"3×3 Treated Bearers","Internal Breathable Lining","Toughened Glass"),...i]};function Zb(n){const{c:t}=n,e=h=>`<div class="optstack">${h}</div>`,i=Km(t),s=t.kind==="shed"?["pent","rpent","apex","rapex"]:["pent","apex"],o=n.product?Pa(n.product,t):[],r=Zo(o,$e.cladding),a=o.flatMap(h=>h.values).find(Kl),l=h=>{var u;return na(r&&((u=eg({...t,clad:h},r))==null?void 0:u.price)||(t.kind==="summer"&&h==="heavy"?(a==null?void 0:a.price)??0:0))},c=t.kind==="summer"?`<div class="topchoice">${$n("Summer house")}${Ln(ou.map(h=>Qe("model",h,h,t.model===h)).join("")," wrap")}</div>`:"";let d=sg(t.kind)+c+qr(n,"size","Size",Wb(n));return Sr(t)||(d+=qr(n,"height","Height",e(Ab.map(([h,u])=>Qe("height",String(h),u,t.extraIn===h)).join(""))+Us("Extra height adds 5% of the building price for every 4in."))+qr(n,"roof","Roof type",e(s.map(h=>Qe("roof",h,br[h],t.roof===h,i&&/^r/.test(h)?" disabled":"")).join(""))+(t.kind==="shed"?Us(i?"The low side of a weatherboard shed is 5ft 6in, too low for a door. Add 8in of height to have the roof reversed.":"Reverse Pent has the door on the low side. Reverse Apex has it on the long side, under the eaves."):""))),t.kind==="summer"?d+=`<div class="topchoice">${$n("Cladding")}${Ln(Qe("clad","shiplap","Shiplap 12mm",t.clad!=="heavy")+Qe("clad","heavy","Heavy Duty 15mm"+l("heavy"),t.clad==="heavy"))}</div>`:d+=qr(n,"clad","Cladding",e((t.kind==="potting"?["shiplap","heavy","super"]:["weatherboard","shiplap","heavy","super"]).map(h=>Qe("clad",h,Mr[h].button+l(h),t.clad===h)).join(""))),d+qr(n,"options","Options &amp; extras",Yb(n))}const zn=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ms=(n,t,e,i=!1,s="")=>`<button type="button" class="optbtn${i?" sel":""}" data-c="${n}" data-v="${zn(t)}"${i?' aria-pressed="true"':""}${s}>${e}</button>`,bs=n=>`<div class="plbl">${zn(n)}</div>`,pp=n=>`<div class="tip">${n}</div>`,Il=n=>{const t=Math.floor(n+1e-6),e=Math.round((n-t)*12);return e?`${t}ft ${e}in`:`${t}ft`},Ll=n=>`${(n*.3048).toFixed(2)}m`,ph=n=>{const t=n.metres?Ll:Il;return`${t(n.length)} x ${t(n.depth)}`},hu=n=>[...Da(n.product,n.c)?[]:["Your own size"],...M1(n.standard,n.rec)];function Kb(n){const{c:t,product:e}=n,i=hu(n);if(i.length)return`<b class="big-price">Contact us for a quote</b><small>We price these ourselves: ${zn([...new Set(i)].join(", ").toLowerCase())}. Carry on until it's how you want it, then press the button at the bottom, or call us on <a href="tel:01858575618">01858 575618</a>, and we'll quote for the lot.</small>`;if(n.state==="loading")return'<b class="big-price wait">Getting the price</b>';if(!e)return`<b class="big-price">Contact us for a price</b><small>We couldn't reach the price list just now. Your design still works.</small>`;const s=cu(e,t),o=t.base?du(e,t):null;return s?`<b class="big-price">${os(s.pounds+((o==null?void 0:o.price)??0))}</b><small>${t.model} Studio ${ph(t)}, ${Fi[t.clad].label}, ${Bi[t.pack].label}${o?` (${os(s.pounds)} + ${zn(o.label.toLowerCase())} ${os(o.price)})`:""}.${s.was>s.pounds?` Was ${os(s.was+((o==null?void 0:o.price)??0))}.`:""} Includes VAT.</small>`:`<b class="big-price">Contact us for a price</b><small>We don't have a price for this combination. Try another cladding or package.</small>`}const Qi=n=>`<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M0 8h64v48H0z" fill="#e4e5df"/><path d="M0 16h64M0 24h64M0 32h64M0 40h64M0 48h64" stroke="#cfd1c8"/><path d="M0 0h64v8H0z" fill="#5b6452"/>${n}</svg>`,Zs=(n,t,e,i,s="")=>`<rect x="${n}" y="${t}" width="${e}" height="${i}" fill="#a9bcc0" stroke="#2f3639" stroke-width="2.6"/>${s}`,Ss=(n,t=2.2)=>`<path d="${n}" stroke="#2f3639" stroke-width="${t}" fill="none"/>`,pl=(n,t,e,i)=>{let s="";for(let o=1;o<3;o++)s+=`M${n+e*o/3} ${t}v${i}`;for(let o=1;o<3;o++)s+=`M${n} ${t+i*o/3}h${e}`;return`<path d="${s}" stroke="#eef1ef" stroke-width=".8"/>`},Jb={win1000:Qi(Zs(21,14,22,41)),win600:Qi(Zs(25,14,14,41,Ss("M25 34h14"))),winLeaded:Qi(Zs(17,17,30,22,pl(19,19,12,18)+pl(33,19,12,18)+Ss("M32 17v22"))),corner:Qi(`<path d="M44 8h20v48H44z" fill="#d3d5cd"/>${Zs(14,18,30,21,Ss("M29 18v21"))}<path d="M44 18l14 2v17l-14 2z" fill="#8fa3a8" stroke="#2f3639" stroke-width="2.4"/>${Ss("M44 17v23",4)}`),doorDouble:Qi(Zs(16,14,32,41,Ss("M32 14v41",4)+Ss("M29 35v4M35 35v4",1.6))),doorLeaded:Qi(Zs(16,14,32,41,pl(18,16,12,17)+pl(34,16,12,17)+'<path d="M16 35h32v20H16z" fill="#3c4447"/>'+Ss("M32 14v41",3))),doorSingle:Qi(Zs(23,14,18,41,Ss("M38 35v4",1.8))),light:Qi('<path d="M29 24h6v14h-6z" fill="#1c1b1a"/><path d="M29 24l-5-11h16l-5 11zM29 38l-6 14h18l-6-14z" fill="#fff0c2" opacity=".85"/>'),ac:Qi('<rect x="13" y="28" width="38" height="24" rx="2" fill="#f3f4f2" stroke="#9aa09c"/><circle cx="26" cy="40" r="9" fill="#3a3d3c"/><circle cx="26" cy="40" r="5.5" fill="none" stroke="#e8eae7"/><path d="M40 33h8M40 37h8M40 41h8" stroke="#b9beb9"/>')},mh=(n,t,e)=>e?`at the front ${e==="R"?"right":"left"} corner`:`on the ${wa[t]}`;function Qb(n){var k;const{c:t,product:e,rec:i}=n,s=(L,B,Y)=>`<details class="acc" ${n.open.has(L)?"open":""} data-sec="${L}"><summary>${B}</summary><div class="accbody">${Y}</div></details>`,o=Fi[t.clad],r=hu(n);let a=sg("garden")+`<div class="topchoice">${bs("Studio")}<div class="optgrid three">${La.map(L=>Ms("studio",L,L,t.model===L)).join("")}</div></div>`;const l=L=>t.metres?`${Ll(L)}<small>${Il(L)}</small>`:`${Il(L)}<small>${Ll(L)}</small>`,c=(L,B)=>L-B,d=e?[...new Set(e.variants.map(L=>L.length))].sort(c):[t.length],h=e?[...new Set(e.variants.filter(L=>L.length===t.length||!d.includes(t.length)).map(L=>L.depth))].sort(c):[t.depth],u=ca(e,t),p=L=>t.metres?(L*.3048).toFixed(2):String(Math.round(L*100)/100),g=t.metres?"m":"ft",m=t.metres?Ll:Il,_=(L,B,Y)=>`<label class="field"><span>${B} (${g})</span><input type="number" name="${L}" value="${p(Y)}" step="${t.metres?.1:.5}" inputmode="decimal"></label>`;a+=s("size","Size",`<div class="optrow">${Ms("runit","ft","Feet",!t.metres)}${Ms("runit","m","Metres",t.metres)}</div>
    ${bs("Length, across the front")}<div class="optgrid five">${d.map(L=>Ms("rlength",String(L),l(L),t.length===L)).join("")}</div>
    ${bs("Depth, front to back")}<div class="optgrid five">${h.map(L=>Ms("rdepth",String(L),l(L),t.depth===L)).join("")}</div>
    ${bs("Or type your own size")}<div class="fields">${_("rlength","Length",t.length)}${_("rdepth","Depth",t.depth)}</div>
    <p class="note">${Da(e,t)?`Any size from ${m(u[0])} x ${m(u[1])} up to ${m(40)} x ${m(40)}. We quote for anything that isn't one of the sizes above.`:"This is your own size, so we'll quote for it. Press a size above to go back to a priced one."}</p>`);const f=Cl(e,t,/paint/i),w=Cl(e,t,/composite/i),x=(L,B,Y,W)=>`<button type="button" class="sw${W?" sel":""}" data-c="${L}" data-v="${zn(B)}" style="background:${Y}" title="${zn(B)}" aria-label="${zn(B)}"${W?' aria-pressed="true"':""}></button>`,v=o.colours==="paint"?f.length?f.map(L=>[L.label,xa[L.label]??L.colour??"#ccc"]):Object.entries(xa):o.colours?w.length?w.map(L=>[L.label,oh[L.label]??"#999"]):Object.entries(oh):[];a+=s("clad","Cladding and colour",`<div class="optgrid two">${Object.keys(Fi).map(L=>Ms("rclad",L,`${Fi[L].label}<small>${Fi[L].note}</small>`,t.clad===L)).join("")}</div>
    ${v.length?`${bs("Colour")}<div class="swatches">${v.map(([L,B])=>x("rcolour",L,B,t.colour===L)).join("")}</div><div class="swname">${zn(t.colour)}</div>`:'<p class="note">Cedar is finished with a UV protective clear coat.</p>'}`);const T=Cl(e,t,/laminate/i).map(L=>L.label),A=L=>`#${L.toString(16).padStart(6,"0")}`;a+=s("pack","Package",`<div class="packs">${Object.keys(Bi).map(L=>{const B=!r.length&&e?cu(e,t,L):null;return`<button type="button" class="pack${t.pack===L?" sel":""}" data-c="rpack" data-v="${L}"${t.pack===L?' aria-pressed="true"':""}><span class="pk"><b>${Bi[L].label}</b><b>${B?os(B.pounds):""}</b></span><ul>${Bi[L].includes(t.clad).map(Y=>`<li>${Y}</li>`).join("")}</ul></button>`}).join("")}</div>${Bi[t.pack].laminate?`${bs("Laminate floor")}<div class="swatches">${(T.length?T:Object.keys(Fl)).map(L=>x("rfloor",L,A(Fl[L]??12101004),t.floor===L)).join("")}</div><div class="swname">${zn(t.floor)}</div>`:""}
    <p class="note">Electrical packages are the wiring inside. Connecting it to your house is arranged separately. Press Roof off to see inside.</p>`);const E=e?du(e,t):null;a+=s("base","Base",`<button type="button" class="tickrow${t.base?" sel":""}" data-c="rbase" data-v="" role="checkbox" aria-checked="${t.base}"><i></i><span>${zn((E==null?void 0:E.label)??"Groundscrew Base")}</span><b>${E&&!r.includes("Your own size")?`+ ${os(E.price)}`:""}</b></button>
    <p class="note">${t.base?"On a timber frame on ground screws, which we supply and fit.":"It needs a firm, level base. Add the ground screw base and we'll supply and fit it."}</p>`);const C=new Map(ls(n.standard).map(L=>[L.id,L])),M=ls(i).map(L=>{const B=C.get(L.id),Y=B&&(B.wall!==L.wall||Math.abs(B.o.fromLeftIn-L.o.fromLeftIn)>.2),W=L.o.corner?"1200 + 600":`${Math.round(L.o.widthIn*25.4)} × ${Math.round(L.o.heightIn*25.4)}`;return`<div class="placed${n.selected===L.id?" sel":""}"><div class="row" data-c="rselect" data-v="${L.id}"><span class="nm">${zn(L.o.label??L.o.kind)}<br><small>${W}mm, ${mh(n,L.wall,L.o.corner)}${B?Y?" · moved":"":" · added"}</small></span>
      ${L.o.kind==="door"?og(L.id,L.o):""}<button type="button" class="rm" data-c="rremove" data-v="${L.id}">Remove</button></div></div>`}).join(""),y=tu(n.standard,i),b=(L,B,Y,W,tt)=>`<button type="button" class="tile${tt?" off":""}" data-c="radd" data-v="${L}"${tt?' aria-disabled="true"':""}>${Jb[L]}<b>${B}</b><small>${Y}</small>${W?`<small class="fr">${W}</small>`:""}${tt?`<small class="why">${tt}</small>`:""}</button>`,P=r.some(L=>L!=="Your own size")||ls(i).some(L=>{const B=C.get(L.id);return!B||B.wall!==L.wall||Math.abs(B.o.fromLeftIn-L.o.fromLeftIn)>.2||or(B.o)!==or(L.o)});a+=s("items","Doors and windows",`${pp("Drag a door or window along the wall, or round the corner onto the next one. Moving them doesn't change your price. Adding one or taking one out means we'll quote for it.")}
    <div class="gaptop">${M}</div>
    ${y.length?bs("Taken out")+y.map(L=>`<div class="placed"><div class="row still"><span class="nm">${zn(L.o.label??L.o.kind)}<br><small>was ${mh(n,L.wall,L.o.corner)}</small></span><button type="button" class="b" data-c="rback" data-v="${L.id}">Put back</button></div></div>`).join(""):""}
    ${Yf(i)||P?`<div class="optrow gaptop">${Yf(i)?Ms("rflip","","Flip left to right"):""}${P?Ms("rreset","","Back to the standard layout"):""}</div>`:""}
    ${bs("Add a door or window")}<p class="note">Press one to put it on the wall you're looking at, then drag it where you want it.</p>
    <div class="tiles">${Object.keys(pn).map(L=>b(L,pn[L].label,pn[L].size,pn[L].from,v1(i,L)?"":L==="corner"?"Needs a clear front corner":"No room left")).join("")}</div>`);const U=((k=i.studio)==null?void 0:k.outside)??[];return a+=s("extras","Lights and air conditioning",`${pp("We price these ourselves, so adding one means we'll quote for it.")}
    <div class="gaptop">${U.map(L=>`<div class="placed${n.selected===L.id?" sel":""}"><div class="row" data-c="rselect" data-v="${L.id}"><span class="nm">${Vn[L.kind].label}<br><small>${L.kind==="ac"?"unit outside and unit inside, ":"outside, "}on the ${wa[L.wall]}</small></span><button type="button" class="rm" data-c="rremove" data-v="${L.id}">Remove</button></div></div>`).join("")}</div>
    <div class="tiles">${["light","ac"].map(L=>b(L,Vn[L].label,Vn[L].note,"",U.filter(B=>B.kind===L).length>=Vn[L].most?L==="ac"?"Already added":"No more can be shown":"")).join("")}</div>`),a}const ca=(n,t)=>n?[Math.min(...n.variants.map(e=>e.length)),Math.min(...n.variants.map(e=>e.depth))]:zl[t.model],og=(n,t)=>`<select class="glass" data-glass="${n}" aria-label="Glass in the ${zn(t.label??"door").toLowerCase()}">${Object.keys($l).map(e=>`<option value="${e}"${or(t)===e?" selected":""}>${$l[e]}</option>`).join("")}</select>`;function tS(n){var r,a;const t=(a=(r=n.rec.studio)==null?void 0:r.outside)==null?void 0:a.find(l=>l.id===n.selected),e=ls(n.rec).find(l=>l.id===n.selected);if(!t&&!e)return null;const i=(t==null?void 0:t.wall)??e.wall,s=e==null?void 0:e.o.corner,o=[["front","Front"],["right","Right"],["back","Back"],["left","Left"]];return`<div class="bar-h"><b>${zn(t?Vn[t.kind].label:e.o.label??e.o.kind)}</b> <span>${mh(n,i,s)}.${s?"":" Drag it to move it."}</span><button type="button" class="rm" data-c="rremove" data-v="${n.selected}">Remove</button><button type="button" class="x" data-c="rselect" data-v="${n.selected}" aria-label="Close">&times;</button></div>
    ${s?"":`<div class="op-c"><div class="fld"><span>Wall</span><div class="seg">${o.map(([l,c])=>`<button type="button" class="s${l===i?" on":""}" data-c="rwall" data-v="${n.selected}:${l}">${c}</button>`).join("")}</div></div>${(e==null?void 0:e.o.kind)==="door"?`<div class="fld"><span>Glass</span>${og(e.id,e.o)}</div>`:""}</div>`}`}const eS=["widthIn","heightIn","fromLeftIn","panes","transomIn","sillIn","midrailIn","lightIn"],nS=["opening","casement","topHung","leaded","added"],iS=["type","label","hinges","glass","corner","id"],Jl=(n,t=60)=>typeof n=="string"?n.replace(/[^\w .,()'×+/-]/g,"").slice(0,t):"",Er=(n,t,e)=>typeof n=="number"&&Number.isFinite(n)?Math.min(e,Math.max(t,n)):null,qn=(n,t,e)=>t.includes(n)?n:e;function sS(n){if(!n||typeof n!="object"||n.kind!=="door"&&n.kind!=="window")return null;const t={kind:n.kind};for(const e of eS){const i=Er(n[e],0,480);i!==null&&(t[e]=i)}for(const e of nS)typeof n[e]=="boolean"&&(t[e]=n[e]);for(const e of iS){const i=Jl(n[e]);i&&(t[e]=i)}return t.glass&&!(t.glass in $l)&&delete t.glass,t.corner&&t.corner!=="L"&&t.corner!=="R"&&delete t.corner,t.widthIn>5&&t.heightIn>5&&t.fromLeftIn!==void 0&&t.id?t:null}function mp(n){if(!n||typeof n!="object")return;const t={};for(const e of ce){if(!Array.isArray(n[e])||n[e].length>40)return;const i=n[e].map(sS).filter(s=>!!s);if(i.length!==n[e].length)return;t[e]=i}return t}const oS=Object.keys(xa);function rg(n){const t=su,e={...t,picks:{}};if(e.kind=qn(n==null?void 0:n.kind,["shed","summer","potting"],"shed"),e.model=qn(n==null?void 0:n.model,ou,t.model),e.roof=qn(n==null?void 0:n.roof,Object.keys(br),"apex"),e.clad=qn(n==null?void 0:n.clad,Object.keys(Mr),"shiplap"),e.length=Er(n==null?void 0:n.length,3,40)??t.length,e.gable=Er(n==null?void 0:n.gable,3,40)??t.gable,e.extraIn=qn(n==null?void 0:n.extraIn,[0,4,8,12],0),e.door=qn(n==null?void 0:n.door,Object.keys(Ur),"single"),e.treatment=qn(n==null?void 0:n.treatment,["no","base","complete"],"complete"),e.paint=oS.includes(n==null?void 0:n.paint)?n.paint:null,e.felt=qn(n==null?void 0:n.felt,["20kg","40kg","epdm"],"20kg"),e.verandahFt=qn(n==null?void 0:n.verandahFt,[0,2,3,4],0),e.metres=(n==null?void 0:n.metres)===!0,n!=null&&n.picks&&typeof n.picks=="object")for(const[i,s]of Object.entries(n.picks).slice(0,20))Array.isArray(s)&&!/^(__proto__|constructor|prototype)$/.test(i)&&(e.picks[i.slice(0,80)]=s.filter(o=>typeof o=="string").slice(0,12).map(o=>o.slice(0,80)));return Pi(e),e}function uu(n){const t=Bl,e=qn(n==null?void 0:n.model,La,t.model),[i,s]=zl[e],o={model:e,length:Er(n==null?void 0:n.length,i,40)??i,depth:Er(n==null?void 0:n.depth,s,40)??s,clad:qn(n==null?void 0:n.clad,Object.keys(Fi),t.clad),colour:Jl(n==null?void 0:n.colour,30),pack:qn(n==null?void 0:n.pack,Object.keys(Bi),t.pack),floor:qn(n==null?void 0:n.floor,Object.keys(Fl),t.floor),base:(n==null?void 0:n.base)===!0,metres:(n==null?void 0:n.metres)===!0};return Um(o),o}const rS=n=>(Array.isArray(n)?n:[]).slice(0,13).flatMap(t=>{const e=Er(t==null?void 0:t.atIn,0,480);return e!==null&&(t.kind==="light"||t.kind==="ac")&&ce.includes(t.wall)&&Jl(t.id)?[{kind:t.kind,wall:t.wall,atIn:e,id:Jl(t.id)}]:[]});function aS(n,t){if(!t)return n;const e=JSON.parse(JSON.stringify(n));for(const i of ce)e.walls[i].openings=t[i];return bh(e).length?n:e}const lS=n=>btoa(Array.from(n,t=>String.fromCharCode(t)).join("")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),cS=n=>Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0)),ag=async(n,t,e=1/0)=>{const i=new Blob([n]).stream().pipeThrough(t).getReader(),s=[];let o=0;for(;;){const{done:l,value:c}=await i.read();if(l)break;if(o+=c.length,o>e)throw i.cancel(),new Error("too big");s.push(c)}const r=new Uint8Array(o);let a=0;for(const l of s)r.set(l,a),a+=l.length;return r},dS=(n,t)=>n==="added"||t===!1&&n!=="opening"?void 0:typeof t=="number"?Math.round(t*100)/100:t;async function hS(n){return lS(await ag(new TextEncoder().encode(JSON.stringify(n,dS)),new CompressionStream("deflate-raw")))}async function lg(n){try{if(!/^[\w-]{4,12000}$/.test(n))return null;const t=JSON.parse(new TextDecoder().decode(await ag(cS(n),new DecompressionStream("deflate-raw"),6e4)));return t!=null&&t.room?{room:{c:uu(t.room.c),flipped:t.room.flipped===!0,openings:mp(t.room.openings),outside:rS(t.room.outside)}}:t!=null&&t.shed?{shed:{c:rg(t.shed.c),openings:mp(t.shed.openings)}}:null}catch{return null}}const wi=n=>n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ei="#243f34",zi="#5b6452",fu="#cfe3ea",Ql="#dcc9a4",ba=(n,t)=>t==="front"?"Front":t==="back"?ui(n)?"Both back walls":"Back":He(n)?`${t==="left"?"Left":"Right"} end`:`${t==="left"?"Left":"Right"} side`,Yn=(n,t,e,i,s="middle",o=Ei,r="")=>`<text x="${n}" y="${t}" text-anchor="${s}" font-size="${i}" fill="${o}" ${r}>${wi(e)}</text>`,cg=(n,t,e,i,s)=>`<path d="M${n} ${e}H${t}M${n} ${e-2.5}v5M${t} ${e-2.5}v5" stroke="${zi}" stroke-width=".7" fill="none"/>${Yn((n+t)/2,e+s*1.25,i,s)}`;function uS(n,t){const e=xb(n,t),i=Math.max(...e.top.map(l=>l[1])),s=l=>Math.round((i-l)*100)/100,o=l=>Math.round(l*100)/100,r=Math.max(5,e.len/26),a=[`<path d="M0 ${o(i)}${e.top.map(([l,c])=>`L${o(l)} ${s(c)}`).join("")}L${o(e.len)} ${o(i)}Z" fill="#f1ede2" stroke="${Ei}" stroke-width="1.2"/>`];for(const l of e.boxes){const c=o(l.u1-l.u0),d=o(l.v1-l.v0),h=l.o.kind==="window"||ic(l.o)&&l.o.glass!=="solid",u=o((l.u0+l.u1)/2);a.push(`<rect x="${o(l.u0)}" y="${s(l.v1)}" width="${c}" height="${d}" fill="${h?fu:Ql}" stroke="${Ei}" stroke-width=".9"/>`),h&&l.o.kind==="door"&&l.o.glass==="half"&&a.push(`<rect x="${o(l.u0)}" y="${s(l.v0+d*.47)}" width="${c}" height="${o(d*.47)}" fill="${Ql}" stroke="${Ei}" stroke-width=".6"/>`);const p=l.o.kind==="door"?c>36?2:1:l.o.panes??(l.o.casement?2:1);for(let g=1;g<p;g++)a.push(`<path d="M${o(l.u0+c*g/p)} ${s(l.v1)}v${d}" stroke="${Ei}" stroke-width=".6"/>`);l.o.kind==="window"&&l.o.opening&&a.push(`<path d="M${o(l.u0)} ${s(l.v0)}L${u} ${s(l.v1)}L${o(l.u1)} ${s(l.v0)}" stroke="${zi}" stroke-width=".45" stroke-dasharray="2 1.6" fill="none"/>`)}return a.push(cg(0,o(e.len),o(i+8),Hn(n,t),r)),`<svg viewBox="-6 -6 ${o(e.len+12)} ${o(i+18+r*1.4)}" role="img" aria-label="${ba(n,t)}">${a.join("")}</svg>`}function fS(n){const t=Ta(n),e=2.4,i=Math.SQRT2,s=t*i,o=1.5*t/i,r=s/26,a=u=>Math.round(u*100)/100,l=(u,p)=>`${a((u-p)/i+s/2)} ${a((u+p)/i)}`,c=u=>`M${[l(u,u),l(t-u,u),l(t-u,t/2-u*(i-1)),l(t/2-u*(i-1),t-u),l(u,t-u)].join("L")}Z`,d=[`<path d="${c(0)}" fill="#8d968a"/><path d="${c(e)}" fill="#fbfaf6"/>`],h=(u,p,g)=>{const m=Math.hypot(p[0]-u[0],p[1]-u[1]),_=[(p[0]-u[0])/m,(p[1]-u[1])/m],f=[_[1],-_[0]];for(const w of n.walls[g].openings){const x=(A,E)=>l(u[0]+_[0]*A+f[0]*E,u[1]+_[1]*A+f[1]*E),v=w.fromLeftIn,T=v+w.widthIn;d.push(`<path d="M${x(v,0)}L${x(T,0)}L${x(T,e)}L${x(v,e)}Z" fill="${w.kind==="window"?fu:Ql}" stroke="${Ei}" stroke-width=".6"/>`)}};h([0,t],[t/2,t],"left"),h([t/2,t],[t,t/2],"front"),h([t,t/2],[t,0],"right"),d.push(Yn(s/2,o*.58,hr(n),r*1.3,"middle",Ei,'font-weight="700"'),Yn(s/2,o+r*1.6,`Doors · ${Hn(n,"front")} across`,r));for(const[u,p,g]of[[t/2,-r*.9,45],[-r*.9,t/2,-45]]){const[m,_]=l(u,p).split(" ");d.push(`<g transform="translate(${m} ${_}) rotate(${g})">${Yn(0,0,`Back wall · ${Hn(n,"back")}`,r)}</g>`)}for(const[u,p,g]of[[t+r*1.4,t/4,-45],[t/4,t+r*1.4,45]]){const[m,_]=l(u,p).split(" ");d.push(`<g transform="translate(${m} ${_}) rotate(${g})">${Yn(0,0,Hn(n,"right"),r)}</g>`)}return`<svg viewBox="${a(-r*2.5)} ${a(-r*2.5)} ${a(s+r*5)} ${a(o+r*6)}" role="img" aria-label="Floor plan">${d.join("")}</svg>`}function pS(n){if(ui(n))return fS(n);const t=n.walls.front.frameLengthIn,e=n.walls.left.frameLengthIn,i=dn(n)?4.5:2.4,s=Math.max(t,e)/26,o=l=>Math.round(l*100)/100,r=[];r.push(`<rect width="${t}" height="${e}" fill="#8d968a"/><rect x="${i}" y="${i}" width="${o(t-2*i)}" height="${o(e-2*i)}" fill="#fbfaf6"/>`);const a=eu(n);if(a){const l=a.depth,c=a.wall,[d,h,u,p]=c==="front"?[i,e-i-l,t-2*i,l]:c==="back"?[i,i,t-2*i,l]:c==="left"?[i,i,l,e-2*i]:[t-i-l,i,l,e-2*i],g=c==="front"||c==="back",m=Math.round(l/3.4);r.push(`<rect x="${o(d)}" y="${o(h)}" width="${o(u)}" height="${o(p)}" fill="#efe3cf" stroke="${zi}" stroke-width=".5"/>`);for(let _=1;_<m;_++)r.push(g?`<path d="M${o(d)} ${o(h+p*_/m)}h${o(u)}" stroke="${zi}" stroke-width=".3"/>`:`<path d="M${o(d+u*_/m)} ${o(h)}v${o(p)}" stroke="${zi}" stroke-width=".3"/>`);r.push(g?Yn(d+u/2,h+p/2+s*.3,"Potting bench",s*.8):`<g transform="translate(${o(d+u/2-s*.3)} ${o(h+p/2)}) rotate(90)">${Yn(0,0,"Potting bench",s*.8)}</g>`)}for(const l of ce)for(const c of n.walls[l].openings){const d=n.walls[l].frameLengthIn,h=l==="back"||l==="right"?d-c.fromLeftIn-c.widthIn:c.fromLeftIn,u=c.kind==="window"?fu:Ql,p=l==="front"||l==="back",g=p?h:l==="left"?0:t-i,m=p?l==="back"?0:e-i:h;r.push(`<rect x="${o(g)}" y="${o(m)}" width="${p?o(c.widthIn):i}" height="${p?i:o(c.widthIn)}" fill="${u}" stroke="${Ei}" stroke-width=".6"/>`)}return r.push(Yn(t/2,e/2+s/3,hr(n),s*1.3,"middle",Ei,'font-weight="700"'),Yn(t/2,o(-s*.5),"Back",s),Yn(t/2,o(e+s*1.4),"Front",s)),r.push(Yn(o(-s*.7),e/2,"Left",s,"end"),Yn(o(t+s*.7),e/2,"Right",s,"start")),r.push(cg(0,t,o(e+s*2.6),Hn(n,"front"),s),`<g transform="translate(${o(t+s*4.4)} 0) rotate(90)"><path d="M0 0H${o(e)}M0 -2.5v5M${o(e)} -2.5v5" stroke="${zi}" stroke-width=".7" fill="none"/>${Yn(e/2,-s*.5,Hn(n,"left"),s)}</g>`),`<svg viewBox="${o(-s*3.6)} ${o(-s*1.8)} ${o(t+s*9.8)} ${o(e+s*6.6)}" role="img" aria-label="Floor plan">${r.join("")}</svg>`}const gp=n=>{const t=Math.round(n),e=Math.floor(t/12),i=t%12;return i?`${e}ft ${i}in`:`${e}ft`},mS=n=>dn(n)?"":`${gp((n.eavesMm??1880)/25.4)} at the low side, ${gp((n.ridgeMm??2184)/25.4)} at the top`;function gS(n,t,e,i,s="/logo.png"){const o=`<header><img src="${s}" alt="IN Sheds"><span>${wi(i)}</span></header>`,r="<footer>IN Sheds Ltd, Woodside Farm, Welford, Northamptonshire NN6 6HG · 01858 575618 · insheds.co.uk</footer>",a=n.price===null?"To be quoted":`£${n.price.toLocaleString("en-GB",{minimumFractionDigits:Number.isInteger(n.price)?0:2,maximumFractionDigits:2})} including VAT`,l=(c,d)=>`<section>${o}<h1>${c}</h1>${d}${r}</section>`;return`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${wi(n.title)}: plan pack</title><style>
*{box-sizing:border-box}body{margin:0;background:#e7e9e4;color:${Ei};font:14px/1.5 "Segoe UI",system-ui,Arial,sans-serif}.bar{position:sticky;top:0;display:flex;gap:14px;align-items:center;justify-content:center;padding:12px;background:${Ei};color:#fff}.bar button{border:0;border-radius:9px;background:#ff763d;color:#fff;font:700 14px/1 inherit;font-family:inherit;padding:11px 22px;cursor:pointer}
section{position:relative;width:210mm;max-width:100%;min-height:296mm;margin:18px auto;background:#fff;padding:14mm 15mm 20mm}header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d9ddd3;padding-bottom:8px;color:${zi}}header img{height:40px}h1{font-size:23px;margin:14px 0 6px}h2{font-size:15px;margin:20px 0 6px}.pic{width:100%;border-radius:8px;display:block;margin:10px 0}footer{position:absolute;left:15mm;right:15mm;bottom:9mm;border-top:1px solid #d9ddd3;padding-top:6px;font-size:11px;color:${zi}}
table{width:100%;border-collapse:collapse}td{padding:6px 0;border-bottom:1px solid #e8ebe4;vertical-align:top}td:first-child{width:38%;color:${zi}}ul{margin:0;padding-left:18px}.plan svg{display:block;width:100%;max-height:205mm}.sides{display:grid;grid-template-columns:1fr 1fr;gap:10mm 9mm;margin-top:8mm}.sides svg{display:block;width:100%;max-height:68mm}.many{columns:2;column-gap:9mm;font-size:12px}.sides b{display:block;margin-bottom:4px}.money{font-size:19px;font-weight:700}.small{font-size:12px;color:${zi}}a{color:inherit;overflow-wrap:anywhere}
@media print{body{background:#fff}.bar{display:none}section{margin:0;width:auto;min-height:0;height:296mm;page-break-after:always}section:last-child{page-break-after:auto}@page{size:A4;margin:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body><div class="bar"><button onclick="print()">Print or save as a PDF</button></div>
${l(wi(n.title),`${t?`<img class="pic" src="${t}" alt="Your building">`:""}<p class="money">${a}</p>${n.price===null&&n.why?`<p>${wi(n.why)}</p>`:""}<h2>What you've chosen</h2><table>${n.rows.map(([c,d])=>`<tr><td>${wi(c)}</td><td>${wi(d)}</td></tr>`).join("")}</table>`)}
${l("Floor plan",`<p class="small">Seen from above. The sizes are ${n.garden?"the outside of the building":"the size it's sold as"}, and the roof comes out further. Check your base size with us before you lay one.</p><div class="plan">${pS(n.rec)}</div>`)}
${l("All four sides",`<p class="small">Each one is seen from outside, facing it. Roofs, trims and overhangs aren't drawn. A dashed V is a window that opens.</p><div class="sides">${ce.map(c=>`<div><b>${ba(n.rec,c)}</b>${uS(n.rec,c)}</div>`).join("")}</div>${n.items.length?`<h2>Doors and windows</h2><ul${n.items.length>7?' class="many"':""}>${n.items.map(c=>`<li>${wi(c)}</li>`).join("")}</ul>`:""}<p class="small">This is your design, not an order. We go through it with you before anything's made.${e?` Open it again: <a href="${wi(e)}">your design link</a>.`:""}</p>`)}
</body></html>`}function _S(n,t,e){const i=n.price===null?"To be quoted":`Price shown: £${n.price.toLocaleString("en-GB")}`;return{subject:`Quote request: ${n.title}`,body:["Quote request","",`Name: ${t.name}`,`Email: ${t.email}`,`Phone: ${t.phone}`,`Postcode: ${t.postcode}`,"",...t.note?["What I'd like:",t.note,""]:[],n.title,...n.rows.filter(([s])=>s!=="Size"&&s!=="Building").map(([s,o])=>`${s}: ${o}`),...n.items,i,"","My design:",e].join(`\r
`)}}const dg=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),vS={weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy Duty",super:"Super Duty"};function xS(n,t,e,i){const s=n.kind==="summer"?`${n.model} summer house`:n.kind==="potting"?"Potting shed":`${vS[n.clad]} shed`,o=hr(t),r=i?lu(i,n,e,t):null,a=[["Building",s],["Size",o],["Roof",br[n.roof]],["Height",mS(t)]];n.kind!=="shed"&&a.push(["Cladding",n.kind==="summer"?n.clad==="heavy"?"15mm Heavy Duty":"12mm Shiplap":Mr[n.clad].button]),a.push(["Finish",n.paint?`Hand painted ${n.paint}`:n.kind==="summer"?"Treated":n.treatment==="complete"?"Golden brown treatment":n.treatment==="base"?"Base treated only":"Untreated"],["Roof covering",Mh(t)]),n.kind==="potting"&&a.push(["Potting bench",eu(t)?"Slatted, the full length under the windows":"Ask us where it can go with the door there"]),n.verandahFt&&a.push(["Verandah",`${n.verandahFt}ft`]);for(const c of i?Pa(i,n):[]){if(Object.values($e).some(u=>Tn(c,u)))continue;const d=n.picks[c.title]??(c.multi?[]:c.values.filter(u=>u.def).map(u=>u.label)),h=c.values.filter(u=>d.includes(u.label)&&!/^no(ne)?$/i.test(u.label)).map(u=>u.label);h.length&&a.push([c.title,h.join(", ")])}const l=[];for(const c of ce){const d=new Map;for(const h of[...t.walls[c].openings].sort((u,p)=>u.fromLeftIn-p.fromLeftIn)){const u=`${h.label??h.kind}${h.opening&&!/opening/i.test(h.label??"")?", opening":""}`;d.set(u,[...d.get(u)??[],h.fromLeftIn])}for(const[h,u]of d)l.push(`${u.length>1?`${u.length} x `:""}${h}, ${ba(t,c).toLowerCase()}, ${u.map(p=>Gi(t,p)).join(", ")} from the left`)}return{title:`${o} ${s}${n.kind==="shed"?`, ${br[n.roof].toLowerCase()}`:""}`,file:dg(`${s} ${o}`),rec:t,rows:a,items:l,price:(r==null?void 0:r.total)??null,why:r==null?void 0:r.why,garden:!1}}function wS(n,t,e,i){var u;const s=hr(t),o=Fi[n.clad],r=hu({c:n,rec:t,standard:e,product:i}),a=i&&!r.length?cu(i,n):null,l=i&&n.base?du(i,n):null,c=[["Building",`${n.model} Studio`],["Size",s],["Cladding",o.label],["Colour",o.colours?n.colour:"UV protective clear coat"],["Package",Bi[n.pack].label]];Bi[n.pack].laminate&&c.push(["Floor",`${n.floor} laminate`]),c.push(["Base",n.base?"Groundscrew base, supplied and fitted":"By you, firm and level"]);const d=new Map(ls(e).map(p=>[p.id,p])),h=ls(t).map(p=>{const g=p.o,m=d.get(p.id),_=m&&(m.wall!==p.wall||Math.abs(m.o.fromLeftIn-g.fromLeftIn)>.2),f=g.kind==="door"&&(!m||or(m.o)!==or(g))?`, ${$l[or(g)].toLowerCase()}`:"";return`${g.label}${f}, ${g.corner?`front ${g.corner==="R"?"right":"left"} corner`:`${ba(t,p.wall).toLowerCase()}, ${Gi(t,g.fromLeftIn)} from the left`}${m?_?" (moved)":"":" (added)"}`});for(const p of tu(e,t))h.push(`${p.o.label} (taken out)`);for(const p of((u=t.studio)==null?void 0:u.outside)??[])h.push(`${Vn[p.kind].label}, ${ba(t,p.wall).toLowerCase()}, ${Gi(t,p.atIn)} from the left (added)`);return{title:`${n.model} Studio ${s}`,file:dg(`${n.model} studio ${s}`),rec:t,rows:c,items:h,price:a?a.pounds+((l==null?void 0:l.price)??0):null,basePrice:a&&l?l.price:void 0,why:r.length?`We price these ourselves: ${[...new Set(r)].join(", ").toLowerCase()}.`:void 0,garden:!0}}const yS={"shiplap-apex":{id:45629039542295,handle:"made-to-order-shiplap-apex"},"shiplap-pent":{id:45629028925463,handle:"made-to-order-shiplap-pent-shed"},"weatherboard-apex":{id:45629043277847,handle:"made-to-order-weatherboard-apex"},"weatherboard-pent":{id:45629043343383,handle:"made-to-order-weatherboard-pent"},"heavy-duty-apex":{id:45629045342231,handle:"made-to-order-heavy-duty-apex"},"heavy-duty-pent":{id:45629045899287,handle:"made-to-order-heavy-duty-pent"},"super-duty-apex":{id:45629046194199,handle:"made-to-order-22mm-super-duty-shed-apex-or-pent"}},MS={Kelmarsh:"kelmarsh",Elkington:"elkington",Welford:"welford",Stamford:"stamford","Elkington Corner":"elkington_corner"},bS=n=>n.kind==="summer"?MS[n.model]:n.kind==="potting"?"potting_shed":"standard_shed",SS={weatherboard:"Weatherboard (Overlap)",shiplap:"Shiplap T&G",heavy:"Heavy Duty T&G (Flat)",super:"Super Duty 22mm"},ES={front:"F",back:"B",left:"L",right:"R"},TS=Ds,AS=n=>Math.round(n*10)/10;function RS(n,t){const e=t.roof==="rpent"?{front:"back",back:"front",left:"right",right:"left"}:t.roof==="rapex"?{front:"left",right:"front",back:"right",left:"back"}:{front:"front",back:"back",left:"left",right:"right"};return ce.flatMap(i=>n.walls[i].openings.map(s=>{const o=(s.fromLeftIn+s.widthIn/2-n.walls[i].frameLengthIn/2)/12,r=e[i];return{type:s.type??s.kind,label:`${s.label??s.kind}${s.opening&&!/opening/i.test(s.label??"")?" (opening)":""}`,wall:ES[r],offsetFeet:AS((r==="back"||r==="right"?-o:o)*10)/10,hinges:s.hinges??"",widthMm:Math.round(s.widthIn*25.4),heightMm:Math.round(s.heightIn*25.4)}}))}function CS(n,t,e){const i=kl(t),s=JSON.stringify(i.walls)===JSON.stringify(kl(e).walls);return{from:"IN Sheds builder",design:bS(n),orderSize:`${n.length}ft x ${n.gable}ft`,sizeFirstFeet:n.length,sizeSecondFeet:n.gable,widthFeet:pc(n),depthFeet:mc(n),roof:br[n.roof],cladding:SS[n.clad],covering:t.covering,paint:n.paint??(n.kind==="summer"||n.treatment==="complete"?"Complete 'golden brown' treatment":n.treatment==="base"?"Base Only":"Untreated"),extraHeightIn:n.extraIn,...n.verandahFt?{verandahFt:n.verandahFt}:{},layout:s?"standard":"changed",openings:RS(t,n),record:i}}function IS(n,t,e,i,s){const o=lu(n,t,e,i),r=gc(n,t),a=Qm(t);if(o.total===null||!o.chosen||o.base===void 0||!r||!a)return null;const l=t.kind==="shed"?yS[a]:void 0,c=(l==null?void 0:l.id)??r.id;if(!c)return null;const d={},h=new Map,u=[],p=f=>`${f.label}${f.n&&f.n>1?` ×${f.n}`:""}${f.price>0?` (${TS(f.price)})`:""}`;for(const f of o.chosen)h.set(f.title,[...h.get(f.title)??[],p(f)]),f.price>0&&u.push(f.price);for(const[f,w]of h)d[f]=w.join(" | ");const g=t.kind==="summer"?`${t.model} Summer House`:t.kind==="potting"?"Potting Shed":`${{weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy Duty",super:"Super Duty"}[t.clad]} Shed`,m=r.a===Math.max(t.length,t.gable)&&r.b===Math.min(t.length,t.gable),_=`${pc(t)}ft wide × ${mc(t)}ft deep`;return Object.assign(d,{Size:`${t.length}ft x ${t.gable}ft`,"Order type":"Made to order",Building:`${g}${t.kind==="shed"?"":t.clad==="heavy"?", 15mm Heavy Duty":t.clad==="super"?", Super Duty":", 12mm Shiplap"} — ${br[t.roof]}`,"__Building specification":JSON.stringify(CS(t,i,e)),"__Made to size":m?`Build to ${_}.`:`CUT TO ${_}, not to the size it was charged as (${r.title}).`,"__Pricing source variant":String(r.id??""),"__Design link":s,"__Built with":"3D Shed Builder (new)"}),{handle:(l==null?void 0:l.handle)??a,variant:c,pence:0,total:o.total,notes:d,addons:u}}const hg=()=>{var n;return((n=crypto.randomUUID)==null?void 0:n.call(crypto))??`b-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`};function LS(n,t,e="",i){const s={...n.notes,...i?{__custom_image:i}:{}},o=Math.round(n.total*100)-t-n.addons.reduce((l,c)=>l+Math.round(c*100),0);if(!Number.isSafeInteger(o)||o<0)throw new Error("the building costs less than the product it's sold as");const r=[...o?[o/100]:[],...n.addons].map(l=>({id:hg(),price:l,variantQty:1,properties:[{key:"_tpo_option_value_id",value:"builder"}]})),a={...s,"_po:items:addon":JSON.stringify([r]),"_po:items:properties":JSON.stringify(s),_tpo_add_by:e};return{id:String(n.variant),quantity:"1",return_to:"/cart",...Object.fromEntries(Object.entries(a).map(([l,c])=>[`properties[${l}]`,c]))}}const _p="https://hzakyejcwyrazibwiowx.supabase.co/storage/v1/object",PS="sb_publishable_QlS-woDTtnCxrTTtwdUn_g_UiAIONTi";async function vp(n,t){try{const e=`builder-snapshots/${new Date().toISOString().slice(0,10)}/${t}-${hg().slice(0,8)}.jpg`,i=await fetch(n).then(o=>o.blob());return(await fetch(`${_p}/${e}`,{method:"POST",headers:{apikey:PS,"Content-Type":"image/jpeg"},body:i,signal:AbortSignal.timeout(6e3)})).ok?`${_p}/public/${e}`:null}catch{return null}}const Yr="https://insheds.co.uk",xp=["sales@insheds.co.uk","office@insheds.co.uk"],DS=n=>{const t=new URLSearchParams;return new URLSearchParams(n).forEach((e,i)=>{/^(utm_\w+|gclid|gbraid|wbraid|gad_\w+|fbclid|msclkid)$/.test(i)&&t.set(i,e)}),t.toString()},wp=typeof location>"u"?"":(()=>{const n=DS(location.search);try{return n&&sessionStorage.setItem("from",n),n||sessionStorage.getItem("from")||""}catch{return n}})(),US={Hartwell:45298000592919,Foxton:45298000625687,Kilworth:45298000691223,Brampton:45298000560151,Harrington:45298000658455};function kS(n,t,e,i,s){const o=l=>{var c;return((c=n.rows.find(([d])=>d===l))==null?void 0:c[1])??""},r={Building:`${t} Studio`,"Selected size / spec":[o("Size"),o("Cladding"),o("Package")].join(" / "),"Building price":os(n.price-(n.basePrice??0)),...n.basePrice?{"Price with options":os(n.price)}:{},"Chosen options":[["Colour",o("Colour")],["Laminate Colour",o("Floor")],["Base",n.basePrice?`Ground screw base (${os(n.basePrice)})`:o("Base").replace(/,/g,"")]].filter(([,l])=>l).map(([l,c])=>`${l}: ${c}`).join(" | "),Layout:n.items.join("; "),"__Design link":i,"__Built with":"3D Shed Builder (new)",...s?{__custom_image:s}:{}},a={id:String(e),quantity:"1",return_to:"/checkout"};for(const[l,c]of Object.entries(r))c&&(a[`properties[${l}]`]=c);return a}function NS(n,t){const e=document.createElement("dialog");e.id="quote",document.body.append(e);const i=(m,_,f,w=!1)=>`<button type="button" data-bar="${m}"${w?' class="main"':""} aria-label="${_}"><span>${_}</span><i aria-hidden="true">${f}</i></button>`;let s=!1;const o=()=>{var v,T,A;const m=t.design();if(n.hidden=!m,!m)return;const _=m.garden&&t.saving(),f=m.garden&&m.price!==null,w=!m.garden&&m.price!==null,x=i("picture","Save image","Image")+i("pack","Plan pack","Plans")+i("share","Share design","Share")+i("quote",m.garden?"Contact us for a quote":"Ask us about this one",m.garden?"Quote":"Ask us",!f&&!w&&!_)+(_?i("save","Save to my quote","Save to quote",!0):w?i("basket","Add to basket","Add to basket",!0):f?i("deposit","Order with £1,000 deposit","£1,000 deposit",!0):"");if(n.dataset.now!==x){const E=(T=(v=document.activeElement)==null?void 0:v.dataset)==null?void 0:T.bar;n.innerHTML=x,n.dataset.now=x,E&&((A=n.querySelector(`[data-bar=${E}]`))==null||A.focus())}},r=async(m,_)=>{try{await navigator.clipboard.writeText(m),t.say(_)}catch{window.prompt("Copy this:",m)}};async function a(m){const _=new Image;_.src="/logo.png",await _.decode().catch(()=>{});const f=1600,w=1e3,x=110,v=document.createElement("canvas");v.width=f,v.height=w+x;const T=v.getContext("2d"),A=new Image;A.src=t.picture(f,w),await A.decode(),T.fillStyle="#fff",T.fillRect(0,0,f,w+x),T.drawImage(A,0,0),_.naturalWidth&&T.drawImage(_,36,w+21,68*_.naturalWidth/_.naturalHeight,68),T.textAlign="right",T.fillStyle="#243f34",T.font="700 28px 'Segoe UI', Arial, sans-serif",T.fillText(m.title,f-36,w+50,1150),T.fillStyle="#5b6452",T.font="21px 'Segoe UI', Arial, sans-serif",T.fillText("insheds.co.uk · 01858 575618",f-36,w+82);const E=document.createElement("a");E.href=v.toDataURL("image/jpeg",.92),E.download=`insheds-${m.file}.jpg`,document.body.append(E),E.click(),E.remove(),t.say("Picture saved.")}async function l(m){const _=window.open("","_blank");if(!_){t.say("Your browser blocked the new page. Allow pop-ups for this site and press it again.");return}_.document.write("Getting your plan pack ready");const f=await t.link(),w=await fetch("/logo.png").then(v=>v.blob()).then(v=>new Promise((T,A)=>{const E=new FileReader;E.onload=()=>T(String(E.result)),E.onerror=A,E.readAsDataURL(v)})).catch(()=>`${location.origin}/logo.png`),x=gS(m,t.picture(1500,900),f,new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),w);_.document.open(),_.document.write(x),_.document.close(),_.opener=null}async function c(m){const _=await t.link();if(navigator.share&&matchMedia("(pointer: coarse)").matches)try{await navigator.share({title:m.title,url:_});return}catch(f){if(f.name==="AbortError")return}await r(_,"Link copied. Paste it into a message or an email, and it opens this design.")}async function d(m){var E;const _=await t.link(),f=t.basket(_),w="We couldn't put that in the basket just now. Try it again, or call us on 01858 575618.";if(!f){t.say(w);return}t.say("Putting it in your basket…");const[x,v]=await Promise.all([fetch(`${Yr}/products/${f.handle}.js`,{credentials:"omit",cache:"no-store",signal:AbortSignal.timeout(1e4)}).then(C=>C.ok?C.json():null).catch(()=>null),vp(t.picture(1200,800),m.file)]),T=(E=x==null?void 0:x.variants)==null?void 0:E.find(C=>+C.id===f.variant);if(!T||T.available===!1){t.say(w);return}const A=LS(f,T.price,t.setId(),v);history.replaceState(null,"",_),await h(A)}async function h(m){const{return_to:_,...f}=m;try{await fetch(`${Yr}/cart/add.js`,{method:"POST",mode:"no-cors",credentials:"include",body:new URLSearchParams(f)})}catch{u(`${Yr}/cart/add`,m);return}location.assign(`${Yr}${_}${wp&&`?${wp}`}`)}function u(m,_){const f=document.createElement("form");f.method="post",f.action=m;for(const[w,x]of Object.entries(_)){const v=document.createElement("input");v.type="hidden",v.name=w,v.value=x,f.append(v)}document.body.append(f),f.submit(),f.remove()}async function p(m){var x;const _=t.model();if(!_||m.price===null)return;const f=await t.link();let w=US[_];try{const v=await fetch(`${Yr}/products/garden-room-deposit.js`,{credentials:"omit",signal:AbortSignal.timeout(8e3)}).then(A=>A.ok?A.json():null),T=(x=v==null?void 0:v.variants)==null?void 0:x.find(A=>String(A.title).toLowerCase().includes(_.toLowerCase()));if(T&&(T.price!==1e5||T.available===!1)){t.say("We can't take the deposit here just now. Call us on 01858 575618 and we'll reserve it for you.");return}T&&(w=T.id)}catch{}history.replaceState(null,"",f),await h(kS(m,_,w,f,await vp(t.picture(1200,800),m.file)))}function g(m){const _=(x,v,T,A)=>`<label class="field"><span>${v}</span><input name="${x}" type="${T}" autocomplete="${A}" required maxlength="120"></label>`;e.innerHTML=`<form novalidate><h2>${m.garden?"Contact us for a quote":"Ask us about this one"}</h2><p>Tell us what you'd like and we'll come back to you. Your design goes with it.</p>
      <div class="two">${_("name","Name","text","name")}${_("email","Email","email","email")}${_("phone","Phone","tel","tel")}${_("postcode","Postcode","text","postal-code")}</div>
      <label class="field"><span>Anything else?</span><textarea name="note" rows="3" maxlength="800" placeholder="For example: a different size, or a store room at one end"></textarea></label>
      <details><summary>What goes with it</summary><ul>${[`${m.title}`,...m.rows.filter(([x])=>x!=="Building"&&x!=="Size").map(([x,v])=>`${x}: ${v}`),...m.items].map(x=>`<li>${wi(x)}</li>`).join("")}</ul></details>
      <p class="err" role="alert" hidden></p><div class="acts"><button type="button" data-close>Cancel</button><button class="main">Create my email</button></div></form>`,e.showModal();const f=e.querySelector("form"),w=e.querySelector(".err");f.addEventListener("input",()=>{w.hidden=!0}),f.addEventListener("submit",async x=>{x.preventDefault();const v=C=>String(new FormData(f).get(C)??"").trim(),T={name:v("name"),email:v("email"),phone:v("phone"),postcode:v("postcode").toUpperCase(),note:v("note")},A=T.name?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(T.email)?T.phone.replace(/\D/g,"").length<10?["phone","Please put a full phone number in."]:T.postcode.length<5?["postcode","Please put the full postcode in, for where it's going."]:null:["email","That email address doesn't look right."]:["name","Please put your name in."];if(w.hidden=!A,A){w.textContent=A[1],f.querySelector(`[name=${A[0]}]`).focus();return}const E=_S(m,T,await t.link());e.innerHTML=`<h2>Your email is ready to send</h2><p>It should have opened in your email, addressed to us. <b>Press send there</b> and we'll be in touch. If nothing opened, copy it from here and email it to <b>${xp.join("</b> and <b>")}</b>, or call us on <a href="tel:01858575618">01858 575618</a>.</p><textarea readonly rows="10" aria-label="Your request">${wi(E.body)}</textarea><div class="acts"><button type="button" data-copy>Copy it</button><button type="button" class="main" data-close>Done</button></div>`,e.querySelector("[data-copy]").addEventListener("click",()=>r(E.body,"Copied.")),location.href=`mailto:${xp.join(",")}?subject=${encodeURIComponent(E.subject)}&body=${encodeURIComponent(E.body)}`})}return e.addEventListener("click",m=>{(m.target===e||m.target.closest("[data-close]"))&&e.close()}),n.addEventListener("click",async m=>{var w;const _=(w=m.target.closest("[data-bar]"))==null?void 0:w.dataset.bar,f=t.design();if(!(!_||!f||s)){s=!0;try{_==="picture"?await a(f):_==="pack"?await l(f):_==="share"?await c(f):_==="quote"?g(f):_==="deposit"?await p(f):_==="basket"?await d(f):_==="save"&&await t.saveQuote()}catch(x){console.error(x),t.say("That didn't work. Try it again, or call us on 01858 575618.")}finally{s=!1}}}),o}const OS="https://vsjamjfbrjonlzeccgyk.supabase.co/functions/v1/builder-design";function FS(n){const t=new URLSearchParams(n.replace(/^#/,"")),e=t.get("quote")??"";return/^[\w-]{43}\.[\w-]{43}$/.test(e)?{token:e,room:(t.get("room")??"").slice(0,12e3)}:null}function BS(n,t,e,i,s){return{v:1,m:n.model.toLowerCase(),l:n.length,d:n.depth,cz:t?0:1,u:n.metres?"m":"ft",c:n.clad,col:n.clad==="cedar"?"":n.colour,p:n.pack,f:e?n.floor:"",a:n.base?["Groundscrew Base"]:[],fl:i?1:0,x:s?[["ours",s]]:[],mv:{},rm:[],gl:{},e:[]}}const zS=n=>{const t=Array.isArray(n==null?void 0:n.x)?n.x.find(e=>Array.isArray(e)&&e[0]==="ours"):null;return typeof(t==null?void 0:t[1])=="string"&&/^[\w-]{4,12000}$/.test(t[1])?t[1]:null};async function $S(n,t,e=HS){let i=0,s=null,o=!1;const r=l=>{o=!1,t.show(l,!1)};t.show("Getting your quote…",!1);try{const l=await e({action:"load",token:n.token});l.status===410?r("This design link has expired. Call us on 01858 575618 and we'll help."):l.status!==200?r("We couldn't find your quote from this link. Call us on 01858 575618 and we'll help."):((l.saved_design??l.design)&&await t.open(l.saved_design??l.design),i=l.version,l.locked?r("Your order is confirmed. To change anything, call us on 01858 575618."):(o=!0,t.show(l.needs_requote?"We're checking the price for your last changes. You can still change it and save again.":"This is the garden room on your quote. Change anything you like, then save it to your quote.",!0),e({action:"open",token:n.token,open_id:crypto.randomUUID()}).catch(()=>{})))}catch{r("We couldn't reach your quote just now. You can still look round it here. Try the link again later.")}const a=async(l=!1)=>{if(!o)return;const c=await t.now();if(!c)return;s??(s=crypto.randomUUID()),t.show("Saving…",!0,!0);let d;try{d=await e({action:"save",token:n.token,request_id:s,version:i,design:c})}catch{s=null,t.show("That didn't save. Check your connection and try again.",!0);return}if(d.status===409&&d.error==="stale"&&!l)return i=d.version,s=null,a(!0);if(d.status===409&&d.error==="office_changed")return r("We've updated your quote in the office. Call us on 01858 575618 and we'll go through it.");if(d.status===423)return r("Your order is confirmed. To change anything, call us on 01858 575618.");if(s=null,d.status!==200){t.show("That didn't save. Try it again, or call us on 01858 575618.",!0);return}d.version&&(i=d.version),t.show(d.result==="unchanged"?"There's nothing new to save yet.":d.result==="repriced_package"?"Saved. Your quote has been updated with the new price.":d.result==="requote"?"Saved. We'll check the price for your changes and come back to you.":"Saved to your quote.",!0)};return{save:()=>a()}}async function HS(n){const t=await fetch(OS,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n),signal:AbortSignal.timeout(2e4)}),e=await t.json().catch(()=>({}));return{...e,result:e==null?void 0:e.status,status:t.status}}const GS={roof:"apex",cladding:"22mm Loglap (Super Duty)",eavesMm:1880,ridgeMm:2184,summer:{model:"Kelmarsh"},walls:{front:{frameLengthIn:118,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window",widthIn:19.96,heightIn:40.94,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_kelmarsh",label:"Kelmarsh double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:37.35,hinges:"R"},{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window",widthIn:19.96,heightIn:40.94,fromLeftIn:96.54,opening:!1,hinges:"R"}]},back:{frameLengthIn:118,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window, opening",widthIn:19.96,heightIn:40.94,fromLeftIn:69.54,opening:!0,hinges:"R"}]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window, opening",widthIn:19.96,heightIn:40.94,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},VS={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Elkington"},walls:{front:{frameLengthIn:94,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"},{kind:"door",type:"d_elkington",label:"Elkington double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:25.35,hinges:"R"},{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:73.48,opening:!0,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:70.48,opening:!0,hinges:"R"}]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},WS={roof:"pent",cladding:"22mm Loglap (Super Duty)",eavesMm:1880,ridgeMm:2184,summer:{model:"Welford"},walls:{front:{frameLengthIn:139,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:6.82,opening:!0,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:27.33,opening:!0,hinges:"R"},{kind:"door",type:"d_welford",label:"Welford double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:47.85,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:92.65,opening:!0,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:113.17,opening:!0,hinges:"R"}]},back:{frameLengthIn:139,openings:[]},left:{frameLengthIn:94,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:73.48,opening:!0,hinges:"R"}]},right:{frameLengthIn:94,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Sage",covering:"Green mineral felt"},XS={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Stamford"},walls:{front:{frameLengthIn:94,openings:[{kind:"window",type:"w_stamford",label:"Stamford window",widthIn:18.43,heightIn:26.93,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_stamford",label:"Stamford door",widthIn:29.92,heightIn:70.08,fromLeftIn:32.04,hinges:"R"},{kind:"window",type:"w_stamford",label:"Stamford window",widthIn:18.43,heightIn:26.93,fromLeftIn:74.07,opening:!1,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:68,openings:[]},right:{frameLengthIn:68,openings:[]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},qS={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Dodd"},walls:{front:{frameLengthIn:142,openings:[{kind:"window",type:"w_dodd",label:"Dodd window",widthIn:19.96,heightIn:28.54,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_dodd",label:"Dodd double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:49.35,hinges:"R"},{kind:"window",type:"w_dodd",label:"Dodd window",widthIn:19.96,heightIn:28.54,fromLeftIn:120.54,opening:!1,hinges:"R"}]},back:{frameLengthIn:142,openings:[]},left:{frameLengthIn:139,openings:[{kind:"window",type:"w_dodd",label:"Dodd window, opening",widthIn:19.96,heightIn:28.54,fromLeftIn:59.52,opening:!0,hinges:"R"}]},right:{frameLengthIn:139,openings:[{kind:"window",type:"w_dodd",label:"Dodd window, opening",widthIn:19.96,heightIn:28.54,fromLeftIn:59.52,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},YS={2693:{job:"2693",roof:"pent",cladding:"Composite",covering:"EPDM rubber",treatment:"Stone",eavesMm:2089,ridgeMm:2388,studio:{model:"Hartwell",overhangIn:{front:5,back:5,left:6,right:6},fascia:"Anthracite",boards:"vertical",units:"ft"},walls:{front:{frameLengthIn:216,openings:[{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:20.44,opening:!1,hinges:"R"},{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:78.47,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:156.19,opening:!1,hinges:"R"}]},back:{frameLengthIn:216,openings:[]},left:{frameLengthIn:132,openings:[]},right:{frameLengthIn:132,openings:[]}}},3551:{job:"3551",roof:"pent",cladding:"Composite",covering:"EPDM rubber",treatment:"Oak",eavesMm:2019,ridgeMm:2223,studio:{model:"Kilworth",overhangIn:{front:6,back:4,left:6,right:6},fascia:"White",upvc:"White",boards:"vertical",units:"ft"},walls:{front:{frameLengthIn:138,openings:[{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:32.97,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:95.82,opening:!1,hinges:"R"}]},back:{frameLengthIn:138,openings:[]},left:{frameLengthIn:96,openings:[]},right:{frameLengthIn:96,openings:[{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:39.37,heightIn:75.98,fromLeftIn:4.57,opening:!0,hinges:"R",transomIn:51.18}]}}},3734:{job:"3734",roof:"pent",cladding:"22mm Loglap",covering:"EPDM rubber",treatment:"Gardenia",eavesMm:2019,ridgeMm:2223,studio:{model:"Foxton",overhangIn:{front:24,back:4,left:0,right:0},partitionsFromLeftIn:[98.43],rooms:["Storage","Garden room"]},walls:{front:{frameLengthIn:236.22,openings:[{kind:"door",type:"sd_dbl",label:"Super Duty double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:18.74,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:23.62,heightIn:75.98,fromLeftIn:111.77,opening:!0,hinges:"R"},{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:141.3,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:23.62,heightIn:75.98,fromLeftIn:206.26,opening:!0,hinges:"R"}]},back:{frameLengthIn:236.22,openings:[]},left:{frameLengthIn:118.11,openings:[]},right:{frameLengthIn:118.11,openings:[]}}},"example-1":{roof:"reverse apex",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Forest Green",walls:{front:{frameLengthIn:166,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:1.5,hinges:"R",opening:!1,panes:4},{kind:"window",type:"joinery_window_1_pane",label:"1-pane window",widthIn:19.96,heightIn:25.98,fromLeftIn:84.5,hinges:"R",opening:!1,panes:1},{kind:"door",type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,heightIn:68.5,fromLeftIn:111,hinges:"R",opening:!1}]},back:{frameLengthIn:166,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"joinery_window_1_pane",label:"1-pane window",widthIn:19.96,heightIn:25.98,fromLeftIn:36,hinges:"R",opening:!1,panes:1}]},right:{frameLengthIn:91,openings:[]}}},"example-2":{roof:"pent",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Base Only",walls:{front:{frameLengthIn:139,openings:[{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:15.8,hinges:"R",opening:!1},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:34.8,hinges:"R",opening:!1},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:53.8,hinges:"R",opening:!1},{kind:"door",type:"d_std30",label:"Standard Shed Door (30in)",widthIn:30,heightIn:68.5,fromLeftIn:107.5,hinges:"R",opening:!1}]},back:{frameLengthIn:139,openings:[]},left:{frameLengthIn:94,openings:[]},right:{frameLengthIn:94,openings:[]}}},"example-3":{roof:"pent",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,covering:"Standard Felt (Green Mineral)",treatment:"Complete 'golden brown' treatment",walls:{front:{frameLengthIn:116,openings:[{kind:"window",type:"joinery_window_2_pane",label:"2-pane window",widthIn:38.58,heightIn:25.98,fromLeftIn:1.5,hinges:"R",opening:!1,panes:2},{kind:"door",type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,heightIn:68.5,fromLeftIn:61,hinges:"R",opening:!1}]},back:{frameLengthIn:116,openings:[]},left:{frameLengthIn:94,openings:[]},right:{frameLengthIn:94,openings:[]}}},"example-4":{roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Standard Felt (Green Mineral)",treatment:"No",walls:{front:{frameLengthIn:47,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:10.5,hinges:"R",opening:!1}]},back:{frameLengthIn:47,openings:[{kind:"window",type:"w_std_o",label:"Standard Shed Window (Opening)",widthIn:17.52,heightIn:23.5,fromLeftIn:28,hinges:"R",opening:!0}]},left:{frameLengthIn:68,openings:[]},right:{frameLengthIn:68,openings:[]}}},"example-5":{roof:"reverse pent",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Complete 'golden brown' treatment",walls:{front:{frameLengthIn:80,openings:[]},back:{frameLengthIn:80,openings:[{kind:"window",type:"w_std_o",label:"Standard Shed Window (Opening)",widthIn:17.52,heightIn:23.5,fromLeftIn:16.9,hinges:"R",opening:!0},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:49.4,hinges:"R",opening:!1}]},left:{frameLengthIn:59,openings:[]},right:{frameLengthIn:59,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:1.5,hinges:"L",opening:!1}]}}},kelmarsh:GS,elkington:VS,welford:WS,stamford:XS,dodd:qS,"shiplap 8x6":{roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,walls:{front:{frameLengthIn:70,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:22.01,hinges:"R"}]},back:{frameLengthIn:70,openings:[]},left:{frameLengthIn:91,openings:[]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:8.21,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:27.23,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:46.25,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:65.27,opening:!1,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},"heavy duty 8x6":{roof:"apex",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,walls:{front:{frameLengthIn:70,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:22.01,hinges:"R"}]},back:{frameLengthIn:70,openings:[]},left:{frameLengthIn:91,openings:[]},right:{frameLengthIn:91,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:7.67,panes:4,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},"super duty 10x8":{roof:"apex",cladding:"22mm Loglap (Super Duty)",eavesMm:1981,ridgeMm:2286,walls:{front:{frameLengthIn:94,openings:[{kind:"door",type:"d_sd_dbl",label:"Super Duty double doors",widthIn:60.5,heightIn:68.5,fromLeftIn:16.75,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:116,openings:[]},right:{frameLengthIn:116,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:20.17,panes:4,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Black 40kg felt"}},Ko=YS,Kn=document.getElementById("view"),Ti=document.getElementById("info"),ug=15855850,Jn=new pM;Jn.background=new le(ug);Jn.fog=new qh(ug,900,2600);const Ge=new li(34,1,1,6e3),De=(()=>{try{return new fM({antialias:!0,preserveDrawingBuffer:!0})}catch(n){throw document.body.innerHTML=`<main style="max-width:34rem;margin:12vh auto;padding:0 20px;font:16px/1.5 'Segoe UI',Arial,sans-serif;color:#243f34"><h1 style="font-size:22px">We can't show the 3D builder on this device</h1><p>Your browser can't draw 3D just now. You can still order from <a href="https://insheds.co.uk">insheds.co.uk</a>, or call us on <a href="tel:01858575618">01858 575618</a> and we'll price it for you.</p></main>`,n}})();De.setPixelRatio(Math.min(2,window.devicePixelRatio));De.shadowMap.enabled=!0;De.shadowMap.type=Wp;De.toneMapping=qp;De.toneMappingExposure=1.05;Kn.appendChild(De.domElement);const _c=new g1;_c.domElement.className="labels";Kn.appendChild(_c.domElement);const en=new n1(Ge,De.domElement);en.enableDamping=!0;en.maxPolarAngle=Math.PI*.49;en.minDistance=90;en.maxDistance=900;Jn.add(new ZM(16777215,14275268,1.45));const Vi=new Im(16774108,2.6);Vi.castShadow=!0;Vi.shadow.mapSize.set(2048,2048);Vi.shadow.bias=-4e-4;Vi.shadow.normalBias=.6;Vi.shadow.radius=5;Jn.add(Vi,Vi.target);const fg=new Im(14674162,.55);fg.position.set(260,160,-220);Jn.add(fg);const lo=new qt(new dc(3e3,64),new ee({color:15133401,roughness:1}));lo.rotation.x=-Math.PI/2;lo.position.y=-3.7;lo.receiveShadow=!0;Jn.add(lo);const ar=new qt(new we(1,.3,1),new ee({color:14276301,roughness:1}));ar.position.y=-3.55;ar.receiveShadow=!0;Jn.add(ar);let Xe=null,Ee=null,ri=null;function jS(n){if(!Ee)return;const t=Ge.clone(),e=Kn.clientWidth,i=Kn.clientHeight,s=Ee.width/2+6,o=Ee.depth/2+6,r=24,a=n.clone().sub(en.target),l=new O,c=[],d=Ee.ownPad?Ee.width/Math.SQRT2:0;if(d)for(const p of[-1,1])for(const[g,m]of[[d*.36+3,o],[s,d*.18]])c.push([p*g,Ee.ridge*.98,m,4],[p*g,0,m,4]);else for(const p of[-1,1])for(const g of[-o,o+Ee.porch])c.push([p*s,Ee.ridge*.98,g,4]),c.push([p*s,0,g,4]);c.push([0,0,o+Ee.porch+r,15],d?[d*.53+17,0,d*.35+17,15]:[s+r,0,0,15]);const h=p=>(t.position.copy(en.target).addScaledVector(a,p),t.lookAt(en.target),t.updateMatrixWorld(),t.matrixWorldInverse.copy(t.matrixWorld).invert(),c.every(([g,m,_,f])=>{l.set(g,m,_).project(t);const w=(l.x+1)/2*e,x=(1-l.y)/2*i,v=m||f<15?6:62;return w>v&&w<e-v&&x>30+(m?0:f)&&x<i-4-f}));let u=.6;for(;u<3&&!h(u);)u+=.02;n.copy(en.target).addScaledVector(a,u)}function Ai(n,t=!0,e=-.6){if(!Ee)return;const{x:i,z:s}=Ee.walls[n].n,r=Math.max(Ee.width,Ee.depth+Ee.porch*.6,Ee.ridge*1.2)*1.55/Math.tan(Ge.fov*Math.PI/360)/Math.max(1,Math.min(Ge.aspect,1.6))+40,a=e,l=i*Math.cos(a)-s*Math.sin(a),c=i*Math.sin(a)+s*Math.cos(a),d=new O(l*r*.6,Ee.ridge*.55+r*(Ee.low?.09:.17),c*r*.6);en.target.set(0,Ee.ridge*.42,0),Kn.clientHeight<400&&jS(d),t?ri={from:Ge.position.clone(),to:d,t:0}:(ri=null,Ge.position.copy(d),en.update())}function ZS(){if(!Ee)return;const n=Math.max(Ee.width,Ee.depth,Ee.ridge),t=Math.atan2(Ge.position.x-en.target.x,Ge.position.z-en.target.z),e=n*1.5;ri={from:Ge.position.clone(),to:new O(Math.sin(t)*e,Ee.ridge+n*1.4,Math.cos(t)*e),t:0}}const Tr=new URLSearchParams(location.search),Ua=Tr.has("view3d");let be=null,Ar=!1,Kt=null,cn=null,da="loading",ks=!1,Cs=!1,zs=!1,Pn=null,jr="",ia="loading",Sa=!1;const Jo=document.getElementById("pricetag"),$i=document.createElement("div"),lr=document.createElement("div"),ka=document.createElement("div");$i.id="selbar";$i.hidden=!0;lr.id="toast";lr.setAttribute("role","status");ka.id="links";ka.innerHTML='<button type="button" data-link="again">Start again</button><button type="button" data-link="doors" class="roomonly" aria-pressed="false">Open doors</button><button type="button" data-link="roof" class="roomonly" aria-pressed="false">Roof off</button><button type="button" data-link="front">Front<span> view</span></button><button type="button" data-link="reset">Reset<span> view</span></button>';Kn.append($i,lr,ka);let yp=0;function Mn(n){lr.textContent=n,lr.classList.toggle("on",!!n),clearTimeout(yp),n&&(yp=window.setTimeout(()=>lr.classList.remove("on"),5e3))}function pg(){const n=be&&Qm(be);Ua||!n||n===jr&&ia!=="missing"||(jr=n,ia="loading",Pn=null,Fb(n).then(t=>{jr===n&&(Pn=t,ia="ready")},()=>{jr===n&&(ia="missing")}).then(()=>{if(jr!==n||!be||Ar)return;const t=be.door,e=Pn?au(Pn,be):[];be.door!==t?yi(e,!0):e.length?vh(e):ha()}))}let pu=!1,gh=!1;function ha(){pu?gh=!0:st&&Fe(st,!0,!0)}document.querySelector("aside").addEventListener("pointerdown",()=>{pu=!0});for(const n of["pointerup","pointercancel"])window.addEventListener(n,()=>setTimeout(()=>{pu=!1,gh&&(gh=!1,ha())}));function yi(n=[],t=!1){if(!be)return;const e=zs;ln=!0,_g(),zs=!1,We=null,Hi="",pg();const i=Pn?au(Pn,be):[];Ce=kb(be),st=pi(Ce),Fe(st,t),Mn([...n,...i,e?"The doors and windows are back to our standard layout for this building.":""].filter(Boolean).join(" "))}function Rr(n={},t=!1){document.body.classList.add("designing"),document.querySelector(".sb-title").textContent="Build your garden building",be={...su,picks:{},...n},zs=!1,Pi(be),yi([],t)}let cr=0,ua="",mg=0,vo=!1,$s=!1;const gg=n=>({length:zl[n][0],depth:zl[n][1]});function _g(){Ar=!1,Kt=null,ks=Cs=!1,document.body.classList.remove("room")}const KS=()=>({c:Kt,rec:st,standard:Ce,product:cn,state:da,open:Rs(),selected:We});function vg(n=!0){const t=Kt.model;da="loading",cn=null,Hb(t).then(e=>{(Kt==null?void 0:Kt.model)===t&&(cn=e,da="ready")},()=>{(Kt==null?void 0:Kt.model)===t&&(da="missing")}).then(()=>{if((Kt==null?void 0:Kt.model)!==t||!cn){(Kt==null?void 0:Kt.model)===t&&ha();return}const e=Kt,i=ca(cn,e),s=cn.variants,o=cr?s.find(r=>r.id===cr):void 0;if(cr=0,o){e.length=o.length,e.depth=o.depth,e.clad=o.clad,e.pack=o.pack,ua&&(e.colour=ua),xo(),ha();return}if(n&&!Da(cn,e)||e.length<i[0]||e.depth<i[1]){const r=l=>Math.abs(l.length-e.length)+Math.abs(l.depth-e.depth),a=[...s].sort((l,c)=>r(l)-r(c))[0];e.length=a.length,e.depth=a.depth,xo();return}mu(),ha()})}function mu(){Kt&&Um(Kt,Mp(/paint/i),Mp(/composite/i))}const Mp=n=>{const t=Kt?Cl(cn,Kt,n).map(e=>e.label):[];return t.length?t:void 0};function xo(n="",t=!1){if(!Kt)return;const e=vo;mu(),Ce=Pm(Kt),st=pi(Ce),We=null,Hi="",vo=!1,$s=!1,Fe(st,t),Mn([n,e?"The doors and windows are back to the standard layout for this studio.":""].filter(Boolean).join(" "))}function wo(n={},t=!0){document.body.classList.add("designing","room"),document.querySelector(".sb-title").textContent="Build your garden building",be??(be={...su,picks:{}}),Ar=!0,zs=!1,ln=!0,ks=Cs=!1,vo=!1,Sa=!1,Kt={...Bl,...n},xo(),vg(t)}function sa(n,t=""){if(!st)return!1;const e=pi(st),i=n(e);return i.ok?(st=e,vo=!0,Mn(t),Fe(st,!0),!0):(Mn(i.why),Fe(st,!0,!0),!1)}function ad(){const n=Ge.position.clone().sub(en.target);return Math.abs(n.x)>Math.abs(n.z)?n.x>0?"right":"left":n.z>=0?"front":"back"}function _h(n,t,e=""){!Kt||Kt.length===n&&Kt.depth===t||(Kt.length=n,Kt.depth=t,xo(e))}function JS(n,t){var s,o,r,a,l,c,d;const e=Kt,i=()=>{mu();for(const h of[Ce,st])Dm(h,e);Mn(""),Fe(st,!0)};if(n==="studio"){if(e.model===t)return;const h=Da(cn,e);e.model=t,xo(),vg(h)}else if(n==="rlength"){const h=Number(t),u=(cn==null?void 0:cn.variants.filter(p=>p.length===h).map(p=>p.depth))??[];_h(h,!u.length||u.includes(e.depth)?e.depth:u[0])}else if(n==="rdepth")_h(e.length,Number(t));else if(n==="runit")e.metres=t==="m",i();else if(n==="rclad")e.clad=t,i();else if(n==="rcolour")e.colour=t,i();else if(n==="rpack")e.pack=t,i();else if(n==="rfloor")e.floor=t,i();else if(n==="rbase")e.base=!e.base,i();else if(n==="rselect"){We=We===t?null:t;const h=We&&(((s=bo(st,t))==null?void 0:s.wall)??((a=(r=(o=st.studio)==null?void 0:o.outside)==null?void 0:r.find(u=>u.id===t))==null?void 0:a.wall));h&&h!==ad()&&Ai(h),Fe(st,!0,!0)}else if(n==="rremove"){const h=(c=(l=st.studio)==null?void 0:l.outside)==null?void 0:c.find(p=>p.id===t),u=((d=ls(st).find(p=>p.id===t))==null?void 0:d.o.label)??(h?Vn[h.kind].label:"That");We===t&&(We=null),sa(p=>x1(p,t),`${u} taken out.`)}else if(n==="rback")sa(h=>w1(h,Ce,t),"Put back.");else if(n==="rwall"){const[h,u]=t.split(":");sa(p=>km(p,h,u,null))&&Ai(u)}else if(n==="rreset")vo=!1,xo("Back to the standard studio.",!0);else if(n==="rflip"){$s=!$s,Ce=Bs(Ce),st=Bs(st),We=null,Mn(""),Fe(st,!0);const h=ce.find(u=>st.walls[u].openings.some(p=>p.kind==="window")&&u!=="front");Ai("front",!0,h==="left"?.6:-.6)}else if(n==="radd"){const h=`a${++mg}`;let u;const p=t==="light"||t==="ac"?Vn[t].label:pn[t].label;sa(g=>{const m=_1(g,t,ad(),h);return m.ok&&(u=m.wall),m})&&(We=h,Mn(`${p} added to the ${wa[u]}. Drag it where you want it.`),u&&u!==ad()&&Ai(u),Fe(st,!0,!0))}}function QS(n,t){if(!be)return;if(n==="summary"){Sa=!Sa,st&&Fe(st,!0,!0);return}if(n==="kind"&&t==="garden"){Ar||wo();return}if(Kt&&n!=="kind"){JS(n,t);return}const e=be,i={...e};if(n==="kind"){if(e.kind===t&&!Ar)return;e.kind!==t&&(e.clad="shiplap"),e.felt==="40kg"&&(e.felt="20kg"),e.kind=t,e.extraIn=0,e.verandahFt=0,t==="summer"?Object.assign(e,jo[e.model]):Object.assign(e,{roof:"apex",length:8,gable:6}),yi(Pi(e));return}if(n==="model"){if(e.model===t)return;e.model=t,e.verandahFt=0,e.clad="shiplap",Object.assign(e,jo[t]),yi(Pi(e));return}if(n==="corner"){e.length=e.gable=Number(t),yi(Pi(e));return}if(n==="roof"){if(e.roof===t)return;e.roof=t,yi(Pi(e));return}if(n==="clad"){if(e.clad===t)return;const o=a=>a==="weatherboard"||a==="shiplap"||e.kind!=="shed";e.clad=t,i.clad==="super"&&e.felt==="40kg"&&(e.felt="20kg");const r=Pi(e);if(zs&&o(i.clad)&&o(e.clad)&&e.roof===i.roof){vh(r);return}yi(r,e.roof===i.roof);return}if(n==="door"){const o=t;if(e.door===o||!st||!Ce)return;if(!zs){e.door=o,yi(Pi(e),!0);return}const{button:r,...a}=Ur[o],l=pi(st),c=t0(l,a);if(!c.ok){Mn(c.why);return}e.door=o,st=l;for(const d of ce){const h=Ce.walls[d].openings.find(u=>u.kind==="door");if(h){Object.assign(h,a);break}}Fe(st,!0);return}if(n==="windows"||n==="openers"||n==="align"){gu(o=>n==="windows"?t==="1"?Kg(o):Jg(o):n==="openers"?Qg(o,t==="1"?1:-1):Ih(o,t.split(":")[0],t.split(":")[1]));return}if(n==="unit")e.metres=t==="m";else if(n==="height")e.extraIn=Number(t);else if(n==="treatment")e.treatment=t;else if(n==="paint")e.paint=t||null;else if(n==="felt")e.felt=t;else if(n==="verandah")e.verandahFt=Number(t);else if(n==="pick"){const[o,r,...a]=t.split(":"),l=a.join(":"),c=e.picks[r]??[];e.picks[r]=o==="s"?[l]:c.includes(l)?c.filter(h=>h!==l):[...c,l];const d=!!(st!=null&&st.groundScrews);for(const h of[Ce,st])h&&Yl(h,e);st&&Fe(st,!0,d===!!st.groundScrews);return}const s=Pi(e);e.roof!==i.roof?yi(s):(vh(s),e.verandahFt!==i.verandahFt&&Ai("front"))}function vh(n=[]){if(!be||!st||!Ce)return;pg();const t=be.door,e=Pn?au(Pn,be):[];if(be.door!==t){yi([...n,...e],!0);return}Yl(Ce,be),Yl(st,be),Mn([...n,...e].join(" ")),Fe(st,!0)}let ln=Tr.get("embed")!=="1"||Tr.get("edit")==="1",Ce=null,st=null,Hi="";function dr(n,t){be=null,_g(),document.body.classList.remove("designing"),ln=t,Ce=Hp(Dg(pi(n))),st=pi(Ce),Hi="",We=null,Fe(st,!1)}function gu(n){if(!st)return;const t=pi(st),e=n(t);e.ok?(st=t,Hi="",zs=!0):Hi=e.why,be&&(Mn(Hi),Hi=""),Fe(st,!0),e.ok&&(tE(),Pl==null||Pl())}let xh=null,Pl=null;function tE(){if(!xh||!st||!Ce||!ln)return;const n=Dh(Ce,st);window.parent.postMessage({type:"insheds-design-change",record:kl(st),extrasTotal:n.total,extrasLines:n.lines,warnings:Ph(st)},xh)}function xg(){Xe&&(Jn.remove(Xe),Xe.traverse(n=>{var e;n.element&&n.element.remove();const t=n;if(t.isMesh){t.geometry.dispose();for(const i of Array.isArray(t.material)?t.material:[t.material])(e=i.map)==null||e.dispose(),i.dispose()}}),Xe=null)}const tc=new Set;function vc(n){const t=vb(n,ln&&!Kt?We:null,An.at);if(Cs)for(const e of t.lid)e.visible=!1;for(const e of Q1())tc.has(e)||(De.initTexture(e),tc.add(e));return xg(),Xe=t.group,Jn.add(Xe),Ee=t,t}const An={at:0,from:0,to:0,start:0},eE=matchMedia("(prefers-reduced-motion: reduce)");function nE(){Object.assign(An,{from:An.at,to:ks?1:0,start:performance.now()})}function iE(n){const t=ks?1:0;if(An.to!==t&&Object.assign(An,{at:t,from:t,to:t}),An.at===An.to||!Ee)return;const e=eE.matches?1:1100,i=.14,s=Math.min(1,(n-An.start)/e),o=r=>{const a=Math.min(1,Math.max(0,r));return a*a*a*(a*(a*6-15)+10)};Ee.doors.forEach((r,a)=>{const l=o((s-i*(a%2))/(1-i));r.leaf.rotation.y=r.turn*(An.from+(An.to-An.from)*l)}),An.at=s>=1?An.to:An.from+(An.to-An.from)*o(s)}const Ns=document.createElement("div");Ns.id="plan";Ns.hidden=!0;const Hs=document.createElement("button");Hs.id="planbtn";Hs.hidden=!0;Hs.textContent="Floor plan";Kn.append(Ns,Hs);Hs.addEventListener("click",()=>{Ns.hidden=!Ns.hidden,Hs.textContent=Ns.hidden?"Floor plan":"Back to 3D"});function sE(n){var e;const t=!!((e=n.studio)!=null&&e.plan);Hs.hidden=!t,Ns.innerHTML=t?Tb(n):"",t||(Ns.hidden=!0,Hs.textContent="Floor plan")}function oE(n){const t=Math.max(1,n/200);en.maxDistance=900*t,Object.assign(Jn.fog,{near:900*t,far:2600*t})}function bp(){const n=document.activeElement;return!n||!(Ti.contains(n)||Jo.contains(n))?"":n.getAttribute("name")?`[name="${n.getAttribute("name")}"]`:n.dataset.glass?`[data-glass="${n.dataset.glass}"]`:n.dataset.c?`[data-c="${n.dataset.c}"][data-v="${CSS.escape(n.dataset.v??"")}"]`:""}function wg(){for(const n of Array.from(ka.querySelectorAll("[data-link=doors],[data-link=roof]"))){const t=n.dataset.link==="doors"?ks:Cs;n.textContent=n.dataset.link==="doors"?t?"Close doors":"Open doors":t?"Roof on":"Roof off",n.setAttribute("aria-pressed",String(t))}}let Dl=null;function Fe(n,t=!1,e=!1){var C,M,y;Dl==null||Dl();const i=bh(n);if(i.length&&!n.walls){xg(),Ti.innerHTML=`<b>This design can't be drawn</b><br>${i.join("<br>")}`;return}const s=e&&Ee?Ee:vc(n);sE(n);const o=Math.max(s.width,s.depth,s.ridge);ar.scale.set(s.width+30,1,s.depth+s.porch+30),ar.position.z=s.porch/2;const r=zm(n);if(ar.visible=!r&&!s.ownPad,lo.position.y=s.ground,lo.material.depthWrite=!r,lo.renderOrder=r?-2:0,Vi.position.set(-o*.9,o*(n.summer?1.15:1.7),o*1.25),Object.assign(Vi.shadow.camera,{left:-o*1.3,right:o*1.3,top:o*1.3,bottom:-o*1.3,near:1,far:o*5}),Vi.shadow.camera.updateProjectionMatrix(),oE(o),!t){const b=(W,tt)=>n.walls[W].openings.some(bt=>bt.kind===tt),P=ce.filter(W=>b(W,"door")),U=P.find(W=>b(W,"window"))??P[0]??"front",k=["front","right","back","left"],L=k.indexOf(U),B=k[(L+1)%4],Y=k[(L+3)%4];Ai(U,!1,(!b(B,"window")&&b(Y,"window")?.6:-.6)*(ui(n)?.6:1))}const a={apex:"Apex","reverse apex":"Reverse apex",pent:"Pent","reverse pent":"Reverse pent"}[n.roof],l=(b,P,U,k,L="",B=!1,Y="b")=>`<button class="${Y}${B?" on":""}" data-act="${b}" data-wall="${P}" data-i="${U}"${L}>${k}</button>`,c=b=>He(n)?{front:"Front",back:"Back",left:"Left end",right:"Right end"}[b]:b[0].toUpperCase()+b.slice(1),d={front:"F",back:"B",left:"L",right:"R"},h=Ch(n);if(Kt){const b=KS(),P=bp(),U=tS(b);Jo.hidden=!1,Jo.innerHTML=Kb(b),Ti.innerHTML=Qb(b),$i.hidden=!U,U&&($i.innerHTML=U),wg(),Ul(),P&&((C=document.querySelector(`aside ${P}`))==null||C.focus({preventScroll:!0}));return}const u=!!be,p=b=>h.filter(P=>P.kind===b).map(P=>`<div class="cat-item"><span class="nm">${P.label}${u?` <small>+${Ds($p(n,P.make()))}</small>`:""}</span>${ce.map(U=>l("add",U,"",d[U],` data-key="${P.key}" title="Add to the ${c(U).toLowerCase()} wall" aria-label="Add ${P.label} to the ${c(U).toLowerCase()} wall"`,!1,"facebtn")).join("")}</div>`).join(""),g=ce.flatMap(b=>n.walls[b].openings.map((P,U)=>({w:b,o:P,i:U})).sort((P,U)=>P.o.fromLeftIn-U.o.fromLeftIn)),m=(b,P)=>`<div class="fld"><span>${P}</span><div class="seg">${b}</div></div>`,_=(b,P,U)=>{const k=P.kind==="door"&&P.widthIn<40,L=m(`${l("move",b,U,"&laquo;",' data-by="-6" title="6in left"',!1,"s")}${l("move",b,U,"&lsaquo;",' data-by="-1" title="1in left"',!1,"s")}${l("move",b,U,"&rsaquo;",' data-by="1" title="1in right"',!1,"s")}${l("move",b,U,"&raquo;",' data-by="6" title="6in right"',!1,"s")}`,"Move"),B=fi(P)?m([1,2,3,4].map(tt=>l("panes",b,U,String(tt),` data-n="${tt}"`,P.panes===tt,"s")).join(""),"Panes"):"",Y=P.kind==="window"?m(l("open",b,U,"Fixed","",!P.opening,"s")+l("open",b,U,"Opening","",!!P.opening,"s"),"Type"):"",W=k?m(l("hinge",b,U,"Left","",P.hinges==="L","s")+l("hinge",b,U,"Right","",P.hinges!=="L","s"),"Hinged"):"";return`<div class="op-c">${L}${B}${Y}${W}</div>`},f=ln?g.find(b=>b.o.id===We):void 0;$i.hidden=!(f&&be),f&&be&&($i.innerHTML=`<div class="bar-h"><b>${f.o.label??f.o.kind}</b> <span>${c(f.w)}, ${Gi(n,f.o.fromLeftIn)} from the left. Drag to move it.</span>${l("remove",f.w,f.i,"Remove","",!1,"rm")}${l("select",f.w,f.i,"&times;",` data-id="${We}" aria-label="Close"`,!1,"x")}</div>${_(f.w,f.o,f.i)}`);const w=g.length?g.map(({w:b,o:P,i:U})=>{const k=P.id,L=ln&&We===k;return`<div class="placed${L?" sel":""}"><div class="row" data-act="select" data-wall="${b}" data-i="${U}" data-id="${k}">
      <span class="nm">${P.label??P.kind}<br><small style="color:var(--mute);font-weight:500">${Gi(n,P.fromLeftIn)} from the left · ${Gi(n,P.widthIn)} wide</small></span>
      <span class="face">${c(b)}</span>${ln?l("remove",b,U,"Remove","",!1,"rm"):""}</div>${L&&!be?_(b,P,U):""}</div>`}).join(""):'<div class="none">Nothing placed yet.</div>',x=ce.map(b=>{const P=oc(n,b).length,U=He(n)?{front:"high side",back:"low side",left:"",right:""}[b]:"";return`<div class="wrow"><div><b>${c(b)}</b><span>${[U,Hn(n,b)+(dn(n)?"":` (frame ${Lg(n.walls[b].frameLengthIn)})`),P===1?"truss in the middle":P>1?`${P} trusses`:""].filter(Boolean).join(" · ")}</span></div>${l("view",b,"","View",' title="Turn the building to this wall"',!1,"b view")}</div>`}).join(""),v=[...i,...Ph(n)],T=ln&&Ce?Dh(Ce,n):null,A=!!(T&&(T.total||T.lines.length)),E=ui(n)&&u?"":`<details class="acc" ${Rs().has("items")?"open":""} data-sec="items"><summary>Doors &amp; windows</summary><div class="accbody">
      ${ln?`<div class="tip">Pick an item and choose a wall: <b>F</b>ront, <b>B</b>ack, <b>L</b>eft or <b>R</b>ight. Drag a door or window along its wall to move it, or click a placed item below to change it.</div>
      <div class="plbl">Doors</div>${p("door")}
      <div class="plbl">Windows</div>${p("window")}`:""}
      <div class="plbl">Placed items</div>${w}
    </div></details>`;if(Jo.hidden=!u,u){const b={c:be,rec:n,product:Pn,state:ia,open:Rs()},P=bp();Jo.innerHTML=Vb(b,Ce,Sa)+(v.length?`<p class="warn">${v.join("<br>")}</p>`:""),Ti.innerHTML=Zb(b)+E,Ul(),P&&((M=document.querySelector(`aside ${P}`))==null||M.focus({preventScroll:!0}));return}Ul(),Ti.innerHTML=`<div class="spec"><div class="head">${n.job?`Order ${n.job} · `:""}${n.summer?`${n.summer.model} summer house · ${hr(n)}`:`${hr(n)} ${a.toLowerCase()}`} · ${n.cladding??""}</div>
    <div class="sub">${[Mh(n),/^(no|none)$/i.test(n.treatment??"")?"Untreated":n.treatment].filter(Boolean).join(" · ")}</div></div>
    ${ln?`<div class="price${A?" has":""}"><div class="price-h"><span>Your changes</span><b>${T&&T.total?`+£${T.total}`:T!=null&&T.lines.some(b=>/priced by the office/.test(b))?"Office to price":"No extra cost"}</b></div>${T&&T.lines.length?`<ul>${T.lines.map(b=>`<li>${b}</li>`).join("")}</ul>`:""}
      ${l("reset","","","Start again","",!1,"link")}</div>`:""}
    ${dn(n)?`<p class="note">${n.studio.model} garden room · ${Hn(n,"front")} x ${Hn(n,"left")}${(y=n.studio.rooms)!=null&&y.length?` · ${n.studio.rooms.join(" | ")}`:""}${ln?`<br>${Su(n)}`:""}</p>`:""}
    ${n.summer&&ln?`<p class="note">${Su(n)}</p>`:""}
    ${Hi?`<p class="msg">${Hi}</p>`:""}
    ${v.length?`<p class="warn">${v.join("<br>")}</p>`:""}
    ${E}
    ${ln&&dn(n)?`<details class="acc" ${Rs().has("finish")?"open":""} data-sec="finish"><summary>Colours</summary><div class="accbody"><div class="plbl">Fascias</div><div class="seg wide">${Hg.map(b=>l("fascia","","",b,` data-key="${b}"`,Qo(n)===b,"s")).join("")}</div>
      <div class="plbl">UPVC, outside (white inside)</div><div class="seg wide">${Vg.map(b=>l("upvc","","",b,` data-key="${b}"`,ao(n)===b,"s")).join("")}</div></div></details>`:""}
    ${ln&&Op(n)?`<details class="acc" ${Rs().has("finish")?"open":""} data-sec="finish"><summary>Verandah</summary><div class="accbody"><div class="seg wide">${qg.map(b=>l("verandah","","",b?`${b}ft`:"None (18in roof)",` data-n="${b}"`,(n.summer.verandahFt??0)===b,"s")).join("")}</div></div></details>`:""}
    <details class="acc" ${Rs().has("walls")?"open":""} data-sec="walls"><summary>Walls</summary><div class="accbody">${x}
      <p class="note foot">Each wall is seen from outside and measured from its left end. Window heights are indicative.</p></div></details>`}let We=null;const rE=new Set(["items","finish"]),aE=new Set(["size","options"]),lE=new Set(["size","clad","pack","base","items"]),Rs=()=>Kt?lE:be?aE:rE;Ti.addEventListener("toggle",n=>{var e;const t=n.target;(e=t.dataset)!=null&&e.sec&&t.isConnected&&(t.open?Rs().add(t.dataset.sec):Rs().delete(t.dataset.sec))},!0);let cE=1e3;const _u=n=>{if(n.target.closest("select"))return;const t=n.target.closest("[data-c]");if(t){QS(t.dataset.c,t.dataset.v??"");return}const e=n.target.closest("[data-act]");if(!e||!st)return;const{act:i,wall:s,i:o,by:r,n:a,key:l,id:c}=e.dataset,d=s,h=Number(o);if(i==="view"){Ai(d);return}if(i==="select"){We=We===c?null:c,We&&Ai(d),Fe(st,!0);return}if(!(e.classList.contains("on")&&(i==="panes"||i==="open"||i==="hinge"||i==="fascia"||i==="upvc"||i==="verandah"))){if(i==="reset"&&Ce){st=pi(Ce),Hi="",We=null,Fe(st,!0);return}i==="remove"&&n.stopPropagation(),gu(u=>{const p=i==="move"?Ah(u,d,h,Number(r)):i==="panes"?Rh(u,d,h,Number(a)):i==="open"?be?zp(u,d,h,!u.walls[d].openings[h].opening):kp(u,d,h):i==="hinge"?Xg(u,d,h):i==="fascia"?Gg(u,l):i==="upvc"?Wg(u,l):i==="verandah"?Yg(u,Number(a)):i==="remove"?Np(u,d,h):i==="add"?Bp(u,d,l):{ok:!1,why:""};if(p.ok&&i==="add"){const g=u.walls[d].openings[u.walls[d].openings.length-1];g.id=`n${cE++}`,We=g.id}return p}),i==="add"&&We&&Ai(d)}},yg=n=>{var e;const t=n.target;(e=t.dataset)!=null&&e.glass&&sa(i=>y1(i,t.dataset.glass,t.value))};Ti.addEventListener("change",yg);$i.addEventListener("change",yg);Ti.addEventListener("click",_u);Jo.addEventListener("click",_u);$i.addEventListener("click",_u);$i.addEventListener("pointerdown",n=>n.stopPropagation());Ti.addEventListener("change",n=>{const t=n.target;if(Kt&&(t.name==="rlength"||t.name==="rdepth")){const o=Kt,r=Number(t.value),a=o.metres?r/.3048:Math.round(r*2)/2,l=Math.abs(a-Math.round(a))<.02?Math.round(a):Math.round(a*1e3)/1e3,c=t.name==="rlength";setTimeout(()=>{if(Kt!==o)return;const d=ca(cn,o)[c?0:1],h=Math.min(40,Math.max(d,l));if(!(r>0)){Mn("Type a size, like 15."),Fe(st,!0,!0);return}const u=Math.abs(h-l)>.01?`The ${o.model} goes from ${ph({...o,length:ca(cn,o)[0],depth:ca(cn,o)[1]})} up to ${ph({...o,length:40,depth:40})}, so it's been set to fit.`:"";if(Math.abs((c?o.length:o.depth)-h)<.01){Mn(u),Fe(st,!0,!0);return}_h(c?h:o.length,c?o.depth:h,u)});return}if(!be||t.name!=="width"&&t.name!=="depth")return;const e=be,i=Number(t.value),s=e.metres?Math.round(i/.3048):Math.round(i*12)/12;setTimeout(()=>{if(!(s>=3&&s<=40)){Mn(e.metres?"Sizes run from 0.9m to 12m.":"Sizes run from 3ft to 40ft."),st&&Fe(st,!0);return}Math.abs((t.name==="width"?pc(e):mc(e))-s)<.01||((t.name==="width"?Cb:Ib)(e,s),yi(Pi(e)))})});ka.addEventListener("click",n=>{var i;const t=(i=n.target.closest("[data-link]"))==null?void 0:i.dataset.link;if(!t||!st)return;if(t==="again"){if(ks=Cs=!1,Sa=!1,Kt)wo({...Kt,base:!1},!1);else if(be){const{kind:s,model:o,roof:r,clad:a,length:l,gable:c,treatment:d,paint:h,metres:u}=be;Rr({kind:s,model:o,roof:r,clad:a,length:l,gable:c,treatment:d,paint:h,metres:u})}else Rr();Mn("Back to our standard one in this size.");return}if(t==="doors"||t==="roof"){if(t==="doors"){ks=!ks,nE(),wg();return}Cs=!Cs,Fe(st,!0),t==="roof"&&Cs&&ZS();return}const e=ce.find(s=>st.walls[s].openings.some(o=>o.kind==="door"))??"front";Ai(e,!0,t==="front"?0:-.6)});function vu(){const n=Kn.clientWidth,t=Kn.clientHeight;De.setSize(n,t),_c.setSize(n,t),Ge.aspect=n/t,Ge.updateProjectionMatrix(),ld&&(!Mg||Math.abs(n-ld)>60)&&t<400&&st&&Ee&&Ai(ce.find(e=>st.walls[e].openings.some(i=>i.kind==="door"))??"front",!1),ld=n}let ld=0,Mg=!1;en.addEventListener("start",()=>{Mg=!0});new ResizeObserver(vu).observe(Kn);vu();const Sp=new O;De.setAnimationLoop(()=>{if(ri){ri.t=Math.min(1,ri.t+.045);const n=1-Math.pow(1-ri.t,3);Ge.position.lerpVectors(ri.from,ri.to,n),ri.t>=1&&(ri=null)}iE(performance.now()),en.update(),Xe==null||Xe.traverse(n=>{const t=n.userData.normal;t&&(Sp.copy(Ge.position).sub(n.position).normalize(),n.visible=t.dot(Sp)>.15)}),De.render(Jn,Ge),_c.render(Jn,Ge)});const bg=["https://crm.insheds.uk","https://bright-start-crm.lovable.app"],dE=n=>bg.includes(n)||/^https:\/\/[a-z0-9-]+\.lovable\.app$/.test(n)&&n.includes("4406f844");window.addEventListener("message",n=>{if(!dE(n.origin))return;const t=n.data;t&&t.type==="insheds-design-record"&&t.record&&(xh=n.origin,dr(t.record,t.editable===!0||Tr.get("edit")==="1"))});function Sg(n,t=!1){const e=n.get("design")?Rb(n.get("design"),n.get("opts")??""):null;if(e){const r=rg(e),a=t&&!Ar?be:null,l=!!a&&["kind","model","roof","length","gable","verandahFt"].every(c=>r[c]===void 0||r[c]===a[c]);return Rr(r,l),!0}const i=La.find(r=>{var a;return r.toLowerCase()===((a=n.get("studio"))==null?void 0:a.toLowerCase())});if(!i)return!1;cr=Number(n.get("variant"))||0,ua=(n.get("colour")??"").slice(0,30);const s=t&&(Kt==null?void 0:Kt.model)===i&&cn?cn.variants.find(r=>r.id===cr):void 0;if(s){const r=Kt.length===s.length&&Kt.depth===s.depth;return Object.assign(Kt,{length:s.length,depth:s.depth,clad:s.clad,pack:s.pack,...ua?{colour:ua}:{}}),cr=0,xo("",r),!0}const o=n.get("room")?b1(n.get("room")):null;return o?wo(uu({...o,model:i}),!1):wo({model:i,...gg(i)}),!0}if(Ua){document.body.classList.add("viewer"),en.enableZoom=!1,en.enablePan=!1,De.domElement.style.touchAction="pan-y",window.addEventListener("message",t=>{var e;t.source===window.parent&&/^https:\/\/([\w-]+\.)*(insheds\.co\.uk|myshopify\.com|shopifypreview\.com)$/.test(t.origin)&&((e=t.data)==null?void 0:e.type)==="insheds-view"&&typeof t.data.search=="string"&&Sg(new URLSearchParams(t.data.search.slice(0,16e3)),!0)});let n=0;Dl=()=>{clearTimeout(n),n=window.setTimeout(async()=>{Kt&&da==="loading"||window.parent.postMessage({type:"insheds-view-shown",link:await xu()},"*")},60)}}const Ea=Tr,es=Ea.get("demo"),ec={"shiplap 8x6":{treatment:"complete"},"heavy duty 8x6":{clad:"heavy",treatment:"complete"},"super duty 10x8":{clad:"super",length:10,gable:8,treatment:"complete"},kelmarsh:{kind:"summer",model:"Kelmarsh",...jo.Kelmarsh},elkington:{kind:"summer",model:"Elkington",...jo.Elkington},welford:{kind:"summer",model:"Welford",...jo.Welford,paint:"Sage Green"},stamford:{kind:"summer",model:"Stamford",...jo.Stamford},"potting 8x6":{kind:"potting",treatment:"complete"}},So=document.getElementById("picker");So.innerHTML="<span>Test designs</span>"+[...Object.keys(Ko),"potting 8x6"].map(n=>`<button data-job="${n}">${/^example-/.test(n)?n.replace("example-",""):n}</button>`).join("");So.insertAdjacentHTML("beforeend",`<form id="any"><input name="size" placeholder="Any size, e.g. 20 x 10" aria-label="Size, length first" autocomplete="off">
  <select name="kind" aria-label="Type"><option>Shiplap</option><option>Heavy Duty</option><option>Super Duty</option><option>Weatherboard</option>${Object.keys(cs).map(n=>`<option>${n}</option>`).join("")}</select>
  <select name="roof" aria-label="Roof"><option value="apex">Apex</option><option value="pent">Pent</option></select><button>Draw it</button><em></em></form>`);So.querySelector("form").addEventListener("submit",n=>{n.preventDefault();const t=n.target,e=l=>t.elements.namedItem(l).value,i=t.querySelector("em"),s=hd(e("size")),o=e("kind"),r=e("roof");if(!s){i.textContent=`Type a size like 20 x 10 or 8'6" x 6', up to 40ft.`;return}i.textContent="";const a=o in cs?Dp({model:o,lengthFt:s.lengthFeet,widthFt:s.widthFeet,cladding:"Shiplap T&G",roof:r}):Uh({size:e("size"),roof:r,cladding:{Shiplap:"Shiplap T&G","Heavy Duty":"Heavy Duty T&G","Super Duty":"22mm Loglap (Super Duty)"}[o]??o});a&&dr({...a,treatment:"Complete 'golden brown' treatment"},!0)});So.addEventListener("click",n=>{var e;const t=(e=n.target.dataset)==null?void 0:e.job;t&&(history.replaceState(null,"",`?demo=${encodeURIComponent(t)}`),ec[t]?Rr(ec[t]):dr(Ko[t],!0))});So.hidden=!es&&!Ea.has("test");Ea.get("embed")==="1"&&(So.style.display="none",document.body.classList.add("embed"));De.domElement.addEventListener("pointerdown",()=>{ri=null});const nc=(n,t)=>JSON.stringify(n.walls)===JSON.stringify(t.walls);async function xu(){var t,e;const n=Kt?{room:{c:Kt,flipped:$s,...nc(Ce,st)?{}:{openings:Ep(st)},...(e=(t=st.studio)==null?void 0:t.outside)!=null&&e.length?{outside:st.studio.outside}:{}}}:{shed:{c:be,...nc(Ce,st)?{}:{openings:Ep(st)}}};return`${location.origin}/#d=${await hS(n)}`}const Ep=n=>Object.fromEntries(ce.map(t=>[t,n.walls[t].openings]));function hE(n,t){const e=We,i=De.getPixelRatio(),s=[];Xe==null||Xe.traverse(l=>{l.userData.normal&&l.visible&&(s.push(l),l.visible=!1)}),De.setPixelRatio(1),De.setSize(n,t,!1),Ge.aspect=n/t,Ge.updateProjectionMatrix(),Ge.updateMatrixWorld();const o=new Gs().makeEmpty();Xe==null||Xe.traverseVisible(l=>{l.isMesh&&o.expandByObject(l)});let r=0;for(const l of[o.min.x,o.max.x])for(const c of[o.min.y,o.max.y])for(const d of[o.min.z,o.max.z]){const h=new O(l,c,d).project(Ge);r=Math.max(r,Math.abs(h.x),Math.abs(h.y))}Ge.zoom=r>0&&r<.86?Math.min(2,.86/r):1,Ge.updateProjectionMatrix(),De.render(Jn,Ge),Ge.zoom=1;const a=De.domElement.toDataURL("image/jpeg",.92);for(const l of s)l.visible=!0;return We=e,De.setPixelRatio(i),vu(),a}const Ul=NS(document.getElementById("foot"),{design:()=>!st||!Ce||!be||Tr.get("embed")==="1"||Ua?null:Kt?wS(Kt,st,Ce,cn):xS(be,st,Ce,Pn),link:xu,picture:hE,model:()=>(Kt==null?void 0:Kt.model)??null,say:Mn,saving:()=>Eg,saveQuote:async()=>{await(co==null?void 0:co.save())},basket:n=>Kt||!be||!Pn||!Ce||!st?null:IS(Pn,be,Ce,st,n),setId:()=>(Pn==null?void 0:Pn.setId)??""}),cd=FS(location.hash),ml=document.getElementById("quoted");let co=null,Eg=!1;function uE(n,t,e=!1){var i;Eg=t,ml.hidden=!1,ml.innerHTML=`<p></p>${t?`<button type="button"${e?" disabled":""}>Save to my quote</button>`:""}`,ml.querySelector("p").textContent=n,(i=ml.querySelector("button"))==null||i.addEventListener("click",()=>co==null?void 0:co.save()),Ul()}async function Tp(n){const t=zS(n),e=t?await lg(t):null,i=La.find(s=>s.toLowerCase()===(n==null?void 0:n.m));if(i){if(e!=null&&e.room){Ag(e);return}wo(uu({...Fm(n),model:i}),!1),n.fl&&($s=!0,Ce=Bs(Ce),st=Bs(st),Fe(st,!0))}}async function fE(){var s,o;if(!Kt||!st)return null;const n=Kt,t=Pm(n),e=$s?Bs(t):t,i=!nc(st,e)||!!((o=(s=st.studio)==null?void 0:s.outside)!=null&&o.length);return BS(n,Da(cn,n),Bi[n.pack].laminate,$s,i?(await xu()).split("#d=")[1]??null:null)}async function Tg(){const n=/^#d=([\w-]+)$/.exec(location.hash);if(!n)return!1;const t=await lg(n[1]);return t?(Ag(t),!0):(Mn("That design link isn't complete. Ask for it again, or start a new one here."),!1)}function Ag(n){var e;const t=i=>{var r,a;const s=st,o=aS(Ce,i);(a=(r=n.room)==null?void 0:r.outside)!=null&&a.length&&o.studio&&(o.studio.outside=n.room.outside,yr(o));try{return st=o,Fe(st,!1),!nc(o,Ce)}catch{return st=s,Fe(st,!1),!1}};n.room?(wo(n.room.c,!1),n.room.flipped&&($s=!0,Ce=Bs(Ce),st=Bs(st)),vo=t(n.room.openings)||!!((e=n.room.outside)!=null&&e.length),mg=100):n.shed&&(Rr(n.shed.c),zs=t(n.shed.openings))}window.addEventListener("hashchange",()=>{/^#d=/.test(location.hash)&&Tg()});const Os=new QM,Ap=new yt;let Ye=null,hi=0;const Dn=document.createElement("div");Dn.className="readout";Dn.hidden=!0;Kn.append(Dn);function Rg(n){const t=De.domElement.getBoundingClientRect();Ap.set((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1),Os.setFromCamera(Ap,Ge)}function wu(n,t){const e=new O;if(!Os.ray.intersectPlane(t,e)||!Ee)return null;const i=Ee.walls[n];return e.sub(i.o).dot(i.u)}De.domElement.addEventListener("pointerdown",n=>{if(Ua||!ln||!st||!Xe||!Ee||ui(st))return;if(Rg(n),Kt){mE(n);return}const t=Os.intersectObjects(Xe.children,!1).find(l=>l.object.userData.opening);if(!t)return;const{wall:e,idx:i}=t.object.userData.opening,s=Ee.walls[e],o=new Mi().setFromNormalAndCoplanarPoint(s.n,s.o),r=wu(e,o);if(r===null)return;n.stopImmediatePropagation(),en.enabled=!1;const a=st.walls[e].openings[i];Ye={wall:e,idx:i,from:a.fromLeftIn,u0:r,plane:o,to:a.fromLeftIn,trial:st,x:n.clientX,y:n.clientY,live:!1},We=a.id??null,De.domElement.setPointerCapture(n.pointerId),De.domElement.style.cursor="grabbing"},{capture:!0});De.domElement.addEventListener("pointermove",n=>{if(Ua||!st||!Ee||ui(st))return;if(Rg(n),Kt){gE(n);return}if(!Ye){if(ln&&Xe&&n.buttons===0){const l=Os.intersectObjects(Xe.children,!1).some(c=>c.object.userData.opening);De.domElement.style.cursor=l?"grab":""}return}if(!Ye.live&&Math.hypot(n.clientX-Ye.x,n.clientY-Ye.y)<5)return;Ye.live=!0;const t=wu(Ye.wall,Ye.plane);if(t===null)return;const e=dn(st)?10/25.4:.5,i=Ye.from+Math.round((t-Ye.u0)/e)*e,s=pi(st);Ah(s,Ye.wall,Ye.idx,i-Ye.from);const o=s.walls[Ye.wall].openings[Ye.idx],r=s.walls[Ye.wall].frameLengthIn-o.fromLeftIn-o.widthIn;Dn.textContent=`${Gi(s,o.fromLeftIn)} from the left · ${Gi(s,r)} from the right`;const a=Kn.getBoundingClientRect();Dn.hidden=!1,Dn.style.left=`${Math.max(8,Math.min(a.width-Dn.offsetWidth-8,n.clientX-a.left+16))}px`,Dn.style.top=`${Math.max(8,Math.min(a.height-40,n.clientY-a.top+18))}px`,!(Math.abs(o.fromLeftIn-Ye.to)<.01)&&(Ye.to=o.fromLeftIn,Ye.trial=s,hi||(hi=requestAnimationFrame(()=>{hi=0,Ye&&vc(Ye.trial)})))});let Ze=null;const Cg=()=>{var t,e;const n=(t=Os.intersectObjects(Xe.children,!1)[0])==null?void 0:t.object.userData;return n!=null&&n.opening?{wall:n.opening.wall,id:(e=st.walls[n.opening.wall].openings[n.opening.idx])==null?void 0:e.id}:n!=null&&n.outside?n.outside:null};function pE(){let n=null;const t=new O;for(const e of ce){const i=Ee.walls[e];if(Os.ray.direction.dot(i.n)>=0||!Os.ray.intersectPlane(new Mi().setFromNormalAndCoplanarPoint(i.n,i.o),t))continue;const s=t.distanceTo(Os.ray.origin),o=t.sub(i.o).dot(i.u),r=st.walls[e].frameLengthIn;o<-2||o>r+2||t.y<-30||t.y>Ee.ridge+30||(!n||s<n.d)&&(n={wall:e,u:o,d:s})}return n}function mE(n){var a,l;const t=Cg();if(!(t!=null&&t.id))return;const e=bo(st,t.id),i=(l=(a=st.studio)==null?void 0:a.outside)==null?void 0:l.find(c=>c.id===t.id),s=e?e.o.fromLeftIn:i.atIn-Vn[i.kind].widthIn/2,o=new Mi().setFromNormalAndCoplanarPoint(Ee.walls[t.wall].n,Ee.walls[t.wall].o),r=wu(t.wall,o);r!==null&&(n.stopImmediatePropagation(),en.enabled=!1,Ze={id:t.id,wall:t.wall,grip:r-s,left:s,x:n.clientX,y:n.clientY,live:!1,trial:st,fixed:!!(e!=null&&e.o.corner)},De.domElement.setPointerCapture(n.pointerId),De.domElement.style.cursor="grabbing")}function gE(n){var h,u;if(!Ze){Xe&&n.buttons===0&&(De.domElement.style.cursor=Cg()?"grab":"");return}if(!Ze.live&&Math.hypot(n.clientX-Ze.x,n.clientY-Ze.y)<5)return;if(Ze.fixed){Ze.live||Mn("A corner window stays on its corner."),Ze.live=!0;return}Ze.live=!0;const t=pE();if(!t)return;const e=pi(st),i=10/25.4;if(!km(e,Ze.id,t.wall,Math.round((t.u-Ze.grip)/i)*i).ok)return;const o=bo(e,Ze.id),r=(u=(h=e.studio)==null?void 0:h.outside)==null?void 0:u.find(p=>p.id===Ze.id),a=o?o.o.fromLeftIn:r.atIn,l=o?o.o.widthIn:0,c=e.walls[t.wall].frameLengthIn;Dn.textContent=`${wa[t.wall][0].toUpperCase()}${wa[t.wall].slice(1)} · ${Gi(e,a)} from the left · ${Gi(e,c-a-l)} from the right`;const d=Kn.getBoundingClientRect();Dn.hidden=!1,Dn.style.left=`${Math.max(8,Math.min(d.width-Dn.offsetWidth-8,n.clientX-d.left+16))}px`,Dn.style.top=`${Math.max(8,Math.min(d.height-40,n.clientY-d.top+18))}px`,!(t.wall===Ze.wall&&Math.abs(a-Ze.left)<.01)&&(Ze.wall=t.wall,Ze.left=a,Ze.trial=e,hi||(hi=requestAnimationFrame(()=>{hi=0,Ze&&vc(Ze.trial)})))}function _E(){if(!Ze)return;const n=Ze;Ze=null,hi&&(cancelAnimationFrame(hi),hi=0),Dn.hidden=!0,en.enabled=!0,De.domElement.style.cursor="",We=n.id,n.trial!==st&&(st=n.trial,vo=!0),Fe(st,!0)}const Ig=()=>{if(Kt){_E();return}if(!Ye)return;const n=Ye;if(Ye=null,hi&&(cancelAnimationFrame(hi),hi=0),Dn.hidden=!0,en.enabled=!0,De.domElement.style.cursor="",Math.abs(n.to-n.from)<.01){st&&Fe(st,!0);return}gu(t=>Ah(t,n.wall,n.idx,n.to-n.from))};De.domElement.addEventListener("pointerup",Ig);De.domElement.addEventListener("pointercancel",Ig);const Rp=d0(location.hash);if(Rp||/order=/.test(location.hash)){So.style.display="none",document.querySelector(".brand").textContent="Your order",document.title="Your IN Sheds order";const n=document.createElement("div");n.id="order",Ti.before(n);const t=document.createElement("div");t.className="empty",t.textContent="Your 3D design will appear here soon.";let e=null;Pl=()=>e==null?void 0:e(),f0(Rp??"",n,{show(i,s){i?(t.remove(),Xe&&(Xe.visible=!0),dr(i,s)):(document.getElementById("view").append(t),Ti.innerHTML="",Xe&&(Xe.visible=!1))},working:()=>st?kl(st):null,onChange(i){e=i}})}else if(cd){const n=Om(cd.room);La.find(e=>e.toLowerCase()===(n==null?void 0:n.m))?Tp(n):wo({model:"Hartwell",...gg("Hartwell")}),$S(cd,{open:Tp,now:fE,show:uE}).then(e=>{co=e})}else Ea.get("embed")==="1"?dr(Ko[es&&Ko[es]?es:"example-1"],ln):es&&Ko[es]&&!ec[es]?dr(Ko[es],ln):Sg(Ea)||(Rr(ec[es??""]??{}),Tg());$1.then(()=>{for(const n of tc)n.dispose();tc.clear(),J1(),st&&vc(st),window.__ready=!0});if(window.parent!==window)for(const n of bg)window.parent.postMessage({type:"insheds-builder-ready"},n);
