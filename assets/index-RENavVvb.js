(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const qd=n=>!!n.summer,ln=n=>!!n.studio,Dl=n=>/upvc/i.test(n.type??""),Yd=n=>/composite/i.test(n.cladding??""),$o=n=>{var t;return((t=n.studio)==null?void 0:t.fascia)??(Yd(n)?"Anthracite":"Match cladding")},Ks=n=>{var t;return((t=n.studio)==null?void 0:t.upvc)??"Anthracite"},jd=n=>n.covering||(n.studio?"EPDM rubber":/super/i.test(n.cladding??"")&&!n.summer?"Black 40kg felt":"Green mineral felt"),qf=n=>ln(n)&&n.studio.units!=="ft",se=["front","back","left","right"],Fe=n=>n.roof==="pent"||n.roof==="reverse pent";function Kd(n){var i;const t=[],e=n;if(!e||typeof e!="object")return["not a design record"];["apex","reverse apex","pent","reverse pent"].includes(e.roof)||t.push(`unknown roof "${e.roof}"`);for(const s of se){const o=(i=e.walls)==null?void 0:i[s];if(!o){t.push(`missing ${s} wall`);continue}const r=[...o.openings??[]].sort((a,l)=>a.fromLeftIn-l.fromLeftIn);r.forEach((a,l)=>{(a.fromLeftIn<0||a.fromLeftIn+a.widthIn>o.frameLengthIn+.01)&&t.push(`${s}: ${a.label??a.kind} runs off the wall`),l&&r[l-1].fromLeftIn+r[l-1].widthIn>a.fromLeftIn+.01&&t.push(`${s}: openings overlap`)})}return t}const $m=n=>{const t=Math.floor(n/12+1e-9),e=Math.round((n-t*12)*2)/2;return e?`${t}ft ${e}in`:`${t}ft`};function Yf(n,t){const e=n.walls[t].frameLengthIn,s=(Fe(n)?t==="front"||t==="back":t==="left"||t==="right")&&!n.summer&&/super|22mm/i.test(n.cladding??"")&&e>117;if(ln(n)||!(e>142||s))return null;const o=(e-3)/2;return[[0,o],[e-o,e]]}const ja={w:100/25.4,d:12/25.4};function Gm(n,t){if(!Yf(n,t))return[];const i=n.walls[t].frameLengthIn,s=i/2,o=ja.w/2,r=n.walls[t].openings,a=r.find(c=>c.kind==="door"&&c.fromLeftIn<s&&c.fromLeftIn+c.widthIn>s);return(a?a.fromLeftIn>85?[81.5,i-81.5]:[a.fromLeftIn-3,a.fromLeftIn+a.widthIn+3]:[s]).filter(c=>c>o+6&&c<i-o-6&&!r.some(d=>d.fromLeftIn<c+o&&d.fromLeftIn+d.widthIn>c-o))}const Dr=n=>Math.round((n+2)/12);function kc(n,t){const e=Fe(n)?t==="front"||t==="back":t==="left"||t==="right",i=(n.walls[t].frameLengthIn+(e?5:2))/12,s=Math.round(i);return Math.abs(i-s)<.3?s:Math.round(i*12)/12}const jf=n=>`${(n*.3048).toFixed(2).replace(/0$/,"")}m`,Hr=n=>{const t=Math.floor(n+1e-6),e=Math.round((n-t)*12);return e?`${t}ft ${e}in`:`${t}ft`},pi=(n,t)=>{var i;const e=n.walls[t].frameLengthIn;return qf(n)?`${(e*.0254).toFixed(e*.0254<10?2:1).replace(/0$/,"")}m`:ln(n)?Hr(((i=n.studio.soldFt)==null?void 0:i[t==="front"||t==="back"?0:1])??Dr(e)):(n.metres?jf:Hr)(kc(n,t))},qr=n=>{var s;if((s=n.studio)!=null&&s.soldFt)return`${pi(n,"front")} x ${pi(n,"left")}`;if(ln(n))return qf(n)?`${pi(n,"front")} x ${pi(n,"left")}`:`${Hr(Math.max(Dr(n.walls.front.frameLengthIn),Dr(n.walls.left.frameLengthIn)))} x ${Hr(Math.min(Dr(n.walls.front.frameLengthIn),Dr(n.walls.left.frameLengthIn)))}`;const t=kc(n,"front"),e=kc(n,"left"),i=n.metres?jf:Hr;return n.summer?Fe(n)?`${i(t)} x ${i(e)}`:`${i(e)} x ${i(t)}`:`${i(Math.max(t,e))} x ${i(Math.min(t,e))}`},Di=(n,t)=>ln(n)?`${Math.round(t*25.4)}mm`:`${Math.round(t*10)/10}in`;function Kf(n,t,e){if(e&&n/2<8&&t<9)return 0;const i=(e?n/2:n)*t;return i>99?2:i>59?1:0}const Jo=1/25.4,Zs=n=>Math.round(n*100)/100,os=1.5,Qi={Kelmarsh:{label:"Kelmarsh",door:"d_kelmarsh",doorLabel:"Kelmarsh double doors",win:"w_kelmarsh",winLabel:"Kelmarsh window",perSide:1,sides:!0,frontOpens:!1,sideOpens:!0},Elkington:{label:"Elkington",door:"d_elkington",doorLabel:"Elkington double doors",win:"w_elkington",winLabel:"Elkington window",perSide:1,sides:!0,frontOpens:!0,sideOpens:!0},Welford:{label:"Welford",door:"d_welford",doorLabel:"Welford double doors",win:"w_welford",winLabel:"Welford window",perSide:2,sides:!0,frontOpens:!0,sideOpens:!0,group:!0,pent:!0},Stamford:{label:"Stamford",door:"d_stamford",doorLabel:"Stamford door",win:"w_stamford",winLabel:"Stamford window",perSide:1,sides:!1,frontOpens:!1,sideOpens:!1},Dodd:{label:"Dodd",door:"d_dodd",doorLabel:"Dodd double doors",win:"w_dodd",winLabel:"Dodd window",perSide:1,sides:!0,frontOpens:!1,sideOpens:!0,sideMid:!0}},ur={d_kelmarsh:{w:1100,h:1780,sill:0},d_elkington:{w:1100,h:1780,sill:0},d_welford:{w:1100,h:1780,sill:0},d_dodd:{w:1100,h:1780,sill:0},d_stamford:{w:760,h:1780,sill:0},w_kelmarsh:{w:507,h:1040,sill:700},w_elkington:{w:483,h:1321,sill:457},w_welford:{w:483,h:1321,sill:457},w_stamford:{w:468,h:684,sill:1056},w_dodd:{w:507,h:725,sill:1015}};function Oc(n,t){const e=(n.type??"").replace(/_(f|o)$/,"");return!t.summer||!ur[e]?null:t.summer.model==="Elkington"?e.replace("_welford","_elkington"):e}function Vm(n){var i;if(n.summer||n.studio||!n.walls)return n;const t=(i=Object.values(n.walls).flatMap(s=>(s==null?void 0:s.openings)??[]).find(s=>s.kind==="door"&&ur[s.type??""]))==null?void 0:i.type;if(!t)return n;const e=Object.keys(Qi).find(s=>Qi[s].door===t);return n.summer={model:e==="Welford"&&!/pent/.test(n.roof)?"Elkington":e},n}const Wm=n=>ur[n].sill*Jo,Xm=n=>{var t;return Math.max(18.5,(t=n.summer)!=null&&t.verandahFt?n.summer.verandahFt*12+2.5:0)},Zf=n=>{const t=Qi[n],e=ur[t.door];return{kind:"door",type:t.door,label:t.doorLabel,widthIn:Zs(e.w*Jo),heightIn:Zs(e.h*Jo),fromLeftIn:0,hinges:"R"}},hl=(n,t)=>{const e=Qi[n],i=ur[e.win];return{kind:"window",type:e.win,label:e.winLabel+(t?", opening":""),widthIn:Zs(i.w*Jo),heightIn:Zs(i.h*Jo),fromLeftIn:0,opening:t,hinges:"R"}},qm={4:44,5:56,6:68,7:80,8:91,9:103,10:116,11:127,12:139,13:151,14:163,15:175},Ym={3:35,4:47,5:59,6:70,7:82,8:94,9:106,10:118},Zd=n=>qm[n]??Math.round((n*12-5)*10)/10,Jd=n=>Ym[n]??Math.round((n*12-2)*10)/10;function Jf(n){const t=Qi[n.model],e=n.roof?n.roof==="pent":!!t.pent,i=Zd(n.lengthFt),s=Jd(n.widthFt),o=e?i:s,r=e?s:i,a=Zf(n.model);a.fromLeftIn=Zs((o-a.widthIn)/2);const l=[],c=ur[t.win].w*Jo;for(let u=0;u<t.perSide;u++)for(const f of[-1,1]){const m=hl(n.model,t.frontOpens),_=t.group?a.fromLeftIn-(u+1)*(c+os):os+u*(c+os);_<os-.01||_+c+os>a.fromLeftIn+.01||(m.fromLeftIn=Zs(f<0?_:o-_-c),l.push(m))}const d=[...l,a].sort((u,f)=>u.fromLeftIn-f.fromLeftIn),h=u=>{if(!t.sides||r<c+2*os)return[];const f=hl(n.model,t.sideOpens);return f.fromLeftIn=Zs(t.sideMid?(r-c)/2:u==="left"?r-os-c:os),[f]};return{roof:e?"pent":"apex",cladding:n.cladding,eavesMm:1880,ridgeMm:2184,summer:{model:n.model,...n.verandahFt?{verandahFt:n.verandahFt}:{}},walls:{front:{frameLengthIn:o,openings:d},back:{frameLengthIn:o,openings:[]},left:{frameLengthIn:r,openings:h("left")},right:{frameLengthIn:r,openings:h("right")}}}}const Ei=1/25.4,Cn={1:507*Ei,2:980*Ei,3:1450*Ei,4:1922*Ei},jm={1:63,2:74,3:84,4:105},qi={shiplapWindow:27,opening:32,door:42,doubleDoor:69,superDutyDoor:126,superDutyDoubleDoor:252},kt=1.5,Vh=3,pn=n=>Math.round(n*100)/100,da=n=>/heavy|super/i.test(n.cladding??""),ri=n=>n.kind==="window"&&(n.panes!==void 0||/joinery/.test(n.type??""));function ai(n){return JSON.parse(JSON.stringify(n))}function Km(n){return Fe(n)?["front","back"]:["left","right"]}function Ul(n){if(ln(n))return 0;const[t,e]=Fe(n)?[n.walls.front.frameLengthIn,n.walls.left.frameLengthIn]:[n.walls.left.frameLengthIn,n.walls.front.frameLengthIn],i=!!ao(n,Fe(n)?"front":"left"),s=Kf(Math.round((t+5)/12*4)/4,Math.round((e+2)/12*4)/4,i);return i?s*2:s}function Nl(n,t){const e=Ul(n);if(!Km(n).includes(t)||!e)return[];const i=n.walls[t].frameLengthIn,s=ao(n,t),o=e/2;return(s?s.flatMap(([a,l])=>Array.from({length:o},(c,d)=>a+(l-a)*(d+1)/(o+1))):Array.from({length:e},(a,l)=>i*(l+1)/(e+1))).map(a=>[a-Vh/2,a+Vh/2])}function Zm(n){return n.map((t,e)=>({o:t,i:e})).sort((t,e)=>t.o.fromLeftIn-e.o.fromLeftIn)}function ao(n,t){return qd(n)?null:Yf(n,t)}function Qf(n,t,e){const i=ao(n,t);return i?e.fromLeftIn+e.widthIn/2<(i[0][1]+i[1][0])/2?i[0]:i[1]:[0,n.walls[t].frameLengthIn]}function Qo(n,t,e){const[i,s]=Qf(n,t,e);return s-i<88?3:4}function kl(n,t,e){const i=n.walls[t],s=i.openings[e],[o,r]=Qf(n,t,s);let a=o+kt,l=r-kt;for(const[c,d]of i.openings.entries())c!==e&&(d.fromLeftIn+d.widthIn<=s.fromLeftIn+.01?a=Math.max(a,d.fromLeftIn+d.widthIn+kt):d.fromLeftIn>=s.fromLeftIn+s.widthIn-.01&&(l=Math.min(l,d.fromLeftIn-kt)));return[a,l]}const qe=n=>({ok:!1,why:n}),en={ok:!0};function Qd(n,t,e,i){const s=n.walls[t].openings[e],[o,r]=kl(n,t,e),a=Math.min(Math.max(s.fromLeftIn+i,o),r-s.widthIn);return Math.abs(a-s.fromLeftIn)<.01?qe(i<0?"It can't go further left.":"It can't go further right."):(s.fromLeftIn=pn(a),en)}function th(n,t,e,i){const s=n.walls[t].openings[e];if(!ri(s))return qe("Only heavy duty windows have panes.");if(!Cn[i])return qe("A window has 1 to 4 panes.");if(i>Qo(n,t,s))return qe(`This part of the wall takes a window of up to ${Qo(n,t,s)} panes.`);const o=Cn[i],[r,a]=kl(n,t,e);if(a-r<o-.01)return qe(`A ${i}-pane window needs ${Math.round(o)}in and there's only ${Math.floor(a-r)}in here.`);let l=s.fromLeftIn;return l+o>a&&(l=a-o),l<r&&(l=r),Object.assign(s,{fromLeftIn:pn(l),widthIn:pn(o),panes:i,type:`joinery_window_${i}_pane`,label:`${i}-pane window`}),en}function tp(n,t,e){var s;const i=n.walls[t].openings[e];if(i.kind!=="window")return qe("Only windows open.");if(n.summer)return i.opening=!i.opening,i.label=Qi[n.summer.model].winLabel+(i.opening?", opening":""),en;if(Dl(i))return i.casement||i.topHung?qe("This window always opens."):(i.opening=!i.opening,i.opening?((s=n.studio)==null?void 0:s.model)!=="Foxton"&&(i.transomIn=pn(1300*Ei)):delete i.transomIn,i.label=i.opening?"UPVC window":"UPVC window, fixed",en);if(/^w_pot/.test(i.type??""))return i.opening=!i.opening,i.type=i.opening?"w_pot_o":"w_pot_f",en;if(!ri(i)){const o=Cn[1],[r,a]=kl(n,t,e);if(a-r<o-.01)return qe(`An opening window needs ${Math.round(o)}in and there's only ${Math.floor(a-r)}in here.`);let l=i.fromLeftIn;return l+o>a&&(l=a-o),l<r&&(l=r),Object.assign(i,{fromLeftIn:pn(l),widthIn:pn(o),panes:1,type:"joinery_window_1_pane",label:"1-pane window",opening:!0}),en}return i.opening=!i.opening,en}const Jm=["Match cladding","Anthracite","White","Black"];function Qm(n,t){return n.studio?(n.studio.fascia=t,en):qe("Shed fascias are made from the cladding.")}const tg=["Anthracite","White","Black"];function eg(n,t){return n.studio?(n.studio.upvc=t,en):qe("Only garden rooms have UPVC doors and windows.")}function ng(n,t,e){const i=n.walls[t].openings[e];return i.kind==="window"?qe("Our windows are hung from the top."):(i.hinges=i.hinges==="L"?"R":"L",en)}function ep(n,t,e){const i=se.reduce((s,o)=>s+n.walls[o].openings.filter(r=>r.kind==="door").length,0);return n.walls[t].openings[e].kind==="door"&&i===1?qe("A building needs at least one door."):(n.walls[t].openings.splice(e,1),en)}function Wh(n,t,e,i){const s=n.walls[t],o=Zm(s.openings).map(({o:l})=>[l.fromLeftIn-kt,l.fromLeftIn+l.widthIn+kt]);if(i&&Ul(n)===1)for(const l of Nl(n,t))o.push([l[0]-kt,l[1]+kt]);const r=ao(n,t);r&&o.push([r[0][1]-kt,r[1][0]+kt]),o.sort((l,c)=>l[0]-c[0]);let a=kt;for(const[l,c]of o){if(a+e<=l+.01)return pn(a);a=Math.max(a,c)}return a+e<=s.frameLengthIn-kt+.01?pn(a):null}const ig=[0,2,3,4],np=n=>{var t,e,i;return((t=n.summer)==null?void 0:t.model)==="Kelmarsh"||((e=n.summer)==null?void 0:e.model)==="Welford"||((i=n.summer)==null?void 0:i.model)==="Elkington"};function sg(n,t){return!n.summer||!np(n)?qe("This building doesn't come with a verandah."):(t?n.summer.verandahFt=t:delete n.summer.verandahFt,en)}const Ur=18.8,ip=n=>({kind:"window",type:n?"w_pot_o":"w_pot_f",label:"Potting window",widthIn:Ur,heightIn:41.3,fromLeftIn:0,opening:n,hinges:"R"});function eh(n){if(n.summer){const o=n.summer.model,r=Qi[o];return[{key:r.door,kind:"door",label:r.doorLabel,make:()=>Zf(o)},{key:`${r.win}_f`,kind:"window",label:`${r.winLabel}, fixed`,make:()=>hl(o,!1)},{key:`${r.win}_o`,kind:"window",label:`${r.winLabel}, opening`,make:()=>hl(o,!0)}]}if(ln(n)){const o=pn(1930*Ei),r=(l,c,d)=>()=>({kind:"window",type:"upvc_window",label:`UPVC window${c?"":", fixed"}`,widthIn:pn(l*Ei),heightIn:o,fromLeftIn:0,opening:c,hinges:"R",...d?{transomIn:pn(d*Ei)}:{}}),a=n.studio.model==="Foxton";return[{key:"upvc_dbl",kind:"door",label:"UPVC double doors (1500mm)",make:()=>({kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:pn(1500*Ei),heightIn:o,fromLeftIn:0,hinges:"R"})},{key:"sd_dbl",kind:"door",label:"Super Duty double doors",make:()=>({kind:"door",type:"sd_dbl",label:"Super Duty double doors",widthIn:pn(1500*Ei),heightIn:o,fromLeftIn:0,hinges:"R"})},...a?[{key:"upvc_win",kind:"window",label:"UPVC window, top opening (600mm)",make:r(600,!0)}]:[{key:"upvc_fix10",kind:"window",label:"UPVC window, fixed (1000mm)",make:r(1e3,!1)},{key:"upvc_top10",kind:"window",label:"UPVC window, top opening (1000mm)",make:r(1e3,!0,1300)}]]}const t=da(n),e=(o,r,a)=>()=>({kind:"door",type:o,label:r,widthIn:a,heightIn:68.5,fromLeftIn:0,hinges:"R"}),i=(o,r)=>()=>({kind:"window",type:`joinery_window_${o}_pane`,label:`${o}-pane window`,widthIn:pn(Cn[o]),heightIn:25.98,fromLeftIn:0,panes:o,opening:r,hinges:"R"}),s=/super|22mm/i.test(n.cladding??"")?[{key:"d_sd_dbl",kind:"door",label:"Super Duty double doors (60in)",make:e("d_sd_dbl","Super Duty Double Door",60.5)},{key:"d_sd",kind:"door",label:"Super Duty single door (30in)",make:e("d_sd","Super Duty Door",30)}]:[{key:"d_std",kind:"door",label:"Single door",make:e("d_std","Standard Shed Door",25.98)},{key:"d_std30",kind:"door",label:"Wide single door (30in)",make:e("d_std30","Standard Shed Door (30in)",30)},{key:"d_std_dbl",kind:"door",label:"Double doors",make:e("d_std_dbl","Double Shed Door",53.5)}];if(n.potting)for(const o of[!1,!0])s.push({key:o?"w_pot_o":"w_pot_f",kind:"window",label:`Potting window, ${o?"opening":"fixed"}`,make:()=>ip(o)});else if(t)for(const o of[1,2,3,4])s.push({key:`w${o}`,kind:"window",label:`${o}-pane window`,make:i(o,!1)});else s.push({key:"w_std",kind:"window",label:"Window",make:()=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:0,opening:!1,hinges:"R"})}),s.push({key:"w_open",kind:"window",label:"Opening window",make:i(1,!0)});return s}function sp(n,t,e){const i=eh(n).find(o=>o.key===e);if(!i)return qe("That item isn't available on this building.");const s=i.make();if(s.kind==="window"&&ri(s)&&(s.panes??1)>1){const o=Wh(n,t,s.widthIn,!1);if(o===null)return qe(`There's no room for a ${s.panes}-pane window on this wall.`);if(s.fromLeftIn=o,s.panes>Qo(n,t,s))return qe(`This part of the wall takes a window of up to ${Qo(n,t,s)} panes.`)}else{const o=Wh(n,t,s.widthIn,s.kind==="window"&&!ri(s)&&!n.summer);if(o===null)return qe(`There's no room for ${s.kind==="door"?"a door":"another window"} on this wall.`);s.fromLeftIn=o}if(s.kind==="door"&&!n.summer){const o=n.walls[t].frameLengthIn,r=pn(o-kt-s.widthIn),a=n.walls[t].openings.some(d=>d.fromLeftIn<r+s.widthIn+kt&&d.fromLeftIn+d.widthIn+kt>r),l=ao(n,t),c=l&&r<l[0][1]&&r+s.widthIn>l[1][0];!a&&!c&&(s.fromLeftIn=r)}return s.added=!0,n.walls[t].openings.push(s),en}const ts=(n,t)=>n.walls[t].openings.filter(e=>e.kind==="window").sort((e,i)=>e.fromLeftIn-i.fromLeftIn);function nh(n,t,e){const i=n.walls[t],s=i.frameLengthIn,o=ts(n,t),r=ao(n,t),a=kt/2;if(!o.length)return qe("There are no windows on this wall.");const l=i.openings.filter(m=>m.kind!=="window").map(m=>[m.fromLeftIn-kt,m.fromLeftIn+m.widthIn+kt]);if(!n.summer&&Ul(n)===1&&!o.every(ri))for(const[m,_]of Nl(n,t))l.push([m-a,_+a]);r&&l.push([r[0][1]-kt,r[1][0]+kt]),l.sort((m,_)=>m[0]-_[0]);const c=[];let d=kt;for(const[m,_]of l)m-d>1&&c.push([d,m]),d=Math.max(d,_);s-kt-d>1&&c.push([d,s-kt]);const h=m=>m.reduce((_,g)=>_+g.widthIn,0)+(m.length-1)*kt,u=(m,_,g)=>{const p=[],y=g?[...m].reverse():m,x=g?[..._].reverse():_;let v=0;for(const[R,A]of x){let T=g?A:R;for(;v<y.length&&(g?T-y[v].widthIn>=R-.01:T+y[v].widthIn<=A+.01);)p.push(g?T-y[v].widthIn:T),T+=(g?-1:1)*(y[v].widthIn+kt),v++}return v<y.length?null:g?p.reverse():p};let f=null;if(e!=="middle")f=u(o,c,e==="right");else{const m=s/2,_=h(o),g=c.find(([y,x])=>y<=m-_/2+.01&&x>=m+_/2-.01),p=l.find(([y,x])=>y<m&&x>m);if(g)f=u(o,[[m-_/2,m+_/2]],!1);else if(p){const y=c.filter(v=>v[1]<=p[0]+.01),x=c.filter(v=>v[0]>=p[1]-.01);for(const v of[Math.ceil(o.length/2),Math.floor(o.length/2),...o.map((R,A)=>A),o.length]){const R=v?u(o.slice(0,v),y,!0):[],A=v<o.length?u(o.slice(v),x,!1):[];if(R&&A){f=[...R,...A];break}}}if(!f){const y=c.filter(([x,v])=>v-x>=_-.01).map(([x,v])=>Math.min(Math.max(m-_/2,x),v-_)).sort((x,v)=>Math.abs(x+_/2-m)-Math.abs(v+_/2-m));f=y.length?u(o,[[y[0],y[0]+_+.01]],!1):u(o,c,!1)}}return f?(o.every((m,_)=>Math.abs(m.fromLeftIn-f[_])<.02)||o.forEach((m,_)=>{m.fromLeftIn=pn(f[_])}),en):qe("They won't all fit there. Take one off first.")}const og=n=>se.reduce((t,e)=>t+ts(n,e).reduce((i,s)=>i+(ri(s)?s.panes??1:1),0),0),rg=n=>se.reduce((t,e)=>t+ts(n,e).filter(i=>i.opening).length,0),ih=n=>[...se].sort((t,e)=>ts(n,e).length-ts(n,t).length);function ag(n){const t=ih(n);if(da(n)&&!n.summer&&!n.potting){for(const i of t)for(const s of ts(n,i))if(th(n,i,n.walls[i].openings.indexOf(s),(s.panes??1)+1).ok)return en}const e=eh(n).find(i=>i.kind==="window").key;for(const i of t)if(sp(n,i,e).ok)return en;return qe("There's no room left for another window.")}function lg(n){const t=ih(n)[0],e=ts(n,t).pop();if(!e)return qe("There are no windows to take off.");const i=n.walls[t].openings.indexOf(e);return ri(e)&&da(n)&&(e.panes??1)>1?th(n,t,i,(e.panes??1)-1):ep(n,t,i)}function op(n,t,e,i){const s=n.walls[t].openings[e];if(!!s.opening===i)return en;if(i||da(n)||n.summer||n.studio||!ri(s))return tp(n,t,e);const o=s.fromLeftIn+s.widthIn/2;return delete s.panes,Object.assign(s,{type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:pn(o-8.76),opening:!1}),en}function cg(n,t){let e=t>0?"They all open already.":"None of them open.";for(const i of ih(n))for(const s of t>0?ts(n,i):ts(n,i).reverse()){if(!!s.opening==t>0)continue;const o=op(n,i,n.walls[i].openings.indexOf(s),t>0);if(o.ok)return o;e=o.why}return qe(e)}function dg(n,t){for(const e of se){const i=n.walls[e].openings.findIndex(h=>h.kind==="door");if(i<0)continue;const s=n.walls[e].openings[i],o=n.walls[e].frameLengthIn,[r,a]=kl(n,e,i),l=s.fromLeftIn+s.widthIn/2;if(a-r<t.widthIn-.01)return qe(`That door needs ${Math.round(t.widthIn)}in and there's only ${Math.floor(a-r)}in here. Move or take off a window first.`);const c=o-s.fromLeftIn-s.widthIn<3,d=c?o-kt-t.widthIn:s.fromLeftIn<3?kt:l-t.widthIn/2;return Object.assign(s,t,{fromLeftIn:pn(Math.min(Math.max(d,r),a-t.widthIn))}),en}return qe("There's no door to change.")}function sh(n){const t=[];for(const e of se){const i=ao(n,e);for(const s of n.walls[e].openings)i&&s.fromLeftIn<i[0][1]&&s.fromLeftIn+s.widthIn>i[1][0]&&t.push(`${e}: the ${s.label??s.kind} crosses the join in the middle of the wall.`),ri(s)&&(s.panes??1)>Qo(n,e,s)&&t.push(`${e}: a ${s.panes}-pane window is too wide for this part of the wall; ${Qo(n,e,s)} panes is the most.`)}if(!n.summer)for(const e of se)for(const i of n.walls[e].openings)i.kind==="window"&&!ri(i)&&Ul(n)===1&&Nl(n,e).some(s=>i.fromLeftIn<s[1]&&i.fromLeftIn+i.widthIn>s[0])&&t.push(`${e}: ${i.label??"window"} sits where the truss goes. Move it to one side.`);return t}function Xh(n){return ln(n)?"Garden room changes are priced by the office once you've saved them.":qd(n)?"Summer house changes are priced by the office once you've saved them.":null}function hg(n){const t=n.type??"";return/sd_dbl/.test(t)?qi.superDutyDoubleDoor:/sd/.test(t)?qi.superDutyDoor:/dbl/.test(t)?qi.doubleDoor:/std30|stable/.test(t)?qi.door+35:qi.door}function ug(n){return ri(n)?jm[n.panes??1]+(n.opening?qi.opening:0):qi.shiplapWindow+(n.opening?qi.opening:0)}const Ka=n=>n.kind==="door"?hg(n):ug(n),xr={summerWindow:79,summerSingle:242,summerDouble:305,potting:90,pottingOpen:120};function rp(n,t,e=!0){return n.summer?t.kind==="door"?t.widthIn<36?xr.summerSingle:xr.summerDouble:xr.summerWindow+(t.opening&&e?qi.opening:0):/^w_pot/.test(t.type??"")?t.opening?xr.pottingOpen:xr.potting:Ka(t)}function fg(n,t,e){const i=u=>se.flatMap(f=>u.walls[f].openings),s=i(n),o=i(t),r=u=>s.find(f=>f.id===u.id),a=u=>rp(t,u,e),l=s.filter(u=>!o.some(f=>f.id===u.id)).sort((u,f)=>a(f)-a(u)),c=[],d=(u,f)=>{if(f<=0)return;const m=c.find(_=>_.label===u&&_.price/_.n===f);m?(m.n++,m.price+=f):c.push({label:u,price:f,n:1})},h=u=>`${u.label??u.kind}${u.opening&&!/opening/i.test(u.label??"")?", opening":""}`;for(const u of[...o].sort((f,m)=>a(m)-a(f))){let f=r(u);if(!f){const m=l.findIndex(_=>_.kind===u.kind);m>=0&&(f=l.splice(m,1)[0])}d(f?`${h(u)} instead of ${h(f).toLowerCase()}`:`Extra ${h(u).toLowerCase()}`,a(u)-(f?a(f):0))}return c.map(u=>({label:u.n>1?`${u.label}, ${u.n} of them`:u.label,price:u.price}))}function oh(n,t,e){var o,r;const i=[];let s=0;if(e){const a=fg(n,t,e.openers);return{total:a.reduce((l,c)=>l+c.price,0),lines:i,priced:a}}if(ln(t)||qd(t)){const a=((o=t.summer)==null?void 0:o.verandahFt)??0;a!==(((r=n.summer)==null?void 0:r.verandahFt)??0)&&i.push(a?`${a}ft verandah, priced by the office`:"No verandah"),$o(t)!==$o(n)&&i.push(`Fascias: ${$o(t).toLowerCase()}`),Ks(t)!==Ks(n)&&i.push(`UPVC: ${Ks(t).toLowerCase()} outside`);for(const l of se){const c=n.walls[l].openings;for(const d of t.walls[l].openings)c.some(h=>h.id===d.id)||i.push(`${l}: added ${d.label??d.kind}, priced by the office`);if(t.summer)for(const d of t.walls[l].openings){const h=c.find(u=>u.id===d.id);h&&!!d.opening!=!!h.opening&&d.opening&&i.push(`${l}: window made to open, priced by the office`)}}return{total:0,lines:i}}for(const a of se){const l=n.walls[a].openings;for(const c of t.walls[a].openings){const d=c.id,h=d!==void 0?l.find(f=>f.id===d):void 0,u=h?Math.max(0,Ka(c)-Ka(h)):Ka(c);u>0&&(s+=u,i.push(`${a}: ${h?"changed":"added"} ${c.label??c.kind}, £${u}`))}}return{total:s,lines:i}}function ap(n){let t=0;for(const e of se)for(const i of n.walls[e].openings)i.id??(i.id=`o${t++}`);return n}function lp(n){const t=ai(n);for(const e of se)for(const i of t.walls[e].openings)delete i.id,delete i.added;return t}const qh=(n,t=1)=>t<=0?[]:Array.from({length:t},(e,i)=>-n/2+n*(i+1)/(t+1)),Ve=1.5;function pg(n,t){const e=JSON.parse(JSON.stringify(n)),i=[],{isPent:s}=t;if(s&&e.walls.front)for(const o of e.walls.front.openings.filter(r=>r.kind==="door")){const r=e.walls.front.frameLengthIn,a=r-o.fromLeftIn-o.widthIn;a>2&&a<12&&(o.fromLeftIn=r-Ve-o.widthIn,i.push("front: door moved hard right"))}if(s&&Math.floor(t.lengthFeet)===6&&e.walls.front){const o=e.walls.front,r=o.openings.filter(a=>a.kind==="window");r.length>1&&(o.openings=o.openings.filter(a=>a.kind!=="window"||a===r[0]),i.push("front: 6ft pent front, one window"))}for(const[o,r]of Object.entries(e.walls)){const a=r.frameLengthIn,l=r.openings;if(a>142||!l.length)continue;const c=l.find(m=>m.kind==="door");if(c){const _=(s?["front","back"]:["left","right"]).includes(o)&&Number(t.truss)===1?qh(a,Number(t.truss)).map(x=>[x+a/2-Ve,x+a/2+Ve]):[],g=l.filter(x=>x.kind==="window"&&x.fromLeftIn<c.fromLeftIn).sort((x,v)=>x.fromLeftIn-v.fromLeftIn);let p=Ve,y=!1;for(const x of g){for(const[v,R]of _)p-Ve/2<R-.05&&p+x.widthIn+Ve/2>v+.05&&(p=R+Ve/2);Math.abs(x.fromLeftIn-p)>.05&&(y=!0),x.fromLeftIn=p,p+=x.widthIn+Ve}y&&i.push(`${o}: windows hard left`);continue}const d=[...l].sort((m,_)=>m.fromLeftIn-_.fromLeftIn);if(!d.every((m,_)=>!_||m.fromLeftIn-(d[_-1].fromLeftIn+d[_-1].widthIn)<=3.1))continue;const h=d[0].fromLeftIn,u=d[d.length-1].fromLeftIn+d[d.length-1].widthIn-h,f=[Ve,(a-u)/2,a-Ve-u].sort((m,_)=>Math.abs(m-h)-Math.abs(_-h))[0];if(Math.abs(f-h)>.05){for(const m of d)m.fromLeftIn+=f-h;i.push(`${o}: windows ${f===Ve?"hard left":Math.abs(f-(a-Ve-u))<.01?"hard right":"centred"}`)}}if(Number(t.truss)===1)for(const o of s?["front","back"]:["left","right"]){const r=e.walls[o];if(!r)continue;const a=r.frameLengthIn;if(a>142)continue;const l=qh(a,Number(t.truss)).flatMap(h=>[h+a/2-Ve,h+a/2+Ve]),c=[...r.openings].sort((h,u)=>h.fromLeftIn-u.fromLeftIn),d=[];for(const h of c){const u=d[d.length-1],f=u==null?void 0:u[u.length-1];h.kind==="window"&&(f==null?void 0:f.kind)==="window"&&h.fromLeftIn-(f.fromLeftIn+f.widthIn)<=3.1?u.push(h):d.push([h])}for(const h of d){if(h[0].kind!=="window")continue;const u=h[0].fromLeftIn,f=h[h.length-1].fromLeftIn+h[h.length-1].widthIn;if(!l.some(p=>p>u-Ve/2-4&&p<f+Ve/2+4&&Math.abs(p-(u-Ve/2))>.05&&Math.abs(p-(f+Ve/2))>.05))continue;const _=l.flatMap(p=>[p-Ve/2-f,p+Ve/2-u]).filter(p=>{const y=u+p,x=f+p;return y>=Ve&&x<=a-Ve&&!l.some(v=>v>y&&v<x)&&!c.some(v=>!h.includes(v)&&v.fromLeftIn<x+Ve&&v.fromLeftIn+v.widthIn>y-Ve)});if(!_.length){i.push(`${o}: windows clash with the truss and cannot move clear, check`);continue}const g=_.sort((p,y)=>Math.abs(p)-Math.abs(y))[0];for(const p of h)p.fromLeftIn+=g;i.push(`${o}: windows moved ${Math.abs(g).toFixed(1)}in so the truss upright is their side`)}}return{record:e,notes:i}}const Yh=[[4,3,44,35,1],[4,4,44,47,1],[5,5,56,59,2],[6,4,68,47,2],[7,5,80,59,3],[6,6,68,70,2],[8,5,91,59,4],[8,6,91,70,4],[7,7,80,82,3],[9,7,103,82,4],[10,6,116,70,4],[8,8,91,94,4],[10,8,116,94,4],[12,8,139,94,6],[12,5,139,59,4],[14,8,163,94,6],[7,9,80,106,3],[12,6,139,70,6],[10,10,116,118,4],[12,10,139,118,6]].map(([n,t,e,i,s])=>({lengthFeet:n,widthFeet:t,lengthIn:e,widthIn:i,windows:s})),Nn=17.52,mg=25.98,kn=n=>Math.round(n*100)/100;function jh(n){const t=/^\s*(\d+(?:\.\d+)?)\s*mm/i.exec(n),e=/^\s*(\d+(?:\.\d+)?)\s*m(?![a-z])/i.exec(n);if(t)return Math.round(Number(t[1])/304.8*100)/100;if(e)return Math.round(Number(e[1])/.3048*100)/100;const i=/^\s*(\d+(?:\.\d+)?)\s*(?:ft|feet|foot|'(?!'))?\s*,?\s*(?:(\d+(?:\.\d+)?)\s*(?:"|''|in|\u2033|$))?/i.exec(n);return i?Number(i[1])+(i[2]?Number(i[2])/12:0):null}const gg={3:1,4:1,5:2,6:2,7:3,8:4,9:4,10:4,11:4,12:6,13:6};function cp(n){const t=Math.floor(n+.01);return t>=14?2*cp(Math.min(13,Math.floor(t/2))):gg[Math.max(3,t)]??1}const Kh=40;function Fc(n){var o;const[t,e]=(n||"").replace(/[\u2018\u2019\u2032]/g,"'").replace(/[\u201c\u201d\u2033]/g,'"').split(/\s*[x\u00d7]\s*/i);if(!t||!e)return null;const i=jh(t),s=jh(e);return!i||!s||i<2||s<2||i>Kh||s>Kh?null:Yh.find(r=>r.lengthFeet===i&&r.widthFeet===s)??{lengthFeet:i,widthFeet:s,lengthIn:Zd(i),widthIn:Jd(s),windows:((o=Yh.find(r=>r.lengthFeet===i))==null?void 0:o.windows)??cp(i)}}function _g(n,t,e,i,s,o,r=!1){const a=(n-3)/2,l=t/2,c=[],d=(m,_)=>({kind:"window",type:`joinery_window_${m}_pane`,label:`${m}-pane window`,widthIn:kn(Cn[m]),heightIn:25.98,fromLeftIn:kn(_),panes:m,opening:!1,hinges:"R"}),h=m=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:Nn,heightIn:23.5,fromLeftIn:kn(m),opening:!1,hinges:"R"}),u=m=>m*Nn+(m-1)*kt,f=m=>Math.max(0,Math.floor((m+kt)/(Nn+kt)));return[0,n-a].forEach((m,_)=>{const g=m+a/2,p=o&&_===1,y=p?m+a-kt-o.widthIn-kt:m+a-kt,x=m+kt;if(i){const R=Math.floor(l+.01);let A=r?[p?1:3]:p?R<=4?[]:R<=6?[1]:R===7?[2]:R<=9?[3]:R<=11?[4]:[3,1]:R<=4?[1]:R<=6?[2]:R===7?[3]:R<=11?[4]:[3,3];const T=w=>w.reduce((M,b)=>M+Cn[b],0)+(w.length-1)*kt;for(;A.length&&T(A)>y-x+.01;)A=A[0]>1?[A[0]-1,...A.slice(1)]:A.slice(1);if(!A.length)return;if(A.length===2&&!p){const w=Cn[A[0]];c.push(d(A[0],g-2.25-w),d(A[1],g+2.25));return}let C=o?x:r?_?x:y-T(A):g-T(A)/2;for(const w of A)c.push(d(w,C)),C+=Cn[w]+kt;return}const v=Math.min(o?Math.ceil(e/2):Math.round(e/2),f(y-x));if(v)if(o){let R=x,A=v;const T=g-1.5,C=g+1.5;for(;A&&R+Nn<=y+.01;){if(s&&R+Nn+kt/2>T+.05&&R<C){R=C+kt/2;continue}c.push(h(R)),R+=Nn+kt,A--}}else if(s&&v%2===0)for(let R=0;R<v/2;R++)c.push(h(g-2.25-u(v/2)+R*(Nn+kt)),h(g+2.25+R*(Nn+kt)));else for(let R=0;R<v;R++)c.push(h((s?g-u(v)/2:_?m+.75:m+a-.75-u(v))+R*(Nn+kt)))}),c.sort((m,_)=>m.fromLeftIn-_.fromLeftIn)}function vg(n,t,e,i){const s=t>142?[[e,(t-3)/2],[t-(t-3)/2,i]]:[[e,i]],o=[];let r=n;return s.forEach(([a,l],c)=>{const d=l-a<88-2*kt?3:4;let h=Math.min(d,c===s.length-1?r:Math.ceil(r/(s.length-c)));for(;h>0&&Cn[h]>l-a-2*kt;)h--;if(h<1)return;r-=h;const u=Cn[h];o.push({kind:"window",type:`joinery_window_${h}_pane`,label:`${h}-pane window`,widthIn:kn(u),heightIn:25.98,fromLeftIn:kn(a+(l-a-u)/2),panes:h,opening:!1,hinges:"R"})}),o}function rh(n){var y,x,v;let t=Fc(n.size);if(!t)return null;const e=/pent/i.test(n.roof);!e&&t.widthFeet>14&&t.widthFeet>t.lengthFeet&&(t=Fc(`${t.widthFeet} x ${t.lengthFeet}`));const i=/heavy|super|loglap/i.test(n.cladding);t.lengthFeet*t.widthFeet>59;const s=t.lengthIn,o=t.widthIn,r={front:{frameLengthIn:e?s:o,openings:[]},back:{frameLengthIn:e?s:o,openings:[]},left:{frameLengthIn:e?o:s,openings:[]},right:{frameLengthIn:e?o:s,openings:[]}},a=((y=n.door)==null?void 0:y.widthIn)??mg,l={kind:"door",type:((x=n.door)==null?void 0:x.type)??"d_std",label:((v=n.door)==null?void 0:v.label)??"Standard Shed Door",widthIn:a,heightIn:68.5,fromLeftIn:0,hinges:"R"};t.lengthFeet*t.widthFeet,Math.max(t.lengthFeet,t.widthFeet),Math.min(t.lengthFeet,t.widthFeet);const c=/super|22mm/i.test(n.cladding)&&t.lengthFeet>10&&s<=142,d=s>142||c,h=Kf(t.lengthFeet,t.widthFeet,d),u=d?h*2:h,f=R=>{if(R<=142)return u!==1?[]:[[R/2-1.5,R/2+1.5]];const A=(R-3)/2;return[[A-.75,R-A+.75]].sort((C,w)=>C[0]-w[0])},m=(R,A)=>Array.from({length:R},(T,C)=>({kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:Nn,heightIn:23.5,fromLeftIn:kn(A+C*(Nn+kt)),opening:!1,hinges:"R"})),_=(R,A)=>Math.max(0,Math.floor((A-R+kt)/(Nn+kt)));if(d){l.fromLeftIn=kn(e?s-kt-a:(o-a)/2);const R=_g(s,t.lengthFeet,t.windows,i,h,e?l:null,c);e?r.front.openings=[...R,l]:(r.front.openings=[l],r.right.openings=R)}else if(e){l.fromLeftIn=kn(s-kt-a);const R=l.fromLeftIn-kt;let A=t.lengthFeet===6?1:t.lengthFeet===12&&!i?u>=2?4:5:t.lengthFeet===10&&!i?3:t.windows,T=[];if(i){const C=Math.floor(t.lengthFeet+.01),w=C<=4?[]:C<=6?[1]:C===7?[2]:C<=9?[3]:C<=11?[4]:[3,1],M=(L,N)=>({kind:"window",type:`joinery_window_${L}_pane`,label:`${L}-pane window`,widthIn:kn(Cn[L]),heightIn:25.98,fromLeftIn:kn(N),panes:L,opening:!1,hinges:"R"}),b=(L,N)=>{for(;L>0&&Cn[L]>N+.01;)L--;return L};if(u===1&&w.length){const L=s/2,N=b(w[0],Math.min(L-2.25,R)-kt),z=w[0]-N>1||w.length>1?b(1,R-(L+2.25)):0;N&&T.push(M(N,kt)),z&&T.push(M(1,L+2.25))}else{let L=kt;for(const N of w){const z=b(N,R-L);z&&(T.push(M(z,L)),L+=Cn[z]+kt)}}r.front.openings=[...T,l]}else{const C=f(s);let w=kt;for(const[M,b]of[...C,[R+kt,R+kt]]){const L=Math.min(A,_(w,M-kt/2));if(T.push(...m(L,w)),A-=L,w=b+kt/2,!A)break}}for(const C of T)C.kind==="window"&&!i&&(C.fromLeftIn=kn(C.fromLeftIn));r.front.openings=[...T,l]}else if(l.fromLeftIn=kn((o-a)/2),r.front.openings=[l],i&&t.lengthFeet===12&&s<=142){const R=Cn[3],A=s/2,T=A-1.5,C=A+1.5,w=M=>({kind:"window",type:"joinery_window_3_pane",label:"3-pane window",widthIn:kn(R),heightIn:25.98,fromLeftIn:kn(M),panes:3,opening:!1,hinges:"R"});r.right.openings=[w(T-.75-R),w(C+.75)]}else if(i)r.right.openings=vg(t.windows,s,kt,s-kt);else{const R=f(s);if(R.length){const A=[0,...R.flatMap(([b,L])=>[b,L]),s],T=[];for(let b=0;b<A.length;b+=2)T.push([A[b]+(b?.75:kt),A[b+1]-(b+1<A.length-1?.75:kt)]);let C=t.windows;const w=T.map(()=>0);for(;C>0;){let b=-1;if(T.forEach(([L,N],z)=>{w[z]<_(L,N)&&(b<0||w[z]<w[b])&&(b=z)}),b<0)break;w[b]++,C--}const M=[];T.forEach(([b,L],N)=>{const z=w[N];if(!z)return;const P=z*Nn+(z-1)*kt,B=N===0?L-P:b;M.push(...m(z,B))}),r.right.openings=M}else{const A=Math.min(t.windows,_(kt,s-kt)),T=A*Nn+(A-1)*kt;r.right.openings=m(A,(s-T)/2)}}const g=/weather|feather|sawn/i.test(n.cladding)&&t.widthFeet<10?-204:/super|22mm/i.test(n.cladding)?101:0,p={roof:e?"pent":"apex",cladding:n.cladding,eavesMm:1880+g,ridgeMm:2184+g,walls:r};return d||e&&i?p:pg(p,{isPent:e,lengthFeet:t.lengthFeet,truss:u}).record}const xg="https://vsjamjfbrjonlzeccgyk.supabase.co/functions/v1/customer-order",Zh="sb_publishable_vccWIAc5BR2Mj79krrqFYQ_ydAMi5-y",Jh="https://crm.insheds.uk",Bc="01858 575618";function wg(n){const t=/(?:^#|&)order=([0-9a-f]{64})(?:&|$)/.exec(n);return t?t[1]:null}async function uo(n){const t=await fetch(xg,{method:"POST",headers:{"Content-Type":"application/json",apikey:Zh,Authorization:`Bearer ${Zh}`},body:JSON.stringify(n)});let e=null;try{e=await t.json()}catch{}if(!t.ok)throw new Error((e==null?void 0:e.message)||`Something went wrong. Please call us on ${Bc}.`);return e}const Kn=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),fo=n=>`£${(Math.round(n*100)/100).toLocaleString("en-GB",{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})}`,Mg=n=>n?new Date(n+"T12:00:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}):"",yg={view:"Have a look at your building and add any extras. Nothing to pay now: we'll email you a week before we build it to confirm and pay the balance.",confirm:"Please check your building and confirm it. Once confirmed, you can pay the balance.",pay:"Thanks for confirming. You can now pay the balance.",locked:"Your order is confirmed and paid. To change anything, please call us."};async function bg(n,t,e){let i=null,s=!1,o="",r=!1;const a=c=>{if(r=!1,!c&&(i!=null&&i.standard)){const d=rh(i.standard);if(d){e.show(d,!1);return}}e.show(c,!!(i!=null&&i.canEditDesign)&&!!c)};e.onChange(()=>{i!=null&&i.canEditDesign&&!r&&(r=!0,l())});const l=()=>{if(!i)return;const c=i,d=c.addons.filter(h=>h.price!=null);t.innerHTML=`
      <div class="head">Hello ${Kn(c.firstName)}</div>
      <div class="sub">Your ${Kn(c.building)} · order ${Kn(c.reference)}</div>
      <p class="note">${Kn(yg[c.stage])}</p>
      ${o?`<div class="msg">${Kn(o)}</div>`:""}
      <div class="wall"><b>Your order</b>
        <table class="ord">${c.lines.map(h=>`<tr><td>${Kn(h.description)}</td><td>${fo(h.total)}</td></tr>`).join("")}
          <tr class="tot"><td>Total</td><td>${fo(c.total)}</td></tr>
          <tr><td>Paid</td><td>${fo(c.paid)}</td></tr>
          <tr class="tot"><td>Balance</td><td>${fo(c.balance)}</td></tr></table>
        ${c.balanceDue&&c.balance>0?`<div class="note">Balance due by ${Kn(Mg(c.balanceDue))}.</div>`:""}
      </div>
      ${d.length?`<div class="wall"><b>Extras you can add</b>
        ${c.addonsLine?`<div class="note">${Kn(c.addonsLine)}</div>`:""}
        ${d.map(h=>`<div class="addon"><div><b>${Kn(h.label)}</b> · ${fo(h.price)}<div class="note">${Kn(h.pitch)}</div></div>
          ${h.available&&c.addonsOpen?`<button class="b go" data-add="${Kn(h.code)}" ${s?"disabled":""}>Add</button>`:`<span class="note">${h.blocked==="already_added"?"On your order":"Not available"}</span>`}</div>`).join("")}
        <div class="note">Extras go on your bill; you pay for them with the balance.</div></div>`:""}
      ${!c.design&&c.standard?`<p class="note">The 3D shows the standard layout for your size. If yours is different, we have it on your order; call us if you'd like to change it.</p>`:""}
      ${c.canEditDesign&&c.design?`<div class="wall"><b>Change your doors and windows</b>
        <div class="note">Move, add or change them in the list below. Moving is free; anything extra is added to your bill when you save.</div>
        ${r?`<div class="msg">You have changes that aren't saved yet.</div><button class="big" data-act="save" ${s?"disabled":""}>Save my changes</button><button class="b" data-act="undo" ${s?"disabled":""}>Undo my changes</button>`:""}</div>`:""}
      ${c.canConfirm?`<button class="big" data-act="confirm" ${r?'disabled title="Save or undo your changes first"':""} ${s?"disabled":""}>Confirm my building</button>`:""}
      ${c.canPay?`<button class="big" data-act="pay" ${s?"disabled":""}>Pay ${fo(c.balance)} now</button>`:""}
      <p class="note">Questions? Call us on ${Bc}.</p>`};if(t.addEventListener("click",async c=>{const d=c.target,h=d.dataset.add,u=d.dataset.act;if(!(!h&&!u||s)){s=!0,o="",l();try{if(h)i=(await uo({action:"add-extra",token:n,code:h})).order,o="Added to your order.";else if(u==="save")try{i=(await uo({action:"save_design",token:n,baseVersion:i.designVersion,record:e.working()})).order,o="Your changes are saved.",a(i.design)}catch(f){const m=f.message;throw/stale|changed since|reload/i.test(m)&&(i=await uo({action:"load",token:n}),a(i.design)),f}else if(u==="undo")a(i.design),o="";else if(u==="confirm"){const f=await uo({action:"confirm",token:n});i=f.order,o="Thank you, your building is confirmed.",a(i.design),f.payPath&&location.assign(Jh+f.payPath)}else if(u==="pay"){const f=await uo({action:"pay",token:n});f.payPath&&location.assign(Jh+f.payPath)}}catch(f){o=f.message}s=!1,l()}}),!/^[0-9a-f]{64}$/.test(n)){t.innerHTML=`<div class="head">This link isn't working</div><p class="note">Please check you copied the whole link from your email, or call us on ${Bc}.</p>`,a(null);return}t.innerHTML='<p class="note">Loading your order…</p>';try{i=await uo({action:"load",token:n}),l(),a(i.design)}catch(c){t.innerHTML=`<div class="head">This link isn't working</div><p class="note">${Kn(c.message)}</p>`,a(null)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ah="170",Go={ROTATE:0,DOLLY:1,PAN:2},Po={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sg=0,Qh=1,Eg=2,dp=1,hp=2,Gi=3,es=0,In=1,gn=2,bs=0,Vo=1,zc=2,tu=3,eu=4,Tg=5,$s=100,Ag=101,Rg=102,Cg=103,Ig=104,Lg=200,Pg=201,Dg=202,Ug=203,Hc=204,$c=205,Ng=206,kg=207,Og=208,Fg=209,Bg=210,zg=211,Hg=212,$g=213,Gg=214,Gc=0,Vc=1,Wc=2,tr=3,Xc=4,qc=5,Yc=6,jc=7,up=0,Vg=1,Wg=2,Ss=0,Xg=1,qg=2,Yg=3,fp=4,jg=5,Kg=6,Zg=7,pp=300,er=301,nr=302,Kc=303,Zc=304,Ol=306,ii=1e3,Xs=1001,Jc=1002,Xn=1003,Jg=1004,ga=1005,Ti=1006,Yl=1007,qs=1008,ns=1009,mp=1010,gp=1011,Yr=1012,lh=1013,Qs=1014,Ai=1015,ha=1016,ch=1017,dh=1018,ir=1020,_p=35902,vp=1021,xp=1022,mi=1023,wp=1024,Mp=1025,Wo=1026,sr=1027,hh=1028,uh=1029,yp=1030,fh=1031,ph=1033,Za=33776,Ja=33777,Qa=33778,tl=33779,Qc=35840,td=35841,ed=35842,nd=35843,id=36196,sd=37492,od=37496,rd=37808,ad=37809,ld=37810,cd=37811,dd=37812,hd=37813,ud=37814,fd=37815,pd=37816,md=37817,gd=37818,_d=37819,vd=37820,xd=37821,el=36492,wd=36494,Md=36495,bp=36283,yd=36284,bd=36285,Sd=36286,Qg=3200,t0=3201,Sp=0,e0=1,xs="",ze="srgb",fr="srgb-linear",Fl="linear",Ne="srgb",po=7680,nu=519,n0=512,i0=513,s0=514,Ep=515,o0=516,r0=517,a0=518,l0=519,iu=35044,su="300 es",Yi=2e3,ul=2001;class lo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nl=Math.PI/180,Ed=180/Math.PI;function pr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function _n(n,t,e){return Math.max(t,Math.min(e,n))}function c0(n,t){return(n%t+t)%t}function jl(n,t,e){return(1-e)*n+e*t}function wr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const d0={DEG2RAD:nl};class xt{constructor(t=0,e=0){xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(_n(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(t,e,i,s,o,r,a,l,c){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],d=i[4],h=i[7],u=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],y=s[1],x=s[4],v=s[7],R=s[2],A=s[5],T=s[8];return o[0]=r*_+a*y+l*R,o[3]=r*g+a*x+l*A,o[6]=r*p+a*v+l*T,o[1]=c*_+d*y+h*R,o[4]=c*g+d*x+h*A,o[7]=c*p+d*v+h*T,o[2]=u*_+f*y+m*R,o[5]=u*g+f*x+m*A,o[8]=u*p+f*v+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*a*c-i*o*d+i*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*r-a*c,u=a*l-d*o,f=c*o-r*l,m=e*h+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*c-d*i)*_,t[2]=(a*i-s*r)*_,t[3]=u*_,t[4]=(d*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Kl=new he;function Tp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function fl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h0(){const n=fl("canvas");return n.style.display="block",n}const ou={};function Nr(n){n in ou||(ou[n]=!0,console.warn(n))}function u0(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function f0(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function p0(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Re={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ne&&(n.r=Zi(n.r),n.g=Zi(n.g),n.b=Zi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ne&&(n.r=Xo(n.r),n.g=Xo(n.g),n.b=Xo(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===xs?Fl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const ru=[.64,.33,.3,.6,.15,.06],au=[.2126,.7152,.0722],lu=[.3127,.329],cu=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Re.define({[fr]:{primaries:ru,whitePoint:lu,transfer:Fl,toXYZ:cu,fromXYZ:du,luminanceCoefficients:au,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:ru,whitePoint:lu,transfer:Ne,toXYZ:cu,fromXYZ:du,luminanceCoefficients:au,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});let mo;class m0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{mo===void 0&&(mo=fl("canvas")),mo.width=t.width,mo.height=t.height;const i=mo.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=mo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=fl("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Zi(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zi(e[i]/255)*255):e[i]=Zi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let g0=0;class Ap{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=pr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Zl(s[r].image)):o.push(Zl(s[r]))}else o=Zl(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Zl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?m0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _0=0;class Sn extends lo{constructor(t=Sn.DEFAULT_IMAGE,e=Sn.DEFAULT_MAPPING,i=Xs,s=Xs,o=Ti,r=qs,a=mi,l=ns,c=Sn.DEFAULT_ANISOTROPY,d=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=pr(),this.name="",this.source=new Ap(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ii:t.x=t.x-Math.floor(t.x);break;case Xs:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ii:t.y=t.y-Math.floor(t.y);break;case Xs:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=pp;Sn.DEFAULT_ANISOTROPY=1;class Ze{constructor(t=0,e=0,i=0,s=1){Ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(f+1)/2,R=(p+1)/2,A=(d+u)/4,T=(h+_)/4,C=(m+g)/4;return x>v&&x>R?x<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(x),s=A/i,o=T/i):v>R?v<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),i=A/s,o=C/s):R<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(R),i=T/o,s=C/o),this.set(i,s,o,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-_)/y,this.z=(u-d)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class v0 extends lo{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new Sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ap(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class to extends v0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Rp extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class x0 extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class eo{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3];const u=o[r+0],f=o[r+1],m=o[r+2],_=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(h!==_||l!==u||c!==f||d!==m){let g=1-a;const p=l*u+c*f+d*m+h*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),A=Math.atan2(R,p*y);g=Math.sin(g*A)/R,a=Math.sin(a*A)/R}const v=a*y;if(l=l*g+u*v,c=c*g+f*v,d=d*g+m*v,h=h*g+_*v,g===1-a){const R=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=R,c*=R,d*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=o[r],u=o[r+1],f=o[r+2],m=o[r+3];return t[e]=a*m+d*h+l*f-c*u,t[e+1]=l*m+d*u+c*h-a*f,t[e+2]=c*m+d*f+a*u-l*h,t[e+3]=d*m-a*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),h=a(o/2),u=l(i/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=u*d*h+c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h-u*f*m;break;case"YXZ":this._x=u*d*h+c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h+u*f*m;break;case"ZXY":this._x=u*d*h-c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h-u*f*m;break;case"ZYX":this._x=u*d*h-c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h+u*f*m;break;case"YZX":this._x=u*d*h+c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h-u*f*m;break;case"XZY":this._x=u*d*h-c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=i+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(i>a&&i>h){const f=2*Math.sqrt(1+i-a-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-i-h);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-i-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_n(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+r*a+s*c-o*l,this._y=s*d+r*l+o*a-i*c,this._z=o*d+r*c+i*l-s*a,this._w=r*d-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,u=Math.sin(e*d)/c;return this._w=r*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),d=2*(a*e-o*s),h=2*(o*i-r*e);return this.x=e+l*c+r*h-a*d,this.y=i+l*d+a*c-o*h,this.z=s+l*h+o*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jl.copy(this).projectOnVector(t),this.sub(Jl)}reflect(t){return this.sub(Jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(_n(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jl=new F,hu=new eo;class Ps{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,li):li.fromBufferAttribute(o,r),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_a.copy(i.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),va.subVectors(this.max,Mr),go.subVectors(t.a,Mr),_o.subVectors(t.b,Mr),vo.subVectors(t.c,Mr),rs.subVectors(_o,go),as.subVectors(vo,_o),Ds.subVectors(go,vo);let e=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Ds.z,Ds.y,rs.z,0,-rs.x,as.z,0,-as.x,Ds.z,0,-Ds.x,-rs.y,rs.x,0,-as.y,as.x,0,-Ds.y,Ds.x,0];return!Ql(e,go,_o,vo,va)||(e=[1,0,0,0,1,0,0,0,1],!Ql(e,go,_o,vo,va))?!1:(xa.crossVectors(rs,as),e=[xa.x,xa.y,xa.z],Ql(e,go,_o,vo,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Oi=[new F,new F,new F,new F,new F,new F,new F,new F],li=new F,_a=new Ps,go=new F,_o=new F,vo=new F,rs=new F,as=new F,Ds=new F,Mr=new F,va=new F,xa=new F,Us=new F;function Ql(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Us.fromArray(n,o);const a=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),d=i.dot(Us);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const w0=new Ps,yr=new F,tc=new F;class ua{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):w0.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);const e=yr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(yr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(tc)),this.expandByPoint(yr.copy(t.center).sub(tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fi=new F,ec=new F,wa=new F,ls=new F,nc=new F,Ma=new F,ic=new F;class mh{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ec.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),ls.copy(this.origin).sub(ec);const o=t.distanceTo(e)*.5,r=-this.direction.dot(wa),a=ls.dot(this.direction),l=-ls.dot(wa),c=ls.lengthSq(),d=Math.abs(1-r*r);let h,u,f,m;if(d>0)if(h=r*l-a,u=r*a-l,m=o*d,h>=0)if(u>=-m)if(u<=m){const _=1/d;h*=_,u*=_,f=h*(h+r*u+2*a)+u*(r*h+u+2*l)+c}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-l),o),f=-h*h+u*(u+2*l)+c);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ec).addScaledVector(wa,u),f}intersectSphere(t,e){Fi.subVectors(t.center,this.origin);const i=Fi.dot(this.direction),s=Fi.dot(Fi)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,i,s,o){nc.subVectors(e,t),Ma.subVectors(i,t),ic.crossVectors(nc,Ma);let r=this.direction.dot(ic),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ls.subVectors(this.origin,t);const l=a*this.direction.dot(Ma.crossVectors(ls,Ma));if(l<0)return null;const c=a*this.direction.dot(nc.cross(ls));if(c<0||l+c>r)return null;const d=-a*ls.dot(ic);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,i,s,o,r,a,l,c,d,h,u,f,m,_,g){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,d,h,u,f,m,_,g)}set(t,e,i,s,o,r,a,l,c,d,h,u,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/xo.setFromMatrixColumn(t,0).length(),o=1/xo.setFromMatrixColumn(t,1).length(),r=1/xo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,m=a*d,_=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=m+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*d,f=l*h,m=c*d,_=c*h;e[0]=u+_*a,e[4]=m*a-f,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-m,e[6]=_+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*d,f=l*h,m=c*d,_=c*h;e[0]=u-_*a,e[4]=-r*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*d,e[9]=_-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*d,f=r*h,m=a*d,_=a*h;e[0]=l*d,e[4]=m*c-f,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,m=a*l,_=a*c;e[0]=l*d,e[4]=_-u*h,e[8]=m*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*h+m,e[10]=u-_*h}else if(t.order==="XZY"){const u=r*l,f=r*c,m=a*l,_=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+_,e[5]=r*d,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*d,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(M0,t,y0)}lookAt(t,e,i){const s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),cs.crossVectors(i,Hn),cs.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),cs.crossVectors(i,Hn)),cs.normalize(),ya.crossVectors(Hn,cs),s[0]=cs.x,s[4]=ya.x,s[8]=Hn.x,s[1]=cs.y,s[5]=ya.y,s[9]=Hn.y,s[2]=cs.z,s[6]=ya.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],d=i[1],h=i[5],u=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],y=i[3],x=i[7],v=i[11],R=i[15],A=s[0],T=s[4],C=s[8],w=s[12],M=s[1],b=s[5],L=s[9],N=s[13],z=s[2],P=s[6],B=s[10],X=s[14],V=s[3],lt=s[7],Et=s[11],yt=s[15];return o[0]=r*A+a*M+l*z+c*V,o[4]=r*T+a*b+l*P+c*lt,o[8]=r*C+a*L+l*B+c*Et,o[12]=r*w+a*N+l*X+c*yt,o[1]=d*A+h*M+u*z+f*V,o[5]=d*T+h*b+u*P+f*lt,o[9]=d*C+h*L+u*B+f*Et,o[13]=d*w+h*N+u*X+f*yt,o[2]=m*A+_*M+g*z+p*V,o[6]=m*T+_*b+g*P+p*lt,o[10]=m*C+_*L+g*B+p*Et,o[14]=m*w+_*N+g*X+p*yt,o[3]=y*A+x*M+v*z+R*V,o[7]=y*T+x*b+v*P+R*lt,o[11]=y*C+x*L+v*B+R*Et,o[15]=y*w+x*N+v*X+R*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+o*l*h-s*c*h-o*a*u+i*c*u+s*a*f-i*l*f)+_*(+e*l*f-e*c*u+o*r*u-s*r*f+s*c*d-o*l*d)+g*(+e*c*h-e*a*f-o*r*h+i*r*f+o*a*d-i*c*d)+p*(-s*a*d-e*l*h+e*a*u+s*r*h-i*r*u+i*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],y=h*g*c-_*u*c+_*l*f-a*g*f-h*l*p+a*u*p,x=m*u*c-d*g*c-m*l*f+r*g*f+d*l*p-r*u*p,v=d*_*c-m*h*c+m*a*f-r*_*f-d*a*p+r*h*p,R=m*h*l-d*_*l-m*a*u+r*_*u+d*a*g-r*h*g,A=e*y+i*x+s*v+o*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=y*T,t[1]=(_*u*o-h*g*o-_*s*f+i*g*f+h*s*p-i*u*p)*T,t[2]=(a*g*o-_*l*o+_*s*c-i*g*c-a*s*p+i*l*p)*T,t[3]=(h*l*o-a*u*o-h*s*c+i*u*c+a*s*f-i*l*f)*T,t[4]=x*T,t[5]=(d*g*o-m*u*o+m*s*f-e*g*f-d*s*p+e*u*p)*T,t[6]=(m*l*o-r*g*o-m*s*c+e*g*c+r*s*p-e*l*p)*T,t[7]=(r*u*o-d*l*o+d*s*c-e*u*c-r*s*f+e*l*f)*T,t[8]=v*T,t[9]=(m*h*o-d*_*o-m*i*f+e*_*f+d*i*p-e*h*p)*T,t[10]=(r*_*o-m*a*o+m*i*c-e*_*c-r*i*p+e*a*p)*T,t[11]=(d*a*o-r*h*o-d*i*c+e*h*c+r*i*f-e*a*f)*T,t[12]=R*T,t[13]=(d*_*s-m*h*s+m*i*u-e*_*u-d*i*g+e*h*g)*T,t[14]=(m*a*s-r*_*s-m*i*l+e*_*l+r*i*g-e*a*g)*T,t[15]=(r*h*s-d*a*s+d*i*l-e*h*l-r*i*u+e*a*u)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,d=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*r,0,c*l-s*a,d*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,d=r+r,h=a+a,u=o*c,f=o*d,m=o*h,_=r*d,g=r*h,p=a*h,y=l*c,x=l*d,v=l*h,R=i.x,A=i.y,T=i.z;return s[0]=(1-(_+p))*R,s[1]=(f+v)*R,s[2]=(m-x)*R,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(u+p))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(m+x)*T,s[9]=(g-y)*T,s[10]=(1-(u+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=xo.set(s[0],s[1],s[2]).length();const r=xo.set(s[4],s[5],s[6]).length(),a=xo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ci.copy(this);const c=1/o,d=1/r,h=1/a;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=d,ci.elements[5]*=d,ci.elements[6]*=d,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,e.setFromRotationMatrix(ci),i.x=o,i.y=r,i.z=a,this}makePerspective(t,e,i,s,o,r,a=Yi){const l=this.elements,c=2*o/(e-t),d=2*o/(i-s),h=(e+t)/(e-t),u=(i+s)/(i-s);let f,m;if(a===Yi)f=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===ul)f=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=Yi){const l=this.elements,c=1/(e-t),d=1/(i-s),h=1/(r-o),u=(e+t)*c,f=(i+s)*d;let m,_;if(a===Yi)m=(r+o)*h,_=-2*h;else if(a===ul)m=o*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const xo=new F,ci=new de,M0=new F(0,0,0),y0=new F(1,1,1),cs=new F,ya=new F,Hn=new F,uu=new de,fu=new eo;class Ni{constructor(t=0,e=0,i=0,s=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(_n(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-_n(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(_n(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_n(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fu.setFromEuler(this),this.setFromQuaternion(fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class gh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let b0=0;const pu=new F,wo=new eo,Bi=new de,ba=new F,br=new F,S0=new F,E0=new eo,mu=new F(1,0,0),gu=new F(0,1,0),_u=new F(0,0,1),vu={type:"added"},T0={type:"removed"},Mo={type:"childadded",child:null},sc={type:"childremoved",child:null};class mn extends lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const t=new F,e=new Ni,i=new eo,s=new F(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new he}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wo.setFromAxisAngle(t,e),this.quaternion.multiply(wo),this}rotateOnWorldAxis(t,e){return wo.setFromAxisAngle(t,e),this.quaternion.premultiply(wo),this}rotateX(t){return this.rotateOnAxis(mu,t)}rotateY(t){return this.rotateOnAxis(gu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return pu.copy(t).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mu,t)}translateY(t){return this.translateOnAxis(gu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ba.copy(t):ba.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(br,ba,this.up):Bi.lookAt(ba,br,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),wo.setFromRotationMatrix(Bi),this.quaternion.premultiply(wo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vu),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(T0),sc.child=t,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vu),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,S0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,E0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}mn.DEFAULT_UP=new F(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new F,zi=new F,oc=new F,Hi=new F,yo=new F,bo=new F,xu=new F,rc=new F,ac=new F,lc=new F,cc=new Ze,dc=new Ze,hc=new Ze;class fi{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){di.subVectors(s,e),zi.subVectors(i,e),oc.subVectors(t,e);const r=di.dot(di),a=di.dot(zi),l=di.dot(oc),c=zi.dot(zi),d=zi.dot(oc),h=r*c-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(c*l-a*d)*u,m=(r*d-a*l)*u;return o.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Hi.x),l.addScaledVector(r,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return cc.setScalar(0),dc.setScalar(0),hc.setScalar(0),cc.fromBufferAttribute(t,e),dc.fromBufferAttribute(t,i),hc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(cc,o.x),r.addScaledVector(dc,o.y),r.addScaledVector(hc,o.z),r}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),zi.subVectors(t,e),di.cross(zi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),di.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return fi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return fi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;yo.subVectors(s,i),bo.subVectors(o,i),rc.subVectors(t,i);const l=yo.dot(rc),c=bo.dot(rc);if(l<=0&&c<=0)return e.copy(i);ac.subVectors(t,s);const d=yo.dot(ac),h=bo.dot(ac);if(d>=0&&h<=d)return e.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(i).addScaledVector(yo,r);lc.subVectors(t,o);const f=yo.dot(lc),m=bo.dot(lc);if(m>=0&&f<=m)return e.copy(o);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(bo,a);const g=d*m-f*h;if(g<=0&&h-d>=0&&f-m>=0)return xu.subVectors(o,s),a=(h-d)/(h-d+(f-m)),e.copy(s).addScaledVector(xu,a);const p=1/(g+_+u);return r=_*p,a=u*p,e.copy(i).addScaledVector(yo,r).addScaledVector(bo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function uc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ie{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=i,Re.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Re.workingColorSpace){if(t=c0(t,1),e=_n(e,0,1),i=_n(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=uc(r,o,t+1/3),this.g=uc(r,o,t),this.b=uc(r,o,t-1/3)}return Re.toWorkingColorSpace(this,s),this}setStyle(t,e=ze){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const i=Cp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=Xo(t.r),this.g=Xo(t.g),this.b=Xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Re.fromWorkingColorSpace(Mn.copy(this),t),Math.round(_n(Mn.r*255,0,255))*65536+Math.round(_n(Mn.g*255,0,255))*256+Math.round(_n(Mn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.fromWorkingColorSpace(Mn.copy(this),e);const i=Mn.r,s=Mn.g,o=Mn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const d=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=d<=.5?h/(r+a):h/(2-r-a),r){case i:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-i)/h+2;break;case o:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=ze){Re.fromWorkingColorSpace(Mn.copy(this),t);const e=Mn.r,i=Mn.g,s=Mn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(Sa);const i=jl(ds.h,Sa.h,e),s=jl(ds.s,Sa.s,e),o=jl(ds.l,Sa.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new ie;ie.NAMES=Cp;let A0=0;class fa extends lo{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=pr(),this.name="",this.blending=Vo,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=$c,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vo&&(i.blending=this.blending),this.side!==es&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hc&&(i.blendSrc=this.blendSrc),this.blendDst!==$c&&(i.blendDst=this.blendDst),this.blendEquation!==$s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==po&&(i.stencilFail=this.stencilFail),this.stencilZFail!==po&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==po&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Do extends fa{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tn=new F,Ea=new xt;class vi{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=iu,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Pn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array),s=Pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array),s=Pn(s,this.array),o=Pn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==iu&&(t.usage=this.usage),t}}class Ip extends vi{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Lp extends vi{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Se extends vi{constructor(t,e,i){super(new Float32Array(t),e,i)}}let R0=0;const Zn=new de,fc=new mn,So=new F,$n=new Ps,Sr=new Ps,un=new F;class xn extends lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tp(t)?Lp:Ip)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new he().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,i){return Zn.makeTranslation(t,e,i),this.applyMatrix4(Zn),this}scale(t,e,i){return Zn.makeScale(t,e,i),this.applyMatrix4(Zn),this}lookAt(t){return fc.lookAt(t),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Se(i,3))}else{for(let i=0,s=e.count;i<s;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];$n.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ua);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors($n.min,Sr.min),$n.expandByPoint(un),un.addVectors($n.max,Sr.max),$n.expandByPoint(un)):($n.expandByPoint(Sr.min),$n.expandByPoint(Sr.max))}$n.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)un.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(un));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)un.fromBufferAttribute(a,c),l&&(So.fromBufferAttribute(t,c),un.add(So)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vi(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new F,l[C]=new F;const c=new F,d=new F,h=new F,u=new xt,f=new xt,m=new xt,_=new F,g=new F;function p(C,w,M){c.fromBufferAttribute(i,C),d.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),u.fromBufferAttribute(o,C),f.fromBufferAttribute(o,w),m.fromBufferAttribute(o,M),d.sub(c),h.sub(c),f.sub(u),m.sub(u);const b=1/(f.x*m.y-m.x*f.y);isFinite(b)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(b),g.copy(h).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(b),a[C].add(_),a[w].add(_),a[M].add(_),l[C].add(g),l[w].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,w=y.length;C<w;++C){const M=y[C],b=M.start,L=M.count;for(let N=b,z=b+L;N<z;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const x=new F,v=new F,R=new F,A=new F;function T(C){R.fromBufferAttribute(s,C),A.copy(R);const w=a[C];x.copy(w),x.sub(R.multiplyScalar(R.dot(w))).normalize(),v.crossVectors(A,w);const b=v.dot(l[C])<0?-1:1;r.setXYZW(C,x.x,x.y,x.z,b)}for(let C=0,w=y.length;C<w;++C){const M=y[C],b=M.start,L=M.count;for(let N=b,z=b+L;N<z;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new F,o=new F,r=new F,a=new F,l=new F,c=new F,d=new F,h=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(d),l.add(d),c.add(d),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*d;for(let p=0;p<d;p++)u[m++]=c[f++]}return new vi(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xn,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const o=t.morphAttributes;for(const c in o){const d=[],h=o[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wu=new de,Ns=new mh,Ta=new ua,Mu=new F,Aa=new F,Ra=new F,Ca=new F,pc=new F,Ia=new F,yu=new F,La=new F;class Wt extends mn{constructor(t=new xn,e=new Do){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Ia.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const d=a[l],h=o[l];d!==0&&(pc.fromBufferAttribute(h,t),r?Ia.addScaledVector(pc,d):Ia.addScaledVector(pc.sub(e),d))}e.add(Ia)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(o),Ns.copy(t.ray).recast(t.near),!(Ta.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Ta,Mu)===null||Ns.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(wu.copy(o).invert(),Ns.copy(t.ray).applyMatrix4(wu),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=r[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,R=x;v<R;v+=3){const A=a.getX(v),T=a.getX(v+1),C=a.getX(v+2);s=Pa(this,p,t,i,c,d,h,A,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const y=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);s=Pa(this,r,t,i,c,d,h,y,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=r[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,R=x;v<R;v+=3){const A=v,T=v+1,C=v+2;s=Pa(this,p,t,i,c,d,h,A,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const y=g,x=g+1,v=g+2;s=Pa(this,r,t,i,c,d,h,y,x,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function C0(n,t,e,i,s,o,r,a){let l;if(t.side===In?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===es,a),l===null)return null;La.copy(a),La.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(La);return c<e.near||c>e.far?null:{distance:c,point:La.clone(),object:n}}function Pa(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,Aa),n.getVertexPosition(l,Ra),n.getVertexPosition(c,Ca);const d=C0(n,t,e,i,Aa,Ra,Ca,yu);if(d){const h=new F;fi.getBarycoord(yu,Aa,Ra,Ca,h),s&&(d.uv=fi.getInterpolatedAttribute(s,a,l,c,h,new xt)),o&&(d.uv1=fi.getInterpolatedAttribute(o,a,l,c,h,new xt)),r&&(d.normal=fi.getInterpolatedAttribute(r,a,l,c,h,new F),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new F,materialIndex:0};fi.getNormal(Aa,Ra,Ca,u.normal),d.face=u,d.barycoord=h}return d}class ge extends xn{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],d=[],h=[];let u=0,f=0;m("z","y","x",-1,-1,i,e,t,r,o,0),m("z","y","x",1,-1,i,e,-t,r,o,1),m("x","z","y",1,1,t,i,e,s,r,2),m("x","z","y",1,-1,t,i,-e,s,r,3),m("x","y","z",1,-1,t,e,i,s,o,4),m("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(h,2));function m(_,g,p,y,x,v,R,A,T,C,w){const M=v/T,b=R/C,L=v/2,N=R/2,z=A/2,P=T+1,B=C+1;let X=0,V=0;const lt=new F;for(let Et=0;Et<B;Et++){const yt=Et*b-N;for(let Vt=0;Vt<P;Vt++){const ae=Vt*M-L;lt[_]=ae*y,lt[g]=yt*x,lt[p]=z,c.push(lt.x,lt.y,lt.z),lt[_]=0,lt[g]=0,lt[p]=A>0?1:-1,d.push(lt.x,lt.y,lt.z),h.push(Vt/T),h.push(1-Et/C),X+=1}}for(let Et=0;Et<C;Et++)for(let yt=0;yt<T;yt++){const Vt=u+yt+P*Et,ae=u+yt+P*(Et+1),j=u+(yt+1)+P*(Et+1),_t=u+(yt+1)+P*Et;l.push(Vt,ae,_t),l.push(ae,j,_t),V+=6}a.addGroup(f,V,w),f+=V,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function or(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Tn(n){const t={};for(let e=0;e<n.length;e++){const i=or(n[e]);for(const s in i)t[s]=i[s]}return t}function I0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Pp(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}const L0={clone:or,merge:Tn};var P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Cs extends fa{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=I0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Dp extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hs=new F,bu=new xt,Su=new xt;class ni extends Dp{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ed*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ed*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,bu,Su),e.subVectors(Su,bu)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(nl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Eo=-90,To=1;class U0 extends mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ni(Eo,To,t,e);s.layers=this.layers,this.add(s);const o=new ni(Eo,To,t,e);o.layers=this.layers,this.add(o);const r=new ni(Eo,To,t,e);r.layers=this.layers,this.add(r);const a=new ni(Eo,To,t,e);a.layers=this.layers,this.add(a);const l=new ni(Eo,To,t,e);l.layers=this.layers,this.add(l);const c=new ni(Eo,To,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Up extends Sn{constructor(t,e,i,s,o,r,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:er,super(t,e,i,s,o,r,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class N0 extends to{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Up(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ti}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ge(5,5,5),o=new Cs({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:bs});o.uniforms.tEquirect.value=e;const r=new Wt(s,o),a=e.minFilter;return e.minFilter===qs&&(e.minFilter=Ti),new U0(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}const mc=new F,k0=new F,O0=new he;class ui{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=mc.subVectors(i,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(mc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||O0.getNormalMatrix(t),s=this.coplanarPoint(mc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ks=new ua,Da=new F;class _h{constructor(t=new ui,e=new ui,i=new ui,s=new ui,o=new ui,r=new ui){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yi){const i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],d=s[5],h=s[6],u=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],y=s[13],x=s[14],v=s[15];if(i[0].setComponents(l-o,u-c,g-f,v-p).normalize(),i[1].setComponents(l+o,u+c,g+f,v+p).normalize(),i[2].setComponents(l+r,u+d,g+m,v+y).normalize(),i[3].setComponents(l-r,u-d,g-m,v-y).normalize(),i[4].setComponents(l-a,u-h,g-_,v-x).normalize(),e===Yi)i[5].setComponents(l+a,u+h,g+_,v+x).normalize();else if(e===ul)i[5].setComponents(a,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){return ks.center.set(0,0,0),ks.radius=.7071067811865476,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Np(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function F0(n){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,d);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){const m=h[u],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class rr extends xn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,h=t/a,u=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<d;p++){const y=p*u-r;for(let x=0;x<c;x++){const v=x*h-o;m.push(v,-y,0),_.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const x=y+c*p,v=y+c*(p+1),R=y+1+c*(p+1),A=y+1+c*p;f.push(x,v,A),f.push(v,R,A)}this.setIndex(f),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.width,t.height,t.widthSegments,t.heightSegments)}}var B0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W0=`#ifdef USE_AOMAP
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
#endif`,X0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q0=`#ifdef USE_BATCHING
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
#endif`,Y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l_=`#define PI 3.141592653589793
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
} // validated`,c_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d_=`vec3 transformedNormal = objectNormal;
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
#endif`,h_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m_="gl_FragColor = linearToOutputTexel( gl_FragColor );",g_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,__=`#ifdef USE_ENVMAP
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
#endif`,v_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M_=`#ifdef USE_ENVMAP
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
#endif`,y_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T_=`#ifdef USE_GRADIENTMAP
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
}`,A_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I_=`uniform bool receiveShadow;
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
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,P_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k_=`PhysicalMaterial material;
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
#endif`,O_=`struct PhysicalMaterial {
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
}`,F_=`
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
#endif`,B_=`#if defined( RE_IndirectDiffuse )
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
#endif`,z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y_=`#if defined( USE_POINTS_UV )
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
#endif`,j_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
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
#endif`,ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,av=`#ifdef USE_NORMALMAP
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
#endif`,lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bv=`float getShadowMask() {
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
}`,Sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bv=`uniform sampler2D t2D;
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`#include <common>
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
}`,Wv=`#if DEPTH_PACKING == 3200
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
}`,Xv=`#define DISTANCE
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
}`,qv=`#define DISTANCE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`uniform float scale;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define LAMBERT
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
}`,nx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,sx=`#define NORMAL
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
}`,ox=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ax=`#define PHONG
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
}`,lx=`#define STANDARD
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
}`,cx=`#define STANDARD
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
}`,dx=`#define TOON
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
}`,hx=`#define TOON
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
}`,ux=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 color;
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
}`,gx=`uniform float rotation;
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
}`,_x=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:B0,alphahash_pars_fragment:z0,alphamap_fragment:H0,alphamap_pars_fragment:$0,alphatest_fragment:G0,alphatest_pars_fragment:V0,aomap_fragment:W0,aomap_pars_fragment:X0,batching_pars_vertex:q0,batching_vertex:Y0,begin_vertex:j0,beginnormal_vertex:K0,bsdfs:Z0,iridescence_fragment:J0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:t_,clipping_planes_pars_fragment:e_,clipping_planes_pars_vertex:n_,clipping_planes_vertex:i_,color_fragment:s_,color_pars_fragment:o_,color_pars_vertex:r_,color_vertex:a_,common:l_,cube_uv_reflection_fragment:c_,defaultnormal_vertex:d_,displacementmap_pars_vertex:h_,displacementmap_vertex:u_,emissivemap_fragment:f_,emissivemap_pars_fragment:p_,colorspace_fragment:m_,colorspace_pars_fragment:g_,envmap_fragment:__,envmap_common_pars_fragment:v_,envmap_pars_fragment:x_,envmap_pars_vertex:w_,envmap_physical_pars_fragment:L_,envmap_vertex:M_,fog_vertex:y_,fog_pars_vertex:b_,fog_fragment:S_,fog_pars_fragment:E_,gradientmap_pars_fragment:T_,lightmap_pars_fragment:A_,lights_lambert_fragment:R_,lights_lambert_pars_fragment:C_,lights_pars_begin:I_,lights_toon_fragment:P_,lights_toon_pars_fragment:D_,lights_phong_fragment:U_,lights_phong_pars_fragment:N_,lights_physical_fragment:k_,lights_physical_pars_fragment:O_,lights_fragment_begin:F_,lights_fragment_maps:B_,lights_fragment_end:z_,logdepthbuf_fragment:H_,logdepthbuf_pars_fragment:$_,logdepthbuf_pars_vertex:G_,logdepthbuf_vertex:V_,map_fragment:W_,map_pars_fragment:X_,map_particle_fragment:q_,map_particle_pars_fragment:Y_,metalnessmap_fragment:j_,metalnessmap_pars_fragment:K_,morphinstance_vertex:Z_,morphcolor_vertex:J_,morphnormal_vertex:Q_,morphtarget_pars_vertex:tv,morphtarget_vertex:ev,normal_fragment_begin:nv,normal_fragment_maps:iv,normal_pars_fragment:sv,normal_pars_vertex:ov,normal_vertex:rv,normalmap_pars_fragment:av,clearcoat_normal_fragment_begin:lv,clearcoat_normal_fragment_maps:cv,clearcoat_pars_fragment:dv,iridescence_pars_fragment:hv,opaque_fragment:uv,packing:fv,premultiplied_alpha_fragment:pv,project_vertex:mv,dithering_fragment:gv,dithering_pars_fragment:_v,roughnessmap_fragment:vv,roughnessmap_pars_fragment:xv,shadowmap_pars_fragment:wv,shadowmap_pars_vertex:Mv,shadowmap_vertex:yv,shadowmask_pars_fragment:bv,skinbase_vertex:Sv,skinning_pars_vertex:Ev,skinning_vertex:Tv,skinnormal_vertex:Av,specularmap_fragment:Rv,specularmap_pars_fragment:Cv,tonemapping_fragment:Iv,tonemapping_pars_fragment:Lv,transmission_fragment:Pv,transmission_pars_fragment:Dv,uv_pars_fragment:Uv,uv_pars_vertex:Nv,uv_vertex:kv,worldpos_vertex:Ov,background_vert:Fv,background_frag:Bv,backgroundCube_vert:zv,backgroundCube_frag:Hv,cube_vert:$v,cube_frag:Gv,depth_vert:Vv,depth_frag:Wv,distanceRGBA_vert:Xv,distanceRGBA_frag:qv,equirect_vert:Yv,equirect_frag:jv,linedashed_vert:Kv,linedashed_frag:Zv,meshbasic_vert:Jv,meshbasic_frag:Qv,meshlambert_vert:tx,meshlambert_frag:ex,meshmatcap_vert:nx,meshmatcap_frag:ix,meshnormal_vert:sx,meshnormal_frag:ox,meshphong_vert:rx,meshphong_frag:ax,meshphysical_vert:lx,meshphysical_frag:cx,meshtoon_vert:dx,meshtoon_frag:hx,points_vert:ux,points_frag:fx,shadow_vert:px,shadow_frag:mx,sprite_vert:gx,sprite_frag:_x},Ct={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},yi={basic:{uniforms:Tn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Tn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Tn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Tn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Tn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Tn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Tn([Ct.points,Ct.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Tn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Tn([Ct.common,Ct.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Tn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Tn([Ct.sprite,Ct.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Tn([Ct.common,Ct.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Tn([Ct.lights,Ct.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};yi.physical={uniforms:Tn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Ua={r:0,b:0,g:0},Os=new Ni,vx=new de;function xx(n,t,e,i,s,o,r){const a=new ie(0);let l=o===!0?0:1,c,d,h=null,u=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const v=m(y);v===null?p(a,l):v&&v.isColor&&(p(v,1),x=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,x){const v=m(x);v&&(v.isCubeTexture||v.mapping===Ol)?(d===void 0&&(d=new Wt(new ge(1,1,1),new Cs({name:"BackgroundCubeMaterial",uniforms:or(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Os.copy(x.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(vx.makeRotationFromEuler(Os)),d.material.toneMapped=Re.getTransfer(v.colorSpace)!==Ne,(h!==v||u!==v.version||f!==n.toneMapping)&&(d.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Wt(new rr(2,2),new Cs({name:"BackgroundMaterial",uniforms:or(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Re.getTransfer(v.colorSpace)!==Ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Ua,Pp(n)),i.buffers.color.setClear(Ua.r,Ua.g,Ua.b,x,r)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:g}}function wx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let o=s,r=!1;function a(M,b,L,N,z){let P=!1;const B=h(N,L,b);o!==B&&(o=B,c(o.object)),P=f(M,N,L,z),P&&m(M,N,L,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(P||r)&&(r=!1,v(M,b,L,N),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function d(M){return n.deleteVertexArray(M)}function h(M,b,L){const N=L.wireframe===!0;let z=i[M.id];z===void 0&&(z={},i[M.id]=z);let P=z[b.id];P===void 0&&(P={},z[b.id]=P);let B=P[N];return B===void 0&&(B=u(l()),P[N]=B),B}function u(M){const b=[],L=[],N=[];for(let z=0;z<e;z++)b[z]=0,L[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:L,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,b,L,N){const z=o.attributes,P=b.attributes;let B=0;const X=L.getAttributes();for(const V in X)if(X[V].location>=0){const Et=z[V];let yt=P[V];if(yt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),Et===void 0||Et.attribute!==yt||yt&&Et.data!==yt.data)return!0;B++}return o.attributesNum!==B||o.index!==N}function m(M,b,L,N){const z={},P=b.attributes;let B=0;const X=L.getAttributes();for(const V in X)if(X[V].location>=0){let Et=P[V];Et===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Et=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Et=M.instanceColor));const yt={};yt.attribute=Et,Et&&Et.data&&(yt.data=Et.data),z[V]=yt,B++}o.attributes=z,o.attributesNum=B,o.index=N}function _(){const M=o.newAttributes;for(let b=0,L=M.length;b<L;b++)M[b]=0}function g(M){p(M,0)}function p(M,b){const L=o.newAttributes,N=o.enabledAttributes,z=o.attributeDivisors;L[M]=1,N[M]===0&&(n.enableVertexAttribArray(M),N[M]=1),z[M]!==b&&(n.vertexAttribDivisor(M,b),z[M]=b)}function y(){const M=o.newAttributes,b=o.enabledAttributes;for(let L=0,N=b.length;L<N;L++)b[L]!==M[L]&&(n.disableVertexAttribArray(L),b[L]=0)}function x(M,b,L,N,z,P,B){B===!0?n.vertexAttribIPointer(M,b,L,z,P):n.vertexAttribPointer(M,b,L,N,z,P)}function v(M,b,L,N){_();const z=N.attributes,P=L.getAttributes(),B=b.defaultAttributeValues;for(const X in P){const V=P[X];if(V.location>=0){let lt=z[X];if(lt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){const Et=lt.normalized,yt=lt.itemSize,Vt=t.get(lt);if(Vt===void 0)continue;const ae=Vt.buffer,j=Vt.type,_t=Vt.bytesPerElement,Dt=j===n.INT||j===n.UNSIGNED_INT||lt.gpuType===lh;if(lt.isInterleavedBufferAttribute){const Mt=lt.data,Yt=Mt.stride,jt=lt.offset;if(Mt.isInstancedInterleavedBuffer){for(let Zt=0;Zt<V.locationSize;Zt++)p(V.location+Zt,Mt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Zt=0;Zt<V.locationSize;Zt++)g(V.location+Zt);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Zt=0;Zt<V.locationSize;Zt++)x(V.location+Zt,yt/V.locationSize,j,Et,Yt*_t,(jt+yt/V.locationSize*Zt)*_t,Dt)}else{if(lt.isInstancedBufferAttribute){for(let Mt=0;Mt<V.locationSize;Mt++)p(V.location+Mt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Mt=0;Mt<V.locationSize;Mt++)g(V.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Mt=0;Mt<V.locationSize;Mt++)x(V.location+Mt,yt/V.locationSize,j,Et,yt*_t,yt/V.locationSize*Mt*_t,Dt)}}else if(B!==void 0){const Et=B[X];if(Et!==void 0)switch(Et.length){case 2:n.vertexAttrib2fv(V.location,Et);break;case 3:n.vertexAttrib3fv(V.location,Et);break;case 4:n.vertexAttrib4fv(V.location,Et);break;default:n.vertexAttrib1fv(V.location,Et)}}}}y()}function R(){C();for(const M in i){const b=i[M];for(const L in b){const N=b[L];for(const z in N)d(N[z].object),delete N[z];delete b[L]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;const b=i[M.id];for(const L in b){const N=b[L];for(const z in N)d(N[z].object),delete N[z];delete b[L]}delete i[M.id]}function T(M){for(const b in i){const L=i[b];if(L[M.id]===void 0)continue;const N=L[M.id];for(const z in N)d(N[z].object),delete N[z];delete L[M.id]}}function C(){w(),r=!0,o!==s&&(o=s,c(o.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function Mx(n,t,e){let i;function s(c){i=c}function o(c,d){n.drawArrays(i,c,d),e.update(d,i,1)}function r(c,d,h){h!==0&&(n.drawArraysInstanced(i,c,d,h),e.update(d,i,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let f=0;for(let m=0;m<h;m++)f+=d[m];e.update(f,i,1)}function l(c,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)r(c[m],d[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=d[_]*u[_];e.update(m,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function yx(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==mi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===ha&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ns&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ai&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:R,maxSamples:A}}function bx(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new ui,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||o&&!g)o?d(null):c();else{const y=o?0:i,x=y*4;let v=p.clippingState||null;l.value=v,v=d(m,u,x,f);for(let R=0;R!==x;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)r.copy(h[x]).applyMatrix4(y,a),r.normal.toArray(g,v),g[v+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Sx(n){let t=new WeakMap;function e(r,a){return a===Kc?r.mapping=er:a===Zc&&(r.mapping=nr),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===Kc||a===Zc)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new N0(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}class kp extends Dp{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Uo=4,Eu=[.125,.215,.35,.446,.526,.582],Gs=20,gc=new kp,Tu=new ie;let _c=null,vc=0,xc=0,wc=!1;const Hs=(1+Math.sqrt(5))/2,Ao=1/Hs,Au=[new F(-Hs,Ao,0),new F(Hs,Ao,0),new F(-Ao,0,Hs),new F(Ao,0,Hs),new F(0,Hs,-Ao),new F(0,Hs,Ao),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class Ru{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){_c=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_c,vc,xc),this._renderer.xr.enabled=wc,t.scissorTest=!1,Na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_c=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:ha,format:mi,colorSpace:fr,depthBuffer:!1},s=Cu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cu(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ex(o)),this._blurMaterial=Tx(o,t,e)}return s}_compileMaterial(t){const e=new Wt(this._lodPlanes[0],t);this._renderer.compile(e,gc)}_sceneToCubeUV(t,e,i,s){const a=new ni(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Tu),d.toneMapping=Ss,d.autoClear=!1;const f=new Do({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),m=new Wt(new ge,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(Tu),_=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;Na(s,y*x,p>2?x:0,x,x),d.setRenderTarget(s),_&&d.render(m,a),d.render(t,a)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new Wt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Na(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,gc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Au[(s-o-1)%Au.length];this._blur(t,o-1,o,r,a)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new Wt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Gs-1),_=o/m,g=isFinite(o)?1+Math.floor(d*_):Gs;g>Gs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gs}`);const p=[];let y=0;for(let T=0;T<Gs;++T){const C=T/_,w=Math.exp(-C*C/2);p.push(w),T===0?y+=w:T<g&&(y+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-i;const v=this._sizeLods[s],R=3*v*(s>x-Uo?s-x+Uo:0),A=4*(this._cubeSize-v);Na(e,R,A,3*v,2*v),l.setRenderTarget(e),l.render(h,gc)}}function Ex(n){const t=[],e=[],i=[];let s=n;const o=n-Uo+1+Eu.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>n-Uo?l=Eu[r-n+Uo-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,m=6,_=3,g=2,p=1,y=new Float32Array(_*m*f),x=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let A=0;A<f;A++){const T=A%3*2/3-1,C=A>2?0:-1,w=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(w,_*m*A),x.set(u,g*m*A);const M=[A,A,A,A,A,A];v.set(M,p*m*A)}const R=new xn;R.setAttribute("position",new vi(y,_)),R.setAttribute("uv",new vi(x,g)),R.setAttribute("faceIndex",new vi(v,p)),t.push(R),s>Uo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Cu(n,t,e){const i=new to(n,t,e);return i.texture.mapping=Ol,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Na(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Tx(n,t,e){const i=new Float32Array(Gs),s=new F(0,1,0);return new Cs({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vh(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function Iu(){return new Cs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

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
		`,blending:bs,depthTest:!1,depthWrite:!1})}function Lu(){return new Cs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bs,depthTest:!1,depthWrite:!1})}function vh(){return`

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
	`}function Ax(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Kc||l===Zc,d=l===er||l===nr;if(c||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ru(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new Ru(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Rx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Nr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Cx(n,t,e,i){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);for(const m in u.morphAttributes){const _=u.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(h){const u=h.attributes;for(const m in u)t.update(u[m],n.ARRAY_BUFFER);const f=h.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],n.ARRAY_BUFFER)}}function c(h){const u=[],f=h.index,m=h.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let x=0,v=y.length;x<v;x+=3){const R=y[x+0],A=y[x+1],T=y[x+2];u.push(R,A,A,T,T,R)}}else if(m!==void 0){const y=m.array;_=m.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const R=x+0,A=x+1,T=x+2;u.push(R,A,A,T,T,R)}}else return;const g=new(Tp(u)?Lp:Ip)(u,1);g.version=_;const p=o.get(h);p&&t.remove(p),o.set(h,g)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Ix(n,t,e){let i;function s(u){i=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,f){n.drawElements(i,f,o,u*r),e.update(f,i,1)}function c(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,o,u*r,m),e.update(f,i,m))}function d(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function h(u,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/r,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,o,u,0,_,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*_[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Lx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Px(n,t,e){const i=new WeakMap,s=new Ze;function o(r,a,l){const c=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let w=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const A=new Float32Array(v*R*4*h),T=new Rp(A,v,R,h);T.type=Ai,T.needsUpdate=!0;const C=x*4;for(let M=0;M<h;M++){const b=g[M],L=p[M],N=y[M],z=v*R*4*M;for(let P=0;P<b.count;P++){const B=P*C;f===!0&&(s.fromBufferAttribute(b,P),A[z+B+0]=s.x,A[z+B+1]=s.y,A[z+B+2]=s.z,A[z+B+3]=0),m===!0&&(s.fromBufferAttribute(L,P),A[z+B+4]=s.x,A[z+B+5]=s.y,A[z+B+6]=s.z,A[z+B+7]=0),_===!0&&(s.fromBufferAttribute(N,P),A[z+B+8]=s.x,A[z+B+9]=s.y,A[z+B+10]=s.z,A[z+B+11]=N.itemSize===4?s.w:1)}}u={count:h,texture:T,size:new xt(v,R)},i.set(a,u),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function Dx(n,t,e,i){let s=new WeakMap;function o(l){const c=i.render.frame,d=l.geometry,h=t.get(l,d);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class Op extends Sn{constructor(t,e,i,s,o,r,a,l,c,d=Wo){if(d!==Wo&&d!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Wo&&(i=Qs),i===void 0&&d===sr&&(i=ir),super(null,s,o,r,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Xn,this.minFilter=l!==void 0?l:Xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Fp=new Sn,Pu=new Op(1,1),Bp=new Rp,zp=new x0,Hp=new Up,Du=[],Uu=[],Nu=new Float32Array(16),ku=new Float32Array(9),Ou=new Float32Array(4);function mr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Du[s];if(o===void 0&&(o=new Float32Array(s),Du[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Bl(n,t){let e=Uu[t];e===void 0&&(e=new Int32Array(t),Uu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ux(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Nx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),dn(e,t)}}function kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),dn(e,t)}}function Ox(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),dn(e,t)}}function Fx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(cn(e,i))return;Ou.set(i),n.uniformMatrix2fv(this.addr,!1,Ou),dn(e,i)}}function Bx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(cn(e,i))return;ku.set(i),n.uniformMatrix3fv(this.addr,!1,ku),dn(e,i)}}function zx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(cn(e,i))return;Nu.set(i),n.uniformMatrix4fv(this.addr,!1,Nu),dn(e,i)}}function Hx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $x(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),dn(e,t)}}function Gx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),dn(e,t)}}function Vx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),dn(e,t)}}function Wx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Xx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),dn(e,t)}}function qx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),dn(e,t)}}function Yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),dn(e,t)}}function jx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(Pu.compareFunction=Ep,o=Pu):o=Fp,e.setTexture2D(t||o,s)}function Kx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zp,s)}function Zx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Hp,s)}function Jx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bp,s)}function Qx(n){switch(n){case 5126:return Ux;case 35664:return Nx;case 35665:return kx;case 35666:return Ox;case 35674:return Fx;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return Hx;case 35667:case 35671:return $x;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}function tw(n,t){n.uniform1fv(this.addr,t)}function ew(n,t){const e=mr(t,this.size,2);n.uniform2fv(this.addr,e)}function nw(n,t){const e=mr(t,this.size,3);n.uniform3fv(this.addr,e)}function iw(n,t){const e=mr(t,this.size,4);n.uniform4fv(this.addr,e)}function sw(n,t){const e=mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ow(n,t){const e=mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function rw(n,t){const e=mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function aw(n,t){n.uniform1iv(this.addr,t)}function lw(n,t){n.uniform2iv(this.addr,t)}function cw(n,t){n.uniform3iv(this.addr,t)}function dw(n,t){n.uniform4iv(this.addr,t)}function hw(n,t){n.uniform1uiv(this.addr,t)}function uw(n,t){n.uniform2uiv(this.addr,t)}function fw(n,t){n.uniform3uiv(this.addr,t)}function pw(n,t){n.uniform4uiv(this.addr,t)}function mw(n,t,e){const i=this.cache,s=t.length,o=Bl(e,s);cn(i,o)||(n.uniform1iv(this.addr,o),dn(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Fp,o[r])}function gw(n,t,e){const i=this.cache,s=t.length,o=Bl(e,s);cn(i,o)||(n.uniform1iv(this.addr,o),dn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||zp,o[r])}function _w(n,t,e){const i=this.cache,s=t.length,o=Bl(e,s);cn(i,o)||(n.uniform1iv(this.addr,o),dn(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Hp,o[r])}function vw(n,t,e){const i=this.cache,s=t.length,o=Bl(e,s);cn(i,o)||(n.uniform1iv(this.addr,o),dn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Bp,o[r])}function xw(n){switch(n){case 5126:return tw;case 35664:return ew;case 35665:return nw;case 35666:return iw;case 35674:return sw;case 35675:return ow;case 35676:return rw;case 5124:case 35670:return aw;case 35667:case 35671:return lw;case 35668:case 35672:return cw;case 35669:case 35673:return dw;case 5125:return hw;case 36294:return uw;case 36295:return fw;case 36296:return pw;case 35678:case 36198:case 36298:case 36306:case 35682:return mw;case 35679:case 36299:case 36307:return gw;case 35680:case 36300:case 36308:case 36293:return _w;case 36289:case 36303:case 36311:case 36292:return vw}}class ww{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Qx(e.type)}}class Mw{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xw(e.type)}}class yw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const Mc=/(\w+)(\])?(\[|\.)?/g;function Fu(n,t){n.seq.push(t),n.map[t.id]=t}function bw(n,t,e){const i=n.name,s=i.length;for(Mc.lastIndex=0;;){const o=Mc.exec(i),r=Mc.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Fu(e,c===void 0?new ww(a,n,t):new Mw(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new yw(a),Fu(e,h)),e=h}}}class il{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);bw(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Bu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Sw=37297;let Ew=0;function Tw(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const zu=new he;function Aw(n){Re._getMatrix(zu,Re.workingColorSpace,n);const t=`mat3( ${zu.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(n)){case Fl:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Hu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Tw(n.getShaderSource(t),r)}else return s}function Rw(n,t){const e=Aw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cw(n,t){let e;switch(t){case Xg:e="Linear";break;case qg:e="Reinhard";break;case Yg:e="Cineon";break;case fp:e="ACESFilmic";break;case Kg:e="AgX";break;case Zg:e="Neutral";break;case jg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ka=new F;function Iw(){Re.getLuminanceCoefficients(ka);const n=ka.x.toFixed(4),t=ka.y.toFixed(4),e=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function Pw(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Dw(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function kr(n){return n!==""}function $u(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Uw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Td(n){return n.replace(Uw,kw)}const Nw=new Map;function kw(n,t){let e=pe[t];if(e===void 0){const i=Nw.get(t);if(i!==void 0)e=pe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Td(e)}const Ow=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(n){return n.replace(Ow,Fw)}function Fw(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Wu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Bw(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===dp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gi&&(t="SHADOWMAP_TYPE_VSM"),t}function zw(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case Ol:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hw(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case nr:t="ENVMAP_MODE_REFRACTION";break}return t}function $w(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case up:t="ENVMAP_BLENDING_MULTIPLY";break;case Vg:t="ENVMAP_BLENDING_MIX";break;case Wg:t="ENVMAP_BLENDING_ADD";break}return t}function Gw(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Vw(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Bw(e),c=zw(e),d=Hw(e),h=$w(e),u=Gw(e),f=Lw(e),m=Pw(o),_=s.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(kr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(g=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ss?"#define TONE_MAPPING":"",e.toneMapping!==Ss?pe.tonemapping_pars_fragment:"",e.toneMapping!==Ss?Cw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Rw("linearToOutputTexel",e.outputColorSpace),Iw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),r=Td(r),r=$u(r,e),r=Gu(r,e),a=Td(a),a=$u(a,e),a=Gu(a,e),r=Vu(r),a=Vu(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+g+r,v=y+p+a,R=Bu(s,s.VERTEX_SHADER,x),A=Bu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(b){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(R).trim(),z=s.getShaderInfoLog(A).trim();let P=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,R,A);else{const X=Hu(s,R,"vertex"),V=Hu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+X+`
`+V)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||z==="")&&(B=!1);B&&(b.diagnostics={runnable:P,programLog:L,vertexShader:{log:N,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(R),s.deleteShader(A),C=new il(s,_),w=Dw(s,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Sw)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ew++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=A,this}let Ww=0;class Xw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new qw(t),e.set(t,i)),i}}class qw{constructor(t){this.id=Ww++,this.code=t,this.usedTimes=0}}function Yw(n,t,e,i,s,o,r){const a=new gh,l=new Xw,c=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,b,L,N){const z=L.fog,P=N.geometry,B=w.isMeshStandardMaterial?L.environment:null,X=(w.isMeshStandardMaterial?e:t).get(w.envMap||B),V=X&&X.mapping===Ol?X.image.height:null,lt=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const Et=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,yt=Et!==void 0?Et.length:0;let Vt=0;P.morphAttributes.position!==void 0&&(Vt=1),P.morphAttributes.normal!==void 0&&(Vt=2),P.morphAttributes.color!==void 0&&(Vt=3);let ae,j,_t,Dt;if(lt){const ft=yi[lt];ae=ft.vertexShader,j=ft.fragmentShader}else ae=w.vertexShader,j=w.fragmentShader,l.update(w),_t=l.getVertexShaderID(w),Dt=l.getFragmentShaderID(w);const Mt=n.getRenderTarget(),Yt=n.state.buffers.depth.getReversed(),jt=N.isInstancedMesh===!0,Zt=N.isBatchedMesh===!0,we=!!w.map,nt=!!w.matcap,pt=!!X,U=!!w.aoMap,Ht=!!w.lightMap,ht=!!w.bumpMap,Ut=!!w.normalMap,bt=!!w.displacementMap,Kt=!!w.emissiveMap,wt=!!w.metalnessMap,I=!!w.roughnessMap,E=w.anisotropy>0,W=w.clearcoat>0,tt=w.dispersion>0,rt=w.iridescence>0,Q=w.sheen>0,$t=w.transmission>0,At=E&&!!w.anisotropyMap,It=W&&!!w.clearcoatMap,ue=W&&!!w.clearcoatNormalMap,ut=W&&!!w.clearcoatRoughnessMap,Lt=rt&&!!w.iridescenceMap,Jt=rt&&!!w.iridescenceThicknessMap,ee=Q&&!!w.sheenColorMap,Ft=Q&&!!w.sheenRoughnessMap,ve=!!w.specularMap,ce=!!w.specularColorMap,De=!!w.specularIntensityMap,$=$t&&!!w.transmissionMap,Rt=$t&&!!w.thicknessMap,Y=!!w.gradientMap,it=!!w.alphaMap,H=w.alphaTest>0,q=!!w.alphaHash,et=!!w.extensions;let ot=Ss;w.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(ot=n.toneMapping);const st={shaderID:lt,shaderType:w.type,shaderName:w.name,vertexShader:ae,fragmentShader:j,defines:w.defines,customVertexShaderID:_t,customFragmentShaderID:Dt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Zt,batchingColor:Zt&&N._colorsTexture!==null,instancing:jt,instancingColor:jt&&N.instanceColor!==null,instancingMorph:jt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Mt===null?n.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:fr,alphaToCoverage:!!w.alphaToCoverage,map:we,matcap:nt,envMap:pt,envMapMode:pt&&X.mapping,envMapCubeUVHeight:V,aoMap:U,lightMap:Ht,bumpMap:ht,normalMap:Ut,displacementMap:u&&bt,emissiveMap:Kt,normalMapObjectSpace:Ut&&w.normalMapType===e0,normalMapTangentSpace:Ut&&w.normalMapType===Sp,metalnessMap:wt,roughnessMap:I,anisotropy:E,anisotropyMap:At,clearcoat:W,clearcoatMap:It,clearcoatNormalMap:ue,clearcoatRoughnessMap:ut,dispersion:tt,iridescence:rt,iridescenceMap:Lt,iridescenceThicknessMap:Jt,sheen:Q,sheenColorMap:ee,sheenRoughnessMap:Ft,specularMap:ve,specularColorMap:ce,specularIntensityMap:De,transmission:$t,transmissionMap:$,thicknessMap:Rt,gradientMap:Y,opaque:w.transparent===!1&&w.blending===Vo&&w.alphaToCoverage===!1,alphaMap:it,alphaTest:H,alphaHash:q,combine:w.combine,mapUv:we&&_(w.map.channel),aoMapUv:U&&_(w.aoMap.channel),lightMapUv:Ht&&_(w.lightMap.channel),bumpMapUv:ht&&_(w.bumpMap.channel),normalMapUv:Ut&&_(w.normalMap.channel),displacementMapUv:bt&&_(w.displacementMap.channel),emissiveMapUv:Kt&&_(w.emissiveMap.channel),metalnessMapUv:wt&&_(w.metalnessMap.channel),roughnessMapUv:I&&_(w.roughnessMap.channel),anisotropyMapUv:At&&_(w.anisotropyMap.channel),clearcoatMapUv:It&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&_(w.sheenRoughnessMap.channel),specularMapUv:ve&&_(w.specularMap.channel),specularColorMapUv:ce&&_(w.specularColorMap.channel),specularIntensityMapUv:De&&_(w.specularIntensityMap.channel),transmissionMapUv:$&&_(w.transmissionMap.channel),thicknessMapUv:Rt&&_(w.thicknessMap.channel),alphaMapUv:it&&_(w.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ut||E),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(we||it),fog:!!z,useFog:w.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Yt,skinning:N.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:we&&w.map.isVideoTexture===!0&&Re.getTransfer(w.map.colorSpace)===Ne,decodeVideoTextureEmissive:Kt&&w.emissiveMap.isVideoTexture===!0&&Re.getTransfer(w.emissiveMap.colorSpace)===Ne,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===gn,flipSided:w.side===In,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:et&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&w.extensions.multiDraw===!0||Zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const b in w.defines)M.push(b),M.push(w.defines[b]);return w.isRawShaderMaterial===!1&&(y(M,w),x(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const M=m[w.type];let b;if(M){const L=yi[M];b=L0.clone(L.uniforms)}else b=w.uniforms;return b}function R(w,M){let b;for(let L=0,N=d.length;L<N;L++){const z=d[L];if(z.cacheKey===M){b=z,++b.usedTimes;break}}return b===void 0&&(b=new Vw(n,M,w,o),d.push(b)),b}function A(w){if(--w.usedTimes===0){const M=d.indexOf(w);d[M]=d[d.length-1],d.pop(),w.destroy()}}function T(w){l.remove(w)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:A,releaseShaderCache:T,programs:d,dispose:C}}function jw(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Kw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Xu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function qu(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(h,u,f,m,_,g){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},n[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),t++,p}function a(h,u,f,m,_,g){const p=r(h,u,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,u,f,m,_,g){const p=r(h,u,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,u){e.length>1&&e.sort(h||Kw),i.length>1&&i.sort(u||Xu),s.length>1&&s.sort(u||Xu)}function d(){for(let h=t,u=n.length;h<u;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:d,sort:c}}function Zw(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new qu,n.set(i,[r])):s>=o.length?(r=new qu,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Jw(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ie};break;case"SpotLight":e={position:new F,direction:new F,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Qw(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let tM=0;function eM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function nM(n){const t=new Jw,e=Qw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const s=new F,o=new de,r=new de;function a(c){let d=0,h=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,y=0,x=0,v=0,R=0,A=0,T=0;c.sort(eM);for(let w=0,M=c.length;w<M;w++){const b=c[w],L=b.color,N=b.intensity,z=b.distance,P=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)d+=L.r*N,h+=L.g*N,u+=L.b*N;else if(b.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(b.sh.coefficients[B],N);T++}else if(b.isDirectionalLight){const B=t.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const X=b.shadow,V=e.get(b);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=P,i.directionalShadowMatrix[f]=b.shadow.matrix,y++}i.directional[f]=B,f++}else if(b.isSpotLight){const B=t.get(b);B.position.setFromMatrixPosition(b.matrixWorld),B.color.copy(L).multiplyScalar(N),B.distance=z,B.coneCos=Math.cos(b.angle),B.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),B.decay=b.decay,i.spot[_]=B;const X=b.shadow;if(b.map&&(i.spotLightMap[R]=b.map,R++,X.updateMatrices(b),b.castShadow&&A++),i.spotLightMatrix[_]=X.matrix,b.castShadow){const V=e.get(b);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=P,v++}_++}else if(b.isRectAreaLight){const B=t.get(b);B.color.copy(L).multiplyScalar(N),B.halfWidth.set(b.width*.5,0,0),B.halfHeight.set(0,b.height*.5,0),i.rectArea[g]=B,g++}else if(b.isPointLight){const B=t.get(b);if(B.color.copy(b.color).multiplyScalar(b.intensity),B.distance=b.distance,B.decay=b.decay,b.castShadow){const X=b.shadow,V=e.get(b);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=P,i.pointShadowMatrix[m]=b.shadow.matrix,x++}i.point[m]=B,m++}else if(b.isHemisphereLight){const B=t.get(b);B.skyColor.copy(b.color).multiplyScalar(N),B.groundColor.copy(b.groundColor).multiplyScalar(N),i.hemi[p]=B,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const C=i.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==x||C.numSpotShadows!==v||C.numSpotMaps!==R||C.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,C.directionalLength=f,C.pointLength=m,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=x,C.numSpotShadows=v,C.numSpotMaps=R,C.numLightProbes=T,i.version=tM++)}function l(c,d){let h=0,u=0,f=0,m=0,_=0;const g=d.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const v=i.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(x.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),r.identity(),o.copy(x.matrixWorld),o.premultiply(g),r.extractRotation(o),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),m++}else if(x.isPointLight){const v=i.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function Yu(n){const t=new nM(n),e=[],i=[];function s(d){c.camera=d,e.length=0,i.length=0}function o(d){e.push(d)}function r(d){i.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function iM(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Yu(n),t.set(s,[a])):o>=r.length?(a=new Yu(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class sM extends fa{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Qg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class oM extends fa{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const rM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aM=`uniform sampler2D shadow_pass;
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
}`;function lM(n,t,e){let i=new _h;const s=new xt,o=new xt,r=new Ze,a=new sM({depthPacking:t0}),l=new oM,c={},d=e.maxTextureSize,h={[es]:In,[In]:es,[gn]:gn},u=new Cs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:rM,fragmentShader:aM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new xn;m.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Wt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dp;let p=this.type;this.render=function(A,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const w=n.getRenderTarget(),M=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),L=n.state;L.setBlending(bs),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=p!==Gi&&this.type===Gi,z=p===Gi&&this.type!==Gi;for(let P=0,B=A.length;P<B;P++){const X=A[P],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const lt=V.getFrameExtents();if(s.multiply(lt),o.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/lt.x),s.x=o.x*lt.x,V.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/lt.y),s.y=o.y*lt.y,V.mapSize.y=o.y)),V.map===null||N===!0||z===!0){const yt=this.type!==Gi?{minFilter:Xn,magFilter:Xn}:{};V.map!==null&&V.map.dispose(),V.map=new to(s.x,s.y,yt),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const Et=V.getViewportCount();for(let yt=0;yt<Et;yt++){const Vt=V.getViewport(yt);r.set(o.x*Vt.x,o.y*Vt.y,o.x*Vt.z,o.y*Vt.w),L.viewport(r),V.updateMatrices(X,yt),i=V.getFrustum(),v(T,C,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===Gi&&y(V,C),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,M,b)};function y(A,T){const C=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new to(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,C,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,C,f,_,null)}function x(A,T,C,w){let M=null;const b=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)M=b;else if(M=C.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const L=M.uuid,N=T.uuid;let z=c[L];z===void 0&&(z={},c[L]=z);let P=z[N];P===void 0&&(P=M.clone(),z[N]=P,T.addEventListener("dispose",R)),M=P}if(M.visible=T.visible,M.wireframe=T.wireframe,w===Gi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:h[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=n.properties.get(M);L.light=C}return M}function v(A,T,C,w,M){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Gi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const N=t.update(A),z=A.material;if(Array.isArray(z)){const P=N.groups;for(let B=0,X=P.length;B<X;B++){const V=P[B],lt=z[V.materialIndex];if(lt&&lt.visible){const Et=x(A,lt,w,M);A.onBeforeShadow(n,A,T,C,N,Et,V),n.renderBufferDirect(C,null,N,Et,A,V),A.onAfterShadow(n,A,T,C,N,Et,V)}}}else if(z.visible){const P=x(A,z,w,M);A.onBeforeShadow(n,A,T,C,N,P,null),n.renderBufferDirect(C,null,N,P,A,null),A.onAfterShadow(n,A,T,C,N,P,null)}}const L=A.children;for(let N=0,z=L.length;N<z;N++)v(L[N],T,C,w,M)}function R(A){A.target.removeEventListener("dispose",R);for(const C in c){const w=c[C],M=A.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const cM={[Gc]:Vc,[Wc]:Yc,[Xc]:jc,[tr]:qc,[Vc]:Gc,[Yc]:Wc,[jc]:Xc,[qc]:tr};function dM(n,t){function e(){let $=!1;const Rt=new Ze;let Y=null;const it=new Ze(0,0,0,0);return{setMask:function(H){Y!==H&&!$&&(n.colorMask(H,H,H,H),Y=H)},setLocked:function(H){$=H},setClear:function(H,q,et,ot,st){st===!0&&(H*=ot,q*=ot,et*=ot),Rt.set(H,q,et,ot),it.equals(Rt)===!1&&(n.clearColor(H,q,et,ot),it.copy(Rt))},reset:function(){$=!1,Y=null,it.set(-1,0,0,0)}}}function i(){let $=!1,Rt=!1,Y=null,it=null,H=null;return{setReversed:function(q){if(Rt!==q){const et=t.get("EXT_clip_control");Rt?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const ot=H;H=null,this.setClear(ot)}Rt=q},getReversed:function(){return Rt},setTest:function(q){q?Mt(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(q){Y!==q&&!$&&(n.depthMask(q),Y=q)},setFunc:function(q){if(Rt&&(q=cM[q]),it!==q){switch(q){case Gc:n.depthFunc(n.NEVER);break;case Vc:n.depthFunc(n.ALWAYS);break;case Wc:n.depthFunc(n.LESS);break;case tr:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case qc:n.depthFunc(n.GEQUAL);break;case Yc:n.depthFunc(n.GREATER);break;case jc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=q}},setLocked:function(q){$=q},setClear:function(q){H!==q&&(Rt&&(q=1-q),n.clearDepth(q),H=q)},reset:function(){$=!1,Y=null,it=null,H=null,Rt=!1}}}function s(){let $=!1,Rt=null,Y=null,it=null,H=null,q=null,et=null,ot=null,st=null;return{setTest:function(ft){$||(ft?Mt(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(ft){Rt!==ft&&!$&&(n.stencilMask(ft),Rt=ft)},setFunc:function(ft,St,Pt){(Y!==ft||it!==St||H!==Pt)&&(n.stencilFunc(ft,St,Pt),Y=ft,it=St,H=Pt)},setOp:function(ft,St,Pt){(q!==ft||et!==St||ot!==Pt)&&(n.stencilOp(ft,St,Pt),q=ft,et=St,ot=Pt)},setLocked:function(ft){$=ft},setClear:function(ft){st!==ft&&(n.clearStencil(ft),st=ft)},reset:function(){$=!1,Rt=null,Y=null,it=null,H=null,q=null,et=null,ot=null,st=null}}}const o=new e,r=new i,a=new s,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,R=null,A=null,T=new ie(0,0,0),C=0,w=!1,M=null,b=null,L=null,N=null,z=null;const P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,X=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=X>=2);let lt=null,Et={};const yt=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),ae=new Ze().fromArray(yt),j=new Ze().fromArray(Vt);function _t($,Rt,Y,it){const H=new Uint8Array(4),q=n.createTexture();n.bindTexture($,q),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<Y;et++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Rt,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,H):n.texImage2D(Rt+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,H);return q}const Dt={};Dt[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Mt(n.DEPTH_TEST),r.setFunc(tr),ht(!1),Ut(Qh),Mt(n.CULL_FACE),U(bs);function Mt($){d[$]!==!0&&(n.enable($),d[$]=!0)}function Yt($){d[$]!==!1&&(n.disable($),d[$]=!1)}function jt($,Rt){return h[$]!==Rt?(n.bindFramebuffer($,Rt),h[$]=Rt,$===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Rt),$===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Zt($,Rt){let Y=f,it=!1;if($){Y=u.get(Rt),Y===void 0&&(Y=[],u.set(Rt,Y));const H=$.textures;if(Y.length!==H.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let q=0,et=H.length;q<et;q++)Y[q]=n.COLOR_ATTACHMENT0+q;Y.length=H.length,it=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,it=!0);it&&n.drawBuffers(Y)}function we($){return m!==$?(n.useProgram($),m=$,!0):!1}const nt={[$s]:n.FUNC_ADD,[Ag]:n.FUNC_SUBTRACT,[Rg]:n.FUNC_REVERSE_SUBTRACT};nt[Cg]=n.MIN,nt[Ig]=n.MAX;const pt={[Lg]:n.ZERO,[Pg]:n.ONE,[Dg]:n.SRC_COLOR,[Hc]:n.SRC_ALPHA,[Bg]:n.SRC_ALPHA_SATURATE,[Og]:n.DST_COLOR,[Ng]:n.DST_ALPHA,[Ug]:n.ONE_MINUS_SRC_COLOR,[$c]:n.ONE_MINUS_SRC_ALPHA,[Fg]:n.ONE_MINUS_DST_COLOR,[kg]:n.ONE_MINUS_DST_ALPHA,[zg]:n.CONSTANT_COLOR,[Hg]:n.ONE_MINUS_CONSTANT_COLOR,[$g]:n.CONSTANT_ALPHA,[Gg]:n.ONE_MINUS_CONSTANT_ALPHA};function U($,Rt,Y,it,H,q,et,ot,st,ft){if($===bs){_===!0&&(Yt(n.BLEND),_=!1);return}if(_===!1&&(Mt(n.BLEND),_=!0),$!==Tg){if($!==g||ft!==w){if((p!==$s||v!==$s)&&(n.blendEquation(n.FUNC_ADD),p=$s,v=$s),ft)switch($){case Vo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zc:n.blendFunc(n.ONE,n.ONE);break;case tu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Vo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case tu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}y=null,x=null,R=null,A=null,T.set(0,0,0),C=0,g=$,w=ft}return}H=H||Rt,q=q||Y,et=et||it,(Rt!==p||H!==v)&&(n.blendEquationSeparate(nt[Rt],nt[H]),p=Rt,v=H),(Y!==y||it!==x||q!==R||et!==A)&&(n.blendFuncSeparate(pt[Y],pt[it],pt[q],pt[et]),y=Y,x=it,R=q,A=et),(ot.equals(T)===!1||st!==C)&&(n.blendColor(ot.r,ot.g,ot.b,st),T.copy(ot),C=st),g=$,w=!1}function Ht($,Rt){$.side===gn?Yt(n.CULL_FACE):Mt(n.CULL_FACE);let Y=$.side===In;Rt&&(Y=!Y),ht(Y),$.blending===Vo&&$.transparent===!1?U(bs):U($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),r.setFunc($.depthFunc),r.setTest($.depthTest),r.setMask($.depthWrite),o.setMask($.colorWrite);const it=$.stencilWrite;a.setTest(it),it&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Kt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht($){M!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),M=$)}function Ut($){$!==Sg?(Mt(n.CULL_FACE),$!==b&&($===Qh?n.cullFace(n.BACK):$===Eg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),b=$}function bt($){$!==L&&(B&&n.lineWidth($),L=$)}function Kt($,Rt,Y){$?(Mt(n.POLYGON_OFFSET_FILL),(N!==Rt||z!==Y)&&(n.polygonOffset(Rt,Y),N=Rt,z=Y)):Yt(n.POLYGON_OFFSET_FILL)}function wt($){$?Mt(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function I($){$===void 0&&($=n.TEXTURE0+P-1),lt!==$&&(n.activeTexture($),lt=$)}function E($,Rt,Y){Y===void 0&&(lt===null?Y=n.TEXTURE0+P-1:Y=lt);let it=Et[Y];it===void 0&&(it={type:void 0,texture:void 0},Et[Y]=it),(it.type!==$||it.texture!==Rt)&&(lt!==Y&&(n.activeTexture(Y),lt=Y),n.bindTexture($,Rt||Dt[$]),it.type=$,it.texture=Rt)}function W(){const $=Et[lt];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function tt(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function $t(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function At(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function It(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ue(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ut(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Lt(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Jt(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ee($){ae.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),ae.copy($))}function Ft($){j.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),j.copy($))}function ve($,Rt){let Y=c.get(Rt);Y===void 0&&(Y=new WeakMap,c.set(Rt,Y));let it=Y.get($);it===void 0&&(it=n.getUniformBlockIndex(Rt,$.name),Y.set($,it))}function ce($,Rt){const it=c.get(Rt).get($);l.get(Rt)!==it&&(n.uniformBlockBinding(Rt,it,$.__bindingPointIndex),l.set(Rt,it))}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},lt=null,Et={},h={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,R=null,A=null,T=new ie(0,0,0),C=0,w=!1,M=null,b=null,L=null,N=null,z=null,ae.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Mt,disable:Yt,bindFramebuffer:jt,drawBuffers:Zt,useProgram:we,setBlending:U,setMaterial:Ht,setFlipSided:ht,setCullFace:Ut,setLineWidth:bt,setPolygonOffset:Kt,setScissorTest:wt,activeTexture:I,bindTexture:E,unbindTexture:W,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:Lt,texImage3D:Jt,updateUBOMapping:ve,uniformBlockBinding:ce,texStorage2D:ue,texStorage3D:ut,texSubImage2D:Q,texSubImage3D:$t,compressedTexSubImage2D:At,compressedTexSubImage3D:It,scissor:ee,viewport:Ft,reset:De}}function ju(n,t,e,i){const s=hM(i);switch(e){case vp:return n*t;case wp:return n*t;case Mp:return n*t*2;case hh:return n*t/s.components*s.byteLength;case uh:return n*t/s.components*s.byteLength;case yp:return n*t*2/s.components*s.byteLength;case fh:return n*t*2/s.components*s.byteLength;case xp:return n*t*3/s.components*s.byteLength;case mi:return n*t*4/s.components*s.byteLength;case ph:return n*t*4/s.components*s.byteLength;case Za:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qa:case tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case td:case nd:return Math.max(n,16)*Math.max(t,8)/4;case Qc:case ed:return Math.max(n,8)*Math.max(t,8)/2;case id:case sd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case od:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ad:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ld:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cd:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case dd:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case hd:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ud:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case fd:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case pd:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case md:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case gd:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case _d:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case vd:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xd:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case el:case wd:case Md:return Math.ceil(n/4)*Math.ceil(t/4)*16;case bp:case yd:return Math.ceil(n/4)*Math.ceil(t/4)*8;case bd:case Sd:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hM(n){switch(n){case ns:case mp:return{byteLength:1,components:1};case Yr:case gp:case ha:return{byteLength:2,components:1};case ch:case dh:return{byteLength:2,components:4};case Qs:case lh:case Ai:return{byteLength:4,components:1};case _p:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function uM(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return f?new OffscreenCanvas(I,E):fl("canvas")}function _(I,E,W){let tt=1;const rt=wt(I);if((rt.width>W||rt.height>W)&&(tt=W/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Q=Math.floor(tt*rt.width),$t=Math.floor(tt*rt.height);h===void 0&&(h=m(Q,$t));const At=E?m(Q,$t):h;return At.width=Q,At.height=$t,At.getContext("2d").drawImage(I,0,0,Q,$t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+$t+")."),At}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(I,E,W,tt,rt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=E;if(E===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),E===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),E===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),E===n.RGBA){const $t=rt?Fl:Re.getTransfer(tt);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=$t===Ne?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(I,E){let W;return I?E===null||E===Qs||E===ir?W=n.DEPTH24_STENCIL8:E===Ai?W=n.DEPTH32F_STENCIL8:E===Yr&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Qs||E===ir?W=n.DEPTH_COMPONENT24:E===Ai?W=n.DEPTH_COMPONENT32F:E===Yr&&(W=n.DEPTH_COMPONENT16),W}function R(I,E){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Xn&&I.minFilter!==Ti?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function A(I){const E=I.target;E.removeEventListener("dispose",A),C(E),E.isVideoTexture&&d.delete(E)}function T(I){const E=I.target;E.removeEventListener("dispose",T),M(E)}function C(I){const E=i.get(I);if(E.__webglInit===void 0)return;const W=I.source,tt=u.get(W);if(tt){const rt=tt[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(I),Object.keys(tt).length===0&&u.delete(W)}i.remove(I)}function w(I){const E=i.get(I);n.deleteTexture(E.__webglTexture);const W=I.source,tt=u.get(W);delete tt[E.__cacheKey],r.memory.textures--}function M(I){const E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let rt=0;rt<E.__webglFramebuffer[tt].length;rt++)n.deleteFramebuffer(E.__webglFramebuffer[tt][rt]);else n.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)n.deleteFramebuffer(E.__webglFramebuffer[tt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const W=I.textures;for(let tt=0,rt=W.length;tt<rt;tt++){const Q=i.get(W[tt]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),r.memory.textures--),i.remove(W[tt])}i.remove(I)}let b=0;function L(){b=0}function N(){const I=b;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),b+=1,I}function z(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function P(I,E){const W=i.get(I);if(I.isVideoTexture&&bt(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){const tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(W,I,E);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function B(I,E){const W=i.get(I);if(I.version>0&&W.__version!==I.version){j(W,I,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function X(I,E){const W=i.get(I);if(I.version>0&&W.__version!==I.version){j(W,I,E);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function V(I,E){const W=i.get(I);if(I.version>0&&W.__version!==I.version){_t(W,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}const lt={[ii]:n.REPEAT,[Xs]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},Et={[Xn]:n.NEAREST,[Jg]:n.NEAREST_MIPMAP_NEAREST,[ga]:n.NEAREST_MIPMAP_LINEAR,[Ti]:n.LINEAR,[Yl]:n.LINEAR_MIPMAP_NEAREST,[qs]:n.LINEAR_MIPMAP_LINEAR},yt={[n0]:n.NEVER,[l0]:n.ALWAYS,[i0]:n.LESS,[Ep]:n.LEQUAL,[s0]:n.EQUAL,[a0]:n.GEQUAL,[o0]:n.GREATER,[r0]:n.NOTEQUAL};function Vt(I,E){if(E.type===Ai&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ti||E.magFilter===Yl||E.magFilter===ga||E.magFilter===qs||E.minFilter===Ti||E.minFilter===Yl||E.minFilter===ga||E.minFilter===qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,lt[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,lt[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,lt[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Et[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Et[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,yt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Xn||E.minFilter!==ga&&E.minFilter!==qs||E.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ae(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",A));const tt=E.source;let rt=u.get(tt);rt===void 0&&(rt={},u.set(tt,rt));const Q=z(E);if(Q!==I.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,W=!0),rt[Q].usedTimes++;const $t=rt[I.__cacheKey];$t!==void 0&&(rt[I.__cacheKey].usedTimes--,$t.usedTimes===0&&w(E)),I.__cacheKey=Q,I.__webglTexture=rt[Q].texture}return W}function j(I,E,W){let tt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=n.TEXTURE_3D);const rt=ae(I,E),Q=E.source;e.bindTexture(tt,I.__webglTexture,n.TEXTURE0+W);const $t=i.get(Q);if(Q.version!==$t.__version||rt===!0){e.activeTexture(n.TEXTURE0+W);const At=Re.getPrimaries(Re.workingColorSpace),It=E.colorSpace===xs?null:Re.getPrimaries(E.colorSpace),ue=E.colorSpace===xs||At===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ut=_(E.image,!1,s.maxTextureSize);ut=Kt(E,ut);const Lt=o.convert(E.format,E.colorSpace),Jt=o.convert(E.type);let ee=x(E.internalFormat,Lt,Jt,E.colorSpace,E.isVideoTexture);Vt(tt,E);let Ft;const ve=E.mipmaps,ce=E.isVideoTexture!==!0,De=$t.__version===void 0||rt===!0,$=Q.dataReady,Rt=R(E,ut);if(E.isDepthTexture)ee=v(E.format===sr,E.type),De&&(ce?e.texStorage2D(n.TEXTURE_2D,1,ee,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,ee,ut.width,ut.height,0,Lt,Jt,null));else if(E.isDataTexture)if(ve.length>0){ce&&De&&e.texStorage2D(n.TEXTURE_2D,Rt,ee,ve[0].width,ve[0].height);for(let Y=0,it=ve.length;Y<it;Y++)Ft=ve[Y],ce?$&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Ft.width,Ft.height,Lt,Jt,Ft.data):e.texImage2D(n.TEXTURE_2D,Y,ee,Ft.width,Ft.height,0,Lt,Jt,Ft.data);E.generateMipmaps=!1}else ce?(De&&e.texStorage2D(n.TEXTURE_2D,Rt,ee,ut.width,ut.height),$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut.width,ut.height,Lt,Jt,ut.data)):e.texImage2D(n.TEXTURE_2D,0,ee,ut.width,ut.height,0,Lt,Jt,ut.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ce&&De&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,ee,ve[0].width,ve[0].height,ut.depth);for(let Y=0,it=ve.length;Y<it;Y++)if(Ft=ve[Y],E.format!==mi)if(Lt!==null)if(ce){if($)if(E.layerUpdates.size>0){const H=ju(Ft.width,Ft.height,E.format,E.type);for(const q of E.layerUpdates){const et=Ft.data.subarray(q*H/Ft.data.BYTES_PER_ELEMENT,(q+1)*H/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,q,Ft.width,Ft.height,1,Lt,et)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Ft.width,Ft.height,ut.depth,Lt,Ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,ee,Ft.width,Ft.height,ut.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?$&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Ft.width,Ft.height,ut.depth,Lt,Jt,Ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,ee,Ft.width,Ft.height,ut.depth,0,Lt,Jt,Ft.data)}else{ce&&De&&e.texStorage2D(n.TEXTURE_2D,Rt,ee,ve[0].width,ve[0].height);for(let Y=0,it=ve.length;Y<it;Y++)Ft=ve[Y],E.format!==mi?Lt!==null?ce?$&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,Ft.width,Ft.height,Lt,Ft.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,ee,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?$&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Ft.width,Ft.height,Lt,Jt,Ft.data):e.texImage2D(n.TEXTURE_2D,Y,ee,Ft.width,Ft.height,0,Lt,Jt,Ft.data)}else if(E.isDataArrayTexture)if(ce){if(De&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,ee,ut.width,ut.height,ut.depth),$)if(E.layerUpdates.size>0){const Y=ju(ut.width,ut.height,E.format,E.type);for(const it of E.layerUpdates){const H=ut.data.subarray(it*Y/ut.data.BYTES_PER_ELEMENT,(it+1)*Y/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,ut.width,ut.height,1,Lt,Jt,H)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Lt,Jt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,ut.width,ut.height,ut.depth,0,Lt,Jt,ut.data);else if(E.isData3DTexture)ce?(De&&e.texStorage3D(n.TEXTURE_3D,Rt,ee,ut.width,ut.height,ut.depth),$&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Lt,Jt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,ee,ut.width,ut.height,ut.depth,0,Lt,Jt,ut.data);else if(E.isFramebufferTexture){if(De)if(ce)e.texStorage2D(n.TEXTURE_2D,Rt,ee,ut.width,ut.height);else{let Y=ut.width,it=ut.height;for(let H=0;H<Rt;H++)e.texImage2D(n.TEXTURE_2D,H,ee,Y,it,0,Lt,Jt,null),Y>>=1,it>>=1}}else if(ve.length>0){if(ce&&De){const Y=wt(ve[0]);e.texStorage2D(n.TEXTURE_2D,Rt,ee,Y.width,Y.height)}for(let Y=0,it=ve.length;Y<it;Y++)Ft=ve[Y],ce?$&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Lt,Jt,Ft):e.texImage2D(n.TEXTURE_2D,Y,ee,Lt,Jt,Ft);E.generateMipmaps=!1}else if(ce){if(De){const Y=wt(ut);e.texStorage2D(n.TEXTURE_2D,Rt,ee,Y.width,Y.height)}$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,Jt,ut)}else e.texImage2D(n.TEXTURE_2D,0,ee,Lt,Jt,ut);g(E)&&p(tt),$t.__version=Q.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function _t(I,E,W){if(E.image.length!==6)return;const tt=ae(I,E),rt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);const Q=i.get(rt);if(rt.version!==Q.__version||tt===!0){e.activeTexture(n.TEXTURE0+W);const $t=Re.getPrimaries(Re.workingColorSpace),At=E.colorSpace===xs?null:Re.getPrimaries(E.colorSpace),It=E.colorSpace===xs||$t===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const ue=E.isCompressedTexture||E.image[0].isCompressedTexture,ut=E.image[0]&&E.image[0].isDataTexture,Lt=[];for(let it=0;it<6;it++)!ue&&!ut?Lt[it]=_(E.image[it],!0,s.maxCubemapSize):Lt[it]=ut?E.image[it].image:E.image[it],Lt[it]=Kt(E,Lt[it]);const Jt=Lt[0],ee=o.convert(E.format,E.colorSpace),Ft=o.convert(E.type),ve=x(E.internalFormat,ee,Ft,E.colorSpace),ce=E.isVideoTexture!==!0,De=Q.__version===void 0||tt===!0,$=rt.dataReady;let Rt=R(E,Jt);Vt(n.TEXTURE_CUBE_MAP,E);let Y;if(ue){ce&&De&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,ve,Jt.width,Jt.height);for(let it=0;it<6;it++){Y=Lt[it].mipmaps;for(let H=0;H<Y.length;H++){const q=Y[H];E.format!==mi?ee!==null?ce?$&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,H,0,0,q.width,q.height,ee,q.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,H,ve,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,H,0,0,q.width,q.height,ee,Ft,q.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,H,ve,q.width,q.height,0,ee,Ft,q.data)}}}else{if(Y=E.mipmaps,ce&&De){Y.length>0&&Rt++;const it=wt(Lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,ve,it.width,it.height)}for(let it=0;it<6;it++)if(ut){ce?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Lt[it].width,Lt[it].height,ee,Ft,Lt[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ve,Lt[it].width,Lt[it].height,0,ee,Ft,Lt[it].data);for(let H=0;H<Y.length;H++){const et=Y[H].image[it].image;ce?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,H+1,0,0,et.width,et.height,ee,Ft,et.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,H+1,ve,et.width,et.height,0,ee,Ft,et.data)}}else{ce?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,ee,Ft,Lt[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ve,ee,Ft,Lt[it]);for(let H=0;H<Y.length;H++){const q=Y[H];ce?$&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,H+1,0,0,ee,Ft,q.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,H+1,ve,ee,Ft,q.image[it])}}}g(E)&&p(n.TEXTURE_CUBE_MAP),Q.__version=rt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Dt(I,E,W,tt,rt,Q){const $t=o.convert(W.format,W.colorSpace),At=o.convert(W.type),It=x(W.internalFormat,$t,At,W.colorSpace),ue=i.get(E),ut=i.get(W);if(ut.__renderTarget=E,!ue.__hasExternalTextures){const Lt=Math.max(1,E.width>>Q),Jt=Math.max(1,E.height>>Q);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,It,Lt,Jt,E.depth,0,$t,At,null):e.texImage2D(rt,Q,It,Lt,Jt,0,$t,At,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Ut(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,rt,ut.__webglTexture,0,ht(E)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,rt,ut.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(I,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){const tt=E.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,Q=v(E.stencilBuffer,rt),$t=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=ht(E);Ut(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,Q,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,Q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Q,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$t,n.RENDERBUFFER,I)}else{const tt=E.textures;for(let rt=0;rt<tt.length;rt++){const Q=tt[rt],$t=o.convert(Q.format,Q.colorSpace),At=o.convert(Q.type),It=x(Q.internalFormat,$t,At,Q.colorSpace),ue=ht(E);W&&Ut(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,It,E.width,E.height):Ut(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,It,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,It,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=i.get(E.depthTexture);tt.__renderTarget=E,(!tt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),P(E.depthTexture,0);const rt=tt.__webglTexture,Q=ht(E);if(E.depthTexture.format===Wo)Ut(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(E.depthTexture.format===sr)Ut(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function jt(I){const E=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const tt=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){const rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=tt}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Yt(E.__webglFramebuffer,I)}else if(W){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=n.createRenderbuffer(),Mt(E.__webglDepthbuffer[tt],I,!1);else{const rt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Mt(E.__webglDepthbuffer,I,!1);else{const tt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(I,E,W){const tt=i.get(I);E!==void 0&&Dt(tt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&jt(I)}function we(I){const E=I.texture,W=i.get(I),tt=i.get(E);I.addEventListener("dispose",T);const rt=I.textures,Q=I.isWebGLCubeRenderTarget===!0,$t=rt.length>1;if($t||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=E.version,r.memory.textures++),Q){W.__webglFramebuffer=[];for(let At=0;At<6;At++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[At]=[];for(let It=0;It<E.mipmaps.length;It++)W.__webglFramebuffer[At][It]=n.createFramebuffer()}else W.__webglFramebuffer[At]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let At=0;At<E.mipmaps.length;At++)W.__webglFramebuffer[At]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if($t)for(let At=0,It=rt.length;At<It;At++){const ue=i.get(rt[At]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),r.memory.textures++)}if(I.samples>0&&Ut(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let At=0;At<rt.length;At++){const It=rt[At];W.__webglColorRenderbuffer[At]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[At]);const ue=o.convert(It.format,It.colorSpace),ut=o.convert(It.type),Lt=x(It.internalFormat,ue,ut,It.colorSpace,I.isXRRenderTarget===!0),Jt=ht(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,Lt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,W.__webglColorRenderbuffer[At])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,E);for(let At=0;At<6;At++)if(E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)Dt(W.__webglFramebuffer[At][It],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+At,It);else Dt(W.__webglFramebuffer[At],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);g(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($t){for(let At=0,It=rt.length;At<It;At++){const ue=rt[At],ut=i.get(ue);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture),Vt(n.TEXTURE_2D,ue),Dt(W.__webglFramebuffer,I,ue,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,0),g(ue)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let At=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(At=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(At,tt.__webglTexture),Vt(At,E),E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)Dt(W.__webglFramebuffer[It],I,E,n.COLOR_ATTACHMENT0,At,It);else Dt(W.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,At,0);g(E)&&p(At),e.unbindTexture()}I.depthBuffer&&jt(I)}function nt(I){const E=I.textures;for(let W=0,tt=E.length;W<tt;W++){const rt=E[W];if(g(rt)){const Q=y(I),$t=i.get(rt).__webglTexture;e.bindTexture(Q,$t),p(Q),e.unbindTexture()}}}const pt=[],U=[];function Ht(I){if(I.samples>0){if(Ut(I)===!1){const E=I.textures,W=I.width,tt=I.height;let rt=n.COLOR_BUFFER_BIT;const Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$t=i.get(I),At=E.length>1;if(At)for(let It=0;It<E.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let It=0;It<E.length;It++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),At){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$t.__webglColorRenderbuffer[It]);const ue=i.get(E[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,W,tt,0,0,W,tt,rt,n.NEAREST),l===!0&&(pt.length=0,U.length=0,pt.push(n.COLOR_ATTACHMENT0+It),I.depthBuffer&&I.resolveDepthBuffer===!1&&(pt.push(Q),U.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),At)for(let It=0;It<E.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,$t.__webglColorRenderbuffer[It]);const ue=i.get(E[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,$t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,ue,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ht(I){return Math.min(s.maxSamples,I.samples)}function Ut(I){const E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function bt(I){const E=r.render.frame;d.get(I)!==E&&(d.set(I,E),I.update())}function Kt(I,E){const W=I.colorSpace,tt=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==fr&&W!==xs&&(Re.getTransfer(W)===Ne?(tt!==mi||rt!==ns)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function wt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=P,this.setTexture2DArray=B,this.setTexture3D=X,this.setTextureCube=V,this.rebindTextures=Zt,this.setupRenderTarget=we,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Ut}function fM(n,t){function e(i,s=xs){let o;const r=Re.getTransfer(s);if(i===ns)return n.UNSIGNED_BYTE;if(i===ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_p)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mp)return n.BYTE;if(i===gp)return n.SHORT;if(i===Yr)return n.UNSIGNED_SHORT;if(i===lh)return n.INT;if(i===Qs)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===ha)return n.HALF_FLOAT;if(i===vp)return n.ALPHA;if(i===xp)return n.RGB;if(i===mi)return n.RGBA;if(i===wp)return n.LUMINANCE;if(i===Mp)return n.LUMINANCE_ALPHA;if(i===Wo)return n.DEPTH_COMPONENT;if(i===sr)return n.DEPTH_STENCIL;if(i===hh)return n.RED;if(i===uh)return n.RED_INTEGER;if(i===yp)return n.RG;if(i===fh)return n.RG_INTEGER;if(i===ph)return n.RGBA_INTEGER;if(i===Za||i===Ja||i===Qa||i===tl)if(r===Ne)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Za)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Za)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qc||i===td||i===ed||i===nd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Qc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===td)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ed)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===id||i===sd||i===od)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===id||i===sd)return r===Ne?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===od)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rd||i===ad||i===ld||i===cd||i===dd||i===hd||i===ud||i===fd||i===pd||i===md||i===gd||i===_d||i===vd||i===xd)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===rd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ad)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ld)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ud)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===md)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_d)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xd)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===el||i===wd||i===Md)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===el)return r===Ne?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Md)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bp||i===yd||i===bd||i===Sd)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===el)return o.COMPRESSED_RED_RGTC1_EXT;if(i===yd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bd)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class pM extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Qn extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mM={type:"move"};class yc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Qn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const gM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_M=`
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

}`;class vM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Sn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Cs({vertexShader:gM,fragmentShader:_M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xM extends lo{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,m=null;const _=new vM,g=e.getContextAttributes();let p=null,y=null;const x=[],v=[],R=new xt;let A=null;const T=new ni;T.viewport=new Ze;const C=new ni;C.viewport=new Ze;const w=[T,C],M=new pM;let b=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let _t=x[j];return _t===void 0&&(_t=new yc,x[j]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(j){let _t=x[j];return _t===void 0&&(_t=new yc,x[j]=_t),_t.getGripSpace()},this.getHand=function(j){let _t=x[j];return _t===void 0&&(_t=new yc,x[j]=_t),_t.getHandSpace()};function N(j){const _t=v.indexOf(j.inputSource);if(_t===-1)return;const Dt=x[_t];Dt!==void 0&&(Dt.update(j.inputSource,j.frame,c||r),Dt.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",P);for(let j=0;j<x.length;j++){const _t=v[j];_t!==null&&(v[j]=null,x[j].disconnect(_t))}b=null,L=null,_.reset(),t.setRenderTarget(p),f=null,u=null,h=null,s=null,y=null,ae.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const _t={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new to(f.framebufferWidth,f.framebufferHeight,{format:mi,type:ns,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let _t=null,Dt=null,Mt=null;g.depth&&(Mt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=g.stencil?sr:Wo,Dt=g.stencil?ir:Qs);const Yt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(Yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new to(u.textureWidth,u.textureHeight,{format:mi,type:ns,depthTexture:new Op(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function P(j){for(let _t=0;_t<j.removed.length;_t++){const Dt=j.removed[_t],Mt=v.indexOf(Dt);Mt>=0&&(v[Mt]=null,x[Mt].disconnect(Dt))}for(let _t=0;_t<j.added.length;_t++){const Dt=j.added[_t];let Mt=v.indexOf(Dt);if(Mt===-1){for(let jt=0;jt<x.length;jt++)if(jt>=v.length){v.push(Dt),Mt=jt;break}else if(v[jt]===null){v[jt]=Dt,Mt=jt;break}if(Mt===-1)break}const Yt=x[Mt];Yt&&Yt.connect(Dt)}}const B=new F,X=new F;function V(j,_t,Dt){B.setFromMatrixPosition(_t.matrixWorld),X.setFromMatrixPosition(Dt.matrixWorld);const Mt=B.distanceTo(X),Yt=_t.projectionMatrix.elements,jt=Dt.projectionMatrix.elements,Zt=Yt[14]/(Yt[10]-1),we=Yt[14]/(Yt[10]+1),nt=(Yt[9]+1)/Yt[5],pt=(Yt[9]-1)/Yt[5],U=(Yt[8]-1)/Yt[0],Ht=(jt[8]+1)/jt[0],ht=Zt*U,Ut=Zt*Ht,bt=Mt/(-U+Ht),Kt=bt*-U;if(_t.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Kt),j.translateZ(bt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Yt[10]===-1)j.projectionMatrix.copy(_t.projectionMatrix),j.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{const wt=Zt+bt,I=we+bt,E=ht-Kt,W=Ut+(Mt-Kt),tt=nt*we/I*wt,rt=pt*we/I*wt;j.projectionMatrix.makePerspective(E,W,tt,rt,wt,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function lt(j,_t){_t===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(_t.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let _t=j.near,Dt=j.far;_.texture!==null&&(_.depthNear>0&&(_t=_.depthNear),_.depthFar>0&&(Dt=_.depthFar)),M.near=C.near=T.near=_t,M.far=C.far=T.far=Dt,(b!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,L=M.far),T.layers.mask=j.layers.mask|2,C.layers.mask=j.layers.mask|4,M.layers.mask=T.layers.mask|C.layers.mask;const Mt=j.parent,Yt=M.cameras;lt(M,Mt);for(let jt=0;jt<Yt.length;jt++)lt(Yt[jt],Mt);Yt.length===2?V(M,T,C):M.projectionMatrix.copy(T.projectionMatrix),Et(j,M,Mt)};function Et(j,_t,Dt){Dt===null?j.matrix.copy(_t.matrixWorld):(j.matrix.copy(Dt.matrixWorld),j.matrix.invert(),j.matrix.multiply(_t.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(_t.projectionMatrix),j.projectionMatrixInverse.copy(_t.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ed*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let yt=null;function Vt(j,_t){if(d=_t.getViewerPose(c||r),m=_t,d!==null){const Dt=d.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Mt=!1;Dt.length!==M.cameras.length&&(M.cameras.length=0,Mt=!0);for(let jt=0;jt<Dt.length;jt++){const Zt=Dt[jt];let we=null;if(f!==null)we=f.getViewport(Zt);else{const pt=h.getViewSubImage(u,Zt);we=pt.viewport,jt===0&&(t.setRenderTargetTextures(y,pt.colorTexture,u.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(y))}let nt=w[jt];nt===void 0&&(nt=new ni,nt.layers.enable(jt),nt.viewport=new Ze,w[jt]=nt),nt.matrix.fromArray(Zt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Zt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(we.x,we.y,we.width,we.height),jt===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Mt===!0&&M.cameras.push(nt)}const Yt=s.enabledFeatures;if(Yt&&Yt.includes("depth-sensing")){const jt=h.getDepthInformation(Dt[0]);jt&&jt.isValid&&jt.texture&&_.init(t,jt,s.renderState)}}for(let Dt=0;Dt<x.length;Dt++){const Mt=v[Dt],Yt=x[Dt];Mt!==null&&Yt!==void 0&&Yt.update(Mt,_t,c||r)}yt&&yt(j,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),m=null}const ae=new Np;ae.setAnimationLoop(Vt),this.setAnimationLoop=function(j){yt=j},this.dispose=function(){}}}const Fs=new Ni,wM=new de;function MM(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Pp(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),h(g,p)):p.isMeshPhongMaterial?(o(g,p),d(g,p)):p.isMeshStandardMaterial?(o(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),_(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===In&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===In&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,v=y.envMapRotation;x&&(g.envMap.value=x,Fs.copy(v),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),g.envMapRotation.value.setFromMatrix4(wM.makeRotationFromEuler(Fs)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===In&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yM(n,t,e,i){let s={},o={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const v=x.program;i.uniformBlockBinding(y,v)}function c(y,x){let v=s[y.id];v===void 0&&(m(y),v=d(y),s[y.id]=v,y.addEventListener("dispose",g));const R=x.program;i.updateUBOMapping(y,R);const A=t.render.frame;o[y.id]!==A&&(u(y),o[y.id]=A)}function d(y){const x=h();y.__bindingPointIndex=x;const v=n.createBuffer(),R=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const x=s[y.id],v=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let A=0,T=v.length;A<T;A++){const C=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,M=C.length;w<M;w++){const b=C[w];if(f(b,A,w,R)===!0){const L=b.__offset,N=Array.isArray(b.value)?b.value:[b.value];let z=0;for(let P=0;P<N.length;P++){const B=N[P],X=_(B);typeof B=="number"||typeof B=="boolean"?(b.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,L+z,b.__data)):B.isMatrix3?(b.__data[0]=B.elements[0],b.__data[1]=B.elements[1],b.__data[2]=B.elements[2],b.__data[3]=0,b.__data[4]=B.elements[3],b.__data[5]=B.elements[4],b.__data[6]=B.elements[5],b.__data[7]=0,b.__data[8]=B.elements[6],b.__data[9]=B.elements[7],b.__data[10]=B.elements[8],b.__data[11]=0):(B.toArray(b.__data,z),z+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,x,v,R){const A=y.value,T=x+"_"+v;if(R[T]===void 0)return typeof A=="number"||typeof A=="boolean"?R[T]=A:R[T]=A.clone(),!0;{const C=R[T];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return R[T]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function m(y){const x=y.uniforms;let v=0;const R=16;for(let T=0,C=x.length;T<C;T++){const w=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,b=w.length;M<b;M++){const L=w[M],N=Array.isArray(L.value)?L.value:[L.value];for(let z=0,P=N.length;z<P;z++){const B=N[z],X=_(B),V=v%R,lt=V%X.boundary,Et=V+lt;v+=lt,Et!==0&&R-Et<X.storage&&(v+=R-Et),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=X.storage}}}const A=v%R;return A>0&&(v+=R-A),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const v=r.indexOf(x.__bindingPointIndex);r.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete o[x.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}class bM{constructor(t={}){const{canvas:e=h0(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=Ss,this.toneMappingExposure=1;const v=this;let R=!1,A=0,T=0,C=null,w=-1,M=null;const b=new Ze,L=new Ze;let N=null;const z=new ie(0);let P=0,B=e.width,X=e.height,V=1,lt=null,Et=null;const yt=new Ze(0,0,B,X),Vt=new Ze(0,0,B,X);let ae=!1;const j=new _h;let _t=!1,Dt=!1;const Mt=new de,Yt=new de,jt=new F,Zt=new Ze,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function pt(){return C===null?V:1}let U=i;function Ht(S,O){return e.getContext(S,O)}try{const S={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ah}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",H,!1),e.addEventListener("webglcontextcreationerror",q,!1),U===null){const O="webgl2";if(U=Ht(O,S),U===null)throw Ht(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ht,Ut,bt,Kt,wt,I,E,W,tt,rt,Q,$t,At,It,ue,ut,Lt,Jt,ee,Ft,ve,ce,De,$;function Rt(){ht=new Rx(U),ht.init(),ce=new fM(U,ht),Ut=new yx(U,ht,t,ce),bt=new dM(U,ht),Ut.reverseDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),Kt=new Lx(U),wt=new jw,I=new uM(U,ht,bt,wt,Ut,ce,Kt),E=new Sx(v),W=new Ax(v),tt=new F0(U),De=new wx(U,tt),rt=new Cx(U,tt,Kt,De),Q=new Dx(U,rt,tt,Kt),ee=new Px(U,Ut,I),ut=new bx(wt),$t=new Yw(v,E,W,ht,Ut,De,ut),At=new MM(v,wt),It=new Zw,ue=new iM(ht),Jt=new xx(v,E,W,bt,Q,f,l),Lt=new lM(v,Q,Ut),$=new yM(U,Kt,Ut,bt),Ft=new Mx(U,ht,Kt),ve=new Ix(U,ht,Kt),Kt.programs=$t.programs,v.capabilities=Ut,v.extensions=ht,v.properties=wt,v.renderLists=It,v.shadowMap=Lt,v.state=bt,v.info=Kt}Rt();const Y=new xM(v,U);this.xr=Y,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=ht.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ht.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(B,X,!1))},this.getSize=function(S){return S.set(B,X)},this.setSize=function(S,O,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,X=O,e.width=Math.floor(S*V),e.height=Math.floor(O*V),G===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(B*V,X*V).floor()},this.setDrawingBufferSize=function(S,O,G){B=S,X=O,V=G,e.width=Math.floor(S*G),e.height=Math.floor(O*G),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(yt)},this.setViewport=function(S,O,G,k){S.isVector4?yt.set(S.x,S.y,S.z,S.w):yt.set(S,O,G,k),bt.viewport(b.copy(yt).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Vt)},this.setScissor=function(S,O,G,k){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,O,G,k),bt.scissor(L.copy(Vt).multiplyScalar(V).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(S){bt.setScissorTest(ae=S)},this.setOpaqueSort=function(S){lt=S},this.setTransparentSort=function(S){Et=S},this.getClearColor=function(S){return S.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(S=!0,O=!0,G=!0){let k=0;if(S){let D=!1;if(C!==null){const J=C.texture.format;D=J===ph||J===fh||J===uh}if(D){const J=C.texture.type,Z=J===ns||J===Qs||J===Yr||J===ir||J===ch||J===dh,K=Jt.getClearColor(),dt=Jt.getClearAlpha(),Nt=K.r,Bt=K.g,vt=K.b;Z?(m[0]=Nt,m[1]=Bt,m[2]=vt,m[3]=dt,U.clearBufferuiv(U.COLOR,0,m)):(_[0]=Nt,_[1]=Bt,_[2]=vt,_[3]=dt,U.clearBufferiv(U.COLOR,0,_))}else k|=U.COLOR_BUFFER_BIT}O&&(k|=U.DEPTH_BUFFER_BIT),G&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",H,!1),e.removeEventListener("webglcontextcreationerror",q,!1),It.dispose(),ue.dispose(),wt.dispose(),E.dispose(),W.dispose(),Q.dispose(),De.dispose(),$.dispose(),$t.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",le),Y.removeEventListener("sessionend",fe),Me.stop()};function it(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const S=Kt.autoReset,O=Lt.enabled,G=Lt.autoUpdate,k=Lt.needsUpdate,D=Lt.type;Rt(),Kt.autoReset=S,Lt.enabled=O,Lt.autoUpdate=G,Lt.needsUpdate=k,Lt.type=D}function q(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function et(S){const O=S.target;O.removeEventListener("dispose",et),ot(O)}function ot(S){st(S),wt.remove(S)}function st(S){const O=wt.get(S).programs;O!==void 0&&(O.forEach(function(G){$t.releaseProgram(G)}),S.isShaderMaterial&&$t.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,G,k,D,J){O===null&&(O=we);const Z=D.isMesh&&D.matrixWorld.determinant()<0,K=me(S,O,G,k,D);bt.setMaterial(k,Z);let dt=G.index,Nt=1;if(k.wireframe===!0){if(dt=rt.getWireframeAttribute(G),dt===void 0)return;Nt=2}const Bt=G.drawRange,vt=G.attributes.position;let oe=Bt.start*Nt,re=(Bt.start+Bt.count)*Nt;J!==null&&(oe=Math.max(oe,J.start*Nt),re=Math.min(re,(J.start+J.count)*Nt)),dt!==null?(oe=Math.max(oe,0),re=Math.min(re,dt.count)):vt!=null&&(oe=Math.max(oe,0),re=Math.min(re,vt.count));const Te=re-oe;if(Te<0||Te===1/0)return;De.setup(D,k,K,G,dt);let hn,be=Ft;if(dt!==null&&(hn=tt.get(dt),be=ve,be.setIndex(hn)),D.isMesh)k.wireframe===!0?(bt.setLineWidth(k.wireframeLinewidth*pt()),be.setMode(U.LINES)):be.setMode(U.TRIANGLES);else if(D.isLine){let Gt=k.linewidth;Gt===void 0&&(Gt=1),bt.setLineWidth(Gt*pt()),D.isLineSegments?be.setMode(U.LINES):D.isLineLoop?be.setMode(U.LINE_LOOP):be.setMode(U.LINE_STRIP)}else D.isPoints?be.setMode(U.POINTS):D.isSprite&&be.setMode(U.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)be.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))be.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const Gt=D._multiDrawStarts,_e=D._multiDrawCounts,zt=D._multiDrawCount,Oe=dt?tt.get(dt).bytesPerElement:1,Ae=wt.get(k).currentProgram.getUniforms();for(let Qe=0;Qe<zt;Qe++)Ae.setValue(U,"_gl_DrawID",Qe),be.render(Gt[Qe]/Oe,_e[Qe])}else if(D.isInstancedMesh)be.renderInstances(oe,Te,D.count);else if(G.isInstancedBufferGeometry){const Gt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,_e=Math.min(G.instanceCount,Gt);be.renderInstances(oe,Te,_e)}else be.render(oe,Te)};function ft(S,O,G){S.transparent===!0&&S.side===gn&&S.forceSinglePass===!1?(S.side=In,S.needsUpdate=!0,Ot(S,O,G),S.side=es,S.needsUpdate=!0,Ot(S,O,G),S.side=gn):Ot(S,O,G)}this.compile=function(S,O,G=null){G===null&&(G=S),p=ue.get(G),p.init(O),x.push(p),G.traverseVisible(function(D){D.isLight&&D.layers.test(O.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),S!==G&&S.traverseVisible(function(D){D.isLight&&D.layers.test(O.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();const k=new Set;return S.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const J=D.material;if(J)if(Array.isArray(J))for(let Z=0;Z<J.length;Z++){const K=J[Z];ft(K,G,D),k.add(K)}else ft(J,G,D),k.add(J)}),x.pop(),p=null,k},this.compileAsync=function(S,O,G=null){const k=this.compile(S,O,G);return new Promise(D=>{function J(){if(k.forEach(function(Z){wt.get(Z).currentProgram.isReady()&&k.delete(Z)}),k.size===0){D(S);return}setTimeout(J,10)}ht.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let St=null;function Pt(S){St&&St(S)}function le(){Me.stop()}function fe(){Me.start()}const Me=new Np;Me.setAnimationLoop(Pt),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(S){St=S,Y.setAnimationLoop(S),S===null?Me.stop():Me.start()},Y.addEventListener("sessionstart",le),Y.addEventListener("sessionend",fe),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,O,C),p=ue.get(S,x.length),p.init(O),x.push(p),Yt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(Yt),Dt=this.localClippingEnabled,_t=ut.init(this.clippingPlanes,Dt),g=It.get(S,y.length),g.init(),y.push(g),Y.enabled===!0&&Y.isPresenting===!0){const J=v.xr.getDepthSensingMesh();J!==null&&xe(J,O,-1/0,v.sortObjects)}xe(S,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(lt,Et),nt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,nt&&Jt.addToRenderList(g,S),this.info.render.frame++,_t===!0&&ut.beginShadows();const G=p.state.shadowsArray;Lt.render(G,S,O),_t===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=g.opaque,D=g.transmissive;if(p.setupLights(),O.isArrayCamera){const J=O.cameras;if(D.length>0)for(let Z=0,K=J.length;Z<K;Z++){const dt=J[Z];at(k,D,S,dt)}nt&&Jt.render(S);for(let Z=0,K=J.length;Z<K;Z++){const dt=J[Z];mt(g,S,dt,dt.viewport)}}else D.length>0&&at(k,D,S,O),nt&&Jt.render(S),mt(g,S,O);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(v,S,O),De.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],_t===!0&&ut.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function xe(S,O,G,k){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||j.intersectsSprite(S)){k&&Zt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Yt);const Z=Q.update(S),K=S.material;K.visible&&g.push(S,Z,K,G,Zt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||j.intersectsObject(S))){const Z=Q.update(S),K=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Zt.copy(S.boundingSphere.center)):(Z.boundingSphere===null&&Z.computeBoundingSphere(),Zt.copy(Z.boundingSphere.center)),Zt.applyMatrix4(S.matrixWorld).applyMatrix4(Yt)),Array.isArray(K)){const dt=Z.groups;for(let Nt=0,Bt=dt.length;Nt<Bt;Nt++){const vt=dt[Nt],oe=K[vt.materialIndex];oe&&oe.visible&&g.push(S,Z,oe,G,Zt.z,vt)}}else K.visible&&g.push(S,Z,K,G,Zt.z,null)}}const J=S.children;for(let Z=0,K=J.length;Z<K;Z++)xe(J[Z],O,G,k)}function mt(S,O,G,k){const D=S.opaque,J=S.transmissive,Z=S.transparent;p.setupLightsView(G),_t===!0&&ut.setGlobalState(v.clippingPlanes,G),k&&bt.viewport(b.copy(k)),D.length>0&&gt(D,O,G),J.length>0&&gt(J,O,G),Z.length>0&&gt(Z,O,G),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function at(S,O,G,k){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new to(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?ha:ns,minFilter:qs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));const J=p.state.transmissionRenderTarget[k.id],Z=k.viewport||b;J.setSize(Z.z,Z.w);const K=v.getRenderTarget();v.setRenderTarget(J),v.getClearColor(z),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear(),nt&&Jt.render(G);const dt=v.toneMapping;v.toneMapping=Ss;const Nt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),_t===!0&&ut.setGlobalState(v.clippingPlanes,k),gt(S,G,k),I.updateMultisampleRenderTarget(J),I.updateRenderTargetMipmap(J),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let vt=0,oe=O.length;vt<oe;vt++){const re=O[vt],Te=re.object,hn=re.geometry,be=re.material,Gt=re.group;if(be.side===gn&&Te.layers.test(k.layers)){const _e=be.side;be.side=In,be.needsUpdate=!0,Tt(Te,G,k,hn,be,Gt),be.side=_e,be.needsUpdate=!0,Bt=!0}}Bt===!0&&(I.updateMultisampleRenderTarget(J),I.updateRenderTargetMipmap(J))}v.setRenderTarget(K),v.setClearColor(z,P),Nt!==void 0&&(k.viewport=Nt),v.toneMapping=dt}function gt(S,O,G){const k=O.isScene===!0?O.overrideMaterial:null;for(let D=0,J=S.length;D<J;D++){const Z=S[D],K=Z.object,dt=Z.geometry,Nt=k===null?Z.material:k,Bt=Z.group;K.layers.test(G.layers)&&Tt(K,O,G,dt,Nt,Bt)}}function Tt(S,O,G,k,D,J){S.onBeforeRender(v,O,G,k,D,J),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),D.onBeforeRender(v,O,G,k,S,J),D.transparent===!0&&D.side===gn&&D.forceSinglePass===!1?(D.side=In,D.needsUpdate=!0,v.renderBufferDirect(G,O,k,D,S,J),D.side=es,D.needsUpdate=!0,v.renderBufferDirect(G,O,k,D,S,J),D.side=gn):v.renderBufferDirect(G,O,k,D,S,J),S.onAfterRender(v,O,G,k,D,J)}function Ot(S,O,G){O.isScene!==!0&&(O=we);const k=wt.get(S),D=p.state.lights,J=p.state.shadowsArray,Z=D.state.version,K=$t.getParameters(S,D.state,J,O,G),dt=$t.getProgramCacheKey(K);let Nt=k.programs;k.environment=S.isMeshStandardMaterial?O.environment:null,k.fog=O.fog,k.envMap=(S.isMeshStandardMaterial?W:E).get(S.envMap||k.environment),k.envMapRotation=k.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Nt===void 0&&(S.addEventListener("dispose",et),Nt=new Map,k.programs=Nt);let Bt=Nt.get(dt);if(Bt!==void 0){if(k.currentProgram===Bt&&k.lightsStateVersion===Z)return qt(S,K),Bt}else K.uniforms=$t.getUniforms(S),S.onBeforeCompile(K,v),Bt=$t.acquireProgram(K,dt),Nt.set(dt,Bt),k.uniforms=K.uniforms;const vt=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(vt.clippingPlanes=ut.uniform),qt(S,K),k.needsLights=ne(S),k.lightsStateVersion=Z,k.needsLights&&(vt.ambientLightColor.value=D.state.ambient,vt.lightProbe.value=D.state.probe,vt.directionalLights.value=D.state.directional,vt.directionalLightShadows.value=D.state.directionalShadow,vt.spotLights.value=D.state.spot,vt.spotLightShadows.value=D.state.spotShadow,vt.rectAreaLights.value=D.state.rectArea,vt.ltc_1.value=D.state.rectAreaLTC1,vt.ltc_2.value=D.state.rectAreaLTC2,vt.pointLights.value=D.state.point,vt.pointLightShadows.value=D.state.pointShadow,vt.hemisphereLights.value=D.state.hemi,vt.directionalShadowMap.value=D.state.directionalShadowMap,vt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,vt.spotShadowMap.value=D.state.spotShadowMap,vt.spotLightMatrix.value=D.state.spotLightMatrix,vt.spotLightMap.value=D.state.spotLightMap,vt.pointShadowMap.value=D.state.pointShadowMap,vt.pointShadowMatrix.value=D.state.pointShadowMatrix),k.currentProgram=Bt,k.uniformsList=null,Bt}function Xt(S){if(S.uniformsList===null){const O=S.currentProgram.getUniforms();S.uniformsList=il.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function qt(S,O){const G=wt.get(S);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function me(S,O,G,k,D){O.isScene!==!0&&(O=we),I.resetTextureUnits();const J=O.fog,Z=k.isMeshStandardMaterial?O.environment:null,K=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:fr,dt=(k.isMeshStandardMaterial?W:E).get(k.envMap||Z),Nt=k.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Bt=!!G.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),vt=!!G.morphAttributes.position,oe=!!G.morphAttributes.normal,re=!!G.morphAttributes.color;let Te=Ss;k.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Te=v.toneMapping);const hn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,be=hn!==void 0?hn.length:0,Gt=wt.get(k),_e=p.state.lights;if(_t===!0&&(Dt===!0||S!==M)){const jn=S===M&&k.id===w;ut.setState(k,S,jn)}let zt=!1;k.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==_e.state.version||Gt.outputColorSpace!==K||D.isBatchedMesh&&Gt.batching===!1||!D.isBatchedMesh&&Gt.batching===!0||D.isBatchedMesh&&Gt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Gt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Gt.instancing===!1||!D.isInstancedMesh&&Gt.instancing===!0||D.isSkinnedMesh&&Gt.skinning===!1||!D.isSkinnedMesh&&Gt.skinning===!0||D.isInstancedMesh&&Gt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Gt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Gt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Gt.instancingMorph===!1&&D.morphTexture!==null||Gt.envMap!==dt||k.fog===!0&&Gt.fog!==J||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ut.numPlanes||Gt.numIntersection!==ut.numIntersection)||Gt.vertexAlphas!==Nt||Gt.vertexTangents!==Bt||Gt.morphTargets!==vt||Gt.morphNormals!==oe||Gt.morphColors!==re||Gt.toneMapping!==Te||Gt.morphTargetsCount!==be)&&(zt=!0):(zt=!0,Gt.__version=k.version);let Oe=Gt.currentProgram;zt===!0&&(Oe=Ot(k,O,D));let Ae=!1,Qe=!1,En=!1;const Ue=Oe.getUniforms(),Ln=Gt.uniforms;if(bt.useProgram(Oe.program)&&(Ae=!0,Qe=!0,En=!0),k.id!==w&&(w=k.id,Qe=!0),Ae||M!==S){bt.buffers.depth.getReversed()?(Mt.copy(S.projectionMatrix),f0(Mt),p0(Mt),Ue.setValue(U,"projectionMatrix",Mt)):Ue.setValue(U,"projectionMatrix",S.projectionMatrix),Ue.setValue(U,"viewMatrix",S.matrixWorldInverse);const is=Ue.map.cameraPosition;is!==void 0&&is.setValue(U,jt.setFromMatrixPosition(S.matrixWorld)),Ut.logarithmicDepthBuffer&&Ue.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Ue.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Qe=!0,En=!0)}if(D.isSkinnedMesh){Ue.setOptional(U,D,"bindMatrix"),Ue.setOptional(U,D,"bindMatrixInverse");const jn=D.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),Ue.setValue(U,"boneTexture",jn.boneTexture,I))}D.isBatchedMesh&&(Ue.setOptional(U,D,"batchingTexture"),Ue.setValue(U,"batchingTexture",D._matricesTexture,I),Ue.setOptional(U,D,"batchingIdTexture"),Ue.setValue(U,"batchingIdTexture",D._indirectTexture,I),Ue.setOptional(U,D,"batchingColorTexture"),D._colorsTexture!==null&&Ue.setValue(U,"batchingColorTexture",D._colorsTexture,I));const vr=G.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&ee.update(D,G,Oe),(Qe||Gt.receiveShadow!==D.receiveShadow)&&(Gt.receiveShadow=D.receiveShadow,Ue.setValue(U,"receiveShadow",D.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Ln.envMap.value=dt,Ln.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&O.environment!==null&&(Ln.envMapIntensity.value=O.environmentIntensity),Qe&&(Ue.setValue(U,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&Ce(Ln,En),J&&k.fog===!0&&At.refreshFogUniforms(Ln,J),At.refreshMaterialUniforms(Ln,k,V,X,p.state.transmissionRenderTarget[S.id]),il.upload(U,Xt(Gt),Ln,I)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(il.upload(U,Xt(Gt),Ln,I),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Ue.setValue(U,"center",D.center),Ue.setValue(U,"modelViewMatrix",D.modelViewMatrix),Ue.setValue(U,"normalMatrix",D.normalMatrix),Ue.setValue(U,"modelMatrix",D.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const jn=k.uniformsGroups;for(let is=0,ss=jn.length;is<ss;is++){const Gh=jn[is];$.update(Gh,Oe),$.bind(Gh,Oe)}}return Oe}function Ce(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function ne(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,O,G){wt.get(S.texture).__webglTexture=O,wt.get(S.depthTexture).__webglTexture=G;const k=wt.get(S);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=G===void 0,k.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){const G=wt.get(S);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,G=0){C=S,A=O,T=G;let k=!0,D=null,J=!1,Z=!1;if(S){const dt=wt.get(S);if(dt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(U.FRAMEBUFFER,null),k=!1;else if(dt.__webglFramebuffer===void 0)I.setupRenderTarget(S);else if(dt.__hasExternalTextures)I.rebindTextures(S,wt.get(S.texture).__webglTexture,wt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const vt=S.depthTexture;if(dt.__boundDepthTexture!==vt){if(vt!==null&&wt.has(vt)&&(S.width!==vt.image.width||S.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(S)}}const Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Z=!0);const Bt=wt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Bt[O])?D=Bt[O][G]:D=Bt[O],J=!0):S.samples>0&&I.useMultisampledRTT(S)===!1?D=wt.get(S).__webglMultisampledFramebuffer:Array.isArray(Bt)?D=Bt[G]:D=Bt,b.copy(S.viewport),L.copy(S.scissor),N=S.scissorTest}else b.copy(yt).multiplyScalar(V).floor(),L.copy(Vt).multiplyScalar(V).floor(),N=ae;if(bt.bindFramebuffer(U.FRAMEBUFFER,D)&&k&&bt.drawBuffers(S,D),bt.viewport(b),bt.scissor(L),bt.setScissorTest(N),J){const dt=wt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,dt.__webglTexture,G)}else if(Z){const dt=wt.get(S.texture),Nt=O||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.__webglTexture,G||0,Nt)}w=-1},this.readRenderTargetPixels=function(S,O,G,k,D,J,Z){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let K=wt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Z!==void 0&&(K=K[Z]),K){bt.bindFramebuffer(U.FRAMEBUFFER,K);try{const dt=S.texture,Nt=dt.format,Bt=dt.type;if(!Ut.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-k&&G>=0&&G<=S.height-D&&U.readPixels(O,G,k,D,ce.convert(Nt),ce.convert(Bt),J)}finally{const dt=C!==null?wt.get(C).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(S,O,G,k,D,J,Z){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let K=wt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Z!==void 0&&(K=K[Z]),K){const dt=S.texture,Nt=dt.format,Bt=dt.type;if(!Ut.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-k&&G>=0&&G<=S.height-D){bt.bindFramebuffer(U.FRAMEBUFFER,K);const vt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.bufferData(U.PIXEL_PACK_BUFFER,J.byteLength,U.STREAM_READ),U.readPixels(O,G,k,D,ce.convert(Nt),ce.convert(Bt),0);const oe=C!==null?wt.get(C).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,oe);const re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await u0(U,re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,J),U.deleteBuffer(vt),U.deleteSync(re),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,G=0){S.isTexture!==!0&&(Nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);const k=Math.pow(2,-G),D=Math.floor(S.image.width*k),J=Math.floor(S.image.height*k),Z=O!==null?O.x:0,K=O!==null?O.y:0;I.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,Z,K,D,J),bt.unbindTexture()},this.copyTextureToTexture=function(S,O,G=null,k=null,D=0){S.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1],O=arguments[2],D=arguments[3]||0,G=null);let J,Z,K,dt,Nt,Bt,vt,oe,re;const Te=S.isCompressedTexture?S.mipmaps[D]:S.image;G!==null?(J=G.max.x-G.min.x,Z=G.max.y-G.min.y,K=G.isBox3?G.max.z-G.min.z:1,dt=G.min.x,Nt=G.min.y,Bt=G.isBox3?G.min.z:0):(J=Te.width,Z=Te.height,K=Te.depth||1,dt=0,Nt=0,Bt=0),k!==null?(vt=k.x,oe=k.y,re=k.z):(vt=0,oe=0,re=0);const hn=ce.convert(O.format),be=ce.convert(O.type);let Gt;O.isData3DTexture?(I.setTexture3D(O,0),Gt=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),Gt=U.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),Gt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const _e=U.getParameter(U.UNPACK_ROW_LENGTH),zt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Oe=U.getParameter(U.UNPACK_SKIP_PIXELS),Ae=U.getParameter(U.UNPACK_SKIP_ROWS),Qe=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Te.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Te.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,dt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Nt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Bt);const En=S.isDataArrayTexture||S.isData3DTexture,Ue=O.isDataArrayTexture||O.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const Ln=wt.get(S),vr=wt.get(O),jn=wt.get(Ln.__renderTarget),is=wt.get(vr.__renderTarget);bt.bindFramebuffer(U.READ_FRAMEBUFFER,jn.__webglFramebuffer),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let ss=0;ss<K;ss++)En&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.get(S).__webglTexture,D,Bt+ss),S.isDepthTexture?(Ue&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.get(O).__webglTexture,D,re+ss),U.blitFramebuffer(dt,Nt,J,Z,vt,oe,J,Z,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ue?U.copyTexSubImage3D(Gt,D,vt,oe,re+ss,dt,Nt,J,Z):U.copyTexSubImage2D(Gt,D,vt,oe,re+ss,dt,Nt,J,Z);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ue?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Gt,D,vt,oe,re,J,Z,K,hn,be,Te.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Gt,D,vt,oe,re,J,Z,K,hn,Te.data):U.texSubImage3D(Gt,D,vt,oe,re,J,Z,K,hn,be,Te):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,D,vt,oe,J,Z,hn,be,Te.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,D,vt,oe,Te.width,Te.height,hn,Te.data):U.texSubImage2D(U.TEXTURE_2D,D,vt,oe,J,Z,hn,be,Te);U.pixelStorei(U.UNPACK_ROW_LENGTH,_e),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,zt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Oe),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ae),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Qe),D===0&&O.generateMipmaps&&U.generateMipmap(Gt),bt.unbindTexture()},this.copyTextureToTexture3D=function(S,O,G=null,k=null,D=0){return S.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,k=arguments[1]||null,S=arguments[2],O=arguments[3],D=arguments[4]||0),Nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,O,G,k,D)},this.initRenderTarget=function(S){wt.get(S).__webglFramebuffer===void 0&&I.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?I.setTextureCube(S,0):S.isData3DTexture?I.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?I.setTexture2DArray(S,0):I.setTexture2D(S,0),bt.unbindTexture()},this.resetState=function(){A=0,T=0,C=null,bt.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}}class xh{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ie(t),this.near=e,this.far=i}clone(){return new xh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class SM extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class EM extends Sn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=Xn,d=Xn,h,u){super(null,r,a,l,c,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ku extends vi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ro=new de,Zu=new de,Oa=[],Ju=new Ps,TM=new de,Er=new Wt,Tr=new ua;class $r extends Wt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ku(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,TM)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ps),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ro),Ju.copy(t.boundingBox).applyMatrix4(Ro),this.boundingBox.union(Ju)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ua),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ro),Tr.copy(t.boundingSphere).applyMatrix4(Ro),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(i),t.ray.intersectsSphere(Tr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ro),Zu.multiplyMatrices(i,Ro),Er.matrixWorld=Zu,Er.raycast(t,Oa);for(let r=0,a=Oa.length;r<a;r++){const l=Oa[r];l.instanceId=o,l.object=this,e.push(l)}Oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ku(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new EM(new Float32Array(s*this.count),s,this.count,hh,Ai));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class si extends Sn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ki{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);const d=i[s],u=i[s+1]-d,f=(r-d)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new xt:new F);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new F,s=[],o=[],r=[],a=new F,l=new de;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new F)}o[0]=new F,r[0]=new F;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(_n(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,m))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(_n(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let m=1;m<=t;m++)o[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wh extends ki{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*h+this.aX,c=u*h+f*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class AM extends wh{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Mh(){let n=0,t=0,e=0,i=0;function s(o,r,a,l){n=o,t=a,e=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,d,h){let u=(r-o)/c-(a-o)/(c+d)+(a-r)/d,f=(a-r)/d-(l-r)/(d+h)+(l-a)/h;u*=d,f*=d,s(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const Fa=new F,bc=new Mh,Sc=new Mh,Ec=new Mh;class RM extends ki{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%o]:(Fa.subVectors(s[0],s[1]).add(s[0]),c=Fa);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(Fa.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),bc.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,m,_,g),Sc.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,m,_,g),Ec.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,m,_,g)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),Sc.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),Ec.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return i.set(bc.calc(l),Sc.calc(l),Ec.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Qu(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+o+r)*l+(-3*e+3*i-2*o-r)*a+o*n+e}function CM(n,t){const e=1-n;return e*e*t}function IM(n,t){return 2*(1-n)*n*t}function LM(n,t){return n*n*t}function Gr(n,t,e,i){return CM(n,t)+IM(n,e)+LM(n,i)}function PM(n,t){const e=1-n;return e*e*e*t}function DM(n,t){const e=1-n;return 3*e*e*n*t}function UM(n,t){return 3*(1-n)*n*n*t}function NM(n,t){return n*n*n*t}function Vr(n,t,e,i,s){return PM(n,t)+DM(n,e)+UM(n,i)+NM(n,s)}class $p extends ki{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Vr(t,s.x,o.x,r.x,a.x),Vr(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kM extends ki{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Vr(t,s.x,o.x,r.x,a.x),Vr(t,s.y,o.y,r.y,a.y),Vr(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gp extends ki{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class OM extends ki{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vp extends ki{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Gr(t,s.x,o.x,r.x),Gr(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class FM extends ki{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(Gr(t,s.x,o.x,r.x),Gr(t,s.y,o.y,r.y),Gr(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wp extends ki{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return i.set(Qu(a,l.x,c.x,d.x,h.x),Qu(a,l.y,c.y,d.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new xt().fromArray(s))}return this}}var Ad=Object.freeze({__proto__:null,ArcCurve:AM,CatmullRomCurve3:RM,CubicBezierCurve:$p,CubicBezierCurve3:kM,EllipseCurve:wh,LineCurve:Gp,LineCurve3:OM,QuadraticBezierCurve:Vp,QuadraticBezierCurve3:FM,SplineCurve:Wp});class BM extends ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ad[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Ad[s.type]().fromJSON(s))}return this}}class Rd extends BM{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Gp(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new Vp(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new $p(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Wp(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,i,s,o,r,a,l),this}absellipse(t,e,i,s,o,r,a,l){const c=new wh(t,e,i,s,o,r,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class zl extends xn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new F,d=new xt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=i+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vs extends xn{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let m=0;const _=[],g=i/2;let p=0;y(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new Se(h,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(f,2));function y(){const v=new F,R=new F;let A=0;const T=(e-t)/i;for(let C=0;C<=o;C++){const w=[],M=C/o,b=M*(e-t)+t;for(let L=0;L<=s;L++){const N=L/s,z=N*l+a,P=Math.sin(z),B=Math.cos(z);R.x=b*P,R.y=-M*i+g,R.z=b*B,h.push(R.x,R.y,R.z),v.set(P,T,B).normalize(),u.push(v.x,v.y,v.z),f.push(N,1-M),w.push(m++)}_.push(w)}for(let C=0;C<s;C++)for(let w=0;w<o;w++){const M=_[w][C],b=_[w+1][C],L=_[w+1][C+1],N=_[w][C+1];(t>0||w!==0)&&(d.push(M,b,N),A+=3),(e>0||w!==o-1)&&(d.push(b,L,N),A+=3)}c.addGroup(p,A,0),p+=A}function x(v){const R=m,A=new xt,T=new F;let C=0;const w=v===!0?t:e,M=v===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),m++;const b=m;for(let L=0;L<=s;L++){const z=L/s*l+a,P=Math.cos(z),B=Math.sin(z);T.x=w*B,T.y=g*M,T.z=w*P,h.push(T.x,T.y,T.z),u.push(0,M,0),A.x=P*.5+.5,A.y=B*.5*M+.5,f.push(A.x,A.y),m++}for(let L=0;L<s;L++){const N=R+L,z=b+L;v===!0?d.push(z,z+1,N):d.push(z+1,z,N),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hl extends Rd{constructor(t){super(t),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Rd().fromJSON(s))}return this}}const zM={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=Xp(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,d,h,u,f;if(i&&(o=WM(n,t,o,e)),n.length>80*e){a=c=n[0],l=d=n[1];for(let m=e;m<s;m+=e)h=n[m],u=n[m+1],h<a&&(a=h),u<l&&(l=u),h>c&&(c=h),u>d&&(d=u);f=Math.max(c-a,d-l),f=f!==0?32767/f:0}return jr(o,r,e,a,l,f,0),r}};function Xp(n,t,e,i,s){let o,r;if(s===ny(n,t,e,i)>0)for(o=t;o<e;o+=i)r=tf(o,n[o],n[o+1],r);else for(o=e-i;o>=t;o-=i)r=tf(o,n[o],n[o+1],r);return r&&$l(r,r.next)&&(Zr(r),r=r.next),r}function no(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&($l(e,e.next)||Ke(e.prev,e,e.next)===0)){if(Zr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function jr(n,t,e,i,s,o,r){if(!n)return;!r&&o&&KM(n,i,s,o);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,o?$M(n,i,s,o):HM(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Zr(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=GM(no(n),t,e),jr(n,t,e,i,s,o,2)):r===2&&VM(n,t,e,i,s,o):jr(no(n),t,e,i,s,o,1);break}}}function HM(n){const t=n.prev,e=n,i=n.next;if(Ke(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,l=e.y,c=i.y,d=s<o?s<r?s:r:o<r?o:r,h=a<l?a<c?a:c:l<c?l:c,u=s>o?s>r?s:r:o>r?o:r,f=a>l?a>c?a:c:l>c?l:c;let m=i.next;for(;m!==t;){if(m.x>=d&&m.x<=u&&m.y>=h&&m.y<=f&&No(s,a,o,l,r,c,m.x,m.y)&&Ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $M(n,t,e,i){const s=n.prev,o=n,r=n.next;if(Ke(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,d=s.y,h=o.y,u=r.y,f=a<l?a<c?a:c:l<c?l:c,m=d<h?d<u?d:u:h<u?h:u,_=a>l?a>c?a:c:l>c?l:c,g=d>h?d>u?d:u:h>u?h:u,p=Cd(f,m,t,e,i),y=Cd(_,g,t,e,i);let x=n.prevZ,v=n.nextZ;for(;x&&x.z>=p&&v&&v.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==r&&No(a,d,l,h,c,u,x.x,x.y)&&Ke(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==r&&No(a,d,l,h,c,u,v.x,v.y)&&Ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==r&&No(a,d,l,h,c,u,x.x,x.y)&&Ke(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==r&&No(a,d,l,h,c,u,v.x,v.y)&&Ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function GM(n,t,e){let i=n;do{const s=i.prev,o=i.next.next;!$l(s,o)&&qp(s,i,i.next,o)&&Kr(s,o)&&Kr(o,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(o.i/e|0),Zr(i),Zr(i.next),i=n=o),i=i.next}while(i!==n);return no(i)}function VM(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&QM(r,a)){let l=Yp(r,a);r=no(r,r.next),l=no(l,l.next),jr(r,t,e,i,s,o,0),jr(l,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function WM(n,t,e,i){const s=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*i,l=o<r-1?t[o+1]*i:n.length,c=Xp(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(JM(c));for(s.sort(XM),o=0;o<s.length;o++)e=qM(s[o],e);return e}function XM(n,t){return n.x-t.x}function qM(n,t){const e=YM(n,t);if(!e)return t;const i=Yp(e,n);return no(i,i.next),no(e,e.next)}function YM(n,t){let e=t,i=-1/0,s;const o=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let d=1/0,h;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&No(r<c?o:i,r,l,c,r<c?i:o,r,e.x,e.y)&&(h=Math.abs(r-e.y)/(o-e.x),Kr(e,n)&&(h<d||h===d&&(e.x>s.x||e.x===s.x&&jM(s,e)))&&(s=e,d=h)),e=e.next;while(e!==a);return s}function jM(n,t){return Ke(n.prev,n,t.prev)<0&&Ke(t.next,n,n.next)<0}function KM(n,t,e,i){let s=n;do s.z===0&&(s.z=Cd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ZM(s)}function ZM(n){let t,e,i,s,o,r,a,l,c=1;do{for(e=n,n=null,o=null,r=0;e;){for(r++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;e=i}o.nextZ=null,c*=2}while(r>1);return n}function Cd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function JM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function No(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function QM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ty(n,t)&&(Kr(n,t)&&Kr(t,n)&&ey(n,t)&&(Ke(n.prev,n,t.prev)||Ke(n,t.prev,t))||$l(n,t)&&Ke(n.prev,n,n.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function $l(n,t){return n.x===t.x&&n.y===t.y}function qp(n,t,e,i){const s=za(Ke(n,t,e)),o=za(Ke(n,t,i)),r=za(Ke(e,i,n)),a=za(Ke(e,i,t));return!!(s!==o&&r!==a||s===0&&Ba(n,e,t)||o===0&&Ba(n,i,t)||r===0&&Ba(e,n,i)||a===0&&Ba(e,t,i))}function Ba(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function za(n){return n>0?1:n<0?-1:0}function ty(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&qp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Kr(n,t){return Ke(n.prev,n,n.next)<0?Ke(n,t,n.next)>=0&&Ke(n,n.prev,t)>=0:Ke(n,t,n.prev)<0||Ke(n,n.next,t)<0}function ey(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Yp(n,t){const e=new Id(n.i,n.x,n.y),i=new Id(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function tf(n,t,e,i){const s=new Id(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Zr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Id(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ny(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class Es{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Es.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];ef(t),nf(i,t);let r=t.length;e.forEach(ef);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,nf(i,e[l]);const a=zM.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function ef(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function nf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Wr extends xn{constructor(t=new Hl([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new Se(s,3)),this.setAttribute("uv",new Se(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:iy;let x,v=!1,R,A,T,C;p&&(x=p.getSpacedPoints(d),v=!0,u=!1,R=p.computeFrenetFrames(d,!1),A=new F,T=new F,C=new F),u||(g=0,f=0,m=0,_=0);const w=a.extractPoints(c);let M=w.shape;const b=w.holes;if(!Es.isClockWise(M)){M=M.reverse();for(let nt=0,pt=b.length;nt<pt;nt++){const U=b[nt];Es.isClockWise(U)&&(b[nt]=U.reverse())}}const N=Es.triangulateShape(M,b),z=M;for(let nt=0,pt=b.length;nt<pt;nt++){const U=b[nt];M=M.concat(U)}function P(nt,pt,U){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(pt,U)}const B=M.length,X=N.length;function V(nt,pt,U){let Ht,ht,Ut;const bt=nt.x-pt.x,Kt=nt.y-pt.y,wt=U.x-nt.x,I=U.y-nt.y,E=bt*bt+Kt*Kt,W=bt*I-Kt*wt;if(Math.abs(W)>Number.EPSILON){const tt=Math.sqrt(E),rt=Math.sqrt(wt*wt+I*I),Q=pt.x-Kt/tt,$t=pt.y+bt/tt,At=U.x-I/rt,It=U.y+wt/rt,ue=((At-Q)*I-(It-$t)*wt)/(bt*I-Kt*wt);Ht=Q+bt*ue-nt.x,ht=$t+Kt*ue-nt.y;const ut=Ht*Ht+ht*ht;if(ut<=2)return new xt(Ht,ht);Ut=Math.sqrt(ut/2)}else{let tt=!1;bt>Number.EPSILON?wt>Number.EPSILON&&(tt=!0):bt<-Number.EPSILON?wt<-Number.EPSILON&&(tt=!0):Math.sign(Kt)===Math.sign(I)&&(tt=!0),tt?(Ht=-Kt,ht=bt,Ut=Math.sqrt(E)):(Ht=bt,ht=Kt,Ut=Math.sqrt(E/2))}return new xt(Ht/Ut,ht/Ut)}const lt=[];for(let nt=0,pt=z.length,U=pt-1,Ht=nt+1;nt<pt;nt++,U++,Ht++)U===pt&&(U=0),Ht===pt&&(Ht=0),lt[nt]=V(z[nt],z[U],z[Ht]);const Et=[];let yt,Vt=lt.concat();for(let nt=0,pt=b.length;nt<pt;nt++){const U=b[nt];yt=[];for(let Ht=0,ht=U.length,Ut=ht-1,bt=Ht+1;Ht<ht;Ht++,Ut++,bt++)Ut===ht&&(Ut=0),bt===ht&&(bt=0),yt[Ht]=V(U[Ht],U[Ut],U[bt]);Et.push(yt),Vt=Vt.concat(yt)}for(let nt=0;nt<g;nt++){const pt=nt/g,U=f*Math.cos(pt*Math.PI/2),Ht=m*Math.sin(pt*Math.PI/2)+_;for(let ht=0,Ut=z.length;ht<Ut;ht++){const bt=P(z[ht],lt[ht],Ht);Mt(bt.x,bt.y,-U)}for(let ht=0,Ut=b.length;ht<Ut;ht++){const bt=b[ht];yt=Et[ht];for(let Kt=0,wt=bt.length;Kt<wt;Kt++){const I=P(bt[Kt],yt[Kt],Ht);Mt(I.x,I.y,-U)}}}const ae=m+_;for(let nt=0;nt<B;nt++){const pt=u?P(M[nt],Vt[nt],ae):M[nt];v?(T.copy(R.normals[0]).multiplyScalar(pt.x),A.copy(R.binormals[0]).multiplyScalar(pt.y),C.copy(x[0]).add(T).add(A),Mt(C.x,C.y,C.z)):Mt(pt.x,pt.y,0)}for(let nt=1;nt<=d;nt++)for(let pt=0;pt<B;pt++){const U=u?P(M[pt],Vt[pt],ae):M[pt];v?(T.copy(R.normals[nt]).multiplyScalar(U.x),A.copy(R.binormals[nt]).multiplyScalar(U.y),C.copy(x[nt]).add(T).add(A),Mt(C.x,C.y,C.z)):Mt(U.x,U.y,h/d*nt)}for(let nt=g-1;nt>=0;nt--){const pt=nt/g,U=f*Math.cos(pt*Math.PI/2),Ht=m*Math.sin(pt*Math.PI/2)+_;for(let ht=0,Ut=z.length;ht<Ut;ht++){const bt=P(z[ht],lt[ht],Ht);Mt(bt.x,bt.y,h+U)}for(let ht=0,Ut=b.length;ht<Ut;ht++){const bt=b[ht];yt=Et[ht];for(let Kt=0,wt=bt.length;Kt<wt;Kt++){const I=P(bt[Kt],yt[Kt],Ht);v?Mt(I.x,I.y+x[d-1].y,x[d-1].x+U):Mt(I.x,I.y,h+U)}}}j(),_t();function j(){const nt=s.length/3;if(u){let pt=0,U=B*pt;for(let Ht=0;Ht<X;Ht++){const ht=N[Ht];Yt(ht[2]+U,ht[1]+U,ht[0]+U)}pt=d+g*2,U=B*pt;for(let Ht=0;Ht<X;Ht++){const ht=N[Ht];Yt(ht[0]+U,ht[1]+U,ht[2]+U)}}else{for(let pt=0;pt<X;pt++){const U=N[pt];Yt(U[2],U[1],U[0])}for(let pt=0;pt<X;pt++){const U=N[pt];Yt(U[0]+B*d,U[1]+B*d,U[2]+B*d)}}i.addGroup(nt,s.length/3-nt,0)}function _t(){const nt=s.length/3;let pt=0;Dt(z,pt),pt+=z.length;for(let U=0,Ht=b.length;U<Ht;U++){const ht=b[U];Dt(ht,pt),pt+=ht.length}i.addGroup(nt,s.length/3-nt,1)}function Dt(nt,pt){let U=nt.length;for(;--U>=0;){const Ht=U;let ht=U-1;ht<0&&(ht=nt.length-1);for(let Ut=0,bt=d+g*2;Ut<bt;Ut++){const Kt=B*Ut,wt=B*(Ut+1),I=pt+Ht+Kt,E=pt+ht+Kt,W=pt+ht+wt,tt=pt+Ht+wt;jt(I,E,W,tt)}}}function Mt(nt,pt,U){l.push(nt),l.push(pt),l.push(U)}function Yt(nt,pt,U){Zt(nt),Zt(pt),Zt(U);const Ht=s.length/3,ht=y.generateTopUV(i,s,Ht-3,Ht-2,Ht-1);we(ht[0]),we(ht[1]),we(ht[2])}function jt(nt,pt,U,Ht){Zt(nt),Zt(pt),Zt(Ht),Zt(pt),Zt(U),Zt(Ht);const ht=s.length/3,Ut=y.generateSideWallUV(i,s,ht-6,ht-3,ht-2,ht-1);we(Ut[0]),we(Ut[1]),we(Ut[3]),we(Ut[1]),we(Ut[2]),we(Ut[3])}function Zt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function we(nt){o.push(nt.x),o.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return sy(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ad[s.type]().fromJSON(s)),new Wr(i,t.options)}}const iy={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new xt(o,r),new xt(a,l),new xt(c,d)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],d=t[i*3+1],h=t[i*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[o*3],g=t[o*3+1],p=t[o*3+2];return Math.abs(a-d)<Math.abs(r-c)?[new xt(r,1-l),new xt(c,1-h),new xt(u,1-m),new xt(_,1-p)]:[new xt(a,1-l),new xt(d,1-h),new xt(f,1-m),new xt(g,1-p)]}};function sy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class yh extends xn{constructor(t=new Hl([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(r,2));function c(d){const h=s.length/3,u=d.extractPoints(e);let f=u.shape;const m=u.holes;Es.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){const y=m[g];Es.isClockWise(y)===!0&&(m[g]=y.reverse())}const _=Es.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){const y=m[g];f=f.concat(y)}for(let g=0,p=f.length;g<p;g++){const y=f[g];s.push(y.x,y.y,0),o.push(0,0,1),r.push(y.x,y.y)}for(let g=0,p=_.length;g<p;g++){const y=_[g],x=y[0]+h,v=y[1]+h,R=y[2]+h;i.push(x,v,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return oy(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new yh(i,t.curveSegments)}}function oy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class ko extends xn{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const d=[],h=new F,u=new F,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const y=[],x=p/i;let v=0;p===0&&r===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const A=R/e;h.x=-t*Math.cos(s+A*o)*Math.sin(r+x*a),h.y=t*Math.cos(r+x*a),h.z=t*Math.sin(s+A*o)*Math.sin(r+x*a),m.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),g.push(A+v,1-x),y.push(c++)}d.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){const x=d[p][y+1],v=d[p][y],R=d[p+1][y],A=d[p+1][y+1];(p!==0||r>0)&&f.push(x,v,A),(p!==i-1||l<Math.PI)&&f.push(v,R,A)}this.setIndex(f),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ko(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bh extends xn{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);const r=[],a=[],l=[],c=[],d=new F,h=new F,u=new F;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){const _=m/s*o,g=f/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(_),h.y=(t+e*Math.cos(g))*Math.sin(_),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){const _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;r.push(_,g,y),r.push(g,p,y)}this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qt extends fa{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sp,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jp extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ry extends jp{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Tc=new de,sf=new F,of=new F;class ay{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _h,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(of),e.updateMatrixWorld(),Tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ly extends ay{constructor(){super(new kp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kp extends jp{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new ly}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const rf=new de;class cy{constructor(t,e,i=0,s=1/0){this.ray=new mh(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new gh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rf),this}intersectObject(t,e=!0,i=[]){return Ld(t,this,i,e),i.sort(af),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Ld(t[s],this,i,e);return i.sort(af),i}}function af(n,t){return n.distance-t.distance}function Ld(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const o=n.children;for(let r=0,a=o.length;r<a;r++)Ld(o[r],t,e,!0)}}class lf{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(_n(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class dy extends lo{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ah}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ah);const cf={type:"change"},Sh={type:"start"},Zp={type:"end"},Ha=new mh,df=new ui,hy=Math.cos(70*d0.DEG2RAD),rn=new F,Dn=2*Math.PI,ke={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ac=1e-6;class uy extends dy{constructor(t,e=null){super(t,e),this.state=ke.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Go.ROTATE,MIDDLE:Go.DOLLY,RIGHT:Go.PAN},this.touches={ONE:Po.ROTATE,TWO:Po.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new eo,this._lastTargetPosition=new F,this._quat=new eo().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lf,this._sphericalDelta=new lf,this._scale=1,this._panOffset=new F,this._rotateStart=new xt,this._rotateEnd=new xt,this._rotateDelta=new xt,this._panStart=new xt,this._panEnd=new xt,this._panDelta=new xt,this._dollyStart=new xt,this._dollyEnd=new xt,this._dollyDelta=new xt,this._dollyDirection=new F,this._mouse=new xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=py.bind(this),this._onPointerDown=fy.bind(this),this._onPointerUp=my.bind(this),this._onContextMenu=yy.bind(this),this._onMouseWheel=vy.bind(this),this._onKeyDown=xy.bind(this),this._onTouchStart=wy.bind(this),this._onTouchMove=My.bind(this),this._onMouseDown=gy.bind(this),this._onMouseMove=_y.bind(this),this._interceptControlDown=by.bind(this),this._interceptControlUp=Sy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cf),this.update(),this.state=ke.NONE}update(t=null){const e=this.object.position;rn.copy(e).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===ke.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Dn:i>Math.PI&&(i-=Dn),s<-Math.PI?s+=Dn:s>Math.PI&&(s-=Dn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=rn.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ha.origin.copy(this.object.position),Ha.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ha.direction))<hy?this.object.lookAt(this.target):(df.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ha.intersectPlane(df,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Ac||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ac||this._lastTargetPosition.distanceToSquared(this.target)>Ac?(this.dispatchEvent(cf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Dn/60*this.autoRotateSpeed*t:Dn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){rn.setFromMatrixColumn(e,0),rn.multiplyScalar(-t),this._panOffset.add(rn)}_panUp(t,e){this.screenSpacePanning===!0?rn.setFromMatrixColumn(e,1):(rn.setFromMatrixColumn(e,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(t),this._panOffset.add(rn)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;rn.copy(s).sub(this.target);let o=rn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,r=i.width,a=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Dn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new xt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function fy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function py(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function my(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zp),this.state=ke.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function gy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Go.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ke.DOLLY;break;case Go.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ke.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ke.ROTATE}break;case Go.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ke.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ke.PAN}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Sh)}function _y(n){switch(this.state){case ke.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ke.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ke.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function vy(n){this.enabled===!1||this.enableZoom===!1||this.state!==ke.NONE||(n.preventDefault(),this.dispatchEvent(Sh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Zp))}function xy(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function wy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Po.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ke.TOUCH_ROTATE;break;case Po.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ke.TOUCH_PAN;break;default:this.state=ke.NONE}break;case 2:switch(this.touches.TWO){case Po.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ke.TOUCH_DOLLY_PAN;break;case Po.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ke.TOUCH_DOLLY_ROTATE;break;default:this.state=ke.NONE}break;default:this.state=ke.NONE}this.state!==ke.NONE&&this.dispatchEvent(Sh)}function My(n){switch(this._trackPointer(n),this.state){case ke.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ke.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ke.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ke.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ke.NONE}}function yy(n){this.enabled!==!1&&n.preventDefault()}function by(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Sy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Ey extends mn{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new xt(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}}const Co=new F,hf=new de,uf=new de,ff=new F,pf=new F;class Ty{constructor(t={}){const e=this;let i,s,o,r;const a={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:i,height:s}},this.render=function(m,_){m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),hf.copy(_.matrixWorldInverse),uf.multiplyMatrices(_.projectionMatrix,hf),d(m,m,_),f(m)},this.setSize=function(m,_){i=m,s=_,o=i/2,r=s/2,l.style.width=m+"px",l.style.height=_+"px"};function c(m){m.isCSS2DObject&&(m.element.style.display="none");for(let _=0,g=m.children.length;_<g;_++)c(m.children[_])}function d(m,_,g){if(m.visible===!1){c(m);return}if(m.isCSS2DObject){Co.setFromMatrixPosition(m.matrixWorld),Co.applyMatrix4(uf);const p=Co.z>=-1&&Co.z<=1&&m.layers.test(g.layers)===!0,y=m.element;y.style.display=p===!0?"":"none",p===!0&&(m.onBeforeRender(e,_,g),y.style.transform="translate("+-100*m.center.x+"%,"+-100*m.center.y+"%)translate("+(Co.x*o+o)+"px,"+(-Co.y*r+r)+"px)",y.parentNode!==l&&l.appendChild(y),m.onAfterRender(e,_,g));const x={distanceToCameraSquared:h(g,m)};a.objects.set(m,x)}for(let p=0,y=m.children.length;p<y;p++)d(m.children[p],_,g)}function h(m,_){return ff.setFromMatrixPosition(m.matrixWorld),pf.setFromMatrixPosition(_.matrixWorld),ff.distanceToSquared(pf)}function u(m){const _=[];return m.traverseVisible(function(g){g.isCSS2DObject&&_.push(g)}),_}function f(m){const _=u(m).sort(function(p,y){if(p.renderOrder!==y.renderOrder)return y.renderOrder-p.renderOrder;const x=a.objects.get(p).distanceToCameraSquared,v=a.objects.get(y).distanceToCameraSquared;return x-v}),g=_.length;for(let p=0,y=_.length;p<y;p++)_[p].element.style.zIndex=g-p}}}const nn=1/25.4,on=n=>Math.round(n*100)/100,Jr=150*nn,pl=["Hartwell","Foxton","Kilworth","Brampton","Harrington"],Ri={loglap:{label:"22mm Loglap",note:"Horizontal boards, hand painted",record:"22mm Loglap",colours:"paint"},heavy:{label:"15mm Heavy Duty",note:"Vertical boards, hand painted",record:"Heavy Duty T&G",colours:"paint"},cedar:{label:"Cedar",note:"Vertical boards, UV clear coat",record:"Western Red Cedar",colours:null},composite:{label:"Composite",note:"Vertical boards, colour through",record:"Composite",colours:"composite"}},ji={essential:{label:"Essential",laminate:!1,includes:n=>["Fully insulated walls, roof and floor","EPDM rubber roof",...n==="composite"?[]:[n==="cedar"?"UV protective clear coat applied":"Hand painted finish"],"Timber lined inside"]},plus:{label:"Plus",laminate:!0,includes:()=>["Everything in Essential","Wall mounted electrical package","Laminate flooring"]},ultimate:{label:"Ultimate",laminate:!0,includes:()=>["Everything in Essential","Spotlight electrical package","Laminate flooring","Plasterboard internals, decorated, with skirting and architrave"]}},ml={"Portland Oak":10192751,"Terra Oak":9799023,"Everest Oak":11370578,"Nordic Oak":12434098},Pd={Stone:"#7d858c",Granite:"#3e4247",Oak:"#857d73","Silver Birch":"#c4b8ac",Walnut:"#8a6236"},gl={Anthracite:"#343642","Battleship Grey":"#44555f",Black:"#1a1a1b","Forest Green":"#4b5b51","French Grey":"#bcc1a1",Gardenia:"#fff9e3","Light Grey":"#a9b0b8","Sage Green":"#90a39a"},Jp={model:"Hartwell",length:14,depth:8,clad:"loglap",colour:"Anthracite",pack:"essential",floor:"Portland Oak",base:!1,metres:!1},_l={Hartwell:[14,8],Foxton:[12,8],Kilworth:[12,8],Brampton:[8,8],Harrington:[8,8]},vl={full:"Fully glazed",half:"Half glazed",solid:"Solid"},qo=n=>n.glass??"full",Dd=1930,Rc=(n,t,e={})=>({kind:"door",type:t>1e3?"upvc_french_door":"upvc_door",label:n,widthIn:on(t*nn),heightIn:on(Dd*nn),fromLeftIn:0,hinges:"R",...e}),$a=(n,t,e,i={})=>({kind:"window",type:"upvc_window",label:n,widthIn:on(t*nn),heightIn:on(e*nn),fromLeftIn:0,opening:!1,hinges:"R",...i}),fn={win1000:{label:"Full height window",size:"1000 × 1930mm",from:"Hartwell and Kilworth",make:()=>$a("Full height window",1e3,Dd)},win600:{label:"Slim opening window",size:"600 × 1930mm",from:"Foxton",make:()=>$a("Slim opening window",600,Dd,{opening:!0})},winLeaded:{label:"Leaded window",size:"1200 × 1000mm",from:"Harrington",make:()=>$a("Leaded window",1200,1e3,{opening:!0,casement:!0,leaded:!0,sillIn:on(930*nn)})},corner:{label:"Corner window",size:"1200 + 600mm",from:"Brampton",make:()=>$a("Corner window",1200,1e3,{opening:!0,sillIn:on(930*nn),lightIn:on(620*nn)})},doorDouble:{label:"Double doors",size:"1500 × 1930mm",from:"Hartwell, Foxton and Kilworth",make:()=>Rc("Double doors",1500)},doorLeaded:{label:"Leaded double doors",size:"1500 × 1930mm",from:"Harrington",make:()=>Rc("Leaded double doors",1500,{leaded:!0,glass:"half"})},doorSingle:{label:"Single door",size:"762 × 1930mm",from:"Brampton",make:()=>Rc("Single door",762)}};function Eh(n,t,e){const i=n.walls.front.frameLengthIn,s=n.walls[t].frameLengthIn,o=t==="right",r={...fn.corner.make(),corner:o?"R":"L",id:e},a={...fn.corner.make(),widthIn:on(600*nn),opening:!1,corner:o?"L":"R",id:e};delete a.lightIn,r.fromLeftIn=o?on(i-r.widthIn):0,a.fromLeftIn=o?0:on(s-a.widthIn),n.walls.front.openings.push(r),n.walls[t].openings.push(a)}function Ay(n){const t=n.length*12,e=n.depth*12,i=h=>({frameLengthIn:on(h),openings:[]}),s=n.model==="Harrington",o=n.model==="Foxton"?{front:24,back:4,left:0,right:0}:s?{front:24,back:1,left:4,right:4}:{front:6,back:4,left:6,right:6},r={roof:s?"apex":"pent",eavesMm:2019,ridgeMm:s?2310:2223,covering:"EPDM rubber",studio:{model:n.model,overhangIn:o},walls:{front:i(t),back:i(t),left:i(e),right:i(e)}},a=(h,u,f,m)=>{u.fromLeftIn=on(f-u.widthIn/2),u.id=m,r.walls[h].openings.push(u)},l=Jr,c=1e3*nn,d=1500*nn;if(n.model==="Hartwell"||n.model==="Foxton"){const h=n.model==="Foxton"?"win600":"win1000",u=(t-d)/2;a("front",fn[h].make(),u/2,"s1"),a("front",fn.doorDouble.make(),t/2,"s0"),a("front",fn[h].make(),t-u/2,"s2")}else if(n.model==="Kilworth"){const h=t-l-c/2;a("front",fn.doorDouble.make(),Math.min(t/2,h-c/2-l-d/2),"s0"),a("front",fn.win1000.make(),h,"s1"),a("right",fn.win1000.make(),l+c/2,"s2")}else if(n.model==="Brampton"){const h=fn.doorSingle.make();h.hinges="L",a("front",h,l+h.widthIn/2,"s0"),Eh(r,"right","s1")}else a("front",fn.doorLeaded.make(),t/2,"s0"),a("left",fn.winLeaded.make(),e/2,"s1");return Qp(r,n)}function Qp(n,t){const e=n.studio,i=Ri[t.clad];return n.cladding=i.record,n.treatment=i.colours?t.colour:"UV protective clear coat",e.boards=t.clad==="loglap"?"horizontal":"vertical",e.pack=t.pack,e.floor=ji[t.pack].laminate?t.floor:"Timber boards",e.groundScrews=t.base,e.units=t.metres?"m":"ft",e.soldFt=[t.length,t.depth],n}function tm(n,t=Object.keys(gl),e=Object.keys(Pd)){const i=Ri[n.clad].colours==="paint"?t:Ri[n.clad].colours?e:[];i.length&&!i.includes(n.colour)&&(n.colour=i[0])}function Qr(n){var o;const t=JSON.parse(JSON.stringify(n)),e={L:"R",R:"L"},i=r=>r==="left"?"right":r==="right"?"left":r,s=r=>({frameLengthIn:t.walls[r].frameLengthIn,openings:t.walls[r].openings.map(a=>({...a,fromLeftIn:on(t.walls[r].frameLengthIn-a.fromLeftIn-a.widthIn),hinges:e[a.hinges??""]??a.hinges,...a.corner?{corner:e[a.corner]}:{}}))});return t.walls={front:s("front"),back:s("back"),left:s("right"),right:s("left")},(o=t.studio)!=null&&o.outside&&(t.studio.outside=t.studio.outside.map(r=>({...r,wall:i(r.wall),atIn:on(t.walls[i(r.wall)].frameLengthIn-r.atIn)}))),t}const mf=n=>{var t;return se.map(e=>n.walls[e].openings.map(i=>`${i.label}@${Math.round(i.fromLeftIn*5)}`).sort().join()).join("|")+(((t=n.studio)==null?void 0:t.outside)??[]).map(e=>`${e.kind}${e.wall}${Math.round(e.atIn*5)}`).sort().join()},gf=n=>mf(Qr(n))!==mf(n),Bn=n=>({ok:!1,why:n}),io={ok:!0},zn={light:{label:"Up/down light",note:"Outside wall light",widthIn:90*nn,clear:50*nn,most:12},ac:{label:"Air conditioning",note:"Unit outside and unit inside",widthIn:900*nn,clear:Jr,most:1}},ta={front:"front",back:"back",left:"left side",right:"right side"};function so(n,t,e,i,s=Jr,o=!1){var d;const r=n.walls[t].frameLengthIn,a=[[-1,0],[r,r+1]];for(const h of n.walls[t].openings)h!==i&&a.push([h.fromLeftIn,h.fromLeftIn+h.widthIn]);if(o){for(const h of((d=n.studio)==null?void 0:d.outside)??[])if(h!==i&&h.wall===t){const u=zn[h.kind].widthIn/2;a.push([h.atIn-u,h.atIn+u])}}a.sort((h,u)=>h[0]-u[0]);const l=[];let c=a[0][1];for(const[h,u]of a.slice(1)){const f=c+s,m=h-s-e;m>=f-.05&&l.push([f,Math.max(f,m)]),c=Math.max(c,u)}return l}const ea=(n,t)=>n.map(([e,i])=>Math.min(Math.max(t,e),i)).sort((e,i)=>Math.abs(e-t)-Math.abs(i-t))[0]??null,xl=n=>{const t=[...n].sort((e,i)=>i[1]-i[0]-(e[1]-e[0]))[0];return t?(t[0]+t[1])/2:null},co=(n,t)=>{for(const e of se){const i=n.walls[e].openings.findIndex(s=>s.id===t);if(i>=0)return{wall:e,i,o:n.walls[e].openings[i]}}return null};function em(n,t,e,i){var l,c;const s=(c=(l=n.studio)==null?void 0:l.outside)==null?void 0:c.find(d=>d.id===t);if(s){const d=zn[s.kind],h=so(n,e,d.widthIn,s,d.clear,!0),u=i===null?xl(h):ea(h,i);return u===null?Bn("There's no room on that wall, so it stays where it is."):(s.wall=e,s.atIn=on(u+d.widthIn/2),io)}const o=co(n,t);if(!o)return Bn("That's no longer there.");if(o.o.corner)return Bn("A corner window stays on its corner.");const r=so(n,e,o.o.widthIn,o.o),a=i===null?xl(r):ea(r,i);return a===null?Bn("There's no room on that wall, so it stays where it is."):(n.walls[o.wall].openings.splice(o.i,1),o.o.fromLeftIn=on(a),n.walls[e].openings.push(o.o),ar(n),io)}function ar(n){var t;for(const e of[...((t=n.studio)==null?void 0:t.outside)??[]]){const i=zn[e.kind],s=ea(so(n,e.wall,i.widthIn,e,i.clear,!0),e.atIn-i.widthIn/2);s!==null?e.atIn=on(s+i.widthIn/2):n.studio.outside.splice(n.studio.outside.indexOf(e),1)}}const wl=(n,t)=>{if(se.some(a=>n.walls[a].openings.some(l=>l.corner)))return!1;const e=n.walls.front.frameLengthIn,i=n.walls[t].frameLengthIn,s=1200*nn+Jr,o=600*nn+Jr,r=t==="right";return!n.walls.front.openings.some(a=>r?a.fromLeftIn+a.widthIn>e-s+.05:a.fromLeftIn<s-.05)&&!n.walls[t].openings.some(a=>r?a.fromLeftIn<o-.05:a.fromLeftIn+a.widthIn>i-o+.05)};function Ry(n,t,e,i){var r;const s=["front","right","back","left"],o=s.map((a,l)=>s[(s.indexOf(e)+l)%4]);if(t==="light"||t==="ac"){const a=zn[t],l=(r=n.studio).outside??(r.outside=[]);if(l.filter(c=>c.kind===t).length>=a.most)return Bn(t==="ac"?"Air conditioning is already on this design.":"That's as many lights as we can show. Tell us about any more when you ask for a quote.");for(const c of t==="ac"&&e==="front"?["back","left","right","front"]:o){const d=so(n,c,a.widthIn,null,a.clear,!0);if(!d.length)continue;let h=null;if(t==="light")for(const u of n.walls[c].openings.filter(f=>f.kind==="door"))for(const f of[u.fromLeftIn+u.widthIn+500*nn,u.fromLeftIn-500*nn]){const m=ea(d,f-a.widthIn/2);h===null&&m!==null&&Math.abs(m+a.widthIn/2-f)<450*nn&&!l.some(_=>_.kind==="light"&&_.wall===c&&Math.abs(_.atIn-m)<700*nn)&&(h=m)}if(h??(h=xl(d)),h!==null)return l.push({kind:t,wall:c,atIn:on(h+a.widthIn/2),id:i}),{ok:!0,wall:c}}return Bn("There's no clear wall left for that. Move or take something off first.")}if(t==="corner"){const a=["right","left"].filter(l=>wl(n,l)).sort((l,c)=>e==="left"?l==="left"?-1:1:l==="right"?-1:c==="right"?1:0)[0];return a?(Eh(n,a,i),ar(n),{ok:!0,wall:"front"}):Bn("A corner window needs a clear front corner, and a studio can have one. Move or take something off first.")}for(const a of o){const l=fn[t].make(),c=xl(so(n,a,l.widthIn,null));if(c!==null)return l.fromLeftIn=on(c),l.id=i,n.walls[a].openings.push(l),ar(n),{ok:!0,wall:a}}return Bn("There's no clear wall left for that. Move or take something off first.")}const Cy=(n,t)=>t==="corner"?wl(n,"left")||wl(n,"right"):se.some(e=>so(n,e,fn[t].make().widthIn,null).length);function Iy(n,t){var s,o;const e=((o=(s=n.studio)==null?void 0:s.outside)==null?void 0:o.findIndex(r=>r.id===t))??-1;if(e>=0)return n.studio.outside.splice(e,1),io;const i=co(n,t);if(!i)return Bn("That's no longer there.");if(i.o.kind==="door"&&se.reduce((r,a)=>r+n.walls[a].openings.filter(l=>l.kind==="door").length,0)<2)return Bn("A studio needs at least one door, so this one stays.");for(const r of se)n.walls[r].openings=n.walls[r].openings.filter(a=>a.id!==t);return io}function Ly(n,t,e){const i=co(t,e);if(!i)return Bn("That's no longer there.");if(i.o.corner){const o=["left","right"].find(r=>t.walls[r].openings.some(a=>a.corner));return wl(n,o)?(Eh(n,o,e),ar(n),io):Bn("That corner isn't clear. Move or take something off first.")}const s=ea(so(n,i.wall,i.o.widthIn,null),i.o.fromLeftIn);return s===null?Bn("There's no room to put that back. Move or take something off first."):(n.walls[i.wall].openings.push({...i.o,fromLeftIn:on(s)}),ar(n),io)}function Py(n,t,e){const i=co(n,t);return!i||i.o.kind!=="door"?Bn("That's not a door."):(i.o.glass=e,io)}const nm=n=>new Map(se.flatMap(t=>n.walls[t].openings.map(e=>[e.id,{wall:t,o:e}])).reverse()),Ji=n=>se.flatMap(t=>[...n.walls[t].openings].sort((e,i)=>e.fromLeftIn-i.fromLeftIn).map(e=>({wall:t,o:e,id:e.id}))).filter((t,e,i)=>i.findIndex(s=>s.id===t.id)===e),Th=(n,t)=>Ji(n).filter(e=>!nm(t).has(e.id));function Dy(n,t){var s;const e=nm(n),i=[];for(const o of Ji(t)){const r=e.get(o.id);r?!!r.o.opening!=!!o.o.opening&&i.push(`${o.o.opening?"Opening":"Fixed"} window`):i.push(`${o.o.label} added`)}for(const o of Th(n,t))i.push(`${o.o.label} taken out`);for(const o of((s=t.studio)==null?void 0:s.outside)??[])i.push(zn[o.kind].label);return i}const _f=9,Uy=.02;function Ny(n,t,e,i,s,o){const r=[],a=[],l=[],c=Math.max(...t.flatMap(u=>[u.h0,u.h1])),d=(u,f,m)=>{const _=i/2,g=Math.max(-1,Math.min(1,(f-m*i-_)/_)),p=Math.sqrt(Math.max(0,1-g*g));r.push(u,f,Uy+s*p);const y=g*.8/_,x=Math.max(.35,p)/s,v=Math.hypot(y,x);a.push(0,y/v,x/v),l.push((u+m*17.3)/o.w,f/o.h)};for(let u=0;u*i<c;u++){const f=u*i,m=f+i,_=[f,m,...e.flatMap(p=>[p.v0,p.v1]).filter(p=>p>f+.01&&p<m-.01)].sort((p,y)=>p-y),g=Array.from({length:_f+1},(p,y)=>f+i/2*(1-Math.cos(Math.PI*y/_f)));for(let p=0;p<_.length-1;p++){const y=_[p],x=_[p+1],v=(y+x)/2,R=[y,...g.filter(w=>w>y+.01&&w<x-.01),x],A=e.filter(w=>v>w.v0&&v<w.v1).sort((w,M)=>w.u0-M.u0),T=[];let C=0;for(const w of A)w.u0>C&&T.push([C,w.u0]),C=Math.max(C,w.u1);C<n&&T.push([C,n]);for(const[w,M]of T)for(const b of t){const L=Math.max(w,b.u0),N=Math.min(M,b.u1);if(N-L<.01)continue;const z=(b.h1-b.h0)/(b.u1-b.u0),P=X=>b.h0+z*(X-b.u0),B=[L,N,...z?R.map(X=>b.u0+(X-b.h0)/z).filter(X=>X>L+.01&&X<N-.01):[]].sort((X,V)=>X-V);for(let X=0;X<B.length-1;X++){const V=B[X],lt=B[X+1],Et=P(V),yt=P(lt);for(let Vt=0;Vt<R.length-1;Vt++){const ae=Math.min(R[Vt],Et),j=Math.min(R[Vt+1],Et),_t=Math.min(R[Vt],yt),Dt=Math.min(R[Vt+1],yt);j-ae<1e-4&&Dt-_t<1e-4||(d(V,ae,u),d(lt,_t,u),d(lt,Dt,u),d(V,ae,u),d(lt,Dt,u),d(V,j,u))}}}}}const h=new xn;return h.setAttribute("position",new Se(r,3)),h.setAttribute("normal",new Se(a,3)),h.setAttribute("uv",new Se(l,2)),h}function Cc(n,t){const e=Math.max(2,Math.round((t-n)/22)+1);return Array.from({length:e},(i,s)=>n+(t-n)*s/(e-1))}const Ud=16,Nd=120,Ic=5.625,vf=96,sl=1.2;class An{constructor(t=1){this.seed=t,this.pos=[],this.nor=[],this.uv=[]}rnd(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}jog(){return{board:Math.floor(this.rnd()*Ud),at:this.rnd()*Nd,up:this.rnd()}}tri(t,e,i,s,o,r,a){this.pos.push(...t,...e,...i),this.nor.push(...s,...s,...s),this.uv.push(...o,...r,...a)}quad(t,e,i,s,o=!1,r=this.jog(),a=0){const l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=[s[0]-t[0],s[1]-t[1],s[2]-t[2]],d=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]],h=Math.hypot(...d)||1,u=d.map(R=>R/h),f=R=>o?R[1]:R[0],m=R=>(o?R[0]:R[1]+a*R[0])+R[2],_=Math.min(m(t),m(e),m(i),m(s)),g=Math.max(m(t),m(e),m(i),m(s))-_,p=Ic-.5,y=Math.max(1,g/p),x=r.board*Ic+.25+r.up*Math.max(0,p-g/y),v=R=>[(f(R)/y+r.at)/Nd,(x+(m(R)-_)/y)/(Ud*Ic)];this.tri(t,e,i,u,v(t),v(e),v(i)),this.tri(t,i,s,u,v(t),v(i),v(s))}board(t,e,i,s,o,r,a=!1){if(e-t<.01||s-i<.01)return;const l=this.jog();this.quad([t,i,r],[e,i,r],[e,s,r],[t,s,r],a,l),this.quad([t,i,o],[t,i,r],[t,s,r],[t,s,o],a,l),this.quad([e,i,r],[e,i,o],[e,s,o],[e,s,r],a,l),this.quad([t,s,r],[e,s,r],[e,s,o],[t,s,o],a,l),this.quad([t,i,o],[e,i,o],[e,i,r],[t,i,r],a,l)}slope(t,e,i,s,o,r,a){const l=o,c=[[t,i],[e,i],[e,s],[t,s]],d=[[t+l,i+l],[e-l,i+l],[e-l,s-l],[t+l,s-l]];for(let h=0;h<4;h++){const u=(h+1)%4;this.quad([...c[h],r],[...c[u],r],[...d[u],a],[...d[h],a],h%2===1)}}face(t,e,i,s,o,r=!1){this.quad([t,i,o],[e,i,o],[e,s,o],[t,s,o],r)}mitred(t,e,i,s,o,r,a,l,c,d){const h=[[t-o,i-a],[e+r,i-a],[e+r,s+l],[t-o,s+l]],u=[[t,i],[e,i],[e,s],[t,s]],f=[a,r,l,o];for(let m=0;m<4;m++){if(f[m]<.05)continue;const _=(m+1)%4,g=m%2===1;this.quad([...h[m],d],[...h[_],d],[...u[_],d],[...u[m],d],g),this.quad([...h[m],c],[...h[_],c],[...h[_],d],[...h[m],d],g),this.quad([...u[_],c],[...u[m],c],[...u[m],d],[...u[_],d],g)}}disc(t,e,i,s,o,r=12){for(let a=0;a<r;a++){const l=a/r*Math.PI*2,c=(a+1)/r*Math.PI*2,d=[t+i*Math.cos(l),e+i*Math.sin(l)],h=[t+i*Math.cos(c),e+i*Math.sin(c)];this.tri([t,e,o],[...d,o],[...h,o],[0,0,1],[0,0],[0,0],[0,0]),this.quad([...d,s],[...h,s],[...h,o],[...d,o])}}poly(t,e,i){for(let s=1;s<t.length-1;s++)this.tri([...t[0],i],[...t[s],i],[...t[s+1],i],[0,0,1],[0,0],[0,0],[0,0]);t.forEach((s,o)=>{const r=t[(o+1)%t.length];this.quad([...s,e],[...r,e],[...r,i],[...s,i])})}get empty(){return!this.pos.length}geometry(){const t=new xn;return t.setAttribute("position",new Se(this.pos,3)),t.setAttribute("normal",new Se(this.nor,3)),t.setAttribute("uv",new Se(this.uv,2)),t}}const Lc=(n=1)=>({timber:new An(n),glass:new An,iron:new An,stud:new An,dark:new An}),ky={d_elkington:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"raised",hinges:["strap","strap","strap"],hingeAt:[.045,.225,.962]},d_welford:{stile:3.4,top:3.1,bottom:5.3,glassFrom:18,rows:1,cols:1,mid:4.2,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.045,.225,.962]},d_kelmarsh:{stile:3.2,top:3.1,bottom:5.5,glassFrom:5.5,rows:5,cols:2,mid:0,panel:"none",hinges:["strap","butterfly","strap"],hingeAt:[.04,.47,.962]},d_dodd:{stile:3.4,top:3.1,bottom:5.3,glassFrom:33.5,rows:2,cols:2,mid:3.8,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.05,.445,.955]},d_stamford:{stile:3.4,top:3.1,bottom:5.3,glassFrom:30.5,rows:3,cols:2,mid:3.8,panel:"boards",hinges:["strap","strap","strap"],hingeAt:[.05,.4,.955]}},Oy={w_elkington:{rows:1,cols:1},w_welford:{rows:1,cols:1},w_kelmarsh:{rows:3,cols:2},w_stamford:{rows:2,cols:2},w_dodd:{rows:2,cols:2}},us=.85,na=.32;function im(n,t,e,i,s,o,r,a){const l=(e-t-us*(r-1))/r,c=(s-i-us*(o-1))/o,d=a-.62;for(let f=1;f<r;f++)n.timber.board(t+f*l+(f-1)*us,t+f*(l+us),i,s,d-.3,a-.06,!0);for(let f=1;f<o;f++)n.timber.board(t,e,i+f*c+(f-1)*us,i+f*(c+us),d-.3,a-.06);for(let f=0;f<r;f++)for(let m=0;m<o;m++){const _=t+f*(l+us),g=i+m*(c+us);n.timber.slope(_,_+l,g,g+c,r>1||o>1?.3:.5,a-(r>1||o>1?.06:0),d)}const h=d-.02,u=(f,m)=>[(f-t)/(e-t),(m-i)/(s-i)];n.glass.tri([t,i,h],[e,i,h],[e,s,h],[0,0,1],u(t,i),u(e,i),u(e,s)),n.glass.tri([t,i,h],[e,s,h],[t,s,h],[0,0,1],u(t,i),u(e,s),u(t,s))}function Fy(n,t,e,i,s){const o=na,r=n.iron,a=o-.02,l=o+.16,c=(u,f,m,_=l)=>r.board(Math.min(t+i*u,t+i*f),Math.max(t+i*u,t+i*f),e-m,e+m,a-.2,_);c(-1.05,-.12,1.2);for(const u of[-1,1])r.disc(t-i*.58,e+u*1.42,.42,a-.2,l),r.disc(t-i*.58,e+u*1.95,.24,a-.2,l);c(-.16,.16,1.05,l+.16),c(.1,1.5,.62);for(const u of[-1,1])r.disc(t+i*.7,e+u*.85,.46,a,l),r.disc(t+i*1.5,e+u*.62,.4,a,l);for(const[u,f]of[[-.58,.6],[-.58,-.6],[.75,.5],[.75,-.5]])n.stud.disc(t+i*u,e+f,.13,l,l+.07,8);if(!s)return;const d=9.2,h=[[t+i*1.4,e-.34],[t+i*d,e-.24],[t+i*d,e+.24],[t+i*1.4,e+.34]];r.poly(i>0?h:h.reverse(),a,l),r.disc(t+i*(d+.1),e+.42,.36,a,l),r.disc(t+i*(d+.1),e-.42,.36,a,l),r.disc(t+i*(d+.55),e,.34,a,l);for(const u of[2.6,6])n.stud.disc(t+i*u,e,.13,l,l+.07,8)}function kd(n,t,e,i){const s=n.iron,o=na-.05,r=na+.18;s.board(t-.52,t+.52,e-2.1,e+2.1,o,r);for(const l of[-1,1])s.disc(t,e+l*2.2,.74,o,r),s.disc(t-.55,e+l*2.75,.36,o,r),s.disc(t+.55,e+l*2.75,.36,o,r),s.poly(l>0?[[t-.4,e+2.8],[t+.4,e+2.8],[t,e+4]]:[[t+.4,e-2.8],[t-.4,e-2.8],[t,e-4]],o,r);s.disc(t,e+.55,.5,r,r+.9);const a=[[t-i*.3,e+.25],[t+i*2.2,e+.42],[t+i*3.5,e+.1],[t+i*3.7,e+.45],[t+i*2.3,e+.9],[t-i*.3,e+.85]];s.poly(i>0?a:a.reverse(),r+.75,r+1.1)}function By(n,t,e,i,s,o){const r=n.timber,a=na,l=-1.3,c=e+t.stile,d=i-t.stile,h=s+t.glassFrom,u=o-t.top;if(r.board(e,c,s,o,l,a,!0),r.board(d,i,s,o,l,a,!0),r.board(c,d,u,o,l,a-.015),r.board(c,d,s,s+t.bottom,l,a-.015),im(n,c,d,h,u,t.rows,t.cols,a),t.panel==="none")return;const f=s+t.bottom,m=h-t.mid;if(r.board(c,d,m,h,l,a-.015),t.panel==="raised"){const _=a-.62;r.slope(c,d,f,m,.45,a-.015,_),r.slope(c+.45,d-.45,f+.45,m-.45,1.35,_,a-.12),r.face(c+1.8,d-1.8,f+1.8,m-1.8,a-.12)}else{const _=a-.5,g=Math.max(2,Math.round((d-c)/3.7)),p=(d-c)/g;n.dark.face(c,d,f,m,_-.25);for(let y=0;y<g;y++)r.board(c+y*p+.05,c+(y+1)*p-.05,f,m,_-.25,_,!0);r.slope(c,d,f,m,.32,a-.015,_+.02)}}function zy(n,t,e,i,s){const o=ky[t],r=e.u1-e.u0>36,a=s.left,l=s.right,c=.12;n.timber.board(e.u0-a,e.u0,e.v0-.5,e.v1+.9,-.7,.42,!0),n.timber.board(e.u1,e.u1+l,e.v0-.5,e.v1+.9,-.7,.42,!0),n.timber.board(e.u0,e.u1,e.v1,e.v1+.9,-.7,.42),n.timber.board(e.u0,e.u1,e.v0-.5,e.v0,-.9,.5),n.timber.board(e.u0-a,e.u1+l,e.v1+.9,e.v1+1.6,-.2,1);const d=(e.u0+e.u1)/2,h=e.v1-e.v0,u=r?[[e.u0+c,d-c/2,!0],[d+c/2,e.u1-c,!1]]:[[e.u0+c,e.u1-c,(i??"R")==="L"]];for(const[f,m,_]of u)By(n,o,f,m,e.v0+c,e.v1-c),o.hinges.forEach((g,p)=>Fy(n,_?f:m,e.v0+h*o.hingeAt[p],_?1:-1,g==="strap"));if(r)kd(n,u[1][0]+o.stile/2,e.v0+38.5,1);else{const f=u[0][2];kd(n,f?u[0][1]-o.stile/2:u[0][0]+o.stile/2,e.v0+38.5,f?-1:1)}}function Hy(n,t,e,i,s,o=!1){const r=Oy[t],a=n.timber,l=.14,c=1.85;a.mitred(e.u0,e.u1,e.v0,e.v1,s.left,s.right,1.5,1.5,-.7,.5),a.board(e.u0-s.left,e.u1+s.right,e.v0-1.5,e.v0-.75,.4,.95);const d=e.u0+l,h=e.u1-l,u=e.v0+l,f=e.v1-l-(i?.25:0),m=na+(i?.12:0),_=-1;i&&!o&&n.dark.face(e.u0,e.u1,e.v1-.6,e.v1,_-.02);const g=[a.pos.length,n.glass.pos.length];if(a.board(d,d+c,u,f,_,m,!0),a.board(h-c,h,u,f,_,m,!0),a.board(d+c,h-c,f-c,f,_,m-.015),a.board(d+c,h-c,u,u+c,_,m-.015),im(n,d+c,h-c,u+c,f-c,r.rows,r.cols,m),i&&o&&(bi(a,g[0],f,14),bi(n.glass,g[1],f,14)),i)for(const p of[.22,.78]){const y=d+(h-d)*p;n.stud.board(y-1.1,y+1.1,f-.05,f+.42,m-.3,m+.14)}}function bi(n,t,e,i){const s=Math.tan(i*Math.PI/180);for(let o=t;o<n.pos.length;o+=3)n.pos[o+2]+=Math.max(0,e-n.pos[o+1])*s}function $y(n,t,e){const i=new An,s=t/3*2;i.pos=n.pos.splice(t),i.nor=n.nor.splice(t),i.uv=n.uv.splice(s);for(let o=0;o<i.pos.length;o+=3)i.pos[o]-=e;return i}function Gy(n,t,e){const i=n.timber,s=-.5,o=.62;i.mitred(t.u0,t.u1,t.v0,t.v1,Math.min(.75,e.left),Math.min(.75,e.right),.9,.75,-.6,.2),i.mitred(t.u0+o,t.u1-o,t.v0+o,t.v1-o,o,o,o,o,-.6,.06),Ml(n,t.u0+o,t.u1-o,t.v0+o,t.v1-o,s)}function Ml(n,t,e,i,s,o){n.glass.tri([t,i,o],[e,i,o],[e,s,o],[0,0,1],[0,0],[1,0],[1,1]),n.glass.tri([t,i,o],[e,s,o],[t,s,o],[0,0,1],[0,0],[1,1],[0,1])}const Vy=n=>n===3?1:n===4?2:0;function Wy(n,t,e,i,s,o=!1){const r=n.timber,a=Math.min(1.1,s.left),l=Math.min(1.1,s.right),c=1.25,d=.34,h=1.7;r.mitred(t.u0+c,t.u1-c,t.v0+c,t.v1-c,c+a,c+l,c+.4,c+.4,-1,d),r.board(t.u0-a-.5,t.u1+l+.5,t.v0-1.1,t.v0-.25,-.5,1.25);const u=t.u0+c,f=t.u1-c,m=t.v0+c,_=t.v1-c,g=(f-u-h*(e-1))/e;for(let p=1;p<e;p++)r.board(u+p*g+(p-1)*h,u+p*(g+h),m,_,-1,d,!0);for(let p=0;p<e;p++){const y=u+p*(g+h),x=y+g;if(!i||p!==Vy(e)){r.slope(y,x,m,_,.35,d,d-.55),Ml(n,y,x,m,_,d-.6);continue}const v=1.75,R=.75,A=y-R,T=x+R,C=m-R,w=_+R*.7,M=d+.75,b=M-.6,L=[r.pos.length,n.glass.pos.length];r.board(A,A+v,C,w,d,M,!0),r.board(T-v,T,C,w,d,M,!0),r.board(A+v,T-v,w-v,w,d,M-.015),r.board(A+v,T-v,C,C+v,d,M-.015),r.slope(A+v,T-v,C+v,w-v,.4,M,b),Ml(n,A+v,T-v,C+v,w-v,b-.02),o&&(bi(r,L[0],w,16),bi(n.glass,L[1],w,16));for(const N of[.22,.78]){const z=A+(T-A)*N;n.stud.board(z-1.1,z+1.1,w-.05,w+.4,M-.4,M+.08)}}}function Xy(n,t,e,i,s,o){const r=n.stud,a=s>12?1.2:1,l=d=>t+i*d;r.board(Math.min(l(-.95),l(-.05)),Math.max(l(-.95),l(-.05)),e-2.1*a,e+2.1*a,o-.1,o+.14),r.board(Math.min(l(-.12),l(.3)),Math.max(l(-.12),l(.3)),e-.95*a,e+.95*a,o,o+.3);const c=[[l(.2),e-.95*a],[l(s-.3),e-.34],[l(s),e-.16],[l(s),e+.16],[l(s-.3),e+.34],[l(.2),e+.95*a]];r.poly(i>0?c:c.reverse(),o-.05,o+.13);for(const[d,h]of[[s*.96,0],[s*.52,0],[s*.2,.4],[s*.2,-.4],[-.5,1.4*a],[-.5,-1.4*a]])n.iron.disc(l(d),e+h,.13,o+.1,o+.17,7)}function qy(n,t,e,i,s,o){const r=n.stud,a=c=>t+i*c,l=(c,d,h,u,f)=>r.board(Math.min(a(c),a(d)),Math.max(a(c),a(d)),h,u,o-.1,f);l(-1.35,.15,e-1.9,e+1.9,o+.12);for(const c of[-1,1])r.disc(a(-.6),e+c*2.2,.75,o-.1,o+.12),r.disc(a(-.6),e+c*1.55,.55,o,o+.75),l(-1,-.2,e+c*1.55-.4,e+c*1.55+.4,o+.6);l(-1,1.2,e-.95,e+.95,o+.62),l(.2,s-.5,e-.95,e+.95,o+.26),r.disc(a(s-.5),e,.95,o-.05,o+.26);for(const c of[2.6,s*.36,s*.68,s-.9])n.iron.disc(a(c),e,c<3?.3:.16,o+.24,o+(c<3?.42:.3),8)}function Yy(n,t,e,i){const s=n.timber,o=.22,r=.16,a=(t.u0+t.u1)/2,l=t.v1-t.v0,c=e.ironwork==="tee9"?3.6:4.4;n.dark.face(t.u0,t.u1,t.v0,t.v1,-.72);const d=e.pair?[[t.u0+r,a-r*.6,!0],[a+r*.6,t.u1-r,!1]]:[[t.u0+r,t.u1-r,e.hinges==="L"]],h=1.45,u=v=>v?s.board(t.u0-Math.min(h,i.left),t.u0,t.v0-.4,t.v1+.3,-.5,.24,!0):s.board(t.u1,t.u1+Math.min(h,i.right),t.v0-.4,t.v1+.3,-.5,.24,!0);for(const[v,R,A]of d){e.strips&&u(A);const T=e.stable?[[t.v0+r,t.v0+l*.52],[t.v0+l*.52+.3,t.v1-r]]:[[t.v0+r,t.v1-r]];for(const[b,L]of T)for(let N=0;N<R-v-.05;N+=c){const z=A?v+N:Math.max(v,R-N-c),P=A?Math.min(R,v+N+c):R-N;P-z>.3&&(s.board(z+.05,P-.05,b,L,-.6,o,!0),s.quad([z+.05,b,o],[z+.05,L,o],[z-.02,L,o-.12],[z-.02,b,o-.12],!0))}const C=A?v:R,w=A?1:-1,M=R-v;if(e.ironwork==="band")for(const b of[.06,.94])qy(n,C,t.v0+l*b,w,Math.min(22,M*.76),o);else for(const b of e.stable?[.1,.42,.62,.9]:[.13,.5,.88])Xy(n,C,t.v0+l*b,w,Math.min(e.ironwork==="tee15"?14:9,M*.62),o)}const f=d[d.length-1],m=e.pair?a:f[2]?f[1]:f[0],_=e.pair?1:f[2]?-1:1;if(e.ironwork==="band"){kd(n,m+_*1.9,t.v0+38.5,_);return}const g=n.stud,p=o,y=(v,R,A,T,C)=>g.board(Math.min(m+_*v,m+_*R),Math.max(m+_*v,m+_*R),A,T,p-.1,C),x=t.v0+36;y(.7,3.4,x-.62,x+.62,p+.12),y(-1.3,.8,x-.5,x+.5,p+.2),y(-1.7,-.5,x-.95,x+.95,p+.1),g.disc(m-_*1.05,x,.32,p+.1,p+.7);for(const v of[.1,.9]){const R=t.v0+l*v;y(-1.5,.9,R-.34,R+.34,p+.24),g.disc(m-_*.9,R,.24,p+.2,p+.34,8)}}function Ga(n,t,e,i,s){for(const o of e)n.timber.board(Math.min(t-i*.5,t+i*3.4),Math.max(t-i*.5,t+i*3.4),o-1.05,o+1.05,s-.1,s+.55),n.timber.disc(t+i*3.4,o,1.05,s-.1,s+.55,14),n.timber.board(t-.42,t+.42,o-1.6,o+1.6,s-.1,s+.95)}function fs(n,t,e,i,s,o){n.timber.slope(t,e,i,s,.6,o,o-.45),n.dark.mitred(t+.85,e-.85,i+.85,s-.85,.25,.25,.25,.25,o-.8,o-.44),Ml(n,t+.6,e-.6,i+.6,s-.6,o-.55)}function jy(n,t,e,i=!1){const s=[],o=n.timber,r=-.1,a=.5,l=1.25,c=t.v0+l,d=-2.8;o.board(t.u0-(e.corner==="L"?1.9:.5),t.u1+(e.corner==="R"?1.9:.5),t.v0,c,d,1.9);const h=(T,C,w,M,b)=>{if(!e.leaded)return s;const L=Math.max(2,Math.round((C-T)/6)),N=Math.max(2,Math.round((M-w)/6.6)),z=.13,P=b-.55,B=b-.44;for(let X=1;X<L;X++){const V=T+(C-T)*X/L;n.stud.board(V-z,V+z,w,M,P,B,!0)}for(let X=1;X<N;X++){const V=w+(M-w)*X/N;n.stud.board(T,C,V-z,V+z,P,B)}},u=e.door?1.3:2;o.mitred(t.u0+u,t.u1-u,c+u,t.v1-u,u,u,u,u,d,r);const f=(T,C,w,M,b,L=b)=>{const N=T+b,z=C-b;o.mitred(N,z,w+L,M-b,b,b,L,b,r-.6,a),fs(n,N,z,w+L,M-b,a),h(N+.9,z-.9,w+L+.9,M-b-.9,a)},m=(T,C,w,M,b,L)=>{const N=T+b,z=C-b,P=w+L,B=M-b,X=t.v0+36;o.mitred(N,z,P,B,b,b,L,b,r-.6,a);const V=(lt,Et)=>{o.slope(N,z,lt,Et,.6,a,a-.45);const yt=N+.6,Vt=z-.6,ae=Math.max(2,Math.round((Vt-yt)/3.6));for(let j=0;j<ae;j++)o.board(yt+(Vt-yt)*j/ae+.07,yt+(Vt-yt)*(j+1)/ae-.07,lt+.6,Et-.6,r-.6,a-.45,!0);n.dark.board(yt,Vt,lt+.6,Et-.6,r-.7,a-.62)};if(e.glass==="solid")return V(P,B),s;o.board(N,z,X-1.9,X+1.9,r-.6,a),V(P,X-1.9),fs(n,N,z,X+1.9,B,a),h(N+.9,z-.9,X+2.8,B-.9,a)},_=(T,C,w,M,b,L)=>(e.glass&&e.glass!=="full"?m:f)(T,C,w,M,b,L),g=()=>[o,n.glass,n.dark,n.stud],p=()=>g().map(T=>T.pos.length),y=(T,C,w)=>{const[M,b,L,N]=g().map((z,P)=>$y(z,T[P],C));s.push({u:C,deg:w,timber:M,glass:b,dark:L,stud:N})},x=(T,C,w)=>{n.stud.board(T-.55,T+.55,C-5.6,C+3.4,a-.05,a+.35),n.stud.board(T-.4,T+.4,C-.4,C+.4,a+.3,a+1.5),n.stud.board(Math.min(T-w*.35,T+w*4.6),Math.max(T-w*.35,T+w*4.6),C-.38,C+.38,a+1.25,a+1.75)};if(e.door&&e.midrailIn){const T=c+1.1,C=t.v1-1.1,w=e.hinge??1,M=3.7,b=t.v0+e.midrailIn,L=t.u0+1.1,N=t.u1-1.1,z=p();return o.mitred(L+M,N-M,T+4.4,C-M,M,M,4.4,M,r-.6,a),o.board(L+M,N-M,b-1.9,b+1.9,r-.6,a),fs(n,L+M,N-M,b+1.9,C-M,a),o.slope(L+M,N-M,T+4.4,b-1.9,.6,a,a-.45),o.board(L+M+.6,N-M-.6,T+5,b-2.5,r-.6,a-.45),x(w>0?N-1.75:L+1.75,t.v0+41.5,-w),y(z,w>0?L:N,w*78),Ga(n,w>0?t.u0+1:t.u1-1,[9.4,37.4,65.1].map(P=>t.v1-P),w,a-.2),s}if(e.corner){const C=e.corner==="R",w=C?t.u1:t.u0,M=C?t.u0+2:t.u0+4.7,b=C?t.u1-4.7:t.u1-2;if(o.board(C?w-4.7:w-.9,C?w+.9:w+4.7,c,t.v1,d,.9,!0),e.lightIn){const L=C?t.u0+e.lightIn:t.u1-e.lightIn;o.board(L-1.1,L+1.1,c+2,t.v1-2,d,r,!0),fs(n,C?L+1.1:M,C?b:L-1.1,c+2,t.v1-2,r),f(C?t.u0+1:L-.4,C?L+.4:t.u1-1,c+1,t.v1-1,2.7)}else fs(n,M,b,c+2,t.v1-2,r);return s}if(e.casement){const T=(t.u0+t.u1)/2;return o.board(T-1.3,T+1.3,c+u,t.v1-u,d,r),f(t.u0+1,T-.5,c+1,t.v1-1,2.7),f(T+.5,t.u1-1,c+1,t.v1-1,2.7),s}if(e.topHung){const T=[o.pos.length,n.glass.pos.length,n.dark.pos.length],C=t.v1-1;return f(t.u0+1,t.u1-1,c+1,C,2.7),i&&(bi(o,T[0],C,14),bi(n.glass,T[1],C,14),bi(n.dark,T[2],C,14)),s}if(e.door){const T=(t.u0+t.u1)/2,C=c+1.1,w=t.v1-1.1,M=[9.4,37.4,65.1].map(b=>t.v1-b).filter(b=>b>c+4);if(t.u1-t.u0<45){const b=e.hinge??1,L=p();return _(t.u0+1.1,t.u1-1.1,C,w,3.7,4.4),x(b>0?t.u1-2.85:t.u0+2.85,t.v0+41.5,-b),y(L,b>0?t.u0+1.1:t.u1-1.1,b*78),Ga(n,b>0?t.u0+1:t.u1-1,M,b,a-.2),s}for(const b of[-1,1]){const L=p();_(b<0?t.u0+1.1:T+.06,b<0?T-.06:t.u1-1.1,C,w,3.7,4.4),x(T+b*1.75,t.v0+41.5,b),y(L,b<0?t.u0+1.1:t.u1-1.1,-b*78)}return Ga(n,t.u0+1,M,1,a-.2),Ga(n,t.u1-1,M,-1,a-.2),s}const v=e.opening||e.transomIn?t.v0+(e.transomIn??(t.v1-t.v0)/2):null;if(v===null)return fs(n,t.u0+u,t.u1-u,c+u,t.v1-u,r),s;if(o.board(t.u0+u,t.u1-u,v-1.2,v+1.2,d,r),fs(n,t.u0+u,t.u1-u,c+u,v-1.2,r),!e.opening)return fs(n,t.u0+u,t.u1-u,v+1.2,t.v1-u,r),s;const R=[o.pos.length,n.glass.pos.length,n.dark.pos.length],A=t.v1-.9;return f(t.u0+1,t.u1-1,v-.2,A,3.2),i&&(bi(o,R[0],A,14),bi(n.glass,R[1],A,14),bi(n.dark,R[2],A,14)),s}const Ky=""+new URL("timber-D3LakhHl.webp",import.meta.url).href;let Ys=null;const Zy=new Promise(n=>{if(typeof Image>"u")return n();const t=new Image;t.onload=()=>{Ys=t,n()},t.onerror=()=>n(),t.src=Ky}),Jy=2.6,Va=.8,Qy={front:["left","right"],back:["right","left"],left:["back","front"],right:["front","back"]},xf={front:"back",back:"front",left:"right",right:"left"};function Ah(n){if(!n.potting)return null;const t=Fe(n)?"front":"left",e=c=>n.walls[c].openings.filter(d=>d.kind==="window").length,i=e(xf[t])>e(t)?xf[t]:t;if(n.walls[i].openings.some(c=>c.kind==="door"))return null;const[s,o]=Qy[i],r=[{w:s,near:c=>n.walls[s].frameLengthIn-c.fromLeftIn-c.widthIn},{w:o,near:c=>c.fromLeftIn}];let a=0,l=n.walls[s].frameLengthIn*.6;for(const c of r)for(const d of n.walls[c.w].openings){const h=c.near(d);d.kind==="door"?l=Math.min(l,h-1):h<8&&(a=Math.max(a,h+d.widthIn))}return a=Math.min(a||20.5,l),a>=9?{wall:i,depth:a}:null}const Rh=1/25.4,Or=95*Rh,Bs=45*Rh,ws=2.6,wf=32,sm=n=>{var t;return!!((t=n.studio)!=null&&t.groundScrews||n.groundScrews)},t1=n=>n-Or-ws,Mf=n=>{const t=Math.round(n/12*4)/4*.3048;return Math.max(Math.ceil((t-.05)/1.5),Math.floor(t))+1};let Ar=null;function e1(){if(Ar||typeof document>"u")return Ar;const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,8,32,32,32);return e.addColorStop(0,"rgba(74,62,48,0.9)"),e.addColorStop(.55,"rgba(96,82,64,0.55)"),e.addColorStop(1,"rgba(120,106,86,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ar=new si(n),Ar.colorSpace=ze,Ar}function n1(n){const t=[],e=[],i=[],o=-ws-wf,r=o+13,a=new ie(10988200),l=new ie(13619144),c=new ie,d=(m,_)=>{for(const g of[0,1,2,0,2,3])t.push(...m[g]),e.push(..._[g]),n==="above"?i.push(.62,.65,.68):(c.copy(a).lerp(l,Math.min(1,Math.max(0,(-ws-m[g][1])/wf))**1.3),i.push(c.r,c.g,c.b))},h=m=>m>r?1.45:Math.max(.12,1.45*(m-o)/(r-o)),u=(m,_,g,p,y=14)=>{for(let x=0;x<y;x++){const v=x/y*Math.PI*2,R=(x+1)/y*Math.PI*2,A=(C,w,M)=>[Math.cos(C)*w,M,Math.sin(C)*w],T=C=>[Math.cos(C),0,Math.sin(C)];d([A(R,g,m),A(v,g,m),A(v,p,_),A(R,p,_)],[T(R),T(v),T(v),T(R)])}};if(n==="above"){u(-ws-.4,-.3,1.45,1.45),u(-.45,0,3.1,3.1,20);const m=20;for(let _=0;_<m;_++){const g=_/m*Math.PI*2,p=(_+1)/m*Math.PI*2,y=[0,-1,0];d([[0,-.45,0],[Math.cos(g)*3.1,-.45,Math.sin(g)*3.1],[Math.cos(p)*3.1,-.45,Math.sin(p)*3.1],[0,-.45,0]],[y,y,y,y])}}else{u(r,-ws,1.45,1.45),u(o,r,.12,1.45);const m=-ws-9,_=o+1.5,g=7,p=20*g;for(let y=0;y<p;y++){const x=C=>{const w=m+(_-m)*C/p,M=C/20*Math.PI*2,b=h(w),L=b+1.25*Math.min(1,(w-o)/7+.25);return[[Math.cos(M)*b*.9,w+.3,Math.sin(M)*b*.9],[Math.cos(M)*L,w,Math.sin(M)*L],[Math.cos(M)*b*.9,w-.3,Math.sin(M)*b*.9]]},v=x(y),R=x(y+1),A=[0,1,0],T=[0,-1,0];d([v[0],R[0],R[1],v[1]],[A,A,A,A]),d([v[1],R[1],R[2],v[2]],[T,T,T,T])}}const f=new xn;return f.setAttribute("position",new Se(t,3)),f.setAttribute("normal",new Se(e,3)),f.setAttribute("color",new Se(i,3)),f}function i1(n,t,e,i,s,o,r){const a=new Qt({color:9077848,roughness:.95}),l=s-Or,c=s-Or/2,d=(w,M,b,L,N,z,P)=>{const B=new Wt(new ge(w,M,b),P);return B.position.set(L,N,z),B.castShadow=B.receiveShadow=!0,n.add(B),B};for(const w of[-1,1])d(t,Or,Bs,0,c,i+w*(e/2-Bs/2),a);const h=Math.max(1,Math.round((t-Bs)/24.5));for(let w=0;w<=h;w++)d(Bs,Or,e-Bs*2,-t/2+Bs/2+(t-Bs)*w/h,c,i,a);const u=28*Rh,f=o-l+.15,m=w=>{const M=r();return M.repeat.set(w/40,.25),M.offset.set(w%7/7,.25*(Math.round(w)%4)),new Qt({map:M,roughness:.92})},_=new Qt({color:9732703,roughness:.95}),g=o-f/2,p=.1,y=m(t+u*2),x=m(e);for(const w of[-1,1])d(t+(u+p)*2,f,u,0,g,i+w*(e/2+p+u/2),[_,_,_,_,y,y]),d(u,f,e+p*2,w*(t/2+p+u/2),g,i,[x,x,_,_,_,_]);const v=Mf(t),R=Mf(e),A=v*R,T=[];for(let w=0;w<v;w++)for(let M=0;M<R;M++)T.push(new de().makeTranslation(-t/2+1.6+(t-3.2)*w/(v-1),l,i-e/2+1.6+(e-3.2)*M/(R-1)));for(const w of["above","below"]){const M=new $r(n1(w),new Qt({vertexColors:!0,roughness:w==="above"?.45:.9,metalness:w==="above"?.35:0,side:gn}),A);T.forEach((b,L)=>M.setMatrixAt(L,b)),M.castShadow=w==="above",M.receiveShadow=w==="above",M.userData.screws=A,n.add(M)}const C=new $r(new zl(4.6,20).rotateX(-Math.PI/2),new Qt({map:e1(),transparent:!0,depthWrite:!1,roughness:1}),A);return T.forEach((w,M)=>C.setMatrixAt(M,new de().makeTranslation(0,-ws+.05,0).multiply(w))),n.add(C),l-ws}const Le=1/25.4,Rr=.75,s1=3,yf=4,om=1.5,We=1.2,bf=68.5,Cr=.5,Mi=new F(0,1,0);function o1(){yl.clear(),bl.clear()}const r1=()=>[...[...yl.values()].map(n=>n.tex),...bl.values(),...Od.values(),...[Fr,vs].filter(n=>!!n)],a1=[[/anthracite/i,4211535],[/battleship/i,5070701],[/black/i,2171172],[/forest/i,5465183],[/french/i,12370849],[/gardenia|cream/i,16775651],[/light grey|light gray/i,10596287],[/sage/i,8822941],[/green/i,5465183],[/grey|gray/i,9080207]],Sf=[[/silver birch/i,12892332],[/walnut/i,9069110],[/granite/i,4080199],[/oak/i,8748403],[/stone/i,8226188]],l1=[[/silver birch/i,11049870],[/walnut/i,7294506],[/granite/i,3093303],[/oak/i,7235422],[/stone/i,6581363]],Ef={Anthracite:3685954,White:15921645,Black:1513498},c1=11893066,Wa={Anthracite:2500651,White:15658214,Black:1382170},d1=14268810,h1=12748122;function u1(n){const t=n.treatment??"";if(Yd(n)){for(const[e,i]of Sf)if(e.test(`${t} ${n.cladding}`))return{colour:i,painted:!0};return{colour:Sf[4][1],painted:!0}}for(const[e,i]of a1)if(e.test(t))return{colour:i,painted:!0};return rm(n)?{colour:c1,painted:!1}:/golden|complete/i.test(t)?{colour:h1,painted:!1}:{colour:d1,painted:!1}}function f1(n){const t=jd(n).toLowerCase();return t.includes("green")?5661775:t.includes("epdm")?2500650:3882303}const rm=n=>/cedar/i.test(n.cladding??"");function p1(n){const t=n.cladding??"";return Yd(n)?"composite":rm(n)?"cedar":/weather|feather/i.test(t)?"weatherboard":/super|loglap/i.test(t)?"loglap":/heavy/i.test(t)?"tg":"shiplap"}const Gl={shiplap:4.5,weatherboard:4.5,tg:4.5,loglap:4.5,composite:150*Le,cedar:3.5},ps=.5,Tf={weatherboard:[38,19],shiplap:[31,12],tg:[34,15],loglap:[62,22]};function gr(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const oo=n=>`#${n.getHexString()}`,yl=new Map;function xi(n,t,e,i=!1){const s=[n,t,e,i].join("|");let o=yl.get(s);o||yl.set(s,o=_1(n,t,e,i));const r=o.tex.clone();return r.version++,{...o,tex:r}}function am(n,t,e,i){const s=new ie(i),o=a=>Math.min(255,Math.round(a*255*sl)),r={r:0,g:0,b:0};s.getRGB(r,ze),n.globalCompositeOperation="multiply",n.fillStyle=`rgb(${o(r.r)},${o(r.g)},${o(r.b)})`,n.fillRect(0,0,t,e),n.globalCompositeOperation="source-over"}const lm=`rgb(${Math.round(255/sl)},${Math.round(255/sl)},${Math.round(255/sl)})`,cm=n=>n==="cedar"?.85:1;function m1(n,t,e,i){const s=Ud,o=2048,r=77,a=s*r,l=document.createElement("canvas");l.width=o,l.height=a;const c=l.getContext("2d"),d=gr(t.length*131+(i?991:0));c.fillStyle=lm,c.fillRect(0,0,o,a),c.globalAlpha=cm(t);for(let u=0;u<s;u++){const f=(u*7+3)%s,m=Math.round(d()*o),_=d()>.5;c.save(),_?(c.translate(o,u*r),c.scale(-1,1)):c.translate(0,u*r);for(const g of[m-o,m])c.drawImage(Ys,0,f*vf+(vf-r)/2,o,r,g,0,o,r);c.restore()}if(c.globalAlpha=1,t==="cedar")for(let u=0;u<s;u++){const f=d();c.fillStyle=f>.5?`rgba(70,32,14,${(f-.5)*.55})`:`rgba(255,226,190,${(.5-f)*.34})`,c.fillRect(0,u*r,o,r)}am(c,o,a,n);for(let u=0;u<s;u++)Ch(c,t,e,u*r,r,o);const h=new si(l);return h.wrapS=h.wrapT=ii,h.colorSpace=ze,h.anisotropy=8,i&&(h.rotation=Math.PI/2,h.center.set(0,0)),{tex:h,tileW:Nd,tileH:s*Gl[t]}}function Ch(n,t,e,i,s,o){let r;if(t==="weatherboard")r=n.createLinearGradient(0,i,0,i+s),r.addColorStop(0,"rgba(0,0,0,0.38)"),r.addColorStop(.14,"rgba(0,0,0,0.16)"),r.addColorStop(.5,"rgba(0,0,0,0.02)"),r.addColorStop(.95,"rgba(255,255,255,0.12)"),r.addColorStop(1,"rgba(255,255,255,0.06)"),n.fillStyle=r,n.fillRect(0,i,o,s),n.fillStyle="rgba(0,0,0,0.5)",n.fillRect(0,i+s-3,o,3);else if(t==="shiplap"){const a=s*.2;r=n.createLinearGradient(0,i,0,i+a),r.addColorStop(0,"rgba(0,0,0,0.34)"),r.addColorStop(.55,"rgba(0,0,0,0.12)"),r.addColorStop(1,"rgba(255,255,255,0.07)"),n.fillStyle=r,n.fillRect(0,i,o,a),n.fillStyle="rgba(0,0,0,0.34)",n.fillRect(0,i+s-3,o,2),n.fillStyle="rgba(255,255,255,0.14)",n.fillRect(0,i+s-1,o,1)}else if(t==="loglap"){r=n.createLinearGradient(0,i,0,i+s);const a=[[0,.62],[.035,.4],[.1,.14],[.2,.02],[.8,.02],[.9,.12],[.965,.36],[1,.62]];for(const[l,c]of a)r.addColorStop(l,`rgba(0,0,0,${e?c*.72:c})`);n.fillStyle=r,n.fillRect(0,i,o,s)}else n.fillStyle="rgba(255,255,255,0.10)",n.fillRect(0,i+s-6,o,2),n.fillStyle="rgba(0,0,0,0.42)",n.fillRect(0,i+s-4,o,3),n.fillStyle="rgba(0,0,0,0.12)",n.fillRect(0,i+s-1,o,1),n.fillRect(0,i,o,2)}function g1(n,t,e){const r=document.createElement("canvas");r.width=16,r.height=8*77;const a=r.getContext("2d");a.fillStyle=oo(new ie(n)),a.fillRect(0,0,16,8*77);for(let c=0;c<8;c++)Ch(a,t,!0,c*77,77,16);const l=new si(r);return l.wrapS=l.wrapT=ii,l.colorSpace=ze,l.anisotropy=8,e&&(l.rotation=Math.PI/2,l.center.set(0,0)),{tex:l,tileW:60,tileH:8*Gl[t]}}function _1(n,t,e,i){if(e&&t!=="composite")return g1(n,t,i);if(Ys&&t!=="composite")return m1(n,t,e,i);const s=10,o=1024,r=o/s,a=document.createElement("canvas");a.width=a.height=o;const l=a.getContext("2d"),c=gr(n^(e?77:3)^(i?991:0)^t.length*131),d=new ie(n),h=e?.05:.11;for(let _=0;_<s;_++){const g=Math.round(_*r),p=1+(c()-.5)*(e?.05:t==="cedar"?.34:.14),y=(c()-.5)*(e?0:.035),x=d.clone().multiplyScalar(p);x.r=Math.min(1,x.r+y),x.b=Math.max(0,x.b-y),l.fillStyle=oo(x),l.fillRect(0,g,o,r+1);for(let v=0;v<46;v++){const R=g+4+c()*(r-8),A=c()*o,T=160+c()*700,C=h*(.3+c()*.9);l.fillStyle=c()>.3?`rgba(60,36,14,${C})`:`rgba(255,244,220,${C*.8})`;const w=c()>.85?2:1;l.fillRect(A,R,T,w),A+T>o&&l.fillRect(A-o,R,T,w)}if(!e&&t!=="cedar"&&c()<.3){const v=40+c()*(o-80),R=g+r*(.3+c()*.4),A=5+c()*7,T=l.createRadialGradient(v,R,0,v,R,A*2.2);T.addColorStop(0,"rgba(70,40,15,0.55)"),T.addColorStop(.45,"rgba(80,48,20,0.25)"),T.addColorStop(1,"rgba(80,48,20,0)"),l.fillStyle=T,l.beginPath(),l.ellipse(v,R,A*2.6,A*1.5,0,0,Math.PI*2),l.fill()}Ch(l,t,e,g,r,o)}const u=new si(a);u.wrapS=u.wrapT=ii,u.colorSpace=ze,u.anisotropy=8;const f=60,m=s*Gl[t];return i&&(u.rotation=Math.PI/2,u.center.set(0,0)),{tex:u,tileW:f,tileH:m}}const bl=new Map;function Af(n,t){const e=`${n}|${t}`;let i=bl.get(e);return i||bl.set(e,i=v1(n,t)),i=i.clone(),i.version++,i}function v1(n,t){if(t){const c=document.createElement("canvas");c.width=c.height=8;const d=c.getContext("2d");d.fillStyle=oo(new ie(n)),d.fillRect(0,0,8,8);const h=new si(c);return h.wrapS=h.wrapT=ii,h.colorSpace=ze,h}if(Ys){const c=document.createElement("canvas");c.width=Ys.width,c.height=Ys.height;const d=c.getContext("2d");d.fillStyle=lm,d.fillRect(0,0,c.width,c.height),d.globalAlpha=cm(null),d.drawImage(Ys,0,0),d.globalAlpha=1,am(d,c.width,c.height,n);const h=new si(c);return h.wrapS=h.wrapT=ii,h.colorSpace=ze,h.anisotropy=8,h}const e=1024,i=document.createElement("canvas");i.width=e,i.height=e/2;const s=i.getContext("2d"),o=gr(n^4242),r=i.height,a=t?.035:.12;s.fillStyle=oo(new ie(n)),s.fillRect(0,0,e,r);for(let c=0;c<26&&!t;c++)s.fillStyle=o()>.5?`rgba(120,66,20,${.05*o()})`:`rgba(255,236,200,${.08*o()})`,s.fillRect(0,o()*r,e,8+o()*40);for(let c=0;c<900;c++){const d=o()*r,h=o()*e,u=120+o()*640,f=a*(.25+o());s.fillStyle=o()>.32?`rgba(88,46,14,${f})`:`rgba(255,240,212,${f*.8})`,s.fillRect(h,d,u,o()>.9?2:1),h+u>e&&s.fillRect(h-e,d,u,1)}if(!t)for(let c=0;c<7;c++){const d=o()*e,h=o()*r,u=5+o()*5,f=s.createRadialGradient(d,h,0,d,h,u*2);f.addColorStop(0,"rgba(84,42,12,0.6)"),f.addColorStop(.5,"rgba(96,52,18,0.26)"),f.addColorStop(1,"rgba(96,52,18,0)"),s.fillStyle=f,s.beginPath(),s.ellipse(d,h,u*2.4,u*1.4,0,0,Math.PI*2),s.fill()}const l=new si(i);return l.wrapS=l.wrapT=ii,l.colorSpace=ze,l.anisotropy=8,l}let Fr=null;function x1(){if(!Fr){const t=document.createElement("canvas");t.width=4,t.height=128;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,128);i.addColorStop(0,"rgba(112,126,134,0.5)"),i.addColorStop(.35,"rgba(58,66,70,0.44)"),i.addColorStop(1,"rgba(26,28,28,0.42)"),e.fillStyle=i,e.fillRect(0,0,4,128),Fr=new si(t),Fr.colorSpace=ze}const n=Fr.clone();return n.version++,n}let Pc=null;function Rf(){if(!Pc){const e=document.createElement("canvas");e.width=e.height=128;const i=e.getContext("2d"),s=i.createImageData(128,128);for(let o=0;o<128;o++)for(let r=0;r<128;r++){const a=(o+.5)/128,l=.06+.42*Math.pow(a,.62),c=Math.abs((r+.5)/128-.5)/l,d=Math.max(0,1-Math.pow(c,3.2))*Math.pow(1-a,1.25)*(c<1?1:0)*(.75+.5*Math.max(0,1-a*6)),h=(o*128+r)*4;s.data[h]=s.data[h+1]=s.data[h+2]=255*Math.min(1,d),s.data[h+3]=255}i.putImageData(s,0,0),Pc=new si(e)}const n=Pc.clone();return n.version++,n}let vs=null;function Cf(){if(!vs){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),s=gr(909),o=512/4;for(let r=0;r<4;r++){const a=new ie(10259047).multiplyScalar(.94+s()*.12);i.fillStyle=oo(a),i.fillRect(0,r*o,512,o);for(let l=0;l<90;l++)i.fillStyle=`rgba(${s()>.5?"60,48,28":"240,226,196"},${.03+s()*.07})`,i.fillRect(s()*512,r*o+s()*o,60+s()*260,1);for(let l=9;l<o-8;l+=9)i.fillStyle="rgba(38,28,14,0.3)",i.fillRect(0,r*o+l,512,3),i.fillStyle="rgba(255,246,222,0.13)",i.fillRect(0,r*o+l+3,512,2);i.fillStyle="rgba(22,16,8,0.8)",i.fillRect(0,r*o+o-5,512,5)}vs=new si(e),vs.wrapS=vs.wrapT=ii,vs.colorSpace=ze,vs.anisotropy=8}const n=vs.clone();return n.version++,n}function w1(n){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),s=gr(n),o=512/4;for(let a=0;a<4;a++)for(let l=0;l<2;l++){const c=(a*.37+l*.5)%1*512,d=oo(new ie(n).multiplyScalar(.93+s()*.14));for(const h of[c,c-512])i.fillStyle=d,i.fillRect(h,a*o,512/2,o);for(let h=0;h<60;h++){const u=a*o+s()*o,f=60+s()*180,m=c+s()*(512/2-f);i.fillStyle=`rgba(${s()>.4?"60,42,26":"255,246,226"},${.03+s()*.06})`;for(const _ of[m,m-512])i.fillRect(_,u,f,1+s())}i.fillStyle="rgba(40,28,18,0.35)";for(const h of[c,c-512])i.fillRect(h,a*o,1.5,o);i.fillRect(0,a*o,512,1.5)}const r=new si(e);return r.wrapS=r.wrapT=ii,r.colorSpace=ze,r.anisotropy=8,r}const Od=new Map;function M1(n){let t=Od.get(n);return t||Od.set(n,t=y1(n)),t}function y1(n){const e=document.createElement("canvas");e.width=e.height=256;const i=e.getContext("2d"),s=gr(n);i.fillStyle=oo(new ie(n)),i.fillRect(0,0,256,256);for(let r=0;r<5200;r++)i.fillStyle=s()>.5?`rgba(255,255,255,${.03+s()*.07})`:`rgba(0,0,0,${.04+s()*.1})`,i.fillRect(s()*256,s()*256,1+s(),1+s());const o=new si(e);return o.wrapS=o.wrapT=ii,o.colorSpace=ze,o}function ei(n,t,e,i,s,o){if(Fe(n)){if(t==="front")return o;if(t==="back")return s;const r=e/i;return t==="left"?s+r*(o-s):o-r*(o-s)}return t==="left"||t==="right"?s:e<=i/2?s+e/(i/2)*(o-s):s+(i-e)/(i/2)*(o-s)}function dm(n,t,e,i,s){return!Fe(n)&&(t==="front"||t==="back")?[{u0:0,u1:e/2,h0:i,h1:s},{u0:e/2,u1:e,h0:s,h1:i}]:[{u0:0,u1:e,h0:ei(n,t,0,e,i,s),h1:ei(n,t,e,e,i,s)}]}function b1(n,t,e,i,s,o=0){const r=new Hl,a=o,l=e-o,c=d=>ei(n,t,d,e,i,s);return r.moveTo(a,0),r.lineTo(l,0),r.lineTo(l,c(l)),!Fe(n)&&(t==="front"||t==="back")&&r.lineTo(e/2,s),r.lineTo(a,c(a)),r.lineTo(a,0),r}function ol(n,t=!1,e=null){if(e){const s=Cr+Wm(e);return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:s,v1:s+n.heightIn}}if(t&&(n.kind==="door"||Dl(n))){const s=Cr+(n.sillIn??0);return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:s,v1:n.heightIn+s}}if(n.kind==="door")return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:Cr,v1:Math.min(n.heightIn,bf)+Cr};const i=bf+Cr;return{u0:n.fromLeftIn,u1:n.fromLeftIn+n.widthIn,v0:i-n.heightIn,v1:i}}function If(n,t,e){const i={front:{o:new F(-t/2,0,e/2),u:new F(1,0,0),n:new F(0,0,1)},back:{o:new F(t/2,0,-e/2),u:new F(-1,0,0),n:new F(0,0,-1)},left:{o:new F(-t/2,0,-e/2),u:new F(0,0,1),n:new F(-1,0,0)},right:{o:new F(t/2,0,e/2),u:new F(0,0,-1),n:new F(1,0,0)}}[n],s=new de().makeBasis(i.u,Mi,i.n.clone().negate());return s.setPosition(i.o),{...i,m:s}}function S1(n,t="lbl"){const e=document.createElement("div");return e.className=t,e.textContent=n,new Ey(e)}function E1(n,t,e=0){var Ft,ve,ce,De,$,Rt,Y,it;const i=[],s=new Qn,o=[],r=ln(n)?0:om,a=n.walls.front.frameLengthIn+(Fe(n)?r*2:0),l=n.walls.left.frameLengthIn+(Fe(n)?0:r*2),c=(n.eavesMm??1880)*Le,d=(n.ridgeMm??2184)*Le,h=p1(n),u=h==="tg"||h==="loglap",{colour:f,painted:m}=u1(n),_=new ie(f),g=H=>_.clone().multiplyScalar(H),p=m?.7:.86,y=xi(f,h,m,((Ft=n.studio)==null?void 0:Ft.boards)==="vertical");y.tex.repeat.set(1/y.tileW,1/y.tileH);const x=h==="loglap",v=x?new Qt({color:g(.42),roughness:1}):new Qt({map:y.tex,roughness:p}),R=new Qt({map:y.tex,roughness:p}),A=new Qt({color:g(.72),roughness:.95}),T=new Qt({color:2893859,roughness:1}),C=new Qt({color:13225168,roughness:.38,metalness:.55}),w=new Qt({color:Ef[Ks(n)],roughness:.45,side:es}),M=new Qt({color:Ef.White,roughness:.45,side:In}),b=ln(n),L=!!n.summer,N=(H,q,et,ot)=>{const st=ol(H,b,L?Oc(H,n):null);if(st.u0+=ot,st.u1+=ot,b||L||H.kind==="door")return st;const ft=Math.max(0,st.v1-(Math.min(ei(n,q,st.u0,et,c,d),ei(n,q,st.u1,et,c,d))-1.2));return{...st,v0:st.v0-ft,v1:st.v1-ft}},z=x?ps+.1:.12,P=L?Xm(n):z,B=(ve=n.summer)!=null&&ve.verandahFt?n.summer.verandahFt*12:0,X=b?-1.1-45*Le:-3.5,V=sm(n),lt=V?t1(X):-3.7,Et=Af(g(m?1:1.03).getHex(),m),yt=new Qt({map:Et,roughness:m?.62:.74,side:gn}),Vt=new Qt({color:1776153,roughness:.48,metalness:.35}),ae=new Qt({map:x1(),transparent:!0,depthWrite:!1,roughness:1,envMapIntensity:.2,side:gn}),j=xi(13081187,"tg",!1);j.tex.repeat.set(1/j.tileW,1/j.tileH);const _t=!ln(n)||!!n.studio.pack&&n.studio.pack!=="ultimate",Dt=xi(13081187,"tg",!1,((ce=n.studio)==null?void 0:ce.boards)==="vertical");Dt.tex.repeat.set(1/Dt.tileW,1/Dt.tileH);const Mt=_t?new Qt({map:Dt.tex,color:11577500,roughness:.95,side:gn}):null,Yt=_t?new Qt({map:j.tex,color:11577500,roughness:.95,side:gn}):new Qt({color:n.studio.pack?14210509:12170926,roughness:1,side:gn}),jt=h==="composite",Zt=((De=l1.find(([H])=>H.test(`${n.treatment??""} ${n.cladding??""}`)))==null?void 0:De[1])??6581363,we=new Qt({color:jt?Zt:g(h==="cedar"?.9:1),roughness:p}),nt=50*Le,pt=x?ps+.08:14*Le,U=x?100*Le:50*Le,Ht=x?19*Le:14*Le,ht=[],Ut={},bt=!!(($=n.studio)!=null&&$.pack),Kt=110*Le,wt=(H,q=!0)=>(H.castShadow=q,H.receiveShadow=!0,s.add(H),H);for(const H of se){let q=function(k){const D=ft(k),J=D.u1-D.u0,Z=D.v1-D.v0;D.u0+J/2,D.v0+Z/2;const K=et.openings.filter(_e=>_e!==k).map(ft),dt=(_e,zt,Oe)=>{const Ae=Math.min(1e9,..._e.filter(Qe=>Qe>-.01));return Ae<zt?Ae<Oe?Ae/2:1.5:zt<3?zt:1.5},Nt=_e=>Math.min(1e9,...qt.map(_e).filter(zt=>zt>-.01)),Bt=ot?Tf[h][0]*Le:0,vt=_e=>({left:Math.min(dt(K.map(zt=>D.u0-zt.u1),D.u0-Bt,_e),Nt(zt=>D.u0-zt[1])),right:Math.min(dt(K.map(zt=>zt.u0-D.u1),st-D.u1-Bt,_e),Nt(zt=>zt[0]-D.u1))}),oe=_e=>{const zt=x?ps-.1:0;for(const[Oe,Ae]of[[_e.dark,T],[_e.timber,yt],[_e.glass,ae],[_e.iron,Vt],[_e.stud,C]])Oe.empty||Tt(Oe.geometry(),Ae,zt)},re=11+se.indexOf(H)*977+et.openings.indexOf(k)*131,Te=!!t&&k.id===t,hn=L?Oc(k,n):null;if(hn){const _e=Lc(re),zt=vt(5.2);k.kind==="door"?zy(_e,hn,D,k.hinges,zt):Hy(_e,hn,D,!!k.opening,zt,Te),oe(_e);return}if(b){const _e=(Ae,Qe)=>Math.max(.3,Math.min(nt,Qe-U,...Ae.filter(En=>En>=0).map(En=>En/2))),zt=k.corner==="L"?0:_e(K.map(Ae=>D.u0-Ae.u1),D.u0),Oe=k.corner==="R"?0:_e(K.map(Ae=>Ae.u0-D.u1),st-D.u1);{const Ae=new An(90+fe*7+et.openings.indexOf(k));Ae.mitred(D.u0,D.u1,D.v0,D.v1,zt,Oe,k.sillIn?nt:0,nt,0,pt),Tt(Ae.geometry(),jt?we:yt)}if(jt){for(const Ae of Cc(D.v0+6,D.v1-4))zt>1&&Ot(D.u0-zt/2,Ae,pt),Oe>1&&Ot(D.u1+Oe/2,Ae,pt);for(const Ae of Cc(D.u0+4,D.u1-4))Ot(Ae,D.v1+nt/2,pt),k.sillIn&&Ot(Ae,D.v0-nt/2,pt)}}if(Dl(k)){const _e=Lc();jy(_e,D,{door:k.kind==="door",opening:!!k.opening,transomIn:k.transomIn,casement:k.casement,topHung:k.topHung,midrailIn:k.midrailIn,hinge:k.hinges==="L"?1:-1,glass:k.glass,leaded:k.leaded,corner:k.corner,lightIn:k.lightIn},Te).forEach(zt=>{const Oe=new Qn,Ae=new Qn;Oe.add(Ae),Oe.applyMatrix4(new de().makeBasis(mt.u,Mi,mt.n)),Oe.position.copy(mt.o).addScaledVector(mt.u,zt.u);for(const[En,Ue]of[[zt.timber,w],[zt.glass,ae],[zt.dark,T],[zt.stud,Ks(n)==="White"?w:C]])if(!En.empty){const Ln=new Wt(En.geometry(),Ue);Ln.castShadow=Ue!==ae,Ln.receiveShadow=!0,Ae.add(Ln)}{const En=new Wt(zt.timber.geometry(),M);En.receiveShadow=!0,Ae.add(En)}const Qe=-zt.deg*Math.PI/180;Ae.rotation.y=Qe*e,i.push({leaf:Ae,turn:Qe}),s.add(Oe)});for(const[zt,Oe]of[[_e.timber,w],[_e.glass,ae],[_e.dark,T],[_e.stud,Ks(n)==="White"?w:C]])zt.empty||Tt(zt.geometry(),Oe);Tt(_e.timber.geometry(),M);return}const be=Lc(re),Gt=vt(3.2);k.kind==="door"?Yy(be,D,{pair:J>40,hinges:k.hinges,strips:!b,stable:/stable/i.test(`${k.type} ${k.label}`),ironwork:x||/sd/i.test(k.type??"")?"band":h==="tg"?"tee15":"tee9"},Gt):u||k.panes||k.opening?Wy(be,D,k.panes??1,!!k.opening,Gt,Te):Gy(be,D,Gt),oe(be)};const et=n.walls[H],ot=(H==="front"||H==="back")===Fe(n)?r:0,st=et.frameLengthIn+ot*2,ft=k=>N(k,H,st,ot),St=k=>{const D=b1(n,H,st,c,d,k);for(const J of et.openings){const Z=ft(J),K=new Rd;J.corner&&(Z.u0=Math.max(k+.03,Z.u0),Z.u1=Math.min(st-k-.03,Z.u1)),K.moveTo(Z.u0,Z.v0),K.lineTo(Z.u1,Z.v0),K.lineTo(Z.u1,Z.v1),K.lineTo(Z.u0,Z.v1),K.lineTo(Z.u0,Z.v0),D.holes.push(K)}return D},Pt=St(0),le=new Wr(Pt,{depth:Rr,bevelEnabled:!1}),fe=se.indexOf(H),Me=k=>{var J;const D=k.clone();if(k.map){D.map=k.map.clone(),D.map.version++;const Z=((J=n.studio)==null?void 0:J.boards)==="vertical",K=fe*.29,dt=fe*5/16;D.map.offset.set(Z?dt:K,Z?K:dt)}return D},xe=new Wt(le,[Me(v),A]),mt=If(H,a,l);Ut[H]={o:mt.o.clone().addScaledVector(mt.u,ot),u:mt.u.clone(),n:mt.n.clone()},xe.applyMatrix4(mt.m),wt(xe);const at=new Wt(bt?new Wr(St(Rr+.1),{depth:Kt-Rr,bevelEnabled:!1}):new yh(Pt),Mt??Yt);at.applyMatrix4(new de().makeTranslation(0,0,Rr+.05)),at.applyMatrix4(mt.m),wt(at);const gt=(k,D,J,Z,K,dt,Nt,Bt=!0)=>{const vt=new Wt(new ge(k,D,J),Z);return vt.applyMatrix4(new de().makeBasis(mt.u,Mi,mt.n)),vt.position.copy(mt.o).addScaledVector(mt.u,K).addScaledVector(Mi,dt).addScaledVector(mt.n,Nt),wt(vt,Bt)},Tt=(k,D,J=0)=>{const Z=new Wt(k,D);return Z.applyMatrix4(new de().makeBasis(mt.u,Mi,mt.n)),Z.position.copy(mt.o).addScaledVector(mt.n,J),wt(Z,D!==ae)},Ot=(k,D,J)=>ht.push(mt.o.clone().addScaledVector(mt.u,k).addScaledVector(Mi,D).addScaledVector(mt.n,J));x&&Tt(Ny(st,dm(n,H,st,c,d),et.openings.map(k=>ft(k)),Gl.loglap,ps,{w:1,h:1}),Me(R));const Xt=H==="front"||H==="back";for(const k of[0,1]){const D=ei(n,H,k*st,st,c,d),J=Z=>k?st-Z:Z;if(b){const Z=Xt?Ht:0,K=U-(Xt?0:Ht),dt=new An(60+fe*7+k),Nt=k?st-K+Z:-Z,Bt=et.openings.find(re=>re.corner===(k?"R":"L")),vt=Bt&&ft(Bt),oe=vt?[[0,vt.v0],[vt.v1,D]]:[[0,D]];for(const[re,Te]of oe)dt.board(Nt,Nt+K,re,Te,0,Ht,!0);if(Tt(dt.geometry(),jt?we:yt),jt)for(const re of Cc(7,D-9))(!vt||re<vt.v0-1||re>vt.v1+1)&&Ot(J(U*.42),re,Ht)}else if(Xt===Fe(n)){const[Z,K]=Tf[h].map(Bt=>Bt*Le),dt=x?ps+.05:.1,Nt=new An(60+fe*7+k);Nt.board(k?st-Z:-dt,k?st+dt:Z,0,D,-K,dt,!0),Tt(Nt.geometry(),yt),gt(.12,D,.06,A,J(Z+.05),D/2,(x?ps*.6:0)+.03,!1)}}const qt=Gm(n,H).map(k=>[ot+k-ja.w/2,ot+k+ja.w/2]);qt.forEach(([k,D],J)=>{const Z=new An(90+fe*7+J),K=Math.min(ei(n,H,k,st,c,d),ei(n,H,D,st,c,d));Z.board(k,D,0,K,0,ja.d+(x?ps:0),!0),Tt(Z.geometry(),yt)}),et.openings.forEach((k,D)=>{const J=s.children.length;q(k);for(let Z=J;Z<s.children.length;Z++)s.children[Z].userData.opening={wall:H,idx:D}});const me=Fe(n)?{front:"Front · high side",back:"Back · low side",left:"Left end",right:"Right end"}[H]:H[0].toUpperCase()+H.slice(1),Ce=15+(H==="front"?B:0),ne=new Do({color:5989458}),S=new Qn,O=(k,D,J,Z)=>{const K=new Wt(new ge(k,.12,D),ne);K.position.set(J,0,Z),S.add(K)};O(st,.7,0,0),O(.7,9,-st/2,0),O(.7,9,st/2,0),S.applyMatrix4(new de().makeBasis(mt.u,Mi,mt.n)),S.position.copy(mt.o).addScaledVector(mt.u,st/2).addScaledVector(mt.n,Ce).setY(lt+.4),S.userData.normal=mt.n.clone(),s.add(S);const G=S1(`${me} · ${pi(n,H)}${(Rt=n.studio)!=null&&Rt.onSite&&(H==="front"||H==="back")?` · ${n.studio.onSite}`:""}`);G.position.copy(mt.o).addScaledVector(mt.u,st/2).addScaledVector(mt.n,Ce+9).setY(lt+.4),G.userData.normal=mt.n.clone(),s.add(G)}if(ht.length){const H=new $r(new ko(.14,8,6),new Qt({color:new ie(Zt).multiplyScalar(.6),roughness:.6}),ht.length);ht.forEach((q,et)=>H.setMatrixAt(et,new de().makeTranslation(q))),s.add(H)}V&&i1(s,a,l+B,B/2,X,X+(b?1.6:2),Cf);const I=new Qt({color:8219216,roughness:1}),E=wt(new Wt(new ge(a+.6,1.1,l+.6),new Qt({color:g(.7),roughness:1})));E.position.y=-.55;const W=ml[((Y=n.studio)==null?void 0:Y.floor)??""],tt=W?(()=>{const H=w1(W);return H.repeat.set(a/48,l/32),new Qt({map:H,roughness:.75})})():(()=>{const H=xi(13081187,"tg",!1,!0);return H.tex.repeat.set(l/H.tileW,a/H.tileH),new Qt({map:H.tex,color:12893360,roughness:.95})})(),rt=wt(new Wt(new ge(a-1.6,.06,l-1.6),tt),!1);rt.position.y=.04;{const H=L?2.4:.4,q=a/2-.85,et=l/2-.85,ot=[],st=[],ft=Pt=>{for(const le of[0,1,2,0,2,3])ot.push(...Pt[le]),st.push(Pt[le][0],Pt[le][2])};if(Fe(n))ft([[-q,c-H,-et],[q,c-H,-et],[q,d-H,et],[-q,d-H,et]]);else for(const Pt of[-1,1])ft([[0,d-H,-et],[0,d-H,et],[Pt*q,c-H,et],[Pt*q,c-H,-et]]);const St=new xn;St.setAttribute("position",new Se(ot,3)),St.setAttribute("uv",new Se(st,2)),St.computeVertexNormals(),o.push(wt(new Wt(St,Yt),!1))}if(b&&ee(),b){const H=new Qt({color:9077848,roughness:.95}),q=45*Le,et=45*Le,ot=-1.1-q/2,st=[];for(let ft=0;ft<l-et-.5;ft+=12)st.push(ft);st.push(l-et);for(const ft of st)wt(new Wt(new ge(a-et*2,q,et),H)).position.set(0,ot,-l/2+et/2+ft);for(const ft of[-1,1])wt(new Wt(new ge(et,q,l),H)).position.set(ft*(a/2-et/2),ot,0)}else{const H=Fe(n),q=H?a:l,et=H?l:a,ot=Math.max(3,Math.round(et/12)+1);for(let st=0;st<ot;st++){const ft=wt(new Wt(H?new ge(q+.2,2.4,1.6):new ge(1.6,2.4,q+.2),I)),St=-et/2+1+st*(et-2)/(ot-1);H?ft.position.set(0,-2.3,St):ft.position.set(St,-2.3,0)}}let Q=400;const $t=(H,q,et)=>{const ot=new An(++Q),st=H>=et,ft=st?H:et,St=st?et:H;ot.board(-ft/2,ft/2,-q/2,q/2,-St/2,St/2),ot.quad([ft/2,-q/2,-St/2],[-ft/2,-q/2,-St/2],[-ft/2,q/2,-St/2],[ft/2,q/2,-St/2]);const Pt=new Wt(ot.geometry(),yt);return st||(Pt.rotation.y=Math.PI/2),Pt},At=M1(f1(n)),It=(H,q)=>{const et=At.clone();return et.version++,et.repeat.set(H/26,q/26),new Qt({map:et,roughness:.97})},ue=.4,ut=125*Le;if(Fe(n)&&b){const H={front:24,back:4,left:0,right:0,...((it=n.studio)==null?void 0:it.overhangIn)??{}},q=d-c,et=l,ot=Math.atan2(q,et),st=Math.cos(ot),ft=190*Le,St=Math.sqrt(q*q+et*et)+(H.front+H.back)/st,Pt=a+H.left+H.right,le=new Qt({color:2434858,roughness:.82}),fe=$o(n),Me=new Qt({color:g(m?.95:.8),roughness:p}),xe=fe==="Match cladding"?Me:new Qt({color:Wa[fe],roughness:.55}),mt=new Qn;mt.add(new Wt(new ge(Pt,We,St),le));const at=K=>{const dt=xi(f,"tg",!1);return dt.tex.repeat.set(K/dt.tileW,.25),dt.tex.offset.y=K%7/8,new Qt({map:dt.tex,roughness:p})},gt=(K,dt,Nt,Bt)=>{const vt=new Wt(new ge(K,ft,dt),h==="cedar"&&fe==="Match cladding"?at(Math.max(K,dt)):xe);vt.position.set(Nt,-ft/2+We/2+.4,Bt),mt.add(vt)};gt(Pt+1.6,.8,0,St/2+.4),gt(Pt+1.6,.8,0,-St/2-.4),gt(.8,St+1.6,-Pt/2-.4,0),gt(.8,St+1.6,Pt/2+.4,0);const Tt=We/2+.4-ft;if(jt&&fe!=="Match cladding"){const K=We/2+.4-ft/2,dt=[];for(const vt of[-1,1])for(const oe of[-1,1]){const re=new Wt(new ge(2.4,ft+.1,2.4),xe);re.position.set(vt*(Pt/2-.3),K,oe*(St/2-.3)),mt.add(re)}const Nt=vt=>Array.from({length:Math.max(2,Math.round(vt/30))},(oe,re,Te=Math.max(2,Math.round(vt/30)))=>-vt/2+7+re*(vt-14)/(Te-1));for(const vt of[-.7,.7]){for(const oe of Nt(Pt))for(const re of[-1,1])dt.push(new F(oe,K+vt,re*(St/2+.82)));for(const oe of Nt(St))for(const re of[-1,1])dt.push(new F(re*(Pt/2+.82),K+vt,oe))}const Bt=new $r(new ko(.24,10,6),xe,dt.length);dt.forEach((vt,oe)=>Bt.setMatrixAt(oe,new de().makeTranslation(vt))),mt.add(Bt)}const Ot=new Qt({color:jt&&fe!=="Match cladding"?Wa[fe]:Wa.Anthracite,roughness:.55}),Xt=38*Le,qt=28*Le,me=-St/2-.8,Ce=new Wt(new ge(Pt+1.6,Xt,qt),Ot);Ce.position.set(0,Tt+Xt/2,me-qt/2),mt.add(Ce);const ne=new Wt(new ge(Pt+1.6,qt,32*Le),Ot);ne.rotation.x=Math.PI/5,ne.position.set(0,Tt+.24,me-qt/2-.6),mt.add(ne);const S=jt&&fe!=="Match cladding",O=(K,dt,Nt=!1)=>{const Bt=xi(f,"tg",m,Nt);return Bt.tex.repeat.set((Nt?dt:K)/Bt.tileW,(Nt?K:dt)/Bt.tileH),new Wt(new ge(K,.7,dt),S?xe:new Qt({map:Bt.tex,roughness:p}))},G=H.front/st,k=H.back/st,D=St-G-k;for(const[K,dt]of[[H.left,-1],[H.right,1]])if(K>0){const Nt=O(K,D,!0);Nt.position.set(dt*(Pt/2-K/2),Tt+.35,(k-G)/2),mt.add(Nt)}if(G>0){const K=O(Pt,G);K.position.set(0,Tt+.35,St/2-G/2),mt.add(K)}if(k>0){const K=O(Pt,k);K.position.set(0,Tt+.35,-St/2+k/2),mt.add(K)}mt.rotation.x=-ot;const J=.4,Z=new F((H.right-H.left)/2,(d+c)/2-J-Tt/st,0).add(new F(0,Math.sin(ot),Math.cos(ot)).multiplyScalar((H.front-H.back)/st/2));mt.position.copy(Z),mt.traverse(K=>{K.isMesh&&(K.castShadow=!0,K.receiveShadow=!0)}),s.add(mt),o.push(mt)}else if(b)Jt();else if(Fe(n)){const H=d-c,q=l,et=Math.atan2(H,q),ot=(P-yf)/2,st=(q+P+yf)/Math.cos(et),ft=a+z*2,St=.8,Pt=new Qn,le=(gt,Tt,Ot,Xt)=>{gt.position.set(Tt,Ot,Xt),Pt.add(gt)};le(new Wt(new ge(ft,We,st),It(ft,st)),0,0,0),le($t(ft+St*2,ut,St),0,We/2+ue-ut/2,st/2+St/2);for(const gt of[-1,1])le($t(St,ut,st+1.4),gt*(ft/2+St/2),We/2+ue-ut/2,-.7);le(new Wt(new ge(ft,3.7,.4),It(ft,3.7)),0,We/2-1.8,-st/2-.2);const fe=ft,Me=st+.4,xe=-.2;le(new Wt(new ge(fe,.1,Me),It(fe,Me)),0,We/2+.05,xe),le(new Wt(new ge(fe,.1,Me/2),It(fe,Me/2)),0,We/2+.14,xe+Me/4),Pt.rotation.x=-et;const mt=1;if(Pt.position.set(0,(d+c)/2+mt+We/(2*Math.cos(et))+Math.tan(et)*ot,ot),L){const gt=xi(f,"tg",m);gt.tex.repeat.set(ft/gt.tileW,st/gt.tileH);const Tt=new Wt(new ge(ft-.9,.3,st-.9),new Qt({map:gt.tex,roughness:p}));Tt.position.y=-We/2-.15,Pt.add(Tt);const Ot=P/Math.cos(et)+.6,Xt=xi(f,"tg",m);Xt.tex.repeat.set(ft/Xt.tileW,Ot/Xt.tileH);const qt=new Wt(new ge(ft,.5,Ot),new Qt({map:Xt.tex,roughness:p}));qt.position.set(0,We/2-ut+.35,st/2-Ot/2),Pt.add(qt)}const at=new Qt({color:g(.78),roughness:.95});for(const[gt,Tt]of[[l/2-.75,d],[-l/2+.75,c]])wt(new Wt(new ge(a,mt,1.5),at)).position.set(0,Tt+mt/2,gt);for(const gt of[-a/2+.75,a/2-.75]){const Tt=wt(new Wt(new ge(1.5,mt,Math.hypot(H,q)),at));Tt.rotation.x=-et,Tt.position.set(gt,(d+c)/2+mt/2,0)}Pt.traverse(gt=>{gt.isMesh&&(gt.castShadow=!0,gt.receiveShadow=!0)}),s.add(Pt)}else{const H=d-c,q=a/2,et=Math.atan2(H,q),ot=Math.sqrt(H*H+q*q)+s1,st=z,ft=P,St=l+st+ft,Pt=(ft-st)/2,le=.8,fe=St,Me=L?xi(f,"tg",m):null;Me&&Me.tex.repeat.set(ot/Me.tileW,St/Me.tileH);const xe=Me?new Qt({map:Me.tex,roughness:p}):null,mt=new Qt({color:g(m?.9:.8),roughness:.9}),at=[];for(const gt of[-1,1]){const Tt=new Qn;Tt.add(new Wt(new ge(ot,We,St),It(ot,St)));const Ot=new Wt(new ge(.35,3.8,St),It(3.8,St));Ot.position.set(gt*(ot/2+.15),We/2-1.85,0),Ot.rotation.z=gt*et,Tt.add(Ot);const Xt=Math.cos(et),qt=Math.sin(et),me=Xt*ot+.4,Ce=d-qt*ot+We/2-1.6;for(let S=-St/2+3;S<St/2;S+=6)at.push(new F(gt*me,Ce,S+Pt));if(L){const S=new Wt(new ge(ot-.6,.5,St-1),xe);S.position.set(0,-We/2-.2,0),Tt.add(S);for(const O of[.06,.36,.68,.95]){const G=new Wt(new ge(1.75,1.75,St-1.6),mt);G.position.set(gt*ot*(O-.5),-We/2-1.3,0),Tt.add(G)}}const ne=(S,O,G)=>{const k=Math.tan(et)*(We/2+G+.1),D=O+k,J=new Wt(new ge(D,.1,fe),It(D,fe));J.position.set(gt*(-ot/2+S-k+D/2),We/2+G,0),Tt.add(J)};ne(0,ot+.3,.05),ne(0,Math.min(19.7,ot*.48),.14),Tt.rotation.z=-gt*et,Tt.position.set(gt*Math.cos(et)*(ot/2),d-Math.sin(et)*(ot/2)+We/2+.2,Pt),Tt.traverse(S=>{S.isMesh&&(S.castShadow=!0,S.receiveShadow=!0)}),s.add(Tt)}{const gt=Math.tan(et),Tt=Math.cos(et)*ot+.4+1,Ot=d+We/2+.2+(We/2+ue)/Math.cos(et),Xt=(L?5.3:ut)/Math.cos(et);for(const qt of[1,-1])for(const me of[-1,1]){const Ce=new An(++Q),ne=(D,J,Z)=>[D,Ot-Math.abs(D)*gt-(J?Xt:0),Z],[S,O]=me<0?[-Tt,-.02]:[.02,Tt],G=me<0?S:O;Ce.quad(ne(S,!0,le),ne(O,!0,le),ne(O,!1,le),ne(S,!1,le),!1,void 0,gt*me),Ce.quad(ne(S,!0,0),ne(S,!1,0),ne(O,!1,0),ne(O,!0,0),!1,void 0,gt*me),Ce.quad(ne(S,!1,le),ne(O,!1,le),ne(O,!1,0),ne(S,!1,0),!1,void 0,gt*me),Ce.quad(ne(S,!0,0),ne(O,!0,0),ne(O,!0,le),ne(S,!0,le),!1,void 0,gt*me),Ce.quad(ne(G,!0,0),ne(G,!0,le),ne(G,!1,le),ne(G,!1,0),!0);const k=wt(new Wt(Ce.geometry(),yt));k.position.z=qt*(St/2)+Pt,qt<0&&(k.rotation.y=Math.PI)}}if(h!=="weatherboard")for(const gt of[1,-1]){const Tt=new An(++Q),Ot=[[0,-5.2],[2.1,0],[0,5.2],[-2.1,0]],Xt=.6;Tt.quad([...Ot[0],Xt],[...Ot[1],Xt],[...Ot[2],Xt],[...Ot[3],Xt],!0);for(let me=0;me<4;me++){const Ce=(me+1)%4;Tt.quad([...Ot[me],0],[...Ot[Ce],0],[...Ot[Ce],Xt],[...Ot[me],Xt],!0)}const qt=wt(new Wt(Tt.geometry(),yt));qt.position.set(0,d-1.2,gt*(St/2+le)+Pt),gt<0&&(qt.rotation.y=Math.PI)}if(at.length){const gt=new $r(new ko(.2,6,4),new Qt({color:12172477,roughness:.5,metalness:.4}),at.length);at.forEach((Tt,Ot)=>gt.setMatrixAt(Ot,new de().makeTranslation(Tt))),s.add(gt)}}const Lt=Ah(n);if(Lt){const H=If(Lt.wall,a,l),q=Lt.wall==="front"||Lt.wall==="back"?a:l,et=Math.min(...n.walls[Lt.wall].openings.filter(mt=>mt.kind==="window").map(mt=>ol(mt,!1,null).v0),27.7),ot=new An(5077),st=.9,ft=.8,St=et-.35,Pt=Math.max(3,Math.round((Lt.depth-st+Va)/(Jy+Va))),le=(Lt.depth-st+Va)/Pt;for(let mt=0;mt<Pt;mt++)ot.board(st,q-st,St-ft,St,-st-mt*le-(le-Va),-st-mt*le);const fe=Math.max(2,Math.ceil((q-4)/34)+1);for(let mt=0;mt<fe;mt++){const at=st+1+(q-st*2-3.8)*mt/(fe-1);ot.board(at,at+1.77,St-ft-1.77,St-ft,-Lt.depth+.4,-st),ot.board(at,at+1.77,.05,St-ft-1.77,-Lt.depth+.4,-Lt.depth+2.17,!0)}const Me=ot.geometry(),xe=new Wt(Me,new Qt({map:Af(11036474,!1),roughness:.85,side:gn}));xe.applyMatrix4(new de().makeBasis(H.u,Mi,H.n)),xe.position.copy(H.o),wt(xe)}if(B){const H=l/2+.2,q=-.15,et=n.summer.model!=="Kelmarsh",ot=Cf();et?(ot.rotation=Math.PI/2,ot.repeat.set(B/40,Math.round(a/4.9)/4)):ot.repeat.set(a/40,Math.round(B/4.9)/4);const st=new Qt({color:9732703,roughness:.95});wt(new Wt(new ge(a,1.1,B),[st,st,new Qt({map:ot,roughness:.92}),st,st,st])).position.set(0,q-.55,H+B/2);for(const[St,Pt,le,fe]of[[a,1.7,0,B-.85],[a,1.7,0,B/2],[1.7,B,-a/2+.85,B/2],[1.7,B,a/2-.85,B/2]])wt(new Wt(new ge(St,2.2,Pt),st)).position.set(le,q-2.2,H+fe);{const Pt=(xe,mt,at,gt,Tt,Ot,Xt=!1)=>{const qt=new An;qt.board(-at/2,at/2,-mt/2,mt/2,-xe/2,xe/2,Xt),qt.quad([-at/2,mt/2,-xe/2],[at/2,mt/2,-xe/2],[at/2,-mt/2,-xe/2],[-at/2,-mt/2,-xe/2],Xt);const me=new Wt(qt.geometry(),yt);return me.rotation.y=Math.PI/2,me.position.set(gt,Tt,Ot),wt(me)},le=(d-c)/l,fe=xe=>d+1+(xe-l/2)*le+(We-ut+.1)*Math.hypot(1,le),Me=xe=>Fe(n)?fe(H+B-2.75/2)+.15:c+(d-c)*(1-Math.abs(xe)/(a/2))-.3;for(const xe of[-1,1]){const mt=xe*(a/2-1.375),at=H+B-2.75/2,gt=Me(mt)-q;Pt(2.75,gt,2.75,mt,q+gt/2,at,!0);const Tt=B-2.75,Ot=H+Tt/2,Xt=29;Pt(2.75,1.9,Tt,mt,q+Xt,Ot),Pt(2.75,1.9,Tt,mt,q+1,Ot);const qt=Math.max(1,Math.round(Tt/9)-1);for(let me=0;me<=qt;me++)Pt(1.9,Xt-2.8,1.9,mt,q+1.9+(Xt-2.8)/2,H+.95+(Tt-1.9)*me/(qt+1),!0)}}}function Jt(){var ne;const H={front:24,back:1,left:4,right:4,...((ne=n.studio)==null?void 0:ne.overhangIn)??{}},q=190*Le,et=.4,ot=.8,st=a/2,ft=(d-c)/st,St=Math.cos(Math.atan(ft)),Pt=q/St,le=l/2+H.front,fe=-l/2-H.back,Me=le-fe,xe=(le+fe)/2,mt=st+H.left,at=st+H.right,gt=S=>d-Math.abs(S)*ft-et,Tt=new Qn,Ot=$o(n),Xt=Ot==="Match cladding",qt=new Qt({color:Xt?g(m?.95:.8):Wa[Ot],roughness:Xt?p:.55}),me=new Qt({color:2434858,roughness:.82}),Ce=(S,O,G,k,D,J,Z)=>{const K=new Hl;K.moveTo(-G,S(G)),K.lineTo(0,S(0)),K.lineTo(k,S(k)),K.lineTo(k,O(k)),K.lineTo(0,O(0)),K.lineTo(-G,O(G)),K.closePath();const dt=new Wt(new Wr(K,{depth:J,bevelEnabled:!1}),Z);dt.position.z=D,Tt.add(dt)};Ce(gt,S=>gt(S)+Pt,mt+ot,at+ot,le,ot,qt),Ce(gt,S=>gt(S)+Pt,mt+ot,at+ot,fe-ot,ot,qt),Ce(S=>gt(S)+Pt-1.6,S=>gt(S)+Pt-.35,mt,at,fe,Me,me);for(const[S,O]of[[mt,-1],[at,1]]){const G=new Wt(new ge(ot,Pt,Me),qt);G.position.set(O*(S+ot/2),gt(S)+Pt/2,xe),Tt.add(G)}for(const[S,O]of[[mt,-1],[at,1]]){const G=S/St,k=-O*Math.atan(ft),D=(Z,K,dt,Nt)=>{const Bt=xi(f,"tg",m);Bt.tex.repeat.set(Z/Bt.tileW,K/Bt.tileH);const vt=new Wt(new ge(Z,.6,K),!Xt&&jt?qt:new Qt({map:Bt.tex,roughness:p}));vt.rotation.z=k,vt.position.set(O*dt*St,gt(dt*St)+.35,Nt),Tt.add(vt)};D(G,H.front,G/2,l/2+H.front/2);const J=O<0?H.left:H.right;J>0&&D(J/St,l,G-J/St/2,0)}Tt.traverse(S=>{S.isMesh&&(S.castShadow=!0,S.receiveShadow=!0)}),s.add(Tt),o.push(Tt)}function ee(){const H=n.studio.pack,q=new Qt({color:15921644,roughness:.6}),et=new Do({color:16774358}),ot=(at,gt,Tt,Ot,Xt,qt,me,Ce)=>{const ne=Ut[at],S=new Wt(Ce??new ge(...Xt),qt);return S.applyMatrix4(new de().makeBasis(ne.u,Mi,ne.n)),S.position.copy(ne.o).addScaledVector(ne.u,gt).addScaledVector(Mi,Tt).addScaledVector(ne.n,Ot),me&&(S.userData.outside={wall:at,id:me}),wt(S)},st=-((bt?Kt:Rr)+.4),ft=(at,gt,Tt,Ot=9)=>!n.walls[at].openings.some(Xt=>{const qt=ol(Xt,!0);return gt>qt.u0-Ot&&gt<qt.u1+Ot&&Tt>qt.v0-Ot&&Tt<qt.v1+Ot});if(H==="plus"||H==="ultimate"){for(let at=0;at<4;at++){const gt=a*(at+.5)/4;ft("back",gt,450*Le)&&ot("back",gt,450*Le,st,[5.8,3.4,.5],q)}if(ft("back",a-600*Le,1600*Le)&&ot("back",a-600*Le,1600*Le,st-1,[9,8,3],q),H==="plus")for(const at of["left","right"]){const gt=l/2,Tt=1750*Le;ft(at,gt,Tt,5)&&(ot(at,gt,Tt,st-.6,[4.5,4.5,1],q),ot(at,gt,Tt+2.4,st-2.4,[3.6,3.6,3.6],et,void 0,new ko(2,16,12)))}else for(const at of[-a/3,0,a/3])for(const gt of[-l/4,l/4]){const Tt=Fe(n)?c+(gt+l/2)/l*(d-c):d-Math.abs(at)/(a/2)*(d-c),Ot=new Wt(new Vs(1.7,1.7,.4,20),et);Ot.position.set(at,Tt-.7,gt),s.add(Ot),o.push(Ot)}}if(H==="ultimate")for(const at of se){let gt=1;const Tt=n.walls[at].frameLengthIn,Ot=n.walls[at].openings.filter(Xt=>!Xt.sillIn).map(Xt=>[Xt.fromLeftIn,Xt.fromLeftIn+Xt.widthIn]).sort((Xt,qt)=>Xt[0]-qt[0]);for(const[Xt,qt]of[...Ot,[Tt-1,Tt]])Xt-gt>1&&ot(at,(Xt+gt)/2,2.4,st,[Xt-gt,4.8,.7],q),gt=qt}const St=new Qt({color:15001059,roughness:.55}),Pt=h==="loglap"?ps:.1,le=new Do({color:16774876,toneMapped:!1}),fe=_.getHSL({h:0,s:0,l:0},ze).l>.62,Me=at=>new Do({...fe?{alphaMap:Rf(),color:16764782}:{map:Rf(),color:16766346,blending:zc},transparent:!0,opacity:at,depthWrite:!1,side:gn,toneMapped:!1}),xe=Me(.95),mt=Me(fe?.5:.35);for(const at of n.studio.outside??[])if(at.kind==="light"){const gt=1800*Le;ot(at.wall,at.atIn,gt,Pt+.3,[0,0,0],Vt,at.id,new Vs(1.5,1.5,.6,20)).rotateX(Math.PI/2),ot(at.wall,at.atIn,gt,Pt+1,[.9,.9,1.6],Vt,at.id),ot(at.wall,at.atIn,gt,Pt+2.7,[0,0,0],Vt,at.id,new Vs(1.45,1.45,6.6,24));for(const Ot of[-1,1]){ot(at.wall,at.atIn,gt+Ot*3.34,Pt+2.7,[0,0,0],le,at.id,new Vs(1.25,1.25,.1,20));const Xt=ei(n,at.wall,at.atIn,n.walls[at.wall].frameLengthIn,c,d)-(gt+3.3),qt=Ot>0?Math.max(6,Math.min(30,Xt)):42,me=new rr(Math.min(42*.8,2*Math.min(at.atIn,n.walls[at.wall].frameLengthIn-at.atIn)),qt);Ot>0&&me.attributes.uv.array.forEach((S,O,G)=>{O%2&&(G[O]=1-G[O]*(qt/30))}),Ot>0&&(me.attributes.uv.needsUpdate=!0);const Ce=ot(at.wall,at.atIn,gt+Ot*(3.3+qt/2),Pt+.55,[0,0,0],xe,at.id,me);Ce.castShadow=Ce.receiveShadow=!1,Ce.renderOrder=3,Ce.userData.glow=!0;const ne=ot(at.wall,at.atIn,gt+Ot*(3.3+qt*.3),Pt+2.7,[0,0,0],mt,at.id,new rr(qt*.42,qt*.6).rotateZ(Ot>0?Math.PI:0));ne.castShadow=ne.receiveShadow=!1,ne.renderOrder=4,ne.userData.glow=!0}}else{const qt=Pt+4+5.75;ot(at.wall,at.atIn,9.6,qt,[32,22,11.5],St,at.id),ot(at.wall,at.atIn-5,9.6,qt+11.5/2+.05,[0,0,0],T,at.id,new Vs(8.6,8.6,.3,32)).rotateX(Math.PI/2);for(let S=0;S<4;S++)ot(at.wall,at.atIn-5,9.6,qt+11.5/2+.3,[0,0,0],St,at.id,new bh(2.2+S*2.1,.13,6,36));for(const S of[-1,1])ot(at.wall,at.atIn+S*11,-2.2,qt,[2,1.8,11.5+1],T,at.id);const Ce=n.walls[at.wall].frameLengthIn,ne=ei(n,at.wall,at.atIn,Ce,c,d)-11;ot(at.wall,at.atIn,ne,st-4,[33,11,8],q)}}return{group:s,width:a,depth:l,ridge:d,eaves:c,walls:Ut,porch:B,lid:o,doors:i,ground:lt,low:L}}function T1(n,t){const e=ln(n),i=(t==="front"||t==="back")===Fe(n)&&!e?om:0,s=n.walls[t].frameLengthIn+i*2,o=(n.eavesMm??1880)*Le,r=(n.ridgeMm??2184)*Le,a=dm(n,t,s,o,r).flatMap(c=>[[c.u0,c.h0],[c.u1,c.h1]]),l=n.walls[t].openings.map(c=>{const d=ol(c,e,n.summer?Oc(c,n):null);d.u0+=i,d.u1+=i;const h=e||n.summer||c.kind==="door"?0:Math.max(0,d.v1-(Math.min(ei(n,t,d.u0,s,o,r),ei(n,t,d.u1,s,o,r))-1.2));return{o:c,u0:d.u0,u1:d.u1,v0:d.v0-h,v1:d.v1-h}});return{len:s,top:a,boxes:l}}const js=25.4,Jn=115,Ir=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),wi="#243f34",Io="#5b6452",A1="#e6e7e1",Lf="#cfe3ee",R1="#e05f24",C1="#f5c542",Ws={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};function I1(n,t,e){const i=n.walls[t].frameLengthIn*js,s=e.fromLeftIn*js,o=s+e.widthIn*js;return t==="back"||t==="right"?[i-o,i-s]:[s,o]}function L1(n){var s,o,r,a,l,c,d;const t=h=>Number(h)||0,e=h=>({...h,x:t(h.x),y:t(h.y),w:t(h.w),d:t(h.d)}),i=h=>[t(h[0]),t(h[1])];return{partitions:(s=n.partitions)==null?void 0:s.map(e),fittings:(o=n.fittings)==null?void 0:o.map(e),doors:(r=n.doors)==null?void 0:r.filter(h=>h.open in Ws&&h.shut in Ws).map(h=>({...h,x:t(h.x),y:t(h.y),w:t(h.w)})),rooms:(a=n.rooms)==null?void 0:a.map(h=>({...h,x:t(h.x),y:t(h.y)})),sockets:(l=n.sockets)==null?void 0:l.map(i),spots:(c=n.spots)==null?void 0:c.map(i),switches:(d=n.switches)==null?void 0:d.map(i),consumer:n.consumer&&i(n.consumer)}}const P1={left:900,right:900,top:800,bottom:1150};function D1(n){var f,m;const t=n.walls.front.frameLengthIn*js,e=n.walls.left.frameLengthIn*js,i=L1(((f=n.studio)==null?void 0:f.plan)??{}),s=[],o=P1,r=(_,g,p,y,x,v="")=>s.push(`<rect x="${_}" y="${g}" width="${p}" height="${y}" fill="${x}" ${v}/>`),a=(_,g,p,y=105,x="")=>s.push(`<text x="${_}" y="${g}" font-size="${y}" text-anchor="middle" fill="${wi}" ${x}>${Ir(p)}</text>`),l=(_,g="",p=wi)=>s.push(`<path d="${_}" fill="none" stroke="${p}" stroke-width="12" ${g}/>`);r(0,0,t,e,wi),r(Jn,Jn,t-2*Jn,e-2*Jn,"#fbf7ee");for(const _ of i.fittings??[]){const g=_.notIncluded?'stroke="#a3a69b" stroke-width="10" stroke-dasharray="46 34"':'stroke="#9a9d92" stroke-width="12"',p=_.notIncluded?"none":A1;if(_.kind==="wc"?(r(_.x+_.w*.08,_.y,_.w*.84,_.d*.3,p,`rx="25" ${g}`),s.push(`<ellipse cx="${_.x+_.w/2}" cy="${_.y+_.d*.64}" rx="${_.w*.4}" ry="${_.d*.36}" fill="${p}" ${g}/>`)):_.kind==="basin"?s.push(`<circle cx="${_.x+_.w/2}" cy="${_.y+_.d/2}" r="${_.w/2}" fill="${p}" ${g}/>`):r(_.x,_.y,_.w,_.d,p,g),_.kind==="shower"&&l(`M${_.x} ${_.y+_.d} L${_.x+_.w} ${_.y}`,_.notIncluded?'stroke-dasharray="46 34"':"","#a3a69b"),_.label){const y=_.x+_.w/2+35,x=_.y+_.d/2;s.push(`<text transform="translate(${y} ${x}) rotate(-90)" font-size="105" font-weight="700" text-anchor="middle" fill="${wi}">${Ir(_.label)}</text>`,`<text transform="translate(${y+125} ${x}) rotate(-90)" font-size="88" text-anchor="middle" ${_.notIncluded?'font-weight="700" fill="#b3402a">NOT INCLUDED':`fill="${Io}">`}</text>`)}}for(const _ of i.partitions??[])r(_.x,_.y,_.w,_.d,Io);const c=(_,g,p,y,x)=>{const[v,R]=[_+y[0]*p,g+y[1]*p],[A,T]=[_+x[0]*p,g+x[1]*p];l(`M${_} ${g} L${v} ${R}`),l(`M${v} ${R} A${p} ${p} 0 0 ${y[0]*x[1]-y[1]*x[0]>0?1:0} ${A} ${T}`,'stroke-dasharray="40 30"')};for(const _ of i.doors??[])c(_.x,_.y,_.w,Ws[_.open],Ws[_.shut]);for(const _ of["front","back","left","right"])for(const g of n.walls[_].openings){const[p,y]=I1(n,_,g),x=_==="front"||_==="back",v=(p+y)/2,R=`${Math.round(g.widthIn*js)} x ${Math.round(g.heightIn*js)}`,A=_==="front"?e-Jn:_==="right"?t-Jn:0,T=(w,M="")=>x?r(p,A,y-p,Jn,w,M):r(A,p,Jn,y-p,w,M);if(g.kind==="door"){T("#fbf7ee");const w=g.hinges==="L";_==="front"&&c(w?p:y,e,y-p,Ws.down,w?Ws.right:Ws.left)}else T("#fff"),x?r(p,A+22,y-p,Jn-44,Lf,`stroke="${wi}" stroke-width="10"`):r(A+22,p,Jn-44,y-p,Lf,`stroke="${wi}" stroke-width="10"`),g.casement&&l(x?`M${v} ${A+22} v${Jn-44}`:`M${A+22} ${v} h${Jn-44}`);const C=_==="front"?e+(g.kind==="door"?y-p+130:150):-75;x?(a(v,C,R),g.kind==="door"&&a(v,C+115,`opens out, hinged ${g.hinges==="L"?"left":"right"}`,88,'fill-opacity="0.75"')):s.push(`<text transform="translate(${_==="left"?-70:t+150} ${v}) rotate(-90)" font-size="105" text-anchor="middle" fill="${wi}">${R}</text>`)}for(const[_,g]of i.spots??[])s.push(`<circle cx="${_}" cy="${g}" r="62" fill="${C1}" stroke="#8a6d00" stroke-width="10"/>`);(i.sockets??[]).forEach(([_,g],p)=>{r(_-68,g-68,136,136,R1,'rx="22"'),s.push(`<text x="${_}" y="${g+36}" font-size="100" font-weight="700" text-anchor="middle" fill="#fff">${p+1}</text>`)});for(const[_,g]of i.switches??[])s.push(`<circle cx="${_}" cy="${g}" r="58" fill="#fff" stroke="${wi}" stroke-width="14"/><text x="${_}" y="${g+30}" font-size="82" font-weight="700" text-anchor="middle" fill="${wi}">S</text>`);if(i.consumer){const[_,g]=i.consumer;r(_-95,g-66,190,132,Io,'rx="14"'),s.push(`<text x="${_}" y="${g+32}" font-size="86" font-weight="700" text-anchor="middle" fill="#fff">CU</text>`)}for(const _ of i.rooms??[]){if(_.x<0){s.push(`<text transform="translate(-70 ${_.y}) rotate(-90)" font-size="100" font-weight="700" text-anchor="middle" fill="${wi}">${Ir(_.name)}</text>`),(_.lines??[]).forEach((g,p)=>s.push(`<text transform="translate(${-200-p*120} ${_.y}) rotate(-90)" font-size="82" text-anchor="middle" fill="${Io}">${Ir(g)}</text>`));continue}a(_.x,_.y,_.name,150,'font-weight="700"'),(_.lines??[]).forEach((g,p)=>a(_.x,_.y+150+p*125,g,100,'fill-opacity="0.75"'))}const d=`stroke="${Io}" stroke-width="9"`,h=`fill="${Io}"`;s.push(`<path d="M0 -330 H${t} M0 -380 v100 M${t} -380 v100 M${t+420} 0 V${e} M${t+370} 0 h100 M${t+370} ${e} h100" fill="none" ${d}/>`);const u=_=>Math.round(_).toLocaleString("en-GB");return s.push(`<text x="${t/2}" y="-400" font-size="125" text-anchor="middle" ${h}>${u(t)}${(m=n.studio)!=null&&m.onSite?` (${Ir(n.studio.onSite)})`:""}</text>`,`<text transform="translate(${t+580} ${e/2}) rotate(-90)" font-size="125" text-anchor="middle" ${h}>${u(e)}</text>`),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-900 -800 ${t+o.left+o.right} ${e+o.top+o.bottom}" font-family="Inter, 'Segoe UI', Arial, sans-serif">${s.join("")}</svg>`}const Ih={kind:"shed",model:"Kelmarsh",roof:"apex",clad:"shiplap",length:8,gable:6,extraIn:0,door:"single",treatment:"complete",paint:null,felt:"20kg",verandahFt:0,picks:{},metres:!1},_r={single:{type:"d_std",label:"Standard Shed Door",widthIn:25.98,button:"26 Inch"},stable:{type:"d_stable",label:"Stable Door (26in)",widthIn:25.98,button:"26 Inch Stable"},wide:{type:"d_std30",label:"Standard Shed Door (30in)",widthIn:30,button:"30 Inch"},double:{type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,button:"53 Inch Double"},sd2:{type:"d_sd_dbl",label:"Super Duty Double Door",widthIn:60.5,button:"60 Inch Double, standard"},sd:{type:"d_sd",label:"Super Duty Door",widthIn:30,button:"30 Inch Single"}},lr={weatherboard:{button:"Weatherboard (Overlap)",record:"Weatherboard"},shiplap:{button:"Shiplap T&G",record:"Shiplap T&G"},heavy:{button:"Heavy Duty T&G (Flat)",record:"Heavy Duty T&G"},super:{button:"Super Duty 22mm Loglap",record:"22mm Loglap (Super Duty)"}},Sl={pent:"Pent",rpent:"Reverse Pent",apex:"Apex",rapex:"Reverse Apex"},U1=[[0,"Standard Height"],[4,"+4in Extra Height"],[8,"+8in Extra Height"],[12,"+12in Extra Height"]],Oo={Kelmarsh:{length:8,gable:8,roof:"apex"},Elkington:{length:8,gable:8,roof:"apex"},Welford:{length:12,gable:8,roof:"pent"},Stamford:{length:6,gable:8,roof:"apex"}},hm=n=>n.roof==="apex"?n.gable:n.length,um=n=>n.roof==="apex"?n.length:n.gable;function N1(n,t){n.roof==="apex"?n.gable=t:n.length=t}function k1(n,t){n.roof==="apex"?n.length=t:n.gable=t}const Pf=n=>n.roof==="pent"||n.roof==="rpent",O1=n=>(n.roof==="apex"?Jd(n.gable):Zd(n.length))-2*kt,Fd=(n,t)=>_r[t].widthIn<=O1(n)+.01&&(t!=="double"||n.kind!=="potting"),fm=n=>n.clad==="weatherboard"&&n.kind==="shed"&&n.gable<10&&n.extraIn<8;function Xi(n){const t=[];if(n.kind==="summer"&&(n.clad!=="heavy"&&(n.clad="shiplap"),n.roof==="rpent"&&(n.roof="pent"),n.roof==="rapex"&&(n.roof="apex")),n.kind==="potting"&&(n.clad==="weatherboard"&&(n.clad="shiplap"),n.roof==="rpent"&&(n.roof="pent"),n.roof==="rapex"&&(n.roof="apex")),(n.roof==="rpent"||n.roof==="rapex")&&fm(n)&&(n.roof=n.roof==="rpent"?"pent":"apex",t.push("The low side of a weatherboard shed is too low for a door, so the door has gone back on the high side. Add 8in of height to have it reversed.")),n.kind!=="summer"){const e=n.clad==="super"&&n.kind==="shed";if(e&&!/^sd/.test(n.door)?n.door="sd2":!e&&/^sd/.test(n.door)&&(n.door="single"),!Fd(n,n.door)){const i=(e?["sd","single"]:["wide","single"]).find(s=>Fd(n,s))??"single";i!==n.door&&(n.door=i,t.push("That door is too wide for this size, so it's gone back to a smaller one."))}}return n.kind==="shed"&&n.clad==="super"&&n.felt==="20kg"&&(n.felt="40kg"),(n.kind!=="summer"||n.model==="Stamford")&&(n.verandahFt=0),t}function El(n,t){n.cladding=lr[t.clad].record,n.treatment=t.paint??(t.treatment==="complete"||t.kind==="summer"?"Complete 'golden brown' treatment":t.treatment==="base"?"Base Only":"No"),n.covering=t.felt==="epdm"?"EPDM rubber":t.felt==="40kg"?"Black 40kg felt":"Green mineral felt",Object.values(t.picks).some(i=>i.some(s=>/ground\s*screw/i.test(s)))?n.groundScrews=!0:delete n.groundScrews,t.metres?n.metres=!0:delete n.metres,n.summer&&(t.verandahFt?n.summer.verandahFt=t.verandahFt:delete n.summer.verandahFt);const e=pm(t);return n.eavesMm=e.eavesMm+t.extraIn*25.4,n.ridgeMm=e.ridgeMm+t.extraIn*25.4,n}const F1=n=>({...n,extraIn:0});function pm(n){if(n.kind==="summer")return Jf({model:n.model,lengthFt:n.length,widthFt:n.gable,cladding:lr[n.clad].record,roof:Pf(n)?"pent":"apex"});const t=`${n.length} x ${n.gable}`,e=_r[n.door],i=a=>B1(rh({size:t,roof:a,cladding:lr[n.clad].record,door:e}));if(n.kind==="potting")return z1(n,i(Pf(n)?"pent":"apex"));if(n.roof==="apex"||n.roof==="pent")return i(n.roof);const s=i("pent"),o=s.walls.front.openings;if(n.roof==="rpent")return s.roof="reverse pent",s.walls.front.openings=[],s.walls.back.openings=o,s;const r=i("apex");return r.walls.front.openings=[],r.walls.right.openings=o,r}function B1(n){for(const t of se)for(let e=0;e<12&&n.walls[t].openings.some(i=>i.kind==="window")&&!(!Kd(n).some(a=>a.startsWith(t))&&!sh(n).some(a=>a.startsWith(t)));e++){const i=ai(n);if(nh(i,t,"left").ok){n.walls[t].openings=i.walls[t].openings;break}const s=n.walls[t].openings,o=s.filter(a=>a.kind==="window").sort((a,l)=>a.fromLeftIn-l.fromLeftIn).pop(),r=(o.panes??1)-1;r?Object.assign(o,{panes:r,widthIn:Math.round(Cn[r]*100)/100,type:`joinery_window_${r}_pane`,label:`${r}-pane window`}):s.splice(s.indexOf(o),1)}return n}function z1(n,t){const e=n.roof==="pent"?"front":"left",i={kind:"door",..._r[n.door],heightIn:68.5,fromLeftIn:0,hinges:"R"};delete i.button,t.potting=!0;for(const h of se)t.walls[h].openings=[];const s=n.roof==="pent"?"right":"front",o=n.roof==="pent"?"left":"back",r=kt,a=t.walls[s].frameLengthIn,l=h=>({...ip(!1),fromLeftIn:Math.round(h*100)/100}),c=a-r-i.widthIn,d=r*2+Ur;i.fromLeftIn=Math.round((n.roof==="pent"?c:d<=c?Math.max((a-i.widthIn)/2,d):c)*100)/100,t.walls[s].openings=[...i.fromLeftIn-2*r>=Ur?[l(r)]:[],i],a>=Ur+2*r&&(t.walls[o].openings=[l(a-r-Ur)]);for(let h=4;h>0&&(t.walls[e].openings=Array.from({length:h},(u,f)=>l(f*1e3)),!nh(t,e,"middle").ok);h--)t.walls[e].openings=[];return t}const H1=n=>ap(El(pm(F1(n)),n)),Tl="https://insheds.co.uk/products/",$1={"weatherboard apex":"weatherboard-apex","weatherboard pent":"weatherboard-pent","shiplap apex":"shiplap-apex","shiplap pent":"shiplap-pent","heavy apex":"heavy-duty-apex","heavy pent":"heavy-duty-pent","super apex":"super-duty-apex","super pent":"super-duty-apex","potting apex":"potting-shed-apex-1","potting pent":"potting-shed-pent",Kelmarsh:"summerhouse-kelmarsh-summer-room-shiplap",Elkington:"summerhouse-elkington-summer-room",Welford:"welford-summerhouse",Stamford:"summerhouse-stamford"};function G1(n){const t=n.roof==="pent"||n.roof==="rpent"?"pent":"apex";return $1[n.kind==="summer"?n.model:n.kind==="potting"?`potting ${t}`:`${n.clad} ${t}`]??null}function V1(n,t){let e=t;const i=()=>{throw new Error(`can't read the options at ${e}`)},s=()=>{for(;;){for(;/\s/.test(n[e]??"");)e++;if(n.startsWith("//",e))for(;e<n.length&&n[e]!==`
`;)e++;else if(n.startsWith("/*",e)){const a=n.indexOf("*/",e);e=a<0?i():a+2}else return}},o=()=>{const a=n[e++];let l="";for(;;){e>=n.length&&i();const c=n[e++];if(c===a)return l;if(c!=="\\"){l+=c;continue}const d=n[e++];d==="u"?(l+=String.fromCharCode(parseInt(n.slice(e,e+4),16)),e+=4):d==="x"?(l+=String.fromCharCode(parseInt(n.slice(e,e+2),16)),e+=2):d!==`
`&&(l+={n:`
`,t:"	",r:"\r",b:"\b",f:"\f"}[d]??d)}},r=()=>{s();const a=n[e];if(a==="["){const c=[];for(e++;;){if(s(),n[e]==="]")return e++,c;if(n[e]===","){e++;continue}c.push(r()),s(),n[e]!==","&&n[e]!=="]"&&i()}}if(a==="{"){const c=Object.create(null);for(e++;;){if(s(),n[e]==="}")return e++,c;if(n[e]===","){e++;continue}let d;if(n[e]==='"'||n[e]==="'")d=o();else{const h=/^[\w$-]+/.exec(n.slice(e,e+80));h||i(),d=h[0],e+=d.length}s(),n[e++]!==":"&&i(),c[d]=r(),s(),n[e]!==","&&n[e]!=="}"&&i()}}if(a==='"'||a==="'"||a==="`")return o();const l=/^-?[\w.+$]+/.exec(n.slice(e,e+60));return l||i(),e+=l[0].length,{true:!0,false:!1,null:null,undefined:void 0}[l[0]]??(isNaN(Number(l[0]))?null:/^(true|false|null|undefined)$/.test(l[0])?!1:Number(l[0]))};return r()}const Df=n=>{try{return JSON.parse(String(n??""))}catch{return null}};function mm(n,t,e){var s,o,r,a;const i="option_sets_searchable";for(let l=n.indexOf(i);l>=0;l=n.indexOf(i,l+i.length)){const c=n.indexOf("=",l+i.length);if(c<0||c-l-i.length>9)continue;const d=n.indexOf("[",c);let h;try{h=V1(n,d)}catch{continue}const u=(s=h.find(g=>{var p,y,x;return(x=(y=(p=g==null?void 0:g.conditions)==null?void 0:p.option_set_products)==null?void 0:y.some)==null?void 0:x.call(y,v=>(v==null?void 0:v.product_id)===`gid://shopify/Product/${t}`)}))==null?void 0:s.data;if(!Array.isArray(u==null?void 0:u.options))continue;const f=g=>Array.isArray(g==null?void 0:g.option_types)&&g.option_types.length>0,m=g=>{const p=String(g.title??"").replace(/balcony/gi,"Verandah"),y=g.option_types.length===1,x=g.type==="checkbox"||+g.multi_select==1||!+g.is_required&&y&&!/paint/i.test(p);return{title:p,multi:x,values:g.option_types.filter(v=>!(x&&/opening window/i.test(v.label??""))).map(v=>{var R;return{label:String(v.label??"").replace(/balcony/gi,"Verandah"),price:+v.additional_price||0,def:!!v.is_default,colour:(R=/#[0-9a-f]{6}/i.exec(String(v.color_code??v.colour_code??"")))==null?void 0:R[0]}})}},_={};for(const g of u.options){if(g.type!=="group")continue;const p=(r=(((o=Df(g.conditions_serialized))==null?void 0:o.conditionOptions)??[]).find(x=>x.id==="variant"))==null?void 0:r.value;if(!p)continue;const y=((a=Df(g.metadata))==null?void 0:a.childOptions)??[];_[p]=y.map(x=>u.options.find(v=>v.id===x)).filter(f).map(m)}if(!Object.keys(_).length&&!u.options.some(g=>g.type==="group"))for(const g of e)_[g]=u.options.filter(p=>p.is_active_option!==0&&f(p)).map(m);return _}return null}const Xa={};function W1(n){return Xa[n]??(Xa[n]=(async()=>{const t=async r=>{const a=await fetch(r,{credentials:"omit",signal:AbortSignal.timeout(15e3)});if(!a.ok)throw new Error(`${a.status}`);return a},[e,i]=await Promise.all([t(`${Tl}${n}.js`).then(r=>r.json()),t(`${Tl}${n}`).then(r=>r.text())]),s=(e.variants??[]).flatMap(r=>{const a=/^\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*$/i.exec(r.title??"");return a?[{title:r.title,a:Math.max(+a[1],+a[2]),b:Math.min(+a[1],+a[2]),pounds:r.price/100}]:[]}),o=mm(i,e.id,s.map(r=>r.title));if(!s.length||!o)throw new Error("no prices on the page");return{variants:s,groups:o}})().catch(t=>{throw delete Xa[n],t}))}function Lh(n,t){const e=Math.max(t.length,t.gable),i=Math.min(t.length,t.gable);return n.variants.find(s=>s.a===e&&s.b===i)??n.variants.filter(s=>s.a>=e&&s.b>=i).sort((s,o)=>s.a*s.b-o.a*o.b||s.pounds-o.pounds)[0]??null}function pa(n,t){const e=Lh(n,t),i=t.length*t.gable;if(e)return n.groups[e.title]??[];const s=[...n.variants].sort((o,r)=>Math.abs(o.a*o.b-i)-Math.abs(r.a*r.b-i))[0];return(n.groups[s==null?void 0:s.title]??[]).map(o=>({...o,values:o.values.map(r=>({...r,price:0}))}))}const Un=(n,t)=>t.test(n.title.trim()),Fo=(n,t)=>n.find(e=>Un(e,t)),je={treatment:/^treatment/i,paint:/paint/i,door:/^door$/i,felt:/roof(ing)? felt/i,roof:/^roof ?type$/i,opening:/opening window/i,verandah:/verandah|veranda/i,cladding:/^(cladding|type)$/i},Ph=n=>/stable/i.test(n)?"stable":/53|double/i.test(n)?"double":/\b30\b/.test(n)?"wide":/\b26\b/.test(n)?"single":null,Al=n=>/epdm|rubber/i.test(n)?"epdm":/40|heavy/i.test(n)?"40kg":"20kg",Rl=n=>/15\s*mm\s*heavy\s*duty/i.test(n.label),gm=(n,t)=>t.values.find(e=>n.clad==="heavy"?/heavy|15\s*mm\s*loglap/i.test(e.label):n.clad==="super"?/super|loglap/i.test(e.label):/shiplap/i.test(e.label)),X1={"4x3":[1,0],"4x4":[1,1],"5x5":[2,1],"6x4":[2,2],"7x5":[3,2],"6x6":[2,1],"8x5":[4,2],"8x6":[4,3],"7x7":[3,2],"9x7":[4,3],"10x6":[4,3],"8x8":[4,3],"10x8":[4,3],"12x8":[6,4],"12x5":[4,4],"14x8":[6,5]},_m=n=>/toughened/i.test(n.label);function vm(n,t,e){var s;const i=t?(s=X1[`${t.a}x${t.b}`])==null?void 0:s[e.roof==="pent"||e.roof==="rpent"?1:0]:0;return i&&n.price?Math.round(n.price/i*100)/100:n.price?8:0}const Uf=n=>se.reduce((t,e)=>t+n.walls[e].openings.reduce((i,s)=>i+(s.kind==="window"?s.panes??1:0),0),0),q1=n=>se.some(t=>n.walls[t].openings.some(e=>e.kind==="window"&&e.opening));function Dh(n,t){const e=pa(n,t),i=[],s=Fo(e,je.paint),o=Fo(e,je.door),r=Fo(e,je.felt),a=Fo(e,je.verandah);return e.length&&(t.paint&&!(s!=null&&s.values.some(l=>l.label===t.paint))&&(t.paint=null,i.push("We don't hand paint this one, so the paint has come off.")),o&&!/^sd/.test(t.door)&&!o.values.some(l=>Ph(l.label)===t.door)&&(t.door="single",i.push("That door isn't offered at this size, so it's gone back to the 26 inch one.")),r&&!r.values.some(l=>Al(l.label)===t.felt)&&(t.felt=Al(r.values[0].label),i.push("That roof covering isn't offered on this one, so it's gone back to the standard felt.")),t.verandahFt&&!(a!=null&&a.values.some(l=>parseInt(l.label,10)===t.verandahFt))&&(t.verandahFt=0,i.push("There's no verandah on this one."))),i}function xm(n,t,e,i){var f;const s=Lh(n,t);if(!s)return{total:null,lines:[],why:"This is bigger than our standard sizes. We'll quote for your complete design."};const o=pa(n,t),r=t.kind==="summer"?`${t.model} summer house`:t.kind==="potting"?"Potting shed":`${{weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy duty",super:"Super Duty"}[t.clad]} shed`,a=`${Math.max(t.length,t.gable)} x ${Math.min(t.length,t.gable)}`,l=s.a===Math.max(t.length,t.gable)&&s.b===Math.min(t.length,t.gable),c=[{label:`${r}, ${a}${l?"":", made to size"}`,price:s.pounds}],d=(m,_)=>{_>0&&c.push({label:m,price:Math.round(_*100)/100})};t.extraIn&&d(`${t.extraIn}in extra height`,s.pounds*.05*(t.extraIn/4));let h;for(const m of o){let _;if(!Un(m,je.roof)){if(Un(m,je.opening)){t.kind==="summer"&&t.model==="Stamford"&&q1(i)&&d("Opening windows",((f=m.values.find(g=>/^yes/i.test(g.label)))==null?void 0:f.price)??0);continue}if(Un(m,je.paint))_=t.paint?m.values.find(g=>g.label===t.paint):void 0;else if(Un(m,je.treatment))_=t.paint?void 0:m.values.find(g=>(t.treatment==="complete"?/complete/i:t.treatment==="base"?/base/i:/^no\b/i).test(g.label));else if(Un(m,je.door))_=m.values.find(g=>Ph(g.label)===t.door);else if(Un(m,je.felt))_=m.values.find(g=>Al(g.label)===t.felt);else if(Un(m,je.verandah))_=t.verandahFt?m.values.find(g=>parseInt(g.label,10)===t.verandahFt):void 0;else if(Un(m,je.cladding))_=gm(t,m);else{const g=t.picks[m.title]??(m.multi?[]:m.values.filter(p=>p.def).map(p=>p.label));for(const p of m.values)g.includes(p.label)&&(_m(p)?d(`Toughened glass, ${Uf(i)} panes`,vm(p,s,t)*Uf(i)):d(m.multi||/delivery/i.test(m.title)?p.label:`${m.title}: ${p.label}`,p.price));if(t.kind==="summer"&&t.clad==="heavy"){const p=m.values.find(Rl);p&&d("15mm heavy duty cladding",p.price)}continue}_&&d(Un(m,je.paint)?`Hand painted ${_.label}`:Un(m,je.felt)?t.felt==="epdm"?"EPDM rubber roof":`${_.label} felt`:Un(m,je.door)?`${_.label} door`:_.label,_.price)}}t.kind==="summer"&&t.model!=="Stamford"&&t.clad==="heavy"&&!o.some(m=>m.values.some(Rl))&&(h="Heavy duty on this summer house is priced by the office.");const u=oh(e,i,{openers:!(t.kind==="summer"&&t.model==="Stamford")});for(const m of u.priced??[])c.push(m);return h?{total:null,lines:[],why:h}:{total:Math.round(c.reduce((m,_)=>m+_.price,0)*100)/100,lines:c}}const cr=n=>`£${n.toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2})}`,Y1=n=>/loglap/i.test(n)?"loglap":/heavy/i.test(n)?"heavy":/cedar/i.test(n)?"cedar":/composite/i.test(n)?"composite":null,qa={};function j1(n){const t=`${n.toLowerCase()}-studio`;return qa[t]??(qa[t]=(async()=>{const e=async r=>{const a=await fetch(r,{credentials:"omit",signal:AbortSignal.timeout(15e3)});if(!a.ok)throw new Error(`${a.status}`);return a},[i,s]=await Promise.all([e(`${Tl}${t}.js`).then(r=>r.json()),e(`${Tl}${t}`).then(r=>r.text())]),o=K1(i);if(!o.length)throw new Error("no sizes");return{variants:o,groups:mm(s,i.id,[...new Set(o.map(r=>`${r.length}x${r.depth}`))])??{}}})().catch(e=>{throw delete qa[t],e}))}function K1(n){return(n.variants??[]).flatMap(t=>{var o;const e=/^\s*(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)\s*$/i.exec(t.option1??""),i=Y1(t.option2??""),s=(o=/^\s*(essential|plus|ultimate)/i.exec(t.option3??""))==null?void 0:o[1].toLowerCase();return e&&i&&s&&t.available!==!1?[{length:+e[1],depth:+e[2],clad:i,pack:s,pounds:+t.price/100,was:(+t.compare_at_price||0)/100}]:[]})}const Uh=(n,t,e=t.pack)=>n.variants.find(i=>i.length===t.length&&i.depth===t.depth&&i.clad===t.clad&&i.pack===e)??null,Vl=(n,t)=>!n||n.variants.some(e=>e.length===t.length&&e.depth===t.depth);function wm(n,t){const e=[...n.variants].sort((i,s)=>Math.abs(i.length-t.length)+Math.abs(i.depth-t.depth)-Math.abs(s.length-t.length)-Math.abs(s.depth-t.depth))[0];return e?n.groups[`${e.length}x${e.depth}`]??[]:[]}const Nh=(n,t)=>wm(n,t).flatMap(e=>e.values).find(e=>/ground\s*screw/i.test(e.label))??null,rl=(n,t,e)=>{var i;return n?((i=wm(n,t).find(s=>e.test(s.title)))==null?void 0:i.values)??[]:[]},Bo=n=>`£${n.toLocaleString("en-GB",Number.isInteger(n)?{}:{minimumFractionDigits:2,maximumFractionDigits:2})}`,Gn=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Je=(n,t,e,i=!1,s="")=>`<button type="button" class="optbtn${i?" sel":""}" data-c="${n}" data-v="${Gn(t)}"${i?' aria-pressed="true"':""}${s}>${e}</button>`,Fn=(n,t="")=>`<div class="optrow${t}">${n}</div>`,Wn=n=>`<div class="plbl">${Gn(n)}</div>`,dr=n=>`<div class="tip">${n}</div>`,Lo=n=>n>0?` <span class="pr">+${cr(n)}</span>`:"",Lr=(n,t,e,i)=>`<details class="acc" ${n.open.has(t)?"open":""} data-sec="${t}"><summary>${e}</summary><div class="accbody">${i}</div></details>`;function Mm(n){return`<div class="topchoice">${Wn("Building type")}${Fn(Je("kind","shed","Shed",n==="shed")+Je("kind","summer","Summer House",n==="summer")+Je("kind","potting","Potting Shed",n==="potting"))}
    ${Fn(Je("kind","garden","Garden Rooms",n==="garden"))}</div>`}function Z1(n,t,e){if(n.state==="loading")return'<b class="big-price wait">Getting the price</b>';if(!n.product)return`<b class="big-price">Contact us for a price</b><small>We couldn't reach the price list just now. Your design still works.</small>`;const i=xm(n.product,n.c,t,n.rec);return i.total===null?`<b class="big-price">Contact us for a quote</b><small>${Gn(i.why)}</small>`:`<b class="big-price">${cr(i.total)}</b><button type="button" class="link" data-c="summary" aria-expanded="${e}">${e?"Hide what's included ▴":"See what's included ▾"}</button>
    ${e?`<div class="sum">${i.lines.map(s=>`<div><span>${Gn(s.label)}</span><span>${cr(s.price)}</span></div>`).join("")}</div>`:""}`}function J1(n){const{c:t}=n,e=t.metres,i=o=>e?(o*.3048).toFixed(2):String(Math.round(o*100)/100),s=(o,r,a)=>`<label class="field"><span>${r} (${e?"m":"ft"})</span><input type="number" name="${o}" value="${i(a)}" min="${e?.9:3}" max="${e?12:40}" step="${e?.1:1}" inputmode="decimal"></label>`;return Fn(Je("unit","ft","Feet",!e)+Je("unit","m","Metres",e))+`<div class="fields">${s("width","Width",hm(t))}${s("depth","Depth",um(t))}</div>`}function Q1(n){const{rec:t,c:e}=n,i=og(t),s=rg(t),o=da(t)&&!t.summer&&!t.potting,r=(c,d,h,u)=>Fn(`${Je(c,"-1","−",!1,` aria-label="${h}"`)}<span class="optbtn sel count" aria-live="polite">${d}</span>${Je(c,"1","+",!1,` aria-label="${u}"`)}`);let a=Wn("Windows")+r("windows",`${i} window${i===1?"":"s"}`,"One fewer window","One more window")+dr(o?"Windows side by side are made as one frame of up to four. Drag a window along its wall to move it.":"Use + and − to change how many, then drag them along the walls to where you want them.");const l=se.filter(c=>t.walls[c].openings.some(d=>d.kind==="window"));if(l.length){const c=d=>Fe(t)&&(d==="left"||d==="right")?`${d==="left"?"Left":"Right"} end`:`${d[0].toUpperCase()}${d.slice(1)} wall`;a+=`<div class="aligns">${Wn("Position windows")}${l.map(d=>{const h=t.walls[d].openings.reduce((f,m)=>f+(m.kind==="window"?o?m.panes??1:1:0),0),u=d==="left"?[["right","Towards front"],["middle","Centre"],["left","Towards back"]]:d==="right"?[["left","Towards front"],["middle","Centre"],["right","Towards back"]]:[["left","Towards left"],["middle","Centre"],["right","Towards right"]];return`<div class="atitle">${c(d)} · ${h} window${h===1?"":"s"}</div>${Fn(u.map(([f,m])=>Je("align",`${d}:${f}`,m)).join(""))}`}).join("")}</div>`,a+=Wn("Opening windows")+r("openers",`${s} of ${t.summer||t.potting||!o?i:se.reduce((d,h)=>d+t.walls[h].openings.filter(u=>u.kind==="window").length,0)} opening`,"One fewer opening window","One more opening window")+dr(`Click any window on the building to choose which ones open.${e.kind==="shed"&&!o?" Standard windows are fixed, so an opening one is made as a joinery window.":""}`)}return a}const tb={No:"None"};function eb(n){var u;const{c:t,product:e}=n,i=e?pa(e,t):nb(t),s=e?Lh(e,t):null;let o=Q1(n);const r=f=>Fo(i,f),a=f=>f>4?" wrap":"",l=r(je.treatment),c=r(je.paint);if(t.kind==="summer"?o+=Wn("Treatment")+dr("Every summer house is treated before it leaves us, so there's nothing to add."):l&&(o+=Wn(l.title)+(t.paint?Fn('<span class="optbtn sel">Full treatment, included with paint</span>'):Fn(l.values.map(f=>{const m=/complete/i.test(f.label)?"complete":/base/i.test(f.label)?"base":"no";return Je("treatment",m,Gn(f.label)+Lo(f.price),t.treatment===m)}).join("")))),c){const f=((u=c.values[0])==null?void 0:u.price)??0;o+=Wn(c.title)+Fn(Je("paint","","None",!t.paint))+`<div class="swatches">${c.values.map(m=>`<button type="button" class="sw${t.paint===m.label?" sel":""}" data-c="paint" data-v="${Gn(m.label)}" style="background:${m.colour??"#ccc"}" title="${Gn(m.label)}" aria-label="${Gn(m.label)}"${t.paint===m.label?' aria-pressed="true"':""}></button>`).join("")}</div>`+dr(`${t.paint?`<b>${Gn(t.paint)}.</b> `:""}${t.kind==="summer"||t.paint||t.treatment!=="complete"?"":"Treated golden brown to start with; choose No to leave it untreated. "}${f?`Hand painting is +${cr(f)} at this size${t.kind==="summer"?"":", and includes full treatment"}.`:""}`)}if(t.kind!=="summer"){const f=r(je.door),m=t.clad==="super"&&t.kind==="shed"?["sd2","sd"]:["single","stable","wide","double"],_=f&&!/^sd/.test(m[0])?f.values.flatMap(g=>{const p=Ph(g.label);return p?[{k:p,label:g.label,price:g.price}]:[]}):m.map(g=>({k:g,label:_r[g].button,price:0}));o+=Wn("Door")+Fn(_.filter(g=>Fd(t,g.k)).map(g=>Je("door",g.k,Gn(g.label)+Lo(g.price),t.door===g.k)).join(""))}const d=r(je.verandah);d&&t.kind==="summer"&&t.model!=="Stamford"&&(o+=Wn(d.title)+Fn(d.values.map(f=>{const m=parseInt(f.label,10)||0;return Je("verandah",String(m),Gn(m?`${m}ft`:"None")+Lo(f.price),t.verandahFt===m)}).join("")));const h=r(je.felt);h&&(o+=Wn(h.title)+Fn(h.values.map(f=>{const m=Al(f.label);return Je("felt",m,Gn(f.label.replace(/ upgrade$/i,""))+Lo(f.price),t.felt===m)}).join("")));for(const f of i){if(Object.values(je).some(g=>Un(f,g)))continue;const m=f.values.filter(g=>!Rl(g));if(!m.length)continue;const _=t.picks[f.title]??[];o+=Wn(f.title)+Fn(m.map(g=>{const p=f.multi||_.length?_.includes(g.label):g.def||!m.some(x=>x.def)&&g===m[0],y=_m(g)?g.price?` <span class="pr">+${cr(vm(g,s,t))} per window</span>`:"":Lo(g.price);return Je("pick",`${f.multi?"m":"s"}:${f.title}:${g.label}`,Gn(tb[g.label]??g.label)+y,p)}).join(""),a(m.length))}return o}const nb=n=>{const t=(s,o,...r)=>({title:s,multi:o,values:r.map((a,l)=>({label:a,price:0,def:!o&&l===0}))}),e={title:"Hand Painted",multi:!1,values:[["Anthracite","#343643"],["Battleship Grey","#515662"],["Black","#1e191b"],["Forest Green","#5a685c"],["French Grey","#c8c8ab"],["Gardenia","#fffbe8"],["Light Grey","#c4c3c8"],["Sage Green","#97a58c"]].map(([s,o])=>({label:s,price:0,def:!1,colour:o}))},i=[t("Delivery and Assembly",!1,"Delivery Only","Delivery & Assembly"),t("Groundworks",!0,"Groundscrew Base")];return n.kind==="summer"?[e,t("Verandah",!1,"No Verandah","2' Verandah","3' Verandah","4' Verandah"),t("Roofing Felt",!1,"20kg","40kg","EPDM Rubber roof upgrade"),...i]:[t("Treatment",!1,"No","Base Only","Complete 'golden brown' treatment"),e,t("Roofing Felt",!1,...n.clad==="super"?[]:["20kg"],"40kg","EPDM Rubber roof upgrade"),t("Full Length Shelf",!1,"No","1","2"),t("Add-ons",!0,"3×3 Treated Bearers","Internal Breathable Lining","Toughened Glass"),...i]};function ib(n){const{c:t}=n,e=h=>`<div class="optstack">${h}</div>`,i=fm(t),s=t.kind==="shed"?["pent","rpent","apex","rapex"]:["pent","apex"],o=n.product?pa(n.product,t):[],r=Fo(o,je.cladding),a=o.flatMap(h=>h.values).find(Rl),l=h=>{var u;return Lo(r&&((u=gm({...t,clad:h},r))==null?void 0:u.price)||(t.kind==="summer"&&h==="heavy"?(a==null?void 0:a.price)??0:0))},c=t.kind==="summer"?`<div class="topchoice">${Wn("Summer house")}${Fn(["Kelmarsh","Elkington","Welford","Stamford"].map(h=>Je("model",h,h,t.model===h)).join(""))}</div>`:"";let d=Mm(t.kind)+c+Lr(n,"size","Size",J1(n))+Lr(n,"height","Height",e(U1.map(([h,u])=>Je("height",String(h),u,t.extraIn===h)).join(""))+dr("Extra height adds 5% of the building price for every 4in."))+Lr(n,"roof","Roof type",e(s.map(h=>Je("roof",h,Sl[h],t.roof===h,i&&/^r/.test(h)?" disabled":"")).join(""))+(t.kind==="shed"?dr(i?"The low side of a weatherboard shed is 5ft 6in, too low for a door. Add 8in of height to have the roof reversed.":"Reverse Pent has the door on the low side. Reverse Apex has it on the long side, under the eaves."):""));return t.kind==="summer"?d+=`<div class="topchoice">${Wn("Cladding")}${Fn(Je("clad","shiplap","Shiplap 12mm",t.clad!=="heavy")+Je("clad","heavy","Heavy Duty 15mm"+l("heavy"),t.clad==="heavy"))}</div>`:d+=Lr(n,"clad","Cladding",e((t.kind==="potting"?["shiplap","heavy","super"]:["weatherboard","shiplap","heavy","super"]).map(h=>Je("clad",h,lr[h].button+l(h),t.clad===h)).join(""))),d+Lr(n,"options","Options &amp; extras",eb(n))}const On=n=>n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ms=(n,t,e,i=!1,s="")=>`<button type="button" class="optbtn${i?" sel":""}" data-c="${n}" data-v="${On(t)}"${i?' aria-pressed="true"':""}${s}>${e}</button>`,gs=n=>`<div class="plbl">${On(n)}</div>`,Nf=n=>`<div class="tip">${n}</div>`,al=n=>{const t=Math.floor(n+1e-6),e=Math.round((n-t)*12);return e?`${t}ft ${e}in`:`${t}ft`},ll=n=>`${(n*.3048).toFixed(2)}m`,Bd=n=>{const t=n.metres?ll:al;return`${t(n.length)} x ${t(n.depth)}`},kh=n=>[...Vl(n.product,n.c)?[]:["Your own size"],...Dy(n.standard,n.rec)];function sb(n){const{c:t,product:e}=n,i=kh(n);if(i.length)return`<b class="big-price">Contact us for a quote</b><small>We price these ourselves: ${On([...new Set(i)].join(", ").toLowerCase())}. Carry on until it's how you want it, then press the button at the bottom, or call us on <a href="tel:01858575618">01858 575618</a>, and we'll quote for the lot.</small>`;if(n.state==="loading")return'<b class="big-price wait">Getting the price</b>';if(!e)return`<b class="big-price">Contact us for a price</b><small>We couldn't reach the price list just now. Your design still works.</small>`;const s=Uh(e,t),o=t.base?Nh(e,t):null;return s?`<b class="big-price">${Bo(s.pounds+((o==null?void 0:o.price)??0))}</b><small>${t.model} Studio ${Bd(t)}, ${Ri[t.clad].label}, ${ji[t.pack].label}${o?` (${Bo(s.pounds)} + ${On(o.label.toLowerCase())} ${Bo(o.price)})`:""}.${s.was>s.pounds?` Was ${Bo(s.was+((o==null?void 0:o.price)??0))}.`:""} Includes VAT.</small>`:`<b class="big-price">Contact us for a price</b><small>We don't have a price for this combination. Try another cladding or package.</small>`}const $i=n=>`<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M0 8h64v48H0z" fill="#e4e5df"/><path d="M0 16h64M0 24h64M0 32h64M0 40h64M0 48h64" stroke="#cfd1c8"/><path d="M0 0h64v8H0z" fill="#5b6452"/>${n}</svg>`,zs=(n,t,e,i,s="")=>`<rect x="${n}" y="${t}" width="${e}" height="${i}" fill="#a9bcc0" stroke="#2f3639" stroke-width="2.6"/>${s}`,_s=(n,t=2.2)=>`<path d="${n}" stroke="#2f3639" stroke-width="${t}" fill="none"/>`,Ya=(n,t,e,i)=>{let s="";for(let o=1;o<3;o++)s+=`M${n+e*o/3} ${t}v${i}`;for(let o=1;o<3;o++)s+=`M${n} ${t+i*o/3}h${e}`;return`<path d="${s}" stroke="#eef1ef" stroke-width=".8"/>`},ob={win1000:$i(zs(21,14,22,41)),win600:$i(zs(25,14,14,41,_s("M25 34h14"))),winLeaded:$i(zs(17,17,30,22,Ya(19,19,12,18)+Ya(33,19,12,18)+_s("M32 17v22"))),corner:$i(`<path d="M44 8h20v48H44z" fill="#d3d5cd"/>${zs(14,18,30,21,_s("M29 18v21"))}<path d="M44 18l14 2v17l-14 2z" fill="#8fa3a8" stroke="#2f3639" stroke-width="2.4"/>${_s("M44 17v23",4)}`),doorDouble:$i(zs(16,14,32,41,_s("M32 14v41",4)+_s("M29 35v4M35 35v4",1.6))),doorLeaded:$i(zs(16,14,32,41,Ya(18,16,12,17)+Ya(34,16,12,17)+'<path d="M16 35h32v20H16z" fill="#3c4447"/>'+_s("M32 14v41",3))),doorSingle:$i(zs(23,14,18,41,_s("M38 35v4",1.8))),light:$i('<path d="M29 24h6v14h-6z" fill="#1c1b1a"/><path d="M29 24l-5-11h16l-5 11zM29 38l-6 14h18l-6-14z" fill="#fff0c2" opacity=".85"/>'),ac:$i('<rect x="13" y="28" width="38" height="24" rx="2" fill="#f3f4f2" stroke="#9aa09c"/><circle cx="26" cy="40" r="9" fill="#3a3d3c"/><circle cx="26" cy="40" r="5.5" fill="none" stroke="#e8eae7"/><path d="M40 33h8M40 37h8M40 41h8" stroke="#b9beb9"/>')},zd=(n,t,e)=>e?`at the front ${e==="R"?"right":"left"} corner`:`on the ${ta[t]}`;function rb(n){var z;const{c:t,product:e,rec:i}=n,s=(P,B,X)=>`<details class="acc" ${n.open.has(P)?"open":""} data-sec="${P}"><summary>${B}</summary><div class="accbody">${X}</div></details>`,o=Ri[t.clad],r=kh(n);let a=Mm("garden")+`<div class="topchoice">${gs("Studio")}<div class="optgrid three">${pl.map(P=>ms("studio",P,P,t.model===P)).join("")}</div></div>`;const l=P=>t.metres?`${ll(P)}<small>${al(P)}</small>`:`${al(P)}<small>${ll(P)}</small>`,c=(P,B)=>P-B,d=e?[...new Set(e.variants.map(P=>P.length))].sort(c):[t.length],h=e?[...new Set(e.variants.filter(P=>P.length===t.length||!d.includes(t.length)).map(P=>P.depth))].sort(c):[t.depth],u=Xr(e,t),f=P=>t.metres?(P*.3048).toFixed(2):String(Math.round(P*100)/100),m=t.metres?"m":"ft",_=t.metres?ll:al,g=(P,B,X)=>`<label class="field"><span>${B} (${m})</span><input type="number" name="${P}" value="${f(X)}" step="${t.metres?.1:.5}" inputmode="decimal"></label>`;a+=s("size","Size",`<div class="optrow">${ms("runit","ft","Feet",!t.metres)}${ms("runit","m","Metres",t.metres)}</div>
    ${gs("Length, across the front")}<div class="optgrid five">${d.map(P=>ms("rlength",String(P),l(P),t.length===P)).join("")}</div>
    ${gs("Depth, front to back")}<div class="optgrid five">${h.map(P=>ms("rdepth",String(P),l(P),t.depth===P)).join("")}</div>
    ${gs("Or type your own size")}<div class="fields">${g("rlength","Length",t.length)}${g("rdepth","Depth",t.depth)}</div>
    <p class="note">${Vl(e,t)?`Any size from ${_(u[0])} x ${_(u[1])} up to ${_(40)} x ${_(40)}. We quote for anything that isn't one of the sizes above.`:"This is your own size, so we'll quote for it. Press a size above to go back to a priced one."}</p>`);const p=rl(e,t,/paint/i),y=rl(e,t,/composite/i),x=(P,B,X,V)=>`<button type="button" class="sw${V?" sel":""}" data-c="${P}" data-v="${On(B)}" style="background:${X}" title="${On(B)}" aria-label="${On(B)}"${V?' aria-pressed="true"':""}></button>`,v=o.colours==="paint"?p.length?p.map(P=>[P.label,gl[P.label]??P.colour??"#ccc"]):Object.entries(gl):o.colours?y.length?y.map(P=>[P.label,Pd[P.label]??"#999"]):Object.entries(Pd):[];a+=s("clad","Cladding and colour",`<div class="optgrid two">${Object.keys(Ri).map(P=>ms("rclad",P,`${Ri[P].label}<small>${Ri[P].note}</small>`,t.clad===P)).join("")}</div>
    ${v.length?`${gs("Colour")}<div class="swatches">${v.map(([P,B])=>x("rcolour",P,B,t.colour===P)).join("")}</div><div class="swname">${On(t.colour)}</div>`:'<p class="note">Cedar is finished with a UV protective clear coat.</p>'}`);const R=rl(e,t,/laminate/i).map(P=>P.label),A=P=>`#${P.toString(16).padStart(6,"0")}`;a+=s("pack","Package",`<div class="packs">${Object.keys(ji).map(P=>{const B=!r.length&&e?Uh(e,t,P):null;return`<button type="button" class="pack${t.pack===P?" sel":""}" data-c="rpack" data-v="${P}"${t.pack===P?' aria-pressed="true"':""}><span class="pk"><b>${ji[P].label}</b><b>${B?Bo(B.pounds):""}</b></span><ul>${ji[P].includes(t.clad).map(X=>`<li>${X}</li>`).join("")}</ul></button>`}).join("")}</div>${ji[t.pack].laminate?`${gs("Laminate floor")}<div class="swatches">${(R.length?R:Object.keys(ml)).map(P=>x("rfloor",P,A(ml[P]??12101004),t.floor===P)).join("")}</div><div class="swname">${On(t.floor)}</div>`:""}
    <p class="note">Electrical packages are the wiring inside. Connecting it to your house is arranged separately. Press Roof off to see inside.</p>`);const T=e?Nh(e,t):null;a+=s("base","Base",`<button type="button" class="tickrow${t.base?" sel":""}" data-c="rbase" data-v="" role="checkbox" aria-checked="${t.base}"><i></i><span>${On((T==null?void 0:T.label)??"Groundscrew Base")}</span><b>${T&&!r.includes("Your own size")?`+ ${Bo(T.price)}`:""}</b></button>
    <p class="note">${t.base?"On a timber frame on ground screws, which we supply and fit.":"It needs a firm, level base. Add the ground screw base and we'll supply and fit it."}</p>`);const C=new Map(Ji(n.standard).map(P=>[P.id,P])),w=Ji(i).map(P=>{const B=C.get(P.id),X=B&&(B.wall!==P.wall||Math.abs(B.o.fromLeftIn-P.o.fromLeftIn)>.2),V=P.o.corner?"1200 + 600":`${Math.round(P.o.widthIn*25.4)} × ${Math.round(P.o.heightIn*25.4)}`;return`<div class="placed${n.selected===P.id?" sel":""}"><div class="row" data-c="rselect" data-v="${P.id}"><span class="nm">${On(P.o.label??P.o.kind)}<br><small>${V}mm, ${zd(n,P.wall,P.o.corner)}${B?X?" · moved":"":" · added"}</small></span>
      ${P.o.kind==="door"?ym(P.id,P.o):""}<button type="button" class="rm" data-c="rremove" data-v="${P.id}">Remove</button></div></div>`}).join(""),M=Th(n.standard,i),b=(P,B,X,V,lt)=>`<button type="button" class="tile${lt?" off":""}" data-c="radd" data-v="${P}"${lt?' aria-disabled="true"':""}>${ob[P]}<b>${B}</b><small>${X}</small>${V?`<small class="fr">${V}</small>`:""}${lt?`<small class="why">${lt}</small>`:""}</button>`,L=r.some(P=>P!=="Your own size")||Ji(i).some(P=>{const B=C.get(P.id);return!B||B.wall!==P.wall||Math.abs(B.o.fromLeftIn-P.o.fromLeftIn)>.2||qo(B.o)!==qo(P.o)});a+=s("items","Doors and windows",`${Nf("Drag a door or window along the wall, or round the corner onto the next one. Moving them doesn't change your price. Adding one or taking one out means we'll quote for it.")}
    <div class="gaptop">${w}</div>
    ${M.length?gs("Taken out")+M.map(P=>`<div class="placed"><div class="row still"><span class="nm">${On(P.o.label??P.o.kind)}<br><small>was ${zd(n,P.wall,P.o.corner)}</small></span><button type="button" class="b" data-c="rback" data-v="${P.id}">Put back</button></div></div>`).join(""):""}
    ${gf(i)||L?`<div class="optrow gaptop">${gf(i)?ms("rflip","","Flip left to right"):""}${L?ms("rreset","","Back to the standard layout"):""}</div>`:""}
    ${gs("Add a door or window")}<p class="note">Press one to put it on the wall you're looking at, then drag it where you want it.</p>
    <div class="tiles">${Object.keys(fn).map(P=>b(P,fn[P].label,fn[P].size,fn[P].from,Cy(i,P)?"":P==="corner"?"Needs a clear front corner":"No room left")).join("")}</div>`);const N=((z=i.studio)==null?void 0:z.outside)??[];return a+=s("extras","Lights and air conditioning",`${Nf("We price these ourselves, so adding one means we'll quote for it.")}
    <div class="gaptop">${N.map(P=>`<div class="placed${n.selected===P.id?" sel":""}"><div class="row" data-c="rselect" data-v="${P.id}"><span class="nm">${zn[P.kind].label}<br><small>${P.kind==="ac"?"unit outside and unit inside, ":"outside, "}on the ${ta[P.wall]}</small></span><button type="button" class="rm" data-c="rremove" data-v="${P.id}">Remove</button></div></div>`).join("")}</div>
    <div class="tiles">${["light","ac"].map(P=>b(P,zn[P].label,zn[P].note,"",N.filter(B=>B.kind===P).length>=zn[P].most?P==="ac"?"Already added":"No more can be shown":"")).join("")}</div>`),a}const Xr=(n,t)=>n?[Math.min(...n.variants.map(e=>e.length)),Math.min(...n.variants.map(e=>e.depth))]:_l[t.model],ym=(n,t)=>`<select class="glass" data-glass="${n}" aria-label="Glass in the ${On(t.label??"door").toLowerCase()}">${Object.keys(vl).map(e=>`<option value="${e}"${qo(t)===e?" selected":""}>${vl[e]}</option>`).join("")}</select>`;function ab(n){var r,a;const t=(a=(r=n.rec.studio)==null?void 0:r.outside)==null?void 0:a.find(l=>l.id===n.selected),e=Ji(n.rec).find(l=>l.id===n.selected);if(!t&&!e)return null;const i=(t==null?void 0:t.wall)??e.wall,s=e==null?void 0:e.o.corner,o=[["front","Front"],["right","Right"],["back","Back"],["left","Left"]];return`<div class="bar-h"><b>${On(t?zn[t.kind].label:e.o.label??e.o.kind)}</b> <span>${zd(n,i,s)}.${s?"":" Drag it to move it."}</span><button type="button" class="rm" data-c="rremove" data-v="${n.selected}">Remove</button><button type="button" class="x" data-c="rselect" data-v="${n.selected}" aria-label="Close">&times;</button></div>
    ${s?"":`<div class="op-c"><div class="fld"><span>Wall</span><div class="seg">${o.map(([l,c])=>`<button type="button" class="s${l===i?" on":""}" data-c="rwall" data-v="${n.selected}:${l}">${c}</button>`).join("")}</div></div>${(e==null?void 0:e.o.kind)==="door"?`<div class="fld"><span>Glass</span>${ym(e.id,e.o)}</div>`:""}</div>`}`}const lb=["Kelmarsh","Elkington","Welford","Stamford"],cb=["widthIn","heightIn","fromLeftIn","panes","transomIn","sillIn","midrailIn","lightIn"],db=["opening","casement","topHung","leaded","added"],hb=["type","label","hinges","glass","corner","id"],Cl=(n,t=60)=>typeof n=="string"?n.replace(/[^\w .,()'×+/-]/g,"").slice(0,t):"",hr=(n,t,e)=>typeof n=="number"&&Number.isFinite(n)?Math.min(e,Math.max(t,n)):null,Vn=(n,t,e)=>t.includes(n)?n:e;function ub(n){if(!n||typeof n!="object"||n.kind!=="door"&&n.kind!=="window")return null;const t={kind:n.kind};for(const e of cb){const i=hr(n[e],0,480);i!==null&&(t[e]=i)}for(const e of db)typeof n[e]=="boolean"&&(t[e]=n[e]);for(const e of hb){const i=Cl(n[e]);i&&(t[e]=i)}return t.glass&&!(t.glass in vl)&&delete t.glass,t.corner&&t.corner!=="L"&&t.corner!=="R"&&delete t.corner,t.widthIn>5&&t.heightIn>5&&t.fromLeftIn!==void 0&&t.id?t:null}function kf(n){if(!n||typeof n!="object")return;const t={};for(const e of se){if(!Array.isArray(n[e])||n[e].length>40)return;const i=n[e].map(ub).filter(s=>!!s);if(i.length!==n[e].length)return;t[e]=i}return t}const fb=Object.keys(gl);function pb(n){const t=Ih,e={...t,picks:{}};if(e.kind=Vn(n==null?void 0:n.kind,["shed","summer","potting"],"shed"),e.model=Vn(n==null?void 0:n.model,lb,t.model),e.roof=Vn(n==null?void 0:n.roof,Object.keys(Sl),"apex"),e.clad=Vn(n==null?void 0:n.clad,Object.keys(lr),"shiplap"),e.length=hr(n==null?void 0:n.length,3,40)??t.length,e.gable=hr(n==null?void 0:n.gable,3,40)??t.gable,e.extraIn=Vn(n==null?void 0:n.extraIn,[0,4,8,12],0),e.door=Vn(n==null?void 0:n.door,Object.keys(_r),"single"),e.treatment=Vn(n==null?void 0:n.treatment,["no","base","complete"],"complete"),e.paint=fb.includes(n==null?void 0:n.paint)?n.paint:null,e.felt=Vn(n==null?void 0:n.felt,["20kg","40kg","epdm"],"20kg"),e.verandahFt=Vn(n==null?void 0:n.verandahFt,[0,2,3,4],0),e.metres=(n==null?void 0:n.metres)===!0,n!=null&&n.picks&&typeof n.picks=="object")for(const[i,s]of Object.entries(n.picks).slice(0,20))Array.isArray(s)&&!/^(__proto__|constructor|prototype)$/.test(i)&&(e.picks[i.slice(0,80)]=s.filter(o=>typeof o=="string").slice(0,12).map(o=>o.slice(0,80)));return Xi(e),e}function mb(n){const t=Jp,e=Vn(n==null?void 0:n.model,pl,t.model),[i,s]=_l[e],o={model:e,length:hr(n==null?void 0:n.length,i,40)??i,depth:hr(n==null?void 0:n.depth,s,40)??s,clad:Vn(n==null?void 0:n.clad,Object.keys(Ri),t.clad),colour:Cl(n==null?void 0:n.colour,30),pack:Vn(n==null?void 0:n.pack,Object.keys(ji),t.pack),floor:Vn(n==null?void 0:n.floor,Object.keys(ml),t.floor),base:(n==null?void 0:n.base)===!0,metres:(n==null?void 0:n.metres)===!0};return tm(o),o}const gb=n=>(Array.isArray(n)?n:[]).slice(0,13).flatMap(t=>{const e=hr(t==null?void 0:t.atIn,0,480);return e!==null&&(t.kind==="light"||t.kind==="ac")&&se.includes(t.wall)&&Cl(t.id)?[{kind:t.kind,wall:t.wall,atIn:e,id:Cl(t.id)}]:[]});function _b(n,t){if(!t)return n;const e=JSON.parse(JSON.stringify(n));for(const i of se)e.walls[i].openings=t[i];return Kd(e).length?n:e}const vb=n=>btoa(Array.from(n,t=>String.fromCharCode(t)).join("")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),xb=n=>Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0)),bm=async(n,t,e=1/0)=>{const i=new Blob([n]).stream().pipeThrough(t).getReader(),s=[];let o=0;for(;;){const{done:l,value:c}=await i.read();if(l)break;if(o+=c.length,o>e)throw i.cancel(),new Error("too big");s.push(c)}const r=new Uint8Array(o);let a=0;for(const l of s)r.set(l,a),a+=l.length;return r},wb=(n,t)=>n==="added"||t===!1&&n!=="opening"?void 0:typeof t=="number"?Math.round(t*100)/100:t;async function Mb(n){return vb(await bm(new TextEncoder().encode(JSON.stringify(n,wb)),new CompressionStream("deflate-raw")))}async function yb(n){try{if(!/^[\w-]{4,12000}$/.test(n))return null;const t=JSON.parse(new TextDecoder().decode(await bm(xb(n),new DecompressionStream("deflate-raw"),6e4)));return t!=null&&t.room?{room:{c:mb(t.room.c),flipped:t.room.flipped===!0,openings:kf(t.room.openings),outside:gb(t.room.outside)}}:t!=null&&t.shed?{shed:{c:pb(t.shed.c),openings:kf(t.shed.openings)}}:null}catch{return null}}const hi=n=>n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ki="#243f34",Ci="#5b6452",Sm="#cfe3ea",Hd="#dcc9a4",ia=(n,t)=>t==="front"?"Front":t==="back"?"Back":Fe(n)?`${t==="left"?"Left":"Right"} end`:`${t==="left"?"Left":"Right"} side`,Vi=(n,t,e,i,s="middle",o=Ki,r="")=>`<text x="${n}" y="${t}" text-anchor="${s}" font-size="${i}" fill="${o}" ${r}>${hi(e)}</text>`,Em=(n,t,e,i,s)=>`<path d="M${n} ${e}H${t}M${n} ${e-2.5}v5M${t} ${e-2.5}v5" stroke="${Ci}" stroke-width=".7" fill="none"/>${Vi((n+t)/2,e+s*1.25,i,s)}`;function bb(n,t){const e=T1(n,t),i=Math.max(...e.top.map(l=>l[1])),s=l=>Math.round((i-l)*100)/100,o=l=>Math.round(l*100)/100,r=Math.max(5,e.len/26),a=[`<path d="M0 ${o(i)}${e.top.map(([l,c])=>`L${o(l)} ${s(c)}`).join("")}L${o(e.len)} ${o(i)}Z" fill="#f1ede2" stroke="${Ki}" stroke-width="1.2"/>`];for(const l of e.boxes){const c=o(l.u1-l.u0),d=o(l.v1-l.v0),h=l.o.kind==="window"||Dl(l.o)&&l.o.glass!=="solid",u=o((l.u0+l.u1)/2);a.push(`<rect x="${o(l.u0)}" y="${s(l.v1)}" width="${c}" height="${d}" fill="${h?Sm:Hd}" stroke="${Ki}" stroke-width=".9"/>`),h&&l.o.kind==="door"&&l.o.glass==="half"&&a.push(`<rect x="${o(l.u0)}" y="${s(l.v0+d*.47)}" width="${c}" height="${o(d*.47)}" fill="${Hd}" stroke="${Ki}" stroke-width=".6"/>`);const f=l.o.kind==="door"?c>36?2:1:l.o.panes??(l.o.casement?2:1);for(let m=1;m<f;m++)a.push(`<path d="M${o(l.u0+c*m/f)} ${s(l.v1)}v${d}" stroke="${Ki}" stroke-width=".6"/>`);l.o.kind==="window"&&l.o.opening&&a.push(`<path d="M${o(l.u0)} ${s(l.v0)}L${u} ${s(l.v1)}L${o(l.u1)} ${s(l.v0)}" stroke="${Ci}" stroke-width=".45" stroke-dasharray="2 1.6" fill="none"/>`)}return a.push(Em(0,o(e.len),o(i+8),pi(n,t),r)),`<svg viewBox="-6 -6 ${o(e.len+12)} ${o(i+18+r*1.4)}" role="img" aria-label="${ia(n,t)}">${a.join("")}</svg>`}function Sb(n){const t=n.walls.front.frameLengthIn,e=n.walls.left.frameLengthIn,i=ln(n)?4.5:2.4,s=Math.max(t,e)/26,o=l=>Math.round(l*100)/100,r=[];r.push(`<rect width="${t}" height="${e}" fill="#8d968a"/><rect x="${i}" y="${i}" width="${o(t-2*i)}" height="${o(e-2*i)}" fill="#fbfaf6"/>`);const a=Ah(n);if(a){const l=a.depth,c=a.wall,[d,h,u,f]=c==="front"?[i,e-i-l,t-2*i,l]:c==="back"?[i,i,t-2*i,l]:c==="left"?[i,i,l,e-2*i]:[t-i-l,i,l,e-2*i],m=c==="front"||c==="back",_=Math.round(l/3.4);r.push(`<rect x="${o(d)}" y="${o(h)}" width="${o(u)}" height="${o(f)}" fill="#efe3cf" stroke="${Ci}" stroke-width=".5"/>`);for(let g=1;g<_;g++)r.push(m?`<path d="M${o(d)} ${o(h+f*g/_)}h${o(u)}" stroke="${Ci}" stroke-width=".3"/>`:`<path d="M${o(d+u*g/_)} ${o(h)}v${o(f)}" stroke="${Ci}" stroke-width=".3"/>`);r.push(m?Vi(d+u/2,h+f/2+s*.3,"Potting bench",s*.8):`<g transform="translate(${o(d+u/2-s*.3)} ${o(h+f/2)}) rotate(90)">${Vi(0,0,"Potting bench",s*.8)}</g>`)}for(const l of se)for(const c of n.walls[l].openings){const d=n.walls[l].frameLengthIn,h=l==="back"||l==="right"?d-c.fromLeftIn-c.widthIn:c.fromLeftIn,u=c.kind==="window"?Sm:Hd,f=l==="front"||l==="back",m=f?h:l==="left"?0:t-i,_=f?l==="back"?0:e-i:h;r.push(`<rect x="${o(m)}" y="${o(_)}" width="${f?o(c.widthIn):i}" height="${f?i:o(c.widthIn)}" fill="${u}" stroke="${Ki}" stroke-width=".6"/>`)}return r.push(Vi(t/2,e/2+s/3,qr(n),s*1.3,"middle",Ki,'font-weight="700"'),Vi(t/2,o(-s*.5),"Back",s),Vi(t/2,o(e+s*1.4),"Front",s)),r.push(Vi(o(-s*.7),e/2,"Left",s,"end"),Vi(o(t+s*.7),e/2,"Right",s,"start")),r.push(Em(0,t,o(e+s*2.6),pi(n,"front"),s),`<g transform="translate(${o(t+s*4.4)} 0) rotate(90)"><path d="M0 0H${o(e)}M0 -2.5v5M${o(e)} -2.5v5" stroke="${Ci}" stroke-width=".7" fill="none"/>${Vi(e/2,-s*.5,pi(n,"left"),s)}</g>`),`<svg viewBox="${o(-s*3.6)} ${o(-s*1.8)} ${o(t+s*9.8)} ${o(e+s*6.6)}" role="img" aria-label="Floor plan">${r.join("")}</svg>`}const Of=n=>{const t=Math.round(n),e=Math.floor(t/12),i=t%12;return i?`${e}ft ${i}in`:`${e}ft`},Eb=n=>ln(n)?"":`${Of((n.eavesMm??1880)/25.4)} at the low side, ${Of((n.ridgeMm??2184)/25.4)} at the top`;function Tb(n,t,e,i,s="/logo.png"){const o=`<header><img src="${s}" alt="IN Sheds"><span>${hi(i)}</span></header>`,r="<footer>IN Sheds Ltd, Woodside Farm, Welford, Northamptonshire NN6 6HG · 01858 575618 · insheds.co.uk</footer>",a=n.price===null?"To be quoted":`£${n.price.toLocaleString("en-GB",{minimumFractionDigits:Number.isInteger(n.price)?0:2,maximumFractionDigits:2})} including VAT`,l=(c,d)=>`<section>${o}<h1>${c}</h1>${d}${r}</section>`;return`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${hi(n.title)}: plan pack</title><style>
*{box-sizing:border-box}body{margin:0;background:#e7e9e4;color:${Ki};font:14px/1.5 "Segoe UI",system-ui,Arial,sans-serif}.bar{position:sticky;top:0;display:flex;gap:14px;align-items:center;justify-content:center;padding:12px;background:${Ki};color:#fff}.bar button{border:0;border-radius:9px;background:#ff763d;color:#fff;font:700 14px/1 inherit;font-family:inherit;padding:11px 22px;cursor:pointer}
section{position:relative;width:210mm;max-width:100%;min-height:296mm;margin:18px auto;background:#fff;padding:14mm 15mm 20mm}header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d9ddd3;padding-bottom:8px;color:${Ci}}header img{height:40px}h1{font-size:23px;margin:14px 0 6px}h2{font-size:15px;margin:20px 0 6px}.pic{width:100%;border-radius:8px;display:block;margin:10px 0}footer{position:absolute;left:15mm;right:15mm;bottom:9mm;border-top:1px solid #d9ddd3;padding-top:6px;font-size:11px;color:${Ci}}
table{width:100%;border-collapse:collapse}td{padding:6px 0;border-bottom:1px solid #e8ebe4;vertical-align:top}td:first-child{width:38%;color:${Ci}}ul{margin:0;padding-left:18px}.plan svg{display:block;width:100%;max-height:205mm}.sides{display:grid;grid-template-columns:1fr 1fr;gap:10mm 9mm;margin-top:8mm}.sides svg{display:block;width:100%;max-height:68mm}.many{columns:2;column-gap:9mm;font-size:12px}.sides b{display:block;margin-bottom:4px}.money{font-size:19px;font-weight:700}.small{font-size:12px;color:${Ci}}a{color:inherit;overflow-wrap:anywhere}
@media print{body{background:#fff}.bar{display:none}section{margin:0;width:auto;min-height:0;height:296mm;page-break-after:always}section:last-child{page-break-after:auto}@page{size:A4;margin:0}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body><div class="bar"><button onclick="print()">Print or save as a PDF</button></div>
${l(hi(n.title),`${t?`<img class="pic" src="${t}" alt="Your building">`:""}<p class="money">${a}</p>${n.price===null&&n.why?`<p>${hi(n.why)}</p>`:""}<h2>What you've chosen</h2><table>${n.rows.map(([c,d])=>`<tr><td>${hi(c)}</td><td>${hi(d)}</td></tr>`).join("")}</table>`)}
${l("Floor plan",`<p class="small">Seen from above. The sizes are ${n.garden?"the outside of the building":"the size it's sold as"}, and the roof comes out further. Check your base size with us before you lay one.</p><div class="plan">${Sb(n.rec)}</div>`)}
${l("All four sides",`<p class="small">Each one is seen from outside, facing it. Roofs, trims and overhangs aren't drawn. A dashed V is a window that opens.</p><div class="sides">${se.map(c=>`<div><b>${ia(n.rec,c)}</b>${bb(n.rec,c)}</div>`).join("")}</div>${n.items.length?`<h2>Doors and windows</h2><ul${n.items.length>7?' class="many"':""}>${n.items.map(c=>`<li>${hi(c)}</li>`).join("")}</ul>`:""}<p class="small">This is your design, not an order. We go through it with you before anything's made.${e?` Open it again: <a href="${hi(e)}">your design link</a>.`:""}</p>`)}
</body></html>`}function Ab(n,t,e){const i=n.price===null?"To be quoted":`Price shown: £${n.price.toLocaleString("en-GB")}`;return{subject:`Quote request: ${n.title}`,body:["Quote request","",`Name: ${t.name}`,`Email: ${t.email}`,`Phone: ${t.phone}`,`Postcode: ${t.postcode}`,"",...t.note?["What I'd like:",t.note,""]:[],n.title,...n.rows.filter(([s])=>s!=="Size"&&s!=="Building").map(([s,o])=>`${s}: ${o}`),...n.items,i,"","My design:",e].join(`\r
`)}}const Tm=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),Rb={weatherboard:"Weatherboard",shiplap:"Shiplap",heavy:"Heavy Duty",super:"Super Duty"};function Cb(n,t,e,i){const s=n.kind==="summer"?`${n.model} summer house`:n.kind==="potting"?"Potting shed":`${Rb[n.clad]} shed`,o=qr(t),r=i?xm(i,n,e,t):null,a=[["Building",s],["Size",o],["Roof",Sl[n.roof]],["Height",Eb(t)]];n.kind!=="shed"&&a.push(["Cladding",n.kind==="summer"?n.clad==="heavy"?"15mm Heavy Duty":"12mm Shiplap":lr[n.clad].button]),a.push(["Finish",n.paint?`Hand painted ${n.paint}`:n.kind==="summer"?"Treated":n.treatment==="complete"?"Golden brown treatment":n.treatment==="base"?"Base treated only":"Untreated"],["Roof covering",jd(t)]),n.kind==="potting"&&a.push(["Potting bench",Ah(t)?"Slatted, the full length under the windows":"Ask us where it can go with the door there"]),n.verandahFt&&a.push(["Verandah",`${n.verandahFt}ft`]);for(const c of i?pa(i,n):[]){if(Object.values(je).some(u=>Un(c,u)))continue;const d=n.picks[c.title]??(c.multi?[]:c.values.filter(u=>u.def).map(u=>u.label)),h=c.values.filter(u=>d.includes(u.label)&&!/^no(ne)?$/i.test(u.label)).map(u=>u.label);h.length&&a.push([c.title,h.join(", ")])}const l=[];for(const c of se){const d=new Map;for(const h of[...t.walls[c].openings].sort((u,f)=>u.fromLeftIn-f.fromLeftIn)){const u=`${h.label??h.kind}${h.opening&&!/opening/i.test(h.label??"")?", opening":""}`;d.set(u,[...d.get(u)??[],h.fromLeftIn])}for(const[h,u]of d)l.push(`${u.length>1?`${u.length} x `:""}${h}, ${ia(t,c).toLowerCase()}, ${u.map(f=>Di(t,f)).join(", ")} from the left`)}return{title:`${o} ${s}${n.kind==="shed"?`, ${Sl[n.roof].toLowerCase()}`:""}`,file:Tm(`${s} ${o}`),rec:t,rows:a,items:l,price:(r==null?void 0:r.total)??null,why:r==null?void 0:r.why,garden:!1}}function Ib(n,t,e,i){var u;const s=qr(t),o=Ri[n.clad],r=kh({c:n,rec:t,standard:e,product:i}),a=i&&!r.length?Uh(i,n):null,l=i&&n.base?Nh(i,n):null,c=[["Building",`${n.model} Studio`],["Size",s],["Cladding",o.label],["Colour",o.colours?n.colour:"UV protective clear coat"],["Package",ji[n.pack].label]];ji[n.pack].laminate&&c.push(["Floor",`${n.floor} laminate`]),c.push(["Base",n.base?"Groundscrew base, supplied and fitted":"By you, firm and level"]);const d=new Map(Ji(e).map(f=>[f.id,f])),h=Ji(t).map(f=>{const m=f.o,_=d.get(f.id),g=_&&(_.wall!==f.wall||Math.abs(_.o.fromLeftIn-m.fromLeftIn)>.2),p=m.kind==="door"&&(!_||qo(_.o)!==qo(m))?`, ${vl[qo(m)].toLowerCase()}`:"";return`${m.label}${p}, ${m.corner?`front ${m.corner==="R"?"right":"left"} corner`:`${ia(t,f.wall).toLowerCase()}, ${Di(t,m.fromLeftIn)} from the left`}${_?g?" (moved)":"":" (added)"}`});for(const f of Th(e,t))h.push(`${f.o.label} (taken out)`);for(const f of((u=t.studio)==null?void 0:u.outside)??[])h.push(`${zn[f.kind].label}, ${ia(t,f.wall).toLowerCase()}, ${Di(t,f.atIn)} from the left (added)`);return{title:`${n.model} Studio ${s}`,file:Tm(`${n.model} studio ${s}`),rec:t,rows:c,items:h,price:a?a.pounds+((l==null?void 0:l.price)??0):null,why:r.length?`We price these ourselves: ${[...new Set(r)].join(", ").toLowerCase()}.`:void 0,garden:!0}}const Ff="https://insheds.co.uk",Bf=["sales@insheds.co.uk","office@insheds.co.uk"],Lb={Hartwell:45298000592919,Foxton:45298000625687,Kilworth:45298000691223,Brampton:45298000560151,Harrington:45298000658455};function Pb(n,t,e,i){const s=a=>{var l;return((l=n.rows.find(([c])=>c===a))==null?void 0:l[1])??""},o={Building:`${t} Studio`,"Selected size / spec":[s("Size"),s("Cladding"),s("Package")].join(" / "),"Price with options":`£${n.price.toLocaleString("en-GB")}`,"Chosen options":[["Colour",s("Colour")],["Laminate Colour",s("Floor")],["Base",s("Base")]].filter(([,a])=>a).map(([a,l])=>`${a}: ${l}`).join(" | "),Layout:n.items.join("; "),"_Design link":i,"_Built with":"IN Sheds builder"},r={id:String(e),quantity:"1",return_to:"/checkout"};for(const[a,l]of Object.entries(o))l&&(r[`properties[${a}]`]=l);return r}function Db(n,t){const e=document.createElement("dialog");e.id="quote",document.body.append(e);const i=(u,f,m,_=!1)=>`<button type="button" data-bar="${u}"${_?' class="main"':""} aria-label="${f}"><span>${f}</span><i aria-hidden="true">${m}</i></button>`;let s=!1;const o=()=>{var _,g,p;const u=t.design();if(n.hidden=!u,!u)return;const f=u.garden&&u.price!==null,m=i("picture","Save image","Image")+i("pack","Plan pack","Plans")+i("share","Share design","Share")+i("quote",u.garden?"Contact us for a quote":"Ask us about this one",u.garden?"Quote":"Ask us",!f)+(f?i("deposit","Order with £1,000 deposit","£1,000 deposit",!0):"");if(n.dataset.now!==m){const y=(g=(_=document.activeElement)==null?void 0:_.dataset)==null?void 0:g.bar;n.innerHTML=m,n.dataset.now=m,y&&((p=n.querySelector(`[data-bar=${y}]`))==null||p.focus())}},r=async(u,f)=>{try{await navigator.clipboard.writeText(u),t.say(f)}catch{window.prompt("Copy this:",u)}};async function a(u){const f=new Image;f.src="/logo.png",await f.decode().catch(()=>{});const m=1600,_=1e3,g=110,p=document.createElement("canvas");p.width=m,p.height=_+g;const y=p.getContext("2d"),x=new Image;x.src=t.picture(m,_),await x.decode(),y.fillStyle="#fff",y.fillRect(0,0,m,_+g),y.drawImage(x,0,0),f.naturalWidth&&y.drawImage(f,36,_+21,68*f.naturalWidth/f.naturalHeight,68),y.textAlign="right",y.fillStyle="#243f34",y.font="700 28px 'Segoe UI', Arial, sans-serif",y.fillText(u.title,m-36,_+50,1150),y.fillStyle="#5b6452",y.font="21px 'Segoe UI', Arial, sans-serif",y.fillText("insheds.co.uk · 01858 575618",m-36,_+82);const v=document.createElement("a");v.href=p.toDataURL("image/jpeg",.92),v.download=`insheds-${u.file}.jpg`,document.body.append(v),v.click(),v.remove(),t.say("Picture saved.")}async function l(u){const f=window.open("","_blank");if(!f){t.say("Your browser blocked the new page. Allow pop-ups for this site and press it again.");return}f.document.write("Getting your plan pack ready");const m=await t.link(),_=await fetch("/logo.png").then(p=>p.blob()).then(p=>new Promise((y,x)=>{const v=new FileReader;v.onload=()=>y(String(v.result)),v.onerror=x,v.readAsDataURL(p)})).catch(()=>`${location.origin}/logo.png`),g=Tb(u,t.picture(1500,900),m,new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),_);f.document.open(),f.document.write(g),f.document.close(),f.opener=null}async function c(u){const f=await t.link();if(navigator.share&&matchMedia("(pointer: coarse)").matches)try{await navigator.share({title:u.title,url:f});return}catch(m){if(m.name==="AbortError")return}await r(f,"Link copied. Paste it into a message or an email, and it opens this design.")}async function d(u){var p;const f=t.model();if(!f||u.price===null)return;const m=await t.link();let _=Lb[f];try{const y=await fetch(`${Ff}/products/garden-room-deposit.js`,{credentials:"omit",signal:AbortSignal.timeout(8e3)}).then(v=>v.ok?v.json():null),x=(p=y==null?void 0:y.variants)==null?void 0:p.find(v=>String(v.title).toLowerCase().includes(f.toLowerCase()));if(x&&(x.price!==1e5||x.available===!1)){t.say("We can't take the deposit here just now. Call us on 01858 575618 and we'll reserve it for you.");return}x&&(_=x.id)}catch{}history.replaceState(null,"",m);const g=document.createElement("form");g.method="post",g.action=`${Ff}/cart/add`;for(const[y,x]of Object.entries(Pb(u,f,_,m))){const v=document.createElement("input");v.type="hidden",v.name=y,v.value=x,g.append(v)}document.body.append(g),g.submit(),g.remove()}function h(u){const f=(g,p,y,x)=>`<label class="field"><span>${p}</span><input name="${g}" type="${y}" autocomplete="${x}" required maxlength="120"></label>`;e.innerHTML=`<form novalidate><h2>${u.garden?"Contact us for a quote":"Ask us about this one"}</h2><p>Tell us what you'd like and we'll come back to you. Your design goes with it.</p>
      <div class="two">${f("name","Name","text","name")}${f("email","Email","email","email")}${f("phone","Phone","tel","tel")}${f("postcode","Postcode","text","postal-code")}</div>
      <label class="field"><span>Anything else?</span><textarea name="note" rows="3" maxlength="800" placeholder="For example: a different size, or a store room at one end"></textarea></label>
      <details><summary>What goes with it</summary><ul>${[`${u.title}`,...u.rows.filter(([g])=>g!=="Building"&&g!=="Size").map(([g,p])=>`${g}: ${p}`),...u.items].map(g=>`<li>${hi(g)}</li>`).join("")}</ul></details>
      <p class="err" role="alert" hidden></p><div class="acts"><button type="button" data-close>Cancel</button><button class="main">Create my email</button></div></form>`,e.showModal();const m=e.querySelector("form"),_=e.querySelector(".err");m.addEventListener("input",()=>{_.hidden=!0}),m.addEventListener("submit",async g=>{g.preventDefault();const p=R=>String(new FormData(m).get(R)??"").trim(),y={name:p("name"),email:p("email"),phone:p("phone"),postcode:p("postcode").toUpperCase(),note:p("note")},x=y.name?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(y.email)?y.phone.replace(/\D/g,"").length<10?["phone","Please put a full phone number in."]:y.postcode.length<5?["postcode","Please put the full postcode in, for where it's going."]:null:["email","That email address doesn't look right."]:["name","Please put your name in."];if(_.hidden=!x,x){_.textContent=x[1],m.querySelector(`[name=${x[0]}]`).focus();return}const v=Ab(u,y,await t.link());e.innerHTML=`<h2>Your email is ready to send</h2><p>It should have opened in your email, addressed to us. <b>Press send there</b> and we'll be in touch. If nothing opened, copy it from here and email it to <b>${Bf.join("</b> and <b>")}</b>, or call us on <a href="tel:01858575618">01858 575618</a>.</p><textarea readonly rows="10" aria-label="Your request">${hi(v.body)}</textarea><div class="acts"><button type="button" data-copy>Copy it</button><button type="button" class="main" data-close>Done</button></div>`,e.querySelector("[data-copy]").addEventListener("click",()=>r(v.body,"Copied.")),location.href=`mailto:${Bf.join(",")}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(v.body)}`})}return e.addEventListener("click",u=>{(u.target===e||u.target.closest("[data-close]"))&&e.close()}),n.addEventListener("click",async u=>{var _;const f=(_=u.target.closest("[data-bar]"))==null?void 0:_.dataset.bar,m=t.design();if(!(!f||!m||s)){s=!0;try{f==="picture"?await a(m):f==="pack"?await l(m):f==="share"?await c(m):f==="quote"?h(m):f==="deposit"&&await d(m)}catch(g){console.error(g),t.say("That didn't work. Try it again, or call us on 01858 575618.")}finally{s=!1}}}),o}const Ub={roof:"apex",cladding:"22mm Loglap (Super Duty)",eavesMm:1880,ridgeMm:2184,summer:{model:"Kelmarsh"},walls:{front:{frameLengthIn:118,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window",widthIn:19.96,heightIn:40.94,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_kelmarsh",label:"Kelmarsh double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:37.35,hinges:"R"},{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window",widthIn:19.96,heightIn:40.94,fromLeftIn:96.54,opening:!1,hinges:"R"}]},back:{frameLengthIn:118,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window, opening",widthIn:19.96,heightIn:40.94,fromLeftIn:69.54,opening:!0,hinges:"R"}]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_kelmarsh",label:"Kelmarsh window, opening",widthIn:19.96,heightIn:40.94,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},Nb={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Elkington"},walls:{front:{frameLengthIn:94,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"},{kind:"door",type:"d_elkington",label:"Elkington double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:25.35,hinges:"R"},{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:73.48,opening:!0,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:70.48,opening:!0,hinges:"R"}]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_elkington",label:"Elkington window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},kb={roof:"pent",cladding:"22mm Loglap (Super Duty)",eavesMm:1880,ridgeMm:2184,summer:{model:"Welford"},walls:{front:{frameLengthIn:139,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:6.82,opening:!0,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:27.33,opening:!0,hinges:"R"},{kind:"door",type:"d_welford",label:"Welford double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:47.85,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:92.65,opening:!0,hinges:"R"},{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:113.17,opening:!0,hinges:"R"}]},back:{frameLengthIn:139,openings:[]},left:{frameLengthIn:94,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:73.48,opening:!0,hinges:"R"}]},right:{frameLengthIn:94,openings:[{kind:"window",type:"w_welford",label:"Welford window, opening",widthIn:19.02,heightIn:52.01,fromLeftIn:1.5,opening:!0,hinges:"R"}]}},treatment:"Sage",covering:"Green mineral felt"},Ob={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Stamford"},walls:{front:{frameLengthIn:94,openings:[{kind:"window",type:"w_stamford",label:"Stamford window",widthIn:18.43,heightIn:26.93,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_stamford",label:"Stamford door",widthIn:29.92,heightIn:70.08,fromLeftIn:32.04,hinges:"R"},{kind:"window",type:"w_stamford",label:"Stamford window",widthIn:18.43,heightIn:26.93,fromLeftIn:74.07,opening:!1,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:68,openings:[]},right:{frameLengthIn:68,openings:[]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},Fb={roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,summer:{model:"Dodd"},walls:{front:{frameLengthIn:142,openings:[{kind:"window",type:"w_dodd",label:"Dodd window",widthIn:19.96,heightIn:28.54,fromLeftIn:1.5,opening:!1,hinges:"R"},{kind:"door",type:"d_dodd",label:"Dodd double doors",widthIn:43.31,heightIn:70.08,fromLeftIn:49.35,hinges:"R"},{kind:"window",type:"w_dodd",label:"Dodd window",widthIn:19.96,heightIn:28.54,fromLeftIn:120.54,opening:!1,hinges:"R"}]},back:{frameLengthIn:142,openings:[]},left:{frameLengthIn:139,openings:[{kind:"window",type:"w_dodd",label:"Dodd window, opening",widthIn:19.96,heightIn:28.54,fromLeftIn:59.52,opening:!0,hinges:"R"}]},right:{frameLengthIn:139,openings:[{kind:"window",type:"w_dodd",label:"Dodd window, opening",widthIn:19.96,heightIn:28.54,fromLeftIn:59.52,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},Bb={2693:{job:"2693",roof:"pent",cladding:"Composite",covering:"EPDM rubber",treatment:"Stone",eavesMm:2089,ridgeMm:2388,studio:{model:"Hartwell",overhangIn:{front:5,back:5,left:6,right:6},fascia:"Anthracite",boards:"vertical",units:"ft"},walls:{front:{frameLengthIn:216,openings:[{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:20.44,opening:!1,hinges:"R"},{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:78.47,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:156.19,opening:!1,hinges:"R"}]},back:{frameLengthIn:216,openings:[]},left:{frameLengthIn:132,openings:[]},right:{frameLengthIn:132,openings:[]}}},3551:{job:"3551",roof:"pent",cladding:"Composite",covering:"EPDM rubber",treatment:"Oak",eavesMm:2019,ridgeMm:2223,studio:{model:"Kilworth",overhangIn:{front:6,back:4,left:6,right:6},fascia:"White",upvc:"White",boards:"vertical",units:"ft"},walls:{front:{frameLengthIn:138,openings:[{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:32.97,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window, fixed",widthIn:39.37,heightIn:75.98,fromLeftIn:95.82,opening:!1,hinges:"R"}]},back:{frameLengthIn:138,openings:[]},left:{frameLengthIn:96,openings:[]},right:{frameLengthIn:96,openings:[{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:39.37,heightIn:75.98,fromLeftIn:4.57,opening:!0,hinges:"R",transomIn:51.18}]}}},3734:{job:"3734",roof:"pent",cladding:"22mm Loglap",covering:"EPDM rubber",treatment:"Gardenia",eavesMm:2019,ridgeMm:2223,studio:{model:"Foxton",overhangIn:{front:24,back:4,left:0,right:0},partitionsFromLeftIn:[98.43],rooms:["Storage","Garden room"]},walls:{front:{frameLengthIn:236.22,openings:[{kind:"door",type:"sd_dbl",label:"Super Duty double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:18.74,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:23.62,heightIn:75.98,fromLeftIn:111.77,opening:!0,hinges:"R"},{kind:"door",type:"upvc_french_door",label:"UPVC double doors",widthIn:59.06,heightIn:75.98,fromLeftIn:141.3,hinges:"R"},{kind:"window",type:"upvc_window",label:"UPVC window",widthIn:23.62,heightIn:75.98,fromLeftIn:206.26,opening:!0,hinges:"R"}]},back:{frameLengthIn:236.22,openings:[]},left:{frameLengthIn:118.11,openings:[]},right:{frameLengthIn:118.11,openings:[]}}},"example-1":{roof:"reverse apex",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Forest Green",walls:{front:{frameLengthIn:166,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:1.5,hinges:"R",opening:!1,panes:4},{kind:"window",type:"joinery_window_1_pane",label:"1-pane window",widthIn:19.96,heightIn:25.98,fromLeftIn:84.5,hinges:"R",opening:!1,panes:1},{kind:"door",type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,heightIn:68.5,fromLeftIn:111,hinges:"R",opening:!1}]},back:{frameLengthIn:166,openings:[]},left:{frameLengthIn:91,openings:[{kind:"window",type:"joinery_window_1_pane",label:"1-pane window",widthIn:19.96,heightIn:25.98,fromLeftIn:36,hinges:"R",opening:!1,panes:1}]},right:{frameLengthIn:91,openings:[]}}},"example-2":{roof:"pent",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Base Only",walls:{front:{frameLengthIn:139,openings:[{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:15.8,hinges:"R",opening:!1},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:34.8,hinges:"R",opening:!1},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:53.8,hinges:"R",opening:!1},{kind:"door",type:"d_std30",label:"Standard Shed Door (30in)",widthIn:30,heightIn:68.5,fromLeftIn:107.5,hinges:"R",opening:!1}]},back:{frameLengthIn:139,openings:[]},left:{frameLengthIn:94,openings:[]},right:{frameLengthIn:94,openings:[]}}},"example-3":{roof:"pent",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,covering:"Standard Felt (Green Mineral)",treatment:"Complete 'golden brown' treatment",walls:{front:{frameLengthIn:116,openings:[{kind:"window",type:"joinery_window_2_pane",label:"2-pane window",widthIn:38.58,heightIn:25.98,fromLeftIn:1.5,hinges:"R",opening:!1,panes:2},{kind:"door",type:"d_std_dbl",label:"Double Shed Door",widthIn:53.5,heightIn:68.5,fromLeftIn:61,hinges:"R",opening:!1}]},back:{frameLengthIn:116,openings:[]},left:{frameLengthIn:94,openings:[]},right:{frameLengthIn:94,openings:[]}}},"example-4":{roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Standard Felt (Green Mineral)",treatment:"No",walls:{front:{frameLengthIn:47,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:10.5,hinges:"R",opening:!1}]},back:{frameLengthIn:47,openings:[{kind:"window",type:"w_std_o",label:"Standard Shed Window (Opening)",widthIn:17.52,heightIn:23.5,fromLeftIn:28,hinges:"R",opening:!0}]},left:{frameLengthIn:68,openings:[]},right:{frameLengthIn:68,openings:[]}}},"example-5":{roof:"reverse pent",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,covering:"Heavy-Duty Felt (Black)",treatment:"Complete 'golden brown' treatment",walls:{front:{frameLengthIn:80,openings:[]},back:{frameLengthIn:80,openings:[{kind:"window",type:"w_std_o",label:"Standard Shed Window (Opening)",widthIn:17.52,heightIn:23.5,fromLeftIn:16.9,hinges:"R",opening:!0},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:49.4,hinges:"R",opening:!1}]},left:{frameLengthIn:59,openings:[]},right:{frameLengthIn:59,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:1.5,hinges:"L",opening:!1}]}}},kelmarsh:Ub,elkington:Nb,welford:kb,stamford:Ob,dodd:Fb,"shiplap 8x6":{roof:"apex",cladding:"Shiplap T&G",eavesMm:1880,ridgeMm:2184,walls:{front:{frameLengthIn:70,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:22.01,hinges:"R"}]},back:{frameLengthIn:70,openings:[]},left:{frameLengthIn:91,openings:[]},right:{frameLengthIn:91,openings:[{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:8.21,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:27.23,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:46.25,opening:!1,hinges:"R"},{kind:"window",type:"w_std",label:"Standard Shed Window",widthIn:17.52,heightIn:23.5,fromLeftIn:65.27,opening:!1,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},"heavy duty 8x6":{roof:"apex",cladding:"Heavy Duty T&G (Flat)",eavesMm:1880,ridgeMm:2184,walls:{front:{frameLengthIn:70,openings:[{kind:"door",type:"d_std",label:"Standard Shed Door",widthIn:25.98,heightIn:68.5,fromLeftIn:22.01,hinges:"R"}]},back:{frameLengthIn:70,openings:[]},left:{frameLengthIn:91,openings:[]},right:{frameLengthIn:91,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:7.67,panes:4,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Green mineral felt"},"super duty 10x8":{roof:"apex",cladding:"22mm Loglap (Super Duty)",eavesMm:1981,ridgeMm:2286,walls:{front:{frameLengthIn:94,openings:[{kind:"door",type:"d_sd_dbl",label:"Super Duty double doors",widthIn:60.5,heightIn:68.5,fromLeftIn:16.75,hinges:"R"}]},back:{frameLengthIn:94,openings:[]},left:{frameLengthIn:116,openings:[]},right:{frameLengthIn:116,openings:[{kind:"window",type:"joinery_window_4_pane",label:"4-pane window",widthIn:75.67,heightIn:25.98,fromLeftIn:20.17,panes:4,opening:!0,hinges:"R"}]}},treatment:"Complete 'golden brown' treatment",covering:"Black 40kg felt"}},zo=Bb,qn=document.getElementById("view"),gi=document.getElementById("info"),Am=15855850,Yn=new SM;Yn.background=new ie(Am);Yn.fog=new xh(Am,900,2600);const Be=new ni(34,1,1,6e3),Pe=new bM({antialias:!0,preserveDrawingBuffer:!0});Pe.setPixelRatio(Math.min(2,window.devicePixelRatio));Pe.shadowMap.enabled=!0;Pe.shadowMap.type=hp;Pe.toneMapping=fp;Pe.toneMappingExposure=1.05;qn.appendChild(Pe.domElement);const Wl=new Ty;Wl.domElement.className="labels";qn.appendChild(Wl.domElement);const sn=new uy(Be,Pe.domElement);sn.enableDamping=!0;sn.maxPolarAngle=Math.PI*.49;sn.minDistance=90;sn.maxDistance=900;Yn.add(new ry(16777215,14275268,1.45));const Ui=new Kp(16774108,2.6);Ui.castShadow=!0;Ui.shadow.mapSize.set(2048,2048);Ui.shadow.bias=-4e-4;Ui.shadow.normalBias=.6;Ui.shadow.radius=5;Yn.add(Ui,Ui.target);const Rm=new Kp(14674162,.55);Rm.position.set(260,160,-220);Yn.add(Rm);const Js=new Wt(new zl(3e3,64),new Qt({color:15133401,roughness:1}));Js.rotation.x=-Math.PI/2;Js.position.y=-3.7;Js.receiveShadow=!0;Yn.add(Js);const Yo=new Wt(new ge(1,.3,1),new Qt({color:14276301,roughness:1}));Yo.position.y=-3.55;Yo.receiveShadow=!0;Yn.add(Yo);let $e=null,Ee=null,ti=null;const zb={front:[0,1],back:[0,-1],left:[-1,0],right:[1,0]};function Hb(n){if(!Ee)return;const t=Be.clone(),e=qn.clientWidth,i=qn.clientHeight,s=Ee.width/2+6,o=Ee.depth/2+6,r=24,a=n.clone().sub(sn.target),l=new F,c=[];for(const u of[-1,1])for(const f of[-o,o+Ee.porch])c.push([u*s,Ee.ridge*.98,f,4]),c.push([u*s,0,f,4]);c.push([0,0,o+Ee.porch+r,15],[s+r,0,0,15]);const d=u=>(t.position.copy(sn.target).addScaledVector(a,u),t.lookAt(sn.target),t.updateMatrixWorld(),t.matrixWorldInverse.copy(t.matrixWorld).invert(),c.every(([f,m,_,g])=>{l.set(f,m,_).project(t);const p=(l.x+1)/2*e,y=(1-l.y)/2*i,x=m||g<15?6:62;return p>x&&p<e-x&&y>30+(m?0:g)&&y<i-4-g}));let h=.6;for(;h<3&&!d(h);)h+=.02;n.copy(sn.target).addScaledVector(a,h)}function _i(n,t=!0,e=-.6){if(!Ee)return;const[i,s]=zb[n],r=Math.max(Ee.width,Ee.depth+Ee.porch*.6,Ee.ridge*1.2)*1.55/Math.tan(Be.fov*Math.PI/360)/Math.max(1,Math.min(Be.aspect,1.6))+40,a=e,l=i*Math.cos(a)-s*Math.sin(a),c=i*Math.sin(a)+s*Math.cos(a),d=new F(l*r*.6,Ee.ridge*.55+r*(Ee.low?.09:.17),c*r*.6);sn.target.set(0,Ee.ridge*.42,0),qn.clientHeight<400&&Hb(d),t?ti={from:Be.position.clone(),to:d,t:0}:(ti=null,Be.position.copy(d),sn.update())}function $b(){if(!Ee)return;const n=Math.max(Ee.width,Ee.depth,Ee.ridge),t=Math.atan2(Be.position.x-sn.target.x,Be.position.z-sn.target.z),e=n*1.5;ti={from:Be.position.clone(),to:new F(Math.sin(t)*e,Ee.ridge+n*1.4,Math.cos(t)*e),t:0}}const sa=new URLSearchParams(location.search);let ye=null,oa=!1,te=null,bn=null,cl="loading",Ts=!1,ys=!1,Is=!1,Ii=null,Pr="",Br="loading",ra=!1;const Ho=document.getElementById("pricetag"),Li=document.createElement("div"),jo=document.createElement("div"),ma=document.createElement("div");Li.id="selbar";Li.hidden=!0;jo.id="toast";jo.setAttribute("role","status");ma.id="links";ma.innerHTML='<button type="button" data-link="again">Start again</button><button type="button" data-link="doors" class="roomonly" aria-pressed="false">Open doors</button><button type="button" data-link="roof" class="roomonly" aria-pressed="false">Roof off</button><button type="button" data-link="front">Front<span> view</span></button><button type="button" data-link="reset">Reset<span> view</span></button>';qn.append(Li,jo,ma);let zf=0;function vn(n){jo.textContent=n,jo.classList.toggle("on",!!n),clearTimeout(zf),n&&(zf=window.setTimeout(()=>jo.classList.remove("on"),5e3))}function Cm(){const n=ye&&G1(ye);!n||n===Pr&&Br!=="missing"||(Pr=n,Br="loading",Ii=null,W1(n).then(t=>{Pr===n&&(Ii=t,Br="ready")},()=>{Pr===n&&(Br="missing")}).then(()=>{if(Pr!==n||!ye||oa)return;const t=ye.door,e=Ii?Dh(Ii,ye):[];ye.door!==t?Si(e,!0):e.length?Vd(e):Il()}))}let Oh=!1,$d=!1;function Il(){Oh?$d=!0:ct&&Ge(ct,!0,!0)}document.querySelector("aside").addEventListener("pointerdown",()=>{Oh=!0});for(const n of["pointerup","pointercancel"])window.addEventListener(n,()=>setTimeout(()=>{Oh=!1,$d&&($d=!1,Il())}));function Si(n=[],t=!1){if(!ye)return;const e=Is;an=!0,Lm(),Is=!1,He=null,Pi="",Cm();const i=Ii?Dh(Ii,ye):[];Ie=H1(ye),ct=ai(Ie),Ge(ct,t),vn([...n,...i,e?"The doors and windows are back to our standard layout for this building.":""].filter(Boolean).join(" "))}function aa(n={}){document.body.classList.add("designing"),document.querySelector(".sb-title").textContent="Build your garden building",ye={...Ih,picks:{},...n},Is=!1,Xi(ye),Si()}let Im=0,ro=!1,la=!1;const Gb=n=>({length:_l[n][0],depth:_l[n][1]});function Lm(){oa=!1,te=null,Ts=ys=!1,document.body.classList.remove("room")}const Vb=()=>({c:te,rec:ct,standard:Ie,product:bn,state:cl,open:Ms(),selected:He});function Pm(n=!0){const t=te.model;cl="loading",bn=null,j1(t).then(e=>{(te==null?void 0:te.model)===t&&(bn=e,cl="ready")},()=>{(te==null?void 0:te.model)===t&&(cl="missing")}).then(()=>{if((te==null?void 0:te.model)!==t||!bn){(te==null?void 0:te.model)===t&&Il();return}const e=te,i=Xr(bn,e),s=bn.variants;if(n&&!Vl(bn,e)||e.length<i[0]||e.depth<i[1]){const o=a=>Math.abs(a.length-e.length)+Math.abs(a.depth-e.depth),r=[...s].sort((a,l)=>o(a)-o(l))[0];e.length=r.length,e.depth=r.depth,ca();return}Fh(),Il()})}function Fh(){te&&tm(te,Hf(/paint/i),Hf(/composite/i))}const Hf=n=>{const t=te?rl(bn,te,n).map(e=>e.label):[];return t.length?t:void 0};function ca(n="",t=!1){if(!te)return;const e=ro;Fh(),Ie=Ay(te),ct=ai(Ie),He=null,Pi="",ro=!1,la=!1,Ge(ct,t),vn([n,e?"The doors and windows are back to the standard layout for this studio.":""].filter(Boolean).join(" "))}function Xl(n={},t=!0){document.body.classList.add("designing","room"),document.querySelector(".sb-title").textContent="Build your garden building",ye??(ye={...Ih,picks:{}}),oa=!0,Is=!1,an=!0,Ts=ys=!1,ro=!1,ra=!1,te={...Jp,...n},ca(),Pm(t)}function zr(n,t=""){if(!ct)return!1;const e=ai(ct),i=n(e);return i.ok?(ct=e,ro=!0,vn(t),Ge(ct,!0),!0):(vn(i.why),Ge(ct,!0,!0),!1)}function Dc(){const n=Be.position.clone().sub(sn.target);return Math.abs(n.x)>Math.abs(n.z)?n.x>0?"right":"left":n.z>=0?"front":"back"}function Gd(n,t,e=""){!te||te.length===n&&te.depth===t||(te.length=n,te.depth=t,ca(e))}function Wb(n,t){var s,o,r,a,l,c,d;const e=te,i=()=>{Fh();for(const h of[Ie,ct])Qp(h,e);vn(""),Ge(ct,!0)};if(n==="studio"){if(e.model===t)return;const h=Vl(bn,e);e.model=t,ca(),Pm(h)}else if(n==="rlength"){const h=Number(t),u=(bn==null?void 0:bn.variants.filter(f=>f.length===h).map(f=>f.depth))??[];Gd(h,!u.length||u.includes(e.depth)?e.depth:u[0])}else if(n==="rdepth")Gd(e.length,Number(t));else if(n==="runit")e.metres=t==="m",i();else if(n==="rclad")e.clad=t,i();else if(n==="rcolour")e.colour=t,i();else if(n==="rpack")e.pack=t,i();else if(n==="rfloor")e.floor=t,i();else if(n==="rbase")e.base=!e.base,i();else if(n==="rselect"){He=He===t?null:t;const h=He&&(((s=co(ct,t))==null?void 0:s.wall)??((a=(r=(o=ct.studio)==null?void 0:o.outside)==null?void 0:r.find(u=>u.id===t))==null?void 0:a.wall));h&&h!==Dc()&&_i(h),Ge(ct,!0,!0)}else if(n==="rremove"){const h=(c=(l=ct.studio)==null?void 0:l.outside)==null?void 0:c.find(f=>f.id===t),u=((d=Ji(ct).find(f=>f.id===t))==null?void 0:d.o.label)??(h?zn[h.kind].label:"That");He===t&&(He=null),zr(f=>Iy(f,t),`${u} taken out.`)}else if(n==="rback")zr(h=>Ly(h,Ie,t),"Put back.");else if(n==="rwall"){const[h,u]=t.split(":");zr(f=>em(f,h,u,null))&&_i(u)}else if(n==="rreset")ro=!1,ca("Back to the standard studio.",!0);else if(n==="rflip"){la=!la,Ie=Qr(Ie),ct=Qr(ct),He=null,vn(""),Ge(ct,!0);const h=se.find(u=>ct.walls[u].openings.some(f=>f.kind==="window")&&u!=="front");_i("front",!0,h==="left"?.6:-.6)}else if(n==="radd"){const h=`a${++Im}`;let u;const f=t==="light"||t==="ac"?zn[t].label:fn[t].label;zr(m=>{const _=Ry(m,t,Dc(),h);return _.ok&&(u=_.wall),_})&&(He=h,vn(`${f} added to the ${ta[u]}. Drag it where you want it.`),u&&u!==Dc()&&_i(u),Ge(ct,!0,!0))}}function Xb(n,t){if(!ye)return;if(n==="summary"){ra=!ra,ct&&Ge(ct,!0,!0);return}if(n==="kind"&&t==="garden"){oa||Xl();return}if(te&&n!=="kind"){Wb(n,t);return}const e=ye,i={...e};if(n==="kind"){if(e.kind===t&&!oa)return;e.kind!==t&&(e.clad="shiplap"),e.felt==="40kg"&&(e.felt="20kg"),e.kind=t,e.extraIn=0,e.verandahFt=0,t==="summer"?Object.assign(e,Oo[e.model]):Object.assign(e,{roof:"apex",length:8,gable:6}),Si(Xi(e));return}if(n==="model"){if(e.model===t)return;e.model=t,e.verandahFt=0,e.clad="shiplap",Object.assign(e,Oo[t]),Si(Xi(e));return}if(n==="roof"){if(e.roof===t)return;e.roof=t,Si(Xi(e));return}if(n==="clad"){if(e.clad===t)return;const o=a=>a==="weatherboard"||a==="shiplap"||e.kind!=="shed";e.clad=t,i.clad==="super"&&e.felt==="40kg"&&(e.felt="20kg");const r=Xi(e);if(Is&&o(i.clad)&&o(e.clad)&&e.roof===i.roof){Vd(r);return}Si(r,e.roof===i.roof);return}if(n==="door"){const o=t;if(e.door===o||!ct||!Ie)return;if(!Is){e.door=o,Si(Xi(e),!0);return}const{button:r,...a}=_r[o],l=ai(ct),c=dg(l,a);if(!c.ok){vn(c.why);return}e.door=o,ct=l;for(const d of se){const h=Ie.walls[d].openings.find(u=>u.kind==="door");if(h){Object.assign(h,a);break}}Ge(ct,!0);return}if(n==="windows"||n==="openers"||n==="align"){Bh(o=>n==="windows"?t==="1"?ag(o):lg(o):n==="openers"?cg(o,t==="1"?1:-1):nh(o,t.split(":")[0],t.split(":")[1]));return}if(n==="unit")e.metres=t==="m";else if(n==="height")e.extraIn=Number(t);else if(n==="treatment")e.treatment=t;else if(n==="paint")e.paint=t||null;else if(n==="felt")e.felt=t;else if(n==="verandah")e.verandahFt=Number(t);else if(n==="pick"){const[o,r,...a]=t.split(":"),l=a.join(":"),c=e.picks[r]??[];e.picks[r]=o==="s"?[l]:c.includes(l)?c.filter(h=>h!==l):[...c,l];const d=!!(ct!=null&&ct.groundScrews);for(const h of[Ie,ct])h&&El(h,e);ct&&Ge(ct,!0,d===!!ct.groundScrews);return}const s=Xi(e);e.roof!==i.roof?Si(s):(Vd(s),e.verandahFt!==i.verandahFt&&_i("front"))}function Vd(n=[]){if(!ye||!ct||!Ie)return;Cm();const t=ye.door,e=Ii?Dh(Ii,ye):[];if(ye.door!==t){Si([...n,...e],!0);return}El(Ie,ye),El(ct,ye),vn([...n,...e].join(" ")),Ge(ct,!0)}let an=sa.get("embed")!=="1"||sa.get("edit")==="1",Ie=null,ct=null,Pi="";function Ko(n,t){ye=null,Lm(),document.body.classList.remove("designing"),an=t,Ie=ap(Vm(ai(n))),ct=ai(Ie),Pi="",He=null,Ge(ct,!1)}function Bh(n){if(!ct)return;const t=ai(ct),e=n(t);e.ok?(ct=t,Pi="",Is=!0):Pi=e.why,ye&&(vn(Pi),Pi=""),Ge(ct,!0),e.ok&&(qb(),dl==null||dl())}let Wd=null,dl=null;function qb(){if(!Wd||!ct||!Ie||!an)return;const n=oh(Ie,ct);window.parent.postMessage({type:"insheds-design-change",record:lp(ct),extrasTotal:n.total,extrasLines:n.lines,warnings:sh(ct)},Wd)}function Dm(){$e&&(Yn.remove($e),$e.traverse(n=>{var e;n.element&&n.element.remove();const t=n;if(t.isMesh){t.geometry.dispose();for(const i of Array.isArray(t.material)?t.material:[t.material])(e=i.map)==null||e.dispose(),i.dispose()}}),$e=null)}const Ll=new Set;function ql(n){const t=E1(n,an&&!te?He:null,yn.at);if(ys)for(const e of t.lid)e.visible=!1;for(const e of r1())Ll.has(e)||(Pe.initTexture(e),Ll.add(e));return Dm(),$e=t.group,Yn.add($e),Ee=t,t}const yn={at:0,from:0,to:0,start:0},Yb=matchMedia("(prefers-reduced-motion: reduce)");function jb(){Object.assign(yn,{from:yn.at,to:Ts?1:0,start:performance.now()})}function Kb(n){const t=Ts?1:0;if(yn.to!==t&&Object.assign(yn,{at:t,from:t,to:t}),yn.at===yn.to||!Ee)return;const e=Yb.matches?1:1100,i=.14,s=Math.min(1,(n-yn.start)/e),o=r=>{const a=Math.min(1,Math.max(0,r));return a*a*a*(a*(a*6-15)+10)};Ee.doors.forEach((r,a)=>{const l=o((s-i*(a%2))/(1-i));r.leaf.rotation.y=r.turn*(yn.from+(yn.to-yn.from)*l)}),yn.at=s>=1?yn.to:yn.from+(yn.to-yn.from)*o(s)}const As=document.createElement("div");As.id="plan";As.hidden=!0;const Ls=document.createElement("button");Ls.id="planbtn";Ls.hidden=!0;Ls.textContent="Floor plan";qn.append(As,Ls);Ls.addEventListener("click",()=>{As.hidden=!As.hidden,Ls.textContent=As.hidden?"Floor plan":"Back to 3D"});function Zb(n){var e;const t=!!((e=n.studio)!=null&&e.plan);Ls.hidden=!t,As.innerHTML=t?D1(n):"",t||(As.hidden=!0,Ls.textContent="Floor plan")}function Jb(n){const t=Math.max(1,n/200);sn.maxDistance=900*t,Object.assign(Yn.fog,{near:900*t,far:2600*t})}function $f(){const n=document.activeElement;return!n||!(gi.contains(n)||Ho.contains(n))?"":n.getAttribute("name")?`[name="${n.getAttribute("name")}"]`:n.dataset.glass?`[data-glass="${n.dataset.glass}"]`:n.dataset.c?`[data-c="${n.dataset.c}"][data-v="${CSS.escape(n.dataset.v??"")}"]`:""}function Um(){for(const n of Array.from(ma.querySelectorAll("[data-link=doors],[data-link=roof]"))){const t=n.dataset.link==="doors"?Ts:ys;n.textContent=n.dataset.link==="doors"?t?"Close doors":"Open doors":t?"Roof on":"Roof off",n.setAttribute("aria-pressed",String(t))}}function Ge(n,t=!1,e=!1){var C,w,M;const i=Kd(n);if(i.length&&!n.walls){Dm(),gi.innerHTML=`<b>This design can't be drawn</b><br>${i.join("<br>")}`;return}const s=e&&Ee?Ee:ql(n);Zb(n);const o=Math.max(s.width,s.depth,s.ridge);Yo.scale.set(s.width+30,1,s.depth+s.porch+30),Yo.position.z=s.porch/2;const r=sm(n);if(Yo.visible=!r,Js.position.y=s.ground,Js.material.depthWrite=!r,Js.renderOrder=r?-2:0,Ui.position.set(-o*.9,o*(n.summer?1.15:1.7),o*1.25),Object.assign(Ui.shadow.camera,{left:-o*1.3,right:o*1.3,top:o*1.3,bottom:-o*1.3,near:1,far:o*5}),Ui.shadow.camera.updateProjectionMatrix(),Jb(o),!t){const b=(V,lt)=>n.walls[V].openings.some(Et=>Et.kind===lt),L=se.filter(V=>b(V,"door")),N=L.find(V=>b(V,"window"))??L[0]??"front",z=["front","right","back","left"],P=z.indexOf(N),B=z[(P+1)%4],X=z[(P+3)%4];_i(N,!1,!b(B,"window")&&b(X,"window")?.6:-.6)}const a={apex:"Apex","reverse apex":"Reverse apex",pent:"Pent","reverse pent":"Reverse pent"}[n.roof],l=(b,L,N,z,P="",B=!1,X="b")=>`<button class="${X}${B?" on":""}" data-act="${b}" data-wall="${L}" data-i="${N}"${P}>${z}</button>`,c=b=>Fe(n)?{front:"Front",back:"Back",left:"Left end",right:"Right end"}[b]:b[0].toUpperCase()+b.slice(1),d={front:"F",back:"B",left:"L",right:"R"},h=eh(n);if(te){const b=Vb(),L=$f(),N=ab(b);Ho.hidden=!1,Ho.innerHTML=sb(b),gi.innerHTML=rb(b),Li.hidden=!N,N&&(Li.innerHTML=N),Um(),Nc(),L&&((C=document.querySelector(`aside ${L}`))==null||C.focus({preventScroll:!0}));return}const u=!!ye,f=b=>h.filter(L=>L.kind===b).map(L=>`<div class="cat-item"><span class="nm">${L.label}${u?` <small>+${cr(rp(n,L.make()))}</small>`:""}</span>${se.map(N=>l("add",N,"",d[N],` data-key="${L.key}" title="Add to the ${c(N).toLowerCase()} wall" aria-label="Add ${L.label} to the ${c(N).toLowerCase()} wall"`,!1,"facebtn")).join("")}</div>`).join(""),m=se.flatMap(b=>n.walls[b].openings.map((L,N)=>({w:b,o:L,i:N})).sort((L,N)=>L.o.fromLeftIn-N.o.fromLeftIn)),_=(b,L)=>`<div class="fld"><span>${L}</span><div class="seg">${b}</div></div>`,g=(b,L,N)=>{const z=L.kind==="door"&&L.widthIn<40,P=_(`${l("move",b,N,"&laquo;",' data-by="-6" title="6in left"',!1,"s")}${l("move",b,N,"&lsaquo;",' data-by="-1" title="1in left"',!1,"s")}${l("move",b,N,"&rsaquo;",' data-by="1" title="1in right"',!1,"s")}${l("move",b,N,"&raquo;",' data-by="6" title="6in right"',!1,"s")}`,"Move"),B=ri(L)?_([1,2,3,4].map(lt=>l("panes",b,N,String(lt),` data-n="${lt}"`,L.panes===lt,"s")).join(""),"Panes"):"",X=L.kind==="window"?_(l("open",b,N,"Fixed","",!L.opening,"s")+l("open",b,N,"Opening","",!!L.opening,"s"),"Type"):"",V=z?_(l("hinge",b,N,"Left","",L.hinges==="L","s")+l("hinge",b,N,"Right","",L.hinges!=="L","s"),"Hinged"):"";return`<div class="op-c">${P}${B}${X}${V}</div>`},p=an?m.find(b=>b.o.id===He):void 0;Li.hidden=!(p&&ye),p&&ye&&(Li.innerHTML=`<div class="bar-h"><b>${p.o.label??p.o.kind}</b> <span>${c(p.w)}, ${Di(n,p.o.fromLeftIn)} from the left. Drag to move it.</span>${l("remove",p.w,p.i,"Remove","",!1,"rm")}${l("select",p.w,p.i,"&times;",` data-id="${He}" aria-label="Close"`,!1,"x")}</div>${g(p.w,p.o,p.i)}`);const y=m.length?m.map(({w:b,o:L,i:N})=>{const z=L.id,P=an&&He===z;return`<div class="placed${P?" sel":""}"><div class="row" data-act="select" data-wall="${b}" data-i="${N}" data-id="${z}">
      <span class="nm">${L.label??L.kind}<br><small style="color:var(--mute);font-weight:500">${Di(n,L.fromLeftIn)} from the left · ${Di(n,L.widthIn)} wide</small></span>
      <span class="face">${c(b)}</span>${an?l("remove",b,N,"Remove","",!1,"rm"):""}</div>${P&&!ye?g(b,L,N):""}</div>`}).join(""):'<div class="none">Nothing placed yet.</div>',x=se.map(b=>{const L=Nl(n,b).length,N=Fe(n)?{front:"high side",back:"low side",left:"",right:""}[b]:"";return`<div class="wrow"><div><b>${c(b)}</b><span>${[N,pi(n,b)+(ln(n)?"":` (frame ${$m(n.walls[b].frameLengthIn)})`),L===1?"truss in the middle":L>1?`${L} trusses`:""].filter(Boolean).join(" · ")}</span></div>${l("view",b,"","View",' title="Turn the building to this wall"',!1,"b view")}</div>`}).join(""),v=[...i,...sh(n)],R=an&&Ie?oh(Ie,n):null,A=!!(R&&(R.total||R.lines.length)),T=`<details class="acc" ${Ms().has("items")?"open":""} data-sec="items"><summary>Doors &amp; windows</summary><div class="accbody">
      ${an?`<div class="tip">Pick an item and choose a wall: <b>F</b>ront, <b>B</b>ack, <b>L</b>eft or <b>R</b>ight. Drag a door or window along its wall to move it, or click a placed item below to change it.</div>
      <div class="plbl">Doors</div>${f("door")}
      <div class="plbl">Windows</div>${f("window")}`:""}
      <div class="plbl">Placed items</div>${y}
    </div></details>`;if(Ho.hidden=!u,u){const b={c:ye,rec:n,product:Ii,state:Br,open:Ms()},L=$f();Ho.innerHTML=Z1(b,Ie,ra)+(v.length?`<p class="warn">${v.join("<br>")}</p>`:""),gi.innerHTML=ib(b)+T,Nc(),L&&((w=document.querySelector(`aside ${L}`))==null||w.focus({preventScroll:!0}));return}Nc(),gi.innerHTML=`<div class="spec"><div class="head">${n.job?`Order ${n.job} · `:""}${n.summer?`${n.summer.model} summer house · ${qr(n)}`:`${qr(n)} ${a.toLowerCase()}`} · ${n.cladding??""}</div>
    <div class="sub">${[jd(n),/^(no|none)$/i.test(n.treatment??"")?"Untreated":n.treatment].filter(Boolean).join(" · ")}</div></div>
    ${an?`<div class="price${A?" has":""}"><div class="price-h"><span>Your changes</span><b>${R&&R.total?`+£${R.total}`:R!=null&&R.lines.some(b=>/priced by the office/.test(b))?"Office to price":"No extra cost"}</b></div>${R&&R.lines.length?`<ul>${R.lines.map(b=>`<li>${b}</li>`).join("")}</ul>`:""}
      ${l("reset","","","Start again","",!1,"link")}</div>`:""}
    ${ln(n)?`<p class="note">${n.studio.model} garden room · ${pi(n,"front")} x ${pi(n,"left")}${(M=n.studio.rooms)!=null&&M.length?` · ${n.studio.rooms.join(" | ")}`:""}${an?`<br>${Xh(n)}`:""}</p>`:""}
    ${n.summer&&an?`<p class="note">${Xh(n)}</p>`:""}
    ${Pi?`<p class="msg">${Pi}</p>`:""}
    ${v.length?`<p class="warn">${v.join("<br>")}</p>`:""}
    ${T}
    ${an&&ln(n)?`<details class="acc" ${Ms().has("finish")?"open":""} data-sec="finish"><summary>Colours</summary><div class="accbody"><div class="plbl">Fascias</div><div class="seg wide">${Jm.map(b=>l("fascia","","",b,` data-key="${b}"`,$o(n)===b,"s")).join("")}</div>
      <div class="plbl">UPVC, outside (white inside)</div><div class="seg wide">${tg.map(b=>l("upvc","","",b,` data-key="${b}"`,Ks(n)===b,"s")).join("")}</div></div></details>`:""}
    ${an&&np(n)?`<details class="acc" ${Ms().has("finish")?"open":""} data-sec="finish"><summary>Verandah</summary><div class="accbody"><div class="seg wide">${ig.map(b=>l("verandah","","",b?`${b}ft`:"None (18in roof)",` data-n="${b}"`,(n.summer.verandahFt??0)===b,"s")).join("")}</div></div></details>`:""}
    <details class="acc" ${Ms().has("walls")?"open":""} data-sec="walls"><summary>Walls</summary><div class="accbody">${x}
      <p class="note foot">Each wall is seen from outside and measured from its left end. Window heights are indicative.</p></div></details>`}let He=null;const Qb=new Set(["items","finish"]),tS=new Set(["size","options"]),eS=new Set(["size","clad","pack","base","items"]),Ms=()=>te?eS:ye?tS:Qb;gi.addEventListener("toggle",n=>{var e;const t=n.target;(e=t.dataset)!=null&&e.sec&&t.isConnected&&(t.open?Ms().add(t.dataset.sec):Ms().delete(t.dataset.sec))},!0);let nS=1e3;const zh=n=>{if(n.target.closest("select"))return;const t=n.target.closest("[data-c]");if(t){Xb(t.dataset.c,t.dataset.v??"");return}const e=n.target.closest("[data-act]");if(!e||!ct)return;const{act:i,wall:s,i:o,by:r,n:a,key:l,id:c}=e.dataset,d=s,h=Number(o);if(i==="view"){_i(d);return}if(i==="select"){He=He===c?null:c,He&&_i(d),Ge(ct,!0);return}if(!(e.classList.contains("on")&&(i==="panes"||i==="open"||i==="hinge"||i==="fascia"||i==="upvc"||i==="verandah"))){if(i==="reset"&&Ie){ct=ai(Ie),Pi="",He=null,Ge(ct,!0);return}i==="remove"&&n.stopPropagation(),Bh(u=>{const f=i==="move"?Qd(u,d,h,Number(r)):i==="panes"?th(u,d,h,Number(a)):i==="open"?ye?op(u,d,h,!u.walls[d].openings[h].opening):tp(u,d,h):i==="hinge"?ng(u,d,h):i==="fascia"?Qm(u,l):i==="upvc"?eg(u,l):i==="verandah"?sg(u,Number(a)):i==="remove"?ep(u,d,h):i==="add"?sp(u,d,l):{ok:!1,why:""};if(f.ok&&i==="add"){const m=u.walls[d].openings[u.walls[d].openings.length-1];m.id=`n${nS++}`,He=m.id}return f}),i==="add"&&He&&_i(d)}},Nm=n=>{var e;const t=n.target;(e=t.dataset)!=null&&e.glass&&zr(i=>Py(i,t.dataset.glass,t.value))};gi.addEventListener("change",Nm);Li.addEventListener("change",Nm);gi.addEventListener("click",zh);Ho.addEventListener("click",zh);Li.addEventListener("click",zh);Li.addEventListener("pointerdown",n=>n.stopPropagation());gi.addEventListener("change",n=>{const t=n.target;if(te&&(t.name==="rlength"||t.name==="rdepth")){const o=te,r=Number(t.value),a=o.metres?r/.3048:Math.round(r*2)/2,l=Math.abs(a-Math.round(a))<.02?Math.round(a):Math.round(a*1e3)/1e3,c=t.name==="rlength";setTimeout(()=>{if(te!==o)return;const d=Xr(bn,o)[c?0:1],h=Math.min(40,Math.max(d,l));if(!(r>0)){vn("Type a size, like 15."),Ge(ct,!0,!0);return}const u=Math.abs(h-l)>.01?`The ${o.model} goes from ${Bd({...o,length:Xr(bn,o)[0],depth:Xr(bn,o)[1]})} up to ${Bd({...o,length:40,depth:40})}, so it's been set to fit.`:"";if(Math.abs((c?o.length:o.depth)-h)<.01){vn(u),Ge(ct,!0,!0);return}Gd(c?h:o.length,c?o.depth:h,u)});return}if(!ye||t.name!=="width"&&t.name!=="depth")return;const e=ye,i=Number(t.value),s=e.metres?Math.round(i/.3048):Math.round(i*12)/12;setTimeout(()=>{if(!(s>=3&&s<=40)){vn(e.metres?"Sizes run from 0.9m to 12m.":"Sizes run from 3ft to 40ft."),ct&&Ge(ct,!0);return}Math.abs((t.name==="width"?hm(e):um(e))-s)<.01||((t.name==="width"?N1:k1)(e,s),Si(Xi(e)))})});ma.addEventListener("click",n=>{var i;const t=(i=n.target.closest("[data-link]"))==null?void 0:i.dataset.link;if(!t||!ct)return;if(t==="again"){if(Ts=ys=!1,ra=!1,te)Xl({...te,base:!1},!1);else if(ye){const{kind:s,model:o,roof:r,clad:a,length:l,gable:c,treatment:d,paint:h,metres:u}=ye;aa({kind:s,model:o,roof:r,clad:a,length:l,gable:c,treatment:d,paint:h,metres:u})}else aa();vn("Back to our standard one in this size.");return}if(t==="doors"||t==="roof"){if(t==="doors"){Ts=!Ts,jb(),Um();return}ys=!ys,Ge(ct,!0),t==="roof"&&ys&&$b();return}const e=se.find(s=>ct.walls[s].openings.some(o=>o.kind==="door"))??"front";_i(e,!0,t==="front"?0:-.6)});function Hh(){const n=qn.clientWidth,t=qn.clientHeight;Pe.setSize(n,t),Wl.setSize(n,t),Be.aspect=n/t,Be.updateProjectionMatrix(),Uc&&(!km||Math.abs(n-Uc)>60)&&t<400&&ct&&Ee&&_i(se.find(e=>ct.walls[e].openings.some(i=>i.kind==="door"))??"front",!1),Uc=n}let Uc=0,km=!1;sn.addEventListener("start",()=>{km=!0});new ResizeObserver(Hh).observe(qn);Hh();const Gf=new F;Pe.setAnimationLoop(()=>{if(ti){ti.t=Math.min(1,ti.t+.045);const n=1-Math.pow(1-ti.t,3);Be.position.lerpVectors(ti.from,ti.to,n),ti.t>=1&&(ti=null)}Kb(performance.now()),sn.update(),$e==null||$e.traverse(n=>{const t=n.userData.normal;t&&(Gf.copy(Be.position).sub(n.position).normalize(),n.visible=t.dot(Gf)>.15)}),Pe.render(Yn,Be),Wl.render(Yn,Be)});const Om=["https://crm.insheds.uk","https://bright-start-crm.lovable.app"],iS=n=>Om.includes(n)||/^https:\/\/[a-z0-9-]+\.lovable\.app$/.test(n)&&n.includes("4406f844");window.addEventListener("message",n=>{if(!iS(n.origin))return;const t=n.data;t&&t.type==="insheds-design-record"&&t.record&&(Wd=n.origin,Ko(t.record,t.editable===!0||sa.get("edit")==="1"))});const Zo=sa,Wi=Zo.get("demo"),Pl={"shiplap 8x6":{treatment:"complete"},"heavy duty 8x6":{clad:"heavy",treatment:"complete"},"super duty 10x8":{clad:"super",length:10,gable:8,treatment:"complete"},kelmarsh:{kind:"summer",model:"Kelmarsh",...Oo.Kelmarsh},elkington:{kind:"summer",model:"Elkington",...Oo.Elkington},welford:{kind:"summer",model:"Welford",...Oo.Welford,paint:"Sage Green"},stamford:{kind:"summer",model:"Stamford",...Oo.Stamford},"potting 8x6":{kind:"potting",treatment:"complete"}},ho=document.getElementById("picker");ho.innerHTML="<span>Test designs</span>"+[...Object.keys(zo),"potting 8x6"].map(n=>`<button data-job="${n}">${/^example-/.test(n)?n.replace("example-",""):n}</button>`).join("");ho.insertAdjacentHTML("beforeend",`<form id="any"><input name="size" placeholder="Any size, e.g. 20 x 10" aria-label="Size, length first" autocomplete="off">
  <select name="kind" aria-label="Type"><option>Shiplap</option><option>Heavy Duty</option><option>Super Duty</option><option>Weatherboard</option>${Object.keys(Qi).map(n=>`<option>${n}</option>`).join("")}</select>
  <select name="roof" aria-label="Roof"><option value="apex">Apex</option><option value="pent">Pent</option></select><button>Draw it</button><em></em></form>`);ho.querySelector("form").addEventListener("submit",n=>{n.preventDefault();const t=n.target,e=l=>t.elements.namedItem(l).value,i=t.querySelector("em"),s=Fc(e("size")),o=e("kind"),r=e("roof");if(!s){i.textContent=`Type a size like 20 x 10 or 8'6" x 6', up to 40ft.`;return}i.textContent="";const a=o in Qi?Jf({model:o,lengthFt:s.lengthFeet,widthFt:s.widthFeet,cladding:"Shiplap T&G",roof:r}):rh({size:e("size"),roof:r,cladding:{Shiplap:"Shiplap T&G","Heavy Duty":"Heavy Duty T&G","Super Duty":"22mm Loglap (Super Duty)"}[o]??o});a&&Ko({...a,treatment:"Complete 'golden brown' treatment"},!0)});ho.addEventListener("click",n=>{var e;const t=(e=n.target.dataset)==null?void 0:e.job;t&&(history.replaceState(null,"",`?demo=${encodeURIComponent(t)}`),Pl[t]?aa(Pl[t]):Ko(zo[t],!0))});ho.hidden=!Wi&&!Zo.has("test");Zo.get("embed")==="1"&&(ho.style.display="none",document.body.classList.add("embed"));Pe.domElement.addEventListener("pointerdown",()=>{ti=null});const Xd=(n,t)=>JSON.stringify(n.walls)===JSON.stringify(t.walls);async function sS(){var t,e;const n=te?{room:{c:te,flipped:la,...Xd(Ie,ct)?{}:{openings:Vf(ct)},...(e=(t=ct.studio)==null?void 0:t.outside)!=null&&e.length?{outside:ct.studio.outside}:{}}}:{shed:{c:ye,...Xd(Ie,ct)?{}:{openings:Vf(ct)}}};return`${location.origin}/#d=${await Mb(n)}`}const Vf=n=>Object.fromEntries(se.map(t=>[t,n.walls[t].openings]));function oS(n,t){const e=He,i=Pe.getPixelRatio(),s=[];$e==null||$e.traverse(l=>{l.userData.normal&&l.visible&&(s.push(l),l.visible=!1)}),Pe.setPixelRatio(1),Pe.setSize(n,t,!1),Be.aspect=n/t,Be.updateProjectionMatrix(),Be.updateMatrixWorld();const o=new Ps().makeEmpty();$e==null||$e.traverseVisible(l=>{l.isMesh&&o.expandByObject(l)});let r=0;for(const l of[o.min.x,o.max.x])for(const c of[o.min.y,o.max.y])for(const d of[o.min.z,o.max.z]){const h=new F(l,c,d).project(Be);r=Math.max(r,Math.abs(h.x),Math.abs(h.y))}Be.zoom=r>0&&r<.86?Math.min(2,.86/r):1,Be.updateProjectionMatrix(),Pe.render(Yn,Be),Be.zoom=1;const a=Pe.domElement.toDataURL("image/jpeg",.92);for(const l of s)l.visible=!0;return He=e,Pe.setPixelRatio(i),Hh(),a}const Nc=Db(document.getElementById("foot"),{design:()=>!ct||!Ie||!ye||sa.get("embed")==="1"?null:te?Ib(te,ct,Ie,bn):Cb(ye,ct,Ie,Ii),link:sS,picture:oS,model:()=>(te==null?void 0:te.model)??null,say:vn});async function Fm(){var i;const n=/^#d=([\w-]+)$/.exec(location.hash);if(!n)return!1;const t=await yb(n[1]);if(!t)return vn("That design link isn't complete. Ask for it again, or start a new one here."),!1;const e=s=>{var a,l;const o=ct,r=_b(Ie,s);(l=(a=t.room)==null?void 0:a.outside)!=null&&l.length&&r.studio&&(r.studio.outside=t.room.outside,ar(r));try{return ct=r,Ge(ct,!1),!Xd(r,Ie)}catch{return ct=o,Ge(ct,!1),!1}};return t.room?(Xl(t.room.c,!1),t.room.flipped&&(la=!0,Ie=Qr(Ie),ct=Qr(ct)),ro=e(t.room.openings)||!!((i=t.room.outside)!=null&&i.length),Im=100):t.shed&&(aa(t.shed.c),Is=e(t.shed.openings)),!0}window.addEventListener("hashchange",()=>{/^#d=/.test(location.hash)&&Fm()});const Rs=new cy,Wf=new xt;let Xe=null,oi=0;const Rn=document.createElement("div");Rn.className="readout";Rn.hidden=!0;qn.append(Rn);function Bm(n){const t=Pe.domElement.getBoundingClientRect();Wf.set((n.clientX-t.left)/t.width*2-1,-((n.clientY-t.top)/t.height)*2+1),Rs.setFromCamera(Wf,Be)}function $h(n,t){const e=new F;if(!Rs.ray.intersectPlane(t,e)||!Ee)return null;const i=Ee.walls[n];return e.sub(i.o).dot(i.u)}Pe.domElement.addEventListener("pointerdown",n=>{if(!an||!ct||!$e||!Ee)return;if(Bm(n),te){aS(n);return}const t=Rs.intersectObjects($e.children,!1).find(l=>l.object.userData.opening);if(!t)return;const{wall:e,idx:i}=t.object.userData.opening,s=Ee.walls[e],o=new ui().setFromNormalAndCoplanarPoint(s.n,s.o),r=$h(e,o);if(r===null)return;n.stopImmediatePropagation(),sn.enabled=!1;const a=ct.walls[e].openings[i];Xe={wall:e,idx:i,from:a.fromLeftIn,u0:r,plane:o,to:a.fromLeftIn,trial:ct,x:n.clientX,y:n.clientY,live:!1},He=a.id??null,Pe.domElement.setPointerCapture(n.pointerId),Pe.domElement.style.cursor="grabbing"},{capture:!0});Pe.domElement.addEventListener("pointermove",n=>{if(!ct||!Ee)return;if(Bm(n),te){lS(n);return}if(!Xe){if(an&&$e&&n.buttons===0){const l=Rs.intersectObjects($e.children,!1).some(c=>c.object.userData.opening);Pe.domElement.style.cursor=l?"grab":""}return}if(!Xe.live&&Math.hypot(n.clientX-Xe.x,n.clientY-Xe.y)<5)return;Xe.live=!0;const t=$h(Xe.wall,Xe.plane);if(t===null)return;const e=ln(ct)?10/25.4:.5,i=Xe.from+Math.round((t-Xe.u0)/e)*e,s=ai(ct);Qd(s,Xe.wall,Xe.idx,i-Xe.from);const o=s.walls[Xe.wall].openings[Xe.idx],r=s.walls[Xe.wall].frameLengthIn-o.fromLeftIn-o.widthIn;Rn.textContent=`${Di(s,o.fromLeftIn)} from the left · ${Di(s,r)} from the right`;const a=qn.getBoundingClientRect();Rn.hidden=!1,Rn.style.left=`${Math.max(8,Math.min(a.width-Rn.offsetWidth-8,n.clientX-a.left+16))}px`,Rn.style.top=`${Math.max(8,Math.min(a.height-40,n.clientY-a.top+18))}px`,!(Math.abs(o.fromLeftIn-Xe.to)<.01)&&(Xe.to=o.fromLeftIn,Xe.trial=s,oi||(oi=requestAnimationFrame(()=>{oi=0,Xe&&ql(Xe.trial)})))});let Ye=null;const zm=()=>{var t,e;const n=(t=Rs.intersectObjects($e.children,!1)[0])==null?void 0:t.object.userData;return n!=null&&n.opening?{wall:n.opening.wall,id:(e=ct.walls[n.opening.wall].openings[n.opening.idx])==null?void 0:e.id}:n!=null&&n.outside?n.outside:null};function rS(){let n=null;const t=new F;for(const e of se){const i=Ee.walls[e];if(Rs.ray.direction.dot(i.n)>=0||!Rs.ray.intersectPlane(new ui().setFromNormalAndCoplanarPoint(i.n,i.o),t))continue;const s=t.distanceTo(Rs.ray.origin),o=t.sub(i.o).dot(i.u),r=ct.walls[e].frameLengthIn;o<-2||o>r+2||t.y<-30||t.y>Ee.ridge+30||(!n||s<n.d)&&(n={wall:e,u:o,d:s})}return n}function aS(n){var a,l;const t=zm();if(!(t!=null&&t.id))return;const e=co(ct,t.id),i=(l=(a=ct.studio)==null?void 0:a.outside)==null?void 0:l.find(c=>c.id===t.id),s=e?e.o.fromLeftIn:i.atIn-zn[i.kind].widthIn/2,o=new ui().setFromNormalAndCoplanarPoint(Ee.walls[t.wall].n,Ee.walls[t.wall].o),r=$h(t.wall,o);r!==null&&(n.stopImmediatePropagation(),sn.enabled=!1,Ye={id:t.id,wall:t.wall,grip:r-s,left:s,x:n.clientX,y:n.clientY,live:!1,trial:ct,fixed:!!(e!=null&&e.o.corner)},Pe.domElement.setPointerCapture(n.pointerId),Pe.domElement.style.cursor="grabbing")}function lS(n){var h,u;if(!Ye){$e&&n.buttons===0&&(Pe.domElement.style.cursor=zm()?"grab":"");return}if(!Ye.live&&Math.hypot(n.clientX-Ye.x,n.clientY-Ye.y)<5)return;if(Ye.fixed){Ye.live||vn("A corner window stays on its corner."),Ye.live=!0;return}Ye.live=!0;const t=rS();if(!t)return;const e=ai(ct),i=10/25.4;if(!em(e,Ye.id,t.wall,Math.round((t.u-Ye.grip)/i)*i).ok)return;const o=co(e,Ye.id),r=(u=(h=e.studio)==null?void 0:h.outside)==null?void 0:u.find(f=>f.id===Ye.id),a=o?o.o.fromLeftIn:r.atIn,l=o?o.o.widthIn:0,c=e.walls[t.wall].frameLengthIn;Rn.textContent=`${ta[t.wall][0].toUpperCase()}${ta[t.wall].slice(1)} · ${Di(e,a)} from the left · ${Di(e,c-a-l)} from the right`;const d=qn.getBoundingClientRect();Rn.hidden=!1,Rn.style.left=`${Math.max(8,Math.min(d.width-Rn.offsetWidth-8,n.clientX-d.left+16))}px`,Rn.style.top=`${Math.max(8,Math.min(d.height-40,n.clientY-d.top+18))}px`,!(t.wall===Ye.wall&&Math.abs(a-Ye.left)<.01)&&(Ye.wall=t.wall,Ye.left=a,Ye.trial=e,oi||(oi=requestAnimationFrame(()=>{oi=0,Ye&&ql(Ye.trial)})))}function cS(){if(!Ye)return;const n=Ye;Ye=null,oi&&(cancelAnimationFrame(oi),oi=0),Rn.hidden=!0,sn.enabled=!0,Pe.domElement.style.cursor="",He=n.id,n.trial!==ct&&(ct=n.trial,ro=!0),Ge(ct,!0)}const Hm=()=>{if(te){cS();return}if(!Xe)return;const n=Xe;if(Xe=null,oi&&(cancelAnimationFrame(oi),oi=0),Rn.hidden=!0,sn.enabled=!0,Pe.domElement.style.cursor="",Math.abs(n.to-n.from)<.01){ct&&Ge(ct,!0);return}Bh(t=>Qd(t,n.wall,n.idx,n.to-n.from))};Pe.domElement.addEventListener("pointerup",Hm);Pe.domElement.addEventListener("pointercancel",Hm);const Xf=wg(location.hash);if(Xf||/order=/.test(location.hash)){ho.style.display="none",document.querySelector(".brand").textContent="Your order",document.title="Your IN Sheds order";const n=document.createElement("div");n.id="order",gi.before(n);const t=document.createElement("div");t.className="empty",t.textContent="Your 3D design will appear here soon.";let e=null;dl=()=>e==null?void 0:e(),bg(Xf??"",n,{show(i,s){i?(t.remove(),$e&&($e.visible=!0),Ko(i,s)):(document.getElementById("view").append(t),gi.innerHTML="",$e&&($e.visible=!1))},working:()=>ct?lp(ct):null,onChange(i){e=i}})}else if(Zo.get("embed")==="1")Ko(zo[Wi&&zo[Wi]?Wi:"example-1"],an);else if(Wi&&zo[Wi]&&!Pl[Wi])Ko(zo[Wi],an);else if(pl.some(n=>{var t;return n.toLowerCase()===((t=Zo.get("studio"))==null?void 0:t.toLowerCase())})){const n=pl.find(t=>t.toLowerCase()===Zo.get("studio").toLowerCase());Xl({model:n,...Gb(n)})}else aa(Pl[Wi??""]??{}),Fm();Zy.then(()=>{for(const n of Ll)n.dispose();Ll.clear(),o1(),ct&&ql(ct),window.__ready=!0});if(window.parent!==window)for(const n of Om)window.parent.postMessage({type:"insheds-builder-ready"},n);
